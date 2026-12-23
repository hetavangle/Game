#!/usr/bin/env node
/**
 * check-mirror.mjs — verify the latest live game mirror is self-contained.
 *
 * The game ships as pre-built, content-hashed chunks under public/. Those
 * chunks are already content-addressed by the upstream Vite build, so they
 * must NOT be renamed again (lazy chunk names are hard-coded in
 * __vite__mapDeps). This script only verifies that everything the HTML, CSS
 * and JS point at exists in public/ before Vite copies public/ into dist/.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fighters as customFighters } from './game-build/fighter-assets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const problems = [];
const seen = new Set();

const exists = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]).replace(/^\//, '');
  const full = path.join(PUBLIC, clean);
  return fs.existsSync(full) && fs.statSync(full).isFile();
};

function check(urlPath, from) {
  const key = `${urlPath} <- ${from}`;
  if (seen.has(key)) return;
  seen.add(key);
  if (!exists(urlPath)) problems.push(`${from} -> missing ${urlPath}`);
}

// 1) HTML pages: local script/link/model/font references.
for (const f of fs.readdirSync(ROOT).filter((x) => x.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
  for (const m of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) {
    const u = m[1];
    if (u.startsWith('/assets/') || /^\/(models|faces|art|fonts)\//.test(u) || /^\/[^/]+\.(?:css|js|png|svg|webp|glb|woff2|ico)$/.test(u)) {
      check(u, f);
    }
  }
}
for (const f of fs.readdirSync(PUBLIC).filter((x) => x.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(PUBLIC, f), 'utf8');
  for (const m of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) {
    const u = m[1];
    if (u.startsWith('/assets/') || /^\/(models|faces|art|fonts)\//.test(u) || /^\/[^/]+\.(?:css|js|png|svg|webp|glb|woff2|ico)$/.test(u)) {
      check(u, `public/${f}`);
    }
  }
}

// 2) CSS: fonts and images.
for (const f of fs.readdirSync(path.join(PUBLIC, 'assets')).filter((x) => x.endsWith('.css'))) {
  const css = fs.readFileSync(path.join(PUBLIC, 'assets', f), 'utf8');
  for (const m of css.matchAll(/url\((['"]?)(\/[^)'"]+)\1\)/g)) check(m[2], `assets/${f}`);
}

// 3) JS chunks: literal asset URLs, relative imports, and model/face/art paths.
const assetsDir = path.join(PUBLIC, 'assets');
const jsFiles = fs.readdirSync(assetsDir).filter((x) => x.endsWith('.js'));
for (const f of jsFiles) {
  const code = fs.readFileSync(path.join(assetsDir, f), 'utf8');
  for (const m of code.matchAll(/\/assets\/[A-Za-z0-9_\-.\/]+/g)) {
    const u = m[0];
    // Legacy un-hashed paths (sfx/, voice/, style-clips/) are not served by upstream either.
    if (/^\/assets\/(sfx|voice|style-clips|skills)\//.test(u)) continue;
    check(u, `assets/${f}`);
  }
  for (const m of code.matchAll(/(?:from|import\()\s*["'`]\.\/([A-Za-z0-9_\-]+\.js)/g)) {
    check(`/assets/${m[1]}`, `assets/${f}`);
  }
  for (const m of code.matchAll(/\/models\/(?:mobile\/)?[A-Za-z0-9_\-]+\.glb/g)) check(m[0], `assets/${f}`);
  for (const m of code.matchAll(/\/faces\/[A-Za-z0-9_\-]+\.webp/g)) check(m[0], `assets/${f}`);
  for (const m of code.matchAll(/\/art\/(?:mobile\/)?[A-Za-z0-9_\-]+\.webp/g)) check(m[0], `assets/${f}`);
}

// 4) Every fighter in the exported roster (types-*.js) needs a model and face;
//    only legacy fighters and custom fighters with a separate mobile asset need models/mobile/.
const sharedCustomModels = new Set(customFighters.filter((f) => !f.mobile).map((f) => f.id));
const types = fs.readFileSync(path.join(assetsDir, jsFiles.find((x) => x.startsWith('types-'))), 'utf8');
const rosterMatch = /\[((?:`[a-z_]+`,?){15,})\]/.exec(types);
if (rosterMatch) {
  for (const m of rosterMatch[1].matchAll(/`([a-z_]+)`/g)) {
    const id = m[1];
    const paths = sharedCustomModels.has(id)
      ? [`/models/${id}.glb`, `/faces/${id}.webp`]
      : [`/models/${id}.glb`, `/models/mobile/${id}.glb`, `/faces/${id}.webp`];
    for (const u of paths) check(u, 'roster');
  }
} else {
  problems.push('could not locate fighter roster in types chunk');
}

if (problems.length) {
  console.error(`MISSING REFERENCES (${problems.length}):`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log(`Mirror check passed: ${seen.size} references resolve.`);
