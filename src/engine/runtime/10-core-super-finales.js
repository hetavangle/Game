/* Recovered game source. Shared bindings follow files.json order. */
k(Kb, `BELLS`, [.3, .62]), k(Kb, `LANE`, .95), k(Kb, `TINY`, 1.05), k(Kb, `TINY_SHOT`, 1.75), k(Kb, `TAP`, 2.15), k(Kb, `CALL`, 2.45), k(Kb, `RUSH`, 2.75), k(Kb, `LAUNCH`, 3.05), k(Kb, `SMACK`, 3.35), k(Kb, `HITS`, [3.95, 4.27, 4.59, 4.91]), k(Kb, `IMPACT`, 6.2), k(Kb, `SLOW`, .3), k(Kb, `HISS`, 7.65), k(Kb, `END`, 8.8);
var qb = 16763196,
  Jb = 16770728,
  Yb = 13111342,
  Xb = 16777215,
  Zb = new O(0, 1, 0),
  Qb = 9.4,
  $b = 4.6,
  ex = -2.3,
  tx = .4,
  nx = N ? 16 : 26,
  rx = N ? 8 : 12,
  ix = N ? 16 : 32,
  ax = N ? 2 : 4,
  ox = N ? 8 : 14,
  sx = 1.8,
  cx = .95,
  lx = .66,
  ux = 1.4,
  dx = 45,
  fx = e => `bold ${e}px Impact, "Arial Black", sans-serif`;
function px(e, t, n) {
  if (typeof document > `u`) return null;
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t;
  let i = r.getContext(`2d`);
  if (!i) return null;
  n(i);
  let a = new fe(r);
  return a.colorSpace = Le, a;
}
function mx() {
  let e = px(1024, 512, e => {
    let t = 1024,
      n = e.createRadialGradient(t / 2, 266.24, 20, t / 2, 266.24, t * .62);
    n.addColorStop(0, `#b4161f`), n.addColorStop(.45, `#640b14`), n.addColorStop(1, `#14030a`), e.fillStyle = n, e.fillRect(0, 0, t, 512), e.save(), e.translate(t / 2, 266.24), e.fillStyle = `rgba(255,196,64,0.11)`;
    for (let t = 0; t < 32; t += 2) {
      let n = t / 32 * Math.PI * 2,
        r = (t + 1) / 32 * Math.PI * 2;
      e.beginPath(), e.moveTo(0, 0), e.lineTo(Math.cos(n) * 900, Math.sin(n) * 900), e.lineTo(Math.cos(r) * 900, Math.sin(r) * 900), e.fill();
    }
    e.restore(), e.fillStyle = `#0a0406`, e.fillRect(0, 0, t, 46), e.fillRect(0, 466, t, 46), e.fillStyle = `#f0d9a4`;
    for (let n = 12; n < t; n += 44) e.fillRect(n, 13, 24, 20), e.fillRect(n, 479, 24, 20);
    e.strokeStyle = `#ffc93c`, e.lineWidth = 5, e.strokeRect(22, 60, 980, 392), e.lineWidth = 2, e.strokeRect(33, 71, 958, 370), e.textAlign = `center`, e.textBaseline = `middle`, e.font = fx(30), e.fillStyle = `#ffe9a8`, e.fillText(`★   TEAM WHISTLE FILMS PRESENTS   ★`, t / 2, 116);
    let r = `MASS ENTRY`;
    e.font = `italic ${fx(196)}`;
    let i = Math.min(1, 880 / e.measureText(r).width);
    e.save(), e.translate(t / 2, 262), e.scale(i, 1), e.fillStyle = `#2c0406`;
    for (let t = 16; t > 0; t--) e.fillText(r, t * .9, t);
    e.lineJoin = `round`, e.lineWidth = 16, e.strokeStyle = `#180204`, e.strokeText(r, 0, 0);
    let a = e.createLinearGradient(0, -90, 0, 90);
    a.addColorStop(0, `#fff6c2`), a.addColorStop(.45, `#ffcf45`), a.addColorStop(.55, `#f0a51e`), a.addColorStop(1, `#a8650a`), e.fillStyle = a, e.fillText(r, 0, 0), e.lineWidth = 2, e.strokeStyle = `rgba(255,250,214,0.85)`, e.strokeText(r, 0, 0), e.restore(), e.font = fx(36), e.fillStyle = `#ffd86b`, e.fillText(`FIRST DAY   •   FIRST SHOW   •   HOUSEFULL`, t / 2, 404);
  });
  return e && (e.anisotropy = 4), e;
}
function hx() {
  return px(256, 96, e => {
    e.fillStyle = `#111014`, e.fillRect(0, 0, 256, 96), e.fillStyle = `#ffd23f`;
    for (let t = -96; t < 256; t += 32) e.beginPath(), e.moveTo(t, 0), e.lineTo(t + 16, 0), e.lineTo(t + 16 + 96, 96), e.lineTo(t + 96, 96), e.fill();
    e.fillStyle = `#111014`, e.fillRect(12, 12, 232, 72), e.fillStyle = `#ffd23f`, e.textAlign = `center`, e.textBaseline = `middle`, e.font = fx(50), e.fillText(`MASS HAWA`, 128, 50);
  });
}
function gx() {
  return px(256, 128, e => {
    for (let t = 0; t < 8; t++) e.fillStyle = t % 2 ? `#fdf6ea` : `#d7192a`, e.fillRect(t * 32, 0, 32, 128);
    e.fillStyle = `#fdf6ea`, e.fillRect(0, 46, 256, 36), e.fillStyle = `#d7192a`, e.textAlign = `center`, e.textBaseline = `middle`, e.font = fx(30), e.fillText(`POPCORN`, 128, 65);
  });
}
function _x() {
  return px(128, 128, e => {
    let t = e.createRadialGradient(64, 64, 2, 64, 64, 64);
    t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.45, `rgba(255,255,255,0.45)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 128, 128);
  });
}
function vx() {
  return px(32, 128, e => {
    let t = e.createLinearGradient(0, 128, 0, 0);
    t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.5, `rgba(255,255,255,0.4)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 32, 128), e.globalCompositeOperation = `destination-in`;
    let n = e.createLinearGradient(0, 0, 32, 0);
    n.addColorStop(0, `rgba(255,255,255,0)`), n.addColorStop(.5, `rgba(255,255,255,1)`), n.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = n, e.fillRect(0, 0, 32, 128);
  });
}
var yx = (e, t) => new h({
    map: e,
    color: t,
    transparent: !0,
    opacity: 0,
    blending: 2,
    depthWrite: !1,
    side: 2
  }),
  bx = class {
    constructor(e) {
      k(this, `mesh`, void 0), k(this, `mat`, void 0), k(this, `tiles`, []), k(this, `pos`, void 0), k(this, `hw`, Qb / nx / 2), k(this, `hh`, $b / rx / 2), k(this, `broken`, !1);
      let t = nx * rx;
      this.pos = new Float32Array(t * 18);
      let n = new Float32Array(t * 12),
        r = [-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1];
      for (let e = 0; e < rx; e++) for (let t = 0; t < nx; t++) {
        let i = e * nx + t,
          a = -9.4 / 2 + (t * 2 + 1) * this.hw,
          o = (e * 2 + 1) * this.hh;
        this.tiles.push({
          x: a,
          y: o,
          z: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          ax: 0,
          ay: 0,
          wx: 0,
          wy: 0,
          wait: 0,
          state: 0
        });
        for (let e = 0; e < 6; e++) n[i * 12 + e * 2] = (a + r[e * 2] * this.hw + Qb / 2) / Qb, n[i * 12 + e * 2 + 1] = (o + r[e * 2 + 1] * this.hh) / $b;
        this.write(i);
      }
      let i = new we();
      i.setAttribute(`position`, new Ee(this.pos, 3)), i.setAttribute(`uv`, new Ee(n, 2)), this.mat = new h({
        map: e,
        color: e ? Xb : 7998482,
        transparent: !0,
        side: 2
      }), this.mesh = new C(i, this.mat), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 3;
    }
    write(e) {
      let t = this.tiles[e],
        n = Math.cos(t.ax),
        r = Math.sin(t.ax),
        i = Math.cos(t.ay),
        a = Math.sin(t.ay),
        o = this.pos,
        s = [-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1];
      for (let c = 0; c < 6; c++) {
        let l = s[c * 2] * this.hw,
          u = s[c * 2 + 1] * this.hh,
          d = u * r;
        o[e * 18 + c * 3] = t.x + l * i + d * a, o[e * 18 + c * 3 + 1] = t.y + u * n, o[e * 18 + c * 3 + 2] = t.z - l * a + d * i;
      }
    }
    shatter(e, t) {
      this.broken = !0;
      for (let n of this.tiles) {
        let r = n.x - e,
          i = n.y - t,
          a = Math.hypot(r, i) || .01,
          o = Math.exp(-a / 1.7),
          s = 1.2 + 6.5 * o;
        n.wait = a / 15 + Math.random() * .03, n.vx = r / a * s * .75 + (Math.random() - .5) * 1.5, n.vy = i / a * s * .75 + 1 + Math.random() * 2.2, n.vz = (1.4 + 7 * o) * (.6 + Math.random() * .8), n.wx = (Math.random() - .5) * 22, n.wy = (Math.random() - .5) * 22;
      }
    }
    step(e, t) {
      if (!this.broken) return;
      let n = !1;
      this.tiles.forEach((r, i) => {
        if (r.state !== 2) {
          if (r.state === 0) {
            if (r.wait -= e, r.wait > 0) return;
            r.state = 1;
          }
          r.vy -= 9.5 * e, r.x += r.vx * e, r.y += r.vy * e, r.z += r.vz * e, r.ax += r.wx * e, r.ay += r.wy * e, r.y <= t && (r.y = t + Math.random() * .02, r.ax = Math.PI / 2, r.state = 2), this.write(i), n = !0;
        }
      }), n && (this.mesh.geometry.attributes.position.needsUpdate = !0);
    }
  },
  xx = class e extends ou {
    constructor(t) {
      super(t), k(this, `root`, new x()), k(this, `dir`, void 0), k(this, `startX`, void 0), k(this, `tgX`, void 0), k(this, `stopX`, void 0), k(this, `landX`, void 0), k(this, `hit`, new O()), k(this, `sky`, void 0), k(this, `spot`, void 0), k(this, `pool`, void 0), k(this, `rim`, void 0), k(this, `rig`, new x()), k(this, `screen`, void 0), k(this, `frameMat`, void 0), k(this, `backlight`, void 0), k(this, `spill`, void 0), k(this, `rays`, void 0), k(this, `blast`, void 0), k(this, `glint`, void 0), k(this, `bulbs`, []), k(this, `beams`, []), k(this, `lines`, new Uv(16773320)), k(this, `fan`, new x()), k(this, `fanHead`, new x()), k(this, `blades`, new x()), k(this, `fanBlur`, void 0), k(this, `tub`, new x()), k(this, `tubQ`, new Ve()), k(this, `axis`, new O()), k(this, `body`, new O()), k(this, `look`, new O()), k(this, `pos`, new O()), k(this, `walked`, 0), k(this, `steps`, 0), k(this, `punched`, !1), k(this, `shielded`, !1), k(this, `landed`, !1), k(this, `fanRate`, 0);
      let n = e,
        r = t.caster,
        i = t.target,
        a = r.facing;
      this.dir = a, t.scene.add(this.root);
      let o = j - .6,
        s = e => Math.max(-o, Math.min(o, e)),
        c = Math.max(2.6, Math.min(3.6, Math.abs(i.x - r.x)));
      this.startX = s(i.x - a * c), this.tgX = Math.abs(i.x - this.startX) < c - .001 ? s(this.startX + a * c) : i.x, this.stopX = this.tgX - a * cx, this.landX = Math.max(-j + .9, Math.min(j - .9, this.tgX + a * .9));
      let l = Math.max(-1.6, Math.min(1.6, (this.startX + this.tgX) / 2)),
        u = Qb / 2 - 1.5;
      this.hit.set(Math.max(l - u, Math.min(l + u, this.tgX + a * 1.3)), 2.976, ex);
      let d = _x(),
        f = vx();
      this.sky = new C(new w(120, 32, 16), new h({
        color: 459530,
        transparent: !0,
        opacity: 0,
        side: 1,
        depthWrite: !1,
        fog: !1
      })), this.sky.position.set(0, -10, 0), this.root.add(this.sky);
      let p = new we();
      p.setAttribute(`position`, new Ee(new Float32Array([-.22, 8.5, 0, .22, 8.5, 0, 1.15, 0, 0, -1.15, 0, 0]), 3)), p.setAttribute(`uv`, new Ee(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)), p.setIndex([0, 2, 1, 0, 3, 2]), this.spot = new C(p, yx(f, Jb));
      let m = new S(1, 1);
      m.rotateX(-Math.PI / 2), this.pool = new C(m, yx(d, Jb)), this.pool.scale.set(3.2, 1, 2.2), this.rim = M(qb, 2.6, 0), this.rim.renderOrder = 4, this.root.add(this.spot, this.pool, this.rim), this.rig.position.set(l, 12.4, ex), this.rig.visible = !1, this.screen = new bx(mx());
      let g = new h({
        color: 4008460,
        transparent: !0
      });
      this.frameMat = g;
      let _ = (e, t, n, r) => {
          let i = new T(e, t, .22);
          return i.translate(n, r, -.02), i;
        },
        v = .2,
        y = Oe([_(9.8, v, 0, -.2 / 2), _(9.8, v, 0, 4.699999999999999), _(v, $b, -9.4 / 2 - v / 2, $b / 2), _(v, $b, 4.8, $b / 2)]);
      this.rig.add(new C(y ?? new we(), g)), this.backlight = new C(new S(Qb, $b), yx(d, 16773836)), this.backlight.position.set(0, $b / 2, -.12), this.backlight.renderOrder = 1;
      let b = [];
      for (let e = 0; e < ox; e++) {
        let t = new S(.5 + e % 3 * .3, 5.5 + e % 4 * 1.3);
        t.translate(0, t.parameters.height / 2, 0), t.rotateZ(e / ox * Math.PI * 2 + e % 2 * .13), b.push(t);
      }
      this.rays = new C(Oe(b) ?? new we(), yx(f, 16771504)), b.forEach(e => e.dispose()), this.rays.position.set(this.hit.x - l, this.hit.y - tx, .25), this.rays.renderOrder = 4, this.rig.add(this.backlight, this.screen.mesh, this.rays);
      for (let e = 0; e < ix; e++) {
        let t = M(e % 2 ? Jb : qb, .42, 0),
          n = e / ix * 2 * 14,
          r = 9.6,
          i = 4.8;
        n < r ? t.position.set(-9.6 / 2 + n, i - v / 2, .12) : n < 14.399999999999999 ? t.position.set(r / 2, i - v / 2 - (n - r), .12) : n < 24 ? t.position.set(r / 2 - (n - r - i), -.2 / 2, .12) : t.position.set(-9.6 / 2, -.2 / 2 + (n - 2 * r - i), .12), this.rig.add(t), this.bulbs.push(t);
      }
      this.root.add(this.rig), this.spill = new C(m.clone(), yx(d, Yb)), this.spill.scale.set(Qb * 1.25, 1, 6.5), this.spill.position.set(l, .025, -.2999999999999998), this.root.add(this.spill);
      let ee = new we();
      ee.setAttribute(`position`, new Ee(new Float32Array([-.1, 0, 0, .1, 0, 0, 1.3, -11, 0, -1.3, -11, 0]), 3)), ee.setAttribute(`uv`, new Ee(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)), ee.setIndex([0, 2, 1, 0, 3, 2]);
      for (let e = 0; e < ax; e++) {
        let t = new C(ee, yx(f, e % 2 ? Jb : 16765088));
        t.position.set(l + (e - (ax - 1) / 2) * (Qb / ax), 8.2, -1.4 + e % 2 * .8), this.root.add(t), this.beams.push(t);
      }
      this.blast = M(16774358, 9, 0), this.blast.position.copy(this.hit).setZ(-1.9999999999999998), this.glint = M(Xb, .9, 0), this.glint.renderOrder = 6, this.glint.material.depthTest = !1, this.root.add(this.blast, this.glint, this.lines.mesh);
      let te = Math.max(-j - .2, Math.min(j + .2, this.startX - a * 1.3));
      this.fan.position.set(te, 0, -.75), this.fan.visible = !1;
      let ne = new E({
          color: 6122876,
          metalness: .55,
          roughness: .35
        }),
        re = new E({
          color: 2303790,
          metalness: .3,
          roughness: .5
        }),
        ie = new C(new D(.24, .3, .07, 20), re);
      ie.position.y = .035;
      let ae = new C(new D(.025, .03, 1.15, 10), ne);
      ae.position.y = .62;
      let oe = new C(new D(.1, .11, .22, 16), re);
      oe.rotation.z = Math.PI / 2, oe.position.x = -.16;
      let se = [];
      for (let e of [.05, -.06]) {
        let t = new pe(.36, .012, 6, 36);
        t.rotateY(Math.PI / 2), t.translate(e, 0, 0), se.push(t);
      }
      for (let e = 0; e < 4; e++) {
        let t = new T(.008, .72, .008);
        t.rotateX(e / 4 * Math.PI), t.translate(.05, 0, 0), se.push(t);
      }
      let ce = new D(.05, .05, .04, 14);
      ce.rotateZ(Math.PI / 2), ce.translate(.05, 0, 0), se.push(ce);
      let le = new C(Oe(se) ?? new we(), ne);
      se.forEach(e => e.dispose());
      let ue = new E({
        color: 10474239,
        metalness: .1,
        roughness: .4,
        side: 2
      });
      for (let e = 0; e < 3; e++) {
        let t = new ge(1, 16);
        t.scale(.12, .3, 1), t.translate(0, .19, 0), t.rotateY(Math.PI / 2), t.rotateX(e / 3 * Math.PI * 2), this.blades.add(new C(t, ue));
      }
      let de = new ge(.34, 28);
      de.rotateY(Math.PI / 2), this.fanBlur = new C(de, new h({
        color: 13625599,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        side: 2
      })), this.fanBlur.position.x = .01, this.fanHead.position.y = 1.24, this.fanHead.add(oe, le, this.blades, this.fanBlur);
      let fe = new C(new S(.48, .18), new h({
        map: hx()
      }));
      fe.position.set(0, .8, .04), this.fan.add(ie, ae, this.fanHead, fe), this.root.add(this.fan);
      let me = new E({
          map: gx(),
          roughness: .6,
          side: 2
        }),
        he = new C(new D(.22, .16, .38, 18, 1, !0), me),
        _e = new ge(.16, 18);
      _e.rotateX(Math.PI / 2), _e.translate(0, -.19, 0);
      let ve = new C(_e, new E({
        color: 14096682,
        roughness: .6,
        side: 2
      }));
      this.tub.add(he, ve), this.tub.visible = !1, this.root.add(this.tub), t.audio.drumroll(n.SLAM);
    }
    tallPose(e, t) {
      return F(V(e, `vijay`), {
        rootY: -.01,
        hipsT: -.12,
        hipsF: 0,
        spineT: 0,
        spineF: .02,
        chestF: -.04 * t,
        headF: .42 * (1 - t) - .1 * t,
        headT: .42 * t,
        headS: 0,
        lShF: .06,
        lShO: .14,
        lShT: 0,
        lEl: .22,
        lHand: .3,
        rShF: -.04,
        rShO: .14,
        rShT: 0,
        rEl: .22,
        rHand: .3,
        ...B(-.01, .1, -.12)
      });
    }
    snapPose(e) {
      return F(this.tallPose(e, .6), {
        rShF: 2.95,
        rShO: .12,
        rEl: .12,
        rHand: 0,
        chestF: -.08
      });
    }
    flickPose(e, t) {
      let n = F(this.tallPose(e, 1), {
          rShF: 1.2,
          rShO: .5,
          rShT: .3,
          rEl: 2.4,
          rHand: 0,
          headS: -.08,
          headF: -.14
        }),
        r = F(this.tallPose(e, 1), {
          rShF: 1.55,
          rShO: 1,
          rShT: 0,
          rEl: 1.1,
          rHand: 1,
          rWf: -.4,
          headS: .12,
          headF: -.22,
          chestF: -.1
        });
      return t < .5 ? I(this.tallPose(e, 1), n, R(t / .4)) : I(n, r, R(L((t - .5) / .22)));
    }
    coolPose(e) {
      return F(this.tallPose(e, 1), {
        hipsT: -.45,
        headT: .75,
        headF: -.12,
        lShF: .55,
        lShO: .1,
        lShT: .5,
        lEl: 1.5,
        lHand: 0,
        rShF: .45,
        rShO: .15,
        rShT: .6,
        rEl: 1.7,
        rHand: 1
      });
    }
    blownPose(e, t) {
      let n = Math.sin(e * 40) * .03;
      return F(V(e, t), {
        rootY: -.06,
        spineF: .38 + n,
        chestF: .05,
        headF: .35,
        headT: .15,
        lShF: 1.5,
        lShO: .35,
        lEl: 2.1,
        lHand: 1,
        rShF: 1.25,
        rShO: .4,
        rEl: 2.3,
        rHand: 1,
        ...B(-.06, .32, -.34)
      });
    }
    waitPose(t, n) {
      let r = e,
        i = F(Kl(t, n), {
          headT: Math.sin(t * 3) * .3,
          spineF: -.2 - .12 * L((t - r.WALK) / 1.2)
        });
      if (t < r.WIND) return i;
      let a = this.blownPose(t, n);
      return t < r.FLICK ? I(i, a, R(L((t - r.WIND) / .2))) : I(a, i, z(L((t - r.FLICK - .1) / .3)));
    }
    flungPose(e, t) {
      let n = Math.sin(e * 14);
      return F(Kl(e, t), {
        rootY: 0,
        spineF: -.35,
        headF: -.4,
        headT: Math.sin(e * 6) * .3,
        lShF: 2.3 + n * .4,
        lShO: .9,
        lEl: .4,
        lHand: 1,
        rShF: 2.3 - n * .4,
        rShO: .9,
        rEl: .4,
        rHand: 1,
        lThF: .6 + n * .5,
        lKn: .8 - n * .4,
        lAnk: 0,
        rThF: .6 - n * .5,
        rKn: .8 + n * .4,
        rAnk: 0
      });
    }
    step(t) {
      let n = e,
        r = this.d,
        i = this.t;
      this.advance(t, 0);
      let a = this.t,
        o = r.caster,
        s = r.target,
        c = this.dir,
        l = e => a >= e && i < e;
      this.timeScale = Math.min(jv(a, n.WALK + .1, n.FLICK, .5, .12), jv(a, n.FLICK, n.PUNCH, .7), jv(a, n.IMPACT - .14, n.IMPACT + .1, .16), jv(a, n.SMASH - .04, n.SMASH + .3, .3));
      let u = R(L(a / .35)) * (1 - z(L((a - n.END + .8) / .7)));
      r.arena.setMood(u * .8), this.sky.material.opacity = .92 * u;
      let d = u * (.9 + .1 * Math.sin(a * 31));
      if (this.spot.position.set(o.x - c * .1, 0, -.55), Yv(this.spot, .5 * d * L((a - .12) / .12)), this.pool.position.set(o.x, .03, 0), Yv(this.pool, .5 * d * L((a - .12) / .12)), this.rim.position.set(o.x - c * .2, o.y + 1.35, -1.5), this.rim.material.opacity = .36 * u * L((a - n.SLAM) / .3) * (1 - L((a - n.SMASH) / .5)), l(.15) && r.speech(`caster`, `Entry time, nanba.`), l(n.SNAP) && (r.audio.snap(), r.casterRig.handWorld(`r`, this.v1), r.fx.particles.emit(this.v1, {
        count: N ? 8 : 16,
        speed: 2.5,
        color: qb,
        life: .45,
        size: .06,
        drag: 2
      }), r.fx.shockwave(this.v1, qb, .35, 1.4, !0)), l(n.CUT) && (o.x = this.startX, s.x = this.tgX), this.stepScreen(a, t, i), this.stepBeams(a, u), this.stepFan(a, t, i), o.facing = c, a < n.WALK) {
        let e = z(L((a - n.SNAP + .2) / .25)),
          t = R(L((a - n.SNAP + .16) / .14)) * (1 - z(L((a - n.SLAM - .05) / .25)));
        this.casterClip = null, this.casterPose = I(this.tallPose(a, e), this.snapPose(a), t);
      } else if (a < n.FLICK) {
        let e = L((a - n.WALK) / (n.FLICK - .12 - n.WALK)),
          t = e * e * (3 - 2 * e),
          i = Math.abs(this.stopX - this.startX) * t;
        this.walked = i, o.x = this.startX + c * i, this.casterClip = {
          name: `g_brutalwalk`,
          time: i / (2 * lx) * ux,
          loop: !0,
          fade: .25
        }, this.casterPose = this.tallPose(a, 1);
        let s = Math.floor(this.walked / lx + .5);
        s > this.steps && (this.steps = s, r.audio.heartbeat(1), r.audio.sfx(`thud`, .55, .75), r.cam.shake(.07, .18), r.fx.shockwave(this.v1.set(o.x, .05, 0), qb, .6, 1.9), r.fx.dust(this.v1, .5)), l(n.WALK + .25) && r.speech(`target`, `Yeh slow motion kyun ho gaya?!`);
      } else if (a < n.PUNCH) o.x = this.stopX, this.casterClip = null, this.casterPose = this.flickPose(a, (a - n.FLICK) / (n.PUNCH - n.FLICK));else if (a < n.IMPACT + .55) {
        let e = L((a - n.PUNCH) / (n.IMPACT - n.PUNCH)),
          t = L((a - n.IMPACT) / .55);
        o.x = this.stopX + c * .12 * R(e), this.casterClip = {
          name: `hook`,
          time: a < n.IMPACT ? .3 + .33 * e * e : .63 + .42 * R(t),
          fade: .1
        }, this.casterPose = this.coolPose(a);
      } else {
        this.casterClip = null;
        let e = z(L((a - n.END + .45) / .35));
        this.casterPose = e > 0 ? I(this.coolPose(a), V(a, `vijay`), e) : this.coolPose(a);
      }
      let f = (a - n.FLICK) / (n.PUNCH - n.FLICK);
      l(n.FLICK + (n.PUNCH - n.FLICK) * .55) && (r.audio.eyeZing(), r.audio.snap(), r.casterRig.handWorld(`r`, this.v1), r.fx.particles.emit(this.v1, {
        count: N ? 10 : 22,
        speed: 3,
        color: Xb,
        life: .4,
        size: .05,
        drag: 2.5
      }), r.popup(`MASS!`, this.v2.set(o.x, 2.75, .3), `#ffd23f`), r.speech(`caster`, `One punch, nanba. Podhum.`), r.arena.cheer(1.2));
      let p = f > .5 && f < 1 ? Math.sin(L((f - .5) / .4) * Math.PI) : 0;
      if (this.glint.material.opacity = p, p > 0 && (r.casterRig.handWorld(`r`, this.v1), this.glint.position.copy(this.v1), this.glint.scale.setScalar(.16 + .34 * p)), this.punched) !this.shielded && !this.landed && this.fly(a, i);else {
        if (a >= n.CUT) {
          let e = .28 * R(L((a - n.WIND) / .6)) * (1 - z(L((a - n.FLICK) / (n.PUNCH - n.FLICK))));
          s.x = this.tgX + c * e;
        }
        if (this.targetPose = this.waitPose(a, s.char.id), this.settleTarget(t), a >= n.IMPACT && this.punch(), this.done) return;
      }
      if (this.punched && !this.shielded && this.stepTub(a, i), a > n.SLAM && a < n.END - .6 && Math.random() < (N ? .3 : .6)) {
        this.v1.set(this.rig.position.x + (Math.random() - .5) * Qb, 5.2, -1.9 + Math.random() * 3.6);
        let e = this.fanRate / dx;
        r.fx.particles.emit(this.v1, {
          count: 1,
          speed: .6 + 4.5 * e,
          color: Math.random() < .6 ? qb : Math.random() < .5 ? Xb : Yb,
          life: 2.2,
          size: .07,
          gravity: 1.6 - .9 * e,
          drag: .6,
          ...(e > .3 ? {
            dir: this.v3.set(c, .1, 0),
            spread: .4
          } : {})
        });
      }
      let m = Math.max(a >= n.IMPACT - .14 ? Math.max(0, 1 - (a - n.IMPACT) / .3) : 0, a >= n.SMASH ? Math.max(0, 1 - (a - n.SMASH) / .35) * .8 : 0);
      this.lines.set(m * .9), l(n.END - .7) && r.speech(`caster`, `Yeh thi entry, nanba!`), this.stepCamera(a, i), a >= n.END && (r.arena.setMood(0), this.casterClip = null, this.timeScale = 1, this.done = !0);
    }
    stepScreen(t, n, r) {
      let i = e,
        a = this.d,
        o = e => t >= e && r < e,
        s = L((t - i.SLAM + .24) / .24),
        c = t > i.SLAM ? Math.abs(Math.sin((t - i.SLAM) * 20)) * .14 * Math.max(0, 1 - (t - i.SLAM) / .3) : 0;
      this.rig.position.y = tx + 12 * (1 - s * s) + c;
      let l = 1 - z(L((t - i.END + .95) / .6));
      if (this.rig.visible = s > 0 && l > .01, this.frameMat.opacity = l, o(i.SLAM)) {
        a.audio.sfx(`frame_slam`), a.audio.boom(), a.audio.startSuperBed(6.5, `tariff`), a.flash(`rgba(255,214,120,0.5)`, 180), a.cam.shake(.5, .5), a.arena.cheer(1.5);
        for (let e of [-1, 0, 1]) this.v1.set(this.rig.position.x + e * Qb * .36, .05, -1.9999999999999998), a.fx.dust(this.v1, 2.4), a.fx.shockwave(this.v1, qb, .7, 3.4);
      }
      let u = t < i.SLAM ? .25 : Math.min(1, .5 + (t - i.SLAM) * 3) * (t < i.SLAM + .35 && Math.sin(t * 90) > .3 ? .55 : 1),
        d = t >= i.IMPACT ? Math.max(0, 1 - (t - i.IMPACT) / .4) : 0;
      this.screen.mat.color.setScalar(u * (1 + .5 * d)), this.screen.mat.opacity = l, this.screen.step(n, -.38), Yv(this.spill, .34 * u * l * (this.screen.broken ? Math.max(.35, 1 - (t - i.SMASH) / .5) : 1) * (s >= 1));
      let f = Math.floor(t * 14);
      this.bulbs.forEach((e, n) => {
        let r = this.screen.broken && t - i.SMASH > .25 + n * 7 % ix * .035,
          a = this.screen.broken ? Math.sin(t * 70 + n * 2.3) > 0 ? 1 : .15 : (n + f) % 3 == 0 ? 1 : .4;
        e.material.opacity = r || s < 1 ? 0 : a * l;
      });
      let p = t - i.SMASH,
        m = p >= 0 ? Math.max(0, 1 - p / .55) : 0;
      this.blast.material.opacity = m, this.blast.scale.setScalar(5 + 9 * R(L(p / .4))), Yv(this.backlight, p >= 0 ? (.5 + .5 * m) * l : 0), Yv(this.rays, p >= 0 ? (.3 + .55 * m) * l * (.85 + .15 * Math.sin(t * 23)) : 0), this.rays.rotation.z += n * .35;
    }
    stepBeams(t, n) {
      let r = e,
        i = n * L((t - r.SLAM - .1) / .3);
      this.beams.forEach((e, n) => {
        let a = Math.sin(t * (1.1 + n * .23) + n * 1.9) * .55,
          o = Math.atan2(this.hit.x - e.position.x, e.position.y - this.hit.y),
          s = R(L((t - r.IMPACT) / .3));
        e.rotation.z = a * (1 - s) + o * s, e.rotation.x = .16, Yv(e, i * (.17 + .05 * Math.sin(t * 9 + n)));
      });
    }
    punch() {
      let e = this.d,
        t = e.target,
        n = this.dir;
      this.punched = !0, this.shielded = !!this.interceptShield?.();
      let r = this.v1.set(t.x - n * .15, 1.35, .25);
      e.audio.superRelease(`tariff`), e.audio.boom(), e.audio.hit(1), e.flash(`rgba(255,244,214,0.95)`, 240), e.cam.shake(.9, .7), e.fx.hitSpark(r, 2, !1, n), e.fx.shockwave(r, qb, .7, 4.4, !0), e.fx.shockwave(r, Xb, .35, 2.4, !0), e.fx.shockwave(this.v2.set(t.x, .06, 0), qb, .8, 4), e.fx.dust(this.v2, 2.5), e.fx.particles.emit(r, {
        count: N ? 60 : 140,
        speed: 8,
        color: qb,
        life: .9,
        size: .11,
        gravity: 5,
        drag: 1.2
      }), e.fx.particles.emit(r, {
        count: N ? 24 : 60,
        speed: 6,
        color: Xb,
        life: .6,
        size: .07,
        gravity: 3,
        drag: 1.5,
        dir: this.v3.set(n, .5, -.6),
        spread: .9
      }), e.popup(`MASS ENTRY!`, this.v2.set(t.x, 2.8, .3), `#ffd23f`), e.arena.cheer(1.8), this.body.set(t.x, sx / 2, 0), this.landSuperHit(t.hp, n, 5, 7), !this.parried && (this.targetPose = this.shielded ? null : this.flungPose(this.t, t.char.id));
    }
    fly(t, n) {
      let r = e,
        i = this.d,
        a = i.target,
        o = this.dir,
        s = e => t >= e && n < e,
        c = Math.PI * 2;
      if (t < r.DROP) {
        let e = (t - r.IMPACT) / (r.SMASH - r.IMPACT),
          n = Math.min(e, 1.7);
        this.body.set(this.tgX + (this.hit.x - this.tgX) * n, sx / 2 + (this.hit.y - sx / 2) * n + .55 * Math.sin(Math.min(1, e) * Math.PI), ex * n), e > 1.7 && (this.body.y = 40);
        let s = Mg(-o) * (1 - R(L(e * 3)));
        this.targetTf = Nv(this.body, s, o * c * 1.25 * e, sx / 2), this.targetPose = this.flungPose(t, a.char.id), e < 1 && Math.random() < .7 && i.fx.particles.emit(this.body, {
          count: 2,
          speed: 1.5,
          color: qb,
          life: .5,
          size: .09,
          drag: 1.5
        });
      } else if (t < r.LAND) {
        let e = (t - r.DROP) / (r.LAND - r.DROP);
        this.body.set(this.landX, .3 + 8.5 * (1 - e * e), 0), this.targetTf = Nv(this.body, 0, -o * (Math.PI / 2 + c * (1 - e)), sx / 2), this.targetPose = this.flungPose(t, a.char.id);
      }
      if (s(r.SMASH) && (this.screen.shatter(this.hit.x - this.rig.position.x, this.hit.y - tx), i.audio.crateCrash(), i.audio.thunder(), i.audio.shimmer(1), i.audio.stopSuperBed(.4), i.flash(`rgba(255,248,224,0.9)`, 220), i.cam.shake(.8, .8), i.fx.shockwave(this.hit, Xb, .6, 6, !0), i.fx.shockwave(this.hit, qb, .9, 8, !0), i.fx.particles.emit(this.hit, {
        count: N ? 70 : 180,
        speed: 9,
        color: qb,
        life: 1.3,
        size: .1,
        gravity: 4,
        drag: 1,
        dir: this.v3.set(0, .3, 1),
        spread: 1.3
      }), i.fx.particles.emit(this.hit, {
        count: N ? 30 : 80,
        speed: 6,
        color: Xb,
        life: 1,
        size: .07,
        gravity: 3,
        drag: 1.2
      }), i.popup(`HOUSEFULL!`, this.v2.copy(this.hit).setY(this.hit.y + 1.4), `#ffffff`), i.arena.cheer(2)), s(r.DROP) && i.audio.whoosh(), t >= r.LAND) {
        this.landed = !0, this.targetTf = null, a.x = this.landX, this.layFlat(), this.targetPose = Ul(t, .05);
        let e = this.v1.set(this.landX, .06, 0);
        i.audio.thud(), i.audio.boom(), i.cam.shake(.6, .5), i.flash(`rgba(255,236,190,0.35)`, 120), i.fx.dust(e, 3.5), i.fx.shockwave(e, qb, .7, 3.6), i.fx.particles.emit(e, {
          count: N ? 24 : 50,
          speed: 5,
          color: Jb,
          life: .7,
          size: .09,
          gravity: 6,
          drag: 1.2,
          dir: Zb,
          spread: 1.2
        });
      }
    }
    stepFan(t, n, r) {
      let i = e,
        a = this.d,
        o = this.dir,
        s = e => t >= e && r < e,
        c = z(L((t - i.END + .6) / .25));
      if (this.fan.visible = t >= i.CUT && c < 1, !this.fan.visible) return;
      this.fan.scale.setScalar(1 - c);
      let l = t >= i.WIND && t < i.FLICK + .2;
      this.fanRate += ((l ? dx : 0) - this.fanRate) * Math.min(1, n * (l ? 6 : 2.5)), this.blades.rotation.x += this.fanRate * n, Yv(this.fanBlur, .32 * (this.fanRate / dx)), this.fanHead.rotation.y = (o > 0 ? 0 : Math.PI) + Math.sin(t * 1.6) * .18 * L((t - i.WIND) / .4), s(i.WIND - .05) && a.audio.sfx(`snap`, .5, .6), s(i.WIND) && a.audio.sfx(`winter_wind`, .6, 1), s(i.WIND + .35) && a.speech(`target`, `Yeh hawa sirf mujhe kyun lag rahi hai?!`);
      let u = this.fanRate / dx;
      if (!(u < .3)) {
        this.fanHead.getWorldPosition(this.v1);
        for (let e = 0; e < (N ? 1 : 2); e++) this.v2.set(this.v1.x + o * .2, this.v1.y + (Math.random() - .5) * .6, this.v1.z + (Math.random() - .5) * .6), a.fx.particles.emit(this.v2, {
          count: 1,
          speed: 11 * u,
          color: Xb,
          life: .45,
          size: .03,
          gravity: 0,
          drag: .2,
          dir: this.v3.set(o, .03, .12),
          spread: .08
        });
        t < i.FLICK + .2 && Math.random() < (N ? .4 : .8) && (this.v2.set(this.tgX - o * .6, .05 + Math.random() * .4, (Math.random() - .5) * .8), a.fx.particles.emit(this.v2, {
          count: 1,
          speed: 5 * u,
          color: Math.random() < .5 ? 14271386 : Xb,
          life: .6,
          size: .05,
          gravity: -.4,
          drag: .4,
          dir: this.v3.set(o, .35, 0),
          spread: .3
        }));
      }
    }
    stepTub(t, n) {
      let r = e,
        i = this.d,
        a = this.dir,
        o = e => t >= e && n < e,
        s = r.DROP + .08,
        c = L((t - r.END + .3) / .2);
      if (this.tub.visible = t >= s && c < 1, this.tub.visible) {
        if (t < r.TUB) {
          let e = L((t - s) / (r.TUB - s));
          this.tub.position.set(this.landX + a * .78, .17 + 9.5 * (1 - e * e), 0), this.tub.rotation.set(t * 7, 0, t * 5), Math.random() < (N ? .4 : .8) && i.fx.particles.emit(this.tub.position, {
            count: 1,
            speed: 1,
            color: Math.random() < .6 ? 16774876 : 16769162,
            life: .8,
            size: .06,
            gravity: 6,
            drag: .5
          });
        } else {
          let e = i.targetRig.headWorld(this.v1);
          this.axis.set(e.x - i.target.x, 0, e.z), this.axis.lengthSq() < 1e-4 && this.axis.set(a, 0, 0), this.axis.normalize(), this.tubQ.setFromUnitVectors(Zb, this.v2.copy(this.axis).negate()), this.tub.quaternion.copy(this.tubQ), this.tub.position.copy(e).addScaledVector(this.axis, .1), this.tub.scale.setScalar(1 - c);
        }
        o(r.TUB) && (i.audio.sfx(`plop`, 1, .75), i.audio.sfx(`slap`, .4, .7), i.cam.shake(.1, .15), i.fx.particles.emit(this.tub.position, {
          count: N ? 24 : 50,
          speed: 3.2,
          color: 16774876,
          life: .9,
          size: .06,
          gravity: 7,
          drag: .8,
          dir: Zb,
          spread: 1.4
        }), i.fx.particles.emit(this.tub.position, {
          count: N ? 10 : 20,
          speed: 2.6,
          color: 16769162,
          life: .9,
          size: .06,
          gravity: 7,
          drag: .8,
          dir: Zb,
          spread: 1.4
        })), o(r.TUB + .25) && i.speech(`target`, `Ticket refund karo!`);
      }
    }
    stepCamera(t, n) {
      let r = e,
        i = this.d,
        a = i.caster,
        o = i.target,
        s = this.dir,
        {
          look: c,
          pos: l
        } = this,
        u = this.rig.position.x,
        d = e => t >= e && n < e,
        f = (a.x + this.tgX) / 2;
      if (t < r.CUT) c.set(a.x + s * .25, .85, 0), l.set(a.x + s * 2.2, .8, 4.7), i.cam.set(l, c, t < .15 ? 10 : 4, 44);else if (t < r.WALK + .55) c.set(u, .9, ex), l.set(u - s * .6, .9, 9.4 - .5 * L((t - r.SLAM) / .9)), i.cam.set(l, c, 5, 52), d(r.CUT) && i.cam.snap(!0);else if (t < r.WALK + 1) c.set(a.x - s * .1, 1.5, -.4), l.set(a.x + s * 2.3, .4, 2.3), i.cam.set(l, c, 6, 54), d(r.WALK + .55) && i.cam.snap(!0);else if (t < r.FLICK) {
        let e = L((t - r.WALK - 1) / (r.FLICK - r.WALK - 1));
        c.set(f + s * .2, 1.45, -.3), l.set(f - s * .4, 1.25, 6.2 - 1.3 * e), i.cam.set(l, c, 6, 48), d(r.WALK + 1) && i.cam.snap(!0);
      } else t < r.PUNCH - .04 ? (c.set(a.x + s * .5, 1.5, 0), l.set(a.x + s * 1.5, 1.45, 2.3), i.cam.set(l, c, 7, 40), d(r.FLICK) && i.cam.snap(!0)) : t < r.IMPACT + .12 ? (c.set(f + s * .35, 1.35, 0), l.set(f + s * .1, 1, 3.7), i.cam.set(l, c, 8, 48), d(r.PUNCH - .04) && i.cam.snap(!0)) : t < r.SMASH - .06 ? (c.set((this.body.x + u) / 2, Math.min(this.body.y, 3.2), this.body.z * .8), l.set(this.tgX - s * 2.9, 1.5, 6), i.cam.set(l, c, 8, 52)) : t < r.DROP + .12 ? (c.set((this.hit.x + u) / 2, 2.5, ex), l.set((this.hit.x + u) / 2, 1.5, 7.2), i.cam.set(l, c, 6, 52), d(r.SMASH - .06) && i.cam.snap(!0)) : t < r.TUB - .15 || this.shielded ? (c.set((a.x + o.x) / 2 + s * .4, 1.25, 0), l.set((a.x + o.x) / 2, 1.9, 7.6), i.cam.set(l, c, 3, 46)) : (c.set(o.x + s * .1, .65, 0), l.set((a.x + o.x) / 2 + s * .4, 1.35, 4.6), i.cam.set(l, c, 3, 44));
    }
    dispose() {
      let e = this.d;
      e.audio.stopSuperBed(.3), e.arena.setMood(0), e.scene.remove(this.root);
      let t = new Set();
      this.root.traverse(e => {
        let n = e;
        n.geometry && n.geometry.dispose();
        let r = n.material;
        r && (Array.isArray(r) ? r : [r]).forEach(e => t.add(e));
      });
      for (let e of t) {
        let t = e.map;
        t && !t.userData.shared && t.dispose(), e.dispose();
      }
    }
  };
