// Collects recorded moves from the guest models into one small file that every
// campus fighter can play. Rotations are stored relative to the rest pose, so
// the runtime only needs each rig's own rest pose to use them.
// Run: node tools/build-motion-pack.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const PACK_BONES = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head',
  ...['Left', 'Right'].flatMap(s => ['Shoulder', 'Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot', 'ToeBase'].map(b => s + b))];
const PARENT = {Hips: null, Spine: 'Hips', Spine1: 'Spine', Spine2: 'Spine1', Neck: 'Spine2', Head: 'Neck'};
for (const s of ['Left', 'Right']) Object.assign(PARENT, {
  [s + 'Shoulder']: 'Spine2', [s + 'Arm']: s + 'Shoulder', [s + 'ForeArm']: s + 'Arm', [s + 'Hand']: s + 'ForeArm',
  [s + 'UpLeg']: 'Hips', [s + 'Leg']: s + 'UpLeg', [s + 'Foot']: s + 'Leg', [s + 'ToeBase']: s + 'Foot'
});

// model: [clip, from, to] in the clip's own seconds, or a name for the whole clip.
const SOURCES = {
  modi: [['palm', .85, 2.1], ['jabelbow', .45, 1.75], ['frontkick', .4, 1.6], ['crescent', .75, 2.1], ['butterfly', 1.3, 2.75], ['lowjab', .4, 1.6], ['flyingkick', 0, 1.5], 'guardbounce'],
  rahul: [['jabcross', .15, 1.4], ['jab_m', .05, 1.03], ['kick_m', .1, 1.5], ['uppercut_m', 0, 1.33], ['highkick_m', .1, 1.6], ['hurricane_m', .3, 1.83], ['sweep360_m', .45, 2.3], ['flipkick', .6, 2.2]],
  didi: [['snapkick2', .15, 1.35], ['roundhouse_m', .35, 2], ['stomp', .3, 1.7], ['elbowhead', .25, 1.45], ['cross_m', 0, .87]],
  trump: [['hook', .15, 1.35], ['spinback', .15, 2], ['headbutt', .3, 1.7], ['dropkick', .75, 2.4], ['sweep', .2, 1.7]],
  yogi: [['thrustkick', .45, 1.75], ['elbowupper', .2, 1.45], ['roundhouse', .35, 2]],
  lalu: [['longhook', .1, 1.35], ['spinback_m', .15, 2], ['bodypunch', .35, 1.65]],
  nitin: [['mmaround', .25, 1.55], ['spinback2', 1.15, 2.6], ['quadpunch', .05, 1.6], ['sidekick', .15, 1.45]],
  kim_jong_un: [['k_jab', 0, 1], ['k_jabcross', .15, 1.4], ['k_snapkick', .6, 1.93], ['k_flipupper', 2.05, 3.33], ['k_kneekick', .3, 1.5], ['k_sweep', .25, 1.67], ['k_flyknee', .95, 2.25], ['k_alt2', .15, 1.45], ['k_longjab', 0, 1.13], ['k_alt1', .1, 1.3], 'k_stance'],
  melodi: [['m_bodyjab', 0, 1], ['m_bodyjab2', 0, 1.1], ['m_bencao', .15, 1.33], ['m_meialua', .25, 1.53], ['m_martelo', 0, 1.13], ['m_martelochau', .65, 2], ['m_pontera', .15, 1.37], ['m_chapeu', .5, 1.9], ['m_alt2', 1.35, 2.6], ['m_martelo3', .3, 1.6], ['m_bodyjablong', .15, 1.33], ['m_alt1', .15, 1.33], 'm_ginga'],
  hitler: [['g_jab', 0, 1.1], ['g_cross', .15, 1.33], ['g_sidekick', .15, 1.4], ['g_elbowstep', .1, 1.33], ['g_bodyjab', 0, 1.13], ['g_fourpunch', .1, 1.5], ['g_leadhook', 0, 1.13], ['g_elbow', 0, 1.25]],
  queen_elizabeth: [['q_jab', 0, 1], ['q_hook', 0, 1.05], ['q_lowkick', .05, 1.3], ['q_bodyhook', .35, 1.6], ['q_sweep360', .15, 1.45], ['q_bodyjab', 0, 1.07], ['q_backsweep', .1, 1.33], ['q_solar', .2, 1.5], ['q_midjab', 0, 1.13], ['q_midhook', 0, 1.2]],
  dhruv: [['bxjab', .15, .7], ['bxcross', 0, .63], ['bxbody', 0, .7], ['bxflurry', 0, 1.27], ['bigfront', .15, 1.4], 'bxguard'],
  amit: [['spinkick', 0, 1.47], ['sbupper', 0, .6], ['sbcombo', 0, 1.1], 'rhguard'],
  samay: [['spartankick', 0, 1.4], ['highkick2', 0, 1.43], ['flyingfist', 0, 1.47]],
  vijay: [['crescent_m', .75, 2.1], ['jabcross_m', .15, 1.4]],
  amitabh: [['longhook_m', .1, 1.35]]
};
const FPS = 24;

const I = [0, 0, 0, 1];
const mul = ([a, b, c, d], [x, y, z, w]) => [d * x + a * w + b * z - c * y, d * y - a * z + b * w + c * x, d * z + a * y - b * x + c * w, d * w - a * x - b * y - c * z];
const inv = ([x, y, z, w]) => [-x, -y, -z, w];
const norm = q => { const n = Math.hypot(...q); return q.map(v => v / n); };
const turn = (q, v) => mul(mul(q, [...v, 0]), inv(q)).slice(0, 3);
const clean = n => (n || '').replace(/^mixamorig[:_-]?/i, '').replace(/_\d+$/, '');

