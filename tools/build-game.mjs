#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assembleGame } from './game-build/assemble.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const flag = process.argv[2] ?? '--check';
if (process.argv.length > 3 || !['--check', '--write'].includes(flag)) {
  console.error('Usage: node tools/build-game.mjs [--check|--write]');
  process.exitCode = 2;
} else {
  const outputs = assembleGame(root);
  const changed = [];
  for (const [relative, data] of outputs) {
    const file = join(root, relative);
    if (existsSync(file) && readFileSync(file).equals(data)) continue;
    changed.push(relative);
    if (flag === '--write') {
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, data);
    }
  }
  if (flag === '--write') {
    console.log('Updated ' + changed.length + ' of ' + outputs.size + ' generated game files.');
  } else if (changed.length) {
    console.error('Generated files out of date:\n  ' + changed.join('\n  '));
    console.error('Run npm run game:sync and review the generated diff.');
    process.exitCode = 1;
  } else {
    console.log('Verified ' + outputs.size + ' generated game files.');
  }
}
