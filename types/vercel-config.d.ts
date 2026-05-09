// types/vercel-config.d.ts
// Ambient typing placeholder for `@vercel/config` (which may not yet be on npm
// in this environment). Kept narrow on purpose — only the fields we actually
// use in vercel.ts. Extend as needed.

export interface VercelHeader {
  key: string;
  value: string;
}

export interface VercelHeaderRule {
  source: string;
  headers: VercelHeader[];
}

export interface VercelRewriteRule {
  source: string;
  destination: string;
}

export interface VercelRedirectRule {
  source: string;
  destination: string;
  permanent?: boolean;
}

export interface VercelConfig {
  buildCommand?: string;
  outputDirectory?: string;
  framework?: string | null;
  cleanUrls?: boolean;
  trailingSlash?: boolean;
  headers?: VercelHeaderRule[];
  rewrites?: VercelRewriteRule[];
  redirects?: VercelRedirectRule[];
}