k(xx, `SNAP`, .6), k(xx, `CUT`, .78), k(xx, `SLAM`, 1), k(xx, `WALK`, 1.35), k(xx, `WIND`, 1.8), k(xx, `FLICK`, 2.72), k(xx, `PUNCH`, 3.27), k(xx, `IMPACT`, 3.59), k(xx, `SMASH`, 4.09), k(xx, `DROP`, 4.82), k(xx, `LAND`, 5.27), k(xx, `TUB`, 5.42), k(xx, `END`, 6.67);
var Sx = 16763196,
  Cx = 3828735,
  wx = 16742938,
  Tx = 16760896,
  Ex = 12728840,
  Dx = 2762276,
  Ox = 16777215,
  kx = new O(0, 1, 0),
  Ax = 3.5,
  jx = 2.1,
  Mx = 2.95,
  Nx = -1.1,
  Px = 1.8,
  Fx = N ? 7 : 12,
  Ix = N ? 5 : 9,
  Lx = [`TUM`, `SIRF TUM`, `TUM HI TUM`, `UPAR KE SAARE`],
  Rx = `AAJ SANSAD MEIN MAAR KAUN KHAAYEGA?`,
  zx = 3,
  Bx = e => `bold ${e}px Impact, "Arial Black", sans-serif`;
function Vx(e, t) {
  if (typeof document > `u`) return null;
  let n = document.createElement(`canvas`);
  n.width = e, n.height = t;
  let r = n.getContext(`2d`);
  if (!r) return null;
  let i = new fe(n);
  return i.colorSpace = Le, i.anisotropy = 4, {
    g: r,
    tex: i
  };
}
function Hx() {
  let e = Vx(128, 128);
  if (!e) return null;
  let t = e.g.createRadialGradient(64, 64, 2, 64, 64, 64);
  return t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.45, `rgba(255,255,255,0.45)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.g.fillStyle = t, e.g.fillRect(0, 0, 128, 128), e.tex.needsUpdate = !0, e.tex;
}
function Ux() {
  let e = Vx(32, 128);
  if (!e) return null;
  let t = e.g,
    n = t.createLinearGradient(0, 128, 0, 0);
  n.addColorStop(0, `rgba(255,255,255,1)`), n.addColorStop(.5, `rgba(255,255,255,0.4)`), n.addColorStop(1, `rgba(255,255,255,0)`), t.fillStyle = n, t.fillRect(0, 0, 32, 128), t.globalCompositeOperation = `destination-in`;
  let r = t.createLinearGradient(0, 0, 32, 0);
  return r.addColorStop(0, `rgba(255,255,255,0)`), r.addColorStop(.5, `rgba(255,255,255,1)`), r.addColorStop(1, `rgba(255,255,255,0)`), t.fillStyle = r, t.fillRect(0, 0, 32, 128), e.tex.needsUpdate = !0, e.tex;
}
function Wx() {
  let e = Vx(64, 128);
  if (!e) return null;
  let t = e.g,
    n = t.createLinearGradient(0, 128, 0, 0);
  return n.addColorStop(0, `rgba(255,240,190,1)`), n.addColorStop(.3, `rgba(255,170,50,0.95)`), n.addColorStop(.65, `rgba(230,70,10,0.6)`), n.addColorStop(1, `rgba(120,20,0,0)`), t.fillStyle = n, t.beginPath(), t.moveTo(32, 0), t.bezierCurveTo(52, 40, 64, 80, 54, 112), t.quadraticCurveTo(32, 132, 10, 112), t.bezierCurveTo(0, 80, 12, 40, 32, 0), t.fill(), e.tex.needsUpdate = !0, e.tex;
}
var Gx = (e, t, n, r, i, a) => {
    e.beginPath(), e.moveTo(t + a, n), e.arcTo(t + r, n, t + r, n + i, a), e.arcTo(t + r, n + i, t, n + i, a), e.arcTo(t, n + i, t, n, a), e.arcTo(t, n, t + r, n, a), e.closePath();
  },
  Kx = class e {
    constructor() {
      k(this, `mesh`, void 0), k(this, `mat`, void 0), k(this, `c`, Vx(1024, 620)), k(this, `last`, ``), this.mat = new h({
        map: this.c?.tex ?? null,
        color: this.c ? Ox : 1714794,
        transparent: !0,
        opacity: 0,
        side: 2,
        depthWrite: !1
      }), this.mesh = new C(new S(Ax, jx), this.mat), this.mesh.renderOrder = 3, this.draw({
        lit: -1,
        locked: !1,
        gone: !1,
        clock: 3,
        burnt: 0
      });
    }
    optionAt(t, n) {
      let [r, i] = e.box(t);
      return n.set(((r + 210) / 1024 - .5) * Ax, (.5 - (i + 40) / 620) * jx, 0);
    }
    static box(e) {
      return [e % 2 ? 532 : 72, e < 2 ? 380 : 490];
    }
    draw(t) {
      let n = `${t.lit}|${t.locked}|${t.gone}|${Math.ceil(t.clock)}|${Math.round(t.burnt * 4)}`;
      if (!this.c || n === this.last) return;
      this.last = n;
      let r = this.c.g,
        i = 1024;
      r.clearRect(0, 0, i, 620);
      let a = r.createLinearGradient(0, 0, 0, 620);
      a.addColorStop(0, `#0b1240`), a.addColorStop(1, `#060a24`), r.fillStyle = a, Gx(r, 6, 6, 1012, 608, 28), r.fill(), r.lineWidth = 6, r.strokeStyle = `#ffc93c`, r.stroke(), r.textAlign = `center`, r.textBaseline = `middle`, r.fillStyle = `#ffc93c`, r.font = Bx(46), r.fillText(`₹ 1 CRORE KA SAWAAL`, i / 2, 62), r.lineWidth = 12, r.strokeStyle = `rgba(255,255,255,0.15)`, r.beginPath(), r.arc(512, 150, 44, 0, Math.PI * 2), r.stroke(), r.strokeStyle = t.clock <= 1 ? `#ff5a3c` : `#5fd4ff`, r.beginPath(), r.arc(512, 150, 44, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * L(t.clock / 3)), r.stroke(), r.fillStyle = qx, r.font = Bx(50), r.fillText(String(Math.max(0, Math.ceil(t.clock))), 512, 152);
      let o = (e, t, n, i, a) => {
        Gx(r, e, t, n, i, i / 2), r.fillStyle = a, r.fill(), r.lineWidth = 4, r.strokeStyle = `#c9d6ff`, r.stroke();
      };
      o(60, 222, 904, 110, `#13207a`), r.fillStyle = qx, r.font = Bx(44);
      let s = Math.min(1, 854 / r.measureText(Rx).width);
      if (r.save(), r.translate(i / 2, 279), r.scale(s, 1), r.fillText(Rx, 0, 0), r.restore(), Lx.forEach((n, i) => {
        if (t.gone && i === zx) {
          Gx(r, e.box(i)[0], e.box(i)[1], 420, 80, 40), r.fillStyle = `rgba(0,0,0,0.6)`, r.fill();
          return;
        }
        let [a, s] = e.box(i),
          c = t.locked && i === zx ? `#ff9d1a` : t.lit === i ? `#3a6bff` : `#13207a`;
        o(a, s, 420, 80, c), r.textAlign = `left`, r.fillStyle = `#ffc93c`, r.font = Bx(38), r.fillText(`${`ABCD`[i]}:`, a + 34, s + 42), r.fillStyle = t.locked && i === zx ? `#1a0c00` : qx, r.fillText(n, a + 92, s + 42), r.textAlign = `center`;
      }), t.burnt > 0) {
        let e = r.createLinearGradient(0, 620, 0, 0);
        e.addColorStop(0, `rgba(20,8,2,${.85 * t.burnt})`), e.addColorStop(L(.3 + .6 * t.burnt), `rgba(60,20,4,${.5 * t.burnt})`), e.addColorStop(1, `rgba(0,0,0,0)`), r.fillStyle = e, r.fillRect(0, 0, i, 620);
      }
      this.c.tex.needsUpdate = !0;
    }
  },
  qx = `#ffffff`;
