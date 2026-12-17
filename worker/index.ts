import { handleApi } from '../src/api/handler';
import { buildRobotsTxt, buildSitemapXml } from '../src/shared/siteRoutes';
import { D1Repo, type D1Database } from './d1Repo';

interface Fetcher { fetch(request: Request): Promise<Response> }

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  /** Set with: npx wrangler secret put ADMIN_TOKEN (16+ random characters). */
  ADMIN_TOKEN?: string;
  /** Only needed when the frontend is hosted on a different origin (e.g. studysphere-44q.pages.dev). */
  FRONTEND_ORIGINS?: string;
  ADS_ENABLED?: string;
  RETENTION_DAYS?: string;
  APP_URL?: string;
}

const STATIC_SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Frame-Options': 'DENY',
};

function withSecurityHeaders(res: Response): Response {
  const next = new Response(res.body, res);
  for (const [key, value] of Object.entries(STATIC_SECURITY_HEADERS)) {
    if (!next.headers.has(key)) next.headers.set(key, value);
  }
  return next;
}

function siteOrigin(request: Request, env: Env): string {
  try {
    return new URL(env.APP_URL?.trim() || request.url).origin;
  } catch {
    return new URL(request.url).origin;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      const repo = new D1Repo(env.DB, env.ADS_ENABLED === 'true');
      const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
      return handleApi(request, repo, { adminToken: env.ADMIN_TOKEN, frontendOrigins: env.FRONTEND_ORIGINS }, ip);
    }

    if (url.pathname === '/robots.txt') {
      const base = siteOrigin(request, env);
      return new Response(buildRobotsTxt(base), {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', ...STATIC_SECURITY_HEADERS },
      });
    }

    if (url.pathname === '/sitemap.xml') {
      const base = siteOrigin(request, env);
      return new Response(buildSitemapXml(base), {
        headers: { 'Content-Type': 'application/xml; charset=utf-8', ...STATIC_SECURITY_HEADERS },
      });
    }

    return withSecurityHeaders(await env.ASSETS.fetch(request));
  },

  /** Daily cron: apply the data-retention policy for contact messages and rejected uploads. */
  async scheduled(_event: unknown, env: Env): Promise<void> {
    const days = Number(env.RETENTION_DAYS);
    await new D1Repo(env.DB, false).purgeOld(Number.isFinite(days) && days >= 7 ? days : 90);
  },
};
