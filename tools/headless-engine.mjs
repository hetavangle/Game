// Runs the real engine source in Node, without a page, for the tests.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as three from '../public/assets/three-JO4bes34.js';
import * as types from '../src/engine/chunks/types.js';
import * as attackRules from '../src/engine/rules/attack-rules.js';
import * as hudWrites from '../src/engine/rules/hud-writes.js';
import * as lineup from '../src/engine/rules/local-lineup.js';

export const root = fileURLToPath(new URL('../', import.meta.url));
const engine = path.join(root, 'src/engine');
const modules = {three, types, 'attack-rules': attackRules, 'hud-writes': hudWrites, 'local-lineup': lineup};

/** Accepts any property read or call, so drawing code can run without a canvas. */
export const anything = () => new Proxy(function () {}, {
  get: (target, key) => key === Symbol.toPrimitive ? () => 0 : key === 'then' ? undefined : key in target ? target[key] : target[key] = anything(),
  set: (target, key, value) => (target[key] = value, true),
  apply: () => anything()
});
export const fakeElement = () => {
  const el = {style: {setProperty() {}}, dataset: {}, classList: {add() {}, remove() {}, toggle() {}, contains: () => false}, children: [],
    width: 0, height: 0, append() {}, appendChild() {}, remove() {}, setAttribute() {}, removeAttribute() {}, addEventListener() {}, removeEventListener() {},
    querySelector: () => null, querySelectorAll: () => [], getContext: () => anything(), animate: () => ({cancel() {}, finished: Promise.resolve()})};
  return el;
};
export function installPage() {
  globalThis.window ??= globalThis;
  globalThis.document ??= {createElement: fakeElement, createElementNS: fakeElement, querySelector: () => null, querySelectorAll: () => [],
    addEventListener() {}, removeEventListener() {}, head: fakeElement(), body: fakeElement(), documentElement: fakeElement(), hidden: false};
  Object.defineProperty(globalThis, 'localStorage', {value: {getItem: () => null, setItem() {}, removeItem() {}}, configurable: true});
  globalThis.location ??= {href: 'http://localhost/', search: '', hash: '', hostname: 'localhost', origin: 'http://localhost'};
  globalThis.matchMedia ??= () => ({matches: false, addEventListener() {}});
  globalThis.addEventListener ??= () => {};
  globalThis.ProgressEvent ??= class {};
}

/** Evaluates the runtime files up to and including `last`; `names` are the bindings to return. */
export function loadEngine(names, last = 'runtime/14-combat-loop-and-cpu.js') {
  installPage();
  const {runtimeOrder} = JSON.parse(fs.readFileSync(path.join(engine, 'files.json'), 'utf8'));
  const files = runtimeOrder.slice(0, runtimeOrder.indexOf(last) + 1), values = {};
  const source = files.map(file => fs.readFileSync(path.join(engine, file), 'utf8')).join('\n;\n')
    .replace(/^import\s*\{([^}]*)\}\s*from\s*["'][./]*([^"'?]+?)(?:-[^"'/-]{8})?\.js[^"']*["'];?/gm, (_, list, file) => {
      const module = modules[file] ?? {};
      for (const item of list.split(',').map(s => s.trim()).filter(Boolean)) {
        const [from, to = from] = item.split(/\s+as\s+/);
        values[to] = module[from] ?? (() => {});
      }
      return '';
    }).replaceAll('import.meta', '({url:"http://localhost/"})');
  return new Function(...Object.keys(values), source + '\nreturn {' + names.join(',') + '};')(...Object.values(values));
}

/** A fighter model without its meshes: the real skeleton and the real clips. */
export async function loadSkeleton(id, Loader = three.n) {
  const b = fs.readFileSync(path.join(root, 'public/models', id + '.glb')), size = b.readUInt32LE(12);
  const json = JSON.parse(b.subarray(20, 20 + size)), bin = b.subarray(28 + size, 28 + size + b.readUInt32LE(20 + size));
  for (const node of json.nodes) delete node.mesh;
  for (const key of ['meshes', 'materials', 'textures', 'images', 'samplers', 'extensionsUsed', 'extensionsRequired']) delete json[key];
  json.buffers = [{byteLength: bin.length, uri: 'data:application/octet-stream;base64,' + bin.toString('base64')}];
  return new Promise((done, fail) => new Loader().parse(JSON.stringify(json), '', done, fail));
}