function Jx() {
  let e = Vx(512, 100);
  if (!e) return null;
  let t = e.g;
  return Gx(t, 4, 4, 504, 92, 46), t.fillStyle = `#ff9d1a`, t.fill(), t.lineWidth = 6, t.strokeStyle = `#fff1c4`, t.stroke(), t.textAlign = `left`, t.textBaseline = `middle`, t.font = Bx(46), t.fillStyle = `#1a0c00`, t.fillText(`D:  ${Lx[zx]}`, 44, 52), e.tex.needsUpdate = !0, e.tex;
}
var Yx = (e, t) => new h({
  map: e,
  color: t,
  transparent: !0,
  opacity: 0,
  blending: 2,
  depthWrite: !1,
  side: 2
});
function Xx(e, t) {
  let n = new Ce(new ze({
    map: e,
    color: t,
    transparent: !0,
    opacity: 0,
    blending: 2,
    depthWrite: !1
  }));
  return n.center.set(.5, .05), n;
}
var Zx = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `dir`, void 0), k(this, `casterX`, void 0), k(this, `tgX`, void 0), k(this, `landX`, void 0), k(this, `sky`, void 0), k(this, `spot`, void 0), k(this, `pool`, void 0), k(this, `ring`, void 0), k(this, `board`, new Kx()), k(this, `boardRig`, new x()), k(this, `boardFrame`, void 0), k(this, `boardGlow`, void 0), k(this, `answer`, void 0), k(this, `boardFlames`, []), k(this, `wall`, new x()), k(this, `wallFlames`, []), k(this, `wallGlow`, void 0), k(this, `scorch`, void 0), k(this, `ember`, void 0), k(this, `coatFlame`, void 0), k(this, `lines`, new Uv(16767392)), k(this, `answerFrom`, new O()), k(this, `emberFrom`, new O()), k(this, `coat`, new O()), k(this, `body`, new O()), k(this, `look`, new O()), k(this, `pos`, new O()), k(this, `burned`, !1), k(this, `shielded`, !1), k(this, `landed`, !1), k(this, `pats`, 0), k(this, `hops`, 0), k(this, `wallX`, 0);
    let n = t.caster,
      r = t.target,
      i = n.facing;
    this.dir = i, t.scene.add(this.root);
    let a = j - .7,
      o = e => Math.max(-a, Math.min(a, e)),
      s = Math.max(2.4, Math.min(3.2, Math.abs(r.x - n.x)));
    this.casterX = o(r.x - i * s), this.tgX = Math.abs(r.x - this.casterX) < s - .001 ? o(this.casterX + i * s) : r.x, this.landX = Math.max(-j + .9, Math.min(j - .9, this.tgX + i * 2.1)), this.wallX = this.casterX;
    let c = Hx(),
      l = Ux(),
      u = Wx();
    this.sky = new C(new w(120, 32, 16), new h({
      color: 329750,
      transparent: !0,
      opacity: 0,
      side: 1,
      depthWrite: !1,
      fog: !1
    })), this.sky.position.set(0, -10, 0), this.root.add(this.sky);
    let d = new we();
    d.setAttribute(`position`, new Ee(new Float32Array([-.2, 8.5, 0, .2, 8.5, 0, 1.05, 0, 0, -1.05, 0, 0]), 3)), d.setAttribute(`uv`, new Ee(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)), d.setIndex([0, 2, 1, 0, 3, 2]), this.spot = new C(d, Yx(l, 12571903));
    let f = new S(1, 1);
    f.rotateX(-Math.PI / 2), this.pool = new C(f, Yx(c, 12571903)), this.pool.scale.set(2.4, 1, 1.8);
    let p = new he(.62, .72, 48);
    p.rotateX(-Math.PI / 2), this.ring = new C(p, Yx(null, Cx)), this.root.add(this.spot, this.pool, this.ring), this.boardRig.visible = !1;
    let m = new C(new T(3.64, 2.24, .08), new h({
      color: 6966544,
      transparent: !0,
      opacity: 0
    }));
    m.position.z = -.06, this.boardFrame = m, this.boardGlow = M(Cx, 5.5, 0), this.boardGlow.position.z = -.3, this.boardRig.add(this.boardGlow, m, this.board.mesh);
    for (let e = 0; e < Fx; e++) {
      let t = Xx(u, e % 3 == 0 ? Tx : e % 3 == 1 ? wx : Ex),
        n = e / (Fx - 1) * 5.390000000000001;
      n < jx * .45 ? t.position.set(-3.5 / 2, -2.1 / 2 + n, .1) : n < 4.445 ? t.position.set(-3.5 / 2 + (n - jx * .45), -2.1 / 2, .1) : t.position.set(Ax / 2, -2.1 / 2 + (n - jx * .45 - Ax), .1), t.userData = {
        ph: e * 1.9,
        base: t.position.clone()
      }, t.renderOrder = 5, this.boardRig.add(t), this.boardFlames.push(t);
    }
    this.root.add(this.boardRig), this.answer = new C(new S(1.5, .3), new h({
      map: Jx(),
      color: Ox,
      transparent: !0,
      side: 2,
      depthWrite: !1
    })), this.answer.renderOrder = 5, this.answer.visible = !1, this.root.add(this.answer);
    for (let e = 0; e < Ix; e++) {
      let t = Xx(u, e % 3 == 0 ? Tx : e % 3 == 1 ? wx : Ex);
      t.userData = {
        ph: e * 2.3,
        z: (e / (Ix - 1) - .5) * 1.9,
        lag: e % 3 * .12
      }, t.renderOrder = 5, this.wall.add(t), this.wallFlames.push(t);
    }
    this.wallGlow = M(wx, 4.5, 0), this.wallGlow.position.y = .9, this.wall.add(this.wallGlow), this.wall.visible = !1, this.root.add(this.wall), this.scorch = new C(f.clone(), Yx(c, wx)), this.scorch.scale.set(3.2, 1, 2.4), this.root.add(this.scorch), this.ember = M(Tx, .22, 0), this.ember.renderOrder = 6, this.ember.material.depthTest = !1, this.coatFlame = Xx(u, Tx), this.coatFlame.renderOrder = 6, this.coatFlame.material.depthTest = !1, this.root.add(this.ember, this.coatFlame, this.lines.mesh), t.audio.drumroll(e.BOARD + .3);
  }
  hostPose(e) {
    return F(V(e, `amitabh`), {
      rootY: -.01,
      hipsT: -.08,
      hipsF: 0,
      spineT: 0,
      spineF: 0,
      chestF: -.06,
      headF: -.04,
      headT: .05,
      headS: 0,
      lShF: -.35,
      lShO: .2,
      lShT: .3,
      lEl: 1.5,
      lHand: .2,
      rShF: .1,
      rShO: .18,
      rShT: 0,
      rEl: .3,
      rHand: .4,
      ...B(-.01, .08, -.1)
    });
  }
  askPose(e) {
    return F(this.hostPose(e), {
      rShF: 1.25,
      rShO: .7,
      rShT: -.3,
      rEl: .45,
      rHand: 1,
      rWf: -.3,
      headT: .2
    });
  }
  lockPose(e) {
    return F(this.hostPose(e), {
      rShF: 1.9,
      rShO: .15,
      rShT: 0,
      rEl: .15,
      rHand: 0,
      chestF: -.12,
      headF: -.1,
      headT: -.1
    });
  }
  proudPose(e) {
    return F(this.hostPose(e), {
      chestF: -.12,
      headF: -.12,
      headT: .15,
      lShF: .55,
      lShO: .25,
      lShT: .6,
      lEl: 2,
      lHand: 0,
      rShF: .55,
      rShO: .25,
      rShT: .6,
      rEl: 2,
      rHand: 0
    });
  }
  lookPose(e, t) {
    return I(this.proudPose(e), F(this.proudPose(e), {
      headF: .95,
      headT: -.25,
      headS: -.12,
      chestF: .22,
      spineF: .14,
      spineT: -.1
    }), z(t));
  }
  jumpPose(e) {
    let t = Math.sin(e * 30);
    return F(this.hostPose(e), {
      rootY: 0,
      spineF: -.1,
      chestF: -.15,
      headF: -.3,
      headT: .2,
      lShF: 2.5 + t * .3,
      lShO: .7,
      lEl: .5,
      lHand: 1,
      rShF: 2.5 - t * .3,
      rShO: .7,
      rEl: .5,
      rHand: 1,
      lThF: 1.1,
      lKn: 1.7,
      lAnk: -.4,
      rThF: .7,
      rKn: 1.3,
      rAnk: -.3
    });
  }
  hopPose(e) {
    let t = Math.sin(e * 34);
    return F(this.hostPose(e), {
      spineF: .18,
      chestF: .06,
      headF: .45,
      headT: .1,
      hipsT: -.1,
      rShF: .3 + t * .25,
      rShO: .42,
      rShT: .2,
      rEl: 1.3 - t * .3,
      rHand: 1,
      lShF: 1.6,
      lShO: 1,
      lEl: .6,
      lHand: 1,
      ...B(-.03, .05, -.05, 0, .32),
      rThF: 1.2,
      rKn: 1.9,
      rAnk: -.5
    });
  }
  fixPose(e, t) {
    let n = F(this.hostPose(e), {
        rShF: 1.85,
        rShO: .15,
        rShT: .35,
        rEl: 2.55,
        rHand: .3,
        headF: -.05,
        headT: .3
      }),
      r = F(this.hostPose(e), {
        lShF: .45,
        lShO: .1,
        lShT: .7,
        lEl: 1.8,
        lHand: 1,
        rShF: .15,
        rShO: .15,
        headF: .15,
        headT: .35
      });
    return t < .5 ? I(this.proudPose(e), n, R(t / .25)) : I(n, r, z(L((t - .5) / .25)));
  }
  seatPose(e, t) {
    return F(Kl(e, t), {
      spineF: -.12,
      headT: Math.sin(e * 7) * .35,
      headF: -.05,
      lShF: .15,
      lShO: .08,
      lEl: .2,
      lHand: 1,
      rShF: .15,
      rShO: .08,
      rEl: .2,
      rHand: 1
    });
  }
  bonkPose(e, t) {
    return F(Kl(e, t), {
      rootY: -.18,
      spineF: .3,
      headF: .35,
      headT: Math.sin(e * 9) * .25,
      lShF: 2.4,
      lShO: .5,
      lEl: 2.2,
      lHand: 1,
      rShF: 2.4,
      rShO: .5,
      rEl: 2.2,
      rHand: 1,
      ...B(-.18, .12, -.12)
    });
  }
  dreadPose(e, t) {
    return F(Kl(e, t), {
      rootY: -.04,
      spineF: -.35,
      headF: -.2,
      lShF: 1.4,
      lShO: .3,
      lEl: 1.9,
      lHand: 1,
      rShF: 1.2,
      rShO: .35,
      rEl: 2.1,
      rHand: 1,
      ...B(-.04, .22, -.24)
    });
  }
  flungPose(e, t) {
    let n = Math.sin(e * 14);
    return F(Kl(e, t), {
      rootY: 0,
      spineF: -.35,
      headF: -.4,
      headT: Math.sin(e * 6) * .3,
      lShF: 2.3 + n * .4,
      lShO: .9,
      lEl: .4,
      lHand: 1,
      rShF: 2.3 - n * .4,
      rShO: .9,
      rEl: .4,
      rHand: 1,
      lThF: .6 + n * .5,
      lKn: .8 - n * .4,
      lAnk: 0,
      rThF: .6 - n * .5,
      rKn: .8 + n * .4,
      rAnk: 0
    });
  }
  step(t) {
    let n = e,
      r = this.d,
      i = this.t;
    this.advance(t, 0);
    let a = this.t,
      o = r.caster,
      s = r.target,
      c = e => a >= e && i < e;
    this.timeScale = Math.min(jv(a, n.SLAM - .08, n.SLAM + .06, .35), jv(a, n.RELEASE - .1, n.RELEASE + .15, .55), jv(a, n.IMPACT - .15, n.IMPACT + .12, .2));
    let l = R(L(a / .35)) * (1 - z(L((a - n.END + .8) / .7)));
    r.arena.setMood(l * .8), this.sky.material.opacity = .9 * l;
    let u = l * L((a - .15) / .15) * (1 - z(L((a - n.IMPACT) / .4)));
    if (this.spot.position.set(s.x, 0, -.5), Yv(this.spot, .42 * u * (.92 + .08 * Math.sin(a * 27))), this.pool.position.set(s.x, .03, 0), Yv(this.pool, .4 * u), this.ring.position.set(s.x, .035, 0), this.ring.scale.setScalar(1 + .06 * Math.sin(a * 6)), Yv(this.ring, .7 * u), c(.15) && r.speech(`caster`, `Agla sawaal... aapke liye.`), c(n.CUT) && (o.x = this.casterX, s.x = this.tgX), this.stepBoard(a, t, i), this.stepWall(a, t, i), this.stepCaster(a, i), this.burned) !this.shielded && !this.landed && this.fly(a, i);else if (this.targetPose = a < n.SLAM ? this.seatPose(a, s.char.id) : a < n.IGNITE + .2 ? this.bonkPose(a, s.char.id) : I(this.bonkPose(a, s.char.id), this.dreadPose(a, s.char.id), R(L((a - n.IGNITE - .2) / .25))), this.settleTarget(t), a >= n.IMPACT && this.burn(), this.done) return;
    a > n.BOARD && a < n.SLAM && Math.random() < (N ? .15 : .3) && (r.targetRig.headWorld(this.v1), r.fx.particles.emit(this.v1.add(this.v2.set((Math.random() - .5) * .25, .05, .12)), {
      count: 1,
      speed: .6,
      color: 12576511,
      life: .6,
      size: .05,
      gravity: 6,
      drag: .5
    }));
    let d = Math.max(a >= n.SLAM - .1 ? Math.max(0, 1 - (a - n.SLAM) / .3) * .6 : 0, a >= n.RELEASE ? Math.max(0, 1 - (a - n.IMPACT) / .35) * +(a < n.IMPACT + .35) : 0);
    this.lines.set(d * .85), this.stepCamera(a, i), a >= n.END && (r.arena.setMood(0), o.y = 0, this.casterClip = null, this.timeScale = 1, this.done = !0);
  }
  stepBoard(t, n, r) {
    let i = e,
      a = this.d,
      o = a.target,
      s = e => t >= e && r < e,
      c = R(L((t - i.BOARD) / .3)),
      l = t > i.BOARD + .3 ? Math.sin((t - i.BOARD - .3) * 18) * .06 * Math.max(0, 1 - (t - i.BOARD - .3) / .35) : 0,
      u = 1 - z(L((t - i.END + 1) / .6));
    this.boardRig.visible = t >= i.BOARD && u > .01, this.boardRig.position.set(this.tgX, Mx + 5 * (1 - c) + l, Nx), this.board.mat.opacity = c * u, this.boardFrame.material.opacity = c * u, this.boardGlow.material.opacity = .35 * c * u * (this.burnLevel(t) > 0 ? .3 : 1), s(i.BOARD + .3) && (a.audio.stampSlam(), a.audio.startSuperBed(5.2, `tariff`), a.cam.shake(.25, .3), a.fx.shockwave(this.v1.set(this.tgX, Mx, -.9000000000000001), Cx, .5, 2.6, !0)), s(i.BOARD + .45) && a.speech(`target`, `Main?! Maine toh buzzer dabaya hi nahi!`);
    let d = Math.floor((t - i.TICK) / .25),
      f = t >= i.TICK && t < i.LOCK ? d % 4 : -1;
    t >= i.TICK && t < i.LOCK && Math.floor((r - i.TICK) / .25) < d && a.audio.sfx(`tick`, .9, 1 + d % 4 * .04);
    let p = 3 * (1 - L((t - i.TICK) / (i.LOCK - i.TICK))),
      m = t >= i.LOCK,
      h = t >= i.LOCK + .18;
    if (this.board.draw({
      lit: f,
      locked: m,
      gone: h,
      clock: p,
      burnt: this.burnLevel(t)
    }), s(i.LOCK - .25) && a.speech(`caster`, `Option D... LOCK!`), s(i.LOCK) && (a.audio.stampSlam(), a.audio.eyeZing(), a.flash(`rgba(255,170,60,0.35)`, 120), this.board.optionAt(zx, this.v1).add(this.boardRig.position), a.fx.shockwave(this.v1, 16751898, .4, 1.6, !0), a.popup(`LOCK!`, this.v2.set(this.tgX, 4.300000000000001, -.7000000000000001), `#ff9d1a`)), s(i.LOCK + .18) && this.board.optionAt(zx, this.answerFrom).add(this.boardRig.position).setZ(-.9500000000000001), this.answer.visible = t >= i.LOCK + .18 && t < i.SLAM + .3, this.answer.visible) {
      let e = a.targetRig.headWorld(this.v1).add(this.v2.set(0, .28, 0)),
        n = L((t - i.LOCK - .18) / (i.SLAM - i.LOCK - .18)),
        r = n * n;
      this.answer.position.lerpVectors(this.answerFrom, e, r), this.answer.position.y += Math.sin(n * Math.PI) * .6, this.answer.rotation.set(-Math.PI / 2 * z(L((n - .4) / .6)), 0, Math.sin(n * Math.PI) * .4 * this.dir);
      let o = t > i.SLAM ? 1 - L((t - i.SLAM) / .3) : 1;
      this.answer.scale.set(o, o, o), this.answer.material.opacity = o;
    }
    if (s(i.SLAM)) {
      a.audio.stampSlam(), a.audio.sfx(`boing`, .55, .9), a.audio.hit(.6), a.cam.shake(.45, .35), a.flash(`rgba(255,220,160,0.35)`, 110);
      let e = a.targetRig.headWorld(this.v1);
      a.fx.shockwave(e, 16751898, .35, 1.5, !0), a.fx.particles.emit(e, {
        count: N ? 14 : 30,
        speed: 3,
        color: Sx,
        life: .5,
        size: .07,
        gravity: 4,
        drag: 1.5
      }), a.popup(`DHAP!`, this.v2.set(o.x, 2.6, .4), `#ffffff`);
    }
    s(i.SLAM + .25) && a.speech(`target`, `Aah! Yeh kaunsa format hai?!`);
    let g = this.burnLevel(t) * u;
    this.boardFlames.forEach((e, n) => {
      let r = e.userData,
        i = .75 + Math.sin(t * (11 + n) + r.ph) * .2 + Math.random() * .12,
        a = (.7 + n % 3 * .3) * i * g;
      e.scale.set(Math.max(.001, a * .6), Math.max(.001, a), 1), e.position.set(r.base.x + Math.sin(t * 3 + r.ph) * .04, r.base.y - .1, r.base.z), e.material.opacity = .9 * g;
    }), s(i.IGNITE) && (a.audio.sfx(`whoom`, 1, .9), a.audio.sfx(`big_blast`, .6, 1.1), a.audio.boom(), a.flash(`rgba(255,150,40,0.55)`, 200), a.cam.shake(.5, .5), this.v1.set(this.tgX, Mx - jx / 2, -.9000000000000001), a.fx.particles.emit(this.v1, {
      count: N ? 50 : 120,
      speed: 6,
      color: wx,
      life: .8,
      size: .3,
      gravity: -2,
      drag: 1.4,
      jitter: .5
    }), a.popup(`JACKPOT!`, this.v2.set(this.tgX, 4.300000000000001, -.7000000000000001), `#ff7a1a`), a.arena.cheer(1.6)), s(i.IGNITE + .12) && a.speech(`caster`, `Ab dekhiye... garma-garam inaam!`), g > .05 && Math.random() < n * (N ? 30 : 60) && (this.v1.set(this.tgX + (Math.random() - .5) * Ax, Mx - jx / 2 + Math.random() * .4, -.9500000000000001), a.fx.particles.emit(this.v1, {
      count: 1,
      speed: 1.4,
      color: Math.random() < .5 ? Tx : wx,
      life: .6,
      size: .12,
      gravity: -3,
      drag: 1,
      jitter: .2
    }), Math.random() < .3 && a.fx.particles.emit(this.v1.setY(4.2), {
      count: 1,
      speed: .6,
      color: Dx,
      life: 1.4,
      size: .5,
      gravity: -1.2,
      drag: 1
    }));
  }
  burnLevel(t) {
    let n = e;
    return t < n.IGNITE ? 0 : R(L((t - n.IGNITE) / .25)) * (1 - .6 * L((t - n.LAND) / 2));
  }
  stepWall(t, n, r) {
    let i = e,
      a = this.d,
      o = this.dir,
      s = e => t >= e && r < e,
      c = this.casterX + o * .55,
      l = this.tgX + o * .25,
      u = (t - i.RELEASE) / (i.IMPACT - i.RELEASE),
      d = t < i.RELEASE ? 0 : R(L(u * 2.5)) * (1 - z(L((t - i.IMPACT - .25) / .45)));
    this.wall.visible = d > .01, t >= i.RELEASE && (this.wallX = u < 1 ? c + (l - c) * u : l + o * .9 * R(L((t - i.IMPACT) / .6))), this.wall.position.set(this.wallX, 0, 0), this.wallFlames.forEach((e, n) => {
      let r = e.userData,
        i = .8 + Math.sin(t * (14 + n) + r.ph) * .18 + Math.random() * .12,
        a = (1.3 + n % 3 * .35) * i * d * (1 - .35 * Math.abs(r.z));
      e.scale.set(Math.max(.001, a * .7), Math.max(.001, a), 1), e.position.set(-o * r.lag, 0, r.z), e.material.opacity = .95 * d;
    }), this.wallGlow.material.opacity = .45 * d * (.85 + Math.random() * .15), this.scorch.position.set((this.casterX + this.wallX) / 2, .02, 0), this.scorch.scale.set(Math.max(.5, Math.abs(this.wallX - this.casterX)) + 1, 1, 2.2), Yv(this.scorch, t < i.RELEASE ? 0 : .32 * (1 - L((t - i.LAND) / 2.5)) * (1 - L((t - i.END + .8) / .6))), s(i.RELEASE) && (a.audio.superRelease(`tariff`), a.audio.sfx(`whoom`, 1, 1.15), a.flash(`rgba(255,140,40,0.45)`, 160), a.cam.shake(.6, .6), a.casterRig.handWorld(`r`, this.v1), a.fx.shockwave(this.v1, Tx, .4, 2.2, !0), a.fx.particles.emit(this.v1, {
      count: N ? 30 : 70,
      speed: 6,
      color: Tx,
      life: .6,
      size: .2,
      gravity: -1,
      drag: 1.5,
      dir: this.v3.set(o, .1, 0),
      spread: .6
    })), d > .05 && (Math.random() < n * (N ? 50 : 110) && (this.v1.set(this.wallX + (Math.random() - .5) * .4, .15 + Math.random() * 1.2, (Math.random() - .5) * 1.8), a.fx.particles.emit(this.v1, {
      count: 1,
      speed: 1.6,
      color: Math.random() < .5 ? Tx : wx,
      life: .5,
      size: .22,
      gravity: -4,
      drag: 1.2,
      jitter: .3
    })), Math.random() < n * (N ? 8 : 16) && (this.v1.set(this.wallX - o * .3, 1.6 + Math.random() * .4, (Math.random() - .5) * 1.4), a.fx.particles.emit(this.v1, {
      count: 1,
      speed: .7,
      color: Dx,
      life: 1.5,
      size: .7,
      gravity: -1.2,
      drag: 1
    })));
  }
  stepCaster(t, n) {
    let r = e,
      i = this.d,
      a = i.caster,
      o = this.dir,
      s = e => t >= e && n < e;
    if (a.facing = o, a.y = 0, t < r.BOARD) {
      this.casterClip = null;
      let e = R(L((t - .1) / .3));
      this.casterPose = I(this.hostPose(t), this.askPose(t), e);
    } else if (t < r.LOCK - .3) this.casterClip = null, this.casterPose = I(this.askPose(t), this.hostPose(t), z(L((t - r.BOARD - .4) / .4)));else if (t < r.IGNITE) {
      this.casterClip = null;
      let e = R(L((t - r.LOCK + .3) / .2)) * (1 - z(L((t - r.SLAM - .1) / .3)));
      this.casterPose = I(this.hostPose(t), this.lockPose(t), e);
    } else if (t < r.WIND) this.casterClip = null, this.casterPose = this.askPose(t);else if (t < r.RELEASE + .55) {
      let e = L((t - r.WIND) / (r.RELEASE - r.WIND)),
        n = L((t - r.RELEASE) / .55);
      this.casterClip = {
        name: `palm`,
        time: t < r.RELEASE ? .85 + .55 * e * e : 1.4 + .5 * R(n),
        fade: .12
      }, this.casterPose = this.proudPose(t);
    } else if (t < r.ON_COAT) this.casterClip = null, this.casterPose = I(this.askPose(t), this.proudPose(t), z(L((t - r.RELEASE - .55) / .35)));else if (t < r.JUMP) this.casterClip = null, this.casterPose = this.lookPose(t, L((t - r.ON_COAT - .08) / .3));else if (t < r.HOP) {
      this.casterClip = null;
      let e = (t - r.JUMP) / (r.HOP - r.JUMP);
      a.y = .75 * Math.sin(Math.PI * e), this.casterPose = this.jumpPose(t);
    } else if (t < r.OUT) {
      this.casterClip = null, a.y = .16 * Math.abs(Math.sin((t - r.HOP) * Math.PI * 4.2)), a.x = this.casterX - o * .25 * Math.sin((t - r.HOP) * 3), this.casterPose = this.hopPose(t);
      let e = Math.floor((t - r.HOP) * 4.2);
      e > this.hops && (this.hops = e, i.audio.sfx(`thud`, .35, 1.3), i.fx.dust(this.v1.set(a.x, .05, 0), .3));
      let n = Math.floor((t - r.HOP) * 34 / (Math.PI * 2));
      n > this.pats && (this.pats = n, i.audio.slap(.35));
    } else if (t < r.END) {
      this.casterClip = null, a.x = this.casterX - o * .25 * Math.sin((r.OUT - r.HOP) * 3) * (1 - z(L((t - r.OUT) / .4)));
      let e = L((t - r.OUT - .1) / (r.END - r.OUT - .5)),
        n = z(L((t - r.END + .35) / .3));
      this.casterPose = n > 0 ? I(this.fixPose(t, e), V(t, `amitabh`), n) : this.fixPose(t, e);
    }
    this.coat.set(a.x + o * .13, a.y + 1, .17), s(r.SPARK) && (this.emberFrom.set(this.wallX, 1, .3), i.audio.sfx(`sizzle`, .4, 1.4));
    let c = t >= r.SPARK && t < r.ON_COAT;
    if (this.ember.material.opacity = +!!c, c) {
      let e = (t - r.SPARK) / (r.ON_COAT - r.SPARK);
      this.ember.position.lerpVectors(this.emberFrom, this.coat, e), this.ember.position.y += Math.sin(e * Math.PI) * 1.1, this.ember.scale.setScalar(.18 + .06 * Math.sin(t * 40)), Math.random() < .6 && i.fx.particles.emit(this.ember.position, {
        count: 1,
        speed: .3,
        color: Tx,
        life: .3,
        size: .05,
        drag: 2
      });
    }
    s(r.ON_COAT) && (i.audio.stopSuperBed(.25), i.audio.sfx(`sizzle`, .7, 1), i.fx.particles.emit(this.coat, {
      count: N ? 6 : 12,
      speed: 1,
      color: Tx,
      life: .4,
      size: .05,
      drag: 2
    }));
    let l = t >= r.ON_COAT && t < r.OUT,
      u = L((t - r.ON_COAT) / .9),
      d = L((r.OUT - t) / .2);
    if (this.coatFlame.material.opacity = l ? .95 * Math.min(1, d + .2) : 0, l) {
      let e = (.18 + .3 * u) * (.85 + .15 * Math.sin(t * 37) + Math.random() * .08) * d;
      this.coatFlame.position.copy(this.coat).add(this.v2.set(0, -.04, .02)), this.coatFlame.scale.set(Math.max(.001, e * .7), Math.max(.001, e), 1), Math.random() < .25 && i.fx.particles.emit(this.v3.copy(this.coat).setY(this.coat.y + e), {
        count: 1,
        speed: .3,
        color: Dx,
        life: .8,
        size: .12,
        gravity: -1.5,
        drag: 1
      });
    }
    s(r.JUMP) && (i.audio.sfx(`boing`, 1, 1.15), i.audio.sfx(`squeak`, .8, 1.2), i.speech(`caster`, `OOH-OOH-OOH!`), i.popup(`AAG! AAG!`, this.v2.set(a.x, 2.95, .4), `#ff7a1a`), i.cam.shake(.15, .2), i.arena.cheer(1.4)), s(r.HOP) && i.audio.sfx(`thud`, .6, 1), s(r.OUT) && (i.audio.poof(), i.fx.particles.emit(this.coat, {
      count: N ? 10 : 20,
      speed: 1.2,
      color: 9078144,
      life: .9,
      size: .18,
      gravity: -1.2,
      drag: 1.4
    })), t > r.OUT + .2 && t < r.END - .1 && Math.random() < (N ? .35 : .6) && (i.casterRig.headWorld(this.v1).add(this.v2.set(o * .06, -.12, .1)), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: .15,
      color: 10130572,
      life: 1.1,
      size: .08,
      gravity: -.9,
      drag: 1.5
    })), s(r.OUT + .25) && (i.audio.shimmer(.6), i.speech(`caster`, `Ahem... yeh bhi format ka hissa tha.`));
  }
  burn() {
    let e = this.d,
      t = e.target,
      n = this.dir;
    this.burned = !0, this.shielded = !!this.interceptShield?.();
    let r = this.v1.set(t.x - n * .1, 1.1, .25);
    e.audio.sfx(`big_blast`, 1, 1), e.audio.boom(), e.audio.hit(1), e.flash(`rgba(255,190,90,0.9)`, 240), e.cam.shake(.9, .7), e.fx.hitSpark(r, 2, !1, n), e.fx.shockwave(r, wx, .7, 4.2, !0), e.fx.shockwave(r, Tx, .35, 2.4, !0), e.fx.shockwave(this.v2.set(t.x, .06, 0), wx, .8, 4), e.fx.particles.emit(r, {
      count: N ? 60 : 140,
      speed: 8,
      color: wx,
      life: .9,
      size: .2,
      gravity: -1,
      drag: 1.3
    }), e.fx.particles.emit(r, {
      count: N ? 24 : 60,
      speed: 5,
      color: Tx,
      life: .6,
      size: .12,
      gravity: 2,
      drag: 1.5,
      dir: this.v3.set(n, .5, .2),
      spread: .9
    }), e.popup(`SAHI JAWAB!`, this.v2.set(t.x, 2.9, .4), `#ffc93c`), e.audio.kaching(1), e.audio.coins(18), e.arena.cheer(1.8), this.body.set(t.x, Px / 2, 0), this.landSuperHit(t.hp, n, 5, 7), !this.parried && (this.targetPose = this.shielded ? null : this.flungPose(this.t, t.char.id));
  }
  fly(t, n) {
    let r = e,
      i = this.d,
      a = i.target,
      o = this.dir;
    if (t < r.LAND) {
      let e = (t - r.IMPACT) / (r.LAND - r.IMPACT);
      this.body.set(this.tgX + (this.landX - this.tgX) * e, Px / 2 + 1.5 * Math.sin(e * Math.PI) - .6 * e, 0);
      let n = Mg(-o) * (1 - R(L(e * 3)));
      this.targetTf = Nv(this.body, n, -o * (Math.PI / 2) * z(e), Px / 2), this.targetPose = this.flungPose(t, a.char.id), Math.random() < .7 && i.fx.particles.emit(this.body, {
        count: 1,
        speed: .6,
        color: Dx,
        life: 1.2,
        size: .45,
        gravity: -1.2,
        drag: 1
      }), Math.random() < .5 && i.fx.particles.emit(this.body, {
        count: 1,
        speed: 1.2,
        color: wx,
        life: .35,
        size: .12,
        gravity: -2,
        drag: 1.5
      });
    }
    if (t < r.LAND + .4 && Math.random() < (N ? .5 : .9) && (this.v1.set(a.x + (Math.random() - .5) * 1.6, 3.6, (Math.random() - .5) * 1.2), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: .6,
      color: Sx,
      life: 1.1,
      size: .09,
      gravity: 7,
      drag: .3
    })), t >= r.LAND && n < r.LAND) {
      this.landed = !0, this.targetTf = null, a.x = this.landX, this.layFlat(), this.targetPose = Ul(t, .05);
      let e = this.v1.set(this.landX, .06, 0);
      i.audio.thud(), i.audio.boom(), i.cam.shake(.5, .45), i.fx.dust(e, 3), i.fx.shockwave(e, wx, .6, 3.2), i.fx.particles.emit(e, {
        count: N ? 16 : 36,
        speed: 2,
        color: Dx,
        life: 1.4,
        size: .5,
        gravity: -1,
        drag: 1.2,
        dir: kx,
        spread: 1.2
      }), i.speech(`target`, `Lifeline... chahiye...`);
    }
  }
  stepCamera(t, n) {
    let r = e,
      i = this.d,
      a = i.caster,
      o = i.target,
      s = this.dir,
      {
        look: c,
        pos: l
      } = this,
      u = e => t >= e && n < e,
      d = (this.casterX + this.tgX) / 2;
    if (t < r.CUT) c.set(a.x + s * .25, 1.55, 0), l.set(a.x + s * 1.9, 1.45, 3.2), i.cam.set(l, c, t < .15 ? 10 : 4, 40);else if (t < r.LOCK - .3) c.set(d + s * .3, 1.9, Nx * .5), l.set(d + s * .2, 1.7, 8.6 - .6 * L((t - r.BOARD) / 1.2)), i.cam.set(l, c, 5, 50), u(r.CUT) && i.cam.snap(!0);else if (t < r.LOCK + .18) c.set(a.x + s * .3, 1.62, 0), l.set(a.x + s * 2, 1.5, 3), i.cam.set(l, c, 8, 38), u(r.LOCK - .3) && i.cam.snap(!0);else if (t < r.IGNITE - .05) c.set(this.tgX, 2, Nx * .4), l.set(this.tgX - s * 1.2, 1.5, 5.6), i.cam.set(l, c, 6, 48), u(r.LOCK + .18) && i.cam.snap(!0);else if (t < r.WIND) c.set(this.tgX - s * .4, 2.2, Nx * .5), l.set(d, .8, 6.8), i.cam.set(l, c, 6, 52), u(r.IGNITE - .05) && i.cam.snap(!0);else if (t < r.IMPACT + .12) c.set(d + s * .3, 1, 0), l.set(d - s * .3, .7, 4.6), i.cam.set(l, c, 8, 52), u(r.WIND) && i.cam.snap(!0);else if (t < r.SPARK) c.set((this.casterX + Math.max(-j, Math.min(j, this.body.x))) / 2 + s * .6, 1.4, 0), l.set((this.casterX + this.landX) / 2, 1.8, 7.8), i.cam.set(l, c, 4, 50);else if (t < r.JUMP) {
      let e = L((t - r.ON_COAT) / .6);
      c.set(a.x + s * .2, 1.4 - .15 * e, 0), l.set(a.x + s * (1.3 - .3 * e), 1.3, 2.9 - .6 * e), i.cam.set(l, c, 5, 42), u(r.SPARK) && i.cam.snap(!0);
    } else t < r.OUT ? (c.set(a.x + s * .1, 1.35, 0), l.set(a.x + s * 1.6, 1.5, 4.6), i.cam.set(l, c, 6, 46), u(r.JUMP) && i.cam.snap(!0)) : (c.set((a.x + o.x) / 2, 1.2, 0), l.set(a.x + s * 1.2, 1.5, 4.4), i.cam.set(l, c, 3, 46));
  }
  dispose() {
    let e = this.d;
    e.audio.stopSuperBed(.3), e.arena.setMood(0), e.caster.y = 0, e.scene.remove(this.root);
    let t = new Set();
    this.root.traverse(e => {
      let n = e;
      n.geometry && n.geometry.dispose();
      let r = n.material;
      r && (Array.isArray(r) ? r : [r]).forEach(e => t.add(e));
    });
    for (let e of t) {
      let t = e.map;
      t && !t.userData.shared && t.dispose(), e.dispose();
    }
  }
};
k(Zx, `CUT`, .5), k(Zx, `BOARD`, .7), k(Zx, `TICK`, 1.1), k(Zx, `LOCK`, 2.15), k(Zx, `SLAM`, 2.55), k(Zx, `IGNITE`, 3.05), k(Zx, `WIND`, 3.35), k(Zx, `RELEASE`, 3.75), k(Zx, `IMPACT`, 4.15), k(Zx, `LAND`, 4.95), k(Zx, `SPARK`, 5.15), k(Zx, `ON_COAT`, 5.65), k(Zx, `JUMP`, 6.3), k(Zx, `HOP`, 6.85), k(Zx, `OUT`, 7.7), k(Zx, `END`, 8.75);
var Qx = 16765803,
  $x = 9133302,
  eS = 14207231,
  tS = 16777215,
  nS = new O(0, 1, 0),
  rS = 1.8,
  iS = 2.1,
  aS = .62,
  oS = 1.35,
  sS = -1.9,
  cS = 8,
  lS = .62,
  uS = N ? 8 : 14,
  dS = N ? 2 : 3,
  fS = [1.66, 1.73, 1.8],
  pS = 1.3,
  mS = .03,
  hS = 3,
  gS = .3,
  _S = .01,
  vS = e => `bold ${e}px Impact, "Arial Black", sans-serif`;
