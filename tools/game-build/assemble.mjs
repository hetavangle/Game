import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { addDeepam } from './deepam-roster.mjs';
import { one, objectAt } from './patch-utils.mjs';
import { useReactShell } from './react-shell.mjs';
import { collectAssets } from './fighter-assets.mjs';
import { addWarmKo, addSoftGlow } from './visual-effects.mjs';
import { addShade } from '../shade-roster.mjs';
import { addHetav } from '../hetav-roster.mjs';
import { installEclipse } from '../install-eclipse.mjs';
import { addKenneth } from '../kenneth-roster.mjs';
import { addAbhishek } from '../abhishek-roster.mjs';
import { addAryan } from '../aryan-roster.mjs';
import { addTushar } from '../tushar-roster.mjs';
import { addCampus } from '../install-campus.mjs';
import { addDwayne } from '../dwayne-roster.mjs';
import { addDhruvSinger } from '../dhruv-singer-roster.mjs';
import { addProductionRoster } from '../production-roster.mjs';

const entry = 'assets/main-_enmwo5C.js';
const types = 'assets/types-BcWGTVRW.js';
const inputs = {
  [entry]: 'ad61011e26836c20a8a7b0782beab8f641a73fc60f3d26b17339c1fc5e276dd7',
  [types]: '1c13c37546d5ec046309eb84f4ffac679f4bf40ef968f3021ea075274e79b58e',
  'index.html': '570894c583ce2c66c6a068dbd768173c6e5a1e0bcc17ecdb3901f4d52bed1918',
};

function upstream(root, file) {
  const data = readFileSync(join(root, 'vendor', 'fightkaro', file));
  if (createHash('sha256').update(data).digest('hex') !== inputs[file]) {
    throw new Error('Unrecognized upstream snapshot: ' + file + '. Review every patch before updating its digest.');
  }
  return data.toString('utf8');
}

// Patches are ordered because the compiled upstream engine has no plug-in API.
// Keep this orchestration separate from fighter behavior and asset selection.
export function assembleGame(root, { cacheBusting = true } = {}) {
  let {main, roster, html} = addDeepam(
    upstream(root, entry), upstream(root, types), upstream(root, 'index.html'),
  );
  ({main, roster, html} = addShade(main, roster, html, one, objectAt));
  ({main, roster, html} = addHetav(main, roster, html, one, objectAt));

  // The selected Hetav skin is the final 1413 rig; no intermediate install is required.
  main = main.replaceAll('hetav-1', 'hetav-v1413');
  for (const asset of ['hetav:xp(`hetav.glb`)', 'hetav:up(bp,`hetav.glb`)']) {
    main = one(main, asset, asset + '.split(`?`)[0]+`?v=hetav-v1413`');
  }
  html = html.replaceAll('hetav-1', 'hetav-v1413');

  ({main, html} = installEclipse(main, html, one, objectAt));
  ({main, roster, html} = addKenneth(main, roster, html, one, objectAt));
  ({main, roster, html} = addAbhishek(main, roster, html, one, objectAt));
  ({main, html} = addWarmKo(main, html));
  ({main, roster, html} = addAryan(main, roster, html, one, objectAt));
  ({main, roster, html} = addTushar(main, roster, html, one, objectAt));
  ({main, html} = addCampus(main, html, one));
  ({main, html} = addSoftGlow(main, html));
  ({main, roster, html} = addDwayne(main, roster, html, one, objectAt));
  ({main, roster, html} = addDhruvSinger(main, roster, html, one, objectAt));
  ({main, html} = addProductionRoster(main, html, one));

  const outputs = collectAssets(root);
  if (cacheBusting) {
    const hash = createHash('sha256').update(main).update(roster).update(html);
    for (const [name, data] of outputs) hash.update(name).update(data);
    const version = '-build-' + hash.digest('hex').slice(0, 12);
    const url = html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
    if (!url || html.split(url).length !== 3) throw new Error('Expected matching entry and import-map URLs');
    html = html.replaceAll(url, url + version);
    const sw = main.match(/sw\.js\?b=[\w-]+/)?.[0];
    if (!sw) throw new Error('Expected the versioned service worker entry');
    main = one(main, sw, sw + version);
  }

  outputs.set('public/' + entry, Buffer.from(main));
  outputs.set('public/' + types, Buffer.from(roster));
  outputs.set('index.html', Buffer.from(useReactShell(html)));
  return outputs;
}
