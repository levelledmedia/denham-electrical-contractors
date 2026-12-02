// GitHub Pages ignores _redirects, so turn it into small HTML redirect pages (meta refresh + canonical + JS) after the build.
// Wildcard rules (/category/blog/*, /author/*) can't be files: 404.html sends those paths to the home page.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const SITE = (process.env.WEBGEN_SITE || 'https://decltd.uk').replace(/\/$/, '');
const page = (to) => `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Redirecting…</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0;url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><a href="${to}">Continue</a></body></html>`;
let n = 0;
for (const line of readFileSync('public/_redirects', 'utf8').split('\n')) {
  const [from, to] = line.trim().split(/\s+/);
  if (!from || from.startsWith('#') || from.includes('*') || !from.endsWith('/')) continue;
  const dir = join('dist', from);
  if (existsSync(join(dir, 'index.html'))) continue;
  mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'index.html'), page(to)); n++;
}
const p404 = readFileSync('public/_redirects', 'utf8').split('\n').filter((l) => l.includes('*') && !l.startsWith('#')).map((l) => l.trim().split(/\s+/)[0].replace('*', ''));
writeFileSync('dist/404.html', `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Page not found</title><meta name="robots" content="noindex"><script>var p=location.pathname;if(${JSON.stringify(p404)}.some(function(x){return p.indexOf(x)===0}))location.replace('/')</script></head><body style="font-family:sans-serif;text-align:center;padding:60px"><h1>Page not found</h1><p><a href="/">Back to the home page</a></p></body></html>`);
console.log(`redirects: ${n} redirect pages + 404.html`);