function yS(e, t, n) {
  if (typeof document > `u`) return null;
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t;
  let i = r.getContext(`2d`);
  if (!i) return null;
  n(i);
  let a = new fe(r);
  return a.colorSpace = Le, a;
}
function bS() {
  return yS(128, 128, e => {
    let t = e.createRadialGradient(64, 64, 2, 64, 64, 64);
    t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.45, `rgba(255,255,255,0.45)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 128, 128);
  });
}
function xS() {
  return yS(32, 128, e => {
    let t = e.createLinearGradient(0, 128, 0, 0);
    t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.5, `rgba(255,255,255,0.4)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 32, 128), e.globalCompositeOperation = `destination-in`;
    let n = e.createLinearGradient(0, 0, 32, 0);
    n.addColorStop(0, `rgba(255,255,255,0)`), n.addColorStop(.5, `rgba(255,255,255,1)`), n.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = n, e.fillRect(0, 0, 32, 128);
  });
}
function SS() {
  return yS(512, 256, e => {
    e.fillStyle = `#d9a37e`, e.fillRect(0, 0, 512, 256), e.fillStyle = `rgba(214,110,96,0.35)`;
    for (let t of [-1, 1]) e.beginPath(), e.arc(128 + t * 46, 150, 20, 0, Math.PI * 2), e.fill();
    e.strokeStyle = `rgba(120,70,50,0.45)`, e.lineWidth = 3;
    for (let t of [52, 62]) e.beginPath(), e.moveTo(94, t), e.quadraticCurveTo(128, t - 6, 162, t), e.stroke();
    e.fillStyle = `#2a1a12`;
    for (let t of [-1, 1]) e.beginPath(), e.arc(128 + t * 30, 108, 6, 0, Math.PI * 2), e.fill();
    e.strokeStyle = `#1a1210`, e.lineWidth = 7;
    for (let t of [-1, 1]) e.beginPath(), e.arc(128 + t * 30, 108, 21, 0, Math.PI * 2), e.stroke();
    e.beginPath(), e.moveTo(119, 104), e.quadraticCurveTo(128, 98, 137, 104), e.stroke(), e.fillStyle = `#f4f1ea`;
    for (let t of [-1, 1]) e.beginPath(), e.ellipse(128 + t * 30, 80, 22, 7, t * -.15, 0, Math.PI * 2), e.fill();
    e.fillStyle = `rgba(160,90,60,0.5)`, e.beginPath(), e.ellipse(128, 138, 9, 12, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = `#f7f4ee`;
    for (let t of [-1, 1]) e.beginPath(), e.moveTo(128, 156), e.bezierCurveTo(128 + t * 20, 146, 128 + t * 52, 150, 128 + t * 58, 168), e.bezierCurveTo(128 + t * 50, 160, 128 + t * 30, 170, 128, 168), e.fill();
    e.strokeStyle = `#7a3a2a`, e.lineWidth = 4, e.beginPath(), e.arc(128, 168, 16, .2 * Math.PI, .8 * Math.PI), e.stroke(), e.fillStyle = `#efebe3`, e.beginPath(), e.ellipse(128, 200, 30, 22, 0, 0, Math.PI * 2), e.fill();
  });
}
function CS(e) {
  return yS(1024, 200, t => {
    t.font = vS(58);
    let n = Math.min(1e3, t.measureText(e).width + 90),
      r = (1024 - n) / 2;
    t.fillStyle = `#fffaf0`, t.strokeStyle = `#3b1d6e`, t.lineWidth = 8, t.beginPath(), t.roundRect(r + 4, 14, n - 8, 140, 46), t.fill(), t.stroke(), t.beginPath(), t.moveTo(490, 150), t.lineTo(512, 194), t.lineTo(534, 150), t.fill(), t.fillStyle = `#2a1050`, t.textAlign = `center`, t.textBaseline = `middle`, t.fillText(e, 512, 86);
  });
}
function wS(e = .24) {
  let t = new Ne([[-.32, 0], [.32, 0], [.32, .09], [.22, .13], [.2, .28], [.3, .42], [.4, .52], [.45, .6], [.41, .67], [.28, .67], [.18, .73], [.15, .85], [.07, .97], [.01, 1], [-.04, .92], [-.14, .88], [-.24, .76], [-.29, .6], [-.27, .4], [-.22, .22], [-.2, .13], [-.32, .09]].map(([e, t]) => new _e(e, t))),
    n = new l(t, {
      depth: e,
      bevelEnabled: !0,
      bevelThickness: .03,
      bevelSize: .02,
      bevelSegments: 2
    });
  return n.translate(0, 0, -e / 2), n;
}
function TS(e) {
  let t = new m(.25, 1),
    n = t.attributes.position,
    r = new O();
  for (let t = 0; t < n.count; t++) {
    r.fromBufferAttribute(n, t);
    let i = .8 + .35 * Math.abs(Math.sin(r.x * 17.3 + r.y * 9.1 + r.z * 13.7 + e * 4.1));
    n.setXYZ(t, r.x * i * 1.15, r.y * i * .7, r.z * i);
  }
  return t.computeVertexNormals(), t;
}
var ES = .36,
  DS = (e, t) => new h({
    map: e,
    color: t,
    transparent: !0,
    opacity: 0,
    blending: 2,
    depthWrite: !1,
    side: 2
  }),
  OS = (e, t = null) => new h({
    color: e,
    map: t,
    transparent: !0,
    opacity: 0,
    toneMapped: !1
  }),
  kS = class {
    constructor(e) {
      k(this, `root`, new x()), k(this, `body`, new x()), k(this, `rightArm`, new x()), k(this, `leftArm`, new x()), k(this, `tip`, new v()), k(this, `mats`, []), k(this, `aura`, void 0), k(this, `rim`, void 0), k(this, `tipGlow`, void 0), k(this, `clouds`, []);
      let t = (e, t = null) => {
          let n = OS(e, t);
          return this.mats.push(n), n;
        },
        n = new C(new D(.2, .36, 1.05, 20), t(13615778));
      n.position.y = .52;
      let r = new C(new D(.365, .37, .05, 20), t(11569716));
      r.position.y = .03;
      let i = new C(new D(.21, .3, .42, 20), t(7028514));
      i.position.y = .9;
      let a = new C(new pe(.15, .045, 8, 20), t(5911064));
      a.rotation.x = Math.PI / 2, a.position.y = 1.1;
      let o = new C(new w(.17, 28, 20), t(14865092, SS()));
      o.position.y = 1.29, o.scale.set(1, 1.08, 1);
      let s = t(14605010);
      for (let [e, t, n, r] of [[-.15, 1.31, -.02, .07], [.15, 1.31, -.02, .07], [0, 1.3, -.13, .09], [-.1, 1.33, -.1, .07], [.1, 1.33, -.1, .07]]) {
        let i = new C(new w(r, 12, 10), s);
        i.position.set(e, t, n), this.body.add(i);
      }
      let c = new D(.06, .075, .52, 12);
      c.translate(0, -.26, 0);
      let l = new w(.06, 12, 10);
      for (let [e, n] of [[this.rightArm, 1], [this.leftArm, -1]]) {
        e.position.set(n * .25, 1.06, 0);
        let r = new C(c, t(12891796)),
          i = new C(l, t(12618342));
        i.position.y = -.55, e.add(r, i), this.body.add(e);
      }
      let u = new C(new D(.022, .026, 1.25, 10), t(5911576));
      u.position.set(0, -.6, .06);
      let d = new C(new w(.045, 10, 8), t(14267482));
      d.position.set(0, .03, .06), this.tip.position.set(0, .03, .06), this.tipGlow = M(eS, .6, 0), this.tip.add(this.tipGlow), this.rightArm.add(u, d, this.tip), u.position.set(0, -.75, .06), d.position.set(0, -.55 + .42, .06), this.tip.position.set(0, -.55 + .42, .06), this.body.add(n, r, i, a, o), this.body.scale.setScalar(iS), this.root.scale.setScalar(aS), this.aura = M(Qx, 4.6, 0), this.aura.position.set(0, 1.5, -.6), this.rim = M(eS, 3.2, 0), this.rim.position.set(0, 2.6, -.4), this.root.add(this.aura, this.rim, this.body);
      for (let t = 0; t < uS; t++) {
        let n = new Ce(new ze({
            map: e,
            color: t % 3 ? 15986431 : eS,
            transparent: !0,
            opacity: 0,
            depthWrite: !1
          })),
          r = t / uS * Math.PI * 2;
        n.position.set(Math.cos(r) * .75, -.05 + t % 2 * .12, Math.sin(r) * .45), n.scale.setScalar(.9 + t % 3 * .3), n.userData = {
          a: r,
          r: .75 + t % 2 * .2
        }, this.root.add(n), this.clouds.push(n);
      }
    }
    setOpacity(e) {
      for (let t of this.mats) t.opacity = e;
      this.root.visible = e > .01;
    }
  },
  AS = class e extends ou {
    constructor(e) {
      super(e), k(this, `root`, new x()), k(this, `dir`, void 0), k(this, `hpStart`, -1), k(this, `nx`, void 0), k(this, `landX`, void 0), k(this, `sky`, void 0), k(this, `beam`, void 0), k(this, `swirl`, new x()), k(this, `swirlPuffs`, []), k(this, `nanaji`, void 0), k(this, `board`, new x()), k(this, `squares`, []), k(this, `knight`, new x()), k(this, `knightMat`, void 0), k(this, `knightEdge`, void 0), k(this, `knightGlow`, void 0), k(this, `bolts`, []), k(this, `pillar`, void 0), k(this, `word`, void 0), k(this, `bubbles`, []), k(this, `stones`, []), k(this, `lines`, new Uv(15326719)), k(this, `knightFrom`, new O()), k(this, `knightHigh`, new O()), k(this, `body`, new O()), k(this, `look`, new O()), k(this, `pos`, new O()), k(this, `struck`, !1), k(this, `strikeX`, 0), k(this, `shielded`, !1), k(this, `landed`, !1);
      let t = e.caster,
        n = e.target,
        r = t.facing;
      this.dir = r, e.scene.add(this.root), this.nx = Math.max(-1.6, Math.min(1.6, (t.x + n.x) / 2)), this.landX = Math.max(-j + .9, Math.min(j - .9, n.x + r * 1.8));
      let i = bS(),
        a = xS();
      this.sky = new C(new w(120, 32, 16), new h({
        color: 788e3,
        transparent: !0,
        opacity: 0,
        side: 1,
        depthWrite: !1,
        fog: !1
      })), this.sky.position.set(0, -10, 0), this.root.add(this.sky), this.swirl.position.set(this.nx, 8.2, -2.3);
      for (let e = 0; e < uS; e++) {
        let t = new Ce(new ze({
          map: i,
          color: e % 2 ? 13285631 : 15920383,
          transparent: !0,
          opacity: 0,
          depthWrite: !1
        }));
        t.userData = {
          a: e / uS * Math.PI * 2,
          r: 1.6 + e % 3 * .7
        }, t.scale.setScalar(1.8 + e % 3 * .8), this.swirl.add(t), this.swirlPuffs.push(t);
      }
      let o = new we();
      o.setAttribute(`position`, new Ee(new Float32Array([-.5, 0, 0, .5, 0, 0, 1.6, -8.5, 0, -1.6, -8.5, 0]), 3)), o.setAttribute(`uv`, new Ee(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)), o.setIndex([0, 2, 1, 0, 3, 2]), this.beam = new C(o, DS(a, 15129855)), this.beam.position.set(this.nx, 8.2, -2.5), this.root.add(this.swirl, this.beam), this.nanaji = new kS(i), this.nanaji.root.position.set(this.nx, 12, sS), this.nanaji.setOpacity(0), this.root.add(this.nanaji.root), this.board.position.set(this.nx, 5, -4.3), this.board.rotation.x = .12;
      let s = new S(lS * .94, lS * .94);
      for (let e = 0; e < cS; e++) for (let t = 0; t < cS; t++) {
        let n = new C(s, DS(null, (e + t) % 2 ? $x : Qx));
        n.position.set((t - 7 / 2) * lS, (e - 7 / 2) * lS, 0), n.userData = {
          delay: Math.hypot(t - 3.5, e - 3.5) * .06
        }, this.board.add(n), this.squares.push(n);
      }
      this.root.add(this.board);
      let c = wS();
      this.knightMat = new h({
        color: 12092970,
        transparent: !0,
        opacity: .95,
        depthWrite: !1,
        toneMapped: !1
      });
      let l = new C(c, this.knightMat);
      l.renderOrder = 5, this.knightEdge = new u(new te(c, 30), new $e({
        color: 16773304,
        transparent: !0,
        opacity: .9,
        toneMapped: !1
      })), this.knightEdge.renderOrder = 6, this.knightGlow = M($x, 3, 0), this.knightGlow.position.y = .5, this.knight.add(this.knightGlow, l, this.knightEdge), this.knight.visible = !1, this.root.add(this.knight);
      for (let e = 0; e < dS; e++) {
        let t = new we();
        t.setAttribute(`position`, new Ee(new Float32Array(36), 3));
        let n = new re(t, new $e({
          color: e ? eS : tS,
          transparent: !0,
          opacity: 0
        }));
        n.frustumCulled = !1, n.visible = !1, this.bolts.push(n), this.root.add(n);
      }
      this.pillar = Gv($x, 1.1, 12), Yv(this.pillar, 0), this.word = Xv(`CHECKMATE!`, `#ffe08a`, 1.1, `#2a0a50`), this.word.visible = !1, this.word.renderOrder = 7, this.root.add(this.pillar, this.word);
      for (let e of [`Beta, pattharon se game nahi jeeta jaata...`, `...ghoda bkl!`, `Aur haan beta, khaana time pe khaana!`]) {
        let t = CS(e),
          n = new Ce(new ze({
            map: t,
            transparent: !0,
            opacity: 0,
            depthTest: !1
          }));
        n.renderOrder = 8, n.scale.set(4.864, .95, 1), n.visible = !1, this.bubbles.push(n), this.root.add(n);
      }
      for (let e = 0; e < 3; e++) {
        let n = new C(TS(e), new E({
          color: [9274487, 8024168, 10129280][e],
          roughness: 1,
          flatShading: !0
        }));
        n.scale.setScalar(ES), n.position.set(t.x + r * (.52 + e * .08), .06, .76 + (e - 1) * .08), n.rotation.set(0, e * 1.3, 0), this.root.add(n), this.stones.push({
          mesh: n,
          state: `floor`,
          from: new O(),
          v: new O()
        });
      }
      this.root.add(this.lines.mesh);
    }
    base(e) {
      return F(V(e, `samay`), {
        rootY: -.01,
        hipsT: -.05,
        spineF: .02,
        headT: .05,
        ...B(-.01, .12, -.12)
      });
    }
    pickPose(e) {
      return F(this.base(e), {
        rootY: -.32,
        spineF: .75,
        chestF: .2,
        headF: .2,
        rShF: 1,
        rShO: .2,
        rEl: .3,
        rHand: 1,
        lShF: .6,
        lShO: .3,
        lEl: .6,
        lHand: .5,
        ...B(-.32, .3, -.2)
      });
    }
    throwPose(e, t) {
      let n = F(this.base(e), {
          rShF: -.6,
          rShO: .9,
          rShT: .4,
          rEl: 1.9,
          rHand: 0,
          chestT: -.25,
          spineF: -.08,
          lShF: 1.2,
          lShO: .3,
          lEl: .5,
          lHand: 1
        }),
        r = F(this.base(e), {
          rShF: 1.9,
          rShO: .3,
          rShT: 0,
          rEl: .2,
          rHand: 1,
          chestT: .25,
          spineF: .18,
          lShF: .3,
          lShO: .3,
          lEl: .8,
          lHand: .5
        });
      return t < .5 ? I(this.base(e), n, R(t / .5)) : I(n, r, R(L((t - .5) / .2)));
    }
    callPose(e) {
      return F(this.base(e), {
        headF: -.55,
        chestF: -.18,
        spineF: -.1,
        lShF: 1.55,
        lShO: .5,
        lShT: .5,
        lEl: 2.45,
        lHand: 1,
        rShF: 1.55,
        rShO: .5,
        rShT: .5,
        rEl: 2.45,
        rHand: 1
      });
    }
    watchPose(e) {
      return F(this.base(e), {
        headF: -.38,
        chestF: -.08,
        lShF: .7,
        lShO: .2,
        lShT: .6,
        lEl: 1.7,
        lHand: .5,
        rShF: .7,
        rShO: .2,
        rShT: .6,
        rEl: 1.7,
        rHand: .5
      });
    }
    wavePose(e) {
      let t = Math.sin(e * 11) * .35;
      return F(this.base(e), {
        headF: -.4,
        rShF: 2.7,
        rShO: .5 + t,
        rEl: .5,
        rHand: 1,
        lShF: .15,
        lShO: .2,
        lEl: .3
      });
    }
    laughPose(e, t) {
      let n = Math.sin(e * 26) * .06;
      return F(V(e, t), {
        spineF: -.25 + n,
        headF: -.35,
        chestF: -.1,
        lShF: .5,
        lShO: .25,
        lShT: .5,
        lEl: 1.6,
        lHand: 1,
        rShF: 1.2,
        rShO: .4,
        rEl: 1.5,
        rHand: 1
      });
    }
    awePose(e, t) {
      return F(Kl(e, t), {
        headF: -.6,
        spineF: -.2,
        lShF: .4,
        lShO: .4,
        lEl: .4,
        lHand: 1,
        rShF: .4,
        rShO: .4,
        rEl: .4,
        rHand: 1,
        ...B(-.03, .18, -.2)
      });
    }
    flungPose(e, t) {
      let n = Math.sin(e * 14);
      return F(Kl(e, t), {
        rootY: 0,
        spineF: -.35,
        headF: -.4,
        headT: Math.sin(e * 6) * .3,
        lShF: 2.3 + n * .4,
        lShO: .9,
        lEl: .4,
        lHand: 1,
        rShF: 2.3 - n * .4,
        rShO: .9,
        rEl: .4,
        rHand: 1,
        lThF: .6 + n * .5,
        lKn: .8 - n * .4,
        lAnk: 0,
        rThF: .6 - n * .5,
        rKn: .8 + n * .4,
        rAnk: 0
      });
    }
    step(t) {
      let n = e,
        r = this.d,
        i = this.t;
      this.hpStart < 0 && (this.hpStart = r.target.hp), this.advance(t, 0);
      let a = this.t,
        o = r.caster,
        s = r.target,
        c = this.dir,
        l = e => a >= e && i < e;
      this.timeScale = Math.min(jv(a, n.ARRIVE - .25, n.ARRIVE + .1, .5), jv(a, n.IMPACT - .18, n.IMPACT + .12, .2));
      let u = R(L((a - n.CALL) / .5)) * (1 - z(L((a - n.END + .8) / .7)));
      if (r.arena.setMood(Math.max(.25 * L(a / .3), u * .85) * (1 - z(L((a - n.END + .8) / .7)))), this.sky.material.opacity = .9 * u, l(.05) && r.speech(`caster`, `Ruko zara...`), this.stepStones(a, t, i), this.stepSummon(a, t, i, u), this.stepKnight(a, i), o.facing = c, this.casterClip = a < n.CALL - .1 ? {
        name: `pickthrow`,
        time: Math.min(hS, mS + a * pS),
        fade: .12
      } : null, a < n.GRAB + .15) {
        let e = z(L((a - n.PICK) / .25)) * (1 - z(L((a - n.GRAB) / .2)));
        this.casterPose = I(this.base(a), this.pickPose(a), e);
      } else if (a < fS[2] + .4) {
        let e = L((a - fS[a < fS[0] + .2 ? 0 : a < fS[1] + .2 ? 1 : 2] + .2) / .4);
        this.casterPose = this.throwPose(a, e);
      } else if (a < n.CALL - .1) this.casterPose = I(this.throwPose(a, 1), this.base(a), z(L((a - fS[2] - .4) / .25)));else if (a < n.DESCEND + .3) this.casterPose = I(this.base(a), this.callPose(a), R(L((a - n.CALL + .1) / .2)));else if (a < n.WAVE) this.casterPose = I(this.callPose(a), this.watchPose(a), z(L((a - n.DESCEND - .3) / .4)));else {
        let e = z(L((a - n.END + .35) / .3));
        this.casterPose = e > 0 ? I(this.wavePose(a), V(a, `samay`), e) : this.wavePose(a);
      }
      if (l(n.CALL) && (r.speech(`caster`, `NANAJIIIII!`), r.audio.sfx(`rumble`, .8, 1), r.audio.drumroll(n.ARRIVE - n.CALL), r.cam.shake(.2, .6)), l(n.WAVE) && r.speech(`caster`, `Thank you, Nanaji!`), this.struck) !this.shielded && !this.landed && this.fly(a, i);else if (this.targetPose = a < n.LAUGH ? F(V(a, s.char.id), {
        headT: Math.sin(a * 2) * .1
      }) : a < n.DESCEND + .4 ? this.laughPose(a, s.char.id) : I(this.laughPose(a, s.char.id), this.awePose(a, s.char.id), R(L((a - n.DESCEND - .4) / .3))), l(n.LAUGH) && r.speech(`target`, `Patthar?! Hahaha, bas itna hi?`), l(n.ARRIVE + .15) && r.speech(`target`, `Yeh... yeh kaun hai?!`), this.settleTarget(t), a >= n.IMPACT && this.strike(), this.done) return;
      this.struck && this.stepAftermath(a);
      let d = a >= n.LEAP ? Math.max(0, 1 - Math.abs(a - n.IMPACT) / .45) : 0;
      this.lines.set(d * .85), this.stepCamera(a, i), a >= n.END && (r.arena.setMood(0), this.timeScale = 1, this.done = !0);
    }
    stepStones(t, n, r) {
      let i = e,
        a = this.d,
        o = this.dir,
        s = e => t >= e && r < e,
        c = a.casterRig.handWorld(`r`, this.v1);
      this.stones.forEach((e, r) => {
        let s = e.mesh,
          l = 1 - L((t - i.CALL) / .4);
        if (s.visible = l > .01, s.scale.setScalar(ES * l), e.state === `floor` && t >= i.GRAB && (e.state = `hand`), e.state === `hand`) s.position.copy(c).add(this.v2.set(0, .02 + r * .03, .03)), s.rotation.set(.4 * r, .9 * r, 0), t >= fS[r] && (e.state = `fly`, e.from.copy(s.position), r === 0 && a.audio.whoosh());else if (e.state === `fly`) {
          let i = L((t - fS[r]) / gS),
            c = a.targetRig.headWorld(this.v3);
          s.position.lerpVectors(e.from, c, i), s.position.y += Math.sin(i * Math.PI) * .45, s.rotation.x += n * 18, i >= 1 && (e.state = `bounce`, e.v.set(-o * (.8 + Math.random() * .6), 2.2 + Math.random(), (Math.random() - .5) * 1.2), this.tok(r));
        } else e.state === `bounce` && (e.v.y -= 9.8 * n, s.position.addScaledVector(e.v, n), s.rotation.z += n * 12, s.position.y <= .06 && (s.position.y = .06, s.rotation.set(0, s.rotation.z, 0), e.state = `rest`, a.audio.sfx(`pop`, .3, 1.6)));
      }), s(i.GRAB) && a.audio.sfx(`snap`, .5, 1.2);
    }
    tok(e) {
      let t = this.d,
        n = t.target,
        r = t.targetRig.headWorld(this.v3);
      t.audio.sfx(`bonk`, .7, 1.5 + e * .12), t.fx.particles.emit(r, {
        count: N ? 6 : 12,
        speed: 2,
        color: tS,
        life: .3,
        size: .05,
        drag: 2
      }), t.popup(`TOK!`, this.v2.set(n.x, 2.35 + e * .12, .4), `#ffffff`), this.interceptShield || (n.hp = Math.max(Math.min(n.hp, 1), n.hp - n.maxHp * _S)), e === 0 && t.speech(`target`, `Hain?`);
    }
    stepSummon(t, n, r, i) {
      let a = e,
        o = this.d,
        s = e => t >= e && r < e,
        c = this.nanaji,
        l = R(L((t - a.CALL) / .6)) * (1 - z(L((t - a.END + .7) / .6)));
      this.swirl.rotation.y += n * .6, this.swirlPuffs.forEach((e, n) => {
        let r = e.userData,
          i = r.a + t * (.5 + n % 3 * .15);
        e.position.set(Math.cos(i) * r.r * (.6 + .4 * l), Math.sin(t * 2 + n) * .15, Math.sin(i) * r.r * .5), e.material.opacity = .5 * l;
      }), Yv(this.beam, .45 * l * (1 - .8 * z(L((t - a.ARRIVE) / .5))) * (.9 + .1 * Math.sin(t * 17)));
      let u = R(L((t - a.DESCEND) / (a.ARRIVE - a.DESCEND))),
        d = z(L((t - a.RISE) / (a.END - .4 - a.RISE))),
        f = oS + 10.65 * (1 - u) + 9 * d + Math.sin(t * 2.2) * .06 * u;
      c.root.position.set(this.nx, f, sS), c.setOpacity(t < a.DESCEND ? 0 : Math.min(1, (t - a.DESCEND) / .3) * (1 - L((t - a.RISE - .4) / .5))), c.root.rotation.y = Math.sin(t * .8) * .08;
      let p = +!!c.root.visible;
      c.aura.material.opacity = .24 * p * (.85 + .15 * Math.sin(t * 5)) * (1 - d), c.rim.material.opacity = .2 * p * (1 - d), c.clouds.forEach((e, n) => {
        let r = e.userData,
          i = r.a + t * .7;
        e.position.set(Math.cos(i) * r.r, -.05 + Math.sin(t * 3 + n) * .05, Math.sin(i) * r.r * .55), e.material.opacity = .8 * p * (1 - d);
      });
      let m = R(L((t - a.RAISE) / .35)) * (1 - z(L((t - a.IMPACT - .2) / .5))),
        h = t > a.LEAP - .15 && t < a.IMPACT ? R(L((t - a.LEAP + .15) / .2)) : 0;
      c.rightArm.rotation.z = .15 + 2.5 * m - 1.1 * h, c.rightArm.rotation.x = -.6 * h, c.leftArm.rotation.z = -.15 - .25 * Math.sin(t * 1.3) * p, t > a.BYE && (c.leftArm.rotation.z = -2.4 + Math.sin(t * 9) * .35), c.tipGlow.material.opacity = Math.max(m * .9, +(t > a.KNIGHT && t < a.LEAP)) * p, c.tipGlow.scale.setScalar(.6 + .4 * Math.sin(t * 20) + (t > a.KNIGHT && t < a.LEAP ? .6 : 0)), s(a.DESCEND) && (o.audio.sfx(`magic_chimes`, .9, 1), o.audio.shimmer(1)), s(a.ARRIVE) && (o.audio.thunder(), o.audio.startSuperBed(a.LAND - a.ARRIVE + .6, `tariff`), o.flash(`rgba(230,215,255,0.6)`, 200), o.cam.shake(.35, .5), this.v1.set(this.nx, oS, sS), o.fx.shockwave(this.v1, eS, .6, 4, !0), o.fx.particles.emit(this.v1, {
        count: N ? 40 : 90,
        speed: 4,
        color: Math.random() < .5 ? Qx : eS,
        life: 1,
        size: .12,
        gravity: -.5,
        drag: 1.2
      }), o.popup(`NANAJI AA GAYE!`, this.v2.set(this.nx, 4.192, -1.4), `#e9ddff`), o.arena.cheer(1.6)), s(a.RAISE) && (o.audio.sfx(`time_stop`, .7, 1), o.audio.eyeZing()), p && t < a.RISE + .5 && Math.random() < (N ? .3 : .6) && (this.v1.set(this.nx + (Math.random() - .5) * 1.6 * aS, c.root.position.y + Math.random() * 3.2 * aS, sS + (Math.random() - .5) * .6), o.fx.particles.emit(this.v1, {
        count: 1,
        speed: .4,
        color: Math.random() < .5 ? Qx : eS,
        life: 1.2,
        size: .07,
        gravity: -.4,
        drag: 1
      }));
      let g = L((t - a.RAISE - .1) / .6),
        _ = 1 - z(L((t - a.LAND) / .8));
      this.board.visible = g > 0 && _ > .01, this.squares.forEach(e => {
        let n = e.userData,
          r = L((g * .6 - n.delay + .1) / .18);
        Yv(e, (.22 + .35 * (t > a.IMPACT ? Math.max(0, 1 - (t - a.IMPACT) / .4) : 0)) * R(r) * _ * i);
      });
      let v = [[a.SPEAK, a.KNIGHT + .1], [a.KNIGHT + .15, a.IMPACT], [a.BYE, a.RISE + .6]];
      this.bubbles.forEach((e, n) => {
        let [r, i] = v[n],
          a = t >= r && t < i;
        e.visible = a, e.material.opacity = a ? Math.min(1, (t - r) / .12, (i - t) / .12) : 0, e.position.set(this.nx, c.root.position.y + 3.55 * aS + .25, -1.2999999999999998);
      });
    }
    stepKnight(t, n) {
      let r = e,
        i = this.d,
        a = i.target,
        o = this.dir,
        s = e => t >= e && n < e,
        c = this.nanaji,
        l = L((t - r.KNIGHT) / .4),
        u = L((t - r.IMPACT) / .45);
      if (this.knight.visible = t >= r.KNIGHT && u < 1, !this.knight.visible) {
        this.bolts.forEach(e => e.visible = !1);
        return;
      }
      s(r.KNIGHT) && (this.knightFrom.set(this.nx + o * .9, 6.15, -.9999999999999999), i.audio.thunder(), i.audio.sfx(`whoom`, .8, .8), i.flash(`rgba(200,180,255,0.4)`, 140));
      let d = 2.6 * R(l);
      if (this.knight.scale.set(d * o, d, d), t < r.LEAP) this.knight.position.copy(this.knightFrom).add(this.v1.set(0, Math.sin(t * 3) * .08, 0)), this.knight.rotation.y = (1 - R(l)) * Math.PI * 2;else if (t < r.DROP) {
        s(r.LEAP) && (i.audio.sfx(`whoom`, 1, 1.2), i.speech(`caster`, `Ghoda... chal gaya!`));
        let e = z((t - r.LEAP) / (r.DROP - r.LEAP));
        this.knightHigh.set(a.x, 5.949999999999999, 0), this.knight.position.lerpVectors(this.knightFrom, this.knightHigh, e), this.knight.position.y += Math.sin(e * Math.PI) * 1, this.knight.rotation.y = 0, this.knight.rotation.z = -o * .25 * Math.sin(e * Math.PI);
      } else if (t < r.IMPACT) {
        let e = (t - r.DROP) / (r.IMPACT - r.DROP);
        this.knight.position.set(a.x, 5.949999999999999 - 5.85 * e * e, 0), this.knight.rotation.z = 0;
      } else this.knight.position.set(a.x, .1, 0), this.knight.scale.multiplyScalar(1 + .35 * u);
      let f = 1 - u;
      this.knightMat.opacity = .92 * f, this.knightEdge.material.opacity = .9 * f, this.knightGlow.material.opacity = .32 * R(l) * f, t > r.LEAP && t < r.IMPACT && Math.random() < .9 && (this.v1.copy(this.knight.position).add(this.v2.set(0, d * .5, 0)), i.fx.particles.emit(this.v1, {
        count: 2,
        speed: 1,
        color: Math.random() < .5 ? Qx : $x,
        life: .5,
        size: .14,
        drag: 1.5
      }));
      let p = t >= r.KNIGHT && t < r.LEAP;
      c.tip.getWorldPosition(this.v1), this.v2.copy(this.knight.position).add(this.v3.set(0, d * .45, 0)), this.bolts.forEach((e, t) => {
        let n = e.material;
        if (n.opacity = p && Math.random() < .85 ? .95 - t * .25 : 0, e.visible = n.opacity > 0, !e.visible) return;
        let r = e.geometry.attributes.position;
        for (let e = 0; e < 12; e++) {
          let t = e / 11,
            n = e === 0 || e === 11 ? 0 : .35;
          r.setXYZ(e, this.v1.x + (this.v2.x - this.v1.x) * t + (Math.random() - .5) * n, this.v1.y + (this.v2.y - this.v1.y) * t + (Math.random() - .5) * n, this.v1.z + (this.v2.z - this.v1.z) * t + (Math.random() - .5) * n);
        }
        r.needsUpdate = !0;
      });
    }
    strike() {
      let e = this.d,
        t = e.target,
        n = this.dir;
      this.struck = !0, this.shielded = !!this.interceptShield?.();
      let r = this.v1.set(t.x, 1, .2);
      e.audio.sfx(`big_blast`, 1, .95), e.audio.boom(), e.audio.thunder(), e.audio.hit(1), e.audio.stopSuperBed(.6), e.flash(`rgba(240,230,255,0.95)`, 260), e.cam.shake(1, .8), e.fx.hitSpark(r, 2, !1, n), e.fx.shockwave(this.v2.set(t.x, .06, 0), Qx, .8, 5), e.fx.shockwave(this.v2, $x, 1, 7), e.fx.shockwave(r, tS, .4, 3, !0), e.fx.dust(this.v2, 3.5), e.fx.particles.emit(r, {
        count: N ? 70 : 160,
        speed: 9,
        color: Qx,
        life: 1,
        size: .12,
        gravity: 4,
        drag: 1.2
      }), e.fx.particles.emit(r, {
        count: N ? 40 : 90,
        speed: 7,
        color: $x,
        life: .9,
        size: .14,
        gravity: 1,
        drag: 1.3,
        dir: nS,
        spread: 1.1
      }), e.popup(`CHECKMATE!`, this.v2.set(t.x, 3.2, .4), `#ffe08a`), e.arena.cheer(2), this.body.set(t.x, rS / 2, 0), this.strikeX = t.x, this.landSuperHit(this.hpStart, n, 5, 7), !this.parried && (this.targetPose = this.shielded ? null : this.flungPose(this.t, t.char.id));
    }
    stepAftermath(t) {
      let n = t - e.IMPACT;
      if (this.pillar.position.set(this.strikeX, 0, 0), Yv(this.pillar, .6 * Math.max(0, 1 - n / .9)), this.word.visible = n < 1.4, !this.word.visible) return;
      let r = R(L(n / .25)),
        i = Math.sin(n * 18) * .12 * (1 - L(n / .6));
      this.word.position.set(this.strikeX, 3.5 + .3 * n, .6), this.word.scale.setScalar((.4 + .75 * r) * (1 + i)), this.word.material.opacity = 1 - L((n - 1) / .4);
    }
    fly(t, n) {
      let r = e,
        i = this.d,
        a = i.target,
        o = this.dir,
        s = this.strikeX;
      if (t < r.LAND) {
        let e = (t - r.IMPACT) / (r.LAND - r.IMPACT);
        this.body.set(s + (this.landX - s) * e, rS / 2 + 1.3 * Math.sin(e * Math.PI) - .6 * e, 0);
        let n = Mg(-o) * (1 - R(L(e * 3)));
        this.targetTf = Nv(this.body, n, -o * (Math.PI / 2) * z(e), rS / 2), this.targetPose = this.flungPose(t, a.char.id), Math.random() < .6 && i.fx.particles.emit(this.body, {
          count: 1,
          speed: .8,
          color: eS,
          life: .5,
          size: .1,
          drag: 1.5
        });
      }
      if (t >= r.LAND && n < r.LAND) {
        this.landed = !0, this.targetTf = null, a.x = this.landX, this.layFlat(), this.targetPose = Ul(t, .05);
        let e = this.v1.set(this.landX, .06, 0);
        i.audio.thud(), i.cam.shake(.4, .4), i.fx.dust(e, 2.5), i.fx.shockwave(e, $x, .6, 3), i.speech(`target`, `Mera... king...`);
      }
    }
    stepCamera(t, n) {
      let r = e,
        i = this.d,
        a = i.caster,
        o = i.target,
        s = this.dir,
        {
          look: c,
          pos: l
        } = this,
        u = e => t >= e && n < e,
        d = (a.x + o.x) / 2,
        f = this.nx;
      t < r.CALL - .05 ? (c.set(d, 1.1, 0), l.set(d - s * .2, 1.4, 5), i.cam.set(l, c, t < .1 ? 10 : 4, 46)) : t < r.DESCEND ? (c.set(a.x + s * .2, 2, 0), l.set(a.x + s * 1.7, .75, 2.8), i.cam.set(l, c, 6, 46), u(r.CALL - .05) && i.cam.snap(!0)) : t < r.ARRIVE + .25 ? (c.set(f, 3.2, sS), l.set(f - s * .6, .9, 9.6), i.cam.set(l, c, 4, 54), u(r.DESCEND) && i.cam.snap(!0)) : t < r.KNIGHT ? (c.set(f, 2.2, sS), l.set(f + s * .7, 1.6, 3.4), i.cam.set(l, c, 5, 50), u(r.ARRIVE + .25) && i.cam.snap(!0)) : t < r.LEAP ? (c.set(f + s * .5, 5.15, sS * .6), l.set(f, 3.3499999999999996, 7.6), i.cam.set(l, c, 5, 54), u(r.KNIGHT) && i.cam.snap(!0)) : t < r.IMPACT + .15 ? (c.set((this.knight.position.x + o.x) / 2, Math.max(1.4, this.knight.position.y * .6), 0), l.set(d, 2, 9.4), i.cam.set(l, c, 6, 54), u(r.LEAP) && i.cam.snap(!0)) : t < r.BYE ? (c.set((a.x + this.landX) / 2, 1.6, 0), l.set((a.x + this.landX) / 2, 2, 8.4), i.cam.set(l, c, 3, 50)) : (c.set((a.x + f) / 2, 2.6, sS * .5), l.set((a.x + f) / 2 + s * .4, 1.5, 9.8), i.cam.set(l, c, 3, 54));
    }
    dispose() {
      let e = this.d;
      e.audio.stopSuperBed(.3), e.arena.setMood(0), e.scene.remove(this.root);
      let t = new Set();
      this.root.traverse(e => {
        let n = e;
        n.geometry && n.geometry.dispose();
        let r = n.material;
        r && (Array.isArray(r) ? r : [r]).forEach(e => t.add(e));
      });
      for (let e of t) {
        let t = e.map;
        t && !t.userData.shared && t.dispose(), e.dispose();
      }
    }
  };
k(AS, `PICK`, .25), k(AS, `GRAB`, .55), k(AS, `LAUGH`, 2.2), k(AS, `CALL`, 2.55), k(AS, `DESCEND`, 3), k(AS, `ARRIVE`, 4), k(AS, `SPEAK`, 4.15), k(AS, `RAISE`, 4.6), k(AS, `KNIGHT`, 5.3), k(AS, `LEAP`, 5.85), k(AS, `DROP`, 6.25), k(AS, `IMPACT`, 6.45), k(AS, `LAND`, 7.25), k(AS, `BYE`, 7.45), k(AS, `RISE`, 7.95), k(AS, `WAVE`, 8.05), k(AS, `END`, 9.2);
var jS = 722950,
  MS = 16747034,
  NS = 16765005,
  PS = 2827810,
  FS = 12577023,
  IS = new Xe(464171),
  LS = new Xe(10275818),
  RS = new Xe(1181698),
  zS = new Xe(6042128);
function BS() {
  let e = Xg(512, 512, e => {
    e.fillStyle = `#a9d3ee`, e.fillRect(0, 0, 512, 512);
    for (let t = 0; t < 900; t++) e.fillStyle = `rgba(255,255,255,${.05 + Math.random() * .25})`, e.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 3, 1 + Math.random() * 3);
    e.strokeStyle = `rgba(255,255,255,0.75)`;
    for (let t = 0; t < 18; t++) {
      let t = Math.random() * 512,
        n = Math.random() * 512;
      e.lineWidth = .8 + Math.random() * 2, e.beginPath(), e.moveTo(t, n);
      for (let r = 0; r < 6; r++) t += (Math.random() - .5) * 120, n += (Math.random() - .5) * 120, e.lineTo(t, n);
      e.stroke();
    }
  });
  return e && (e.wrapS = e.wrapT = ke, e.repeat.set(5, 5)), e;
}
function VS() {
  return Xg(256, 256, e => {
    let t = e.createRadialGradient(128, 128, 0, 128, 128, 128);
    t.addColorStop(0, `#ffffff`), t.addColorStop(.7, `#ffffff`), t.addColorStop(1, `#000000`), e.fillStyle = t, e.fillRect(0, 0, 256, 256);
  });
}
function HS(e) {
  return Xg(512, 256, t => {
    t.fillStyle = e ? `#1d0f05` : `#121820`, t.fillRect(0, 0, 512, 256), t.strokeStyle = e ? `#ffb02e` : `#7fa7c9`, t.lineWidth = 10, t.strokeRect(8, 8, 496, 240), t.textAlign = `center`, t.fillStyle = `#ffffff`, t.font = `bold 40px Impact, sans-serif`, t.fillText(`CRUDE OIL / BARREL`, 256, 62), e ? (t.font = `bold 70px Impact, sans-serif`, t.fillStyle = `#8a8f96`, t.fillText(`₹90`, 130, 150), t.strokeStyle = `#ff3b2f`, t.lineWidth = 9, t.beginPath(), t.moveTo(60, 160), t.lineTo(200, 104), t.stroke(), t.font = `bold 120px Impact, sans-serif`, t.fillStyle = `#ffd04d`, t.fillText(`₹40`, 350, 175), t.font = `bold 34px Impact, sans-serif`, t.fillStyle = `#ff6a2a`, t.fillText(`SASTA TEL! LIMITED OFFER`, 256, 232)) : (t.font = `bold 120px Impact, sans-serif`, t.fillStyle = `#e8f1ff`, t.fillText(`₹90`, 256, 200));
  });
}
function US() {
  return Xg(256, 128, e => {
    e.fillStyle = `#1b2d4f`, e.fillRect(0, 0, 256, 128), e.fillStyle = `#c0261d`, e.fillRect(0, 44, 256, 40), e.fillStyle = `#ffffff`, e.font = `bold 26px Impact, sans-serif`, e.textAlign = `center`, e.fillText(`SASTA TEL`, 64, 74), e.fillText(`SASTA TEL`, 192, 74), e.fillStyle = `rgba(0,0,0,0.35)`;
    for (let t of [14, 112]) e.fillRect(0, t, 256, 6);
  });
}
function WS() {
  return Xg(512, 512, e => {
    let t = e.createRadialGradient(256, 256, 0, 256, 256, 256);
    t.addColorStop(0, `rgba(8,6,5,0.97)`), t.addColorStop(.78, `rgba(10,8,6,0.9)`), t.addColorStop(1, `rgba(10,8,6,0)`), e.fillStyle = t, e.fillRect(0, 0, 512, 512), e.globalCompositeOperation = `lighter`;
    let n = [`rgba(120,40,200,0.16)`, `rgba(30,170,190,0.14)`, `rgba(200,170,40,0.12)`, `rgba(200,60,120,0.12)`];
    for (let t = 0; t < 26; t++) {
      e.strokeStyle = n[t % n.length], e.lineWidth = 6 + Math.random() * 14, e.beginPath();
      let r = 40 + Math.random() * 170,
        i = Math.random() * Math.PI * 2;
      e.arc(256 + Math.cos(i) * 30, 256 + Math.sin(i) * 30, r, i, i + 1 + Math.random() * 2.5), e.stroke();
    }
  });
}
function GS() {
  let e = Xg(128, 256, e => {
    e.fillStyle = `#0a0705`, e.fillRect(0, 0, 128, 256);
    for (let t = 0; t < 40; t++) e.fillStyle = `rgba(${150 + Math.random() * 60},${110 + Math.random() * 40},${70 + Math.random() * 30},${.15 + Math.random() * .3})`, e.fillRect(Math.random() * 128, Math.random() * 256, 2 + Math.random() * 4, 20 + Math.random() * 60);
  });
  return e && (e.wrapS = e.wrapT = ke, e.repeat.set(2, 2)), e;
}
var KS = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `sky`, void 0), k(this, `metal`, new E({
      color: 2829619,
      metalness: .75,
      roughness: .32
    })), k(this, `rust`, new E({
      color: 9063202,
      metalness: .5,
      roughness: .55
    })), k(this, `crudeMat`, new E({
      color: jS,
      emissive: 1707268,
      roughness: .06,
      metalness: .35
    })), k(this, `segments`, []), k(this, `valve`, new x()), k(this, `wheel`, new x()), k(this, `board`, void 0), k(this, `boardAfter`, void 0), k(this, `boardGlow`, void 0), k(this, `gusher`, void 0), k(this, `gushMat`, void 0), k(this, `slick`, void 0), k(this, `flames`, []), k(this, `fireball`, void 0), k(this, `matchFlame`, void 0), k(this, `debris`, new e_(this.root)), k(this, `blobGeo`, new m(1, 1)), k(this, `barrelGeo`, new D(.26, .26, .8, 18)), k(this, `barrelMats`, void 0), k(this, `dir`, void 0), k(this, `startX`, void 0), k(this, `targetX`, void 0), k(this, `ignited`, !1), k(this, `blobAcc`, 0), k(this, `barrelCount`, 0), k(this, `landings`, []), k(this, `oilT`, 0), k(this, `ice`, void 0), k(this, `iceMat`, void 0), k(this, `spikes`, []), k(this, `feet`, new x()), k(this, `frostMat`, new E({
      color: FS,
      emissive: 2779802,
      emissiveIntensity: .45,
      roughness: .08,
      metalness: .1,
      transparent: !0,
      opacity: .82,
      flatShading: !0
    })), k(this, `snow`, void 0), k(this, `snowVel`, void 0), k(this, `vignette`, null), k(this, `feetShattered`, !1), k(this, `breathAcc`, 0), k(this, `skyTop`, new Xe()), k(this, `skyHorizon`, new Xe()), k(this, `id`, () => this.d.caster.char.id);
    let n = t.caster,
      r = t.target;
    this.dir = Math.sign(r.x - n.x) || n.facing, this.startX = n.x, this.targetX = r.x, t.scene.add(this.root), this.sky = new $g(this.root, t.scene, t.arena, IS.getHex(), LS.getHex());
    let i = BS();
    this.iceMat = new E({
      map: i,
      alphaMap: VS(),
      color: i ? 16777215 : FS,
      roughness: .12,
      metalness: .25,
      emissive: 1454925,
      emissiveIntensity: .35,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -1
    }), this.ice = new C(new ge(1, 56), this.iceMat), this.ice.rotation.x = -Math.PI / 2, this.ice.position.set(n.x, .008, 0), this.ice.scale.setScalar(.001), this.ice.visible = !1, this.root.add(this.ice);
    let a = new ie(.22, 1, 6);
    a.translate(0, .5, 0);
    let o = N ? 8 : 14;
    for (let t = 0; t < o; t++) {
      let r = new C(a, this.frostMat),
        i = t / (o - 1),
        s = t % 4 == 0,
        c = s ? (t % 8 == 0 ? -1 : 1) * (j + .8 + Math.random() * 1.5) : (i - .5) * (j * 2 + 3),
        l = .9 + Math.random() * 1.6;
      r.position.set(c, -l, s ? -.5 + Math.random() * 1.5 : -2.4 - Math.random() * 1.6), r.rotation.set((Math.random() - .5) * .5, Math.random() * 3, (Math.random() - .5) * .5), r.scale.set(.7 + Math.random() * .8, l, .7 + Math.random() * .8), r.visible = !1, this.root.add(r), this.spikes.push({
        m: r,
        at: e.SPIKES + Math.abs(c - n.x) * .045 + Math.random() * .1,
        h: l
      });
    }
    let s = new m(1, 0);
    for (let e = 0; e < 7; e++) {
      let t = new C(s, this.frostMat),
        n = e / 7 * Math.PI * 2;
      t.position.set(Math.cos(n) * .2, .12 + Math.random() * .12, Math.sin(n) * .16), t.scale.set(.16 + Math.random() * .08, .2 + Math.random() * .12, .16 + Math.random() * .08), t.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), this.feet.add(t);
    }
    this.feet.visible = !1, this.root.add(this.feet);
    let c = N ? 160 : 380,
      l = new Float32Array(c * 3);
    this.snowVel = new Float32Array(c);
    for (let e = 0; e < c; e++) l.set([(Math.random() - .5) * 22, Math.random() * 9, -4 + Math.random() * 9], e * 3), this.snowVel[e] = .8 + Math.random() * 1.2;
    let u = new we();
    if (u.setAttribute(`position`, new Ee(l, 3)), this.snow = new xe(u, new Ge({
      color: 16777215,
      size: .09,
      map: typeof document > `u` ? null : Ct(),
      transparent: !0,
      opacity: 0,
      depthWrite: !1
    })), this.snow.frustumCulled = !1, this.snow.visible = !1, this.root.add(this.snow), typeof document < `u`) {
      let e = document.createElement(`div`);
      e.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:25;opacity:0;transition:opacity .25s;background:radial-gradient(ellipse at center, rgba(200,235,255,0) 52%, rgba(200,235,255,0.35) 78%, rgba(235,248,255,0.8) 100%);`, document.body.append(e), this.vignette = e;
    }
    let d = n.x + this.dir * .75,
      f = r.x,
      p = Math.abs(f - d),
      g = Math.max(3, Math.min(8, Math.round(p / .55))),
      _ = p / g,
      v = new D(.12, .12, _ * .98, 14);
    v.rotateZ(Math.PI / 2);
    let y = new D(.17, .17, .07, 16);
    y.rotateZ(Math.PI / 2);
    for (let t = 0; t < g; t++) {
      let n = d + this.dir * _ * (t + .5),
        r = new C(v, this.metal),
        i = new C(y, this.rust);
      i.position.x = this.dir * _ / 2, r.add(i), r.position.set(n, -.5, -.05), r.castShadow = !0, this.root.add(r), this.segments.push({
        m: r,
        at: e.PIPE + t / g * .7,
        x: n
      });
    }
    let b = new C(new D(.08, .1, .85, 12), this.metal);
    b.position.y = .42, this.valve.add(b);
    let ee = new C(new pe(.26, .035, 8, 28), new E({
      color: 12592669,
      metalness: .4,
      roughness: .4
    }));
    this.wheel.add(ee);
    for (let e = 0; e < 4; e++) {
      let t = new C(new D(.018, .018, .5, 6), ee.material);
      t.rotation.z = e * Math.PI / 4, this.wheel.add(t);
    }
    this.wheel.position.y = .9, this.wheel.rotation.x = Math.PI / 2, this.valve.add(this.wheel), this.valve.position.set(d, -1.2, .05), this.root.add(this.valve);
    let te = HS(!1);
    this.boardAfter = HS(!0), this.board = new C(new S(3.2, 1.6), new h({
      map: te,
      color: te ? 16777215 : 2241348,
      transparent: !0,
      opacity: 0,
      fog: !1,
      side: 2
    })), this.board.position.set((n.x + r.x) / 2, 3.9, -2.6), this.root.add(this.board), this.boardGlow = M(16756782, 5, 0), this.boardGlow.position.copy(this.board.position).add(new O(0, 0, -.1)), this.root.add(this.boardGlow);
    let ne = GS();
    this.gushMat = new E({
      color: ne ? 16777215 : jS,
      map: ne,
      emissive: 1181700,
      roughness: .08,
      metalness: .3,
      transparent: !0,
      opacity: .96
    });
    let re = new D(.22, .42, 1, 18, 1, !0);
    re.translate(0, .5, 0), this.gusher = new C(re, this.gushMat), this.gusher.position.set(r.x, 0, 0), this.gusher.scale.set(1, .001, 1), this.gusher.visible = !1, this.root.add(this.gusher), this.slick = new C(new ge(1, 48), new E({
      map: WS(),
      color: 16777215,
      roughness: .05,
      metalness: .4,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2
    })), this.slick.rotation.x = -Math.PI / 2, this.slick.position.set(r.x, .013, 0), this.slick.scale.setScalar(.001), this.root.add(this.slick);
    let ae = US(),
      oe = new E({
        map: ae,
        color: ae ? 16777215 : 1781071,
        metalness: .5,
        roughness: .45
      }),
      se = new E({
        color: 1385019,
        metalness: .6,
        roughness: .4
      });
    this.barrelMats = [oe, se, se];
    for (let e = 0; e < Math.round(14 * Math.max(.6, W)); e++) {
      let t = Math.random() * Math.PI * 2,
        n = Math.sqrt(Math.random()) * 1.6,
        r = M(e % 3 ? MS : NS, 1, 0);
      this.root.add(r), this.flames.push({
        s: r,
        x: Math.cos(t) * n,
        z: Math.sin(t) * n * .6,
        phase: Math.random() * 6,
        size: .8 + Math.random() * .9
      });
    }
    this.fireball = M(MS, 1, 0), this.root.add(this.fireball), this.matchFlame = M(NS, .35, 0), this.root.add(this.matchFlame), t.audio.sfx(`winter_wind`, 1);
  }
  summonPose(e, t) {
    return F(V(e, this.id()), {
      rootY: -.05 * t,
      hipsT: 0,
      spineT: 0,
      spineF: -.12 * t,
      headF: -.3 * t,
      headT: .2,
      rShF: .2 + 2.2 * t,
      rShO: .2 + .55 * t,
      rShT: .2,
      rEl: .25,
      rHand: 1,
      lShF: .2 + 2.2 * t,
      lShO: .2 + .55 * t,
      lShT: .2,
      lEl: .25,
      lHand: 1
    });
  }
  skatePose(e, t) {
    let n = e * .35,
      r = Math.sin(n * 9);
    return F(Kl(n, this.d.target.char.id), {
      spineF: -.15 * t,
      spineS: .25 * r * t,
      headF: -.2 * t,
      headT: .3 * r * t,
      lShF: .6 * t,
      lShO: 1.35 * t + .25 * r * t,
      lEl: .25,
      lHand: 1,
      rShF: .6 * t,
      rShO: 1.35 * t - .25 * r * t,
      rEl: .25,
      rHand: 1,
      lThF: .45 * r * t,
      rThF: -.45 * r * t,
      lKn: .35 * t,
      rKn: .35 * t
    });
  }
  shiverPose(e) {
    let t = Math.sin(e * 45) * .03;
    return F(Kl(e * .35, this.d.target.char.id), {
      spineF: .15,
      headF: .25 + t,
      headT: t,
      lShF: 1.1 + t,
      lShO: -.2,
      lShT: -.9,
      lEl: 2,
      lHand: 1,
      rShF: 1.1 - t,
      rShO: -.2,
      rShT: -.9,
      rEl: 2,
      rHand: 1,
      lKn: .25,
      rKn: .25
    });
  }
  presentPose(e, t) {
    return F(V(e, this.id()), {
      rootY: -.03,
      hipsT: 0,
      spineT: .1 * t,
      spineF: .02,
      headF: -.08 * t,
      headT: .25,
      rShF: .25 + 1 * t,
      rShO: .35 * t,
      rShT: .5 * t,
      rEl: .35,
      rHand: 1,
      lShF: -.45,
      lShO: .15,
      lShT: .3,
      lEl: 1.5,
      lHand: 0
    });
  }
  valvePose(e, t) {
    let n = Math.sin(t * Math.PI * 2) * .25;
    return F(V(e, this.id()), {
      rootY: -.06,
      spineF: .28,
      spineT: .1,
      headF: .25,
      headT: .15,
      rShF: 1.25,
      rShO: .05 + n * .4,
      rShT: .2,
      rEl: .9 - n,
      rHand: 0,
      rWf: n,
      lShF: 1.25,
      lShO: .05 - n * .4,
      lShT: .2,
      lEl: .9 + n,
      lHand: 0,
      lWf: -n
    });
  }
  matchPose(e, t) {
    return I(F(V(e, this.id()), {
      spineF: .05,
      headF: .3,
      headT: .2,
      rShF: .35,
      rShO: .1,
      rShT: -.3,
      rEl: 1.3,
      rHand: 0,
      lShF: .4,
      lShO: .05,
      lShT: -.5,
      lEl: 1.5,
      lHand: 0
    }), F(V(e, this.id()), {
      spineF: .12,
      spineT: .25,
      headF: .1,
      headT: .35,
      rShF: 1.3,
      rShO: -.1,
      rShT: .6,
      rEl: .15,
      rHand: 1,
      rWf: -.5,
      lShF: -.4,
      lShO: .15,
      lShT: .3,
      lEl: 1.5,
      lHand: 0
    }), t);
  }
  cuffPose(e) {
    return F(V(e, this.id()), {
      hipsT: 0,
      spineT: .05,
      spineF: .05,
      headF: .3,
      headT: .25,
      rShF: .12,
      rShO: .12,
      rShT: -.8,
      rEl: 1.55,
      rHand: 0,
      rWf: .3,
      lShF: .18,
      lShO: .1,
      lShT: -.85,
      lEl: 1.7,
      lHand: 1,
      lWf: .4
    });
  }
  slipPose(e, t) {
    let n = Math.sin(e * 9);
    return F(Kl(e, this.d.target.char.id), {
      spineF: -.25 * t,
      headF: -.35 * t,
      headT: .2 * n * t,
      lShF: 1.4 * t + .4 * n * t,
      lShO: 1.1 * t,
      lEl: .5,
      lHand: 1,
      rShF: 1.4 * t - .4 * n * t,
      rShO: 1.1 * t,
      rEl: .5,
      rHand: 1,
      lThF: .35 * n * t,
      rThF: -.35 * n * t,
      lKn: .3 * t,
      rKn: .3 * t
    });
  }
  step(t) {
    let n = this.d,
      r = e,
      i = this.t;
    if (this.advance(t, 0), this.stepWinter(t, this.t, i), this.t < r.WINTER) {
      this.debris.update(t);
      return;
    }
    let a = i - r.WINTER + r.SKIP,
      o = this.t - r.WINTER + r.SKIP;
    this.oilT = o;
    let s = n.caster,
      c = n.target,
      l = this.dir;
    s.facing = l;
    let u = e => Zg(o, a, e);
    u(r.SKIP + .05) && (n.speech(`caster`, `Ab garmi chahiye? Sasta tel lo!`), n.audio.startDrone(), n.audio.reverseBeeps(3)), u(r.CRASH + .15) && n.speech(`target`, `Itna sasta?!`), u(r.IGNITE + 1.1) && n.speech(`caster`, `Discount khatam.`);
    let d = z(G(o, .1, r.DUSK)) * (1 - z(G(o, r.CLEAR, r.END - .1))),
      f = G(o, r.SKIP, r.DUSK);
    this.sky.tint(this.skyTop.copy(IS).lerp(RS, f), this.skyHorizon.copy(LS).lerp(zS, f));
    let p = Math.max(d, 1 - f);
    this.sky.set(p, .65 + .3 * p);
    let m = R(G(o, .4, 1.1)) * (1 - z(G(o, r.CLEAR - .3, r.CLEAR + .6))),
      h = this.board.material;
    Qg(this.board, m);
    let g = G(o, r.CRASH - .2, r.CRASH + .25);
    this.board.rotation.z = g > 0 && g < 1 ? Math.sin(o * 50) * .06 * (1 - g) : 0, this.board.position.y = 3.9 - (g > 0 ? Math.sin(Math.min(1, g) * Math.PI) * .25 : 0), u(r.CRASH) && this.boardAfter && (h.map = this.boardAfter, h.needsUpdate = !0), Qg(this.boardGlow, o >= r.CRASH ? m * (.35 + .15 * Math.sin(o * 8)) : 0), u(r.CRASH) && (n.audio.kaching(1), n.flash(`rgba(255,200,80,0.45)`, 180), n.popup(`₹40 ONLY!`, this.v1.copy(this.board.position).setY(3.1).setZ(.4), `#ffd04d`), n.arena.cheer(.8));
    for (let e of this.segments) {
      if (o < e.at) continue;
      let i = R(G(o, e.at, e.at + .18)),
        s = z(G(o, r.CLEAR + .2, r.END - .2)),
        c = o > r.VALVE && o < r.GUSH + .3 ? Math.max(0, Math.sin((o - r.VALVE) * 14 - Math.abs(e.x - this.startX) * 2.5)) * .18 : 0;
      e.m.position.y = -.45 + .6 * i - .6 * s, e.m.scale.set(1, 1 + c, 1 + c), Zg(o, a, e.at) && (n.fx.dust(this.v1.set(e.x, .05, 0), .7), n.fx.particles.emit(this.v1.set(e.x, .1, 0), {
        count: Math.round(10 * W),
        speed: 3,
        color: 6967352,
        life: .6,
        size: .1,
        gravity: 8,
        drag: 1,
        jitter: .25
      }), n.audio.metalCrunch(), n.cam.shake(.08, .12)), c > .1 && Math.random() < t * 10 * W && (this.v2.set(0, 1, .3), n.fx.particles.emit(this.v1.set(e.x + l * .2, .25, .1), {
        count: 2,
        speed: 2.4,
        color: jS,
        life: .6,
        size: .1,
        gravity: 9,
        dir: this.v2,
        spread: .4
      }));
    }
    let _ = R(G(o, r.PIPE, r.PIPE + .3)) * (1 - z(G(o, r.CLEAR + .2, r.END - .2)));
    this.valve.position.y = -1.2 + 1.2 * _;
    let v = G(o, r.VALVE - .45, r.CRASH + .15);
    this.wheel.rotation.y = -v * Math.PI * 2.5, u(r.VALVE - .4) && (n.audio.startLoop(`engine_loop`, .5), n.speech(`caster`, `Valve khol do.`)), u(r.GUSH + .8) && n.audio.stopLoop(.6);
    let y = this.startX + l * .32;
    if (o < r.PIPE + .6) this.casterPose = I(this.cuffPose(o), this.presentPose(o, z(G(o, .2, 1))), z(G(o, r.SKIP, r.SKIP + .35)));else if (o < r.VALVE - .45) {
      let e = z(G(o, r.PIPE + .6, r.VALVE - .45));
      s.x = this.startX + (y - this.startX) * e, this.casterPose = I(this.presentPose(o, 1 - e), this.valvePose(o, 0), e);
    } else if (o < r.CRASH + .35) this.casterPose = this.valvePose(o, v * 2.5);else if (o < r.MATCH) {
      let e = z(G(o, r.CRASH + .35, r.CRASH + 1));
      s.x = y + (this.startX - y) * e, this.casterPose = I(this.valvePose(o, 0), this.cuffPose(o), e);
    } else this.casterPose = o < r.IGNITE + .6 ? this.matchPose(o, R(G(o, r.FLICK - .12, r.FLICK + .06))) : I(this.matchPose(o, 1), this.cuffPose(o), z(G(o, r.IGNITE + .6, r.IGNITE + 1.3)));
    if (s.x = Math.max(-j, Math.min(j, s.x)), o >= r.GUSH && o < r.CLEAR + .6) {
      let e = R(G(o, r.GUSH, r.GUSH + .35)),
        i = z(G(o, r.IGNITE + .2, r.CLEAR + .5)),
        a = Math.max(.001, (5.5 + Math.sin(o * 13) * .25) * e * (1 - i));
      this.gusher.visible = a > .01, this.gusher.position.x = this.targetX, this.gusher.scale.set(1 + .1 * Math.sin(o * 21), a, 1 + .1 * Math.cos(o * 17));
      let s = this.gushMat.map;
      if (s && (s.offset.y = -o * 2.2), this.ignited) {
        let e = G(o, r.IGNITE, r.IGNITE + .3);
        this.gushMat.emissive.setRGB(.07 + .9 * e, .03 + .35 * e, .01);
      }
      for (u(r.GUSH) && (n.audio.boom(), n.audio.plop(), n.cam.shake(.45, .5), n.fx.shockwave(this.v1.set(this.targetX, .05, 0), 3810320, .6, 2), n.popup(`SASTA TEL!`, this.v1.set(this.targetX, 3.2, .3), `#ffb02e`), n.arena.cheer(1)), this.blobAcc += t * 36 * W * e * (1 - i); this.blobAcc > 1;) {
        --this.blobAcc;
        let e = new C(this.blobGeo, this.crudeMat),
          t = .06 + Math.random() * .1;
        e.scale.set(t, t * (1.2 + Math.random()), t), e.position.set(this.targetX + (Math.random() - .5) * .3, a * (.75 + Math.random() * .25), (Math.random() - .5) * .3);
        let n = new O((Math.random() - .5) * 4, 1 + Math.random() * 3, (Math.random() - .5) * 3);
        this.debris.add(e, n, new O(Math.random() * 6, Math.random() * 6, 0), 1.2 + Math.random() * .6);
      }
      Math.random() < t * 24 * W * e * (1 - i) && n.fx.particles.emit(this.v1.set(this.targetX, a * .9, 0), {
        count: 3,
        speed: 3.5,
        color: jS,
        life: 1.1,
        size: .14,
        gravity: 9,
        drag: .4,
        jitter: .2
      }), Math.random() < t * 4 && n.audio.plop();
    } else this.gusher.visible = !1;
    let b = R(G(o, r.GUSH + .1, r.GUSH + 1.2)),
      ee = G(o, r.CLEAR + .2, r.END);
    this.slick.position.x = this.targetX, this.slick.scale.set(Math.max(.001, b * 1.9), Math.max(.001, b * 1.3), 1), Qg(this.slick, .92 * b * (1 - ee));
    let x = Math.round(6 * Math.max(.6, W));
    for (; this.barrelCount < x && o >= r.BARRELS + this.barrelCount * .18;) this.dropBarrel(this.barrelCount++);
    for (let e = this.landings.length - 1; e >= 0; e--) {
      let t = this.landings[e];
      o < t.at || (this.landings.splice(e, 1), n.audio.crateCrash(), n.fx.dust(this.v1.set(t.m.position.x, .05, t.m.position.z), .6));
    }
    if (this.ignited) this.targetPose = null, c.update(et(), s.x);else if (o < r.GUSH) this.targetPose = this.shiverPose(o);else {
      let e = R(G(o, r.GUSH, r.GUSH + .3));
      this.targetPose = this.slipPose(o, e), c.x = Math.max(-j, Math.min(j, this.targetX + l * .18 * Math.sin((o - r.GUSH) * 5) * e)), c.y = Math.max(0, .15 * Math.sin((o - r.GUSH) * 10) * (1 - G(o, r.MATCH, r.IGNITE)));
    }
    if (n.casterRig.handWorld(`r`, this.v3), o >= r.MATCH && o < r.FLICK) this.matchFlame.position.copy(this.v3), Qg(this.matchFlame, .9), this.matchFlame.scale.setScalar(.3 + .08 * Math.sin(o * 40)), u(r.MATCH) && (n.audio.snap(), n.fx.particles.emit(this.v1.copy(this.v3), {
      count: 8,
      speed: 1.5,
      color: NS,
      life: .3,
      size: .05,
      drag: 3
    }));else if (o >= r.FLICK && o < r.IGNITE) {
      let e = G(o, r.FLICK, r.IGNITE),
        t = this.v3.x + (this.targetX - l * .6 - this.v3.x) * e,
        i = this.v3.y + (.05 - this.v3.y) * e + Math.sin(e * Math.PI) * .8;
      this.matchFlame.position.set(t, i, .1), Qg(this.matchFlame, .95), Math.random() < .6 && n.fx.particles.emit(this.v1.set(t, i, .1), {
        count: 1,
        speed: .3,
        color: NS,
        life: .25,
        size: .06,
        drag: 2
      }), u(r.FLICK) && n.audio.whoosh();
    } else Qg(this.matchFlame, 0);
    if (!this.ignited && o >= r.IGNITE && this.ignite(), this.ignited) {
      let e = G(o, r.IGNITE, r.IGNITE + .35),
        i = 1 - z(G(o, r.IGNITE + 1.2, r.CLEAR + .6));
      this.fireball.position.set(this.targetX, 1.6 + e * 1.2, .2), this.fireball.scale.setScalar(1 + R(e) * 6.5), Qg(this.fireball, (1 - e * .4) * i);
      for (let e of this.flames) {
        let t = R(G(o, r.IGNITE, r.IGNITE + .5)),
          n = .75 + .25 * Math.sin(o * 17 + e.phase);
        e.s.position.set(this.targetX + e.x * t * 1.1, .35 + e.size * .35 * n, e.z * t), e.s.scale.set(e.size * .8, e.size * 1.4 * n, 1), Qg(e.s, .85 * t * i);
      }
      Math.random() < t * 30 * W * i && (this.v2.set(0, 1, 0), n.fx.particles.emit(this.v1.set(this.targetX + (Math.random() - .5) * 2.4, .3, (Math.random() - .5) * 1.4), {
        count: 2,
        speed: 2.4,
        color: Math.random() < .5 ? MS : NS,
        life: .6,
        size: .18,
        gravity: -2,
        drag: 1,
        dir: this.v2,
        spread: .35
      })), Math.random() < t * 10 * W * i && (this.v2.set(0, 1, 0), n.fx.particles.emit(this.v1.set(this.targetX + (Math.random() - .5) * 1.6, 1.4, -.4), {
        count: 1,
        speed: 1.2,
        color: PS,
        life: 2,
        size: 1.2,
        gravity: -.6,
        drag: .6,
        dir: this.v2,
        spread: .3
      }));
    }
    this.debris.update(t), u(r.CLEAR) && n.audio.setDrone(0, 1.2), this.stepCamera(o), o >= r.END && (s.y = 0, this.done = !0);
  }
  stepWinter(t, n, r) {
    let i = this.d,
      a = e,
      o = i.caster,
      s = i.target,
      c = this.dir,
      l = e => Zg(n, r, e),
      u = n - a.WINTER + a.SKIP,
      d = n < a.WINTER,
      f = R(G(n, 0, .5)) * (1 - G(u, a.SKIP, a.DUSK));
    this.vignette && (this.vignette.style.opacity = String(f * (N ? .7 : 1))), d && (o.facing = c, this.sky.set(f, .65 + .3 * f), l(.05) && i.speech(`caster`, `General Winter!`), l(a.FREEZE) && (i.audio.sfx(`ice_crack`, 1), i.audio.thunder(), i.flash(`rgba(210,240,255,0.7)`, 220), i.cam.shake(.35, .45), i.fx.shockwave(this.v1.set(o.x, .05, 0), 14677247, 1.1, 9), i.fx.shockwave(this.v1.set(o.x, 1.2, 0), 16777215, .4, 1.4, !0), i.casterRig.handWorld(`r`, this.v1), i.fx.particles.emit(this.v1, {
      count: Math.round(50 * W),
      speed: 6,
      color: 15399167,
      life: .9,
      size: .14,
      drag: 1.6
    }), i.casterRig.handWorld(`l`, this.v1), i.fx.particles.emit(this.v1, {
      count: Math.round(50 * W),
      speed: 6,
      color: FS,
      life: .9,
      size: .14,
      drag: 1.6
    }), i.popup(`GENERAL WINTER!`, this.v1.set((o.x + s.x) / 2, 3.2, .4), `#bfe8ff`), i.arena.cheer(.8)), l(a.SLIDE) && i.audio.sfx(`snow_crunch`, .9), l(a.SLIDE + .25) && i.speech(`target`, `Itni thand?!`), l(a.FEET) && (i.audio.sfx(`ice_crack`, 1, 1.15), i.cam.shake(.15, .2), i.fx.particles.emit(this.v1.set(s.x, .2, 0), {
      count: Math.round(30 * W),
      speed: 3,
      color: 15399167,
      life: .6,
      size: .1,
      gravity: 4,
      drag: 1.2
    }), i.popup(`FROZEN!`, this.v1.set(s.x, 2.5, .3), `#dff4ff`)));
    let p = R(G(n, a.FREEZE, a.FREEZE + .7)),
      m = this.ignited ? G(u, a.IGNITE, a.IGNITE + .9) : 0;
    this.ice.scale.setScalar(Math.max(.001, p * 11)), this.iceMat.opacity = .82 * p * (1 - m), this.ice.visible = this.iceMat.opacity > .002, m > 0 && m < 1 && Math.random() < t * 14 * W && (this.v2.set(0, 1, 0), i.fx.particles.emit(this.v1.set(this.targetX + (Math.random() - .5) * 5, .1, (Math.random() - .5) * 2), {
      count: 1,
      speed: 1.2,
      color: 14212578,
      life: 1.6,
      size: 1,
      gravity: -.6,
      drag: .8,
      dir: this.v2,
      spread: .3
    }));
    let h = 0;
    for (let e of this.spikes) {
      let t = R(G(n, e.at, e.at + .22)),
        o = z(G(u, a.DUSK - .3, a.PIPE + .2));
      e.m.visible = t > 0 && o < 1, e.m.position.y = -e.h * (1 - t) - e.h * 1.05 * o, Zg(n, r, e.at) && (i.fx.particles.emit(this.v1.set(e.m.position.x, .2, e.m.position.z), {
        count: Math.round(10 * W),
        speed: 3.5,
        color: 15399167,
        life: .5,
        size: .09,
        gravity: 8,
        drag: 1
      }), h++);
    }
    h > 0 && i.audio.sfx(`ice_shatter`, .8, .9 + Math.random() * .25);
    let g = R(G(n, .1, .6)) * (1 - G(u, a.SKIP, a.DUSK + .2));
    if (this.snow.visible = g > .01, this.snow.visible) {
      this.snow.material.opacity = .9 * g;
      let e = this.snow.geometry.getAttribute(`position`),
        n = e.array;
      for (let e = 0; e < this.snowVel.length; e++) {
        let r = this.snowVel[e];
        n[e * 3] += c * 2.6 * r * t, n[e * 3 + 1] -= 1.3 * r * t, (n[e * 3 + 1] < 0 || Math.abs(n[e * 3]) > 11) && (n[e * 3] = -c * 11 + Math.random() * 22 * c * .9, n[e * 3 + 1] = 2 + Math.random() * 7);
      }
      e.needsUpdate = !0;
    }
    n > a.FREEZE && u < a.GUSH && (this.breathAcc += t, this.breathAcc > .5 && (this.breathAcc = 0, i.targetRig.headWorld(this.v1), this.v1.x -= c * .15, this.v2.set(-c, .2, .3), i.fx.particles.emit(this.v1, {
      count: 5,
      speed: .7,
      color: 15661311,
      life: .9,
      size: .2,
      gravity: -.3,
      drag: 1.5,
      dir: this.v2,
      spread: .4
    })));
    let _ = R(G(n, a.FEET, a.FEET + .25));
    if (this.feet.visible = _ > 0 && !this.feetShattered, this.feet.position.set(s.x, 0, 0), this.feet.scale.setScalar(Math.max(.001, _)), !this.feetShattered && u >= a.GUSH) {
      this.feetShattered = !0;
      for (let e of this.feet.children) {
        let t = new C(e.geometry, this.frostMat);
        t.position.copy(e.position).add(this.feet.position), t.scale.copy(e.scale).multiplyScalar(.7);
        let n = Math.random() * Math.PI * 2;
        this.debris.add(t, new O(Math.cos(n) * 3, 3 + Math.random() * 3, Math.sin(n) * 2), new O(8, 6, 4), 1.2);
      }
      i.audio.sfx(`ice_shatter`, 1);
    }
    if (!d) return;
    this.casterPose = I(this.summonPose(n, R(G(n, .05, .35))), this.cuffPose(n), z(G(n, 1.2, 1.7)));
    let v = G(n, a.SLIDE, a.FEET),
      y = Math.sin(v * Math.PI) * (.95 + .2 * Math.sin(v * Math.PI * 3));
    s.x = Math.max(-j, Math.min(j, this.targetX + c * y)), s.y = 0, n < a.FEET ? (this.targetPose = I(Kl(n, s.char.id), this.skatePose(n, 1), R(G(n, a.SLIDE - .25, a.SLIDE + .15))), v > 0 && v < 1 && Math.random() < t * 30 * W && (this.v2.set(-c, .6, 0), i.fx.particles.emit(this.v1.set(s.x, .05, 0), {
      count: 2,
      speed: 2,
      color: 15399167,
      life: .4,
      size: .07,
      gravity: 6,
      drag: 1,
      dir: this.v2,
      spread: .6
    }))) : this.targetPose = I(this.skatePose(n, 1), this.shiverPose(n), R(G(n, a.FEET, a.FEET + .3))), this.stepWinterCamera(n);
  }
  stepWinterCamera(t) {
    let n = this.d,
      r = e,
      i = n.caster,
      a = n.target,
      o = this.dir,
      s = (i.x + this.targetX) / 2;
    t < r.FREEZE + .25 ? n.cam.set(this.v1.set(i.x + o * 1.7, .75, 3.4), this.v2.set(i.x, 1.9, 0), t < .2 ? 10 : 3, 46) : t < r.FEET - .05 ? n.cam.set(this.v1.set(s, 3, 9.4), this.v2.set(s + o * .6, .7, 0), 2.4, 52) : n.cam.set(this.v1.set(a.x - o * 1.5, .85, 3.3), this.v2.set(a.x, .75, 0), 3.5, 44);
  }
  dropBarrel(t) {
    let n = new C(this.barrelGeo, this.barrelMats),
      r = t % 2 ? 1 : -1;
    n.position.set(this.targetX + r * (.7 + Math.random() * .9), 5.5 + Math.random() * 1.5, -.6 + Math.random() * 1.2), n.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), n.castShadow = !0;
    let i = new O(-r * (.4 + Math.random() * .8), -1, (Math.random() - .5) * .8);
    this.debris.add(n, i, new O(Math.random() * 4, Math.random() * 2, Math.random() * 4), e.END - e.BARRELS - t * .18 + .4, 14), this.landings.push({
      m: n,
      at: this.oilT + .52
    });
  }
  ignite() {
    let e = this.d,
      t = e.target;
    this.ignited = !0, Qg(this.matchFlame, 0), this.landSuperHit(t.hp, this.dir, 4.8, 8.2);
    let n = this.v1.set(this.targetX, 1, 0);
    e.fx.particles.emit(n, {
      count: Math.round(140 * W),
      speed: 8,
      color: MS,
      life: .9,
      size: .2,
      gravity: -1,
      drag: 1.6
    }), e.fx.particles.emit(n, {
      count: Math.round(60 * W),
      speed: 5,
      color: NS,
      life: .7,
      size: .3,
      drag: 2
    }), e.fx.particles.emit(n, {
      count: Math.round(30 * W),
      speed: 2,
      color: PS,
      life: 2.2,
      size: 1.4,
      gravity: -.8,
      drag: .8
    }), e.fx.shockwave(n, 16765562, .5, 1.2, !0), e.fx.shockwave(this.v2.set(this.targetX, .05, 0), MS, .9, 2.6), e.flash(`rgba(255,170,60,0.9)`, 320), e.cam.shake(.75, .8), e.audio.boom(), e.audio.thunder(), e.audio.sfx(`big_blast`, 1), e.popup(`DHAMAKA!`, this.v2.set(this.targetX, 3, .3), `#ff8a1a`), e.arena.cheer(1.5);
  }
  stepCamera(t) {
    let n = this.d,
      r = e,
      i = n.caster,
      a = this.dir,
      o = this.targetX,
      s = (i.x + o) / 2,
      c = this.v1,
      l = this.v2;
    t < r.PIPE ? (c.set(i.x - a * 2, 1, 5.4), l.set(s, 2.6, -2), n.cam.set(c, l, t < .2 ? 10 : 2.4, 50)) : t < r.VALVE - .45 ? (c.set(s, 2, 8.2), l.set(s, .6, 0), n.cam.set(c, l, 3, 46)) : t < r.CRASH + .35 ? (c.set(i.x + a * 1.6, 1.4, 3.2), l.set(i.x + a * .4, 1.3, 0), n.cam.set(c, l, 3.5, 42)) : t < r.MATCH ? (c.set(o - a * 3.2, .7, 5.2), l.set(o, 2.6, 0), n.cam.set(c, l, 3, 50)) : t < r.FLICK + .15 ? (c.set(i.x + a * 1.4, 1.5, 2.6), l.set(i.x + a * .3, 1.25, 0), n.cam.set(c, l, 4, 38)) : t < r.IGNITE + 1.2 ? (c.set(s, 2.4, 9), l.set(o - a * .6, 1.4, 0), n.cam.set(c, l, 3.5, 48)) : (c.set(s, 2.4, 8.4), l.set(s, 1.1, 0), n.cam.set(c, l, 2, 44));
  }
  dispose() {
    let e = this.d;
    e.audio.stopDrone(.8), e.audio.stopLoop(.2), this.vignette?.remove(), this.sky.dispose(), this.debris.clear(), e.scene.remove(this.root), t_(this.root), this.blobGeo.dispose(), this.barrelGeo.dispose();
  }
};
k(KS, `WINTER`, 2.2), k(KS, `SKIP`, .4), k(KS, `FREEZE`, .35), k(KS, `SPIKES`, .55), k(KS, `SLIDE`, .6), k(KS, `FEET`, 1.6), k(KS, `DUSK`, 1.1), k(KS, `PIPE`, 1.5), k(KS, `VALVE`, 2.75), k(KS, `CRASH`, 3), k(KS, `GUSH`, 3.35), k(KS, `BARRELS`, 3.9), k(KS, `MATCH`, 5.25), k(KS, `FLICK`, 5.6), k(KS, `IGNITE`, 6.05), k(KS, `CLEAR`, 6.8), k(KS, `END`, 7.6);
var qS = 4938290,
  JS = 16753210,
  YS = 9276036,
  XS = 16718352,
  ZS = .42,
  QS = .3;
