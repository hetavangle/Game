import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// The public names are part of the compiled game's interface. Source file
// names can change as rigs are revised without changing those deployed URLs.
export const fighters = [
  { id: 'deepam_schoolboy', model: 'deepam_schoolboy.glb', portrait: 'portrait.webp' },
  { id: 'shade', model: 'shade-eclipse-hair.glb', mobile: 'shade-eclipse-hair-mobile.glb', portrait: 'portrait.webp' },
  { id: 'hetav', model: 'hetav-1413.glb', portrait: 'portrait-1413.webp', checkRig: true },
  { id: 'kenneth', model: 'kenneth-fit2.glb', portrait: 'portrait.webp', checkRig: true },
  { id: 'abhishek', model: 'abhishek-fit2.glb', portrait: 'portrait.webp', checkRig: true },
  { id: 'aryan', model: 'aryan.glb', portrait: 'portrait.webp', checkRig: true },
  { id: 'tushar', model: 'tushar.glb', portrait: 'portrait.webp', checkRig: true },
  { id: 'dwayne', model: 'dwayne-fit2.glb', portrait: 'portrait.webp', audio: 'dwayne-hack-line.mp3', checkRig: true },
  { id: 'dhruv_singer', model: 'dhruv_singer.glb', portrait: 'portrait.webp', audio: 'dhruv-finale.mp3', checkRig: true },
];

export function verifyModel(data, source, checkRig = false) {
  if (data.length < 20 || data.toString('ascii', 0, 4) !== 'glTF' ||
      data.readUInt32LE(4) !== 2 || data.readUInt32LE(8) !== data.length ||
      data.readUInt32LE(12) > data.length - 20 ||
      data.toString('ascii', 16, 20) !== 'JSON') {
    throw new Error('Invalid GLB header: ' + source);
  }
  if (!checkRig) return;
  const json = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)));
  if (json.skins?.[0]?.joints?.length !== 22 || json.animations?.length !== 26 ||
      !json.materials?.some(m => m.pbrMetallicRoughness?.baseColorTexture)) {
    throw new Error('Expected a textured 22-joint rig with 26 clips: ' + source);
  }
}

export function collectAssets(root) {
  const outputs = new Map();
  outputs.set('public/models/motion-pack.bin', readFileSync(join(root, 'characters/shared/motion-pack.bin')));
  for (const {id, model, mobile, portrait, audio, checkRig} of fighters) {
    const base = join(root, 'characters', id);
    const desktop = readFileSync(join(base, model));
    verifyModel(desktop, join(base, model), checkRig);
    const handheld = mobile ? readFileSync(join(base, mobile)) : desktop;
    if (mobile) verifyModel(handheld, join(base, mobile), checkRig);
    outputs.set('public/models/' + id + '.glb', desktop);
    if (mobile) outputs.set('public/models/mobile/' + id + '.glb', handheld);
    if (portrait) outputs.set('public/faces/' + id + '.webp', readFileSync(join(base, portrait)));
    if (audio) outputs.set('public/assets/' + audio, readFileSync(join(base, audio)));
  }
  return outputs;
}
