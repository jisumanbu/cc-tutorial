// vercel.ts — managed by ux-optimization-round (Phase 3 Group F)
// Replaces vercel.json (backed up to vercel.json.bak).
//
// 2026 Vercel config-as-code: TS file at repo root exporting `default`
// and a named `config`. Functions in `/api/*.ts` are auto-discovered as
// Fluid Compute Node.js functions (no edge runtime).

import type { VercelConfig } from './types/vercel-config';

export const config: VercelConfig = {
  // Pure static site at /site + Vercel Functions at /api.
  buildCommand: '',
  outputDirectory: 'site',
  framework: null,
  cleanUrls: true,
  trailingSlash: false,

  headers: [
    {
      // Long-lived cache for hashed-ish static assets under /site.
      source: '/site/(.*)\\.(css|js|woff2|png|jpg|svg)',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=86400, immutable' },
      ],
    },
    {
      // Baseline security headers across the whole site.
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
    {
      // HTML/JS/CSS at the root of /site is short-cache + must-revalidate.
      source: '/(.*)\\.(js|css|html)',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=300, must-revalidate' },
      ],
    },
  ],

  redirects: [
    { source: '/', destination: '/v2-terminal.html', permanent: false },
  ],

  // Functions in /api are auto-discovered (Vercel default for Fluid Compute).
};

export default config;
