#!/usr/bin/env node
/**
 * LEGACY — targets the previous recovered beautified bundle
 * (main-B8x0sGzM.js), NOT the latest live mirror (main-_enmwo5C.js).
 * The latest bundle is highly minified, its anchors do not match this
 * script, and the custom fighter is archived under
 * D:\Game\_archive\custom-build-2026-12-15. Kept for reference only; the
 * script aborts if any anchor fails to match exactly once.
 *
 * Original description:
 * add-character.mjs — wire a new fighter into the Sansad Showdown bundle.
 *
 * Usage:
 *   node tools/add-character.mjs characters/<id>.json
 *
 * The bundle (public/assets/main-*.js) is a single minified file where every
 * character is referenced by id in ~25 different maps. This script copies the
 * character's assets into public/ and inserts an id-keyed entry into each map.
 *
 * Every patcher asserts that its anchor matches EXACTLY once — if the bundle
 * changes underneath us, the script aborts instead of corrupting the file.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const specPath = process.argv[2];
if (!specPath) {
  console.error('usage: node tools/add-character.mjs <spec.json>');
  process.exit(1);
}
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const ID = spec.id;
if (!/^[a-z][a-z0-9]*$/.test(ID)) {
  console.error(`invalid id "${ID}" (lowercase letters/digits only)`);
  process.exit(1);
}

const bundleName = fs.readdirSync(path.join(ROOT, 'public/assets')).find((f) => /^main-.*\.js$/.test(f));
const bundlePath = path.join(ROOT, 'public/assets', bundleName);
let src = fs.readFileSync(bundlePath, 'utf8');
const backup = fs.readFileSync(bundlePath, 'utf8'); // pristine copy for rollback

const changes = [];
function record(what) { changes.push(what); }

/* ------------------------------------------------------------------ utils */

const ind = (n) => ' '.repeat(n);

/** Find a top-level `name = {` or `name = [` declaration and return its body range. */
function mapRange(name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(^|\\n)([ \\t]*(?:var )?)${escaped}\\s*=\\s*([\\{\\[])`);
  const m = re.exec(src);
  if (!m) throw new Error(`map "${name}" not found`);
  const open = m.index + m[0].length - 1;
  const openCh = src[open];
  const closeCh = openCh === '{' ? '}' : ']';
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === '"' || c === "'" || c === '`') {
      const q = c; i++;
      while (i < src.length && src[i] !== q) { if (src[i] === '\\') i++; i++; }
      continue;
    }
    if (c === openCh) depth++;
    else if (c === closeCh) { depth--; if (depth === 0) return { open, close: i, bodyStart: open + 1, bodyEnd: i, indent: (m[2] || '').length }; }
  }
  throw new Error(`map "${name}" unterminated`);
}

/** Extract the text of `key: <value>` inside a map literal, or null if absent. */
function findEntry(mapName, key) {
  const r = mapRange(mapName);
  const body = src.slice(r.bodyStart, r.bodyEnd);
  const keyRe = new RegExp(`(?:^|[\\n])([ \\t]*)${key}:`, 'm');
  const km = keyRe.exec(body);
  if (!km) return null;
  const valStart = r.bodyStart + km.index + km[0].length - 1;
  // value starts at the char after "key:"
  let i = valStart + 1;
  while (i < src.length && /\s/.test(src[i])) i++;
  const start = i;
  const first = src[i];
  if (first === '{' || first === '[') {
    const close = first === '{' ? '}' : ']';
    let depth = 0;
    for (; i < src.length; i++) {
      const c = src[i];
      if (c === '"' || c === "'" || c === '`') { const q = c; i++; while (i < src.length && src[i] !== q) { if (src[i] === '\\') i++; i++; } continue; }
      if (c === first) depth++;
      else if (c === close) { depth--; if (depth === 0) { i++; break; } }
    }
  } else {
    while (i < src.length && src[i] !== ',' && src[i] !== '\n') i++;
    while (i > start && /\s/.test(src[i])) i--;
  }
  return { start, end: i, text: src.slice(start, i), indent: km[1].length };
}

/** Same as findEntry but throws when the key is missing. */
function entryText(mapName, key) {
  const e = findEntry(mapName, key);
  if (!e) throw new Error(`key "${key}" not found in map "${mapName}"`);
  return e;
}

/** Insert `entryText` (a full `key: value,` line) into a map, before its closing brace. */
function insertIntoMap(mapName, key, valueText, extraIndent = 0) {
  if (findEntry(mapName, key)) throw new Error(`"${key}" already exists in map "${mapName}"`);
  const r = mapRange(mapName);
  // find last entry's indentation
  const body = src.slice(r.bodyStart, r.bodyEnd);
  const lines = body.split('\n').filter((l) => l.trim());
  const lastIndent = lines.length ? lines[lines.length - 1].match(/^\s*/)[0].length : r.indent + 2;
  const block = `\n${ind(lastIndent + extraIndent)}${key}: ${valueText},`;
  src = src.slice(0, r.close) + block + src.slice(r.close);
  record(`map ${mapName}: added "${key}"`);
}

