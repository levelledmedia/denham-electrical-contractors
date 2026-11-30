// Quick health check of the machine for a WebGen build. Usage: node scripts/doctor.mjs
// (Claude checks the connected tools itself; this covers the computer.) Prints plain OK / FIX lines.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
const run = (c) => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return null; } };
const line = (ok, what, fix) => console.log(`${ok ? 'OK ' : 'FIX'}  ${what}${ok ? '' : '  ->  ' + fix}`);
const major = parseInt(process.versions.node, 10);
line(major >= 18, `Node ${process.versions.node}`, 'install the LTS version from nodejs.org, then reopen Claude');
line(!!run('npm -v'), 'npm', 'comes with Node: reinstall Node from nodejs.org');
let sharpOk = true; try { await import('sharp'); } catch { sharpOk = false; }
line(sharpOk, 'image tools (sharp)', 'run: npm install   (inside the project folder)');
line(!!run('ffmpeg -version'), 'ffmpeg (optional, only for shrinking videos)', 'optional: install from ffmpeg.org, or skip video compression');
line(!!run('git --version'), 'git (backups to GitHub)', 'macOS offers to install it: click Install, then reopen Claude');
const codexOk = !!run('command -v codex') || existsSync('/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex');
line(codexOk, 'Codex (only for generated photos)', 'optional: run  npm i -g @openai/codex  then  codex login');
line(existsSync(join(homedir(), '.claude/skills/humanizer/SKILL.md')), 'humanizer skill (final copy pass)', 'run:  git clone https://github.com/blader/humanizer ~/.claude/skills/humanizer');
line(!!run('composio --version'), 'Composio (GitHub, Apify, Cloudflare)', 'create a Composio account and install its command-line tool (the owner can help)');
let net = true; try { await fetch('https://www.google.com', { method: 'HEAD' }); } catch { net = false; }
line(net, 'internet', 'check the connection');
