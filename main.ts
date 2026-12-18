// Hands Foxfire Gambit in: copies the static game and its screenshots to the output folder and lets
// the kit's own library (vendor/makefun-game.ts, unchanged) write dossier.json from them.
// Node 22, standard library only, no network.   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repo = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own limits, so anything it would refuse is refused here first.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

for (const folder of ['game', 'screenshots']) {
  mkdirSync(join(output, folder), { recursive: true });
  cpSync(join(repo, folder), join(output, folder), { recursive: true });
}

try {
  writeFileSync(join(output, 'dossier.json'), buildDossier(output, caps));
  console.log('Foxfire Gambit handed in with', readdirSync(join(output, 'screenshots')).join(', '));
} catch (refusal) {
  if (!(refusal instanceof DossierError)) throw refusal;
  console.error('No dossier written:', refusal.message);
  process.exitCode = 1;
}