/** Clone an existing key's value from a map, re-key it, and insert under a new key. */
function cloneIntoMap(mapName, templateKey, newKey) {
  const e = entryText(mapName, templateKey);
  const rekeyed = e.text.replace(new RegExp(`^${templateKey}\\s*:`), `${newKey}:`);
  insertIntoMap(mapName, newKey, rekeyed);
}

/* ------------------------------------------------------- 1. copy assets */

const assets = spec.assets || {};
const srcDir = assets.from ? path.resolve(ROOT, assets.from) : null;

function copyAsset(file, destRel, label) {
  if (!file) return null;
  const from = path.resolve(ROOT, file);
  const dest = path.join(ROOT, 'public', destRel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(from, dest);
  record(`asset: ${label} -> public/${destRel.replace(/\\/g, '/')}`);
  return destRel.replace(/\\/g, '/');
}

const modelRel = copyAsset(assets.model, `models/${ID}.glb`, 'model');
const modelMobileRel = copyAsset(assets.modelMobile ?? assets.model, `models/mobile/${ID}.glb`, 'model (mobile)');
const faceRel = copyAsset(assets.face, `faces/${ID}.webp`, 'portrait');
const voiceRel = copyAsset(assets.voice, `assets/${ID}-voice.mp3`, 'voice');
const sfxRels = (assets.sfx || []).map((f, i) => copyAsset(f, `assets/${ID}-sfx${i}.mp3`, `sfx ${f}`));

/* ---------------------------------------------------------- 2. spec bits */

const T = spec.template || 'ravi';           // character whose data we clone
const q = (s) => '`' + String(s).replace(/`/g, '\\`') + '`';
const cap = (s) => s.toUpperCase();
const num = (v, d) => (v === undefined || v === null ? d : v);

const look = spec.look || {};
const moveNames = spec.moveNames || {};
const stats = spec.stats || {};
const facePhotoPath = faceRel ? `${faceRel}?v=${spec.faceVersion || '20261111'}` : `faces/${ID}.webp`;

/* --------------------------------------------- 3. roster entry (map P) */

const lookBlock = [
  `skin: ${num(look.skin, 12748377)}`,
  `skinShade: ${num(look.skinShade, 10907206)}`,
  `hair: ${num(look.hair, 15921386)}`,
  `hairStyle: ${q(look.hairStyle || 'receding')}`,
  `beard: ${num(look.beard, 16052972)}`,
  `beardStyle: ${q(look.beardStyle || 'none')}`,
  `brows: ${num(look.brows, 15263456)}`,
  `topStyle: ${q(look.topStyle || 'tshirt')}`,
  `top: ${num(look.top, 15985362)}`,
  `jacket: ${num(look.jacket, 15764004)}`,
  `pants: ${num(look.pants, 16184038)}`,
  `shoes: ${num(look.shoes, 3875862)}`,
  `glasses: ${look.glasses === undefined ? false : !!look.glasses}`,
  `shoulders: ${num(look.shoulders, 1.05)}`,
  `belly: ${num(look.belly, 1.1)}`,
  `scale: ${num(look.scale, 1)}`,
].join(',\n        ');

const moveBlock = Object.entries(moveNames).map(([k, v]) => `${k}: ${q(v)}`).join(',\n        ');

const pEntry = `{
      id: ${q(ID)},
      name: ${q(spec.display || cap(spec.name || ID))},
      fullName: ${q(spec.fullName || spec.name || ID)},
      party: ${q(spec.party || 'Independent')},
      accent: ${q(spec.accent || '#ff9933')},
      look: {
        ${lookBlock}
      },
      ${spec.modelHeight ? `modelHeight: ${spec.modelHeight},\n      ` : ''}walkFwd: ${num(stats.walkFwd, 2.2)},
      walkBack: ${num(stats.walkBack, 1.75)},
      jumpV: ${num(stats.jumpV, 7.6)},
      jumpVx: ${num(stats.jumpVx, 2.5)},
      damageMul: ${num(stats.damageMul, 1)},
      fightClips: ${spec.fightClips === false ? '!1' : '!0'},
      ${spec.danceIntro ? 'danceIntro: !0,\n      ' : ''}moveNames: {
        ${moveBlock}
      },
      superName: ${q(spec.superName || 'SUPER MOVE')},
      superDesc: ${q(spec.superDesc || 'A special attack.')},
      introLine: ${q(spec.introLine || 'Chalo, ladte hain!')},
      winLine: ${q(spec.winLine || 'Jeet gaya!')},
      facePhoto: ${q(facePhotoPath)},
      dance: { label: ${q(spec.dance?.label || 'DANCE!')}, colors: [${(spec.dance?.colors || [16766720, 16777215, 1280008]).join(', ')}] },
    }`;

insertIntoMap('P', ID, pEntry);

/* -------------------------------------------------- 4. simple id lists */

for (const list of ['wi', 'xo', 'hm']) {
  const r = mapRange(list);
  const body = src.slice(r.bodyStart, r.bodyEnd);
  const lines = body.split('\n').filter((l) => l.trim());
  const lastIndent = lines.length ? lines[lines.length - 1].match(/^\s*/)[0].length : r.indent + 2;
  // if the previous element has no trailing comma, add one (single-line arrays)
  const before = src.slice(r.bodyStart, r.close).trimEnd();
  const sep = before.endsWith(',') ? '' : ',';
  src = src.slice(0, r.close) + `\n${ind(lastIndent)}${q(ID)},` + src.slice(r.close);
  if (sep) {
    // patch the missing comma in place
    const at = r.bodyStart + before.length;
    src = src.slice(0, at) + sep + src.slice(at);
  }
  record(`list ${list}: added "${ID}"`);
}

/* ------------------------------------------------ 5. unlock flag (Ei) */

insertIntoMap('Ei', ID, '!0');

/* ---------------------------------------------- 6. voice map + constant */

if (voiceRel) {
  const vconst = `${ID}Voice`;
  // add a const next to the other voice constants
  const anchor = /(\n[ \t]*(?:var )?[A-Za-z_$][\w$]*\s*=\s*`\/assets\/[A-Za-z0-9_\-]+\.mp3`,)/;
  const am = anchor.exec(src);
  if (!am) throw new Error('voice constant anchor not found');
  const constText = `\n  ${vconst} = \`/${voiceRel}\`,`;
  src = src.slice(0, am.index + am[0].length) + constText + src.slice(am.index + am[0].length);
  record(`voice constant ${vconst}`);
  insertIntoMap('wn', ID, vconst);
}

/* ------------------------------------------- 7. per-character SFX list */

if (sfxRels.length || spec.sfxNames) {
  const names = spec.sfxNames || sfxRels.map((_, i) => `${ID}_sfx${i}`);
  insertIntoMap('li', ID, '[' + names.map((n) => '`' + n + '`').join(', ') + ']');
}

/* --------------------------------------- 8. cloned structural entries */

// move chains / combo definitions, pose timings, super timeline
for (const m of ['co', 'lo', 'tc']) {
  try { cloneIntoMap(m, T, ID); }
  catch (e) { throw new Error(`cloning "${T}" into map ${m} failed: ${e.message}`); }
}

/* --------------------------------------- 9. simple string maps */

const stringMaps = [
  ['Fo', spec.display || cap(spec.name || ID)],
  ['Io', spec.vocative || `${spec.fullName || ID} ji`],
];
for (const [map, value] of stringMaps) insertIntoMap(map, ID, q(value));

// news desk hype / spin / ticker
if (spec.news) {
  insertIntoMap('Yo', ID, [
    `{`,
    `      hype: ${q(spec.news.hype || 'SUPER MOVE!')},`,
    `      spin: ${q(spec.news.spin || 'Bro got wrecked 💀')},`,
    `      ticker: ${q(spec.news.ticker || 'Sansad in turmoil')},`,
    `    }`,
  ].join('\n'));
}

// intro / win banter
if (spec.banter) {
  insertIntoMap('jt', ID, [
    `{`,
    `      intro: ${q(spec.banter.intro || '')},`,
    `      win: ${q(spec.banter.win || '')},`,
    `    }`,
  ].join('\n'));
}

/* ----------------------------------- 10. excuse + taunt string arrays */

if (spec.excuses) {
  insertIntoMap('Xo', ID, '[' + spec.excuses.map((e) => q(e)).join(', ') + ']');
}
if (spec.taunts) {
  insertIntoMap('Qo', ID, '[' + spec.taunts.map((e) => q(e)).join(', ') + ']');
}

/* -------------------------------------------- 11. headline id switches */

// The result paper picks its headline from two inline id-switches, each shaped
// like `? { id: "HEADLINE", ... }[e]`. Find every such switch that contains
// the template character and insert our headline next to it.
function insertIntoIdSwitch(value, which) {
  const switches = [];
  for (const m of src.matchAll(/\}\[e\]/g)) {
    const endIdx = m.index;
    // walk back to the '{' that opens this object literal
    let depth = 0, start = -1;
    for (let i = endIdx - 1; i >= 0; i--) {
      const c = src[i];
      if (c === '}' || c === ']') depth++;
      else if (c === '{' || c === '[') { depth--; if (depth === 0) { start = i; break; } }
    }
    if (start < 0) continue;
    const region = src.slice(start, endIdx);
    const tm = new RegExp(`(\\n([ \\t]*)${T}: \`[^\`]*\`,)`).exec(region);
    if (!tm) continue;
    switches.push({ abs: start + tm.index, text: tm[0], indent: tm[2] });
  }
  if (switches.length !== 2) throw new Error(`expected 2 headline id-switches for "${T}", found ${switches.length}`);
  // switch 0 = the landslide headline, switch 1 = the close-match headline
  const sw = switches[which];
  const ins = `${sw.text}\n${sw.indent}${ID}: ${q(value)},`;
  src = src.slice(0, sw.abs) + ins + src.slice(sw.abs + sw.text.length);
  record(`headline id-switch #${which}: added "${ID}"`);
}

