// Turn a supplied logo (usually a JPEG on white) into site-ready files. Usage: node scripts/logo-prep.mjs <logo-file>
// Writes public/images/logo.png (trimmed, white made transparent), logo-light.png (for the dark footer) and favicon.png, and says whether
// the logo is WIDE (aspect > 1.3). If wide, set LOGO_WIDE = true in src/data/site.ts; if square/round, leave it false.
import sharp from 'sharp';
const file = process.argv[2];
if (!file) { console.error('Usage: node scripts/logo-prep.mjs <logo-file>'); process.exit(1); }
const trimmed = await sharp(file).flatten({ background: '#ffffff' }).trim({ background: '#ffffff', threshold: 18 }).toBuffer();
const { data, info } = await sharp(trimmed).raw().toBuffer({ resolveWithObject: true });
const pad = Math.round(info.width * 0.02), W = info.width + pad * 2, H = info.height + pad * 2;
const dark = Buffer.alloc(W * H * 4), light = Buffer.alloc(W * H * 4);
for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
  const i = (y * info.width + x) * info.channels, o = ((y + pad) * W + x + pad) * 4;
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  const a = 255 - Math.min(r, g, b);                      // white -> transparent, dark/colour -> opaque
  const k = a / 255 || 1;
  const un = [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round((v - 255 * (1 - k)) / k))));
  dark[o] = un[0]; dark[o + 1] = un[1]; dark[o + 2] = un[2]; dark[o + 3] = a;
  const neutral = Math.max(...un) - Math.min(...un) < 40;  // black/grey parts become white; brand colour is lightened
  const l = neutral ? [255, 255, 255] : un.map((v) => Math.round(v + (255 - v) * 0.35));
  light[o] = l[0]; light[o + 1] = l[1]; light[o + 2] = l[2]; light[o + 3] = a;
}
const out = (buf, name) => sharp(buf, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile(`public/images/${name}`);
await out(dark, 'logo.png'); await out(light, 'logo-light.png');
await sharp(`public/images/logo.png`).resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/images/favicon.png');
const ratio = W / H;
console.log(`logo.png + logo-light.png written (${W}x${H}, aspect ${ratio.toFixed(2)}): ${ratio > 1.3 ? 'WIDE -> set LOGO_WIDE = true in src/data/site.ts' : 'square/round -> keep LOGO_WIDE = false'}`);
