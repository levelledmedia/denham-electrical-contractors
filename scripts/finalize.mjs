// Final-site step (runs after `astro build` with WEBGEN_FINAL=1): keep only the chosen variant of every section.
// Source files keep ALL variants; only the built HTML in dist/ is pruned. Design mode: `npm run dev` or `npm run build:design`.
// Indexing is never switched off: no noindex tag, robots.txt always allows crawling (the temporary pages.dev address is simply never linked anywhere).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';

const DIST = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

let pages = 0, removed = 0;
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const root = parse(readFileSync(file, 'utf8'), { comment: true, blockTextElements: { script: true, style: true, pre: true } });
  for (const v of root.querySelectorAll('.variant[hidden]')) { v.remove(); removed++; }
  for (const sw of root.querySelectorAll('.vsw, .vsw-stack, .vsw-style')) sw.remove();
  const out = root.toString();
  if (/class="[^"]*\b(vsw|vsw-stack|vsw-style|flipsw)\b|<[^>]+class="variant"[^>]*\bhidden\b/.test(out)) { console.error(`finalize: design switcher or unchosen variant left in ${file}; refusing to publish`); process.exit(1); }
  writeFileSync(file, root.toString().replace(/<!--[\s\S]*?-->/g, ''));
  pages++;
}
const SITE = process.env.WEBGEN_SITE?.replace(/\/$/, '');
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n${SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ''}`);
console.log(`finalize: ${pages} pages, ${removed} unused variants removed`);
