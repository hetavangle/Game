// Give a one-piece hand a knuckle row and a thumb so the engine can close it.
export function fingers(o, T, D, nj) {
  const J = o.J,
    names = J.map((j) => j.getName()),
    doc = o.doc,
    skin = o.node.getSkin(),
    { n, X } = T,
    ib = skin.getInverseBindMatrices(),
    IB = J.map((_, i) => Array.from(ib.getElement(i, [])));
  if (names.some((x) => /HandIndex1/.test(x))) return { D, nj };
  const step = (x, a, b) => {
    x = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  const add = [];
  for (const [side, s] of [
    ["Left", 1],
    ["Right", -1],
  ]) {
    const h = names.indexOf(side + "Hand"),
      w = J[h].getWorldTranslation(),
      far = [];
    for (let i = 0; i < n; i++) if ((X[i * 3] - w[0]) * s > 0) far.push(i);
    const L = Math.max(...far.map((i) => (X[i * 3] - w[0]) * s));
    // finger band, measured past the thumb
    const tip = far.filter((i) => (X[i * 3] - w[0]) * s > L * 0.72),
      zs = tip.map((i) => X[i * 3 + 2]).sort((a, b) => a - b),
      z1 = zs[Math.floor(zs.length * 0.97)],
      z0 = zs[Math.floor(zs.length * 0.03)],
      yT = tip.reduce((a, i) => a + X[i * 3 + 1], 0) / tip.length,
      zM = (z0 + z1) / 2;
    const kn = far.filter(
        (i) => Math.abs((X[i * 3] - w[0]) * s - L * 0.44) < 0.012 && X[i * 3 + 2] < z1 + 0.004,
      ),
      yK = kn.length ? kn.reduce((a, i) => a + X[i * 3 + 1], 0) / kn.length : yT;
    const th = far.filter((i) => X[i * 3 + 2] > z1 + 0.008 && (X[i * 3] - w[0]) * s > L * 0.12);
    const thx = th.map((i) => (X[i * 3] - w[0]) * s).sort((a, b) => a - b),
      tL = thx.length ? thx[Math.floor(thx.length * 0.97)] : L * 0.5,
      tz = th.length ? th.reduce((a, i) => a + X[i * 3 + 2], 0) / th.length : z1 + 0.015,
      ty = th.length ? th.reduce((a, i) => a + X[i * 3 + 1], 0) / th.length : yK;
    const chain = [
        [`${side}HandIndex1`, 0.44 * L, yK, zM],
        [`${side}HandIndex2`, 0.69 * L, (yK + yT) / 2, zM],
        [`${side}HandIndex3`, 0.86 * L, yT, zM],
      ],
      thumb = [
        [`${side}HandThumb1`, 0.16 * L, ty, z1 - 0.004],
        [`${side}HandThumb2`, 0.16 * L + (tL - 0.16 * L) * 0.5, ty, tz],
      ];
    const mk = (list) => {
      let parent = J[h],
        pib = IB[h];
      const ids = [];
      for (const [nm, d, y, z] of list) {
        const p = [w[0] + d * s, y, z];
        const t = [0, 1, 2].map((r) => pib[r] * p[0] + pib[4 + r] * p[1] + pib[8 + r] * p[2] + pib[12 + r]);
        const b = doc.createNode(nm).setTranslation(t);
        parent.addChild(b);
        const m = pib.slice();
        for (let r = 0; r < 3; r++) m[12 + r] -= t[r];
        skin.addJoint(b);
        IB.push(m);
        ids.push(IB.length - 1);
        parent = b;
        pib = m;
      }
      return ids;
    };
    add.push({ h, s, w, L, z1, tL, c: mk(chain), t: mk(thumb) });
    add.at(-1).step = step;
  }
  const nn = IB.length,
    E = new Float32Array(n * nn);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < nj; j++) E[i * nn + j] = D[i * nj + j];
    for (const a of add) {
      const d = (X[i * 3] - a.w[0]) * a.s,
        hw = E[i * nn + a.h];
      if (d <= 0 || hw < 0.02) continue;
      const z = X[i * 3 + 2],
        isT = step(z, a.z1 - 0.004, a.z1 + 0.01) * (d < a.tL + 0.02 ? 1 : 0),
        q = [];
      const L = a.L;
      const k1 = step(d, 0.36 * L, 0.52 * L),
        k2 = step(d, 0.62 * L, 0.76 * L),
        k3 = step(d, 0.81 * L, 0.91 * L);
      const f = 1 - isT;
      const w3 = k3 * f,
        w2 = (k2 - k3) * f,
        w1 = (k1 - k2) * f;
      const t1 = step(d, 0.1 * L, 0.26 * L) * isT,
        t2 = step(d, 0.16 * L + (a.tL - 0.16 * L) * 0.38, 0.16 * L + (a.tL - 0.16 * L) * 0.62) * isT;
      E[i * nn + a.c[0]] = hw * w1;
      E[i * nn + a.c[1]] = hw * w2;
      E[i * nn + a.c[2]] = hw * w3;
      E[i * nn + a.t[0]] = hw * Math.max(0, t1 - t2);
      E[i * nn + a.t[1]] = hw * Math.min(t1, t2);
      E[i * nn + a.h] = hw * Math.max(0, 1 - w1 - w2 - w3 - t1);
    }
  }
  const arr = new Float32Array(nn * 16);
  IB.forEach((m, i) => arr.set(m, i * 16));
  ib.setArray(arr);
  return { D: E, nj: nn };
}
