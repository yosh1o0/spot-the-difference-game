// Twin Pictures — entry program (Node 22, standard library only).
//
// The game is the static site under game/: one self-contained index.html
// painting three spot-the-difference scenes (Harbor Morning, The Corner
// Bakery, Garden Party) twice each, side by side, with 8/9/10 deliberate
// differences, found markers, a remaining counter, timer, score, streaks,
// hints and a wrong-click penalty. Keyboard and mouse, offline, no assets;
// ?shot=play|bakery|garden|start stages the screenshots.
//
// This program hands the entry in: it copies game/ and screenshots/ beside
// this file into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally), sanity-checks the screenshots against the
// scorer's caps, and writes dossier.json with the vendored make.fun library.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer enforces: at most 4 screenshots of 256 KiB each, a
// bounded game/ tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`${name}/ is missing beside main.ts`);
  cpSync(src, join(out, name), { recursive: true });
}

function checkScreenshots(): string[] {
  const dir = join(here, 'screenshots');
  const names = readdirSync(dir).filter((n) => !n.startsWith('.')).sort();
  if (names.length < 3 || names.length > 4) {
    throw new Error(`screenshots/ holds ${names.length} files; the entry needs 3 or 4`);
  }
  return names.map((name) => {
    const bytes = statSync(join(dir, name)).size;
    if (bytes > 262144) throw new Error(`screenshots/${name} is ${bytes} bytes (max 262144)`);
    const head = readFileSync(join(dir, name)).subarray(0, 3);
    const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e;
    if (!isJpeg && !isPng) throw new Error(`screenshots/${name} is neither JPEG nor PNG`);
    return `${name} (${bytes} bytes)`;
  });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');
const shots = checkScreenshots();

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const gameFiles = readdirSync(join(out, 'game'), { recursive: true })
    .filter((p) => statSync(join(out, 'game', String(p))).isFile());
  console.log('Twin Pictures — hand-in complete');
  const indexBytes = statSync(join(out, 'game', 'index.html')).size;
  console.log(`  game files: ${gameFiles.join(', ')} (index.html ${indexBytes} bytes)`);
  console.log(`  screenshots: ${shots.join(', ')}`);
  console.log(`  dossier.json: ${dossier.length} bytes`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`buildDossier refused this entry: ${err.message}`);
    console.error('Check the caps: 3-4 screenshots, each <=256 KiB, game/index.html present.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
