// api/calc-cost.ts — Vercel Function (Node.js / Fluid Compute)
//
// Purpose: server-side, ToS-compliant cost recommendation endpoint that
// replaces the pure-client heuristic in site/v2-extras.js (`pickBest`).
//
// Root-cause fixes vs. the legacy client code:
//   - NP0-1 ToS violation: legacy `pickBest` would happily select a
//     single-user plan (CC Pro, Codex Plus) for team>1, multiplying the
//     monthly cost by `seats` as if it were licensable per seat. Anthropic
//     and OpenAI single-user plans are NOT shareable across seats. We now
//     hard-skip `team>1 && !plan.perSeat` (recorded in `skippedDueToToS`).
//   - #016 calculator precision: legacy code estimated $/message with a
//     blunt `apiOverage` flat rate. We now compute API direct cost from
//     real per-token prices, including prompt-cache discounted reads.
//
// Pure-compute endpoint — does NOT call any third-party API.

import type { IncomingMessage, ServerResponse } from 'node:http';

interface RequestBody {
  team?: number;
  intensity?: 'light' | 'medium' | 'heavy';
  model?: 'sonnet' | 'opus' | 'haiku';
  cacheHit?: number;
}

type Vendor = 'cc' | 'codex' | 'api';

type VercelRequest = IncomingMessage & { body?: unknown };
type VercelResponse = ServerResponse & {
  status: (statusCode: number) => VercelResponse;
  json: (jsonBody: unknown) => VercelResponse;
  send: (body: unknown) => VercelResponse;
};

interface Plan {
  vendor: 'cc' | 'codex';
  key: string;
  name: string;
  monthly: number;
  perSeat: boolean;
  minSeats?: number; // e.g. CC Team requires >= 5 seats
  contactSales?: boolean; // e.g. Enterprise — no public price
  notes?: string;
}

interface ModelPrices {
  // $ per 1M tokens
  input: number;
  cachedInput: number;
  output: number;
}

const MODEL_PRICES: Record<NonNullable<RequestBody['model']>, ModelPrices> = {
  // 2026 published rates ($/M tokens). Cached input ≈ 10% of standard input.
  sonnet: { input: 3.0, cachedInput: 0.3, output: 15.0 },
  opus: { input: 15.0, cachedInput: 1.5, output: 75.0 },
  haiku: { input: 0.8, cachedInput: 0.08, output: 4.0 },
};

const INTENSITY_TOKENS: Record<
  NonNullable<RequestBody['intensity']>,
  { inputTokens: number; outputTokens: number }
> = {
  // Per seat, per month. Calibrated to user-research intensity buckets.
  light: { inputTokens: 200_000, outputTokens: 60_000 },
  medium: { inputTokens: 800_000, outputTokens: 240_000 },
  heavy: { inputTokens: 3_000_000, outputTokens: 900_000 },
};

// R9 Phase E Group F P2 · per-seat msg/month aligned with the front-end
// COST_INTENSITIES map in v2-extras.js. Used to convert API-direct $/month
// into $/msg for the break-even calculation. Keeping the mapping here keeps
// breakeven_msgs comparable to the "msg/月" axis users see on the cards.
const INTENSITY_MSGS: Record<NonNullable<RequestBody['intensity']>, number> = {
  light: 12,
  medium: 45,
  heavy: 200,
};

const PLANS: Plan[] = [
  // Anthropic Claude Code (cc)
  {
    vendor: 'cc',
    key: 'cc-pro',
    name: 'Claude Code Pro',
    monthly: 20,
    perSeat: false,
    notes: 'single user; ~12k messages / month',
  },
  {
    vendor: 'cc',
    key: 'cc-max',
    name: 'Claude Code Max',
    monthly: 200,
    perSeat: false,
    notes: 'single user; ~120k messages / month',
  },
  {
    vendor: 'cc',
    key: 'cc-team',
    name: 'Claude Code Team',
    monthly: 25,
    perSeat: true,
    minSeats: 5,
    notes: 'per seat; ~50k messages / seat / month; min 5 seats',
  },
  {
    vendor: 'cc',
    key: 'cc-enterprise',
    name: 'Claude Code Enterprise',
    monthly: 0,
    perSeat: true,
    contactSales: true,
    notes: 'contact sales',
  },
  // OpenAI Codex (codex)
  {
    vendor: 'codex',
    key: 'codex-plus',
    name: 'Codex Plus',
    monthly: 20,
    perSeat: false,
  },
  {
    vendor: 'codex',
    key: 'codex-pro',
    name: 'Codex Pro',
    monthly: 200,
    perSeat: false,
  },
];