function $S() {
  let e = Xg(512, 64, e => {
    e.fillStyle = `#f2c200`, e.fillRect(0, 0, 512, 64), e.fillStyle = `#141414`;
    for (let t = -64; t < 512; t += 48) e.beginPath(), e.moveTo(t, 64), e.lineTo(t + 24, 64), e.lineTo(t + 64, 0), e.lineTo(t + 40, 0), e.fill();
    e.fillStyle = `#141414`, e.fillRect(0, 18, 512, 28), e.fillStyle = `#ff3a2a`, e.font = `bold 22px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`DO NOT PRESS  •  DO NOT PRESS  •  DO NOT PRESS`, 256, 33);
  });
  return e && (e.wrapS = ke), e;
}
function eC() {
  return Xg(256, 256, e => {
    let t = e.createRadialGradient(128, 128, 0, 128, 128, 128);
    t.addColorStop(0, `rgba(10,6,4,0.95)`), t.addColorStop(.5, `rgba(25,14,8,0.7)`), t.addColorStop(1, `rgba(25,14,8,0)`), e.fillStyle = t, e.fillRect(0, 0, 256, 256), e.strokeStyle = `rgba(0,0,0,0.6)`;
    for (let t = 0; t < 26; t++) {
      let t = Math.random() * Math.PI * 2;
      e.lineWidth = 2 + Math.random() * 4, e.beginPath(), e.moveTo(128 + Math.cos(t) * 40, 128 + Math.sin(t) * 40), e.lineTo(128 + Math.cos(t) * (90 + Math.random() * 35), 128 + Math.sin(t) * (90 + Math.random() * 35)), e.stroke();
    }
  });
}
function tC() {
  return Xg(512, 512, e => {
    e.strokeStyle = `#ff2a1a`, e.shadowColor = `#ff2a1a`, e.shadowBlur = 18, e.lineWidth = 10, e.beginPath(), e.arc(256, 256, 230, 0, Math.PI * 2), e.stroke(), e.lineWidth = 6, e.setLineDash([28, 18]), e.beginPath(), e.arc(256, 256, 175, 0, Math.PI * 2), e.stroke(), e.setLineDash([]), e.lineWidth = 8;
    for (let t = 0; t < 4; t++) {
      let n = t * Math.PI / 2;
      e.beginPath(), e.moveTo(256 + Math.cos(n) * 120, 256 + Math.sin(n) * 120), e.lineTo(256 + Math.cos(n) * 250, 256 + Math.sin(n) * 250), e.stroke();
    }
    e.beginPath(), e.arc(256, 256, 26, 0, Math.PI * 2), e.stroke();
  });
}
function nC(e, t, n) {
  let r = new x(),
    i = new C(new D(.11, .11, 1.1, 12), e);
  r.add(i);
  let a = new C(new ie(.11, .32, 12), t);
  a.position.y = .71, r.add(a);
  let o = new C(new D(.115, .115, .08, 12), t);
  o.position.y = .32, r.add(o);
  for (let e = 0; e < 4; e++) {
    let t = new C(new T(.02, .26, .16), n),
      i = e / 4 * Math.PI * 2;
    t.position.set(Math.cos(i) * .15, -.44, Math.sin(i) * .15), t.rotation.y = -i, r.add(t);
  }
  return r;
}
var rC = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `sky`, void 0), k(this, `alarm`, void 0), k(this, `launcher`, new x()), k(this, `missiles`, []), k(this, `strikes`, []), k(this, `blasts`, []), k(this, `reticle`, void 0), k(this, `reticleInner`, void 0), k(this, `scorchMat`, void 0), k(this, `debris`, new e_(this.root)), k(this, `rockGeo`, new f(1, 0)), k(this, `rockMat`, new E({
      color: 3814188,
      roughness: 1
    })), k(this, `dir`, void 0), k(this, `padX`, void 0), k(this, `startX`, void 0), k(this, `buttonX`, void 0), k(this, `button`, new x()), k(this, `dome`, void 0), k(this, `domeMat`, void 0), k(this, `buttonGlow`, void 0), k(this, `hit`, !1), k(this, `engineOn`, !1);
    let n = t.caster,
      r = t.target;
    this.dir = Math.sign(r.x - n.x) || n.facing, t.scene.add(this.root), this.sky = new $g(this.root, t.scene, t.arena, 851968, 6951942), this.alarm = new c(16719888, 0, 16, 1.6), this.alarm.position.set(n.x, 5, 2), this.root.add(this.alarm), this.padX = n.x - this.dir * 1.7;
    let i = new E({
        color: qS,
        roughness: .75,
        metalness: .25
      }),
      a = new E({
        color: 2304026,
        roughness: .9
      }),
      o = new C(new T(1.7, .45, 1.3), i);
    o.position.y = .22, this.launcher.add(o);
    for (let e of [-.5, .5]) {
      let t = new C(new T(1.85, .32, .3), a);
      t.position.set(0, .16, e), this.launcher.add(t);
    }
    let s = new x();
    s.position.set(0, .5, 0), s.rotation.z = this.dir * .12, this.launcher.add(s);
    let l = new D(.17, .17, 1.5, 14, 1, !0),
      u = new E({
        color: 5991228,
        roughness: .6,
        metalness: .35,
        side: 2
      }),
      d = new E({
        color: 15263452,
        roughness: .45,
        metalness: .3
      }),
      p = new E({
        color: 13116187,
        roughness: .5,
        metalness: .2
      }),
      m = new E({
        color: 3095074,
        roughness: .6
      });
    for (let t = 0; t < 3; t++) {
      let n = (t - 1) * .38,
        r = new C(l, u);
      r.position.set(0, .75, n), s.add(r);
      let i = nC(d, p, m),
        a = M(JS, 1.4, 0);
      a.position.y = -.75, i.add(a), i.position.set(0, .9, n), s.add(i), this.missiles.push({
        m: i,
        flame: a,
        launch: e.LAUNCH + t * .27,
        tube: new O()
      });
    }
    this.launcher.position.set(this.padX, -1.6, -1.5), this.launcher.rotation.y = this.dir > 0 ? 0 : Math.PI, this.root.add(this.launcher), this.startX = n.x, this.buttonX = Math.max(-j + .3, Math.min(j - .3, n.x - this.dir * .8));
    let g = $S(),
      _ = new E({
        color: 2763824,
        metalness: .8,
        roughness: .35
      }),
      v = new C(new D(.44, .5, .24, 36), [new E({
        map: g,
        color: g ? 16777215 : 15909376,
        metalness: .3,
        roughness: .5
      }), _, _]);
    v.position.y = .12, this.button.add(v);
    let y = new C(new D(.36, .38, .08, 36), new E({
      color: 13225426,
      metalness: .95,
      roughness: .2
    }));
    y.position.y = .27, this.button.add(y), this.domeMat = new E({
      color: XS,
      emissive: 16718346,
      emissiveIntensity: .6,
      roughness: .18,
      metalness: .1
    }), this.dome = new C(new w(.31, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), this.domeMat), this.dome.position.y = .3, this.dome.scale.y = .5, this.button.add(this.dome), this.buttonGlow = M(XS, 1.6, 0), this.buttonGlow.position.y = .45, this.button.add(this.buttonGlow), this.button.position.set(this.buttonX, -.6, 0), this.button.visible = !1, this.root.add(this.button);
    let b = [[e.HIT1, -.95, !1], [e.HIT2, .9, !1], [e.HIT3, 0, !0]];
    for (let [e, t, n] of b) {
      let i = nC(d, p, m),
        a = M(JS, 1.6, 0);
      a.position.y = -.75, i.add(a), i.visible = !1, i.scale.setScalar(n ? 1.35 : 1.1), this.root.add(i), this.strikes.push({
        at: e,
        x: r.x + t,
        big: n,
        m: i,
        flame: a,
        done: !1
      });
    }
    let ee = new h({
      map: tC(),
      color: 16724e3,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -3
    });
    this.reticle = new C(new S(1, 1), ee), this.reticle.rotation.x = -Math.PI / 2, this.reticle.position.set(r.x, .02, 0), this.root.add(this.reticle), this.reticleInner = new C(new he(.42, .5, 48), new h({
      color: 16734778,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      side: 2
    })), this.reticleInner.rotation.x = -Math.PI / 2, this.reticleInner.position.set(r.x, .025, 0), this.root.add(this.reticleInner);
    let te = eC();
    this.scorchMat = new h({
      map: te,
      color: te ? 16777215 : 1313800,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2
    });
  }
  id() {
    return this.d.caster.char.id;
  }
  reviewPose(e) {
    return F(V(e, this.id()), {
      rootY: -.02,
      hipsT: 0,
      spineT: 0,
      spineF: -.08,
      headF: -.12,
      headT: .25,
      lShF: -.45,
      lShO: .12,
      lShT: .3,
      lEl: 1.4,
      lHand: 1,
      rShF: -.45,
      rShO: .12,
      rShT: .3,
      rEl: 1.4,
      rHand: 1
    });
  }
  pointPose(e, t) {
    return I(this.reviewPose(e), F(this.reviewPose(e), {
      spineF: -.18,
      headF: -.4,
      rShF: 2.55,
      rShO: .2,
      rShT: .2,
      rEl: .05,
      rHand: 0,
      rWf: .2
    }), t);
  }
  crouchPose(e) {
    return F(V(e, this.id()), {
      rootY: -.28,
      hipsT: 0,
      spineT: 0,
      spineF: .4,
      headF: .2,
      headT: .2,
      lThF: .8,
      rThF: .8,
      lKn: 1.25,
      rKn: 1.25,
      lAnk: -.4,
      rAnk: -.4,
      lShF: -.7,
      lShO: .25,
      lEl: .3,
      lHand: 0,
      rShF: -.7,
      rShO: .25,
      rEl: .3,
      rHand: 0
    });
  }
  airPose(e) {
    return F(V(e, this.id()), {
      rootY: 0,
      hipsT: 0,
      spineT: 0,
      spineF: .1,
      headF: .3,
      headT: .2,
      lThF: 1.3,
      rThF: 1.1,
      lKn: 1.7,
      rKn: 1.5,
      lShF: 2.5,
      lShO: .35,
      lEl: .6,
      lHand: 0,
      rShF: 2.5,
      rShO: .35,
      rEl: .6,
      rHand: 0
    });
  }
  stompPose(e, t) {
    return F(V(e, this.id()), {
      rootY: -.18 * (1 - t),
      hipsT: 0,
      spineT: 0,
      spineF: -.1,
      headF: -.25,
      headT: .25,
      lKn: .5 * (1 - t),
      rKn: .5 * (1 - t),
      lThF: .3 * (1 - t),
      rThF: .3 * (1 - t),
      lShF: 1.6,
      lShO: 1.3,
      lEl: .2,
      lHand: 0,
      rShF: 1.6,
      rShO: 1.3,
      rEl: .2,
      rHand: 0
    });
  }
  clapPose(e) {
    let t = Math.abs(Math.sin(e * 9));
    return F(V(e, this.id()), {
      rootY: -.03,
      hipsT: 0,
      spineT: 0,
      spineF: -.05,
      headF: -.15,
      headT: .3,
      lShF: 1.15,
      lShO: .55 - .7 * t,
      lShT: -.3,
      lEl: .9,
      lHand: 1,
      rShF: 1.15,
      rShO: .55 - .7 * t,
      rShT: -.3,
      rEl: .9,
      rHand: 1
    });
  }
  coverPose(e, t) {
    let n = Math.sin(e * 38) * .05 * t;
    return F(Kl(e, this.d.target.char.id), {
      spineF: -.25,
      headF: -.55,
      lShF: 2.6 + n,
      lShO: .3,
      lEl: 1.6,
      lHand: 1,
      rShF: 2.6 - n,
      rShO: .3,
      rEl: 1.6,
      rHand: 1
    });
  }
  step(t) {
    let n = this.d,
      r = e,
      i = this.t;
    this.advance(t, 0);
    let a = this.t,
      o = n.caster,
      s = n.target;
    o.facing = this.dir;
    let c = e => Zg(a, i, e);
    c(.1) && n.speech(`caster`, `Yeh button sirf main dabaunga!`), c(r.LAUNCH + .5) && n.speech(`caster`, `Countdown shuru! 3… 2…`), c(r.LOCK + .4) && n.speech(`target`, `Yeh upar kya aa raha hai?!`), c(r.HIT3 + .9) && n.speech(`caster`, `Ek aur safal test!`);
    let l = z(G(a, 0, .9)) * (1 - z(G(a, r.CLEAR, r.END - .1)));
    this.sky.set(l, .65 + .3 * l);
    let u = Math.max(0, Math.sin(a * Math.PI * 2.2));
    this.alarm.intensity = l * (6 + 10 * u * u) * (a < r.HIT3 ? 1 : .4), a < r.LOCK && Math.floor(a * 2.2) !== Math.floor(i * 2.2) && l > .3 && n.flash(`rgba(255,20,0,0.16)`, 160);
    let d = R(G(a, r.RISE, r.RISE + .4)),
      f = z(G(a, r.LOCK + .4, r.LOCK + 1.2));
    this.launcher.position.y = -1.6 + 1.6 * d - 1.7 * f, this.launcher.visible = this.launcher.position.y > -1.55, c(r.RISE) && (n.audio.thud(), n.audio.metalCrunch(), n.cam.shake(.3, .5), n.fx.dust(this.v1.set(this.padX, .05, -1.5), 2.6), n.fx.particles.emit(this.v1.set(this.padX, .2, -1.5), {
      count: Math.round(40 * W),
      speed: 5,
      color: 6967352,
      life: .8,
      size: .12,
      gravity: 9,
      drag: 1,
      jitter: .6
    })), this.stepButton(a, i);
    for (let e of this.missiles) this.stepMissile(e, a, i, t);
    if (c(r.LAUNCH) && (n.audio.startEngine(), n.audio.sfx(`rocket_launch`, 1), this.engineOn = !0, n.cam.shake(.35, 1.2)), this.engineOn) {
      let e = G(a, r.LAUNCH, r.LAUNCH + .3) * (1 - G(a, r.LAUNCH + 1, r.LOCK + .4));
      n.audio.setEngine(e, .6 + .4 * e), a > r.LOCK + .4 && (n.audio.stopEngine(.4), this.engineOn = !1);
    }
    G(a, r.LAUNCH, r.LAUNCH + .2) * (1 - G(a, r.LAUNCH + 1.2, r.LAUNCH + 2.2)) > 0 && Math.random() < t * 40 * W && (this.v1.set(this.padX + (Math.random() - .5) * 1.4, .3, -1.5 + (Math.random() - .5) * 1.2), this.v2.set((Math.random() - .5) * 2, .35, (Math.random() - .5) * 1.5), n.fx.particles.emit(this.v1, {
      count: 1,
      speed: 2.4,
      color: YS,
      life: 2.2,
      size: 1.6 + Math.random() * 1.2,
      drag: 1.2,
      gravity: -.5,
      dir: this.v2,
      spread: .5
    })), this.casterPose = a < r.CROUCH ? this.reviewPose(a) : a < r.JUMP ? I(this.reviewPose(a), this.crouchPose(a), R(G(a, r.CROUCH, r.CROUCH + .15))) : a < r.PRESS ? I(this.crouchPose(a), this.airPose(a), R(G(a, r.JUMP, r.JUMP + .12))) : a < r.POINT ? I(this.stompPose(a, G(a, r.PRESS, r.PRESS + .2)), this.reviewPose(a), z(G(a, r.PRESS + .2, r.POINT))) : a < r.LAUNCH + .7 ? this.pointPose(a, R(G(a, r.POINT, r.POINT + .25))) : a < r.HIT1 - .2 ? I(this.pointPose(a, 1), this.clapPose(a), R(G(a, r.LAUNCH + .7, r.LAUNCH + .95))) : a < r.HIT3 + .6 ? I(this.clapPose(a), this.reviewPose(a), R(G(a, r.HIT1 - .2, r.HIT1))) : I(this.reviewPose(a), this.clapPose(a), R(G(a, r.HIT3 + .6, r.HIT3 + .8))), a > r.LAUNCH + .8 && a < r.HIT1 - .2 && Math.floor(a * 2.86) !== Math.floor(i * 2.86) && n.audio.slap(.22);
    let p = G(a, r.LOCK, r.HIT1 - .15),
      m = a >= r.LOCK && a < r.HIT3 + .05 ? R(G(a, r.LOCK, r.LOCK + .25)) : 0;
    this.reticle.position.x = s.x, this.reticleInner.position.x = s.x, this.reticle.scale.setScalar(3.4 - 1.9 * z(p)), this.reticle.rotation.z += t * (1.5 + 5 * p);
    let h = p > .6 ? Math.sin(a * 40) > 0 ? 1 : .35 : 1;
    Qg(this.reticle, m * h), this.reticleInner.scale.setScalar(1.8 - 1.2 * p + .08 * Math.sin(a * 14)), Qg(this.reticleInner, m * .8), c(r.LOCK) && (n.audio.reverseBeeps(4), n.popup(`TARGET LOCKED`, this.v1.set(s.x, 2.6, .3), `#ff3b2a`)), c(r.LOCK + .2) && n.audio.drumroll(r.HIT1 - r.LOCK - .2);
    for (let [e, t] of [r.LOCK + .35, r.LOCK + .8, r.LOCK + 1.25].entries()) c(t) && n.popup(String(3 - e), this.v1.set(s.x, 2.2, .3), `#ffffff`);
    for (let e of this.strikes) this.stepStrike(e, a, i);
    if (this.stepBlasts(a), this.debris.update(t), this.hit) this.targetPose = null, s.update(et(), o.x);else {
      if (this.targetPose = a < r.LOCK ? Kl(a, s.char.id) : I(Kl(a, s.char.id), this.coverPose(a, G(a, r.LOCK, r.HIT1)), R(G(a, r.LOCK, r.LOCK + .4))), a > r.HIT1 && this.targetPose) {
        let e = Math.max(0, 1 - (a - r.HIT1) * 2) + Math.max(0, 1 - Math.abs(a - r.HIT2) * 3);
        this.targetPose = F(this.targetPose, {
          spineS: Math.sin(a * 30) * .08 * e,
          spineF: -.25 - .15 * e
        });
      }
      this.settleTarget(t);
    }
    if (this.hit && a < r.HIT3 + 1.8 && Math.random() < t * 30 * W) {
      let e = G(a, r.HIT3, r.HIT3 + 1.8);
      this.v1.set(this.strikes[2].x + (Math.random() - .5) * (.6 + e), .4 + e * 3.5, (Math.random() - .5) * .6), this.v2.set(0, 1, 0), n.fx.particles.emit(this.v1, {
        count: 1,
        speed: 2.2,
        color: e < .3 ? 13658666 : 7235683,
        life: 1.8,
        size: 2.2 + e * 1.4,
        drag: 1.4,
        gravity: -1.2,
        dir: this.v2,
        spread: .4
      });
    }
    this.stepCamera(a), a >= r.END && (o.y = 0, this.done = !0);
  }
  stepButton(t, n) {
    let r = this.d,
      i = e,
      a = r.caster,
      o = e => Zg(t, n, e),
      s = this.buttonX,
      c = R(G(t, i.BUTTON, i.BUTTON + .35)),
      l = z(G(t, i.CLEAR + .45, i.CLEAR + 1.1));
    this.button.position.y = -.6 * (1 - c) - .65 * l, this.button.visible = c > 0 && l < 1;
    let u = t >= i.PRESS,
      d = u ? 1 - .65 * Math.exp(-(t - i.PRESS) * 1.5) : 0;
    this.dome.scale.y = u ? .5 * (1 - d * .75) : .5, this.dome.scale.x = this.dome.scale.z = u ? 1 + .08 * d : 1;
    let f = .5 + .5 * Math.sin(t * (u ? 22 : 8));
    if (this.domeMat.emissiveIntensity = u ? 1.4 + 1.2 * f : .5 + .4 * f, Qg(this.buttonGlow, c * (u ? .6 + .4 * f : .3 + .25 * f) * (1 - l)), this.buttonGlow.scale.setScalar(u ? 2.4 : 1.4), o(i.BUTTON) && (r.audio.thud(), r.fx.dust(this.v1.set(s, .05, 0), .8)), o(i.JUMP) && r.audio.whoosh(), o(i.PRESS) && (r.audio.sfx(`button_clunk`, 1), r.audio.sfx(`klaxon`, .9), r.audio.boom(), r.flash(`rgba(255,30,10,0.55)`, 200), r.cam.shake(.55, .45), r.fx.shockwave(this.v1.set(s, .05, 0), XS, .6, 2.6), r.fx.shockwave(this.v1.set(s, .4, 0), 16765120, .3, 1, !0), r.fx.particles.emit(this.v1.set(s, .35, 0), {
      count: Math.round(40 * W),
      speed: 5,
      color: 16756832,
      life: .5,
      size: .08,
      gravity: 9,
      drag: 1
    }), r.popup(`LAUNCH!`, this.v1.set(s, 2.6, .3), `#ff5a3a`), r.arena.cheer(1)), t < i.JUMP) a.x = this.startX, a.y = 0;else if (t < i.PRESS) {
      let e = G(t, i.JUMP, i.PRESS);
      a.x = this.startX + (s - this.startX) * z(e), a.y = 1.45 * Math.sin(e * Math.PI) + ZS * e * e;
    } else if (t < i.CLEAR) a.x = s, a.y = QS + .12 * (1 - d);else {
      let e = G(t, i.CLEAR, i.CLEAR + .45);
      a.x = s + (this.startX - s) * z(e), a.y = QS * (1 - e) + .5 * Math.sin(e * Math.PI), Zg(t, n, i.CLEAR + .45) && r.audio.thud();
    }
    a.x = Math.max(-j, Math.min(j, a.x));
  }
  stepMissile(e, t, n, r) {
    let i = this.d;
    if (t < e.launch) {
      Qg(e.flame, t > e.launch - .3 ? .4 * G(t, e.launch - .3, e.launch) : 0);
      return;
    }
    let a = t - e.launch;
    Zg(t, n, e.launch) && (e.m.getWorldPosition(e.tube), this.root.attach(e.m), i.audio.whoosh(), i.fx.particles.emit(this.v1.copy(e.tube).setY(.3), {
      count: Math.round(40 * W),
      speed: 4,
      color: JS,
      life: .5,
      size: .35,
      drag: 2.5,
      jitter: .3
    }), i.fx.shockwave(this.v1.set(this.padX, .05, -1.5), 16747066, .5, 1.2));
    let o = 2.5 * a * a + 2.5 * a;
    e.m.position.set(e.tube.x + this.dir * .25 * o * .15, e.tube.y + o, e.tube.z), e.m.rotation.set(0, 0, -this.dir * .04), e.m.visible = e.m.position.y < 45, Qg(e.flame, e.m.visible ? .9 + .1 * Math.sin(t * 50) : 0), e.flame.scale.setScalar(1.4 + Math.min(1.4, a * 1.5) + Math.random() * .3), e.m.visible && Math.random() < r * 60 * W && (this.v1.copy(e.m.position).setY(e.m.position.y - .7), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: .6,
      color: YS,
      life: 1.6,
      size: .9,
      drag: 1.2,
      gravity: -.2,
      jitter: .1
    }), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: 1.5,
      color: JS,
      life: .25,
      size: .5,
      drag: 3
    }));
  }
  stepStrike(e, t, n) {
    let r = this.d,
      i = .42;
    if (!(t < e.at - i)) {
      if (Zg(t, n, e.at - i) && r.audio.whoosh(), t < e.at) {
        let n = G(t, e.at - i, e.at),
          a = e.x - this.dir * 5;
        e.m.visible = !0, e.m.position.set(a + (e.x - a) * n, 28 * (1 - n) + .6, .2), e.m.rotation.set(0, 0, Math.atan2(-(e.x - a), -28)), Qg(e.flame, 1), this.v1.copy(e.m.position), r.fx.particles.emit(this.v1, {
          count: 3,
          speed: .4,
          color: YS,
          life: .9,
          size: .7,
          drag: 1.5,
          gravity: -.3,
          jitter: .15
        }), r.fx.particles.emit(this.v1, {
          count: 2,
          speed: 1,
          color: JS,
          life: .2,
          size: .6,
          drag: 3
        });
      } else e.done || (e.done = !0, e.m.visible = !1, this.explode(e));
    }
  }
  explode(e) {
    let t = this.d,
      n = t.target,
      r = this.v1.set(e.x, .6, 0),
      i = e.big,
      a = [M(16773568, 1, 0), M(JS, 1, 0), M(16734746, 1, 0)];
    for (let [t, n] of a.entries()) n.position.set(e.x + (Math.random() - .5) * .4, .6 + t * .35, .3), this.root.add(n);
    this.blasts.push({
      sprites: a,
      at: e.at,
      size: i ? 6.5 : 4
    }), t.fx.particles.emit(r, {
      count: Math.round((i ? 180 : 90) * W),
      speed: i ? 10 : 7,
      color: JS,
      life: .7,
      size: .35,
      gravity: 3,
      drag: 2
    }), t.fx.particles.emit(r, {
      count: Math.round((i ? 40 : 22) * W),
      speed: 3,
      color: YS,
      life: 2,
      size: 1.8,
      drag: 1.4,
      gravity: -.6,
      jitter: .6
    }), t.fx.shockwave(this.v2.set(e.x, .05, 0), 16756832, i ? 1 : .7, i ? 3 : 1.8), t.fx.shockwave(this.v2.set(e.x, 1, .3), 16773312, .35, i ? 1.4 : .8, !0);
    let o = new C(new ge(i ? 1.6 : 1, 32), this.scorchMat);
    o.rotation.x = -Math.PI / 2, o.position.set(e.x, .014, 0), this.root.add(o), this.scorchMat.opacity = .85;
    let s = Math.round((i ? 14 : 8) * Math.max(.6, W));
    for (let t = 0; t < s; t++) {
      let t = new C(this.rockGeo, this.rockMat);
      t.scale.setScalar(.05 + Math.random() * .08), t.position.set(e.x, .2, 0);
      let n = Math.random() * Math.PI * 2;
      this.debris.add(t, new O(Math.cos(n) * 3, 4 + Math.random() * 5, Math.sin(n) * 2), new O(9, 7, 5), 1.6);
    }
    t.cam.shake(i ? .75 : .35, i ? .8 : .4), t.audio.boom(), i ? (t.audio.thunder(), t.audio.sfx(`big_blast`, 1), this.hit = !0, this.landSuperHit(n.hp, this.dir, 3.2, 9.5), t.flash(`rgba(255,240,210,0.95)`, 320), t.popup(`DIRECT HIT!`, this.v2.set(e.x, 3, .3), `#ffb43a`), t.arena.cheer(1.5)) : (t.flash(`rgba(255,150,60,0.55)`, 160), t.popup(`BOOM!`, this.v2.set(e.x, 2.4, .3), `#ffd27a`));
  }
  stepBlasts(e) {
    for (let t of this.blasts) {
      let n = G(e, t.at, t.at + .9);
      for (let [e, r] of t.sprites.entries()) r.scale.setScalar(Math.max(.01, t.size * (.5 + .7 * R(n)) * (1 - e * .18))), r.position.y += .012 * (1 + e), Qg(r, (1 - n) * (e === 0 ? 1 : .85));
    }
  }
  stepCamera(t) {
    let n = this.d,
      r = e,
      i = n.caster,
      a = n.target,
      o = this.dir,
      s = (i.x + a.x) / 2,
      c = this.v1,
      l = this.v2;
    if (t < r.CROUCH) c.set(i.x - o * .5, 1.2, 4.6), l.set((i.x + this.buttonX) / 2, 1, 0), n.cam.set(c, l, t < .2 ? 10 : 2.5, 46);else if (t < r.PRESS + .3) c.set(this.buttonX - o * .7, .45, 3.5), l.set(this.buttonX + o * .25, 1.1, 0), n.cam.set(c, l, 3.5, 54);else if (t < r.LAUNCH + .15) c.set(i.x + o * 1.4, .45, 4.2), l.set(this.padX, 2.2, -1.4), n.cam.set(c, l, 3, 52);else if (t < r.LOCK) {
      let e = z(G(t, r.LAUNCH, r.LOCK - .2));
      c.set(i.x + o * 2.6, .9, 8.6), l.set(this.padX, 2.4 + 7 * e, -1.4), n.cam.set(c, l, 3, 54);
    } else t < r.HIT1 - .1 ? (c.set(a.x - o * .6, 6.2, 4.6), l.set(a.x, .6, 0), n.cam.set(c, l, 3, 46)) : t < r.HIT3 + 1 ? (c.set(a.x - o * 1.8, 2.5, 10.2), l.set(a.x, 1.4, 0), n.cam.set(c, l, 3.5, 50)) : (c.set(s, 2.3, 8.6), l.set(s, 1.3, 0), n.cam.set(c, l, 2, 46));
  }
  dispose() {
    let e = this.d;
    e.audio.stopEngine(.3), this.sky.dispose(), this.debris.clear(), e.scene.remove(this.root), t_(this.root), this.rockGeo.dispose();
  }
};
k(rC, `BUTTON`, .2), k(rC, `CROUCH`, .7), k(rC, `JUMP`, .92), k(rC, `PRESS`, 1.32), k(rC, `RISE`, 1.36), k(rC, `POINT`, 1.75), k(rC, `LAUNCH`, 2.1), k(rC, `LOCK`, 3.35), k(rC, `HIT1`, 4.95), k(rC, `HIT2`, 5.28), k(rC, `HIT3`, 5.65), k(rC, `CLEAR`, 7), k(rC, `END`, 8.8);
var iC = 16727439,
  aC = 16740277,
  oC = 16765286,
  sC = 5909010,
  cC = new O(0, -1, 0);
