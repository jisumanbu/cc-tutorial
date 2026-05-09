// api/grade-prompt.ts — Vercel Function (Node.js / Fluid Compute)
//
// Purpose: replace the regex-based "Lin姐 prompt sandbox" heuristic in
// site/v2-extras.js with a real Claude Sonnet 4.6 evaluation that scores
// the 4 elements (goal / context / constraints / done) on a rubric and
// returns actionable hints.
//
// The legacy client-side regex over-rejects synonyms (e.g. "加" as a verb)
// and under-rewards good prompts that don't match the whitelist. This
// endpoint uses the model itself as the judge with prompt caching on the
// rubric system prompt for fast, cheap repeat calls.

import Anthropic from '@anthropic-ai/sdk';

interface RequestBody {
  goal?: string;
  context?: string;
  constraints?: string;
  done?: string;
  vendor?: 'cc' | 'codex';
}

interface ElementScore {
  score: number;
  hint: string;
}

interface GradeResult {
  scores: {
    goal: ElementScore;
    context: ElementScore;
    constraints: ElementScore;
    done: ElementScore;
  };
  overall: number;
  missing: string[];
  suggestions: string[];
  meta: { model: string; cached: boolean };
}

interface FallbackResponse {
  fallbackToHeuristic: true;
  error: string;
}

const SYSTEM_RUBRIC = `You evaluate 4-element prompt scaffolds for AI coding assistants (Claude Code "cc" or OpenAI Codex). Each element is scored 1-5 on this rubric:

- goal (1-5): specific verb + concrete target (e.g. "add a debounce to the search input" not "make it better")
- context (1-5): file paths, framework references, repo conventions, or relevant snippets
- constraints (1-5): explicit "do not" boundaries, scope limits, "keep tests green", style/lint rules
- done (1-5): testable success criteria — what the user will run/check to verify completion

Scoring guide:
  5 = excellent, model can act with no clarification
  4 = good, minor ambiguity
  3 = workable, model will probably ask 1 clarifying question
  2 = vague, multiple plausible interpretations
  1 = missing or near-empty

Be strict but fair. Reward concreteness; penalize vagueness, missing paths, missing verifiers.

Respond ONLY with valid JSON, no prose, no markdown fencing. Schema:
{
  "goal":        {"score": <1-5>, "hint": "<one short sentence of actionable feedback>"},
  "context":     {"score": <1-5>, "hint": "..."},
  "constraints": {"score": <1-5>, "hint": "..."},
  "done":        {"score": <1-5>, "hint": "..."},
  "overall":     <1-5 average rounded to 1 decimal>,
  "missing":     ["<element name if effectively empty>", ...],
  "suggestions": ["<2-4 concrete edits the user could make>", ...]
}`;

function buildUserMessage(body: Required<Pick<RequestBody, 'goal' | 'context' | 'constraints' | 'done'>> & { vendor: 'cc' | 'codex' }): string {
  return [
    `Vendor: ${body.vendor}`,
    '',
    `<goal>${body.goal}</goal>`,
    `<context>${body.context}</context>`,
    `<constraints>${body.constraints}</constraints>`,
    `<done>${body.done}</done>`,
    '',
    'Score each element and return the JSON described in the system prompt.',
  ].join('\n');
}

function tryParseJson(raw: string): GradeResult | null {
  // Defensive: model occasionally wraps JSON in ```json ... ``` despite
  // instructions. Strip fences before parsing.
  const stripped = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(stripped) as Partial<GradeResult>;
    if (
      parsed &&
      parsed.scores &&
      parsed.scores.goal &&
      parsed.scores.context &&
      parsed.scores.constraints &&
      parsed.scores.done &&
      typeof parsed.overall === 'number'
    ) {
      return {
        scores: parsed.scores,
        overall: parsed.overall,
        missing: parsed.missing ?? [],
        suggestions: parsed.suggestions ?? [],
        meta: { model: 'claude-sonnet-4-6', cached: false },
      };
    }
    return null;
  } catch {
    return null;
  }
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response('POST only', { status: 405 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    // 503 + fallback flag — the client-side v2-extras.js heuristic can
    // take over so the page degrades gracefully.
    const fallback: FallbackResponse = {
      fallbackToHeuristic: true,
      error: 'set ANTHROPIC_API_KEY env var',
    };
    return jsonResponse(fallback, 503);
  }

  let body: RequestBody;
  try {
    body = (await req.json()) as RequestBody;
  } catch {
    return jsonResponse({ error: 'invalid JSON body' }, 400);
  }

  const goal = (body.goal ?? '').trim();
  const context = (body.context ?? '').trim();
  const constraints = (body.constraints ?? '').trim();
  const done = (body.done ?? '').trim();
  const vendor: 'cc' | 'codex' = body.vendor === 'codex' ? 'codex' : 'cc';

  const userMessage = buildUserMessage({ goal, context, constraints, done, vendor });

  const client = new Anthropic({ apiKey });

  try {
    const resp = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: [
        {
          type: 'text',
          text: SYSTEM_RUBRIC,
          // Prompt caching: rubric is hot across all calls.
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [{ role: 'user', content: userMessage }],
    });

    // Grab first text block.
    const textBlock = resp.content.find((b) => b.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      const fallback: FallbackResponse = {
        fallbackToHeuristic: true,
        error: 'model returned no text block',
      };
      return jsonResponse(fallback, 200);
    }

    const parsed = tryParseJson(textBlock.text);
    if (!parsed) {
      const fallback: FallbackResponse = {
        fallbackToHeuristic: true,
        error: 'model returned non-JSON response',
      };
      return jsonResponse(fallback, 200);
    }

    // Surface cache-hit info from usage if present.
    const usage = resp.usage as
      | (typeof resp.usage & { cache_read_input_tokens?: number; cache_creation_input_tokens?: number })
      | undefined;
    const cached = !!(usage && (usage.cache_read_input_tokens ?? 0) > 0);

    parsed.meta = { model: 'claude-sonnet-4-6', cached };
    return jsonResponse(parsed, 200);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    const fallback: FallbackResponse = {
      fallbackToHeuristic: true,
      error: `anthropic sdk error: ${msg}`,
    };
    // 200 with fallback flag so the front-end always parses JSON.
    return jsonResponse(fallback, 200);
  }
}
