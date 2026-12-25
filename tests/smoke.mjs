// Smoke test: the hand-in bundle builds and the game file is self-contained.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = mkdtempSync(join(tmpdir(), 'sporelight-'));
execFileSync('node', [join(root, 'main.ts')], {
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: out }, stdio: 'pipe',
});
const dossier = JSON.parse(readFileSync(join(out, 'dossier.json'), 'utf8'));
if (!dossier || typeof dossier !== 'object') throw new Error('no dossier');
if (!existsSync(join(out, 'game', 'index.html'))) throw new Error('no game/index.html');
const shots = readdirSync(join(out, 'screenshots'));
if (shots.length < 3 || shots.length > 4) throw new Error('screenshots: ' + shots.length);
for (const s of shots) {
  const n = statSync(join(out, 'screenshots', s)).size;
  if (n > 262144) throw new Error(s + ' over 256 KiB: ' + n);
}
const html = readFileSync(join(root, 'game', 'index.html'), 'utf8');
if (/https?:\/\//.test(html)) throw new Error('game references the network');
for (const needle of ['SPORELIGHT', 'Heartcap', 'beetle-cart', 'lily skiff',
                      'QUESTS', 'LANDMARKS', 'drawMinimap', 'shot']) {
  if (!html.includes(needle)) throw new Error('missing: ' + needle);
}
console.log('smoke ok: dossier built, ' + shots.length + ' screenshots, game offline, ' +
  html.split('\n').length + ' lines');