function lC() {
  return Xg(256, 128, e => {
    let t = e.createLinearGradient(0, 0, 0, 128);
    t.addColorStop(0, `#ffe066`), t.addColorStop(.5, `#f4ad00`), t.addColorStop(1, `#ffd34a`), e.fillStyle = t, e.fillRect(0, 0, 256, 128), e.fillStyle = `#5a2a12`, e.beginPath(), e.moveTo(0, 84);
    for (let t = 0; t <= 256; t += 32) e.quadraticCurveTo(t + 16, 70 + (t % 64 ? 24 : -6), t + 32, 84);
    e.lineTo(256, 128), e.lineTo(0, 128), e.fill(), e.fillStyle = `#5a2a12`, e.font = `italic 900 54px Georgia, serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.lineWidth = 6, e.strokeStyle = `#fff3c4`, e.strokeText(`Melody`, 128, 50), e.fillStyle = `#3a1606`, e.fillText(`Melody`, 128, 50), e.fillStyle = `rgba(255,255,255,0.45)`, e.fillRect(0, 16, 256, 5);
  });
}
function uC(e, t, n) {
  let r = new x(),
    i = new C(n.body, e);
  i.scale.set(1, .62, .62), r.add(i);
  for (let e of [-1, 1]) {
    let i = new C(n.neck, t);
    i.rotation.z = Math.PI / 2, i.position.x = e * .5, r.add(i);
    let a = new C(n.twist, t);
    a.rotation.z = e * Math.PI / 2, a.position.x = e * .72, r.add(a);
  }
  return r;
}
function dC() {
  let e = new Ne();
  return e.moveTo(0, -.5), e.bezierCurveTo(-.62, -.08, -.58, .46, -.26, .46), e.bezierCurveTo(-.1, .46, 0, .36, 0, .24), e.bezierCurveTo(0, .36, .1, .46, .26, .46), e.bezierCurveTo(.58, .46, .62, -.08, 0, -.5), e;
}
function fC() {
  return Xg(16, 256, e => {
    let t = e.createLinearGradient(0, 0, 0, 256);
    t.addColorStop(0, `rgba(255,255,255,0.9)`), t.addColorStop(.5, `rgba(255,240,250,0.3)`), t.addColorStop(1, `rgba(255,240,250,0.04)`), e.fillStyle = t, e.fillRect(0, 0, 16, 256);
  });
}
function pC() {
  return Xg(128, 128, e => {
    let t = e.createRadialGradient(64, 64, 0, 64, 64, 64);
    t.addColorStop(0, `rgba(255,255,255,0.95)`), t.addColorStop(.6, `rgba(255,220,240,0.45)`), t.addColorStop(1, `rgba(255,220,240,0)`), e.fillStyle = t, e.fillRect(0, 0, 128, 128);
  });
}
function mC() {
  return Xg(512, 640, e => {
    e.strokeStyle = `#ffffff`, e.shadowColor = `#ff6fb5`, e.shadowBlur = 16, e.lineWidth = 12, e.lineCap = `round`;
    for (let [t, n, r, i] of [[24, 24, 1, 1], [488, 24, -1, 1], [24, 616, 1, -1], [488, 616, -1, -1]]) e.beginPath(), e.moveTo(t, n + i * 90), e.lineTo(t, n), e.lineTo(t + r * 90, n), e.stroke();
    e.shadowBlur = 0, e.fillStyle = `#ff2a4a`, e.beginPath(), e.roundRect(48, 52, 128, 48, 10), e.fill(), e.fillStyle = `#fff`, e.font = `bold 34px Impact, sans-serif`, e.textBaseline = `middle`, e.fillText(`● LIVE`, 62, 78), e.fillStyle = `rgba(0,0,0,0.45)`, e.beginPath(), e.roundRect(320, 52, 146, 48, 10), e.fill(), e.fillStyle = `#fff`, e.fillText(`👁 1.2M`, 334, 78), e.font = `bold 40px Impact, sans-serif`, e.fillText(`#MELODI`, 48, 580), e.fillStyle = `rgba(255,255,255,0.08)`;
    for (let t = 0; t < 640; t += 6) e.fillRect(0, t, 512, 2);
  });
}
var hC = [`❤️ 1K`, `🍬 10K`, `🔥 TRENDING`, `❤️ 100K`, `🍬 #MELODY`, `❤️ 1M`],
  gC = class e extends ou {
    constructor(t) {
      super(t), k(this, `root`, new x()), k(this, `sky`, void 0), k(this, `beams`, []), k(this, `beamFrom`, []), k(this, `pool`, void 0), k(this, `frame`, void 0), k(this, `phone`, new x()), k(this, `screen`, void 0), k(this, `lamp`, void 0), k(this, `bulbs`, []), k(this, `hearts`, []), k(this, `heartGeo`, void 0), k(this, `heartMat`, void 0), k(this, `giant`, void 0), k(this, `giantGlow`, void 0), k(this, `toffeeBody`, void 0), k(this, `foil`, new E({
        color: 15905792,
        metalness: .75,
        roughness: .28,
        emissive: 3810304,
        emissiveIntensity: .4,
        flatShading: !0
      })), k(this, `toffeeGeos`, {
        body: new w(.5, 24, 14),
        twist: new ie(.3, .42, 7),
        neck: new D(.07, .07, .12, 8)
      }), k(this, `giantToffee`, void 0), k(this, `splat`, void 0), k(this, `chocMat`, new E({
        color: sC,
        roughness: .25,
        metalness: .1
      })), k(this, `blobGeo`, new m(1, 1)), k(this, `foilGeo`, new S(1, 1)), k(this, `foilMat`, new E({
        color: 16761370,
        metalness: .85,
        roughness: .25,
        side: 2,
        emissive: 3810304,
        emissiveIntensity: .5
      })), k(this, `debris`, new e_(this.root)), k(this, `dir`, void 0), k(this, `likes`, 0), k(this, `burst`, !1);
      let n = t.caster,
        r = t.target;
      this.dir = Math.sign(r.x - n.x) || n.facing, t.scene.add(this.root), this.sky = new $g(this.root, t.scene, t.arena, 262152, 2755389);
      let i = fC(),
        a = new ie(1, 1, 28, 1, !0);
      a.translate(0, -.5, 0);
      for (let e = 0; e < 3; e++) {
        let t = new C(a, new h({
          map: i,
          color: [16769264, 16777215, 16767144][e],
          transparent: !0,
          opacity: 0,
          blending: 2,
          depthWrite: !1,
          side: 2,
          fog: !1
        }));
        this.root.add(t), this.beams.push(t), this.beamFrom.push(new O((e - 1) * 5.5 + r.x * .3, 10.5, -4 + e * 1.5));
      }
      this.pool = new C(new ge(1.3, 40), new h({
        map: pC(),
        color: 16770802,
        transparent: !0,
        opacity: 0,
        blending: 2,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2
      })), this.pool.rotation.x = -Math.PI / 2, this.root.add(this.pool), this.lamp = new c(16766700, 0, 9, 1.5), this.root.add(this.lamp);
      let o = mC();
      this.frame = new C(new S(2.3, 2.9), new h({
        map: o,
        color: o ? 16777215 : aC,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        fog: !1
      })), this.root.add(this.frame);
      let s = new C(new T(.085, .17, .012), new E({
        color: 1710626,
        roughness: .3,
        metalness: .6
      }));
      this.phone.add(s), this.screen = new C(new S(.075, .155), new h({
        color: 16765162
      })), this.screen.position.z = .007, this.phone.add(this.screen), this.phone.visible = !1, this.root.add(this.phone);
      for (let e = 0; e < 12; e++) {
        let e = M(16777215, .9, 0);
        this.bulbs.push(e), this.root.add(e);
      }
      this.heartGeo = new qe(dC(), 10), this.heartMat = new h({
        color: iC,
        transparent: !0,
        side: 2,
        depthWrite: !1
      });
      let u = lC();
      this.toffeeBody = new E({
        map: u,
        color: u ? 16777215 : 16035072,
        metalness: .35,
        roughness: .3,
        emissive: 2758144,
        emissiveIntensity: .35
      });
      let d = N ? 12 : 20;
      for (let t = 0; t < d; t++) {
        let n = t % 3 == 1,
          r;
        n ? (r = uC(this.toffeeBody, this.foil, this.toffeeGeos), r.add(M(oC, 1.4, .4)), r.scale.setScalar(.42 + Math.random() * .08)) : (r = new C(this.heartGeo, this.heartMat), r.add(M(aC, 1.6, .55)), r.scale.setScalar(.32 + Math.random() * .12)), r.visible = !1, this.root.add(r), this.hearts.push({
          m: r,
          toffee: n,
          at: e.STREAM + t / d * (e.GIANT - e.STREAM - .5),
          from: new O(),
          ctrl: new O(),
          off: new O((Math.random() - .5) * .5, (Math.random() - .5) * .7, .2 + Math.random() * .2),
          done: !1
        });
      }
      let f = new l(dC(), {
        depth: .22,
        bevelEnabled: !0,
        bevelThickness: .08,
        bevelSize: .06,
        bevelSegments: 3,
        curveSegments: 16
      });
      f.center(), this.giant = new C(f, new E({
        color: iC,
        emissive: 16719726,
        emissiveIntensity: .9,
        roughness: .25,
        metalness: .2
      })), this.giant.visible = !1, this.root.add(this.giant), this.giantGlow = M(aC, 5, 0), this.root.add(this.giantGlow), this.giantToffee = uC(this.toffeeBody, this.foil, this.toffeeGeos), this.giantToffee.visible = !1, this.root.add(this.giantToffee), this.splat = new C(new ge(1.3, 24), new E({
        color: sC,
        roughness: .15,
        metalness: .1,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2
      })), this.splat.rotation.x = -Math.PI / 2, this.splat.position.set(r.x, .012, 0), this.splat.visible = !1, this.root.add(this.splat), t.audio.snap();
    }
    id() {
      return this.d.caster.char.id;
    }
    phonePose(e, t) {
      return F(V(e, this.id()), {
        rootY: -.03,
        hipsT: -.1,
        hipsS: .06,
        spineT: 0,
        spineS: -.05,
        headS: .12 * t,
        headF: .05,
        headT: .3,
        rShF: .3 + 1.25 * t,
        rShO: .15,
        rShT: .2,
        rEl: .2 + .7 * t,
        rHand: 1,
        rWf: -.3 * t,
        lShF: .15,
        lShO: .65,
        lShT: .5,
        lEl: 1.7,
        lHand: 0
      });
    }
    selfiePose(e) {
      return F(V(e, this.id()), {
        rootY: -.03,
        hipsT: -.2,
        hipsS: .08,
        spineT: .15,
        spineS: -.08,
        headS: .25,
        headT: .55,
        headF: .05,
        rShF: 2.3,
        rShO: .7,
        rShT: .4,
        rEl: .5,
        rHand: 1,
        rWf: -.5,
        lShF: 1.4,
        lShO: .25,
        lShT: -.6,
        lEl: 2.2,
        lHand: 0
      });
    }
    blindPose(e) {
      return F(Kl(e, this.d.target.char.id), {
        spineF: -.2,
        headF: .2,
        headT: -.4,
        lShF: 1.3,
        lShO: .1,
        lShT: -.6,
        lEl: 2.3,
        lHand: 1,
        rShF: 1.6,
        rShO: .2,
        rShT: -.4,
        rEl: 1.9,
        rHand: 1
      });
    }
    step(t) {
      let n = this.d,
        r = e,
        i = this.t;
      this.advance(t, 0);
      let a = this.t,
        o = n.caster,
        s = n.target;
      o.facing = this.dir;
      let c = e => Zg(a, i, e),
        l = n.cam.camera.quaternion;
      c(.15) && n.speech(`caster`, `Smile please!`), c(r.STROBE + .5) && n.speech(`target`, `Aankhein! Meri aankhein!`), c(r.STREAM + .8) && n.speech(`target`, `Melody itni chocolaty kyun hai?!`), c(r.GIANT + .05) && n.speech(`caster`, `Melody khao, khud jaan jao!`), c(r.SELFIE + .2) && n.speech(`caster`, `#Melodi phir se trending!`);
      let u = z(G(a, 0, .7)) * (1 - z(G(a, r.CLEAR, r.END - .1)));
      this.sky.set(u, .65 + .33 * u);
      let d = R(G(a, r.LIGHTS, r.LIGHTS + .3)) * (1 - G(a, r.BURST + .2, r.BURST + .9)),
        f = z(G(a, r.LIGHTS + .5, r.LOCK));
      for (let e = 0; e < this.beams.length; e++) {
        let t = this.v1.set(s.x + Math.sin(a * 2.3 + e * 2.1) * 4, 0, Math.cos(a * 1.7 + e) * 1.5),
          n = this.v2.set(s.x, 0, 0).lerp(t, 1 - f),
          r = this.beamFrom[e],
          i = this.v3.subVectors(n, r),
          o = i.length(),
          c = this.beams[e];
        c.position.copy(r), c.quaternion.setFromUnitVectors(cC, i.multiplyScalar(1 / o));
        let l = .55 + .35 * (1 - f);
        c.scale.set(l, o, l), Qg(c, d * (.55 + .1 * Math.sin(a * 7 + e)));
      }
      this.pool.position.set(s.x, .02, 0), Qg(this.pool, d * f * .9), this.lamp.position.set(s.x, 3.2, 1.6), this.lamp.intensity = d * f * 14, c(r.LOCK) && (n.audio.shimmer(.9), n.popup(`SPOTLIGHT!`, this.v1.set(s.x, 2.7, .3), `#ffd6ec`));
      let p = R(G(a, r.FRAME, r.FRAME + .25)) * (1 - G(a, r.GIANT, r.GIANT + .3));
      this.frame.position.set(s.x, 1.25, .55), this.frame.quaternion.copy(l), this.frame.scale.setScalar(.7 + .3 * p), Qg(this.frame, p * (.9 + .1 * Math.sin(a * 25)));
      let m = a >= r.STROBE && a < r.STREAM;
      if (m && Math.floor(a * 9) !== Math.floor(i * 9)) {
        n.flash(`rgba(255,255,255,0.75)`, 70);
        for (let e of this.bulbs) Math.random() < .35 && (e.position.set(s.x + (Math.random() - .5) * 9, .6 + Math.random() * 3, -2 + Math.random() * 4), e.userData.life = .09);
      }
      for (let e of this.bulbs) e.userData.life = Math.max(0, (e.userData.life ?? 0) - t), Qg(e, +(e.userData.life > 0));
      this.phone.visible = a > .3 && a < r.END - .2, this.phone.visible && (n.casterRig.handWorld(`r`, this.v1), this.phone.position.copy(this.v1), this.phone.quaternion.copy(l), this.screen.material.color.setHex(m && Math.sin(a * 60) > 0 ? 16777215 : 16759004)), this.casterPose = a < r.STREAM ? this.phonePose(a, R(G(a, .15, .6))) : a < r.SELFIE ? F(this.phonePose(a, 1), {
        rShF: 1.5 + .05 * Math.sin(a * 10),
        rEl: .35,
        spineT: .1
      }) : I(this.phonePose(a, 1), this.selfiePose(a), R(G(a, r.SELFIE, r.SELFIE + .3))), c(r.SELFIE + .35) && n.flash(`rgba(255,255,255,0.6)`, 90);
      for (let e of this.hearts) this.stepHeart(e, a, i);
      if (this.stepGiant(a, i), this.burst) {
        let e = R(G(a, r.BURST, r.BURST + .3));
        this.splat.scale.setScalar(Math.max(.001, e)), Qg(this.splat, .92 * e * (1 - G(a, r.CLEAR, r.END - .2)));
      }
      if (this.debris.update(t), this.burst) this.targetPose = null, s.update(et(), o.x);else {
        let e = a < r.STROBE ? Kl(a, s.char.id) : this.blindPose(a);
        a > r.STROBE - .15 && a < r.STROBE && (e = I(Kl(a, s.char.id), this.blindPose(a), G(a, r.STROBE - .15, r.STROBE)));
        let n = this.hearts.reduce((e, t) => e + (t.done ? Math.max(0, 1 - (a - t.at - .55) * 5) : 0), 0);
        this.targetPose = n > 0 ? F(e, {
          spineF: -.2 - .25 * Math.min(1, n),
          spineS: Math.sin(a * 30) * .06 * Math.min(1, n)
        }) : e, this.settleTarget(t);
      }
      this.stepCamera(a), a >= r.END && (o.y = 0, this.done = !0);
    }
    stepHeart(e, t, n) {
      let r = this.d,
        i = r.target;
      if (t < e.at || (Zg(t, n, e.at) && (r.casterRig.handWorld(`r`, e.from), e.ctrl.set((e.from.x + i.x) / 2 + (Math.random() - .5) * 2, 2.6 + Math.random() * 2.2, (Math.random() - .5) * 3.5), e.m.visible = !0, e.toffee ? r.audio.sfx(`wrapper_crinkle`, .7, .9 + Math.random() * .3) : Math.random() < .4 && r.audio.plop()), e.done)) return;
      let a = G(t, e.at, e.at + .55),
        o = a * a * (3 - 2 * a),
        s = this.v2.set(i.x, i.y + 1.3, 0).add(e.off),
        c = (1 - o) * (1 - o),
        l = 2 * (1 - o) * o,
        u = o * o;
      if (e.m.position.set(e.from.x * c + e.ctrl.x * l + s.x * u, e.from.y * c + e.ctrl.y * l + s.y * u, e.from.z * c + e.ctrl.z * l + s.z * u), e.toffee ? e.m.rotation.set(t * 9 + e.at * 3, t * 4, t * 11 + e.at * 7) : (e.m.quaternion.copy(r.cam.camera.quaternion), e.m.rotateZ(Math.sin(t * 9 + e.at * 5) * .3)), Math.random() < .5 && r.fx.particles.emit(e.m.position, {
        count: 1,
        speed: .3,
        color: e.toffee ? oC : aC,
        life: .35,
        size: .22,
        drag: 3
      }), a >= 1) {
        e.done = !0, e.m.visible = !1, r.fx.particles.emit(s, {
          count: Math.round(18 * W),
          speed: 3.2,
          color: e.toffee ? oC : aC,
          life: .45,
          size: .18,
          drag: 2.5
        }), e.toffee && r.fx.particles.emit(s, {
          count: Math.round(10 * W),
          speed: 2.6,
          color: sC,
          life: .6,
          size: .12,
          gravity: 7,
          drag: 1.5
        }), r.fx.hitSpark(s, .6, !1, this.dir), e.toffee ? r.audio.slap(.5) : Math.random() < .5 && r.audio.poof(), r.cam.shake(.06, .08);
        let t = Math.max(1, Math.floor(this.hearts.length / hC.length));
        this.likes < hC.length && this.hearts.indexOf(e) % t === t - 1 && (r.popup(hC[this.likes], this.v3.set(i.x + (Math.random() - .5) * 1.2, 2.5 + Math.random() * .5, .3), this.likes % 2 ? `#ffd166` : `#ff6fb5`), hC[this.likes].includes(`TRENDING`) && r.audio.newsSting(), this.likes++);
      }
    }
    stepGiant(t, n) {
      let r = this.d,
        i = e,
        a = r.target,
        o = e => Zg(t, n, e);
      if (t < i.GIANT || this.burst) return;
      let s = R(G(t, i.GIANT, i.GIANT + .45)),
        c = e => Math.max(0, 1 - Math.abs(t - e) * 7),
        l = 1 + .18 * (c(i.GIANT + .55) + c(i.GIANT + .85));
      this.giant.visible = !0, this.giant.position.set(a.x, 2.6 + .08 * Math.sin(t * 4), .2), this.giant.quaternion.copy(r.cam.camera.quaternion), this.giant.scale.setScalar(Math.max(.001, 1.9 * s * l)), this.giantGlow.position.copy(this.giant.position), Qg(this.giantGlow, .7 * s), this.giantGlow.scale.setScalar(5 * s * l);
      let u = R(G(t, i.GIANT + .1, i.GIANT + .5));
      this.giantToffee.visible = u > 0, this.giantToffee.position.set(a.x, 2.6 + 7 * (1 - u), .95), this.giantToffee.quaternion.copy(r.cam.camera.quaternion), this.giantToffee.rotateZ(.25 * Math.sin(t * 3)), this.giantToffee.rotateX(u < 1 ? t * 14 : .35 * Math.sin(t * 4)), this.giantToffee.scale.setScalar(1.25 * l), o(i.GIANT + .1) && (r.audio.whoosh(), r.audio.sfx(`wrapper_crinkle`, 1, .8)), o(i.GIANT + .5) && (r.audio.thud(), r.cam.shake(.2, .2), r.popup(`🍬 MELODY!`, this.v1.set(a.x - this.dir * 1.2, 3.1, .8), `#ffd166`)), o(i.GIANT) && r.audio.shimmer(1), (o(i.GIANT + .55) || o(i.GIANT + .85)) && (r.audio.heartbeat(1), r.cam.shake(.12, .15)), t >= i.BURST && this.explode();
    }
    explode() {
      let e = this.d,
        t = e.target;
      this.burst = !0, this.giant.visible = !1, this.giantToffee.visible = !1, Qg(this.giantGlow, 0);
      let n = this.v1.copy(this.giant.position);
      for (let t of [iC, oC, 16777215]) e.fx.particles.emit(n, {
        count: Math.round(70 * W),
        speed: 9,
        color: t,
        life: 1,
        size: .18,
        gravity: 5,
        drag: 1.4
      });
      e.fx.particles.emit(n, {
        count: Math.round(80 * W),
        speed: 7,
        color: sC,
        life: 1.1,
        size: .2,
        gravity: 9,
        drag: 1.2
      });
      let r = Math.round(12 * Math.max(.6, W));
      for (let e = 0; e < r; e++) {
        let e = new C(this.blobGeo, this.chocMat),
          t = .06 + Math.random() * .08;
        e.scale.set(t, t * .8, t), e.position.copy(n);
        let r = Math.random() * Math.PI * 2;
        this.debris.add(e, new O(Math.cos(r) * 4, 1 + Math.random() * 4, Math.sin(r) * 2.5), new O(4, 4, 4), 1.4, 9);
      }
      for (let e = 0; e < r; e++) {
        let e = new C(this.foilGeo, this.foilMat);
        e.scale.setScalar(.08 + Math.random() * .08), e.position.copy(n);
        let t = Math.random() * Math.PI * 2;
        this.debris.add(e, new O(Math.cos(t) * 3, 2 + Math.random() * 4, Math.sin(t) * 2), new O(Math.random() * 14, Math.random() * 14, Math.random() * 14), 1.8, 3);
      }
      this.splat.visible = !0, e.fx.shockwave(n, aC, .5, 1.4, !0), e.fx.shockwave(this.v2.set(t.x, .05, 0), iC, .9, 2.4);
      let i = Math.round(10 * Math.max(.6, W));
      for (let e = 0; e < i; e++) {
        let e = new C(this.heartGeo, this.heartMat);
        e.scale.setScalar(.2 + Math.random() * .15), e.position.copy(n);
        let t = Math.random() * Math.PI * 2;
        this.debris.add(e, new O(Math.cos(t) * 4, 2 + Math.random() * 4, Math.sin(t) * 2), new O(0, 0, (Math.random() - .5) * 10), 1.3, 6);
      }
      this.landSuperHit(t.hp, this.dir, 4.6, 8), e.flash(`rgba(255,140,200,0.9)`, 280), e.cam.shake(.55, .6), e.audio.boom(), e.audio.sfx(`choco_splat`, 1), e.audio.sfx(`big_blast`, .8), e.popup(`CHOCOLATY VIRAL!`, this.v2.set(t.x, 3.1, .3), `#ff6fb5`), e.arena.cheer(1.5);
    }
    stepCamera(t) {
      let n = this.d,
        r = e,
        i = n.caster,
        a = n.target,
        o = this.dir,
        s = (i.x + a.x) / 2,
        c = this.v1,
        l = this.v2;
      t < r.LIGHTS + .2 ? (c.set(i.x + o * 1.8, 1.6, 3.6), l.set(i.x, 1.5, 0), n.cam.set(c, l, t < .2 ? 10 : 3, 42)) : t < r.FRAME ? (c.set(s, 4.4, 9.8), l.set(s, 1.4, 0), n.cam.set(c, l, 2.6, 52)) : t < r.STREAM ? (c.set(i.x - o * .9, 1.8, 1.7), l.set(a.x, 1.3, 0), n.cam.set(c, l, 3.5, 40)) : t < r.GIANT ? (c.set(s, 2.5, 7.4), l.set(s, 1.7, 0), n.cam.set(c, l, 2.4, 48)) : t < r.SELFIE ? (c.set(a.x - o * 1.3, .9, 5), l.set(a.x, 2.1, 0), n.cam.set(c, l, 3, 50)) : (c.set(i.x + o * 1.7, 1.7, 3.6), l.set(i.x + o * .2, 1.6, 0), n.cam.set(c, l, 3, 42));
    }
    dispose() {
      let e = this.d;
      this.sky.dispose(), this.debris.clear(), e.scene.remove(this.root), t_(this.root), this.heartGeo.dispose();
      for (let e of Object.values(this.toffeeGeos)) e.dispose();
      this.blobGeo.dispose(), this.foilGeo.dispose();
    }
  };
