// Lullock — hand-in program: copies game/ and screenshots/ from this
// repository to the output directory and writes dossier.json with
// buildDossier from vendor/makefun-game.ts. Node standard library only.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = import.meta.dirname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
const gameFiles = readdirSync(join(outDir, 'game'), { recursive: true }).length;
const shotFiles = readdirSync(join(outDir, 'screenshots')).length;
console.log(`Lullock dossier written: ${dossier.length} bytes (${gameFiles} game entries, ${shotFiles} screenshots)`);
