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
import type { IncomingMessage, ServerResponse } from 'node:http';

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

type VercelRequest = IncomingMessage & { body?: unknown };
type VercelResponse = ServerResponse & {
  status: (statusCode: number) => VercelResponse;
  json: (jsonBody: unknown) => VercelResponse;
  send: (body: unknown) => VercelResponse;
};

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

async function readJsonBody(req: VercelRequest): Promise<RequestBody | null> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body) as RequestBody;
      } catch {
        return null;
      }
    }
    return req.body as RequestBody;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};

  try {
    return JSON.parse(raw) as RequestBody;
  } catch {
    return null;
  }
}

function jsonResponse(res: VercelResponse, data: unknown, status = 200): void {
  res.status(status);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.json(data);
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).send('POST only');
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    // Return 200 + fallback flag so local development without an Anthropic key
    // does not surface a console error while the client heuristic takes over.
    const fallback: FallbackResponse = {
      fallbackToHeuristic: true,
      error: 'set ANTHROPIC_API_KEY env var',
    };
    jsonResponse(res, fallback, 200);
    return;
  }

  const body = await readJsonBody(req);
  if (!body) {
    jsonResponse(res, { error: 'invalid JSON body' }, 400);
    return;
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
      jsonResponse(res, fallback, 200);
      return;
    }

    const parsed = tryParseJson(textBlock.text);
    if (!parsed) {
      const fallback: FallbackResponse = {
        fallbackToHeuristic: true,
        error: 'model returned non-JSON response',
      };
      jsonResponse(res, fallback, 200);
      return;
    }

    // Surface cache-hit info from usage if present.
    const usage = resp.usage as
      | (typeof resp.usage & { cache_read_input_tokens?: number; cache_creation_input_tokens?: number })
      | undefined;
    const cached = !!(usage && (usage.cache_read_input_tokens ?? 0) > 0);

    parsed.meta = { model: 'claude-sonnet-4-6', cached };
    jsonResponse(res, parsed, 200);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    const fallback: FallbackResponse = {
      fallbackToHeuristic: true,
      error: `anthropic sdk error: ${msg}`,
    };
    // 200 with fallback flag so the front-end always parses JSON.
    jsonResponse(res, fallback, 200);
  }
}
