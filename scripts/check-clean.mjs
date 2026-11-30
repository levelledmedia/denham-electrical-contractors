// Confirms no AI/provenance/location markers survive in the site's images. Usage: node scripts/check-clean.mjs [dir=public/images]
// Looks for EXIF/XMP/IPTC blocks, C2PA/JUMBF content credentials and known AI labels. Exit code 1 if anything is found.
import { readdirSync, readFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const DIR = process.argv[2] || 'public/images';
const BAD = /c2pa|jumb|contentcredentials|trainedAlgorithmicMedia|DigitalSourceType|OpenAI|Midjourney|Stable Diffusion|Firefly|made with ai|<x:xmpmeta/i;
let bad = 0, n = 0;
for (const f of readdirSync(DIR)) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(f)) continue;
  n++;
  const buf = readFileSync(join(DIR, f));
  const meta = await sharp(buf).metadata();
  const hits = [];
  if (meta.exif) hits.push('EXIF block'); if (meta.xmp) hits.push('XMP block'); if (meta.iptc) hits.push('IPTC block');
  const m = buf.toString('latin1').match(BAD); if (m) hits.push(`marker "${m[0]}"`);
  if (hits.length) { bad++; console.log(`DIRTY  ${f}: ${hits.join(', ')}`); }
}
console.log(bad ? `${bad} of ${n} images carry markers: run them through optimize-images.mjs` : `clean: ${n} images, no metadata or AI markers`);
process.exit(bad ? 1 : 0);
