// Optimise client media in one pass (no AI tokens needed).
// Usage (from the project folder): node scripts/optimize-images.mjs [inputDir=_inbox/raw] [outDir=_inbox/optimized]
// - fixes phone rotation, strips location/metadata, caps the long edge at 2200px, saves quality-82 JPEG (no visible loss)
// - skips tiny files (icons/stickers under 400px), groups near-duplicates, writes manifest.json
// - videos are only listed (compress with ffmpeg if installed, see integrations.md)
import { readdirSync, mkdirSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const IN = process.argv[2] || '_inbox/raw';
const OUT = process.argv[3] || '_inbox/optimized';
if (!existsSync(IN)) { console.error(`No folder ${IN}. Put the client's photos there first.`); process.exit(1); }
mkdirSync(OUT, { recursive: true });
const IMG = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic', '.avif', '.tiff']);
const VID = new Set(['.mp4', '.mov', '.m4v', '.webm', '.3gp']);
const files = readdirSync(IN, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => e.name).sort();
const manifest = [], videos = [], skipped = [];
const hashes = [];

const ahash = async (buf) => {
  const px = await sharp(buf).resize(16, 16, { fit: 'fill' }).greyscale().raw().toBuffer();
  const avg = px.reduce((a, b) => a + b, 0) / px.length;
  return [...px].map((p) => (p > avg ? 1 : 0)).join('');
};
const dist = (a, b) => [...a].filter((c, i) => c !== b[i]).length;

let n = 0;
for (const f of files) {
  const ext = extname(f).toLowerCase();
  if (VID.has(ext)) { videos.push({ file: f, mb: +(statSync(join(IN, f)).size / 1e6).toFixed(1) }); continue; }
  if (!IMG.has(ext)) { skipped.push({ file: f, why: 'not an image' }); continue; }
  try {
    const img = sharp(join(IN, f), { failOn: 'none' }).rotate();
    const meta = await sharp(await img.clone().toBuffer()).metadata();
    if (Math.max(meta.width, meta.height) < 400) { skipped.push({ file: f, why: 'too small (icon/sticker)' }); continue; }
    const name = `${String(++n).padStart(2, '0')}-${basename(f, ext).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30)}.jpg`;
    const out = await img.resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer({ resolveWithObject: true });
    writeFileSync(join(OUT, name), out.data);
    const h = await ahash(out.data);
    let group = hashes.findIndex((x) => dist(x, h) <= 10);
    if (group === -1) { hashes.push(h); group = hashes.length - 1; }
    manifest.push({ n, file: name, from: f, w: out.info.width, h: out.info.height, kb: Math.round(out.info.size / 1024), dupGroup: group + 1 });
  } catch (e) { skipped.push({ file: f, why: String(e.message).slice(0, 80) }); }
}
const dupes = {};
for (const m of manifest) (dupes[m.dupGroup] ||= []).push(m.n);
const dupGroups = Object.values(dupes).filter((g) => g.length > 1);
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify({ photos: manifest, videos, skipped, nearDuplicates: dupGroups }, null, 1));
console.log(`optimised ${manifest.length} photos -> ${OUT} | ${videos.length} videos listed | ${skipped.length} skipped | near-duplicate sets: ${JSON.stringify(dupGroups)}`);
if (skipped.length) console.log('skipped:', skipped.map((s) => `${s.file} (${s.why})`).join('; '));
