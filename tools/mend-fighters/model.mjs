// Load a skinned GLB, pose it on the CPU, and measure cracks and stretched cloth.
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { MeshoptDecoder } from "meshoptimizer";
import draco from "draco3dgltf";
await MeshoptDecoder.ready;
export const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "meshopt.decoder": MeshoptDecoder,
    "draco3d.decoder": await draco.createDecoderModule(),
    "draco3d.encoder": await draco.createEncoderModule(),
  });
const mul = (a, b, o = new Float64Array(16)) => {
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
  return o;
};
const trs = (t, q, s) => {
  const [x, y, z, w] = q;
  return [
    (1 - 2 * (y * y + z * z)) * s[0],
    2 * (x * y + z * w) * s[0],
    2 * (x * z - y * w) * s[0],
    0,
    2 * (x * y - z * w) * s[1],
    (1 - 2 * (x * x + z * z)) * s[1],
    2 * (y * z + x * w) * s[1],
    0,
    2 * (x * z + y * w) * s[2],
    2 * (y * z - x * w) * s[2],
    (1 - 2 * (x * x + y * y)) * s[2],
    0,
    t[0],
    t[1],
    t[2],
    1,
  ];
};
function sample(times, vals, n, t, rot) {
  let i = 0;
  while (i < times.length - 2 && times[i + 1] < t) i++;
  const j = Math.min(i + 1, times.length - 1),
    u = times[j] > times[i] ? Math.max(0, Math.min(1, (t - times[i]) / (times[j] - times[i]))) : 0;
  const o = [];
  let d = 1;
  if (rot) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += vals[i * n + k] * vals[j * n + k];
    d = s < 0 ? -1 : 1;
  }
  let l = 0;
  for (let k = 0; k < n; k++) {
    o[k] = vals[i * n + k] * (1 - u) + d * vals[j * n + k] * u;
    l += o[k] * o[k];
  }
  if (rot) {
    l = Math.sqrt(l);
    for (let k = 0; k < 4; k++) o[k] /= l;
  }
  return o;
}
export function load(doc) {
  const r = doc.getRoot(),
    node = r.listNodes().find((n) => n.getSkin() && n.getMesh()),
    p = node.getMesh().listPrimitives()[0],
    skin = node.getSkin(),
    J = skin.listJoints(),
    ib = skin.getInverseBindMatrices();
  const A = (n) => p.getAttribute(n),
    nv = A("POSITION").getCount(),
    P = new Float32Array(nv * 3),
    Ji = new Uint16Array(nv * 4),
    W = new Float32Array(nv * 4);
  const e = [];
  for (let i = 0; i < nv; i++) {
    A("POSITION").getElement(i, e);
    P.set(e.slice(0, 3), i * 3);
    A("JOINTS_0").getElement(i, e);
    Ji.set(e, i * 4);
    A("WEIGHTS_0").getElement(i, e);
    const s = e[0] + e[1] + e[2] + e[3];
    for (let k = 0; k < 4; k++) W[i * 4 + k] = e[k] / s;
  }
  const idx = Array.from(p.getIndices().getArray()),
    IB = J.map((_, i) => Array.from(ib.getElement(i, [])));
  const parent = new Map();
  for (const n of r.listNodes()) for (const c of n.listChildren()) parent.set(c, n);
  const clips = r.listAnimations().map((a) => {
    const ch = a
      .listChannels()
      .filter((c) => c.getTargetNode())
      .map((c) => {
        const s = c.getSampler(),
          i = s.getInput(),
          o = s.getOutput(),
          n = o.getElementSize(),
          v = new Float32Array(o.getCount() * n),
          x = [];
        for (let k = 0; k < o.getCount(); k++) {
          o.getElement(k, x);
          v.set(x.slice(0, n), k * n);
        }
        return { node: c.getTargetNode(), path: c.getTargetPath(), t: i.getArray(), v, n };
      });
    return { name: a.getName(), ch, dur: Math.max(...ch.map((c) => c.t[c.t.length - 1])) };
  });
  const pose = (clip, t) => {
    const L = new Map();
    if (clip)
      for (const c of clip.ch) {
        let l = L.get(c.node);
        if (!l) L.set(c.node, (l = {}));
        l[c.path] = sample(c.t, c.v, c.n, t, c.path === "rotation");
      }
    const G = new Map();
    const g = (n) => {
      if (G.has(n)) return G.get(n);
      const l = L.get(n) || {};
      let m = trs(
        l.translation || n.getTranslation(),
        l.rotation || n.getRotation(),
        l.scale || n.getScale(),
      );
      if (parent.has(n)) m = mul(g(parent.get(n)), m);
      G.set(n, m);
      return m;
    };
    return J.map((j, i) => mul(g(j), IB[i]));
  };
  const skinv = (M, w = W, ji = Ji) => {
    const o = new Float32Array(nv * 3);
    for (let i = 0; i < nv; i++) {
      const x = P[i * 3],
        y = P[i * 3 + 1],
        z = P[i * 3 + 2];
      for (let k = 0; k < 4; k++) {
        const a = w[i * 4 + k];
        if (!a) continue;
        const m = M[ji[i * 4 + k]];
        o[i * 3] += a * (m[0] * x + m[4] * y + m[8] * z + m[12]);
        o[i * 3 + 1] += a * (m[1] * x + m[5] * y + m[9] * z + m[13]);
        o[i * 3 + 2] += a * (m[2] * x + m[6] * y + m[10] * z + m[14]);
      }
    }
    return o;
  };
  return { doc, node, p, J, nv, P, Ji, W, idx, clips, pose, skinv };
}
export function weld(P, nv, eps) {
  const par = Int32Array.from({ length: nv }, (_, i) => i),
    f = (x) => {
      while (par[x] !== x) x = par[x] = par[par[x]];
      return x;
    },
    G = new Map(),
    h = (a, b, c) => (a + 500) * 4194304 + (b + 500) * 2048 + (c + 500);
  const c = Math.max(eps, 0.002);
  for (let i = 0; i < nv; i++) {
    const x = P[i * 3],
      y = P[i * 3 + 1],
      z = P[i * 3 + 2],
      a = Math.floor(x / c),
      b = Math.floor(y / c),
      d = Math.floor(z / c);
    for (let p = -1; p < 2; p++)
      for (let q = -1; q < 2; q++)
        for (let r = -1; r < 2; r++) {
          const l = G.get(h(a + p, b + q, d + r));
          if (l)
            for (const j of l)
              if (Math.hypot(P[j * 3] - x, P[j * 3 + 1] - y, P[j * 3 + 2] - z) < eps) par[f(i)] = f(j);
        }
    const k = h(a, b, d);
    let l = G.get(k);
    if (!l) G.set(k, (l = []));
    l.push(i);
  }
  const m = new Map(),
    id = new Int32Array(nv);
  for (let i = 0; i < nv; i++) {
    const r = f(i);
    if (!m.has(r)) m.set(r, m.size);
    id[i] = m.get(r);
  }
  return { id, n: m.size };
}
export function measure(o, w = o.W, ji = o.Ji) {
  const { nv, idx, P } = o;
  let H = 0,
    lo = 1e9,
    hi = -1e9;
  const rest = o.skinv(o.pose(null), w, ji);
  for (let i = 0; i < nv; i++) {
    lo = Math.min(lo, rest[i * 3 + 1]);
    hi = Math.max(hi, rest[i * 3 + 1]);
  }
  H = hi - lo;
  let pl = 1e9,
    ph = -1e9;
  for (let i = 0; i < P.length; i++) {
    pl = Math.min(pl, P[i]);
    ph = Math.max(ph, P[i]);
  }
  const { id, n } = weld(P, nv, 0.0005);
  const first = new Int32Array(n).fill(-1),
    pairs = [];
  for (let i = 0; i < nv; i++) {
    if (first[id[i]] < 0) first[id[i]] = i;
    else pairs.push(first[id[i]], i);
  }
  const E = new Set(),
    ed = [];
  for (let t = 0; t < idx.length; t += 3)
    for (let k = 0; k < 3; k++) {
      let a = idx[t + k],
        b = idx[t + ((k + 1) % 3)];
      if (a > b) [a, b] = [b, a];
      const q = a * nv + b;
      if (!E.has(q)) {
        E.add(q);
        ed.push(a, b);
      }
    }
  const D = (v, a, b) =>
    Math.hypot(v[a * 3] - v[b * 3], v[a * 3 + 1] - v[b * 3 + 1], v[a * 3 + 2] - v[b * 3 + 2]);
  const r0 = new Float32Array(ed.length / 2);
  for (let i = 0; i < r0.length; i++) r0[i] = D(rest, ed[i * 2], ed[i * 2 + 1]) / H;
  const out = [];
  const worst = new Float32Array(nv);
  for (const c of o.clips) {
    let crack = 0,
      cn = 0,
      st = 0,
      mx = 0;
    for (let f = 0; f < 6; f++) {
      const v = o.skinv(o.pose(c, (c.dur * f) / 5), w, ji);
      let q = 0,
        s = 0;
      for (let i = 0; i < pairs.length; i += 2) {
        const d = D(v, pairs[i], pairs[i + 1]) / H;
        if (d > 0.002) q++;
        crack = Math.max(crack, d);
      }
      for (let i = 0; i < r0.length; i++) {
        const d = D(v, ed[i * 2], ed[i * 2 + 1]) / H - r0[i];
        if (d > 0.015) {
          s++;
          worst[ed[i * 2]] = Math.max(worst[ed[i * 2]], d);
          worst[ed[i * 2 + 1]] = Math.max(worst[ed[i * 2 + 1]], d);
        }
        mx = Math.max(mx, d);
      }
      cn = Math.max(cn, q);
      st = Math.max(st, s);
    }
    out.push({ n: c.name, crack, cn, st, mx });
  }
  return { out, worst, H };
}
