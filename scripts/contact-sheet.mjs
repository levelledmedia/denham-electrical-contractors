// Build numbered contact sheets so the whole photo set can be reviewed by looking at 1-2 images instead of dozens.
// Usage: node scripts/contact-sheet.mjs [dir=_inbox/optimized]   -> writes <dir>/sheet-1.jpg, sheet-2.jpg ... (30 photos each)
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const DIR = process.argv[2] || '_inbox/optimized';
const files = readdirSync(DIR).filter((f) => /^\d+-.*\.jpg$/.test(f)).sort();
const T = 260, COLS = 6, PER = 30, GAP = 6, LABEL = 22;
for (let s = 0; s * PER < files.length; s++) {
  const part = files.slice(s * PER, (s + 1) * PER);
  const rows = Math.ceil(part.length / COLS);
  const comps = [];
  for (let i = 0; i < part.length; i++) {
    const x = (i % COLS) * (T + GAP), y = Math.floor(i / COLS) * (T + LABEL + GAP);
    const thumb = await sharp(join(DIR, part[i])).resize(T, T, { fit: 'cover' }).jpeg({ quality: 70 }).toBuffer();
    const num = parseInt(part[i], 10);
    const label = Buffer.from(`<svg width="${T}" height="${LABEL}"><rect width="100%" height="100%" fill="#222"/><text x="6" y="16" font-family="Arial" font-size="15" fill="#fff">#${num}</text></svg>`);
    comps.push({ input: thumb, left: x, top: y }, { input: label, left: x, top: y + T });
  }
  const W = COLS * T + (COLS - 1) * GAP, H = rows * (T + LABEL + GAP);
  const out = await sharp({ create: { width: W, height: H, channels: 3, background: '#fff' } }).composite(comps).jpeg({ quality: 72 }).toBuffer();
  writeFileSync(join(DIR, `sheet-${s + 1}.jpg`), out);
  console.log(`sheet-${s + 1}.jpg: photos #${parseInt(part[0], 10)}-#${parseInt(part.at(-1), 10)}`);
}
