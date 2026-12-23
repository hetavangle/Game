import { weld } from "./model.mjs";
// Close cracks: returns {id,n,X} welded topology with sealed positions
export function zip(P, nv, idx, max = 0.003) {
  let { id, n } = weld(P, nv, 0.0002);
  const X0 = (id, n) => {
    const X = new Float64Array(n * 3),
      c = new Float64Array(n);
    for (let i = 0; i < nv; i++) {
      for (let k = 0; k < 3; k++) X[id[i] * 3 + k] += P[i * 3 + k];
      c[id[i]]++;
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) X[i * 3 + k] /= c[i];
    return X;
  };
  const opens = (id, n) => {
    const m = new Map();
    for (let i = 0; i < idx.length; i += 3) {
      const t = [id[idx[i]], id[idx[i + 1]], id[idx[i + 2]]];
      if (t[0] === t[1] || t[1] === t[2] || t[0] === t[2]) continue;
      for (let k = 0; k < 3; k++) {
        const a = t[k],
          b = t[(k + 1) % 3],
          q = a < b ? a * n + b : b * n + a;
        m.set(q, (m.get(q) || 0) + 1);
      }
    }
    const o = [];
    for (const [q, c] of m) if (c === 1) o.push([Math.floor(q / n), q % n]);
    return o;
  };
  const d = (X, a, b) =>
    Math.hypot(X[a * 3] - X[b * 3], X[a * 3 + 1] - X[b * 3 + 1], X[a * 3 + 2] - X[b * 3 + 2]);
  const log = [];
  for (let pass = 0; pass < 8; pass++) {
    const X = X0(id, n),
      op = opens(id, n);
    log.push(op.length);
    const nb = new Map();
    const add = (a, b) => {
      let s = nb.get(a);
      if (!s) nb.set(a, (s = new Set()));
      s.add(b);
    };
    for (const [a, b] of op) {
      add(a, b);
      add(b, a);
    }
    const V = [...nb.keys()],
      c = max,
      G = new Map(),
      h = (a, b, e) => (a + 500) * 4194304 + (b + 500) * 2048 + (e + 500),
      pr = [];
    const lim = max * Math.min(1, (pass + 1) / 5);
    for (const v of V) {
      const a = Math.floor(X[v * 3] / c),
        b = Math.floor(X[v * 3 + 1] / c),
        e = Math.floor(X[v * 3 + 2] / c);
      for (let p = -1; p < 2; p++)
        for (let q = -1; q < 2; q++)
          for (let r = -1; r < 2; r++)
            for (const u of G.get(h(a + p, b + q, e + r)) || []) {
              const l = d(X, u, v);
              if (l < lim && !nb.get(v).has(u)) pr.push([l, u, v]);
            }
      const k = h(a, b, e);
      let l = G.get(k);
      if (!l) G.set(k, (l = []));
      l.push(v);
    }
    pr.sort((a, b) => a[0] - b[0]);
    const used = new Set(),
      to = new Int32Array(n).map((_, i) => i);
    let m = 0;
    for (const [, u, v] of pr) {
      if (used.has(u) || used.has(v)) continue;
      used.add(u);
      used.add(v);
      to[v] = u;
      m++;
    }
    if (!m) break;
    const re = new Int32Array(n).fill(-1);
    let k = 0;
    for (let i = 0; i < n; i++) if (to[i] === i) re[i] = k++;
    for (let i = 0; i < nv; i++) id[i] = re[to[id[i]]];
    n = k;
  }
  // T-junctions: lay leftover border points on the facing border
  const X = X0(id, n);
  let op = opens(id, n),
    moved = 0;
  const mid = op.map(([a, b]) => [
    (X[a * 3] + X[b * 3]) / 2,
    (X[a * 3 + 1] + X[b * 3 + 1]) / 2,
    (X[a * 3 + 2] + X[b * 3 + 2]) / 2,
    d(X, a, b) / 2,
  ]);
  const tie = [];
  const vs = new Set(op.flat());
  for (const v of vs) {
    let best = null,
      bd = 0.004;
    for (let e = 0; e < op.length; e++) {
      const [a, b] = op[e];
      if (a === v || b === v) continue;
      const M = mid[e];
      if (
        Math.abs(M[0] - X[v * 3]) > M[3] + bd ||
        Math.abs(M[1] - X[v * 3 + 1]) > M[3] + bd ||
        Math.abs(M[2] - X[v * 3 + 2]) > M[3] + bd
      )
        continue;
      const A = [0, 1, 2].map((k) => X[a * 3 + k]),
        B = [0, 1, 2].map((k) => X[b * 3 + k] - A[k]),
        C = [0, 1, 2].map((k) => X[v * 3 + k] - A[k]);
      const l2 = B[0] ** 2 + B[1] ** 2 + B[2] ** 2 || 1e-12,
        u = Math.max(0, Math.min(1, (B[0] * C[0] + B[1] * C[1] + B[2] * C[2]) / l2));
      const q = Math.hypot(C[0] - u * B[0], C[1] - u * B[1], C[2] - u * B[2]);
      if (q < bd) {
        bd = q;
        best = [a, b, u];
      }
    }
    if (best) tie.push([v, ...best]);
  }
  const Y = Float64Array.from(X);
  for (const [v, a, b, u] of tie) {
    for (let k = 0; k < 3; k++) Y[v * 3 + k] = X[a * 3 + k] * (1 - u) + X[b * 3 + k] * u;
    moved++;
  }
  return { id, n, X: Y, tie, log: log.join(">") + " left " + op.length + " tied " + moved };
}
