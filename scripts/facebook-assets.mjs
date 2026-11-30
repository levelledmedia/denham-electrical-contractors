// Makes the two images a new Facebook page needs, from the site's own files: a square profile picture (the logo on white) and a cover image (the hero).
// Usage: node scripts/facebook-assets.mjs   (writes _inbox/facebook/profile.png and cover.jpg; upload them by hand on the page)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('_inbox/facebook', { recursive: true });
await sharp('public/images/logo.png').resize(520, 520, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).png().toFile('_inbox/facebook/profile.png');
await sharp('public/images/hero.webp').resize(1640, 624, { fit: 'cover', position: 'attention' }).jpeg({ quality: 88, mozjpeg: true }).toFile('_inbox/facebook/cover.jpg');
console.log('written: _inbox/facebook/profile.png (square logo) and _inbox/facebook/cover.jpg (1640x624)');