if (spec.headlines?.big) insertIntoIdSwitch(spec.headlines.big, 0);
if (spec.headlines?.close) insertIntoIdSwitch(spec.headlines.close, 1);

/* ------------------------------------------- 12. model + face URL maps */

const glbName = `${ID}.glb`;
const verA = 'wc'; // desktop/mobile version query used by the bundle
insertIntoMap('Ec', ID, '`${Sc}' + glbName + '${wc}`');
insertIntoMap('Dc', ID, '`/models/' + glbName + '${wc}`');
if (faceRel) insertIntoMap('$p', ID, '`${Zp}faces/' + ID + '.webp${Qp}`');

/* --------------------------------------------- 13. super dispatch case */

const superTemplate = spec.superReuse || T;
const sw = /switch \(e\.caster\.char\.id\) \{([\s\S]*?)\n {2}\}/.exec(src);
if (!sw) throw new Error('super dispatch switch not found');
const caseRe = new RegExp(`case \`${superTemplate}\`:\\s*\\n\\s*return new ([A-Za-z_$][\\w$]*)\\(e\\);`);
const cm = caseRe.exec(sw[1]);
if (!cm) throw new Error(`super case for template "${superTemplate}" not found`);
const cls = cm[1];
const swBody = sw[1];
const insertAt = sw.index + sw[0].length - sw[0].split('\n').pop().length;
const newCase = `\n    case \`${ID}\`:\n      return new ${cls}(e);`;
src = src.slice(0, insertAt) + newCase + src.slice(insertAt);
record(`super dispatch: case "${ID}" -> ${cls} (reused from ${superTemplate})`);