interface PlanRecommendation {
  plan: string | null;
  monthly: number;
  perSeat: boolean;
  totalSeats: number;
  eligible: boolean;
  reason?: string;
  // R9 Phase E Group F P2 · break-even point in messages/month above which
  // the pure API key path beats this subscription plan. Computed from the
  // chosen plan's monthly cost and the per-message cost on API direct
  // (model + intensity input/output mix + cacheHit). null when no eligible
  // plan exists (cannot compute) — caller falls back to "API pay-as-you-go".
  breakeven_msgs: number | null;
}

interface ApiRecommendation {
  monthly: number;
  model: string;
  tokensIn: number;
  tokensOut: number;
  cacheHitDiscount: number;
  // R9 Phase E Group F P2 · API path is already pay-as-you-go, so the
  // break-even concept does not apply. Field kept for shape symmetry; UI
  // renders "API 已是按用量计费 / pay-as-you-go" when null.
  breakeven_msgs: null;
}

interface Result {
  recommendations: {
    cc: PlanRecommendation;
    codex: PlanRecommendation;
    api: ApiRecommendation;
  };
  best: { vendor: Vendor; plan: string | null; monthly: number; reason: string };
  breakdown: {
    perSeatEnforced: boolean;
    skippedDueToToS: string[];
    cacheHitSavings: number;
  };
  disclaimer: string;
  meta: { generatedAt: string; modelUsed: string; source: string };
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

function computeApiCost(
  team: number,
  intensity: NonNullable<RequestBody['intensity']>,
  model: NonNullable<RequestBody['model']>,
  cacheHit: number
): { monthly: number; tokensIn: number; tokensOut: number; cacheHitSavings: number } {
  const tokens = INTENSITY_TOKENS[intensity];
  const prices = MODEL_PRICES[model];

  const totalIn = tokens.inputTokens * team;
  const totalOut = tokens.outputTokens * team;

  // (1 - cacheHit) * standard + cacheHit * cached  — both per million.
  const standardInCost = (totalIn / 1_000_000) * (1 - cacheHit) * prices.input;
  const cachedInCost = (totalIn / 1_000_000) * cacheHit * prices.cachedInput;
  const outCost = (totalOut / 1_000_000) * prices.output;

  const monthly = standardInCost + cachedInCost + outCost;

  // What we *would* have paid with no cache hits:
  const noCacheMonthly = (totalIn / 1_000_000) * prices.input + outCost;
  const cacheHitSavings = Math.max(0, noCacheMonthly - monthly);

  return {
    monthly: Math.round(monthly * 100) / 100,
    tokensIn: totalIn,
    tokensOut: totalOut,
    cacheHitSavings: Math.round(cacheHitSavings * 100) / 100,
  };
}

function recommendForVendor(
  vendor: 'cc' | 'codex',
  team: number,
  skippedDueToToS: string[]
): PlanRecommendation {
  const candidates = PLANS.filter((p) => p.vendor === vendor);

  let best: { plan: Plan; monthly: number; totalSeats: number } | null = null;

  for (const plan of candidates) {
    // ToS guard: single-user plan with team>1 is not licensable per seat.
    if (team > 1 && !plan.perSeat) {
      skippedDueToToS.push(plan.key);
      continue;
    }
    if (plan.contactSales) {
      // Enterprise — no public price; surface only if nothing else fits.
      continue;
    }
    if (plan.perSeat && plan.minSeats && team < plan.minSeats) {
      continue;
    }

    const seats = plan.perSeat ? team : 1;
    const monthly = plan.monthly * seats;

    if (!best || monthly < best.monthly) {
      best = { plan, monthly, totalSeats: seats };
    }
  }

  if (!best) {
    // Fall back to enterprise if available for this vendor.
    const enterprise = candidates.find((p) => p.contactSales);
    if (enterprise) {
      return {
        plan: enterprise.key,
        monthly: 0,
        perSeat: enterprise.perSeat,
        totalSeats: team,
        eligible: false,
        reason: 'no public per-seat plan fits team size — contact sales',
        breakeven_msgs: null,
      };
    }
    return {
      plan: null,
      monthly: 0,
      perSeat: false,
      totalSeats: team,
      eligible: false,
      reason: 'no plan available for given team size under ToS',
      breakeven_msgs: null,
    };
  }

  return {
    plan: best.plan.key,
    monthly: Math.round(best.monthly * 100) / 100,
    perSeat: best.plan.perSeat,
    totalSeats: best.totalSeats,
    eligible: true,
    // breakeven_msgs filled in by handler once API per-msg cost is known
    breakeven_msgs: null,
  };
}

// R9 Phase E Group F P2 · ROI break-even helper.
// Given a subscription plan's total monthly cost (already multiplied by seats)
// and the API-direct cost for one "average" message (input + output tokens at
// the chosen intensity, with cache discount), return the smallest msg/month
// volume above which the API path beats the subscription. Returns null when
// the plan is ineligible, has zero monthly (Enterprise · contact-sales), or
// when per-message cost is non-positive (degenerate case).
function computeBreakevenMsgs(
  planMonthly: number,
  apiMonthly: number,
  baselineMsgs: number
): number | null {
  if (!Number.isFinite(planMonthly) || planMonthly <= 0) return null;
  if (!Number.isFinite(apiMonthly) || apiMonthly <= 0) return null;
  if (!Number.isFinite(baselineMsgs) || baselineMsgs <= 0) return null;
  // perMsg cost on API path at this intensity = apiMonthly / baselineMsgs.
  // breakeven volume (msg/month) where seats × subscription == API token cost.
  const perMsg = apiMonthly / baselineMsgs;
  if (perMsg <= 0) return null;
  return Math.ceil(planMonthly / perMsg);
}

function pickBest(
  cc: PlanRecommendation,
  codex: PlanRecommendation,
  api: ApiRecommendation
): { vendor: Vendor; plan: string | null; monthly: number; reason: string } {
  const candidates: Array<{ vendor: Vendor; plan: string | null; monthly: number; reason: string }> = [];

  if (cc.eligible) {
    candidates.push({
      vendor: 'cc',
      plan: cc.plan,
      monthly: cc.monthly,
      reason: 'lowest cc plan that satisfies ToS + seat constraints',
    });
  }
  if (codex.eligible) {
    candidates.push({
      vendor: 'codex',
      plan: codex.plan,
      monthly: codex.monthly,
      reason: 'lowest codex plan that satisfies ToS + seat constraints',
    });
  }
  candidates.push({
    vendor: 'api',
    plan: null,
    monthly: api.monthly,
    reason: 'pure pay-as-you-go API tokens (no plan, no overage cliffs)',
  });

  candidates.sort((a, b) => a.monthly - b.monthly);
  return candidates[0]!;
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
  res.json(data);
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).send('POST only');
    return;
  }

  const body = await readJsonBody(req);
  if (!body) {
    jsonResponse(res, { error: 'invalid JSON body' }, 400);
    return;
  }

  const team = Math.max(1, Math.floor(body.team ?? 1));
  const intensity = body.intensity ?? 'medium';
  const model = body.model ?? 'sonnet';
  const cacheHit = clamp(body.cacheHit ?? 0.5, 0, 1);

  if (!INTENSITY_TOKENS[intensity]) {
    jsonResponse(res, { error: `invalid intensity: ${intensity}` }, 400);
    return;
  }
  if (!MODEL_PRICES[model]) {
    jsonResponse(res, { error: `invalid model: ${model}` }, 400);
    return;
  }

  const skippedDueToToS: string[] = [];
  const cc = recommendForVendor('cc', team, skippedDueToToS);
  const codex = recommendForVendor('codex', team, skippedDueToToS);
  const apiCost = computeApiCost(team, intensity, model, cacheHit);

  const apiRec: ApiRecommendation = {
    monthly: apiCost.monthly,
    model,
    tokensIn: apiCost.tokensIn,
    tokensOut: apiCost.tokensOut,
    cacheHitDiscount: cacheHit,
    breakeven_msgs: null,
  };

  // R9 Phase E Group F P2 · fill breakeven_msgs on subscription recs now
  // that we have apiCost. Total msgs at this intensity = msgPerSeat × team.
  const baselineMsgs = INTENSITY_MSGS[intensity] * team;
  if (cc.eligible) {
    cc.breakeven_msgs = computeBreakevenMsgs(cc.monthly, apiCost.monthly, baselineMsgs);
  }
  if (codex.eligible) {
    codex.breakeven_msgs = computeBreakevenMsgs(codex.monthly, apiCost.monthly, baselineMsgs);
  }

  const best = pickBest(cc, codex, apiRec);

  const result: Result = {
    recommendations: { cc, codex, api: apiRec },
    best,
    breakdown: {
      perSeatEnforced: team > 1,
      skippedDueToToS,
      cacheHitSavings: apiCost.cacheHitSavings,
    },
    disclaimer:
      'Prices reflect 2026 published rates. Plan limits (messages/month) are guidance; ' +
      'real billing depends on usage patterns and vendor ToS. Single-user plans (CC Pro, ' +
      'CC Max, Codex Plus, Codex Pro) cannot be shared across seats — for team>1 use Team/Enterprise.',
    meta: {
      generatedAt: new Date().toISOString(),
      modelUsed: model,
      source: 'static-pricing-v1',
    },
  };

  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=600');
  jsonResponse(res, result);
}
