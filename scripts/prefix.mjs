// Temporary test mode: when PREVIEW_BASE (e.g. /denham-electrical-contractors) is set, root links get that prefix so the site works at the github.io project URL.
// Not used once the custom domain is live (remove PREVIEW_BASE from the workflow).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const B = (process.env.PREVIEW_BASE || '').replace(/\/$/, '');
if (!B) process.exit(0);
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let n = 0;
for (const f of walk('dist').filter((f) => /\.(html|css)$/.test(f))) {
  let s = readFileSync(f, 'utf8');
  const o = s;
  s = s.replace(/((?:href|src|action|poster)=["'])\/(?!\/)/g, `$1${B}/`).replace(/url\((["']?)\/(?!\/)/g, `url($1${B}/`).replace(/(<link rel="canonical"[^>]*href=")[^"]*/g, '$&');
  s = s.replace(/location\.replace\("\/([^"]*)"\)/g, `location.replace("${B}/$1")`).replace(/url=\/(?!\/)/g, `url=${B}/`);
  if (s !== o) { writeFileSync(f, s); n++; }
}
console.log(`prefix: rewrote ${n} files with ${B}`);
