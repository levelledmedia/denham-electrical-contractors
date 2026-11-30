// Sitemap index: one child sitemap per branch of the site (see src/lib/sitemap.ts).
import type { APIRoute } from 'astro';
import { sections, xmlEscape, baseUrl } from '../lib/sitemap';

export const GET: APIRoute = ({ site }) => {
  const base = baseUrl(site);
  const today = new Date().toISOString().slice(0, 10);
  const body = sections().map((s) => `  <!-- ${xmlEscape(s.title)} (${s.entries.length} pages) -->\n  <sitemap><loc>${base}/sitemap-${s.slug}.xml</loc><lastmod>${today}</lastmod></sitemap>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
