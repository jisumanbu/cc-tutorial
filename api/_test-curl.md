# API smoke tests

Two Vercel Functions live under `/api`:

- `POST /api/calc-cost`   — pure compute, ToS-aware cost recommendation
- `POST /api/grade-prompt` — Claude Sonnet 4.6 prompt grader

Run locally with `vercel dev` (or `npm run dev`). Defaults to `http://localhost:3000`.

---

## 1. `POST /api/calc-cost`

Pure compute. No env vars required.

### Request body

```jsonc
{
  "team": 7,                // integer >= 1
  "intensity": "medium",    // "light" | "medium" | "heavy"
  "model": "sonnet",        // "sonnet" | "opus" | "haiku" — for API direct cost
  "cacheHit": 0.6           // 0..1 — fraction of input tokens served from prompt cache
}
```

### Curl — single user, light, sonnet

```bash
curl -sS http://localhost:3000/api/calc-cost \
  -H 'Content-Type: application/json' \
  -d '{"team":1,"intensity":"light","model":"sonnet","cacheHit":0.5}' | jq .
```

Expected (shape):

```json
{
  "recommendations": {
    "cc":    { "plan": "cc-pro",     "monthly": 20,  "perSeat": false, "totalSeats": 1, "eligible": true },
    "codex": { "plan": "codex-plus", "monthly": 20,  "perSeat": false, "totalSeats": 1, "eligible": true },
    "api":   { "monthly": 1.65, "model": "sonnet", "tokensIn": 200000, "tokensOut": 60000, "cacheHitDiscount": 0.5 }
  },
  "best": { "vendor": "api", "plan": null, "monthly": 1.65, "reason": "..." },
  "breakdown": { "perSeatEnforced": false, "skippedDueToToS": [], "cacheHitSavings": 0.27 },
  "disclaimer": "...",
  "meta": { "generatedAt": "...", "modelUsed": "sonnet", "source": "static-pricing-v1" }
}
```

### Curl — team of 7, heavy, opus (the NP0-1 ToS regression test)

```bash
curl -sS http://localhost:3000/api/calc-cost \
  -H 'Content-Type: application/json' \
  -d '{"team":7,"intensity":"heavy","model":"opus","cacheHit":0.3}' | jq .
```

Expected:

- `recommendations.cc.plan === "cc-team"` (NOT `"cc-pro"`)
- `recommendations.cc.monthly === 175` (25 × 7), NOT 140 (20 × 7 — ToS violation)
- `breakdown.skippedDueToToS` includes `"cc-pro"`, `"cc-max"`, `"codex-plus"`, `"codex-pro"`
- `breakdown.perSeatEnforced === true`
- `recommendations.codex.eligible === false` (no per-seat Codex plan published)

This is the exact failure mode from `.team-reports/marcus-senior.md` §1.

---

## 2. `POST /api/grade-prompt`

Calls Anthropic API. Requires:

```bash
export ANTHROPIC_API_KEY=sk-ant-...
```

### Request body

```jsonc
{
  "goal":        "add a debounce to the search input on /site/v2-terminal.html",
  "context":     "site/v2-extras.js wires #search; vanilla JS, no framework",
  "constraints": "do not pull in lodash; keep bundle <2kb gzipped; preserve existing keyboard shortcuts",
  "done":        "typing fires fetch only after 250ms of inactivity; existing tests in site/__tests__ still pass",
  "vendor":      "cc"
}
```

### Curl

```bash
curl -sS http://localhost:3000/api/grade-prompt \
  -H 'Content-Type: application/json' \
  -d @- <<'EOF' | jq .
{
  "goal":        "add a debounce to the search input on /site/v2-terminal.html",
  "context":     "site/v2-extras.js wires #search; vanilla JS, no framework",
  "constraints": "do not pull in lodash; keep bundle <2kb gzipped; preserve existing keyboard shortcuts",
  "done":        "typing fires fetch only after 250ms of inactivity; existing tests still pass",
  "vendor":      "cc"
}
EOF
```

Expected (shape):

```json
{
  "scores": {
    "goal":        { "score": 5, "hint": "..." },
    "context":     { "score": 4, "hint": "..." },
    "constraints": { "score": 5, "hint": "..." },
    "done":        { "score": 4, "hint": "..." }
  },
  "overall": 4.5,
  "missing": [],
  "suggestions": ["...", "..."],
  "meta": { "model": "claude-sonnet-4-6", "cached": false }
}
```

### Fallback behaviors

| Condition                          | HTTP | Body                                                          |
|------------------------------------|------|---------------------------------------------------------------|
| `ANTHROPIC_API_KEY` not set        | 503  | `{ fallbackToHeuristic: true, error: "set ANTHROPIC_API_KEY env var" }` |
| Anthropic SDK throws               | 200  | `{ fallbackToHeuristic: true, error: "anthropic sdk error: ..." }`      |
| Model returns non-JSON             | 200  | `{ fallbackToHeuristic: true, error: "model returned non-JSON response" }` |

The front-end (v2-extras.js) should treat any response containing
`fallbackToHeuristic: true` as a signal to fall back to the local regex
heuristic — never as a hard error.

---

## Local env setup

```bash
cd /Users/jliu/Projects/cc-tutorial
npm install
export ANTHROPIC_API_KEY=sk-ant-...
npm run dev   # vercel dev — exposes /api/* on http://localhost:3000
```

For Vercel-side env, set `ANTHROPIC_API_KEY` per environment:

```bash
vercel env add ANTHROPIC_API_KEY production
vercel env add ANTHROPIC_API_KEY preview
vercel env add ANTHROPIC_API_KEY development
```
