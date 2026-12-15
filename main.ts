// Twin Pictures — make.fun entry program (Node 22+, standard library only).
//
// The game is the static site in game/: one self-contained index.html with
// three spot-the-difference scenes drawn as inline SVG, no network and no
// external assets. This program packages the entry for judging: it copies
// game/ and screenshots/ into the output directory and writes dossier.json
// there with the vendored make.fun library.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
//   node serve.ts                                         # play locally

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// This competition's dossier caps: up to four screenshots of 256 KiB each,
// plus the text and game-size budgets the builder enforces.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
for (const name of ["game", "screenshots"]) {
  const src = join(here, name);
  if (!existsSync(src)) {
    console.error(`main.ts: expected ${name}/ beside main.ts, but it is missing`);
    process.exit(1);
  }
  cpSync(src, join(out, name), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  const cap = 1536 * 1024; // dossiers over 1536 KiB are refused
  console.log(`dossier.json written: ${dossier.length} bytes (cap ${cap})`);
  if (dossier.length > cap) {
    console.error("main.ts: dossier exceeds the size cap");
    process.exitCode = 1;
  }
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: could not build dossier.json: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