k(gC, `LIGHTS`, .7), k(gC, `LOCK`, 1.75), k(gC, `FRAME`, 1.85), k(gC, `STROBE`, 2.1), k(gC, `STREAM`, 3), k(gC, `GIANT`, 5.4), k(gC, `BURST`, 6.35), k(gC, `SELFIE`, 6.7), k(gC, `CLEAR`, 7), k(gC, `END`, 8.5);
var _C = 16764746,
  vC = [16726843, 16751146, 16769354, 5111674, 3852543, 6970367, 14048255],
  yC = new O(0, -1, 0);
function bC() {
  let e = new x(),
    t = new E({
      color: _C,
      roughness: .22,
      metalness: .95,
      emissive: 4861952,
      emissiveIntensity: .5,
      side: 2
    }),
    n = new E({
      color: 5905036,
      roughness: 1,
      emissive: 1705264,
      emissiveIntensity: .6
    }),
    r = new E({
      color: 16777215,
      roughness: .2,
      metalness: .1,
      emissive: 5592405,
      emissiveIntensity: .4
    }),
    i = new C(new D(.5, .53, .26, 32, 1, !0), t);
  e.add(i);
  let a = new C(new w(.47, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), n);
  a.position.y = .05, e.add(a);
  for (let n = 0; n < 2; n++) {
    let r = new C(new pe(.5, .035, 8, 28, Math.PI), t);
    r.position.y = .12, r.rotation.y = n * Math.PI / 2, e.add(r);
  }
  let o = new C(new w(.09, 16, 12), t);
  o.position.y = .7, e.add(o);
  for (let n = 0; n < 8; n++) {
    let i = n / 8 * Math.PI * 2,
      a = new C(new ie(.06, .26, 6), t);
    a.position.set(Math.cos(i) * .52, .25, Math.sin(i) * .52), e.add(a);
    let o = new C(new w(.04, 10, 8), r);
    if (o.position.set(Math.cos(i) * .52, .4, Math.sin(i) * .52), e.add(o), n % 2 == 0) continue;
    let s = new C(new w(.05, 12, 8), new E({
      color: [13638186, 1723088, 1613904, 13638186][(n - 1) / 2],
      roughness: .1,
      metalness: .3,
      emissive: 2228224,
      emissiveIntensity: .3
    }));
    s.position.set(Math.cos(i) * .535, 0, Math.sin(i) * .535), e.add(s);
  }
  let s = new C(new ue(1, 0), new E({
    color: 16777215,
    roughness: .04,
    metalness: .15,
    emissive: 12578815,
    emissiveIntensity: .8,
    flatShading: !0
  }));
  return s.scale.set(.11, .16, .08), s.position.set(0, .02, .56), e.add(s), {
    crown: e,
    diamond: s,
    cap: a
  };
}
var xC = class e extends ou {
  constructor(e) {
    super(e), k(this, `root`, new x()), k(this, `sky`, void 0), k(this, `stars`, a_(260, 16770976)), k(this, `crown`, void 0), k(this, `cap`, void 0), k(this, `halo`, void 0), k(this, `grabAt`, new O()), k(this, `releaseAt`, new O()), k(this, `diamond`, void 0), k(this, `diamondGlow`, void 0), k(this, `light`, void 0), k(this, `rays`, []), k(this, `core`, void 0), k(this, `sheath`, void 0), k(this, `strands`, []), k(this, `floorRing`, void 0), k(this, `impactGlow`, void 0), k(this, `shardGeo`, new ue(1, 0)), k(this, `shardMats`, void 0), k(this, `debris`, new e_(this.root)), k(this, `dir`, void 0), k(this, `crownFrom`, new O()), k(this, `crownTo`, new O()), k(this, `gem`, new O()), k(this, `axis`, new O()), k(this, `side`, new O()), k(this, `off`, new O()), k(this, `a0`, new O()), k(this, `a1`, new O()), k(this, `burst`, !1), k(this, `sparkAcc`, 0);
    let t = e.caster,
      n = e.target;
    this.dir = Math.sign(n.x - t.x) || t.facing, e.scene.add(this.root), this.sky = new $g(this.root, e.scene, e.arena, 393754, 3940206), this.root.add(this.stars);
    let {
      crown: r,
      diamond: i,
      cap: a
    } = bC();
    this.crown = r, this.diamond = i, this.cap = a, this.crown.visible = !1, this.root.add(this.crown);
    let o = e.casterRig.root;
    this.halo = [mp, hp].map(e => o?.getObjectByName(e)).filter(e => !!e), this.diamondGlow = M(15268863, 1.5, 0), this.root.add(this.diamondGlow), this.light = new c(15921407, 0, 14, 1.5), this.root.add(this.light);
    let s = new D(.015, .32, 1, 10, 1, !0);
    s.translate(0, -.5, 0);
    for (let e = 0; e < 14; e++) {
      let t = vC[e % vC.length],
        n = new C(s, new h({
          color: t,
          transparent: !0,
          opacity: 0,
          blending: 2,
          depthWrite: !1,
          side: 2,
          fog: !1
        }));
      n.visible = !1, this.root.add(n);
      let r = e / 14 * Math.PI * 2;
      this.rays.push({
        m: n,
        fan: new O(Math.cos(r) * .9, -.55, Math.sin(r) * .7).normalize(),
        phase: Math.random() * 6
      });
    }
    let l = e => new h({
      color: e,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      fog: !1
    });
    this.core = new C(i_, l(16777215)), this.sheath = new C(i_, l(13220095)), this.core.visible = this.sheath.visible = !1, this.root.add(this.core, this.sheath);
    for (let e of vC) {
      let t = new C(i_, l(e));
      t.visible = !1, this.root.add(t), this.strands.push(t);
    }
    let u = new he(.85, 1.35, 64, 1),
      d = u.attributes.position,
      f = new Float32Array(d.count * 3),
      p = new Xe();
    for (let e = 0; e < d.count; e++) {
      let t = Math.atan2(d.getY(e), d.getX(e));
      p.setHSL((t / (Math.PI * 2) + 1) % 1, 1, .6), f.set([p.r, p.g, p.b], e * 3);
    }
    u.setAttribute(`color`, new Ee(f, 3)), this.floorRing = new C(u, new h({
      vertexColors: !0,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      side: 2
    })), this.floorRing.rotation.x = -Math.PI / 2, this.floorRing.position.set(n.x, .025, 0), this.root.add(this.floorRing), this.impactGlow = M(16777215, 2.5, 0), this.root.add(this.impactGlow), this.shardMats = vC.map(e => new h({
      color: e,
      transparent: !0,
      depthWrite: !1
    })), this.crownTo.set((t.x + n.x) / 2 + this.dir * .4, 5.4, -.6), e.audio.bell(.8);
  }
  id() {
    return this.d.caster.char.id;
  }
  raisePose(e, t) {
    return F(V(e, this.id()), {
      rootY: -.02,
      hipsT: 0,
      spineT: 0,
      spineF: -.05,
      headF: -.35 * t,
      headT: .3,
      rShF: .3 + 2.55 * t,
      rShO: .2,
      rShT: .3,
      rEl: .35,
      rHand: 1,
      lShF: .35,
      lShO: .15,
      lShT: -.6,
      lEl: 1.6,
      lHand: 0
    });
  }
  wavePose(e) {
    return F(V(e, this.id()), {
      rootY: -.02,
      hipsT: 0,
      spineT: .05,
      spineF: -.04,
      headF: -.05,
      headT: .35,
      headS: .05,
      rShF: .95,
      rShO: .55,
      rShT: -.2,
      rEl: 1.75,
      rHand: 1,
      rWr: .45 * Math.sin(e * 5.5),
      lShF: .35,
      lShO: .15,
      lShT: -.6,
      lEl: 1.6,
      lHand: 0
    });
  }
  gripPose(e, t) {
    let n = Math.sin(e * 40) * .04 * t;
    return F(V(e, this.id()), {
      rootY: -.04,
      hipsT: 0,
      spineT: .1,
      spineF: .08,
      headF: .05,
      headT: .3,
      rShF: 1.45 + n,
      rShO: .25,
      rShT: .2,
      rEl: .35 + .9 * t,
      rHand: 0,
      rWf: .3 * t,
      lShF: .35,
      lShO: .15,
      lShT: -.6,
      lEl: 1.6,
      lHand: 0
    });
  }
  liftedPose(e) {
    let t = Math.sin(e * 3) * .05;
    return F(Kl(e, this.d.target.char.id), {
      rootY: 0,
      spineF: -.35,
      headF: -.6,
      headT: 0,
      lShF: 1 + t,
      lShO: 1.35,
      lEl: .2,
      lHand: 1,
      rShF: 1 - t,
      rShO: 1.35,
      rEl: .2,
      rHand: 1,
      lThF: .15,
      lKn: .4,
      rThF: -.1,
      rKn: .3,
      lAnk: .6,
      rAnk: .6
    });
  }
  step(t) {
    let n = this.d,
      r = e,
      i = this.t;
    this.advance(t, 0);
    let a = this.t,
      o = n.caster,
      s = n.target;
    o.facing = this.dir;
    let c = e => Zg(a, i, e);
    c(.15) && n.speech(`caster`, `We are not amused.`), c(r.BEAM + .45) && n.speech(`target`, `Yeh toh hamara hi heera hai!`), c(r.RETURN + .4) && n.speech(`caster`, `Tea time! Kohinoor London mein hi rahega.`);
    let l = z(G(a, 0, .9)) * (1 - z(G(a, r.CLEAR, r.END - .1)));
    if (this.sky.set(l, .65 + .3 * l), this.stars.material.opacity = l * (.75 + .25 * Math.sin(a * 3)), this.stars.visible = l > .01, Zg(a, i, r.RISE)) {
      n.casterRig.headWorld(this.crownFrom), this.crownFrom.y += .28;
      for (let e of this.halo) e.visible = !1;
    }
    let u = z(G(a, r.RISE, r.IGNITE)),
      d = z(G(a, r.GRAB, r.CLAMP)),
      f = z(G(a, r.RETURN, r.RETURN + .9)),
      p = 0;
    for (let e of r.CLENCH) p += Math.sin(G(a, e - .05, e + .25) * Math.PI) * .24;
    let m = .7 * z(G(a, r.CLAMP, r.BURST));
    if (a >= r.RISE) {
      n.casterRig.headWorld(this.v3), this.v3.y += .28;
      let e = .32 + 1.9 * u;
      if (this.grabAt.set(s.x, Math.max(0, s.y) + 1.45, 0), a < r.GRAB) this.crown.position.lerpVectors(this.crownFrom, this.crownTo, u), this.crown.position.y += Math.sin(a * 1.6) * .06 * u, this.crown.scale.setScalar(Math.max(.001, e)), this.crown.rotation.set(.12 * u, Math.sin(a * .7) * .35, 0);else if (a < r.BURST) {
        this.crown.position.lerpVectors(this.crownTo, this.grabAt, d), this.crown.position.y += Math.sin(d * Math.PI) * 1.2;
        let t = e + (2.4 - e) * d - m - p;
        this.crown.scale.setScalar(t);
        let n = p * .25;
        this.crown.rotation.set(.12 * (1 - d) + Math.sin(a * 60) * n * .2, Math.sin(a * .7) * .35 + d * Math.PI * 2, Math.cos(a * 55) * n * .2), this.releaseAt.copy(this.crown.position);
      } else {
        let e = R(G(a, r.BURST, r.RETURN)) * .8;
        this.v2.copy(this.releaseAt).setY(this.releaseAt.y + e), this.crown.position.lerpVectors(this.v2, this.v3, f), this.crown.scale.setScalar(Math.max(.001, 1.7 * (1 - f) + .32 * f)), this.crown.rotation.set(0, Math.sin(a * .7) * .35 + (1 - f) * a * 2, 0);
      }
      if (this.crown.visible = f < 1, this.cap.visible = a < r.GRAB || f > .5, f >= 1 && this.halo.some(e => !e.visible)) {
        for (let e of this.halo) e.visible = !0;
        n.audio.sfx(`magic_chimes`, .7);
      }
    }
    c(r.RISE + .6) && n.audio.shimmer(.8), c(r.GRAB) && (n.audio.whoosh(), n.audio.sfx(`magic_chimes`, .9), n.speech(`caster`, `Off with your head… into my crown!`)), c(r.CLAMP) && (n.audio.sfx(`crown_clang`, 1), n.cam.shake(.3, .3), n.flash(`rgba(255,215,90,0.4)`, 140), n.fx.shockwave(this.v1.copy(this.grabAt), _C, .4, 1.6, !0), n.popup(`ROYAL GRIP!`, this.v1.set(s.x, 2.9, .4), `#ffcf4a`));
    for (let [e, t] of r.CLENCH.entries()) c(t) && (n.audio.sfx(`metal_creak`, 1, 1 + e * .12), n.audio.sfx(`crown_clang`, .6, 1.1 + e * .1), n.cam.shake(.18 + e * .08, .25), n.fx.particles.emit(this.v1.copy(this.grabAt), {
      count: Math.round(24 * W),
      speed: 4.5,
      color: e % 2 ? 16777215 : _C,
      life: .5,
      size: .08,
      gravity: 6,
      drag: 1.2
    }), n.popup([`SQUEEZE!`, `TIGHTER!`, `CRUNCH!`][e], this.v1.set(s.x + (e - 1) * 1.1, 2.5 + e * .15, .5), `#ffe7a0`));
    this.diamond.getWorldPosition(this.gem);
    let h = R(G(a, r.IGNITE, r.IGNITE + .4)) * (1 - G(a, r.BURST, r.BURST + .3)),
      g = G(a, r.SWELL, r.BURST);
    this.diamond.material.emissiveIntensity = .8 + 2.5 * h + 3 * g, this.diamondGlow.position.copy(this.gem);
    let _ = G(a, r.GRAB, r.CLAMP) * (1 - G(a, r.BURST, r.BURST + .1));
    Qg(this.diamondGlow, Math.max(.25 * u * (1 - f), h * (.8 + .2 * Math.sin(a * 20))) * (1 - .5 * _)), this.diamondGlow.scale.setScalar((1.5 + 2.5 * h + 3 * g) * (1 - .9 * _)), this.light.position.copy(this.gem), this.light.intensity = h * (10 + 12 * g) * (1 - .8 * _), c(r.IGNITE) && (n.audio.eyeZing(), n.flash(`rgba(255,255,255,0.45)`, 120), n.popup(`KOHINOOR!`, this.v1.copy(this.gem).setY(this.gem.y + 1.1), `#e8fbff`));
    let v = z(G(a, r.CONVERGE, r.BEAM)),
      y = h * (1 - G(a, r.BEAM, r.BEAM + .25)),
      b = this.v1.set(s.x, 1.2, 0).sub(this.gem),
      ee = b.length();
    b.multiplyScalar(1 / ee);
    for (let e of this.rays) {
      let t = y > .01;
      if (e.m.visible = t, !t) continue;
      let n = this.v2.copy(e.fan).applyAxisAngle(yC, a * .5 + Math.sin(a + e.phase) * .1),
        r = this.v3.copy(n).lerp(b, v).normalize();
      e.m.position.copy(this.gem), e.m.quaternion.setFromUnitVectors(yC, r);
      let i = 6 + 5 * (1 - v) + (ee - 6) * v,
        o = 1 - .6 * v;
      e.m.scale.set(o, i, o), Qg(e.m, y * (.32 + .12 * Math.sin(a * 6 + e.phase)));
    }
    let x = a >= r.BEAM && !this.burst ? R(G(a, r.BEAM, r.BEAM + .2)) * (1 - G(a, r.GRAB, r.GRAB + .3)) : 0,
      te = this.v2.set(s.x, Math.max(.1, s.y) + 1.2, 0),
      ne = x > 0;
    this.core.visible = this.sheath.visible = ne;
    for (let e of this.strands) e.visible = ne;
    if (ne) {
      let e = 1 + .12 * Math.sin(a * 30);
      n_(this.core, this.gem, te, (.07 + .12 * g) * x * e, this.v3), n_(this.sheath, this.gem, te, (.26 + .3 * g) * x * e, this.v3), Qg(this.core, .95), Qg(this.sheath, .35 + .3 * g);
      let r = this.axis.subVectors(te, this.gem).normalize(),
        i = this.side.set(1, 0, 0).cross(r).normalize();
      for (let [e, t] of this.strands.entries()) {
        let n = a * 6 + e / this.strands.length * Math.PI * 2,
          o = this.off.copy(i).applyAxisAngle(r, n).multiplyScalar(.16 + .12 * g);
        this.a0.copy(this.gem).addScaledVector(o, .3), this.a1.copy(te).add(o), n_(t, this.a0, this.a1, .025 * x, this.v1), Qg(t, .7);
      }
      for (this.sparkAcc += t * 50 * W; this.sparkAcc > 1;) {
        --this.sparkAcc;
        let e = Math.random();
        this.v1.lerpVectors(this.gem, te, e), n.fx.particles.emit(this.v1, {
          count: 1,
          speed: .6,
          color: vC[Math.floor(Math.random() * vC.length)],
          life: .5,
          size: .12,
          drag: 2,
          jitter: .12
        });
      }
    }
    if (c(r.BEAM) && (n.audio.eyeZing(), n.audio.shimmer(1), n.cam.shake(.2, .3), n.popup(`KOHINOOR RAY!`, this.v1.set(s.x, 3, .3), `#d8c8ff`)), c(r.SWELL) && n.audio.thunder(), this.floorRing.position.x = s.x, this.floorRing.rotation.z += t * 2.5, this.floorRing.scale.setScalar(1 + .3 * g + .05 * Math.sin(a * 8)), Qg(this.floorRing, x * .85 + (v > 0 && !this.burst ? v * .3 : 0)), this.impactGlow.position.copy(te), Qg(this.impactGlow, x * (.6 + .4 * g)), this.impactGlow.scale.setScalar(2.2 + 2.5 * g), this.casterPose = a < r.IGNITE ? this.raisePose(a, R(G(a, .05, .5))) : a < r.BEAM ? I(this.raisePose(a, 1), this.wavePose(a), z(G(a, r.IGNITE, r.IGNITE + .6))) : a < r.GRAB ? this.wavePose(a) : a < r.BURST + .3 ? I(this.wavePose(a), this.gripPose(a, p), R(G(a, r.GRAB, r.GRAB + .3))) : I(this.gripPose(a, 0), this.wavePose(a), z(G(a, r.BURST + .3, r.BURST + .7))), this.burst) this.targetPose = null, s.update(et(), o.x);else {
      let e = z(G(a, r.BEAM + .1, r.BEAM + 1));
      if (e > 0) {
        let t = R(G(a, r.CLAMP - .1, r.CLAMP + .15)),
          n = Math.sin(a * 34) * (.05 + .25 * p),
          i = F(this.liftedPose(a), {
            spineF: .1 + n,
            spineS: n,
            headF: .2 - n,
            headT: n * 2,
            lShF: .15,
            lShO: .05,
            lShT: -.4,
            lEl: 1.9,
            lHand: 1,
            rShF: .15,
            rShO: .05,
            rShT: -.4,
            rEl: 1.9,
            rHand: 1,
            lThF: .5 * Math.sin(a * 13),
            rThF: -.5 * Math.sin(a * 13),
            lKn: .7,
            rKn: .7
          });
        this.targetPose = I(I(Kl(a, s.char.id), this.liftedPose(a), e), i, t);
        let o = e * (.75 + .06 * Math.sin(a * 3)) + Math.sin(a * 50) * .02 * p;
        this.targetTf = {
          x: s.x,
          y: o,
          z: 0,
          yaw: Mg(-this.dir) + Math.sin(a * 1.3) * .3 * e * (1 - t) + d * Math.PI * 2,
          roll: 0
        };
      } else this.targetPose = F(Kl(a, s.char.id), {
        headF: -.45 * G(a, r.IGNITE, r.CONVERGE)
      }), this.settleTarget(t);
    }
    !this.burst && a >= r.BURST && this.explode(), this.debris.update(t), this.stepCamera(a), a >= r.END && (o.y = 0, this.done = !0);
  }
  explode() {
    let e = this.d,
      t = e.target;
    this.burst = !0, this.targetTf = null, t.y = .75;
    let n = this.v1.set(t.x, 1.95, 0),
      r = Math.round(36 * Math.max(.6, W));
    for (let e = 0; e < r; e++) {
      let t = new C(this.shardGeo, this.shardMats[e % this.shardMats.length]),
        r = .05 + Math.random() * .08;
      t.scale.set(r, r * 1.8, r), t.position.copy(n);
      let i = new O(Math.random() - .5, Math.random() * .9, (Math.random() - .5) * .8).normalize().multiplyScalar(5 + Math.random() * 6);
      this.debris.add(t, i, new O(Math.random() * 12, Math.random() * 12, Math.random() * 12), 1.5 + Math.random() * .6, 7);
    }
    for (let [t, r] of vC.entries()) e.fx.particles.emit(n, {
      count: Math.round(26 * W),
      speed: 9,
      color: r,
      life: .9,
      size: .16,
      gravity: 4,
      drag: 1.5
    }), t % 2 == 0 && e.fx.shockwave(n, r, .4 + t * .06, .8 + t * .2, !0);
    e.fx.shockwave(this.v2.set(t.x, .05, 0), 16777215, .9, 2.6), this.landSuperHit(t.hp, this.dir, 5, 6.5), e.flash(`rgba(255,255,255,0.95)`, 320), e.cam.shake(.6, .7), e.audio.boom(), e.audio.bell(1), e.audio.sfx(`big_blast`, 1), e.audio.sfx(`crown_clang`, 1, .8), e.popup(`ROYAL SQUEEZE!`, this.v2.set(t.x, 3.2, .3), `#ffcf4a`), e.arena.cheer(1.5);
  }
  stepCamera(t) {
    let n = this.d,
      r = e,
      i = n.caster,
      a = n.target,
      o = this.dir,
      s = (i.x + a.x) / 2,
      c = this.v1,
      l = this.v2;
    if (t < r.IGNITE) {
      let e = z(G(t, r.RISE, r.IGNITE));
      c.set(i.x + o * 1.8, .9, 3.8 + 2.5 * e), l.set(i.x + (this.crownTo.x - i.x) * e, 1.8 + 3 * e, -.3 * e), n.cam.set(c, l, t < .2 ? 10 : 2.6, 44 + 6 * e);
    } else if (t < r.CONVERGE) c.set(s, 1.3, 10), l.set(s, 3.6, -.5), n.cam.set(c, l, 2.4, 54);else if (t < r.BEAM) c.set(this.crownTo.x - o * 1.5, 6.6, 5.2), l.set(a.x, .9, 0), n.cam.set(c, l, 2.6, 48);else if (t < r.GRAB) {
      let e = G(t, r.BEAM, r.GRAB);
      c.set(s + o * .8, 2.6, 9.4 - 1.6 * e), l.set(s + o * .4, 2.6, 0), n.cam.set(c, l, 2.4, 50);
    } else if (t < r.BURST) {
      let e = G(t, r.CLAMP, r.BURST);
      c.set(a.x - o * (1.6 - .4 * e), 1.2, 4.6 - .8 * e), l.set(a.x, 1.85, 0), n.cam.set(c, l, 3, 46 - 4 * e);
    } else t < r.RETURN + .3 ? (c.set(a.x - o * 1.4, 1.9, 6.2), l.set(a.x, 1.6, 0), n.cam.set(c, l, 4, 48)) : (c.set(i.x + o * 1.9, 1.6, 4), l.set(i.x + o * .2, 1.7, 0), n.cam.set(c, l, 2.6, 42));
  }
  dispose() {
    let e = this.d;
    for (let e of this.halo) e.visible = !0;
    this.sky.dispose(), this.debris.clear(), e.scene.remove(this.root), t_(this.root), this.shardGeo.dispose();
  }
};
k(xC, `RISE`, .3), k(xC, `IGNITE`, 1.45), k(xC, `CONVERGE`, 2.6), k(xC, `BEAM`, 3.35), k(xC, `SWELL`, 3.95), k(xC, `GRAB`, 4.35), k(xC, `CLAMP`, 4.8), k(xC, `CLENCH`, [5, 5.35, 5.7]), k(xC, `BURST`, 5.95), k(xC, `RETURN`, 6.35), k(xC, `CLEAR`, 6.95), k(xC, `END`, 8.6);
var SC = new O(0, 0, 1),
  CC = 260;
