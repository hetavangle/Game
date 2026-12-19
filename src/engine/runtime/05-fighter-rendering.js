/* Recovered game source. Shared bindings follow files.json order. */
function hm(e, t, n) {
  let r = document.createElement(`canvas`);
  r.width = 512, r.height = 128;
  let i = r.getContext(`2d`);
  i.fillStyle = n, i.fillRect(0, 0, 512, 128), i.strokeStyle = `#d4a017`, i.lineWidth = 8, i.strokeRect(6, 6, 500, 116), i.fillStyle = t, i.font = `bold 52px "Bebas Neue", Impact, sans-serif`, i.textAlign = `center`, i.textBaseline = `middle`, i.fillText(e, 256, 68);
  let a = new fe(r);
  return a.colorSpace = Le, a;
}
var gm = class {
    constructor(e) {
      k(this, `group`, new x()), k(this, `gem`, void 0), k(this, `glow`, void 0), k(this, `t`, 0);
      let t = new ue(.17, 0);
      t.scale(1, 1.25, 1), this.gem = new C(t, new E({
        color: 15268095,
        emissive: 10475775,
        emissiveIntensity: .9,
        metalness: .3,
        roughness: .05,
        flatShading: !0
      })), this.glow = M(12577279, 1.4, .8), this.group.add(this.gem, this.glow), e.add(this.group);
    }
    update(e) {
      this.t += e, this.gem.rotation.y += e * 1.8, this.glow.material.opacity = .6 + Math.sin(this.t * 4) * .2;
    }
    dispose() {
      this.group.removeFromParent(), this.gem.geometry.dispose(), this.gem.material.dispose(), this.glow.material.dispose();
    }
  },
  _m = class {
    constructor(e, t, n = `#c1121f`) {
      k(this, `group`, new x()), k(this, `owned`, []);
      let r = new E({
          color: 15327956,
          roughness: .45,
          metalness: .05
        }),
        i = new E({
          color: 13934615,
          roughness: .3,
          metalness: .9
        }),
        a = new D(.3, .36, 1.05, 32),
        o = new D(.4, .4, .08, 32),
        s = new pe(.4, .02, 8, 48),
        c = new C(a, r);
      c.position.y = .53;
      let l = new C(o, r);
      l.position.y = 1.09;
      let u = new C(o, r);
      u.position.y = .04;
      let d = new C(s, i);
      d.rotation.x = Math.PI / 2, d.position.y = 1.13;
      let f = hm(t, n, `#1a120a`),
        p = new h({
          map: f
        }),
        m = new C(new S(.62, .155), p);
      m.position.set(0, .7, .335);
      for (let e of [c, l, u, d]) e.castShadow = !0;
      this.group.add(c, l, u, d, m), this.owned.push(r, i, a, o, s, f, p, m.geometry), e.add(this.group);
    }
    topY() {
      return 1.4;
    }
    dispose() {
      this.group.removeFromParent();
      for (let e of this.owned) e.dispose();
    }
  },
  vm = class {
    constructor(e) {
      k(this, `group`, new x()), k(this, `owned`, []);
      let t = new E({
          color: 14263403,
          roughness: .8
        }),
        n = new E({
          color: 12158032,
          roughness: .85
        }),
        r = (e, n, r, i, a, o = t) => {
          let s = new T(e, n, r),
            c = new C(s, o);
          c.position.set(i, a, 0), this.group.add(c), this.owned.push(s);
        };
      r(1.5, 6.2, 1.6, -2.35, 3.1), r(1.5, 6.2, 1.6, 2.35, 3.1), r(6.2, 1.3, 1.6, 0, 6.85), r(5, 1.1, 1.4, 0, 8.05, n), r(3.8, .7, 1.2, 0, 8.95), r(6.6, .3, 1.8, 0, 7.6, n);
      let i = new pe(1.6, .42, 10, 24, Math.PI),
        a = new C(i, t);
      a.position.set(0, 4.6, 0), this.group.add(a);
      let o = new D(.7, .35, .5, 20),
        s = new C(o, n);
      s.position.set(0, 9.55, 0), this.group.add(s);
      let c = hm(`INDIA`, `#5a3a1a`, `#d9a46b`),
        l = new h({
          map: c
        }),
        u = new C(new S(2.4, .6), l);
      u.position.set(0, 8.05, .71), this.group.add(u), this.owned.push(t, n, i, o, c, l, u.geometry), e.add(this.group);
    }
    dispose() {
      this.group.removeFromParent();
      for (let e of this.owned) e.dispose();
    }
  },
  ym = class {
    constructor(e) {
      k(this, `group`, new x()), k(this, `doors`, []), k(this, `owned`, []), k(this, `open`, 0), k(this, `target`, 0);
      let t = new E({
          color: 2830134,
          roughness: .55,
          metalness: .85
        }),
        n = new E({
          color: 13145642,
          roughness: .35,
          metalness: .9,
          emissive: 3810304,
          emissiveIntensity: .4
        }),
        r = new T(2.4, 4.6, .3),
        i = new T(5.6, .5, .6),
        a = new T(.5, 5.2, .6),
        o = new w(.06, 8, 6),
        s = new pe(.45, .07, 10, 32),
        c = new T(.9, .06, .06),
        l = new C(i, t);
      l.position.y = 5;
      let u = new C(a, t);
      u.position.set(-2.6, 2.6, 0);
      let d = u.clone();
      d.position.x = 2.6, this.group.add(l, u, d);
      for (let e of [-1, 1]) {
        let i = new x();
        i.position.set(e * 2.4, 0, 0);
        let a = new C(r, t);
        a.position.set(-e * 1.2, 2.3, 0), a.castShadow = !0, i.add(a);
        for (let t = 0; t < 6; t++) for (let r of [.25, 2.15]) {
          let a = new C(o, n);
          a.position.set(-e * r, .35 + t * .8, .16), i.add(a);
        }
        let l = new C(s, n);
        l.position.set(-e * 2.05, 2.3, .2);
        let u = new C(c, n);
        l.add(u, u.clone().rotateZ(Math.PI / 2)), i.add(l), this.doors.push(i), this.group.add(i);
      }
      let f = M(16765773, 4.5, 0);
      f.position.set(0, 2.3, -.4), f.name = `vault-glow`, this.group.add(f), this.group.position.set(0, 0, -5.2), this.owned.push(t, n, r, i, a, o, s, c, f.material), e.add(this.group);
    }
    setOpen(e, t = !1) {
      this.target = e, t && (this.open = e);
    }
    update(e) {
      this.open += (this.target - this.open) * (1 - Math.exp(-2.2 * e)), this.doors.forEach((e, t) => e.rotation.y = (t === 0 ? 1 : -1) * this.open * 1.45);
      let t = this.group.getObjectByName(`vault-glow`);
      t && (t.material.opacity = this.open * .9);
    }
    dispose() {
      this.group.removeFromParent();
      for (let e of this.owned) e.dispose();
    }
  },
  bm = 1e3,
  xm = 520,
  Sm = -15,
  Cm = 72,
  wm = (e, t) => [(e - Sm) / 160 * bm, (Cm - t) / 72 * xm],
  Tm = {
    name: `INDIA`,
    lon: 77.2,
    lat: 28.6
  },
  Em = {
    name: `LONDON`,
    lon: -.1,
    lat: 51.5
  },
  Dm = [[[-9.5, 36.9], [-9.3, 43], [-1.8, 43.4], [-1.2, 46], [-4.5, 48.4], [-1.6, 49.6], [1.6, 50.9], [4.2, 51.4], [8.6, 53.9], [8.1, 56.9], [10.6, 57.7], [10.5, 59.2], [5.2, 59.4], [5, 62], [12, 65.5], [17, 69], [24, 71], [31, 70.2], [41, 67], [44, 68.5], [54, 68.5], [60, 69.8], [70, 72.5], [80, 72], [95, 76], [105, 77.5], [115, 74], [130, 71.5], [145, 72], [145, 60], [140, 55], [137, 54.5], [141, 52], [140, 48], [135, 43.5], [130, 42.5], [129.5, 39], [129.3, 35.2], [126.5, 34.4], [126.2, 37.6], [125, 40], [121, 40.8], [122, 39], [119, 37.2], [120.5, 36], [122, 31], [121.5, 28], [119.5, 25.5], [117, 23.5], [113, 22.2], [110, 21], [108, 21.5], [106.5, 18], [109, 13], [106.5, 10], [104.8, 8.6], [103, 10.5], [100.5, 13.5], [99.2, 10], [100.5, 6], [103.5, 1.3], [101, 2.8], [98.5, 7.5], [98.2, 10], [97.5, 16.5], [94.3, 16], [92.3, 20.7], [90, 22], [86.8, 21.3], [85, 19.5], [82.3, 17], [80.3, 15.5], [79.8, 10.3], [77.5, 8], [76.3, 9.5], [74.6, 14], [72.8, 19], [72.6, 21.5], [70, 22.5], [68.5, 23.5], [66.5, 25.4], [61.6, 25.2], [57.3, 25.8], [56.4, 24.9], [58.6, 23.6], [59.8, 22.5], [58.5, 20.5], [55, 17], [52, 16], [45, 13], [43.5, 12.7], [42.7, 15.7], [40.3, 20], [37, 25], [35, 28], [34.5, 29.5], [34.3, 31.3], [35.8, 34.5], [36, 36.6], [32.5, 36.1], [30, 36.2], [27.5, 36.9], [26.5, 39.5], [26.2, 40.6], [24, 40.7], [22.9, 40.6], [23.5, 38], [22, 36.5], [21.1, 38.3], [19.5, 40.6], [19.4, 41.9], [18.5, 42.5], [15.5, 44.5], [13.7, 45.6], [12.3, 45.3], [12.5, 44], [13.6, 43.5], [14.5, 42], [16, 41.4], [18.5, 40.1], [16.6, 38.9], [15.7, 38], [15.6, 40], [13.4, 41.2], [11.2, 42.4], [10.2, 43.9], [8.7, 44.4], [7.5, 43.8], [5, 43.4], [3.1, 43.1], [3.2, 41.9], [.6, 40.6], [0, 39], [-.5, 38.3], [-2.1, 36.7], [-5.6, 36], [-6.4, 36.8], [-7.4, 37.2], [-8.9, 37]], [[-17.1, 21], [-17.5, 14.7], [-16.7, 12], [-13, 8], [-8, 4.5], [-2, 4.8], [5, 6], [8.5, 4.5], [9.6, 2], [9.5, 0], [42, 0], [44, 1.5], [48, 5], [51.2, 11.8], [45, 10.5], [43.3, 11.6], [42.5, 13.3], [39.6, 15.5], [37.3, 19.5], [36.5, 22], [35, 24.5], [33.8, 27.5], [32.6, 29.9], [32.3, 31.3], [29.5, 31], [25, 31.6], [20, 30.5], [19, 30.3], [15.5, 31.6], [11, 33.2], [10.2, 36.8], [9.6, 37.3], [3, 36.8], [-1, 35.2], [-5.9, 35.8], [-6.8, 34], [-9.7, 30.5], [-13, 27.5]], [[-5.7, 50.1], [1.4, 51.2], [1.7, 52.7], [.2, 53.5], [-1.5, 55], [-2, 56], [-3, 58.6], [-5, 58.6], [-6.2, 56.6], [-5.5, 55.2], [-3, 54], [-4.6, 53.2], [-4.2, 52], [-5.2, 51.7], [-3.2, 51.4]], [[-6, 52.2], [-6.2, 53.9], [-5.6, 54.6], [-7.5, 55.3], [-10, 54.2], [-10.3, 52], [-8.2, 51.6]], [[130.2, 31.3], [131.5, 33.4], [133, 34.2], [135.2, 33.8], [136.9, 34.6], [139.8, 35.1], [140.9, 36.9], [141, 38.3], [142, 39.9], [141.4, 41.4], [140, 40.5], [139.8, 38.5], [137, 37], [136, 35.7], [133, 35.6], [131, 34.3]], [[79.8, 7], [80.1, 9.8], [81.8, 7.5], [81.3, 6.2], [80.1, 6]], [[109, 1.5], [111, 2.8], [113, 3.2], [116, 6.9], [118.3, 5.8], [119, 5], [117.8, 1], [117, 0], [109, 0]], [[95.3, 5.6], [97.5, 5.2], [100.5, 2], [103.5, 0], [98, 0], [95.3, 3]], [[120, 18.5], [122.3, 18.4], [122, 16], [124, 13.8], [125.5, 12], [126.5, 7.5], [125.5, 6], [122, 7], [123, 10], [121, 13.5], [120.5, 15]]],
  Om = `http://www.w3.org/2000/svg`;
