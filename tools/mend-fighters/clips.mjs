// Repair donor clips: undo sign-flipped rotations and ease frozen steps.
const dot = (a, b) => Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3])),
  ang = (a, b) => 2 * Math.acos(dot(a, b)) * 57.2958;
const slerp = (a, b, t) => {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  if (d < 0) {
    b = b.map((x) => -x);
    d = -d;
  }
  if (d > 0.9995) {
    const q = a.map((x, i) => x + (b[i] - x) * t),
      l = Math.hypot(...q);
    return q.map((x) => x / l);
  }
  const w = Math.acos(d),
    s = Math.sin(w);
  return a.map((x, i) => (x * Math.sin((1 - t) * w) + b[i] * Math.sin(t * w)) / s);
};
const ease = (t) => t * t * (3 - 2 * t);
export function mend(Q, T, limit = 38) {
  const n = Q.length;
  if (n < 4) return { Q, flips: 0, eased: 0 };
  const alt = (q) => [q[0], q[1], -q[2], q[3]],
    C = Q.map((q) => [q, alt(q)]);
  let big = 0;
  for (let i = 1; i < n; i++) if (ang(Q[i - 1], Q[i]) > limit) big++;
  if (!big) return { Q, flips: 0, eased: 0 };
  // smoothest path through "as stored" and "sign repaired"
  const step = (a, b) => {
    const d = ang(a, b);
    return d > 25 ? d * 3 : d * 0.2;
  };
  let cost = [0, 120],
    back = [];
  for (let i = 1; i < n; i++) {
    const c = [],
      b = [];
    for (const k of [0, 1]) {
      const o = [0, 1].map((p) => cost[p] + step(C[i - 1][p], C[i][k]) + (k ? 1.5 : 0));
      b[k] = o[0] <= o[1] ? 0 : 1;
      c[k] = o[b[k]];
    }
    cost = c;
    back.push(b);
  }
  // clips start and end in a normal stance
  let k = cost[0] <= cost[1] + 90 ? 0 : 1;
  const pick = [];
  for (let i = n - 1; i >= 0; i--) {
    pick[i] = k;
    if (i) k = back[i - 1][k];
  }
  let R = pick.map((p, i) => C[i][p]);
  const flips = pick.filter(Boolean).length;
  const jumps = [];
  for (let i = 1; i < n; i++) if (ang(R[i - 1], R[i]) > limit) jumps.push(i);
  const S = R.slice();
  const G = [];
  for (const j of jumps) {
    const g = G.at(-1);
    if (g && j - g[1] < 4) g[1] = j;
    else G.push([j, j]);
  }
  G.forEach(([p, q], x) => {
    const gap = Math.min(p - (G[x - 1]?.[1] ?? p - 8), (G[x + 1]?.[0] ?? q + 8) - q),
      w = Math.max(1, Math.min(4, Math.round(gap / 2))),
      a = Math.max(0, p - w),
      b = Math.min(n - 1, q + w - 1);
    const A = R[a],
      B = R[b];
    for (let i = a + 1; i < b; i++) {
      const t = (T[i] - T[a]) / (T[b] - T[a]);
      S[i] = slerp(A, B, gap < 9 ? t : ease(t));
    }
  });
  for (let i = 1; i < n; i++)
    if (S[i].reduce((s, v, q) => s + v * S[i - 1][q], 0) < 0) S[i] = S[i].map((v) => -v);
  return { Q: S, flips, eased: jumps.length };
}
export function mendAll(doc, log) {
  for (const a of doc.getRoot().listAnimations()) {
    const seen = new Set();
    for (const c of a.listChannels()) {
      if (c.getTargetPath() !== "rotation") continue;
      const s = c.getSampler(),
        o = s.getOutput(),
        T = s.getInput().getArray(),
        Q = [];
      for (let i = 0; i < o.getCount(); i++) Q.push(o.getElement(i, []).slice());
      const r = mend(Q, T);
      if (!r.flips && !r.eased) continue;
      log?.push(`${a.getName()}/${c.getTargetNode().getName()} flips ${r.flips} eased ${r.eased}`);
      const f = new Float32Array(Q.length * 4);
      r.Q.forEach((q, i) => f.set(q, i * 4));
      if (seen.has(o)) console.log("shared!");
      seen.add(o);
      s.setOutput(doc.createAccessor().setType("VEC4").setArray(f).setBuffer(doc.getRoot().listBuffers()[0]));
    }
  }
}