/** Stands in for an AudioContext and remembers every sound that is still playing or scheduled. */
export function fakeAudio() {
  const live = new Set(), nodes = new Set(), started = [];
  const param = () => ({value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime(v) { if (!(v > 0)) throw Error('ramp to ' + v); }, cancelScheduledValues() {}});
  const node = () => ({gain: param(), frequency: param(), Q: param(), pan: param(), delayTime: param(), connect(to) { nodes.add(this); return to; }, disconnect() { nodes.delete(this); }});
  const source = () => ({...node(), start(at) { live.add(this); started.push(at); }, stop(at) { this.until = at; }});
  const ctx = {currentTime: 0, state: 'running', sampleRate: 100, createGain: node, createDelay: node, createBiquadFilter: node, createStereoPanner: node,
    createOscillator: source, createBufferSource: source, createBuffer: (c, n) => ({sampleRate: 100, getChannelData: () => new Float32Array(n)})};
  const tick = dt => {
    ctx.currentTime += dt;
    for (const s of live) if (s.until <= ctx.currentTime) { live.delete(s); s.onended?.(); }
  };
  return {ctx, live, nodes, started, tick};
}

/** A real match between two fighters: real rules, skeletons, clips and supers, without a page or a renderer. */
export async function startBattle(engine, left, right, sound = fakeAudio()) {
  for (const id of new Set([left, right])) if (!engine.Bp[id]) {
    const {scene, animations} = await loadSkeleton(id);
    scene.updateMatrixWorld(true);
    const leg = engine.cm(scene, 'LeftUpLeg'), pack = engine.readMotionPack(new Uint8Array(fs.readFileSync(path.join(root, 'characters/shared/motion-pack.bin'))).buffer);
    const own = new Set(animations.map(c => c.name));
    const clips = [...animations, ...(engine.fighterKits[id].moves ?? []).filter(name => pack.clips[name] && !own.has(name)).map(name => engine.unpackMove(pack, name, scene, animations[0]))];
    engine.Bp[id] = {scene, clips, dance: animations.find(c => c.name === 'dance') ?? null, scale: engine.yt / leg.getWorldPosition(new three.xt()).y};
  }
  const real = (values) => new Proxy(values, {get: (t, key) => key in t ? t[key] : t[key] = anything()});
  const input = {moveX: 0, moveY: 0}, scene = new three.N(), shots = [];
  const cam = {camera: new three.Z(42, 16 / 9, .1, 100), set: (eye, aim) => shots.push([eye.x, eye.y, eye.z, aim.x, aim.y, aim.z])};
  const audio = real({ctx: sound.ctx, sfxBus: {}, muted: false}), rng = () => .5;
  const ctx = real({scene, cam: real(cam), audio, faceTextures: {}, portraits: {}, cine: null,
    input: real({poll: () => ({jump: false, crouch: false, punch: false, kick: false, grab: false, super: false, block: false, ...input})}), toScreen: () => ({x: 0, y: 0})});
  const battle = new engine.XD(ctx, {player: left, opponent: right, difficulty: 'easy', noIntro: true, noEntry: true, rng});
  battle.bot.think = () => engine.et();
  battle.endEntry();
  battle.setPhase('fight');
  const tick = (n = 1) => { for (let i = 0; i < n; i++) { battle.update(1 / 60); sound.tick(1 / 60); } };
  return {battle, input, sound, shots, scene, tick};
}
export const battleParts = ['XD', 'Bp', 'cm', 'yt', 'et', 'unpackMove', 'readMotionPack', 'fighterKits', 'superPhases'];