function km(e, t = {}) {
  let n = document.createElementNS(Om, e);
  for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
  return n;
}
function Am(e, t) {
  let [n, r] = wm(e.lon, e.lat),
    [i, a] = wm(t.lon, t.lat),
    o = (n + i) / 2,
    s = Math.min(r, a) - Math.max(60, Math.abs(i - n) * .22);
  return {
    d: `M${n},${r} Q${o},${s} ${i},${a}`,
    at: e => [(1 - e) * (1 - e) * n + 2 * (1 - e) * e * o + e * e * i, (1 - e) * (1 - e) * r + 2 * (1 - e) * e * s + e * e * a]
  };
}
var jm = class {
  constructor() {
    k(this, `root`, document.createElement(`div`)), k(this, `svgEl`, km(`svg`, {
      viewBox: `0 0 ${bm} ${xm}`,
      preserveAspectRatio: `xMidYMid meet`
    })), k(this, `routes`, km(`g`)), k(this, `marks`, km(`g`)), k(this, `keyLayer`, km(`g`)), k(this, `title`, document.createElement(`div`)), k(this, `cities`, new Map()), this.root.className = `st-map`, this.title.className = `st-map-title`;
    let e = km(`defs`);
    e.innerHTML = `
      <radialGradient id="st-sea" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#173a63"/><stop offset="1" stop-color="#07152a"/></radialGradient>
      <linearGradient id="st-land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e5f3a"/><stop offset="1" stop-color="#26402a"/></linearGradient>
      <filter id="st-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`, this.svgEl.append(e, km(`rect`, {
      x: 0,
      y: 0,
      width: bm,
      height: xm,
      fill: `url(#st-sea)`
    }));
    let t = km(`g`, {
      stroke: `rgba(160,200,255,0.12)`,
      "stroke-width": 1
    });
    for (let e = -10; e <= 140; e += 20) {
      let [n] = wm(e, 0);
      t.append(km(`line`, {
        x1: n,
        y1: 0,
        x2: n,
        y2: xm
      }));
    }
    for (let e = 10; e <= 70; e += 15) {
      let [, n] = wm(0, e);
      t.append(km(`line`, {
        x1: 0,
        y1: n,
        x2: bm,
        y2: n
      }));
    }
    let n = km(`g`, {
      fill: `url(#st-land)`,
      stroke: `#9fc48a`,
      "stroke-width": 1.4,
      "stroke-linejoin": `round`
    });
    for (let e of Dm) n.append(km(`polygon`, {
      points: e.map(([e, t]) => wm(e, t).join(`,`)).join(` `)
    }));
    this.svgEl.append(t, n, this.routes, this.marks, this.keyLayer), this.addCity(Tm, `india`, `🇮🇳`, `#ff9933`);
    for (let e of xa) {
      let t = Ea[e];
      e !== `queen_elizabeth` && this.addCity(t.city, e, t.icon, t.accent);
    }
    this.addVault(), this.root.append(this.svgEl, this.title);
  }
  addCity(e, t, n, r) {
    let [i, a] = wm(e.lon, e.lat),
      o = km(`g`, {
        class: `st-city`,
        transform: `translate(${i} ${a})`
      });
    o.append(km(`circle`, {
      r: 16,
      fill: r,
      opacity: .25,
      class: `st-city-pulse`
    }), km(`circle`, {
      r: 7,
      fill: r,
      stroke: `#fff`,
      "stroke-width": 2
    }));
    let s = km(`text`, {
      y: 28,
      "text-anchor": `middle`,
      class: `st-city-name`
    });
    s.textContent = e.name;
    let c = km(`text`, {
      y: -14,
      "text-anchor": `middle`,
      class: `st-city-ico`
    });
    c.textContent = n, o.append(s, c), this.marks.append(o), this.cities.set(t, o);
  }
  addVault() {
    let [e, t] = wm(Em.lon, Em.lat),
      n = km(`g`, {
        class: `st-city st-vault-pin`,
        transform: `translate(${e} ${t})`
      });
    n.append(km(`rect`, {
      x: -22,
      y: -22,
      width: 44,
      height: 44,
      rx: 8,
      fill: `#3a2a08`,
      stroke: `#ffd34d`,
      "stroke-width": 3,
      filter: `url(#st-glow)`
    }), km(`circle`, {
      r: 11,
      fill: `none`,
      stroke: `#ffd34d`,
      "stroke-width": 3
    }));
    for (let [e, t] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) n.append(km(`circle`, {
      cx: e,
      cy: t,
      r: 3.2,
      fill: `#120a00`,
      stroke: `#ffd34d`,
      "stroke-width": 1.2,
      class: `st-keyhole`
    }));
    let r = km(`text`, {
      y: 40,
      "text-anchor": `middle`,
      class: `st-city-name`
    });
    r.textContent = `LONDON · ROYAL VAULT`, n.append(r), this.marks.append(n), this.cities.set(`vault`, n);
  }
  show(e) {
    this.title.textContent = e, this.routes.replaceChildren(), this.keyLayer.replaceChildren(), this.root.classList.add(`on`);
  }
  hide() {
    this.root.classList.remove(`on`);
  }
  markBeaten(e) {
    for (let t of xa) this.cities.get(t)?.classList.toggle(`beaten`, e(t));
  }
  focus(e) {
    for (let [t, n] of this.cities) n.classList.toggle(`focus`, t === e);
  }
  async keysOut(e) {
    let [t, n] = wm(Em.lon, Em.lat),
      r = xa.filter(e => Ea[e].key);
    await Promise.all(r.map(async (r, i) => {
      let a = Ea[r].city,
        o = Am(Em, a),
        s = km(`text`, {
          class: `st-map-key`,
          "text-anchor": `middle`,
          "dominant-baseline": `middle`
        });
      s.textContent = `🗝️`, s.setAttribute(`transform`, `translate(${t} ${n})`), this.keyLayer.append(s), await new Promise(e => window.setTimeout(e, i * 260)), await e(1800, e => {
        let [t, n] = o.at(e);
        s.setAttribute(`transform`, `translate(${t} ${n}) rotate(${e * 360})`);
      });
    }));
  }
  async flight(e, t, n, r, i = `✈️`) {
    let a = Am(e, t),
      o = km(`path`, {
        d: a.d,
        class: `st-route ${n}`,
        fill: `none`
      });
    this.routes.append(o);
    let s = o.getTotalLength?.() ?? 1e3;
    o.style.strokeDasharray = `${s}`, o.style.strokeDashoffset = `${s}`;
    let c = km(`text`, {
      class: `st-plane`,
      "text-anchor": `middle`,
      "dominant-baseline": `middle`
    });
    c.textContent = i, this.routes.append(c), await r(1700, e => {
      o.style.strokeDashoffset = `${s * (1 - e)}`;
      let [t, n] = a.at(e),
        [r, l] = a.at(Math.min(1, e + .01)),
        u = Math.atan2(l - n, r - t) * 180 / Math.PI + (i === `✈️` ? 45 : 0);
      c.setAttribute(`transform`, `translate(${t} ${n}) rotate(${i === `✈️` ? u : 0})`);
    });
  }
  cityOf(e) {
    return e === `india` ? Tm : e === `vault` || e === `queen_elizabeth` ? Em : Ea[e].city;
  }
};
function Mm(e, t, n = () => !1, r = e => e) {
  return new Promise(i => {
    let a = performance.now(),
      o = () => {
        let s = n() ? 1 : Math.min(1, (performance.now() - a) / e);
        t(r(s)), s >= 1 ? i() : requestAnimationFrame(o);
      };
    o();
  });
}
var Nm = e => 1 - (1 - e) ** 3,
  Pm = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2,
  H = (e, t, n) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.textContent = n), r;
  },
  Fm = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#ffcf3f"/><stop offset="1" stop-color="#b8740a"/></linearGradient></defs><circle cx="20" cy="22" r="13" fill="none" stroke="url(#kg)" stroke-width="7"/><path d="M29 31 L54 56 M44 46 l6 -6 M49 51 l5 -5" stroke="url(#kg)" stroke-width="7" stroke-linecap="round"/></svg>`,
  Im = null;
