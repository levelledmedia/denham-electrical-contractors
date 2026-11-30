// One child sitemap per branch of the site. URLs are listed parent first; priority falls with depth.
import type { APIRoute } from 'astro';
import { sections, xmlEscape, baseUrl } from '../lib/sitemap';

export function getStaticPaths() {
  return sections().map((s) => ({ params: { section: s.slug } }));
}

export const GET: APIRoute = ({ params, site }) => {
  const s = sections().find((x) => x.slug === params.section)!;
  const base = baseUrl(site);
  const today = new Date().toISOString().slice(0, 10);
  const urls = s.entries.map((e) => `  <!-- ${xmlEscape(e.note)} -->\n  <url><loc>${base}${e.path}</loc><lastmod>${today}</lastmod><priority>${e.priority.toFixed(1)}</priority></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<!-- ${xmlEscape(s.title)} -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
