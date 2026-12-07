import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repository = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const gameSource = join(repository, 'game');
const screenshotSource = join(repository, 'screenshots');

if (!existsSync(gameSource) || !existsSync(screenshotSource)) {
  throw new Error('The hand-in needs game/ and screenshots/ beside main.ts.');
}

mkdirSync(output, { recursive: true });
for (const name of ['game', 'screenshots']) {
  rmSync(join(output, name), { recursive: true, force: true });
}
rmSync(join(output, 'dossier.json'), { force: true });
cpSync(gameSource, join(output, 'game'), { recursive: true, force: true });
cpSync(screenshotSource, join(output, 'screenshots'), { recursive: true, force: true });

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(output, 'dossier.json'), buildDossier(output, caps));
console.log('Prepared game/, screenshots/ and dossier.json.');

