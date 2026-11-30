// Download the client's photos/videos from a list of links (e.g. WhatsApp attachment URLs found in GoHighLevel).
// Usage: node scripts/fetch-media.mjs <urls.txt> [outDir=_inbox/raw]    (one link per line; blank lines and # comments ignored)
// Download straight away: messaging links can expire. Files are named 001, 002... with the right extension.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [list, out = '_inbox/raw'] = process.argv.slice(2);
if (!list) { console.error('Usage: node scripts/fetch-media.mjs urls.txt [outDir]'); process.exit(1); }
mkdirSync(out, { recursive: true });
const urls = [...new Set(readFileSync(list, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')))];
const EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/heic': '.heic', 'video/mp4': '.mp4', 'video/quicktime': '.mov', 'application/pdf': '.pdf' };
let ok = 0; const failed = [];
for (const [i, u] of urls.entries()) {
  try {
    const r = await fetch(u);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const type = (r.headers.get('content-type') || '').split(';')[0];
    const ext = EXT[type] || (u.match(/\.(jpe?g|png|webp|heic|mp4|mov|pdf)(\?|$)/i)?.[0].replace(/\?.*/, '') ?? '.bin');
    writeFileSync(join(out, `${String(i + 1).padStart(3, '0')}${ext}`), Buffer.from(await r.arrayBuffer()));
    ok++;
  } catch (e) { failed.push(`${u.slice(0, 80)} (${e.message})`); }
}
console.log(`downloaded ${ok}/${urls.length} to ${out}`);
if (failed.length) console.log('FAILED (links may have expired; re-fetch them from the chat):\n' + failed.join('\n'));
