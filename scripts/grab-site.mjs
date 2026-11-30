// Pull what a client's existing website offers: text summary, images (skipping tiny ones), logo candidates, brand colours.
// Usage: node scripts/grab-site.mjs <url> [outDir=_inbox/raw/site]
// Writes images to outDir, and _inbox/site-summary.json (title, description, phone/email links, social links, headings, colours, image list).
// Stock-photo hosts (Getty, Shutterstock, Unsplash...) are flagged "stock": do not reuse those as the client's own work.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';

const [url, out = '_inbox/raw/site'] = process.argv.slice(2);
if (!url) { console.error('Usage: node scripts/grab-site.mjs <url> [outDir]'); process.exit(1); }
mkdirSync(out, { recursive: true });
const UA = { 'user-agent': 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
const STOCK = /gettyimages|getty\/|shutterstock|unsplash|istockphoto|pexels|pixabay|stock/i;
// Site builders (GoDaddy etc.) serve resized copies: '.../photo.jpg/:/rs=w:600/...'. Ask for the untouched original instead.
const original = (u) => u.replace(/^(https?:\/\/img\d*\.wsimg\.com\/[^:]*?)\/:\/.*$/, '$1');
const abs = (u, base) => { try { return original(new URL(u, base).href); } catch { return null; } };
const page = async (u) => { const r = await fetch(u, { headers: UA, redirect: 'follow' }); return { html: await r.text(), final: r.url }; };

const { html, final } = await page(url);
const root = parse(html);
const imgs = new Map();
const add = (u, why) => { const a = u && abs(u.trim(), final); if (a && !a.startsWith('data:') && !/\.svg(\?|$)/i.test(a) && !imgs.has(a)) imgs.set(a, why); };
root.querySelectorAll('img').forEach((i) => { add(i.getAttribute('src') || i.getAttribute('data-src'), `img alt="${(i.getAttribute('alt') || '').slice(0, 60)}"`); (i.getAttribute('srcset') || '').split(',').forEach((s) => add(s.trim().split(' ')[0], 'srcset')); });
root.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"],link[rel~="icon"],link[rel="apple-touch-icon"]').forEach((m) => add(m.getAttribute('content') || m.getAttribute('href'), 'meta/icon'));
for (const m of html.matchAll(/url\(["']?([^"')]+\.(?:jpe?g|png|webp)[^"')]*)["']?\)/gi)) add(m[1], 'css background');
for (const m of html.matchAll(/https?:[^"'\s)]+\.(?:jpe?g|png|webp)[^"'\s)]*/gi)) add(m[0].replace(/&amp;/g, '&'), 'inline url');

const links = root.querySelectorAll('a[href]').map((a) => a.getAttribute('href'));
const social = [...new Set(links.map((l) => abs(l, final)).filter((l) => l && /facebook\.com|instagram\.com|tiktok\.com|linkedin\.com|youtube\.com|x\.com|twitter\.com|wa\.me|checkatrade|trustpilot|google\.com\/maps|g\.page|mybuilder|ratedpeople|trustatrader/i.test(l)))];
const tel = [...new Set(links.filter((l) => l?.startsWith('tel:')))], mail = [...new Set(links.filter((l) => l?.startsWith('mailto:')))];
const hex = [...html.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase());
const count = {}; hex.forEach((h) => (count[h] = (count[h] || 0) + 1));
const colours = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 8);

const saved = []; let n = 0;
for (const [u, why] of imgs) {
  try {
    const r = await fetch(u, { headers: UA }); if (!r.ok) continue;
    const b = Buffer.from(await r.arrayBuffer()); if (b.length < 8000) continue;
    const ext = (r.headers.get('content-type') || '').includes('png') ? '.png' : (r.headers.get('content-type') || '').includes('webp') ? '.webp' : '.jpg';
    const f = `${String(++n).padStart(3, '0')}${ext}`; writeFileSync(join(out, f), b);
    saved.push({ file: f, kb: Math.round(b.length / 1024), why, stock: STOCK.test(u), url: u });
  } catch {}
}
const text = (sel) => root.querySelectorAll(sel).map((e) => e.text.trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 30);
const summary = { url: final, title: root.querySelector('title')?.text.trim(), description: root.querySelector('meta[name="description"]')?.getAttribute('content'), headings: text('h1,h2,h3'), paragraphs: text('p,li').slice(0, 25), tel, mail, social, colourHexByFrequency: colours, images: saved };
writeFileSync('_inbox/site-summary.json', JSON.stringify(summary, null, 1));
console.log(`saved ${saved.length} images to ${out} (${saved.filter((s) => s.stock).length} look like stock). Summary: _inbox/site-summary.json`);

// Old URL list (for redirects, built in from the start): internal links on the home page plus every <loc> in /sitemap.xml (and any sitemap it points to). Writes _inbox/old-urls.txt, one path per line.
const origin = new URL(final).origin, paths = new Set(['/']);
const addPath = (u) => { try { const x = new URL(u, final); if (x.origin === origin && !/\.(jpe?g|png|webp|gif|svg|pdf|css|js|ico|xml)$/i.test(x.pathname)) paths.add(x.pathname.replace(/\/+$/, '') || '/'); } catch {} };
links.forEach(addPath);
const sitemaps = [`${origin}/sitemap.xml`]; const seen = new Set();
while (sitemaps.length && seen.size < 10) {
  const s = sitemaps.shift(); if (seen.has(s)) continue; seen.add(s);
  try { const t = await (await fetch(s, { headers: UA })).text(); for (const m of t.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) (/\.xml(\?|$)/i.test(m[1]) ? sitemaps.push(m[1]) : addPath(m[1])); } catch {}
}
writeFileSync('_inbox/old-urls.txt', [...paths].sort().join('\n') + '\n');
console.log(`old site paths: ${paths.size} saved to _inbox/old-urls.txt (map each to its nearest new page in public/_redirects)`);
