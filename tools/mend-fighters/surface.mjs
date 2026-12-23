import * as THREE from "three";
import { MeshBVH } from "three-mesh-bvh";
import sharp from "sharp";
// Smooth shading across seams, but keep real creases (collars, soles).
export function normals(T, nv, idx) {
  const { id, X, n } = T,
    F = [],
    inc = Array.from({ length: n }, () => []);
  const own = new Float64Array(nv * 3);
  for (let i = 0; i < idx.length; i += 3) {
    const t = [id[idx[i]], id[idx[i + 1]], id[idx[i + 2]]];
    if (t[0] === t[1] || t[1] === t[2] || t[0] === t[2]) continue;
    const p = t.map((v) => [X[v * 3], X[v * 3 + 1], X[v * 3 + 2]]),
      s = (a, b) => a.map((q, k) => q - b[k]),
      u = s(p[1], p[0]),
      v = s(p[2], p[0]);
    let c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const A = Math.hypot(...c);
    if (A < 1e-12) continue;
    c = c.map((q) => q / A);
    const f = F.length;
    F.push(c);
    for (let k = 0; k < 3; k++) {
      const a = s(p[(k + 1) % 3], p[k]),
        b = s(p[(k + 2) % 3], p[k]);
      const g = Math.acos(
        Math.max(
          -1,
          Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b) || 1)),
        ),
      );
      inc[t[k]].push([f, g * Math.sqrt(A)]);
      for (let q = 0; q < 3; q++) own[idx[i + k] * 3 + q] += c[q] * A;
    }
  }
  const N = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) {
    let o = [own[i * 3], own[i * 3 + 1], own[i * 3 + 2]];
    const l = Math.hypot(...o) || 1;
    o = o.map((v) => v / l);
    const s = [0, 0, 0];
    for (const [f, w] of inc[id[i]]) {
      const c = F[f];
      if (c[0] * o[0] + c[1] * o[1] + c[2] * o[2] > 0.15) for (let k = 0; k < 3; k++) s[k] += c[k] * w;
    }
    const m = Math.hypot(...s);
    if (m > 1e-9) for (let k = 0; k < 3; k++) N[i * 3 + k] = s[k] / m;
    else {
      N[i * 3 + 1] = 1;
    }
  }
  return N;
}
export function occlusion(T, nv, idx, N) {
  const { id, n, X } = T,
    ix = [];
  for (let i = 0; i < idx.length; i += 3) {
    const a = id[idx[i]],
      b = id[idx[i + 1]],
      c = id[idx[i + 2]];
    if (a !== b && b !== c && a !== c) ix.push(a, b, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(X), 3));
  g.setIndex(ix);
  const bvh = new MeshBVH(g);
  const vn = new Float64Array(n * 3);
  for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) vn[id[i] * 3 + k] += N[i * 3 + k];
  const R = 28,
    R0 = 0.22,
    dirs = [];
  for (let i = 0; i < R; i++) {
    const u = (i + 0.5) / R,
      r = Math.sqrt(u),
      f = i * 2.399963;
    dirs.push([r * Math.cos(f), r * Math.sin(f), Math.sqrt(1 - u)]);
  }
  let A = new Float32Array(n);
  const ray = new THREE.Ray(),
    z = new THREE.Vector3(),
    x = new THREE.Vector3(),
    y = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    z.set(vn[i * 3], vn[i * 3 + 1], vn[i * 3 + 2]).normalize();
    x.set(Math.abs(z.x) < 0.8 ? 1 : 0, Math.abs(z.x) < 0.8 ? 0 : 1, 0)
      .cross(z)
      .normalize();
    y.crossVectors(z, x);
    let o = 0;
    for (const d of dirs) {
      ray.direction.set(0, 0, 0).addScaledVector(x, d[0]).addScaledVector(y, d[1]).addScaledVector(z, d[2]);
      ray.origin.set(X[i * 3], X[i * 3 + 1], X[i * 3 + 2]).addScaledVector(z, 0.003);
      const h = bvh.raycastFirst(ray, THREE.DoubleSide, 0, R0);
      if (h) o += 1 - (h.distance / R0) ** 2 * 0.8;
    }
    A[i] = 1 - o / R;
  }
  for (let r = 0; r < 2; r++) {
    const B = Float32Array.from(A);
    for (let i = 0; i < n; i++) {
      let s = A[i] * 2,
        c = 2;
      for (const j of T.nb[i].keys()) {
        s += A[j];
        c++;
      }
      B[i] = s / c;
    }
    A = B;
  }
  const C = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) {
    const a = Math.min(1, 0.5 + 0.62 * A[id[i]]);
    C[i * 3] = a;
    C[i * 3 + 1] = a * 0.985 + 0.0 * a;
    C[i * 3 + 2] = a * 0.975;
  }
  return C;
}
// Move every texture patch apart, copy pixels 1:1, and bleed its own colour outwards.
export async function repack(UV, nv, idx, texs, S0) {
  const CELL = 4;
  const par = Int32Array.from({ length: nv }, (_, i) => i),
    f = (x) => {
      while (par[x] !== x) x = par[x] = par[par[x]];
      return x;
    };
  const key = new Map();
  for (let i = 0; i < nv; i++) {
    const k = Math.round(UV[i * 2] * 16384) + "_" + Math.round(UV[i * 2 + 1] * 16384);
    if (key.has(k)) par[f(i)] = f(key.get(k));
    else key.set(k, i);
  }
  for (let i = 0; i < idx.length; i += 3) {
    par[f(idx[i + 1])] = f(idx[i]);
    par[f(idx[i + 2])] = f(idx[i]);
  }
  const ch = new Map();
  for (let i = 0; i < idx.length; i += 3) {
    const c = f(idx[i]);
    let q = ch.get(c);
    if (!q) ch.set(c, (q = { t: [] }));
    q.t.push(idx[i], idx[i + 1], idx[i + 2]);
  }
  const L = [...ch.values()];
  const inside = (p, x, y, e) => {
    let s = 0;
    for (let k = 0; k < 3; k++) {
      const a = p[k],
        b = p[(k + 1) % 3],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9;
      const d = ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / l;
      p.w > 0 ? 0 : 0;
      if (d * p.sg < -e) return false;
    }
    return true;
  };
  const tri = (t, i, sc) => {
    const p = [0, 1, 2].map((k) => [UV[t[i + k] * 2] * sc, UV[t[i + k] * 2 + 1] * sc]);
    p.sg =
      (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]) >= 0 ? 1 : -1;
    return p;
  };
  for (const c of L) {
    let a = 1e9,
      b = 1e9,
      x = -1e9,
      y = -1e9;
    for (const v of c.t) {
      a = Math.min(a, UV[v * 2] * S0);
      x = Math.max(x, UV[v * 2] * S0);
      b = Math.min(b, UV[v * 2 + 1] * S0);
      y = Math.max(y, UV[v * 2 + 1] * S0);
    }
    c.ox = Math.floor(a / CELL) - 1;
    c.oy = Math.floor(b / CELL) - 1;
    c.w = Math.floor(x / CELL) - c.ox + 2;
    c.h = Math.floor(y / CELL) - c.oy + 2;
    const m = new Uint8Array(c.w * c.h);
    for (let i = 0; i < c.t.length; i += 3) {
      const p = tri(c.t, i, S0),
        x0 = Math.floor(Math.min(p[0][0], p[1][0], p[2][0]) / CELL) - c.ox,
        x1 = Math.floor(Math.max(p[0][0], p[1][0], p[2][0]) / CELL) - c.ox,
        y0 = Math.floor(Math.min(p[0][1], p[1][1], p[2][1]) / CELL) - c.oy,
        y1 = Math.floor(Math.max(p[0][1], p[1][1], p[2][1]) / CELL) - c.oy;
      for (let yy = y0; yy <= y1; yy++)
        for (let xx = x0; xx <= x1; xx++)
          if (!m[yy * c.w + xx] && inside(p, (xx + c.ox + 0.5) * CELL, (yy + c.oy + 0.5) * CELL, CELL * 0.75))
            m[yy * c.w + xx] = 1;
    }
    const d = new Uint8Array(c.w * c.h);
    for (let yy = 0; yy < c.h; yy++)
      for (let xx = 0; xx < c.w; xx++)
        if (m[yy * c.w + xx])
          for (let p = -1; p < 2; p++)
            for (let q = -1; q < 2; q++) {
              const u = xx + p,
                v = yy + q;
              if (u >= 0 && v >= 0 && u < c.w && v < c.h) d[v * c.w + u] = 1;
            }
    c.m = d;
    c.n = d.reduce((a, b) => a + b, 0);
  }
  // Pack like colours together: far away, neighbouring patches blend, and black beside black cannot show.
  {
    const { data, info } = await sharp(texs[0].image)
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true }),
      W = info.width;
    for (const c of L) {
      let s = [0, 0, 0],
        k = 0;
      for (let i = 0; i < c.t.length; i += 3) {
        const x = Math.min(
            W - 1,
            Math.max(0, Math.floor(((UV[c.t[i] * 2] + UV[c.t[i + 1] * 2] + UV[c.t[i + 2] * 2]) / 3) * W)),
          ),
          y = Math.min(
            W - 1,
            Math.max(
              0,
              Math.floor(((UV[c.t[i] * 2 + 1] + UV[c.t[i + 1] * 2 + 1] + UV[c.t[i + 2] * 2 + 1]) / 3) * W),
            ),
          );
        for (let e = 0; e < 3; e++) s[e] += data[(y * W + x) * 3 + e];
        k++;
      }
      const [r, g, b] = s.map((v) => v / k),
        l = (r + g + b) / 3;
      c.k = l < 62 ? 0 : l > 188 ? 3 : r > b * 1.28 ? 1 : 2;
    }
  }
  L.sort((a, b) => a.k - b.k || b.h * b.w - a.h * a.w);
  const used = L.reduce((a, c) => a + c.n, 0) * CELL * CELL;
  const fit = (S) => {
    const G = S / CELL,
      WD = Math.ceil(G / 32) + 1,
      g = new Uint32Array(G * WD);
    const hint = new Map();
    let floor = 0,
      top = 0,
      kind = -1;
    for (const c of L) {
      if (c.k !== kind) {
        kind = c.k;
        floor = Math.max(0, top - 6);
        hint.clear();
      }
      const rows = [];
      const cw = Math.ceil((c.w + 31) / 32) + 1;
      const sh = (s) =>
        (rows[s] ??= (() => {
          const r = new Uint32Array(c.h * cw);
          for (let y = 0; y < c.h; y++)
            for (let x = 0; x < c.w; x++)
              if (c.m[y * c.w + x]) {
                const b = x + s;
                r[y * cw + (b >> 5)] |= 1 << (b & 31);
              }
          return r;
        })());
      const hk = Math.ceil(Math.log2(c.w + 1) * 2) + "_" + Math.ceil(Math.log2(c.h + 1) * 2);
      let ok = false;
      for (let y = hint.get(hk) || floor; y + c.h <= G && !ok; y++)
        for (let x = 0; x + c.w <= G; x++) {
          const r = sh(x & 31),
            b = x >> 5;
          let hit = false;
          for (let yy = 0; yy < c.h && !hit; yy++) {
            const q = (y + yy) * WD + b;
            for (let k = 0; k < cw && b + k < WD; k++)
              if (g[q + k] & r[yy * cw + k]) {
                hit = true;
                break;
              }
          }
          if (!hit) {
            for (let yy = 0; yy < c.h; yy++) {
              const q = (y + yy) * WD + b;
              for (let k = 0; k < cw && b + k < WD; k++) g[q + k] |= r[yy * cw + k];
            }
            c.x = x;
            c.y = y;
            top = Math.max(top, y + c.h);
            hint.set(hk, y);
            ok = true;
            break;
          }
        }
      if (!ok) return false;
    }
    return true;
  };
  let S = Math.max(512, Math.ceil(Math.sqrt(used * 1.1) / 128) * 128);
  while (!fit(S)) S += 128;
  const out = new Float32Array(nv * 2),
    done = new Uint8Array(nv);
  for (const c of L)
    for (const v of c.t) {
      out[v * 2] = (UV[v * 2] * S0 + (c.x - c.ox) * CELL) / S;
      out[v * 2 + 1] = (UV[v * 2 + 1] * S0 + (c.y - c.oy) * CELL) / S;
    }
  const res = [];
  for (const tx of texs) {
    const { data, info } = await sharp(tx.image).removeAlpha().raw().toBuffer({ resolveWithObject: true }),
      W = info.width,
      r = W / S0,
      O = Math.round(S * r),
      k = O / S,
      buf = Buffer.alloc(O * O * 3),
      cov = new Uint8Array(O * O),
      own = new Int32Array(O * O).fill(-1);
    const put = (X, Y, sx, sy, ci) => {
      if (X < 0 || Y < 0 || X >= O || Y >= O) return;
      const q = Y * O + X;
      if (cov[q]) return;
      cov[q] = 1;
      own[q] = ci;
      sx = Math.max(0, Math.min(W - 1, sx));
      sy = Math.max(0, Math.min(W - 1, sy));
      const x0 = Math.floor(sx),
        y0 = Math.floor(sy),
        x1 = Math.min(W - 1, x0 + 1),
        y1 = Math.min(W - 1, y0 + 1),
        a = sx - x0,
        b = sy - y0;
      for (let e = 0; e < 3; e++)
        buf[q * 3 + e] = Math.round(
          (data[(y0 * W + x0) * 3 + e] * (1 - a) + data[(y0 * W + x1) * 3 + e] * a) * (1 - b) +
            (data[(y1 * W + x0) * 3 + e] * (1 - a) + data[(y1 * W + x1) * 3 + e] * a) * b,
        );
    };
    L.forEach((c, ci) => {
      const dx = (c.x - c.ox) * CELL,
        dy = (c.y - c.oy) * CELL;
      for (let i = 0; i < c.t.length; i += 3) {
        const p = tri(c.t, i, S0).map(([x, y]) => [(x + dx) * k, (y + dy) * k]);
        const q0 = tri(c.t, i, S0);
        p.sg = q0.sg;
        const x0 = Math.floor(Math.min(p[0][0], p[1][0], p[2][0])),
          x1 = Math.floor(Math.max(p[0][0], p[1][0], p[2][0])),
          y0 = Math.floor(Math.min(p[0][1], p[1][1], p[2][1])),
          y1 = Math.floor(Math.max(p[0][1], p[1][1], p[2][1]));
        let any = 0;
        for (let Y = y0; Y <= y1; Y++)
          for (let X = x0; X <= x1; X++)
            if (inside(p, X + 0.5, Y + 0.5, 0.02)) {
              any = 1;
              put(X, Y, ((X + 0.5) / k - dx) * r - 0.5, ((Y + 0.5) / k - dy) * r - 0.5, ci);
            }
        if (!any) {
          const cx = (p[0][0] + p[1][0] + p[2][0]) / 3,
            cy = (p[0][1] + p[1][1] + p[2][1]) / 3;
          put(Math.floor(cx), Math.floor(cy), (cx / k - dx) * r - 0.5, (cy / k - dy) * r - 0.5, ci);
        }
      }
    });
    let fr = [];
    for (let q = 0; q < O * O; q++) if (cov[q]) fr.push(q);
    for (let it = 0; it < 8 && fr.length; it++) {
      const nx = [],
        sum = new Map();
      for (const q of fr) {
        const X = q % O,
          Y = (q - X) / O;
        for (const [a, b] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const u = X + a,
            v = Y + b;
          if (u < 0 || v < 0 || u >= O || v >= O) continue;
          const t = v * O + u;
          if (cov[t]) continue;
          let s = sum.get(t);
          if (!s) sum.set(t, (s = [0, 0, 0, 0]));
          for (let e = 0; e < 3; e++) s[e] += buf[q * 3 + e];
          s[3]++;
        }
      }
      for (const [t, s] of sum) {
        for (let e = 0; e < 3; e++) buf[t * 3 + e] = Math.round(s[e] / s[3]);
        cov[t] = 1;
        nx.push(t);
      }
      fr = nx;
    }
    {
      const Q = new Int32Array(O * O);
      let h = 0,
        t = 0;
      for (let q = 0; q < O * O; q++) if (cov[q]) Q[t++] = q;
      while (h < t) {
        const q = Q[h++],
          X = q % O;
        for (const u of [X + 1 < O ? q + 1 : -1, X ? q - 1 : -1, q + O < O * O ? q + O : -1, q - O])
          if (u >= 0 && !cov[u]) {
            cov[u] = 1;
            buf[u * 3] = buf[q * 3];
            buf[u * 3 + 1] = buf[q * 3 + 1];
            buf[u * 3 + 2] = buf[q * 3 + 2];
            Q[t++] = u;
          }
      }
    }
    res.push(
      await sharp(buf, { raw: { width: O, height: O, channels: 3 } })
        .webp({ quality: tx.q, smartSubsample: true, effort: 5 })
        .toBuffer(),
    );
  }
  return { UV: out, images: res, S, charts: L.length, used: Math.sqrt(used) | 0 };
}
