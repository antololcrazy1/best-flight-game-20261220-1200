// Sky Courier: Golden Ring Run — make.fun entrypoint (Node 22, stdlib only).
// The game itself is the static page in game/index.html (vanilla canvas,
// no CDN, no network). This program hands the entry in: it copies game/
// and screenshots/ beside this file into the output directory and writes
// dossier.json there with the vendored make.fun library, which is the
// summary the judge reads. First screenshot by name is the cover.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Local play:   node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Scorer caps: at most 4 screenshots of 256 KiB each, game tree within
// the file-count / byte / path limits the gate enforces.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Sky Courier: dossier.json written to', out);
  console.log('Sky Courier: game/index.html + screenshots/ handed in; first screenshot is the cover.');
} catch (err) {
  console.error('Sky Courier: dossier refused:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