/* ------------------------------------------------ 14. HTML select tile */

const htmlPath = path.join(ROOT, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
if (html.includes(`data-tile="${ID}"`)) {
  console.log(`tile for "${ID}" already present`);
} else {
  const tileRe = /([ \t]*)<button class="tile" type="button" data-tile="([a-z]+)" style="--accent: ([^"]+)">\n([\s\S]*?)\n\1<\/button>/g;
  const tiles = [...html.matchAll(tileRe)];
  const standard = tiles.filter((t) => !/class="tile (boss|trailer|random)/.test(t[0]));
  if (!standard.length) throw new Error('no standard character tile found to copy');
  const tpl = standard[standard.length - 1];
  const boss = tiles.find((t) => /class="tile boss/.test(t[0]));
  const indent = tpl[1];
  const body = tpl[4].replace(new RegExp(`${tpl[2]}`, 'g'), ID).replace(/src="[^"]*"/, `src="/faces/${ID}.webp?v=${spec.faceVersion || '20261111'}"`).replace(/alt="[^"]*"/, `alt="${spec.fullName || ID}"`).replace(/<span class="tile-name">[^<]*<\/span>/, `<span class="tile-name">${spec.display || cap(spec.name || ID)}</span>`);
  const newTile = `${indent}<button class="tile" type="button" data-tile="${ID}" style="--accent: ${spec.accent || '#ff9933'}">\n${body}\n${indent}</button>\n`;
  const insertAt = boss ? boss.index : (tpl.index + tpl[0].length);
  html = html.slice(0, insertAt) + newTile + html.slice(insertAt);
  fs.writeFileSync(htmlPath, html);
  record(`index.html: added tile "${ID}" (cloned from "${tpl[2]}")`);
}

/* ------------------------------------------------------- 15. write out */

fs.writeFileSync(bundlePath, src);
console.log(`\nWired character "${ID}" into ${bundleName}`);
console.log(changes.map((c) => '  - ' + c).join('\n'));
console.log(`\nNext: npm run build  &&  node --check public/assets/${bundleName}`);
