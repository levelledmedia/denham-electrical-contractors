// Make the site's images light (always run before launch; part of every build). Usage: npm run webify
//  - photos (jpg/png, and any WebP over budget): WebP, max 1600px wide (hero 1800), quality, then size, stepped down until under a budget
//    (about 170KB for a photo, 280KB for the hero), keeping the picture sharp. Same idea as tools like iLoveIMG: smart lossy compression.
//  - logos / favicon PNGs: palette-quantised PNG (about 80% smaller, no visible change).
//  - public/og.jpg: 1200x630 share image from the hero (mozjpeg).
// Safe to re-run. Rewrites image names in src/ when a jpg/png becomes WebP.
import { readdirSync, readFileSync, writeFileSync, unlinkSync, statSync, renameSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const IMG = 'public/images', LOGO = /^(logo|logo-light|favicon)[^/]*\.png$/i;
const all = readdirSync(IMG);
const renamed = [];
let before = 0, after = 0;

async function toWebp(src, out, { width, budget }) {
  const raw = await sharp(src).rotate().toBuffer();
  let best;
  for (const w of [width, 1400, 1200, 1000]) {
    if (w > width) continue;
    const buf = await sharp(raw).resize({ width: w, height: w, fit: 'inside', withoutEnlargement: true }).toBuffer();
    for (const q of [76, 70, 64]) {
      best = await sharp(buf).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer();
      if (best.length <= budget) break;
    }
    if (best.length <= budget) break;
  }
  writeFileSync(out + '.tmp', best); renameSync(out + '.tmp', out);
  return best.length;
}

for (const f of all) {
  const p = join(IMG, f), ext = extname(f).toLowerCase(), isHero = /^hero\./i.test(f);
  if (LOGO.test(f)) {
    // logos are shown at most about 220px wide (2x for retina), so anything wider is shrunk; palette-compressed PNG
    const meta = await sharp(p).metadata(), b = statSync(p).size;
    if (b > 40000 || meta.width > 700) {
      const buf = await sharp(p).resize({ width: 700, withoutEnlargement: true }).png({ palette: true, quality: 85, effort: 10, compressionLevel: 9 }).toBuffer();
      if (buf.length < b) { writeFileSync(p, buf); before += b; after += buf.length; }
    }
    continue;
  }
  if (!/\.(jpe?g|png|webp)$/.test(ext)) continue;
  const opts = { width: isHero ? 1800 : 1600, budget: isHero ? 280000 : 170000 };
  const b = statSync(p).size;
  if (ext === '.webp') {
    if (b <= opts.budget) continue; // already light
    before += b; after += await toWebp(p, p, opts); continue;
  }
  const out = join(IMG, basename(f, extname(f)) + '.webp');
  before += b; after += await toWebp(p, out, opts);
  unlinkSync(p); renamed.push([f, basename(out)]);
}

const ogSource = readdirSync(IMG).find((f) => /^hero\.(jpe?g|webp|png)$/i.test(f));
if (ogSource) await sharp(join(IMG, ogSource)).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 78, mozjpeg: true }).toFile('public/og.jpg');

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
for (const file of walk('src').filter((f) => /\.(ts|astro|js|mjs)$/.test(f))) {
  let s = readFileSync(file, 'utf8'), changed = false;
  for (const [a, b] of renamed) if (s.includes(a)) { s = s.split(a).join(b); changed = true; }
  if (changed) writeFileSync(file, s);
}
console.log(`webify: ${renamed.length} converted, ${(before / 1048576).toFixed(2)}MB -> ${(after / 1048576).toFixed(2)}MB on the files touched${ogSource ? ', og.jpg made' : ''}`);