export function openModel(file) {
  const b = fs.readFileSync(file), n = b.readUInt32LE(12);
  const json = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
  const parent = Array(json.nodes.length).fill(-1);
  json.nodes.forEach((node, i) => (node.children || []).forEach(c => parent[c] = i));
  const joints = new Map(json.skins[0].joints.map(i => [clean(json.nodes[i].name), i]));
  const world = i => {
    if (i < 0) return {q: I, p: [0, 0, 0], s: 1};
    const node = json.nodes[i], up = world(parent[i]);
    return {q: norm(mul(up.q, node.rotation || I)), s: up.s * (node.scale?.[0] ?? 1),
      p: turn(up.q, (node.translation || [0, 0, 0]).map(v => v * up.s)).map((v, k) => v + up.p[k])};
  };
  const read = i => {
    const a = json.accessors[i], v = json.bufferViews[a.bufferView], dims = {SCALAR: 1, VEC3: 3, VEC4: 4}[a.type];
    const [size, get, div] = {5126: [4, 'readFloatLE', 1], 5122: [2, 'readInt16LE', 32767], 5120: [1, 'readInt8', 127]}[a.componentType];
    const stride = v.byteStride || size * dims, at = (v.byteOffset || 0) + (a.byteOffset || 0);
    return Array.from({length: a.count}, (_, j) => Array.from({length: dims}, (_, k) => Math.max(-Infinity, bin[get](at + j * stride + k * size) / div)));
  };
  return {json, parent, joints, world, read};
}

const sample = (times, values, t, isQuat) => {
  let i = 0;
  while (i < times.length - 2 && times[i + 1][0] <= t) i++;
  const u = Math.max(0, Math.min(1, (t - times[i][0]) / Math.max(1e-6, (times[i + 1] ?? times[i])[0] - times[i][0])));
  const a = values[i], b = values[i + 1] ?? a;
  const s = isQuat && a.reduce((d, v, k) => d + v * b[k], 0) < 0 ? -1 : 1;
  const out = a.map((v, k) => v + (s * b[k] - v) * u);
  return isQuat ? norm(out) : out;
};

/** Samples one recorded clip as parent-relative turns away from the rest pose. */
export function sampleClip(model, name, from = 0, to = Infinity, fps = FPS) {
  const anim = model.json.animations.find(a => a.name === name);
  if (!anim) throw Error('Missing clip ' + name);
  const rest = Object.fromEntries(PACK_BONES.map(b => [b, model.world(model.joints.get(b))]));
  const tracks = new Map();
  for (const {target, sampler} of anim.channels) {
    const s = anim.samplers[sampler], bone = clean(model.json.nodes[target.node].name);
    if (target.path === 'rotation' || target.path === 'translation' && bone === 'Hips') tracks.set(bone + '.' + target.path, [model.read(s.input), model.read(s.output)]);
  }
  const length = Math.min(to, Math.max(...[...tracks.values()].map(([t]) => t.at(-1)[0])));
  const frames = Math.max(2, Math.round((length - from) * fps) + 1);
  const hips = model.joints.get('Hips'), above = model.world(model.parent[hips]), restAt = model.json.nodes[hips].translation || [0, 0, 0];
  return {from, frames, data: Array.from({length: frames}, (_, f) => {
    const t = from + f / fps, turned = {}, frame = [];
    const at = sample(...tracks.get('Hips.translation'), t);
    frame.push(...turn(above.q, at.map((v, k) => (v - restAt[k]) * above.s)).map(v => v / rest.Hips.p[1]));
    for (const bone of PACK_BONES) {
      const node = model.joints.get(bone), up = PARENT[bone], track = tracks.get(bone + '.rotation');
      const local = track ? sample(...track, t, true) : model.json.nodes[node].rotation || I;
      const upWorld = up ? mul(turned[up], rest[up].q) : model.world(model.parent[node]).q;
      turned[bone] = norm(mul(mul(upWorld, local), inv(rest[bone].q)));
      let q = up ? mul(inv(turned[up]), turned[bone]) : turned[bone];
      if (q[3] < 0) q = q.map(v => -v);
      frame.push(q[0], q[1], q[2]);
    }
    return frame;
  })};
}

export function encodePack(clips) {
  const names = {}, parts = [];
  let at = 0;
  for (const [name, {from, frames, data}] of clips) {
    names[name] = [Math.round(from * 1000) / 1000, frames, at];
    const part = new Int16Array(data.flat().map(v => Math.round(Math.max(-1, Math.min(1, v)) * 32767)));
    parts.push(Buffer.from(part.buffer));
    at += part.length;
  }
  const head = Buffer.from(JSON.stringify({fps: FPS, bones: PACK_BONES, clips: names}));
  const pad = Buffer.alloc((4 - (head.length + 4) % 4) % 4, 32), size = Buffer.alloc(4);
  size.writeUInt32LE(head.length + pad.length);
  return Buffer.concat([size, head, pad, ...parts]);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url)), clips = [];
  for (const [id, list] of Object.entries(SOURCES)) {
    const model = openModel(path.join(root, 'public/models', id + '.glb'));
    for (const item of list) clips.push([Array.isArray(item) ? item[0] : item, sampleClip(model, ...[item].flat())]);
  }
  const out = path.join(root, 'characters/shared/motion-pack.bin');
  fs.mkdirSync(path.dirname(out), {recursive: true});
  fs.writeFileSync(out, encodePack(clips));
  console.log(clips.length + ' moves, ' + (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
}
