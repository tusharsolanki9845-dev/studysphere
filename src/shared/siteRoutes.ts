export const PUBLIC_SITE_PATHS = [
  '/',
  '/explore',
  '/universities',
  '/aktu',
  '/courses',
  '/school',
  '/subjects',
  '/syllabus',
  '/notes',
  '/pyq',
  '/tools',
  '/my-study',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/copyright-policy',
] as const;

export function buildSitemapXml(origin: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PUBLIC_SITE_PATHS.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
}

export function buildRobotsTxt(origin: string): string {
  return `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nSitemap: ${origin}/sitemap.xml\n`;
}