function wC() {
  let e = new x(),
    t = new x();
  e.add(t);
  let n = new E({
    color: 16765803,
    emissive: 16753183,
    emissiveIntensity: 1.1,
    metalness: .5,
    roughness: .3
  });
  for (let e of [-.14, .14]) {
    let r = new C(new pe(2, .07, 10, 72), n);
    r.position.z = e, t.add(r);
  }
  let r = new C(new D(.24, .24, .5, 24), n);
  r.rotation.x = Math.PI / 2, t.add(r);
  let i = new C(new he(.3, 2.1, 72), new h({
    color: 16762976,
    transparent: !0,
    opacity: 0,
    blending: 2,
    depthWrite: !1,
    side: 2
  }));
  e.add(i);
  let a = M(16756800, 6, .3);
  e.add(a);
  let o = new c(16760928, 0, 14, 2);
  return e.add(o), {
    root: e,
    wheel: t,
    blur: i,
    glow: a,
    light: o
  };
}
var TC = class e extends ou {
  constructor(e) {
    super(e), k(this, `END`, 7.9), k(this, `FLOAT_H`, .75), k(this, `charkha`, wC()), k(this, `threads`, []), k(this, `threadMat`, new h({
      color: 16769162,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1
    })), k(this, `threadGeo`, new D(.014, .014, 1, 6)), k(this, `cocoon`, new x()), k(this, `cocoonMat`, new E({
      color: 16774098,
      emissive: 16764784,
      emissiveIntensity: .55,
      roughness: .7
    })), k(this, `cocoonGeo`, new pe(.46, .022, 6, 40)), k(this, `salt`, void 0), k(this, `saltGeo`, new ue(.05)), k(this, `saltMat`, new E({
      color: 16777215,
      emissive: 14676479,
      emissiveIntensity: .8,
      roughness: .2,
      metalness: .1
    })), k(this, `saltSeed`, []), k(this, `dummy`, new v()), k(this, `aura`, M(16765024, 2.6, 0)), k(this, `hpBefore`, void 0), k(this, `tx`, void 0), k(this, `spin`, 0), k(this, `spinSpeed`, 0), k(this, `sparkAcc`, 0), k(this, `released`, !1), k(this, `wheelX`, 0), k(this, `beats`, new Set()), this.hpBefore = e.target.hp, this.tx = e.target.x;
    let t = this.charkha;
    t.root.position.set(e.caster.x - e.caster.facing * .5, 2.5, -1.5), t.root.scale.setScalar(.001), e.scene.add(t.root);
    for (let t = 0; t < 6; t++) {
      let t = new C(this.threadGeo, this.threadMat);
      t.visible = !1, e.scene.add(t), this.threads.push(t);
    }
    for (let e = 0; e < 16; e++) {
      let t = new C(this.cocoonGeo, this.cocoonMat);
      t.rotation.set(Math.PI / 2 + (e % 2 ? .3 : -.3), 0, 0), t.position.y = (e - 7.5) * .11, t.scale.setScalar(.001), this.cocoon.add(t);
    }
    e.scene.add(this.cocoon), this.salt = new _(this.saltGeo, this.saltMat, CC), this.salt.frustumCulled = !1, this.salt.visible = !1;
    for (let e = 0; e < CC; e++) this.saltSeed.push({
      r: .7 + Math.random() * 1.6,
      y: Math.random() * 3.4,
      speed: 2.4 + Math.random() * 3,
      phase: Math.random() * Math.PI * 2
    });
    e.scene.add(this.salt), e.scene.add(this.aura);
  }
  once(e, t, n) {
    this.t >= t && !this.beats.has(e) && (this.beats.add(e), n());
  }
  stepCaster(t) {
    let {
        WIND: n,
        NAMAK: r,
        RELEASE: i
      } = e,
      a = this.d.caster;
    t < r - .3 ? (a.y = this.FLOAT_H * z(L((t - .4) / 1.3)) + Math.sin(t * 2.1) * .03, this.casterClip = {
      name: `sit`,
      time: t,
      loop: !0,
      fade: .25
    }) : t < n ? (a.y = Math.max(0, this.FLOAT_H * (1 - z((t - r + .3) / .6))), this.casterClip = {
      name: `pray`,
      time: .3 + (t - r) * .6,
      fade: .2
    }) : t < i + .9 ? (a.y = 0, this.casterClip = {
      name: `palm`,
      time: t < i ? 1 + (t - n) / (i - n) * .4 : Math.min(2, 1.4 + (t - i) * .7),
      fade: .08
    }) : this.casterClip = {
      name: `bow`,
      time: Math.min(1.6, t - i - .9 + .6),
      fade: .25
    };
  }
  placeThread(e, t, n) {
    let r = this.threads[e];
    r.visible = !0, r.position.copy(t).add(n).multiplyScalar(.5), r.scale.set(1, t.distanceTo(n), 1), r.quaternion.setFromUnitVectors(this.v3.set(0, 1, 0), this.v2.copy(n).sub(t).normalize());
  }
  stepWheel(t, n) {
    let {
        CHARKHA: r,
        NAMAK: i,
        RELEASE: a
      } = e,
      o = this.d,
      s = this.charkha,
      c = o.caster.facing,
      l = R(L((t - r) / .8));
    if (!this.released) s.root.scale.setScalar(Math.max(.001, l * (1 + Math.sin(t * 8) * .01))), this.spinSpeed = t < r ? 0 : 2 + (t - r) * 3.6, s.blur.material.opacity = .2 * L((t - i + .6) / 1.5), s.glow.material.opacity = .32 * l, s.light.intensity = 14 * l;else {
      let e = L((t - a) / .45);
      this.wheelX += n * 15 * c, s.root.position.set(this.wheelX, 2.05, 0), this.spinSpeed = 26;
      let r = L((t - a - .5) / .5);
      s.root.scale.setScalar(Math.max(.001, 1.05 * (1 - r))), s.blur.material.opacity = .6 * (1 - r), s.light.intensity = 40 * (1 - e * .5) * (1 - r);
    }
    this.spin -= this.spinSpeed * n * c, s.wheel.quaternion.setFromAxisAngle(SC, this.spin);
  }
  stepTarget(t, n) {
    let {
        CHARKHA: r,
        NAMAK: i,
        RELEASE: a
      } = e,
      o = this.d,
      s = o.target;
    if (this.released) {
      this.targetPose = null, this.targetClip = null, s.update(et(), o.caster.x);
      return;
    }
    let c = z(L((t - r - .5) / 1.1)),
      l = g.clamp(o.caster.x + o.caster.facing * 2.6, -j + .6, j - .6);
    s.x = this.tx + (l - this.tx) * z(L((t - r - .4) / 1.2)), s.y = c * 1.15 + Math.sin(t * 3) * .04 * c, this.targetPose = F(Kl(t, s.char.id), {
      headF: -.45,
      lShO: .1,
      rShO: .1,
      lEl: .1,
      rEl: .1,
      lThF: .02,
      rThF: .02,
      lKn: .05,
      rKn: .05
    });
    let u = L((t - r - 1.2) / 1.1);
    this.cocoon.position.set(s.x, s.y + .95, 0), this.cocoon.rotation.y += n * (2 + u * 16), this.cocoon.children.forEach((e, t) => e.scale.setScalar(Math.max(.001, R(L(u * 16 - (15 - t) * .75))))), o.targetRig.root.rotation.y += this.spinSpeed * .9 * n;
    let d = t > r + .45 && t < a;
    this.threadMat.opacity = d ? .85 : 0, this.threads.forEach((e, t) => {
      if (e.visible = d, !d) return;
      let n = this.spin + t / this.threads.length * Math.PI * 2,
        r = this.charkha.root.position;
      this.v1.set(r.x + Math.cos(n) * 2, r.y + Math.sin(n) * 2, r.z), this.placeThread(t, this.v1.clone(), this.v3.set(s.x, s.y + .6 + t * .16, 0).clone());
    });
    let f = L((t - i) / .6);
    if (this.salt.visible = f > 0, f > 0) {
      for (let e = 0; e < CC; e++) {
        let n = this.saltSeed[e],
          r = n.phase + t * n.speed,
          i = n.r * f * (1 - L((t - a + .5) / .5) * .55);
        this.dummy.position.set(s.x + Math.cos(r) * i, .1 + (n.y + t * 1.6) % 3.4, Math.sin(r) * i), this.dummy.rotation.set(r, r * .7, 0), this.dummy.scale.setScalar(.6 + e % 5 * .3), this.dummy.updateMatrix(), this.salt.setMatrixAt(e, this.dummy.matrix);
      }
      this.salt.instanceMatrix.needsUpdate = !0;
    }
  }
  release() {
    let e = this.d,
      t = e.target,
      n = e.caster.facing;
    this.released = !0, this.wheelX = this.charkha.root.position.x, this.cocoon.visible = !1, this.threads.forEach(e => e.visible = !1), e.targetRig.root.rotation.y = 0, e.flash(`rgba(255,236,170,0.95)`, 420), e.cam.shake(.5, .8), e.audio.boom(), e.audio.whoosh(), e.arena.cheer(1.2);
    let r = this.v1.set(t.x, t.y + 1, .2);
    e.fx.shockwave(r, 16769162, .6, 7), e.fx.shockwave(r, 16777215, .4, 4, !0), e.fx.particles.emit(r, {
      count: 90,
      speed: 9,
      color: 16777215,
      life: 1.1,
      size: .2,
      drag: 1.2
    }), e.fx.particles.emit(r, {
      count: 60,
      speed: 7,
      color: 16765024,
      life: .9,
      size: .26,
      drag: 1.5
    }), e.popup(`MANCH CHHODO!`, this.v2.set(t.x, 2.9, .3), `#ffe08a`), this.landSuperHit(this.hpBefore, n, 10, 9.5, this.d.caster.superShare ?? .3);
  }
  step(t) {
    let n = this.d,
      {
        CHARKHA: r,
        NAMAK: i,
        RELEASE: a
      } = e;
    this.advance(t, a);
    let o = this.t,
      s = n.caster,
      c = s.facing;
    for (this.once(`line1`, .3, () => n.speech(`caster`, `Manch khaali karo!`)), this.once(`wheel`, r, () => {
      n.audio.whoosh(), n.popup(`SHANTI CHAKKA!`, this.v1.set(s.x, 3.4, .3), `#ffd060`), n.cam.shake(.08, .4);
    }), this.once(`namak`, i + .25, () => {
      n.popup(`SHANTI TOOFAN!`, this.v1.set(n.target.x, 2.9, .3), `#ffffff`), n.audio.whoosh();
    }), this.once(`release`, a, () => this.release()), this.stepCaster(o), this.stepWheel(o, t), this.stepTarget(o, t), this.aura.position.set(s.x, s.y + .75, .05), this.aura.material.opacity = .6 * L(o / .8) * (1 - L((o - a) / .6)), this.sparkAcc += t * (o < a ? 40 : 0); this.sparkAcc > 1;) --this.sparkAcc, n.fx.particles.emit(this.v1.set(s.x + (Math.random() - .5) * 1.2, s.y + .1, (Math.random() - .5) * 1.2), {
      count: 1,
      speed: .9,
      color: 16765024,
      life: 1.1,
      size: .1,
      gravity: -2
    });
    let l = (s.x + n.target.x) / 2;
    if (o < r) {
      let e = z(o / r);
      this.v1.set(s.x, 1 + s.y * .5, 0), this.v2.set(s.x - c * (2 - e * .7), 1.1, 3.8 - e * 1.1), n.cam.set(this.v2, this.v1, 2.6, 40);
    } else if (o < a) {
      let e = z(L((o - r) / 1.2));
      this.v1.set(l, 1.5 + e * .5, -.3), this.v2.set(l - c * .8, 1.2 + e * .5, 4 + e * 3.8), n.cam.set(this.v2, this.v1, 3, 46);
    } else this.v1.set(n.target.x * .6 + l * .4, 1.2, 0), this.v2.set(l + c * .4, 1.6, 7.6), n.cam.set(this.v2, this.v1, 4.5, 46);
    o >= this.END && (this.done = !0);
  }
  dispose() {
    let e = this.d;
    e.targetRig.root.rotation.y = 0, e.scene.remove(this.charkha.root, this.cocoon, this.salt, this.aura, ...this.threads), this.charkha.root.traverse(e => {
      let t = e;
      t.geometry?.dispose(), t.material?.dispose?.();
    }), this.threadGeo.dispose(), this.threadMat.dispose(), this.cocoonGeo.dispose(), this.cocoonMat.dispose(), this.saltGeo.dispose(), this.saltMat.dispose(), this.salt.dispose(), this.aura.material.dispose(), this.charkha.light.dispose();
  }
};
k(TC, `CHARKHA`, 2), k(TC, `NAMAK`, 4), k(TC, `WIND`, 5.6), k(TC, `RELEASE`, 6); // Injected into the local game module by install-deepam.mjs.
// Uses the existing cinematic-super interface and Three aliases from the local bundle.
