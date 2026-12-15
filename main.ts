// Twin Pictures — entry program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained
// index.html: three spot-the-difference scenes drawn as inline SVG, no
// network, no external assets). This program hands it in: it copies game/
// and screenshots/ beside itself into the output directory and writes
// dossier.json there with the vendored make.fun library, which is how the
// judge reads the entry.
//
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it:  node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps for this competition's dossier: at most four screenshots of at most
// 256 KiB each, and the text budget the dossier builder truncates to.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyInto(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) {
    console.error(`main.ts: ${name}/ is missing beside main.ts`);
    process.exitCode = 1;
    return;
  }
  cpSync(src, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyInto('game');
copyInto('screenshots');
if (process.exitCode) process.exit(process.exitCode);

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const cap = 1572864; // this competition refuses a dossier over 1536 KiB
  console.log(`dossier.json written (${dossier.length} bytes, cap ${cap})`);
  if (dossier.length > cap) process.exitCode = 1;
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
