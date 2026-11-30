// Suggest brand colours from a logo (or any image). Usage: node scripts/brand-colors.mjs <image> [count=5]
// Prints the most common non-white, non-grey colours as hex with their share. A suggestion only: confirm with the owner.
import sharp from 'sharp';
const [file, count = 5] = process.argv.slice(2);
if (!file) { console.error('Usage: node scripts/brand-colors.mjs <image> [count]'); process.exit(1); }
const { data } = await sharp(file).flatten({ background: '#ffffff' }).resize(400, 400, { fit: 'inside' }).raw().toBuffer({ resolveWithObject: true });
const bins = {};
for (let i = 0; i < data.length; i += 3) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  if (mx > 235 && mn > 225) continue;            // white-ish background
  if (mx - mn < 28) continue;                     // grey / black / near-neutral
  if ((mx + mn) / 2 > 175) continue;              // pale anti-aliasing blends, not the real colour
  const k = [r, g, b].map((v) => Math.round(v / 16) * 16).join(',');
  (bins[k] ||= { n: 0, r: 0, g: 0, b: 0 }); bins[k].n++; bins[k].r += r; bins[k].g += g; bins[k].b += b;
}
const total = Object.values(bins).reduce((a, x) => a + x.n, 0) || 1;
const sat = (x) => { const r = x.r / x.n, g = x.g / x.n, b = x.b / x.n; const m = Math.max(r, g, b); return m ? (m - Math.min(r, g, b)) / m : 0; };
const score = (x) => x.n * sat(x) ** 2; // favour vivid colours over washed-out blends
const hex = (x) => '#' + [x.r, x.g, x.b].map((v) => Math.round(v / x.n).toString(16).padStart(2, '0')).join('');
const top = Object.values(bins).sort((a, b) => score(b) - score(a)).slice(0, +count);
console.log(top.length ? top.map((x) => `${hex(x)}  ${Math.round((100 * x.n) / total)}%`).join('\n') : 'No clear brand colour found (logo is black/white/grey). Ask the owner.');
