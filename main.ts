// SPORELIGHT — The Forest That Woke at Dusk (best-open-world-game-20261224-0000)
// Hands the game in: copies game/ and screenshots/ beside this file to
// /output (MAKEFUN_OUTPUT_DIR outside the grader) and writes the dossier
// the judge reads, built with the kit's vendored library, unchanged.
// The game itself is one self-contained file: game/index.html — an
// isometric 96x96-tile bioluminescent mushroom forest crossed on
// foot, by firefly beetle-cart and by lily skiff, with six linked quests and eight named landmarks.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps: at most 4 screenshots of 256 KiB, game/ within
// 993 entries and 48 MiB, paths within 1000 bytes.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('sporelight: game, screenshots and dossier written to ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('sporelight: dossier refused: ' + err.message);
  process.exitCode = 1;
}