function Lm(e) {
  let t = Ea[e],
    n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><defs><radialGradient id="g" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="${t.accent}"/><stop offset="1" stop-color="#140a04"/></radialGradient></defs><rect width="320" height="320" fill="url(#g)"/><text x="160" y="190" font-size="150" text-anchor="middle">${t.icon}</text><text x="160" y="290" font-size="34" font-family="Impact, sans-serif" fill="#fff" text-anchor="middle" letter-spacing="2">${t.nameplate}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`;
}
function Rm(e, t = `gold`, n = 2600, r) {
  Im || (Im = H(`div`, `st-toasts`), Im.setAttribute(`aria-live`, `assertive`), document.body.append(Im));
  let i = H(`div`, `st-toast ${t}`);
  if (r) {
    let e = H(`img`, `st-toast-img`);
    e.alt = ``, e.src = r, i.append(e);
  } else t === `lock` ? i.append(H(`span`, `st-toast-ico`, `🔒`)) : t === `gold` && i.append(H(`span`, `st-toast-ico`, `🏆`));
  i.append(H(`span`, ``, e)), Ic(i), Im.append(i), window.setTimeout(() => i.classList.add(`out`), n), window.setTimeout(() => i.remove(), n + 400);
}
function zm(e) {
  e.classList.remove(`st-shake`), e.offsetWidth, e.classList.add(`st-shake`);
}
var Bm = class {
    constructor() {
      k(this, `root`, H(`div`, `st-root hidden`)), k(this, `map`, new jm()), k(this, `keys`, H(`div`, `st-keys`)), k(this, `keySlots`, []), k(this, `keyLabel`, H(`span`, `st-keys-label`, `KEYS 0/4`)), k(this, `skip`, H(`button`, `st-skip`, `SKIP ››`)), k(this, `sub`, H(`div`, `st-sub`)), k(this, `tint`, H(`div`, `st-tint`)), k(this, `cover`, H(`div`, `st-cover`)), k(this, `center`, H(`div`, `st-center`)), k(this, `hearts`, H(`div`, `st-hearts`)), this.skip.type = `button`, this.skip.setAttribute(`aria-label`, `Skip cutscene`), this.keys.append(this.keyLabel);
      for (let e = 0; e < Ca.length; e++) {
        let t = H(`span`, `st-key`);
        t.innerHTML = Fm, t.title = `Vault key #${e + 1}`, this.keySlots.push(t), this.keys.append(t);
      }
      this.root.append(this.tint, this.hearts, this.map.root, this.center, this.cover, this.sub, this.keys, this.skip), document.body.append(this.root);
    }
    show(e) {
      this.root.classList.toggle(`hidden`, !e), e || this.reset();
    }
    reset() {
      this.subtitle(null), this.setTint(`none`), this.setCover(null), this.center.replaceChildren(), this.hearts.replaceChildren(), this.map.hide(), this.cutscene(!1);
    }
    cutscene(e) {
      this.root.classList.toggle(`in-cutscene`, e);
    }
    setKeys(e, t = !1) {
      this.keySlots.forEach((t, n) => t.classList.toggle(`on`, n < e)), this.keyLabel.textContent = e >= Ca.length ? `4/4 KEYS COLLECTED!` : `KEYS ${e}/4`, this.keys.classList.toggle(`full`, e >= Ca.length), t && zm(this.keys);
    }
    slotRect(e) {
      return this.keySlots[Math.min(e, this.keySlots.length - 1)].getBoundingClientRect();
    }
    subtitle(e) {
      this.sub.textContent = e ?? ``, this.sub.classList.toggle(`on`, !!e);
    }
    auntie(e, t = 3600) {
      let n = H(`div`, `st-auntie`),
        r = H(`div`, `st-auntie-body`);
      r.append(H(`b`, ``, `Pinky Auntie`), H(`p`, ``, e), H(`small`, ``, `now ✓✓`)), n.append(H(`span`, `st-auntie-face`, `👵`), r), this.root.append(n), window.setTimeout(() => n.classList.add(`out`), t), window.setTimeout(() => n.remove(), t + 500);
    }
    bigTitle(e, t, n = ``, r = 3600) {
      let i = H(`div`, `st-bigtitle`),
        a = H(`h1`);
      a.append(H(`span`, `st-tri`, e)), n && a.append(H(`span`, `st-tail`, ` ${n}`)), i.append(a, H(`p`, ``, t)), this.center.append(i), window.setTimeout(() => i.remove(), r);
    }
    setTint(e) {
      if (this.tint.className = `st-tint ${e}`, this.hearts.replaceChildren(), e === `hearts`) for (let e = 0; e < 26; e++) {
        let t = H(`span`, `st-heart`, e % 3 ? `💗` : `💖`);
        t.style.left = `${Math.random() * 100}%`, t.style.animationDelay = `${Math.random() * 2.2}s`, t.style.fontSize = `${18 + Math.random() * 30}px`, this.hearts.append(t);
      }
    }
    setCover(e, t = 250) {
      this.cover.style.transitionDuration = `${t}ms`, e && (this.cover.style.background = e), this.cover.classList.toggle(`on`, !!e);
    }
    flash(e, t = 350) {
      let n = H(`div`, `st-flash`);
      n.style.background = e, n.style.animationDuration = `${t}ms`, this.root.append(n), window.setTimeout(() => n.remove(), t + 50);
    }
    async flyKey(e, t, n) {
      let r = H(`div`, `st-flykey`);
      r.innerHTML = Fm, this.root.append(r);
      let i = this.slotRect(t),
        a = i.left + i.width / 2,
        o = i.top + i.height / 2;
      await Mm(1100, t => {
        let n = e.x + (a - e.x) * t,
          i = e.y + (o - e.y) * t - Math.sin(t * Math.PI) * 140;
        r.style.transform = `translate(${n}px, ${i}px) translate(-50%, -50%) rotate(${t * 720}deg) scale(${2.4 - t * 1.6})`;
      }, n, Pm), r.remove();
    }
    reveal(e, t = 2400) {
      let n = Ea[e],
        r = H(`div`, `st-reveal st-reveal-${e}`);
      r.style.setProperty(`--accent`, n.accent), r.append(H(`span`, `st-reveal-ico`, n.icon), H(`b`, ``, n.nameplate)), n.key ? r.append(H(`small`, ``, `HOLDS KEY #${n.stage}`)) : r.append(H(`small`, ``, `HOLDS THE KOHINOOR 💎`)), this.center.append(r), window.setTimeout(() => r.classList.add(`out`), t), window.setTimeout(() => r.remove(), t + 500);
    }
    polaroid(e, t) {
      let n = H(`div`, `st-polaroid`),
        r = H(`img`);
      return r.src = e, r.alt = t, n.append(r, H(`span`, ``, t)), this.center.append(n), () => {
        n.classList.add(`out`), window.setTimeout(() => n.remove(), 400);
      };
    }
    async vault(e, t, n, r) {
      let i = H(`div`, `st-vault`),
        a = H(`div`, `st-vault-doors`);
      a.append(H(`div`, `st-door l`), H(`div`, `st-door r`));
      let o = H(`div`, `st-locks`),
        s = [];
      for (let e = 0; e < 4; e++) {
        let e = H(`div`, `st-lock`);
        e.append(H(`i`)), s.push(e), o.append(e);
      }
      i.append(a, o, H(`div`, `st-vault-title`, `THE ROYAL VAULT`)), this.center.append(i), await e(300), await Promise.all(s.map(async (e, n) => {
        let r = this.slotRect(n),
          i = e.getBoundingClientRect(),
          a = H(`div`, `st-flykey`);
        a.innerHTML = Fm, this.root.append(a), await Mm(800 + n * 120, e => {
          let t = r.left + r.width / 2 + (i.left + i.width / 2 - r.left - r.width / 2) * e,
            n = r.top + r.height / 2 + (i.top + i.height / 2 - r.top - r.height / 2) * e;
          a.style.transform = `translate(${t}px, ${n}px) translate(-50%, -50%) scale(${1 + e * .8})`;
        }, t, Pm), a.remove(), e.classList.add(`in`);
      }));
      for (let t of s) t.classList.add(`turn`), n(), await e(220);
      await e(250), r(), i.classList.add(`open`), this.flash(`radial-gradient(circle, #fff8d8 0%, #ffd34d 35%, #8e44ff 100%)`, 700), await e(900), i.classList.add(`out`), window.setTimeout(() => i.remove(), 500);
    }
    finale(e, t) {
      let n = H(`div`, `st-banner`);
      n.append(H(`div`, `st-banner-gem`, `💎`), H(`h2`, ``, `MISSION ACCOMPLISHED`), H(`p`, `st-banner-sub`, `KOHINOOR IS BACK IN INDIA! ALL BOSSES UNLOCKED!`));
      let r = H(`div`, `st-banner-row`);
      for (let e of xa) {
        let t = Ea[e],
          n = H(`span`, `st-chip`, `${t.icon} ${t.nameplate}`);
        n.style.setProperty(`--accent`, t.accent), r.append(n);
      }
      let i = H(`button`, `st-btn primary`, `GO TO CHARACTER SELECT`),
        a = H(`button`, `st-btn`, `↺ REPLAY JOURNEY`);
      i.type = a.type = `button`, i.addEventListener(`click`, () => {
        n.remove(), e();
      }), a.addEventListener(`click`, () => {
        n.remove(), t();
      });
      let o = H(`div`, `st-banner-actions`);
      o.append(i, a), n.append(r, o), this.center.append(n), i.focus();
    }
    defeat(e) {
      let t = Ea[e],
        n = e === Sa[1];
      return new Promise(e => {
        let r = H(`div`, `st-modal`),
          i = H(`div`, `st-modal-card`);
        i.style.setProperty(`--accent`, t.accent), i.append(H(`div`, `st-modal-ico`, t.icon), H(`h2`, ``, `DEFEATED`), H(`p`, ``, n ? `${t.nameplate} still holds the Kohinoor. The Vault Guardian and the Rani must fall back to back: it's Round 1 again.` : `${t.nameplate} still holds ${t.key ? `KEY #${t.stage}` : `the Kohinoor`}. Your keys are safe.`));
        let a = H(`button`, `st-btn primary`, n ? `↻ BACK TO ROUND 1` : `↻ RETRY STAGE ${t.stage}`),
          o = H(`button`, `st-btn`, `⌂ CHARACTER SELECT / HUB`);
        a.type = o.type = `button`;
        let s = t => {
          r.remove(), e(t);
        };
        a.addEventListener(`click`, () => s(`retry`)), o.addEventListener(`click`, () => s(`hub`));
        let c = H(`div`, `st-banner-actions`);
        c.append(a, o), i.append(c), r.append(i), this.center.append(r), a.focus();
      });
    }
  },
  Vm = (e, t, n) => new O(e, t, n),
  Hm = {
    kim_jong_un: `Beta, Rome mein sirf MitraMan jaayenge. Melodi ji ne specially unhi ko bulaya hai 😉 #Melodi`,
    melodi: `Woh Italy wali selfie dekhi maine. Dhyaan Kohinoor pe rakho, beta!`,
    putin: `Moscow mein sweater pehna tha na? Thand lag jayegi!`,
    hitler: `Sharma ji ka beta toh do Kohinoor le aaya. Tum kab lauto ge?`
  },
  Um = class {
    constructor(e, t) {
      k(this, `host`, void 0), k(this, `progress`, void 0), k(this, `state`, `IDLE`), k(this, `ui`, new Bm()), k(this, `onState`, null), k(this, `run`, 0), k(this, `skipping`, !1), k(this, `actors`, []), k(this, `pedestal`, null), k(this, `diamond`, null), k(this, `gate`, null), k(this, `lineup`, null), k(this, `indiaGate`, null), k(this, `fightDone`, null), k(this, `tmp`, new O()), k(this, `isSkipping`, () => this.skipping), k(this, `tw`, (e, t, n = Pm) => Mm(e, t, this.isSkipping, n)), this.host = e, this.progress = t, this.ui.skip.addEventListener(`click`, () => this.skip());
    }
    get active() {
      return this.state !== `IDLE`;
    }
    get inCutscene() {
      return this.active && this.state !== `FIGHTING` && this.state !== `KO_SLOWMO`;
    }
    setState(e) {
      this.state = e, this.onState?.(e);
    }
    alive(e) {
      return e === this.run;
    }
    beat(e) {
      return this.skipping ? Promise.resolve() : new Promise(t => window.setTimeout(t, e));
    }
    skip() {
      if (this.inCutscene) {
        this.skipping = !0;
        for (let e of this.actors) e.finishWalk();
      }
    }
    async start(e = {}) {
      if (this.active) return;
      e.replay && this.progress.replayJourney();
      let t = this.progress.journeyEntry();
      if (!t || this.active) return;
      let n = ++this.run;
      if (this.skipping = !1, this.host.enterStory(), this.ui.show(!0), this.ui.setKeys(this.progress.keyCount()), this.setState(`NEXT_FIGHT`), !(await this.host.prepare([`modi`, this.host.player(), t]))) this.quit();else if (this.alive(n)) {
        if (t === xa[0]) {
          if (await this.intro(n), !this.alive(n)) return;
          this.progress.markIntroSeen();
        }
        await this.journey(n, t);
      }
    }
    quit() {
      this.active && (this.run++, this.fightDone = null, this.skipping = !1, this.clearScene(), this.ui.show(!1), this.host.cam.release(), this.host.endFight(), this.setState(`IDLE`), this.host.toHub());
    }
    update(e) {
      for (let t of this.actors) t.update(e);
      this.diamond?.update(e), this.gate?.update(e);
    }
    actorRigs() {
      return this.actors.map(e => ({
        rig: e.rig,
        id: e.id
      }));
    }
    async journey(e, t) {
      let n = t;
      for (;;) {
        let t = await this.fight(e, n);
        if (!this.alive(e)) return;
        if (this.host.audio.silenceMusic(!0), !t) {
          this.setState(`DEFEAT`), this.host.audio.matchJingle(!1);
          let t = await this.ui.defeat(n);
          if (!this.alive(e)) return;
          if (t === `hub`) {
            this.quit();
            return;
          }
          this.ui.setCover(`#000`, 200), await this.beat(250), n === Sa[1] && (n = Sa[0], Rm(`Back to Round 1: the Vault Guardian, then the Rani, back to back!`, `info`, 3600));
          continue;
        }
        if (this.setState(`KEY_REWARD`), this.skipping = !1, this.ui.cutscene(!0), await this.reward(e, n), !this.alive(e)) return;
        if (n === `queen_elizabeth`) {
          await this.finale(e);
          return;
        }
        let r = xa[Ea[n].stage];
        if (this.setState(`STAGE_TRANSITION`), await this.transition(e, n, r), !this.alive(e)) return;
        n = r;
      }
    }
    async fight(e, t) {
      this.setState(`NEXT_FIGHT`);
      let n = Ea[t];
      (t === Sa[0] || t === Sa[1]) && (this.lineup ?? (this.lineup = this.host.prepare([...xa]).then(e => e || (this.lineup = null, !1), () => (this.lineup = null, !1)))), t === `melodi` ? this.host.setPlayer(Oa) : this.host.player() === t && (this.host.setPlayer(wa), Rm(`${n.nameplate} can't fight ${n.nameplate}: MitraMan steps in!`, `info`, 3e3)), this.clearScene(), this.host.cam.release(), this.setGate(t), this.host.audio.silenceMusic(!1);
      let r = await this.host.startFight(t, {
        decided: n => {
          this.alive(e) && n && (this.progress.recordWin(t), this.setState(`KO_SLOWMO`));
        },
        ended: e => this.fightDone?.(e)
      });
      return this.alive(e) ? r ? (this.skipping = !1, this.ui.reset(), this.ui.setKeys(this.progress.keyCount()), this.ui.setCover(null, 450), this.ui.reveal(t), t === `hitler` && this.host.audio.thunder(), this.setState(`FIGHTING`), new Promise(e => this.fightDone = e)) : (this.quit(), !1) : !1;
    }
    setGate(e) {
      let t = e === `hitler` || e === `queen_elizabeth`;
      t && !this.gate && (this.gate = new ym(this.host.scene)), !t && this.gate && (this.gate.dispose(), this.gate = null), this.gate?.setOpen(+(e === `queen_elizabeth`), !0);
    }
    headOnScreen(e) {
      let t = this.host.battle(),
        n = t && e !== null ? t.rigs[e] : null;
      return n ? (n.headWorld(this.tmp), this.tmp.y += .3, this.host.toScreen(this.tmp)) : {
        x: window.innerWidth / 2,
        y: window.innerHeight * .4
      };
    }
    bossSide() {
      let e = this.host.battle();
      return e ? +(e.playerSide === 0) : null;
    }
    async reward(e, t) {
      let n = Ea[t],
        {
          audio: r,
          cam: i
        } = this.host;
      if (t === `melodi`) {
        if (await this.selfie(e), !this.alive(e)) return;
      } else if (n.key) {
        t === `hitler` && i.shake(.35, .8);
        let a = this.headOnScreen(this.bossSide());
        if (r.shimmer(.9), await this.ui.flyKey(a, n.stage - 1, this.isSkipping), !this.alive(e)) return;
        r.stampSlam();
      }
      this.alive(e) && (this.ui.setKeys(this.progress.keyCount(), !0), Rm(n.unlockToast, `gold`, 2600), t === `hitler` && (await this.beat(500), Rm(`4/4 KEYS COLLECTED!`, `gold`, 2600)), await this.beat(1200));
    }
    async selfie(e) {
      let {
        audio: t,
        cam: n,
        scene: r,
        faceTextures: i
      } = this.host;
      this.ui.flash(`#ffffff`, 420), await this.beat(160), this.host.endFight();
      let a = this.host.player(),
        o = this.addActor(new mm(a, r, i[a], -.45, .6, 0)),
        s = this.addActor(new mm(`melodi`, r, void 0, 2.6, .6, -Math.PI / 2));
      if (n.hold(Vm(.1, 1.55, 3.4), Vm(.05, 1.4, .6), 30, 40), n.snap(!0), o.set(`wave`), await s.walkTo(.4, .62, 1.8, `selfie`), !this.alive(e)) return;
      s.yaw = 0, o.set(`stance`), await this.beat(500), this.ui.flash(`#ffffff`, 300);
      let c = this.host.snapshot(),
        l = this.ui.polaroid(c, `#Melodi`);
      await this.beat(1500), l(), this.alive(e) && (s.rig.handWorld(`r`, this.tmp), this.ui.subtitle(`MitraMan: "Friendship apni jagah, Kohinoor apni jagah!"`), await this.ui.flyKey(this.host.toScreen(this.tmp), 2, this.isSkipping), t.stampSlam(), await this.beat(900), this.ui.subtitle(null));
    }
    async transition(e, t, n) {
      let {
        audio: r
      } = this.host;
      this.ui.cutscene(!0);
      let i = Hm[t];
      i && window.setTimeout(() => {
        this.alive(e) && (r.plop(), this.ui.auntie(i));
      }, 700);
      let a = this.ui.map,
        o = async (r, i, o) => {
          a.show(i), a.markBeaten(e => this.progress.isDefeated(e)), a.focus(n === `queen_elizabeth` ? `vault` : n), await a.flight(a.cityOf(t), a.cityOf(n), r, this.tw), this.alive(e) && (await this.beat(400), this.ui.setCover(o, 350), await this.beat(380), this.host.endFight());
        };
      if (t === `kim_jong_un`) this.ui.setTint(`hearts`), r.shimmer(1), this.ui.subtitle(`Next stop: ROME. Someone is waiting with a phone ready…`), await o(`red`, `PYONGYANG → ROME`, `#ffc2e0`);else if (t === `melodi`) this.ui.setTint(`siren`), r.reverseBeeps(8), this.ui.subtitle(`❄ ALERT: Next key spotted in MOSCOW. General Winter is waiting…`), await o(`red`, `ROME → MOSCOW`, `#001a24`);else if (t === `putin`) this.ui.setTint(`thunder`), r.thunder(), this.host.cam.shake(.25, .6), this.ui.subtitle(`The skies turn red over the Royal Vault Gate…`), await this.beat(500), r.thunder(), await o(`red`, `MOSCOW → THE VAULT GATE`, `#0d0000`);else if (t === `hitler`) {
        if (this.ui.setTint(`royal`), this.ui.subtitle(`Four keys. Four locks. The Royal Vault opens.`), await this.ui.vault(e => this.beat(e), this.isSkipping, () => r.snap(), () => {
          r.bell(1), this.gate?.setOpen(1);
        }), !this.alive(e)) return;
        this.ui.setCover(`#fff4c8`, 300), await this.beat(320), this.host.endFight();
      }
      this.ui.subtitle(null);
    }
    async intro(e) {
      this.setState(`INTRO_CUTSCENE`), this.skipping = !1, this.ui.cutscene(!0);
      let {
        audio: t,
        cam: n,
        scene: r,
        faceTextures: i,
        arena: a
      } = this.host;
      a.setStage(`sansad`), this.ui.setCover(`#000`, 0);
      let o = this.host.player(),
        s = this.addActor(new mm(o, r, i[o], -.95, .4, Math.PI / 2 - .35));
      if (this.pedestal = new _m(r, `KOHINOOR · STOLEN`), this.pedestal.group.position.set(.55, 0, .1), n.hold(Vm(-.3, 1.5, 4.6), Vm(-.15, 1.05, 0), 30, 40), n.snap(!0), s.set(`stance`), await this.beat(150), this.ui.setCover(null, 700), t.startDrone(), this.ui.subtitle(`The Kohinoor is locked in London. It's time to bring it back to India.`), n.hold(Vm(.1, 1.4, 3.7), Vm(.15, 1.05, 0), .8, 38), await this.beat(1800), t.heartbeat(.8), await this.beat(2e3), !this.alive(e)) return;
      let c = this.ui.map;
      c.show(`OPERATION KOHINOOR`), c.markBeaten(() => !1), c.focus(`vault`), this.ui.subtitle(`Four guardians hold the four vault keys: Pyongyang, Rome, Moscow, Berlin.`), t.shimmer(.8), await c.keysOut(this.tw), await this.beat(900), this.alive(e) && (c.focus(xa[0]), this.ui.subtitle(`First stop: ${Ea[xa[0]].city.name}.`), await c.flight(Tm, c.cityOf(xa[0]), `red`, this.tw), await this.beat(500), t.setDrone(0, 1), this.ui.setCover(`#000`, 400), await this.beat(420), t.stopDrone(.3), this.ui.subtitle(null), c.hide());
    }
    async finale(e) {
      this.setState(`FINALE`), this.skipping = !1, this.ui.cutscene(!0), this.progress.claimKohinoor();
      let {
          audio: t,
          cam: n,
          scene: r,
          faceTextures: i,
          fx: a
        } = this.host,
        o = this.host.battle(),
        s = this.host.player(),
        c = o ? o.fighters[o.playerSide].x : -1.2,
        l = o ? o.fighters[+(o.playerSide === 0)].x : 1.2;
      this.ui.flash(`#fff8d8`, 380), await this.beat(150), this.host.endFight();
      let u = this.addActor(new mm(s, r, i[s], c, 0, c < l ? Math.PI / 2 : -Math.PI / 2)),
        d = this.addActor(new mm(`queen_elizabeth`, r, void 0, l, 0, c < l ? -Math.PI / 2 : Math.PI / 2));
      d.set(`lying`), n.hold(Vm(0, 1.7, 5.4), Vm(0, 1.2, 0), 30, 42), n.snap(!0);
      let f = this.diamond = new gm(r);
      if (t.shimmer(1), await this.tw(1300, e => {
        f.group.position.set(l * (1 - e), 1.1 + Math.sin(e * Math.PI) * 1.4 + e * .5, .2);
      }, Nm), !this.alive(e) || (n.hold(Vm(-.2, 1.65, 4.6), Vm(-.2, 1.55, 0), 1.6, 40), await u.walkTo(-.35, .15, 1.5, `hold`), !this.alive(e))) return;
      u.yaw = 0, await this.tw(600, e => f.group.position.set(-.35 * e, 1.6 + e * .75, .2 + e * .05)), t.bell(.8);
      for (let e = 0; e < 6; e++) window.setTimeout(() => {
        for (let e of [16765773, 16750899, 1280008, 16777215]) a.particles.emit(Vm((Math.random() - .5) * 3, 3.2, 0), {
          count: 36,
          speed: 3.5,
          color: e,
          life: 2.4,
          size: .14,
          gravity: 3,
          drag: 1.2,
          jitter: .6
        });
      }, e * 260);
      if (await this.beat(1800), !this.alive(e) || (u.set(`victory`), d.dispose(), this.actors = this.actors.filter(e => e !== d), await Promise.race([this.lineup ?? this.host.prepare([...xa]), this.beat(8e3)]), !this.alive(e))) return;
      xa.forEach((e, t) => {
        try {
          this.addActor(new mm(e, r, void 0, -2.4 + t * 1.2, -1.9, 0)).set(`dance`);
        } catch (e) {
          console.warn(`[story] finale line-up`, e);
        }
      }), n.hold(Vm(0, 1.9, 6.2), Vm(0, 1.3, -.6), 1.2, 44);
      let p = this.ui.map;
      if (p.show(`LONDON → INDIA`), p.markBeaten(() => !0), p.focus(`india`), this.ui.root.classList.add(`map-compact`), t.setTrack(`background`), await p.flight(p.cityOf(`vault`), Tm, `gold`, this.tw, `💎`), await this.beat(800), p.hide(), this.ui.root.classList.remove(`map-compact`), !this.alive(e)) return;
      t.silenceMusic(!0), t.playClip(tr), this.indiaGate = new vm(r), this.indiaGate.group.position.set(.3, 0, -4.2), this.pedestal = new _m(r, `KOHINOOR · HOME`, `#138808`), this.pedestal.group.position.set(.9, 0, .3);
      let m = this.pedestal.topY(),
        h = f.group.position.clone();
      await this.tw(900, e => f.group.position.set(h.x + (.9 - h.x) * e, h.y + (m - h.y) * e + Math.sin(e * Math.PI) * .4, h.z + (.3 - h.z) * e)), t.stampSlam();
      for (let e of [16765773, 16777215]) a.particles.emit(Vm(.9, m, .3), {
        count: 60,
        speed: 2.5,
        color: e,
        life: 1.6,
        size: .12,
        gravity: 1,
        drag: 1.5
      });
      n.hold(Vm(.3, 3, 9.5), Vm(.3, 3.6, -2), 1.6, 50), this.ui.subtitle(null);
      let g = Td();
      this.ui.bigTitle(`KOHINOOR GHAR AAYA`, g ? `BROUGHT HOME BY ${g}` : `INDIA GATE · NEW DELHI`, `🇮🇳`, 4200);
      for (let n = 0; n < 14; n++) window.setTimeout(() => {
        if (!this.alive(e)) return;
        let r = Vm(-4 + Math.random() * 8.6, 6.5 + Math.random() * 3.5, -3 + Math.random() * 2),
          i = [16750899, 16777215, 1280008, 16765773][n % 4];
        a.particles.emit(r, {
          count: 70,
          speed: 5.5,
          color: i,
          life: 1.8,
          size: .16,
          gravity: 2.2,
          drag: 1.4
        }), a.shockwave(r, i, .3, 1.6, !0), n % 2 == 0 && t.boom();
      }, 200 + n * 300);
      if (await this.beat(4300), !this.alive(e)) return;
      n.hold(Vm(.3, 1.8, 4.6), Vm(.3, 1.3, 0), 1.4, 40), this.ui.cutscene(!1), this.ui.root.classList.add(`finale`);
      let _ = () => this.ui.root.classList.remove(`finale`);
      this.ui.finale(() => {
        _(), this.quit();
      }, () => {
        _(), this.quit(), this.start({
          replay: !0
        });
      });
    }
    addActor(e) {
      return this.actors.push(e), e;
    }
    clearScene() {
      for (let e of this.actors) e.dispose();
      this.actors = [], this.pedestal?.dispose(), this.pedestal = null, this.diamond?.dispose(), this.diamond = null, this.gate?.dispose(), this.gate = null, this.indiaGate && (this.host.audio.stopClip(800), this.host.audio.silenceMusic(!1)), this.indiaGate?.dispose(), this.indiaGate = null;
    }
    static nameOf(e) {
      return fighterProfiles[e].name;
    }
  },
  Wm = class {
    constructor() {
      k(this, `box`, document.createElement(`div`)), k(this, `plates`, new Map()), k(this, `v`, new O()), this.box.className = `st-plates`, document.body.append(this.box);
    }
    update(e, t) {
      let n = new Set();
      for (let r of e) {
        if (!Ta(r.id) || !r.rig.root.visible || !r.rig.root.parent) continue;
        let e = Ea[r.id],
          i = this.plates.get(r.rig);
        i || (i = document.createElement(`div`), i.className = `st-plate`, i.style.setProperty(`--accent`, e.accent), i.innerHTML = `<b></b><small></small>`, i.querySelector(`b`).textContent = `${e.icon} ${e.nameplate}`, this.box.append(i), this.plates.set(r.rig, i));
        let a = i.querySelector(`small`);
        a.textContent !== (r.badge ?? ``) && (a.textContent = r.badge ?? ``), r.rig.headWorld(this.v), this.v.y += .42 * (e.scale ?? 1), this.v.project(t);
        let o = this.v.z < 1 && Math.abs(this.v.x) < 1.2 && Math.abs(this.v.y) < 1.2;
        i.style.display = o ? `` : `none`, o && (i.style.transform = `translate(${(this.v.x + 1) / 2 * window.innerWidth}px, ${(1 - this.v.y) / 2 * window.innerHeight}px) translate(-50%, -100%)`), n.add(r.rig);
      }
      for (let [e, t] of this.plates) n.has(e) || (t.remove(), this.plates.delete(e));
    }
  },
  Gm = {
    jab: {
      id: `jab`,
      startup: 5,
      active: 3,
      recovery: 10,
      damage: 5,
      height: `high`,
      hitstun: 16,
      blockstun: 10,
      knockdown: !1,
      launch: 0,
      push: 1.6,
      lunge: 1.6,
      chains: {
        punch: `cross`,
        kick: `kick`
      }
    },
    cross: {
      id: `cross`,
      startup: 6,
      active: 3,
      recovery: 12,
      damage: 6,
      height: `high`,
      hitstun: 18,
      blockstun: 11,
      knockdown: !1,
      launch: 0,
      push: 1.8,
      lunge: 2,
      chains: {
        punch: `uppercut`,
        kick: `finisher`
      }
    },
    kick: {
      id: `kick`,
      startup: 9,
      active: 4,
      recovery: 15,
      damage: 9,
      height: `mid`,
      hitstun: 22,
      blockstun: 13,
      knockdown: !1,
      launch: 0,
      push: 2,
      lunge: 1.4,
      chains: {
        kick: `roundhouse`
      }
    },
    uppercut: {
      id: `uppercut`,
      startup: 9,
      active: 4,
      recovery: 20,
      damage: 11,
      height: `mid`,
      hitstun: 24,
      blockstun: 15,
      knockdown: !0,
      launch: 8,
      push: 1.4,
      lunge: 1.8
    },
    roundhouse: {
      id: `roundhouse`,
      startup: 11,
      active: 5,
      recovery: 22,
      damage: 13,
      height: `high`,
      hitstun: 26,
      blockstun: 16,
      knockdown: !0,
      launch: 5,
      push: 4.5,
      lunge: 1.6
    },
    finisher: {
      id: `finisher`,
      startup: 10,
      active: 4,
      recovery: 20,
      damage: 12,
      height: `mid`,
      hitstun: 24,
      blockstun: 15,
      knockdown: !0,
      launch: 5.5,
      push: 3.5,
      lunge: 2.2
    },
    lowJab: {
      id: `lowJab`,
      startup: 6,
      active: 3,
      recovery: 11,
      damage: 4,
      height: `low`,
      hitstun: 18,
      blockstun: 9,
      knockdown: !1,
      launch: 0,
      push: 1.2,
      lunge: 1,
      crouching: !0,
      chains: {
        punch: `uppercut`,
        kick: `sweep`
      }
    },
    sweep: {
      id: `sweep`,
      startup: 11,
      active: 4,
      recovery: 24,
      damage: 8,
      height: `low`,
      hitstun: 22,
      blockstun: 14,
      knockdown: !0,
      launch: 3.2,
      push: 1.6,
      lunge: 1,
      crouching: !0
    },
    special1: {
      id: `special1`,
      startup: 13,
      active: 4,
      recovery: 22,
      damage: 13,
      height: `mid`,
      hitstun: 26,
      blockstun: 16,
      knockdown: !0,
      launch: 7.5,
      push: 2.2,
      lunge: 3
    },
    special2: {
      id: `special2`,
      startup: 15,
      active: 5,
      recovery: 20,
      damage: 14,
      height: `mid`,
      hitstun: 26,
      blockstun: 16,
      knockdown: !0,
      launch: 4.5,
      push: 5.2,
      lunge: 2.6
    },
    airPunch: {
      id: `airPunch`,
      startup: 4,
      active: 10,
      recovery: 0,
      damage: 6,
      height: `mid`,
      hitstun: 14,
      blockstun: 11,
      knockdown: !1,
      launch: 0,
      push: 2,
      lunge: 0,
      air: !0
    },
    grab: {
      id: `grab`,
      startup: 6,
      active: 3,
      recovery: 24,
      damage: 0,
      height: `high`,
      hitstun: 0,
      blockstun: 0,
      knockdown: !1,
      launch: 0,
      push: 0,
      lunge: .6,
      grab: !0
    },
    airKick: {
      id: `airKick`,
      startup: 7,
      active: 12,
      recovery: 0,
      damage: 8,
      height: `mid`,
      hitstun: 16,
      blockstun: 12,
      knockdown: !1,
      launch: 0,
      push: 2.2,
      lunge: 0,
      air: !0
    },
    landing: {
      id: `landing`,
      startup: 0,
      active: 0,
      recovery: 14,
      damage: 0,
      height: `mid`,
      hitstun: 0,
      blockstun: 0,
      knockdown: !1,
      launch: 0,
      push: 0,
      lunge: 0
    }
  };
