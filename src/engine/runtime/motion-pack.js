/* Extra recorded moves shared by every campus fighter. tools/build-motion-pack.mjs
   writes the file; each fighter only unpacks the moves its own kit asks for. */
const motionPackUrl = "/models/motion-pack.bin?v=__ENGINE_REV__";
let motionPackLoad = null;

function readMotionPack(buffer) {
  const size = new DataView(buffer).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)));
  return {...head, data: new Int16Array(buffer, 4 + size)};
}
function loadMotionPack() {
  return motionPackLoad ??= fetch(motionPackUrl).then(r => {
    if (!r.ok) throw Error(`HTTP ${r.status}`);
    return r.arrayBuffer();
  }).then(readMotionPack).catch(error => {
    motionPackLoad = null;
    throw error;
  });
}

/** Turns one packed move into a clip for this skeleton, which must be in its rest pose. */
function unpackMove(pack, name, scene, sample) {
  const [from, frames, start] = pack.clips[name], width = 3 + pack.bones.length * 3;
  const Quaternions = sample.tracks.find(t => t.name.endsWith(".quaternion")).constructor;
  const Positions = sample.tracks.find(t => t.name.endsWith(".position")).constructor;
  const at = (frame, i) => pack.data[start + frame * width + i] / 32767;
  const times = Float32Array.from({length: frames}, (_, i) => from + i / pack.fps);
  const tracks = [], turn = new Ve(), up = new Ve(), rest = new Ve();
  pack.bones.forEach((boneName, b) => {
    const bone = cm(scene, boneName);
    if (!bone) return;
    bone.parent.getWorldQuaternion(up).invert();
    bone.getWorldQuaternion(rest);
    const values = new Float32Array(frames * 4);
    for (let f = 0; f < frames; f++) {
      const x = at(f, 3 + b * 3), y = at(f, 4 + b * 3), z = at(f, 5 + b * 3);
      turn.set(x, y, z, Math.sqrt(Math.max(0, 1 - x * x - y * y - z * z))).premultiply(up).multiply(rest).toArray(values, f * 4);
    }
    tracks.push(new Quaternions(`${bone.name}.quaternion`, times, values));
  });
  const hips = cm(scene, "Hips"), height = hips.getWorldPosition(new O()).y, scale = hips.parent.getWorldScale(new O()).y;
  hips.parent.getWorldQuaternion(up).invert();
  const places = new Float32Array(frames * 3), point = new O();
  for (let f = 0; f < frames; f++) {
    point.set(at(f, 0), at(f, 1), at(f, 2)).multiplyScalar(height / scale).applyQuaternion(up).add(hips.position).toArray(places, f * 3);
  }
  tracks.push(new Positions(`${hips.name}.position`, times, places));
  return new sample.constructor(name, times[frames - 1], tracks);
}

/** A fighter without the pack still fights: missing clips fall back to computed poses. */
async function withPackMoves(id, scene, clips) {
  const wanted = fighterKits[id]?.moves ?? [];
  if (!wanted.length || !clips.length) return clips;
  try {
    const pack = await loadMotionPack(), own = new Set(clips.map(c => c.name));
    return [...clips, ...wanted.filter(name => pack.clips[name] && !own.has(name)).map(name => unpackMove(pack, name, scene, clips[0]))];
  } catch (error) {
    console.warn(`[models] extra moves failed to load for ${id}`, error);
    return clips;
  }
}
