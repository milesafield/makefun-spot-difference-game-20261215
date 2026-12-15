// Hand-in program for 雙畫偵探社 (Twin Picture Detectives).
// Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json with the kit's buildDossier.
// The grader mounts /output itself (root-owned) and runs this as an
// unprivileged user, so we only ever clear the entries *inside* the
// output directory — never remove, rename or chmod the directory itself.
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

function clearEntries(dir: string): void {
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  chmodSync(to, 0o755);
  let files = 0;
  const entries = readdirSync(from, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) {
      files += copyTree(src, dst);
    } else if (entry.isFile()) {
      copyFileSync(src, dst);
      chmodSync(dst, 0o644);
      files += 1;
    } else {
      throw new Error('refusing to copy non-regular file: ' + src);
    }
  }
  return files;
}

function main(): void {
  const gameSrc = join(repoRoot, 'game');
  const shotsSrc = join(repoRoot, 'screenshots');
  if (!existsSync(join(gameSrc, 'index.html'))) {
    throw new Error('game/index.html is missing');
  }
  if (!statSync(shotsSrc).isDirectory()) {
    throw new Error('screenshots/ is missing');
  }
  mkdirSync(outputDir, { recursive: true });
  clearEntries(outputDir);
  const gameFiles = copyTree(gameSrc, join(outputDir, 'game'));
  const shotFiles = copyTree(shotsSrc, join(outputDir, 'screenshots'));
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  chmodSync(dossierPath, 0o644);
  console.log(
    'handed in ' + gameFiles + ' game files and ' + shotFiles +
    ' screenshots; dossier.json is ' + dossier.length + ' bytes',
  );
}

main();
