// Repairs a fighter model: closes hairline cracks, re-weights the cloth, adds
// finger bones, repairs broken kick clips, bakes soft shadows and re-packs the
// texture with padding. Run it once on a raw model, not on a mended one.
//
//   npm i --no-save sharp three three-mesh-bvh meshoptimizer
//   node tools/mend-fighters/index.mjs <out dir> <model.glb> [more.glb]
//
// Set SHARP_FROM=<original.glb> to take 2048px colour from the first export.
import { io, load, measure } from "./model.mjs";
import { topology, smooth, pack4 } from "./weights.mjs";
import { normals, occlusion, repack } from "./surface.mjs";
import { fingers } from "./hands.mjs";
import { KHRDracoMeshCompression } from "@gltf-transform/extensions";
import { mendAll } from "./clips.mjs";
import fs from "node:fs";
import path from "node:path";
const [out, ...list] = process.argv.slice(2);
for (const file of list) {
  const n = path.basename(file, ".glb");
  let t0 = Date.now();
  const tick = (l) => {
    console.log(" ", n, l, Date.now() - t0 + "ms");
    t0 = Date.now();
  };
  const o = load(await io.read(file)),
    { p, nv, idx, doc } = o,
    r = doc.getRoot();
  const T = topology(o);
  tick("zip " + T.log);
  const PA = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) PA[i * 3 + k] = T.X[T.id[i] * 3 + k];
  let s = smooth(o, T);
  tick("weights");
  s = fingers(o, T, s.D, s.nj);
  const q = pack4(o, T, s.D, s.nj);
  const keep = [];
  for (let i = 0; i < idx.length; i += 3) {
    const a = T.id[idx[i]],
      b = T.id[idx[i + 1]],
      c = T.id[idx[i + 2]];
    if (a !== b && b !== c && a !== c) keep.push(idx[i], idx[i + 1], idx[i + 2]);
  }
  const N = normals(T, nv, keep);
  tick("normals");
  const C = occlusion(T, nv, keep, N);
  tick("shadow");
  const m = p.getMaterial(),
    ti = m.getBaseColorTextureInfo(),
    xf = ti.getExtension("KHR_texture_transform"),
    sc = xf?.getScale() || [1, 1],
    of = xf?.getOffset() || [0, 0],
    ua = p.getAttribute("TEXCOORD_0"),
    UV = new Float32Array(nv * 2),
    e = [];
  for (let i = 0; i < nv; i++) {
    ua.getElement(i, e);
    UV[i * 2] = e[0] * sc[0] + of[0];
    UV[i * 2 + 1] = e[1] * sc[1] + of[1];
  }
  const TX = [m.getBaseColorTexture(), m.getNormalTexture(), m.getMetallicRoughnessTexture()],
    SRC = process.env.SHARP_FROM;
  let IM = TX.map((t) => t.getImage());
  if (SRC) {
    const sm = (await io.read(SRC)).getRoot().listMaterials()[0],
      z = (await import("sharp")).default,
      g = (t, w) => z(t.getImage()).resize(w, w, { kernel: "lanczos3" }).png().toBuffer();
    console.log("  source", sm.getBaseColorTexture().getSize());
    IM = [
      await g(sm.getBaseColorTexture(), 2048),
      await g(sm.getNormalTexture(), 1024),
      await g(sm.getMetallicRoughnessTexture(), 1024),
    ];
  }
  const S0 = SRC ? 2048 : TX[0].getSize()[0];
  const R = await repack(
    UV,
    nv,
    keep,
    TX.map((t, i) => ({ image: IM[i], q: [92, 88, 80][i] })),
    S0,
  );
  tick(`atlas ${S0}->${R.S} (${R.used}) charts ${R.charts}`);
  TX.forEach((t, i) => t.setImage(new Uint8Array(R.images[i])).setMimeType("image/webp"));
  for (const x of [ti, m.getNormalTextureInfo(), m.getMetallicRoughnessTextureInfo()]) {
    x.setExtension("KHR_texture_transform", null);
    x.setMinFilter(9987).setMagFilter(9729);
  }
  const buf = r.listBuffers()[0],
    acc = (ty, a) => doc.createAccessor().setType(ty).setArray(a).setBuffer(buf);
  for (const x of p.listSemantics()) p.setAttribute(x, null);
  p.setAttribute("POSITION", acc("VEC3", PA))
    .setAttribute("NORMAL", acc("VEC3", N))
    .setAttribute("TEXCOORD_0", acc("VEC2", R.UV))
    .setAttribute("COLOR_0", acc("VEC3", C))
    .setAttribute("JOINTS_0", acc("VEC4", q.Ji))
    .setAttribute("WEIGHTS_0", acc("VEC4", q.W));
  mendAll(doc);
  p.setIndices(acc("SCALAR", Uint32Array.from(keep)));
  for (const x of r.listAccessors()) if (x.listParents().every((y) => y === r)) x.dispose();
  for (const x of r.listExtensionsUsed())
    if (/texture_transform|quantization/.test(x.extensionName)) x.dispose();
  doc
    .createExtension(KHRDracoMeshCompression)
    .setRequired(true)
    .setEncoderOptions({
      method: KHRDracoMeshCompression.EncoderMethod.EDGEBREAKER,
      encodeSpeed: 3,
      decodeSpeed: 5,
      quantizationBits: { POSITION: 14, NORMAL: 10, TEX_COORD: 13, COLOR: 8, GENERIC: 12 },
    });
  await io.write(`${out}/${n}.glb`, doc);
  tick("write " + (fs.statSync(`${out}/${n}.glb`).size / 1e6).toFixed(2) + "MB joints " + s.nj);
}
