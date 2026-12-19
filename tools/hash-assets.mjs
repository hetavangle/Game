#!/usr/bin/env node
/**
 * LEGACY / DO NOT RUN on the latest live mirror.
 *
 * This script was written for the previous recovered build (main-B8x0sGzM.js,
 * rooms-CRfnBsqC.js, three-BbEF-ZsN.js), where a fixed set of un-hashed asset
 * names could safely be renamed. The latest live bundle already content-hashes
 * every chunk and hard-codes lazy chunk names in __vite__mapDeps, so renaming
 * files under public/assets/ breaks dynamic imports. It is not referenced by
 * any npm script; the current build relies on upstream hashes.
 *
 * Original description:
 * hash-assets.mjs — keep public asset filenames content-addressed.
 *
 * Why: /assets/* is served with `immutable, max-age=1y`. If we edit the game
 * bundle but keep its filename, browsers keep serving the OLD bundle forever
 * (this bit us once: an edited bundle never reached the browser).
 *
 * Every build renames the chunks to <name>-<content-hash>.<ext> and rewrites
 * every reference — index.html (by role: main script, modulepreloads,
 * stylesheet) and the relative imports between chunks.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = path.join(ROOT, 'public/assets');
const HTML_PATH = path.join(ROOT, 'index.html');

const shortHash = (buf) => crypto.createHash('sha256').update(buf).digest('base64url').slice(0, 8);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const base = (file) => path.basename(file, path.extname(file));
const canonicalOf = (file) => base(file).replace(/-[A-Za-z0-9_-]{6,12}$/, '');

// 1) map each asset file to a logical role: <canonical>.<ext>
// Only the four app assets are content-addressed. The draco_* decoder files
// are third-party and their names are baked into the three.js chunk, so they
// must keep their original names.
const APP_ASSETS = ['main.js', 'main.css', 'rooms.js', 'three.js'];
const roles = new Map(); // "main.js" -> filename
for (const f of fs.readdirSync(ASSETS)) {
  const ext = path.extname(f);
  if (!['.js', '.css'].includes(ext)) continue;
  const canon = canonicalOf(f);
  const role = `${canon}${ext}`;
  if (!APP_ASSETS.includes(role)) continue;
  roles.set(role, f);
}

// 2) rename each to <canonical>-<hash><ext>
const targets = new Map(); // "main.js" -> "main-<hash>.js"
for (const [role, cur] of roles) {
  const ext = path.extname(role);
  const canon = role.slice(0, -ext.length);
  const buf = fs.readFileSync(path.join(ASSETS, cur));
  const next = `${canon}-${shortHash(buf)}${ext}`;
  if (next !== cur) fs.renameSync(path.join(ASSETS, cur), path.join(ASSETS, next));
  targets.set(role, next);
}
const nameOf = (role) => targets.get(role);

// 3) rewrite index.html by role (not by matching old names)
let html = fs.readFileSync(HTML_PATH, 'utf8');
const setAttr = (html, tagRe, attr, value) =>
  html.replace(tagRe, (m, pre, post) => `${pre}/assets/${value}${post}`);

html = html.replace(/<script([^>]*?)src="\/assets\/[^"]*main[^"]*\.js"([^>]*)>/g,
  (m, a, b) => `<script${a}src="/assets/${nameOf('main.js')}"${b}>`);
html = html.replace(/<link([^>]*?)rel="modulepreload"([^>]*?)href="\/assets\/[^"]*rooms[^"]*\.js"([^>]*?)>/g,
  (m, a, b, c) => `<link${a}rel="modulepreload"${b}href="/assets/${nameOf('rooms.js')}"${c}>`);
html = html.replace(/<link([^>]*?)rel="modulepreload"([^>]*?)href="\/assets\/[^"]*three[^"]*\.js"([^>]*?)>/g,
  (m, a, b, c) => `<link${a}rel="modulepreload"${b}href="/assets/${nameOf('three.js')}"${c}>`);
html = html.replace(/<link([^>]*?)rel="stylesheet"([^>]*?)href="\/assets\/[^"]*\.css"([^>]*?)>/g,
  (m, a, b, c) => `<link${a}rel="stylesheet"${b}href="/assets/${nameOf('main.css')}"${c}>`);
fs.writeFileSync(HTML_PATH, html);

// 4) rewrite relative imports between chunks, then re-hash what changed
for (const f of fs.readdirSync(ASSETS).filter((x) => x.endsWith('.js'))) {
  const p = path.join(ASSETS, f);
  const before = fs.readFileSync(p, 'utf8');
  let code = before;
  for (const [role, next] of targets) {
    const ext = path.extname(role);
    const canon = role.slice(0, -ext.length);
    const re = new RegExp(`\\./${esc(canon)}(?:-[A-Za-z0-9_]+)?\\.js`, 'g');
    code = code.replace(re, `./${next}`);
  }
  if (code === before) continue;

  fs.writeFileSync(p, code);
  const canon = canonicalOf(f);
  const finalName = `${canon}-${shortHash(fs.readFileSync(p))}.js`;
  if (finalName !== f) {
    fs.renameSync(p, path.join(ASSETS, finalName));
    targets.set(`${canon}.js`, finalName);
    // index.html + other chunks may reference the old name
    let h = fs.readFileSync(HTML_PATH, 'utf8');
    h = h.replace(new RegExp(`/assets/${esc(canon)}(?:-[A-Za-z0-9_]+)?\\.js`, 'g'), `/assets/${finalName}`);
    fs.writeFileSync(HTML_PATH, h);
    for (const other of fs.readdirSync(ASSETS).filter((x) => x.endsWith('.js'))) {
      const op = path.join(ASSETS, other);
      const oc = fs.readFileSync(op, 'utf8');
      const nc = oc.split(`./${f}`).join(`./${finalName}`);
      if (nc !== oc) fs.writeFileSync(op, nc);
    }
  }
}

// 5) report + sanity check
const disk = fs.readdirSync(ASSETS);
const htmlNow = fs.readFileSync(HTML_PATH, 'utf8');
const problems = [];
for (const m of htmlNow.matchAll(/\/assets\/([A-Za-z0-9_\-]+\.(?:js|css))/g)) {
  if (!disk.includes(m[1])) problems.push(`index.html -> missing ${m[1]}`);
}
for (const f of disk.filter((x) => x.endsWith('.js'))) {
  const code = fs.readFileSync(path.join(ASSETS, f), 'utf8');
  for (const m of code.matchAll(/from"\.\/([A-Za-z0-9_\-]+\.js)"/g)) {
    if (!disk.includes(m[1])) problems.push(`${f} -> missing ./${m[1]}`);
  }
}

console.log('Assets:');
for (const [role, name] of targets) console.log(`  ${role} -> ${name}`);
console.log(problems.length ? '\nPROBLEMS:\n  ' + problems.join('\n  ') : '\nAll references resolve.');
if (problems.length) process.exitCode = 1;
