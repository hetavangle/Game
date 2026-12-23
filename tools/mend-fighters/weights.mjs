// Spread skin weights over nearby cloth so nothing spikes between two limbs.
import { zip } from "./seams.mjs";
export function topology(o) {
  const { nv, idx, P } = o;
  const { id, n, X, tie, log } = zip(P, nv, idx);
  const nb = Array.from({ length: n }, () => new Map());
  for (let i = 0; i < idx.length; i += 3)
    for (let k = 0; k < 3; k++) {
      const a = id[idx[i + k]],
        b = id[idx[i + ((k + 1) % 3)]];
      if (a !== b) {
        const d =
          1 /
          Math.max(
            0.0015,
            Math.hypot(X[a * 3] - X[b * 3], X[a * 3 + 1] - X[b * 3 + 1], X[a * 3 + 2] - X[b * 3 + 2]),
          );
        nb[a].set(b, d);
        nb[b].set(a, d);
      }
    }
  // area-weighted normals on the welded surface
  const N = new Float64Array(n * 3),
    ec = new Map();
  for (let i = 0; i < idx.length; i += 3) {
    const t = [id[idx[i]], id[idx[i + 1]], id[idx[i + 2]]];
    if (t[0] === t[1] || t[1] === t[2] || t[0] === t[2]) continue;
    const e = (k) => [
        X[t[k] * 3] - X[t[0] * 3],
        X[t[k] * 3 + 1] - X[t[0] * 3 + 1],
        X[t[k] * 3 + 2] - X[t[0] * 3 + 2],
      ],
      u = e(1),
      v = e(2),
      c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    for (const q of t) for (let k = 0; k < 3; k++) N[q * 3 + k] += c[k];
    for (let k = 0; k < 3; k++) {
      const p = t[k],
        q = t[(k + 1) % 3],
        key = p < q ? p * n + q : q * n + p;
      ec.set(key, (ec.get(key) || 0) + 1);
    }
  }
  for (let i = 0; i < n; i++) {
    const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1;
    for (let k = 0; k < 3; k++) N[i * 3 + k] /= l;
  }
  const edge = new Uint8Array(n);
  let open = 0;
  for (const [k, c] of ec)
    if (c === 1) {
      open++;
      edge[Math.floor(k / n)] = 1;
      edge[k % n] = 1;
    }
  const cell = 0.012,
    grid = new Map(),
    gk = (x, y, z) => (x * 73856093) ^ (y * 19349663) ^ (z * 83492791);
  const g = (i) => [0, 1, 2].map((k) => Math.floor(X[i * 3 + k] / cell));
  for (let i = 0; i < n; i++) {
    const k = gk(...g(i));
    let l = grid.get(k);
    if (!l) grid.set(k, (l = []));
    l.push(i);
  }
  const near = (i, r) => {
    const [a, b, c] = g(i),
      o = [],
      s = new Set();
    for (let x = -1; x < 2; x++)
      for (let y = -1; y < 2; y++)
        for (let z = -1; z < 2; z++) {
          const k = gk(a + x, b + y, c + z);
          if (s.has(k)) continue;
          s.add(k);
          for (const j of grid.get(k) || [])
            if (j !== i) {
              const d = Math.hypot(
                X[i * 3] - X[j * 3],
                X[i * 3 + 1] - X[j * 3 + 1],
                X[i * 3 + 2] - X[j * 3 + 2],
              );
              if (d < r) o.push([j, d]);
            }
        }
    return o;
  };
  const dot = (i, j) => N[i * 3] * N[j * 3] + N[i * 3 + 1] * N[j * 3 + 1] + N[i * 3 + 2] * N[j * 3 + 2];
  const comp = new Int32Array(n).fill(-1),
    sizes = [];
  for (let s = 0; s < n; s++) {
    if (comp[s] >= 0) continue;
    const q = [s];
    comp[s] = sizes.length;
    let z = 0;
    while (q.length) {
      const v = q.pop();
      z++;
      for (const u of nb[v].keys())
        if (comp[u] < 0) {
          comp[u] = sizes.length;
          q.push(u);
        }
    }
    sizes.push(z);
  }
  return { tie, log, id, n, X, nb, comp, sizes, N, edge, open, near, dot };
}
const REG = {
  UpLeg: [0.17, 0.95],
  Hips: [0.15, 0.6],
  Spine: [0.12, 0.5],
  Spine1: [0.12, 0.5],
  Spine2: [0.12, 0.4],
  LeftArm: [0.12, 0.9],
  RightArm: [0.12, 0.9],
  Shoulder: [0.09, 0.5],
  ForeArm: [0.1, 0.85],
  Leg: [0.1, 0.85],
  Foot: [0.05, 0.6],
  Neck: [0.05, 0.5],
  Hand: [0.06, 0.6],
};
export function smooth(o, T, opt = {}) {
  const { n, X, nb, comp, sizes, id } = T,
    nj = o.J.length,
    { iters = 70 } = opt;
  const names = o.J.map((j) => j.getName().replace(/_\d+$/, ""));
  const pos = o.J.map((j) => j.getWorldTranslation());
  const D = new Float32Array(n * nj),
    cn = new Float32Array(n);
  for (let i = 0; i < o.nv; i++) {
    cn[id[i]]++;
    for (let k = 0; k < 4; k++) D[id[i] * nj + o.Ji[i * 4 + k]] += o.W[i * 4 + k];
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < nj; j++) D[i * nj + j] /= cn[i];
  const lam = new Float32Array(n);
  const base = 0.12;
  const cr = names.indexOf("LeftUpLeg"),
    hy = pos[cr][1];
  for (let i = 0; i < n; i++) {
    let l = 0;
    names.forEach((nm, j) => {
      const key = Object.keys(REG).find((k) => nm === k || nm === "Left" + k || nm === "Right" + k);
      if (!key) return;
      const [r, s] = REG[key];
      const p = pos[j],
        d = Math.hypot(X[i * 3] - p[0], X[i * 3 + 1] - p[1], X[i * 3 + 2] - p[2]) / r;
      l = Math.max(l, s * Math.max(0, Math.min(1, (1.7 - d) / 0.7)));
    });
    // inner thighs: wherever left and right trouser legs touch
    const x = Math.abs(X[i * 3]),
      y = X[i * 3 + 1];
    if (y > hy - 0.38 && y < hy + 0.1)
      l = Math.max(
        l,
        0.95 * Math.max(0, Math.min(1, (0.075 - x) / 0.04)) * Math.min(1, (y - hy + 0.38) / 0.08),
      );
    lam[i] = Math.max(l, names.length < 40 || X[i * 3 + 1] < 1.45 ? base : 0);
  }
  const act = [];
  for (let i = 0; i < n; i++) if (lam[i] > 0.01) act.push(i);
  const adj = act.map((i) => {
    const e = [
      ...T.near(i, 0.012)
        .filter(([j]) => T.dot(i, j) > 0.25)
        .map(([j, d]) => [j, Math.exp(-((d / 0.007) ** 2))]),
      ...[...nb[i].keys()].filter((j) => T.dot(i, j) > -0.3 || nb[i].size < 4).map((j) => [j, 0.35]),
    ];
    if (!e.length) e.push([i, 1]);
    const s = e.reduce((a, x) => a + x[1], 0);
    return [Int32Array.from(e, (x) => x[0]), Float32Array.from(e, (x) => x[1] / s)];
  });
  let A = D,
    B = Float32Array.from(D);
  for (let it = 0; it < iters; it++) {
    act.forEach((v, q) => {
      const [a, w] = adj[q],
        l = lam[v];
      for (let j = 0; j < nj; j++) {
        let s = 0;
        for (let k = 0; k < a.length; k++) s += A[a[k] * nj + j] * w[k];
        B[v * nj + j] = A[v * nj + j] * (1 - l) + s * l;
      }
    });
    [A, B] = [B, A];
    if (it === 0)
      for (let i = 0; i < n; i++)
        if (lam[i] <= 0.01) for (let j = 0; j < nj; j++) B[i * nj + j] = A[i * nj + j];
  }
  // both lips of an open slit move as one
  for (let r = 0; r < 3; r++) {
    const C = Float32Array.from(A);
    let c = 0;
    for (let i = 0; i < n; i++)
      if (T.edge[i]) {
        const l = T.near(i, 0.006).filter(([j]) => T.edge[j] && T.dot(i, j) > -0.2);
        if (!l.length) continue;
        c++;
        for (let j = 0; j < nj; j++) {
          let s = C[i * nj + j];
          for (const [k] of l) s += C[k * nj + j];
          A[i * nj + j] = s / (l.length + 1);
        }
      }
    if (!r && opt.log) console.log(T.log, "pieces", T.sizes.length);
  }
  for (const [v, a, b, u] of T.tie)
    for (let j = 0; j < nj; j++) A[v * nj + j] = A[a * nj + j] * (1 - u) + A[b * nj + j] * u;
  // loose bits (buttons, pockets) follow the cloth underneath
  const main = sizes.indexOf(Math.max(...sizes));
  sizes.forEach((z, c) => {
    if (c === main || z > 400) return;
    let m = [0, 0, 0],
      k = 0;
    const vs = [];
    for (let i = 0; i < n; i++)
      if (comp[i] === c) {
        vs.push(i);
        for (let a = 0; a < 3; a++) m[a] += X[i * 3 + a];
        k++;
      }
    m = m.map((a) => a / k);
    let b = -1,
      bd = 1e9;
    for (let i = 0; i < n; i++)
      if (comp[i] === main) {
        const d = (X[i * 3] - m[0]) ** 2 + (X[i * 3 + 1] - m[1]) ** 2 + (X[i * 3 + 2] - m[2]) ** 2;
        if (d < bd) {
          bd = d;
          b = i;
        }
      }
    for (const i of vs) for (let j = 0; j < nj; j++) A[i * nj + j] = A[b * nj + j];
  });
  // any edge that still jumps between two limbs is eased together with its neighbours
  for (let r = 0; r < 60; r++) {
    const hot = new Set();
    for (let i = 0; i < n; i++)
      for (const u of nb[i].keys())
        if (u > i) {
          let d = 0;
          for (let j = 0; j < nj; j++) d += Math.abs(A[i * nj + j] - A[u * nj + j]);
          if (d > 0.6) {
            hot.add(i);
            hot.add(u);
          }
        }
    if (!hot.size) break;
    for (const v of [...hot]) for (const u of nb[v].keys()) hot.add(u);
    const C = Float32Array.from(A);
    for (const v of hot) {
      const k = nb[v].size;
      for (let j = 0; j < nj; j++) {
        let s = 0;
        for (const u of nb[v].keys()) s += C[u * nj + j];
        A[v * nj + j] = C[v * nj + j] * 0.4 + (s / k) * 0.6;
      }
    }
  }
  // past the shoulder a sleeve belongs to the arm alone, or it hangs back when the arm lifts
  const arm = names.map((x) => /Shoulder|Arm|Hand/.test(x)),
    aj = ["Left", "Right"].map((s) => names.indexOf(s + "Arm"));
  for (let i = 0; i < n; i++) {
    const x = Math.abs(X[i * 3]);
    if (x < 0.235 || X[i * 3 + 1] < 1.15) continue;
    const S = (v, a, b) => {
        v = Math.max(0, Math.min(1, (v - a) / (b - a)));
        return v * v * (3 - 2 * v);
      },
      ay = pos[aj[0]][1],
      e = S(x, 0.235, 0.31) * Math.max(S(X[i * 3 + 1], ay - 0.17, ay - 0.09), S(x, 0.295, 0.32));
    let m = 0;
    for (let j = 0; j < nj; j++)
      if (!arm[j]) {
        m += A[i * nj + j] * e;
        A[i * nj + j] *= 1 - e;
      }
    A[i * nj + aj[X[i * 3] > 0 ? 0 : 1]] += m;
  }
  return { D: A, nj };
}
export function pack4(o, T, D, nj) {
  const W = new Float32Array(o.nv * 4),
    Ji = new Uint16Array(o.nv * 4);
  for (let i = 0; i < o.nv; i++) {
    const b = T.id[i] * nj,
      e = [];
    for (let j = 0; j < nj; j++) if (D[b + j] > 0.004) e.push([D[b + j], j]);
    e.sort((a, b) => b[0] - a[0]);
    const t = e.slice(0, 4),
      s = t.reduce((a, x) => a + x[0], 0);
    t.forEach(([w, j], k) => {
      W[i * 4 + k] = w / s;
      Ji[i * 4 + k] = j;
    });
  }
  return { W, Ji };
}
