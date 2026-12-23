// Makes the phone version of a finished fighter model, public/models/mobile/<id>.glb.
//
// The game already shrinks textures to 1024px on phones after downloading them,
// so the phone file ships them at that size. It also has fewer triangles (hands
// and faces keep the most) and stores rotations in 16 bits instead of 32.
// Bones, clips and clip lengths are the same as in the full model.
//
//   npm i --no-save sharp meshoptimizer
//   node tools/phone-models/build.mjs <out dir> <model.glb> [more.glb]
import fs from "node:fs";
import path from "node:path";
import { NodeIO, Accessor } from "@gltf-transform/core";
import { ALL_EXTENSIONS, KHRDracoMeshCompression } from "@gltf-transform/extensions";
import draco from "draco3dgltf";
import { MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";

const TEXTURE = 1024, TRIANGLES = 30000, MAX_ERROR = 0.004;
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  "draco3d.decoder": await draco.createDecoderModule(),
  "draco3d.encoder": await draco.createEncoderModule(),
});

async function shrinkTextures(root) {
  for (const texture of root.listTextures()) {
    const colour = root.listMaterials().some((m) => m.getBaseColorTexture() === texture);
    const image = sharp(Buffer.from(texture.getImage())).resize(TEXTURE, TEXTURE, { fit: "inside", withoutEnlargement: true });
    texture.setImage(new Uint8Array(await image.webp({ quality: colour ? 88 : 85, effort: 6, smartSubsample: true }).toBuffer()));
  }
}

// Drop vertices that no triangle uses any more.
function compact(doc, prim, index) {
  const count = prim.getAttribute("POSITION").getCount(), remap = new Int32Array(count).fill(-1);
  const kept = [];
  const out = index.map((v) => (remap[v] < 0 ? ((remap[v] = kept.length), kept.push(v), remap[v]) : remap[v]));
  for (const name of prim.listSemantics()) {
    const from = prim.getAttribute(name), size = from.getElementSize(), source = from.getArray();
    const array = new source.constructor(kept.length * size);
    kept.forEach((v, i) => { for (let k = 0; k < size; k++) array[i * size + k] = source[v * size + k]; });
    from.setArray(array);
  }
  prim.getIndices().setArray(kept.length > 65535 ? Uint32Array.from(out) : Uint16Array.from(out));
}

function simplify(doc, prim, names) {
  const float = (name) => {
    const a = prim.getAttribute(name), size = a.getElementSize(), out = new Float32Array(a.getCount() * size), e = [];
    for (let i = 0; i < a.getCount(); i++) { a.getElement(i, e); out.set(e.slice(0, size), i * size); }
    return out;
  };
  const position = float("POSITION"), normal = float("NORMAL"), uv = float("TEXCOORD_0"), n = position.length / 3;
  const joints = prim.getAttribute("JOINTS_0"), weights = prim.getAttribute("WEIGHTS_0"), j = [], w = [];
  const index = Uint32Array.from(prim.getIndices().getArray());
  if (index.length / 3 <= TRIANGLES) return;
  // Shape, texture position and how strongly each vertex follows hands and head
  // all count towards the error, so faces and fingers lose the least.
  const size = 6, attributes = new Float32Array(n * size);
  for (let i = 0; i < n; i++) {
    joints.getElement(i, j); weights.getElement(i, w);
    let hand = 0;
    for (let k = 0; k < 4; k++) if (/Hand|Head/.test(names[j[k]])) hand += w[k];
    attributes.set([normal[i * 3], normal[i * 3 + 1], normal[i * 3 + 2], uv[i * 2], uv[i * 2 + 1], hand], i * size);
  }
  const [out, error] = MeshoptSimplifier.simplifyWithAttributes(index, position, 3, attributes, size,
    [0.4, 0.4, 0.4, 1, 1, 0.5], null, TRIANGLES * 3, MAX_ERROR, []);
  compact(doc, prim, Array.from(out));
  return error;
}

// Rotations as normalised 16-bit numbers: under 0.01 degrees off, half the size.
// Channels that share the same key times share one copy of them.
function packClips(root) {
  const times = new Map();
  for (const clip of root.listAnimations()) for (const channel of clip.listChannels()) {
    const sampler = channel.getSampler(), input = sampler.getInput(), output = sampler.getOutput();
    const key = Buffer.from(input.getArray().slice().buffer).toString("base64");
    if (times.has(key)) sampler.setInput(times.get(key)); else times.set(key, input);
    if (channel.getTargetPath() !== "rotation" || output.getNormalized()) continue;
    if (sampler.getInterpolation() === "CUBICSPLINE") continue;
    output.setArray(Int16Array.from(output.getArray(), (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767))).setNormalized(true);
  }
  for (const a of root.listAccessors()) if (!a.listParents().some((p) => p.propertyType !== "Root")) a.dispose();
}

const [outDir, ...files] = process.argv.slice(2);
if (!files.length) throw new Error("Usage: node tools/phone-models/build.mjs <out dir> <model.glb> [more.glb]");
fs.mkdirSync(outDir, { recursive: true });
for (const file of files) {
  const doc = await io.read(file), root = doc.getRoot();
  const names = root.listSkins()[0].listJoints().map((joint) => joint.getName());
  let before = 0, after = 0, error = 0;
  for (const mesh of root.listMeshes()) for (const prim of mesh.listPrimitives()) {
    before += prim.getIndices().getCount() / 3;
    error = Math.max(error, simplify(doc, prim, names) ?? 0);
    after += prim.getIndices().getCount() / 3;
  }
  await shrinkTextures(root);
  packClips(root);
  doc.createExtension(KHRDracoMeshCompression).setRequired(true).setEncoderOptions({
    method: KHRDracoMeshCompression.EncoderMethod.EDGEBREAKER, encodeSpeed: 0, decodeSpeed: 5,
    quantizationBits: { POSITION: 14, NORMAL: 10, COLOR: 8, TEX_COORD: 12, GENERIC: 12 },
  });
  const data = await io.writeBinary(doc), out = path.join(outDir, path.basename(file));
  fs.writeFileSync(out, data);
  console.log(`${path.basename(file)} ${(fs.statSync(file).size / 1024) | 0}K -> ${(data.length / 1024) | 0}K, triangles ${before} -> ${after}, error ${error.toFixed(4)}`);
}
