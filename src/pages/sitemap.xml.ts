import type { APIRoute } from 'astro';
import { published } from '../lib/content';
export const GET: APIRoute = async ({ site }) => {
  const work = await published('work');
  const writing = await published('writing');
  const paths = ['/', '/work/', '/about/', '/experience/', '/leadership/', '/leadership-philosophy/', '/writing/', '/resume/', '/contact/', ...work.map((w) => `/work/${w.id}/`), ...writing.map((w) => `/writing/${w.id}/`)];
  if (work.some((w) => w.id === 'the-architecture-of-improvement')) paths.push('/work/the-architecture-of-improvement/evidence/');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
