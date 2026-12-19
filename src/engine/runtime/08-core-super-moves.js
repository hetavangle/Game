/* Recovered game source. Shared bindings follow files.json order. */
function gg(e, t, n, r, i, a = 0, o = 0, s = 0, c = 16) {
  let l = new C(new w(1, c, Math.max(8, c * .75)), r);
  return l.scale.set(e, t, n), l.position.set(a, o, s), i.add(l), l;
}
function _g(e = 1) {
  let t = new x(),
    n = new C(new Je(.045, .15, 4, 12), hg(16053488, .8));
  n.rotation.x = Math.PI / 2, n.scale.set(1, 1, .28), t.add(n);
  let r = hg(2781142, .5);
  for (let e of [1, -1]) {
    let n = new C(new pe(.05, .008, 6, 14, Math.PI), r);
    n.position.set(e * .012, .012, .03), n.rotation.set(0, e * .6 + Math.PI / 2, 0), t.add(n);
  }
  return t.scale.setScalar(e), t;
}
function vg() {
  let e = new x(),
    t = [[0, 0], [.15, .01], [.25, .07], [.31, .19], [.3, .31], [.23, .41], [.17, .46], [.185, .5], [.2, .52], [.18, .53]].map(([e, t]) => new _e(e, t)),
    n = hg(1511957, .55, {
      metalness: .15,
      side: 2
    });
  e.add(new C(new b(t, 28), n));
  let r = new C(new pe(.305, .012, 6, 40), hg(13214266, .4, {
    metalness: .6
  }));
  r.rotation.x = Math.PI / 2, r.position.y = .25, e.add(r);
  let i = new C(new ge(.175, 24), hg(1937210, .3, {
    emissive: mg,
    emissiveIntensity: 1.1
  }));
  i.rotation.x = -Math.PI / 2, i.position.y = .48, e.add(i);
  let a = M(mg, 1.4, .35);
  a.position.y = .62, e.add(a);
  let o = new c(mg, 0, 5, 2);
  o.position.y = .8, e.add(o);
  for (let t = 0; t < 3; t++) {
    let n = t / 3 * Math.PI * 2 + .4;
    gg(.07, .05, .07, hg(4867136, .95), e, Math.cos(n) * .24, .02, Math.sin(n) * .24, 8);
  }
  return {
    root: e,
    liquid: i,
    light: o,
    glow: a
  };
}
function yg() {
  let e = new x(),
    t = hg(8014370, .75),
    n = new C(new D(.014, .018, 1, 8), t);
  return n.position.y = -.5, e.add(n), gg(.05, .03, .06, t, e, 0, -1, 0, 10), e;
}
var bg = new O(0, 1, 0),
  xg = new O(0, -1, 0),
  Sg;
function Cg() {
  return Sg === void 0 && (Sg = wg()), Sg;
}
function wg() {
  if (typeof document > `u`) return null;
  let e = document.createElement(`canvas`);
  e.width = e.height = 512;
  let t = e.getContext(`2d`);
  if (!t) return null;
  t.translate(256, 256), t.strokeStyle = `#fff`, t.fillStyle = `#fff`, t.lineCap = `round`;
  let n = (e, n) => {
    t.lineWidth = n, t.beginPath(), t.arc(0, 0, e, 0, Math.PI * 2), t.stroke();
  };
  n(245, 7), n(222, 3), n(150, 5), n(128, 2);
  for (let e = 0; e < 14; e++) {
    switch (t.save(), t.rotate(e / 14 * Math.PI * 2), t.translate(0, -186), t.lineWidth = 4, t.beginPath(), e % 4) {
      case 0:
        t.arc(0, 0, 16, .4, Math.PI * 2 - .4), t.arc(7, 0, 12, Math.PI * 2 - .6, .6, !0);
        break;
      case 1:
        for (let e = 0; e < Math.PI * 4; e += .2) t.lineTo(Math.cos(e) * e * 1.4, Math.sin(e) * e * 1.4);
        break;
      case 2:
        t.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2), t.moveTo(5, 0), t.arc(0, 0, 5, 0, Math.PI * 2);
        break;
      default:
        t.arc(0, 4, 12, 0, Math.PI * 2), t.moveTo(-3, -10), t.arc(-7, -10, 4, 0, Math.PI * 2), t.moveTo(11, -10), t.arc(7, -10, 4, 0, Math.PI * 2);
    }
    t.stroke(), t.restore();
  }
  t.lineWidth = 3, t.beginPath();
  for (let e = 0; e <= 3; e++) {
    let n = e / 3 * Math.PI * 2 - Math.PI / 2;
    t.lineTo(Math.cos(n) * 128, Math.sin(n) * 128);
  }
  t.stroke();
  for (let e = 0; e < 3; e++) {
    let n = e / 3 * Math.PI * 2 + Math.PI / 2;
    t.beginPath(), t.arc(Math.cos(n) * 128, Math.sin(n) * 128, 10, 0, Math.PI * 2), t.fill();
  }
  let r = new fe(e);
  return r.colorSpace = Le, r;
}
function Tg(e, t = 0) {
  return new h({
    color: e,
    transparent: !0,
    opacity: t,
    blending: 2,
    depthWrite: !1,
    side: 2
  });
}
function Eg() {
  let e = new x(),
    t = hg(1312799, .9, {
      emissive: 2755141,
      emissiveIntensity: .6,
      transparent: !0,
      opacity: .92
    });
  gg(.11, .13, .1, t, e, 0, 0, 0, 12);
  let n = new C(new ie(.07, .28, 8), t);
  n.position.y = -.2, n.rotation.x = Math.PI, e.add(n);
  let r = new h({
    color: 16769357
  });
  for (let t of [1, -1]) gg(.022, .03, .01, r, e, t * .04, .03, .095, 8);
  return e;
}
function Dg(e, t) {
  let n = new x(),
    r = new x();
  n.add(r);
  let i = hg(5025594, .45),
    a = hg(13166240, .6);
  gg(.26, .19, .24, i, r, 0, .19, 0, 20), gg(.19, .12, .12, a, r, 0, .15, .13, 16);
  for (let e of [1, -1]) gg(.11, .08, .17, i, r, e * .21, .08, -.05, 12), gg(.09, .025, .12, i, r, e * .25, .015, .08, 10), gg(.035, .09, .035, i, r, e * .13, .08, .18, 8), gg(.08, .08, .08, i, r, e * .12, .38, .06, 14), gg(.06, .06, .04, hg(16777215, .3), r, e * .12, .39, .115, 12), gg(.028, .034, .02, hg(1118481, .2), r, e * .12, .39, .15, 8);
  let o = new C(new pe(.15, .008, 6, 20, Math.PI * .8), hg(1985815, .6));
  o.position.set(0, .25, .165), o.rotation.set(.3, 0, Math.PI * 1.1), r.add(o);
  let s = gg(.1, .07, .08, hg(15265968, .4), r, 0, .13, .19, 14);
  if (e !== null) {
    let t = gg(.09, .07, .05, hg(e, .95), r, 0, .12, .21, 12);
    t.renderOrder = 1;
  }
  if (t) {
    let e = hg(13216090, .3, {
      metalness: .8
    });
    for (let t of [1, -1]) {
      let n = new C(new pe(.06, .008, 6, 20), e);
      n.position.set(t * .12, .39, .16), r.add(n);
    }
  }
  return {
    root: n,
    body: r,
    sac: s
  };
}
var Og = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `pot`, vg()), k(this, `ladle`, yg()), k(this, `circle`, void 0), k(this, `innerRing`, void 0), k(this, `circleLight`, new c(pg, 0, 6, 2)), k(this, `imps`, []), k(this, `tosses`, []), k(this, `handChain`, []), k(this, `smokeHand`, new x()), k(this, `fingers`, []), k(this, `smokeMat`, void 0), k(this, `frog`, void 0), k(this, `bolt`, null), k(this, `boltLife`, 0), k(this, `syllables`, void 0), k(this, `nextSyl`, 0), k(this, `lastSylAt`, -10), k(this, `potPos`, new O()), k(this, `potTop`, new O()), k(this, `tangent`, new O()), k(this, `circlePos`, new O()), k(this, `boiled`, !1), k(this, `poofed`, !1), k(this, `unpoofed`, !1), k(this, `panicked`, !1), k(this, `croaks`, 0), k(this, `curve`, new Fe(new O(), new O(), new O()));
    let n = t.caster.facing;
    t.scene.add(this.root), this.potPos.set(t.caster.x + n * .62, 0, .18), this.pot.root.position.copy(this.potPos), this.pot.root.scale.setScalar(.001), this.root.add(this.pot.root, this.ladle), this.ladle.visible = !1, this.circlePos.set(t.target.x, .025, 0);
    let r = Cg(),
      i = Tg(pg);
    r && (i.map = r), this.circle = new C(new ge(1.25, 48), i), this.circle.rotation.x = -Math.PI / 2, this.circle.position.copy(this.circlePos), this.innerRing = new C(new he(.55, .64, 48), Tg(mg)), this.innerRing.rotation.x = -Math.PI / 2, this.innerRing.position.copy(this.circlePos).setY(.03), this.circleLight.position.set(this.circlePos.x, .6, .4), this.root.add(this.circle, this.innerRing, this.circleLight);
    for (let e = 0; e < 5; e++) {
      let t = Eg();
      t.visible = !1, this.root.add(t), this.imps.push({
        g: t,
        phase: e / 5 * Math.PI * 2,
        radius: .75 + e % 2 * .2,
        height: .9 + e % 3 * .35
      });
    }
    let a = gg(.07, .065, .07, hg(16512742, .25), new x(), 0, 0, 0, 14),
      o = new C(new T(.16, .005, .22), hg(15921126, .9)),
      s = [[`CHAPPAL!`, _g(1.4)], [`ROSOGOLLA!`, a], [`BALLOT PAPER!`, o]];
    e.TOSS_AT.forEach((e, t) => {
      let [n, r] = s[t];
      r.visible = !1, this.root.add(r), this.tosses.push({
        at: e,
        name: n,
        obj: r,
        from: new O(),
        landed: !1
      });
    }), this.smokeMat = hg(2755136, .9, {
      emissive: 8006911,
      emissiveIntensity: .55,
      transparent: !0,
      opacity: .88
    });
    for (let e = 0; e < 18; e++) {
      let e = gg(1, 1, 1, this.smokeMat, this.root, 0, 0, 0, 12);
      e.visible = !1, this.handChain.push(e);
    }
    gg(.17, .06, .19, this.smokeMat, this.smokeHand, 0, 0, 0, 14);
    for (let e = 0; e < 5; e++) {
      let t = e === 4,
        n = new x();
      n.position.set(t ? -.16 : -.11 + e * .075, 0, t ? .02 : .16), t && (n.rotation.y = -.9);
      let r = new C(new Je(.03, t ? .1 : .15, 4, 8), this.smokeMat);
      r.rotation.x = Math.PI / 2, r.position.z = t ? .07 : .1, n.add(r), this.smokeHand.add(n), this.fingers.push(n);
    }
    this.smokeHand.visible = !1, this.root.add(this.smokeHand);
    let l = t.target.char.look;
    this.frog = Dg(l.beardStyle === `none` ? null : l.beard, l.glasses), this.frog.root.visible = !1, this.root.add(this.frog.root), this.syllables = Ka(e.BOIL - e.CHANT_START), t.audio.startSuperBed(e.BOIL / bt, `jadu`), t.audio.whoosh();
  }
  invokePose(e) {
    let t = Math.sin(e * 14) * .08;
    return F(V(e, `didi`), {
      rootY: -.02,
      ...B(-.02, .16, -.2),
      hipsT: 0,
      spineT: 0,
      spineF: -.2,
      headF: -.35,
      headT: .35,
      rShF: 2.45 + t,
      rShO: .45,
      rEl: .5,
      rHand: 1,
      lShF: 2.45 - t,
      lShO: .45,
      lEl: .5,
      lHand: 1
    });
  }
  stirPose(t) {
    let n = t * 4 + t * t * .45,
      r = Math.exp(-(t - this.lastSylAt) * 9),
      i = Math.sin(t * 22),
      a = F(V(t, `didi`), {
        rootY: -.1,
        ...B(-.1, .22, -.24),
        hipsT: .15,
        spineT: .1,
        spineF: .26 + r * .06,
        spineS: 0,
        headF: .12 - r * .25,
        headT: .25,
        rShF: .8 + .18 * Math.sin(n),
        rShO: .15 + .2 * Math.cos(n),
        rShT: .2,
        rEl: .55 + .15 * Math.sin(n),
        rHand: 0,
        lShF: 1.75 + i * .08,
        lShO: .45,
        lShT: .3,
        lEl: .7,
        lHand: 1
      });
    for (let n of e.TOSS_AT) {
      let e = (t - (n - .35)) / .45;
      if (e > 0 && e < 1) {
        let t = Math.sin(e * Math.PI);
        a.lShF = kg(a.lShF, e < .5 ? -.3 : 1.9, t), a.lEl = kg(a.lEl, .25, t), a.lHand = e < .6 ? 0 : 1;
      }
    }
    return a;
  }
  commandPose(e) {
    let t = Math.sin(e * 40) * .03;
    return F(V(e, `didi`), {
      rootY: -.12,
      ...B(-.12, .38, -.32),
      hipsT: 0,
      spineT: 0,
      spineF: .2,
      headF: 0,
      headT: .2,
      rShF: 1.55 + t,
      rShO: .08,
      rEl: .1,
      rHand: 1,
      lShF: 1.55 - t,
      lShO: .08,
      lEl: .1,
      lHand: 1
    });
  }
  laughPose(e) {
    let t = Math.sin(e * 26) * .05;
    return F(V(e, `didi`), {
      rootY: -.03,
      ...B(-.03, .12, -.14),
      hipsT: .1,
      spineT: .1,
      spineF: -.18 + t,
      headF: -.32 + t * 1.5,
      headT: .3,
      lShF: -.15,
      lShO: .55,
      lShT: -.4,
      lEl: 1.75,
      lHand: 0,
      rShF: -.15,
      rShO: .55,
      rShT: -.4,
      rEl: 1.75,
      rHand: 0
    });
  }
  snapPose(e) {
    return F(this.laughPose(e), {
      spineF: .02,
      headF: -.15,
      rShF: 1.25,
      rShO: .4,
      rShT: .6,
      rEl: 1.85,
      rHand: .5
    });
  }
  panicPose(e, t) {
    let n = Math.sin(e * 30) * .12 * t;
    return F(Kl(e, this.d.target.char.id), {
      spineF: -.15 - t * .1,
      headF: -.4 + n,
      headT: .2,
      lShF: .8 + t * 1.4 + n,
      lShO: .5,
      lEl: 1.2,
      lHand: 1,
      rShF: .8 + t * 1.4 - n,
      rShO: .5,
      rEl: 1.2,
      rHand: 1
    });
  }
  grabbedPose(e) {
    let t = Math.sin(e * 24);
    return F(Kl(e, this.d.target.char.id), {
      rootY: 0,
      spineF: .15,
      headF: -.3,
      lShF: 2.3 + t * .4,
      lShO: .7,
      lEl: .5,
      lHand: 1,
      rShF: 2.2 - t * .4,
      rShO: .7,
      rEl: .5,
      rHand: 1,
      lThF: .5 + t * .3,
      lKn: .8,
      rThF: .2 - t * .3,
      rKn: .6,
      lAnk: .3,
      rAnk: .3
    });
  }
  step(t) {
    let n = this.d,
      {
        BOIL: r,
        GRAB: i,
        POOF: a,
        UNPOOF: o,
        END: s
      } = e,
      c = this.t;
    this.advance(t, r);
    let l = this.t,
      u = n.caster,
      d = n.target,
      f = u.facing,
      p = this.potTop.copy(this.potPos).setY(.55);
    l > .15 && c <= .15 && n.speech(`caster`, `Jadu hobe!`), this.casterPose = l < .6 ? I(V(l, `didi`), this.invokePose(l), R(l / .3)) : l < r ? I(this.invokePose(l), this.stirPose(l), z((l - .6) / .35)) : l < a + .15 ? I(this.stirPose(l), this.commandPose(l), R((l - r) / .18)) : l < o ? I(this.commandPose(l), this.laughPose(l), z((l - a - .15) / .3)) : l < o + .6 ? I(this.laughPose(l), this.snapPose(l), R((l - o + .25) / .25)) : I(this.snapPose(l), V(l, `didi`), z((l - o - .6) / .5)), l < r ? (this.targetPose = this.panicPose(l, L((l - 1) / 3)), this.settleTarget(t), !this.panicked && l > 3.6 && (this.panicked = !0, n.speech(`target`, d.char.id === `modi` ? `Yeh kaun sa jadu hai?!` : d.char.id === `trump` ? `Witch hunt! Total witch hunt!` : d.char.id === `yogi` ? `Yeh kaisa jadu-tona hai?!` : `Bhai, yeh toh jadu hai!`))) : l < a ? (this.targetPose = this.grabbedPose(l), d.y = .45 * R((l - i + .3) / .3)) : l < o ? (d.y = 0, this.targetPose = Kl(l, d.char.id)) : (this.targetPose = null, d.update(et(), u.x)), this.stepPot(l, c, p), this.stepChantText(l), this.stepTosses(l, p), this.stepCircle(l, t), this.stepHand(l, p), this.stepFrog(l, t), this.stepBolt(t), !this.boiled && l >= r && (this.boiled = !0, n.audio.superRelease(`jadu`), n.audio.thunder(), n.flash(`rgba(140,255,170,0.85)`, 240), n.cam.shake(.35, .6), n.fx.particles.emit(p, {
      count: 120,
      speed: 6,
      color: mg,
      life: .9,
      size: .3,
      gravity: 3,
      drag: 1.5,
      dir: bg,
      spread: .6
    }), n.fx.particles.emit(p, {
      count: 60,
      speed: 3,
      color: pg,
      life: 1.4,
      size: .6,
      gravity: -1,
      drag: 2
    }), n.fx.shockwave(this.v1.copy(this.potPos).setY(.05), mg, .6, 1.4), n.popup(`HUMBAAA!`, this.v1.set(this.potPos.x, 2.3, .3), `#3dff7a`), this.strikeBolt(), n.arena.cheer(1.2)), !this.poofed && l >= a && (this.poofed = !0, n.targetRig.root.visible = !1, this.frog.root.visible = !0, this.frog.root.position.set(d.x, 0, .1), this.frog.root.rotation.y = f > 0 ? -.35 : .35, this.poofCloud(this.v1.set(d.x, .9, 0)), n.popup(`POOF!`, this.v1.set(d.x, 1.9, .3), `#c99bff`), n.arena.cheer(1.5)), !this.unpoofed && l >= o && (this.unpoofed = !0, n.targetRig.root.visible = !0, this.frog.root.visible = !1, this.poofCloud(this.v1.set(d.x, .9, 0)), this.landSuperHit(d.hp, f, 3.2, 6.5), n.audio.thud(), n.cam.shake(.25, .4), n.speech(`caster`, `Jadu hoye gelo!`)), l >= o + .35 && c < o + .35 && n.audio.snap(), this.stepCamera(l), l >= s && (u.y = 0, this.done = !0);
  }
  poofCloud(e) {
    let t = this.d;
    t.audio.poof(), t.fx.particles.emit(e, {
      count: 60,
      speed: 3.4,
      color: 9064408,
      life: .75,
      size: .45,
      gravity: -.8,
      drag: 2.6,
      jitter: .5
    }), t.fx.particles.emit(e, {
      count: 12,
      speed: 2.4,
      color: 16777215,
      life: .4,
      size: .2,
      gravity: -.5,
      drag: 3,
      jitter: .4
    }), t.flash(`rgba(200,150,255,0.45)`, 140);
  }
  stepPot(t, n, r) {
    let i = this.d,
      {
        BOIL: a,
        POOF: o,
        END: s
      } = e,
      c = this.pot,
      l = R(L((t - .25) / .45));
    t > s - .9 && (l *= 1 - z((t - (s - .9)) / .7)), c.root.scale.setScalar(Math.max(.001, l));
    let u = L((t - .7) / (a - .7));
    if (c.root.rotation.z = Math.sin(t * 30) * .03 * u * (t < o ? 1 : .2), c.light.intensity = (.4 + u * .8 + Math.sin(t * 17) * .15) * l, c.glow.material.opacity = (.15 + u * .2) * l, t > .2 && n <= .2 && (i.fx.particles.emit(this.v1.copy(this.potPos).setY(.3), {
      count: 40,
      speed: 2,
      color: pg,
      life: .9,
      size: .5,
      gravity: -1,
      drag: 2.5
    }), i.audio.poof()), l > .5 && t < s - 1 && Math.random() < .35 + u * .6 && (this.v1.set(r.x + (Math.random() - .5) * .25, r.y, r.z + (Math.random() - .5) * .25), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: .6 + u,
      color: Math.random() < .7 ? mg : pg,
      life: .7,
      size: .12 + Math.random() * .12,
      gravity: -1.5,
      drag: 1.5,
      dir: bg,
      spread: .4
    })), t < a && Math.random() < .25) {
      let e = i.caster;
      this.v1.set(e.x + (Math.random() - .5) * 1.2, .05, (Math.random() - .5) * .8), i.fx.particles.emit(this.v1, {
        count: 1,
        speed: .4,
        color: 5906330,
        life: 1.6,
        size: .55,
        gravity: -.6,
        drag: 1.2
      });
    }
    let d = t > .7 && t < a;
    if (this.ladle.visible = d && l > .9, this.ladle.visible) {
      let e = i.casterRig.handWorld(`r`, this.v1),
        n = t * 4 + t * t * .45;
      this.v2.set(r.x + Math.cos(n) * .08, r.y - .05, r.z + Math.sin(n) * .08);
      let a = this.v2.sub(e),
        o = a.length();
      this.ladle.position.copy(e), this.ladle.quaternion.setFromUnitVectors(xg, a.normalize()), this.ladle.scale.set(1, Math.max(.3, o), 1);
    }
  }
  stepChantText(t) {
    let n = this.d,
      {
        CHANT_START: r
      } = e;
    for (; this.nextSyl < this.syllables.length && t >= r + this.syllables[this.nextSyl].t;) {
      let e = this.syllables[this.nextSyl];
      if (this.lastSylAt = r + e.t, e.syl === `HUM`) {
        let t = this.nextSyl / 2 % 2 == 0 ? -1 : 1;
        this.v1.set(this.potPos.x + t * (.5 + e.k * .4), 1.35 + e.k * .4 + Math.random() * .15, .3), n.popup(e.k > .7 ? `HUMBA HUMBA!` : `HUMBA!`, this.v1, t < 0 ? `#c99bff` : `#3dff7a`);
      }
      this.nextSyl++;
    }
  }
  stepTosses(t, n) {
    let r = this.d,
      i = e.TOSS_DUR;
    for (let e of this.tosses) {
      let a = (t - e.at) / i;
      a < 0 || e.landed || (e.obj.visible || (e.obj.visible = !0, r.casterRig.handWorld(`l`, e.from), r.popup(e.name, this.v1.set(this.potPos.x, 1.25, .3), `#ffe14d`), r.audio.whoosh()), a >= 1 ? (e.landed = !0, e.obj.visible = !1, r.audio.plop(), r.fx.particles.emit(n, {
        count: 30,
        speed: 3,
        color: mg,
        life: .6,
        size: .18,
        gravity: 7,
        drag: 1,
        dir: bg,
        spread: .7
      }), r.fx.particles.emit(n, {
        count: 10,
        speed: 1,
        color: pg,
        life: 1,
        size: .4,
        gravity: -1,
        drag: 2
      })) : (e.obj.position.lerpVectors(e.from, n, a), e.obj.position.y += Math.sin(a * Math.PI) * .9, e.obj.rotation.set(a * 9, a * 5, a * 3)));
    }
  }
  stepCircle(t, n) {
    let r = this.d,
      {
        BOIL: i,
        POOF: a,
        UNPOOF: o
      } = e,
      s = r.target;
    this.circlePos.x = s.x;
    let c = R(L((t - .9) / 1.2)),
      l = t < o ? 1 : 1 - L((t - o) / .5),
      u = Math.exp(-(t - this.lastSylAt) * 6),
      d = L((t - .9) / (i - .9));
    this.circle.position.x = this.innerRing.position.x = this.circleLight.position.x = s.x, this.circle.scale.setScalar(Math.max(.001, c * (1 + u * .04))), this.circle.rotation.z += n * (.4 + d * 2.5), this.innerRing.rotation.z -= n * (1 + d * 4), this.innerRing.scale.setScalar(Math.max(.001, c)), this.circle.material.opacity = (.35 + d * .45 + u * .2) * l * c, this.innerRing.material.opacity = (.25 + d * .5) * l * c;
    let f = L((t - 2.6) / 1.6) * +(t < i);
    if (f > 0 && Math.random() < f * .9) {
      let e = Math.random() * Math.PI * 2;
      this.v1.set(s.x + Math.cos(e) * 1.1, .05, Math.sin(e) * .9), r.fx.particles.emit(this.v1, {
        count: 1,
        speed: 1.6 + f,
        color: Math.random() < .6 ? pg : mg,
        life: 1,
        size: .14,
        gravity: -2.5,
        drag: .6,
        dir: bg,
        spread: .1
      });
    }
    let p = +(t < a);
    this.circleLight.intensity = (d * 1.4 + u * .5) * l * c * p;
    for (let e of this.imps) {
      let n = t > 2 + e.phase * .1 && t < a;
      if (e.g.visible = n, !n) continue;
      let i = e.phase + t * (1.2 + d * 3.5);
      e.g.position.set(s.x + Math.cos(i) * e.radius, e.height + Math.sin(t * 5 + e.phase) * .12, Math.sin(i) * e.radius * .8), e.g.rotation.y = -i;
      let o = R(L((t - 2 - e.phase * .1) / .3));
      e.g.scale.setScalar(Math.max(.001, o)), Math.random() < .15 && r.fx.particles.emit(e.g.position, {
        count: 1,
        speed: .2,
        color: 2755141,
        life: .5,
        size: .2,
        drag: 3
      });
    }
  }
  stepHand(t, n) {
    let r = this.d,
      {
        BOIL: i,
        GRAB: a,
        POOF: o
      } = e,
      s = t >= i && t < o + .5;
    this.smokeHand.visible = s;
    for (let e of this.handChain) e.visible = !1;
    if (!s) return;
    let c = r.target,
      l = R(L((t - i) / (a - i - .1))),
      u = L((t - o) / .5);
    this.smokeMat.opacity = .88 * (1 - u);
    let d = this.v1.set(c.x, c.y + 1.15, .05);
    this.curve.v0.copy(n), this.curve.v1.set((n.x + d.x) / 2, 2.6, .4), this.curve.v2.copy(d);
    let f = this.handChain.length;
    for (let e = 0; e < f; e++) {
      let n = e / f * l,
        r = this.handChain[e];
      r.visible = !0, this.curve.getPoint(n, r.position);
      let i = (.16 - e / f * .06) * (1 + Math.sin(t * 12 + e) * .1);
      r.scale.setScalar(i);
    }
    let p = this.curve.getPoint(l, this.v2);
    this.smokeHand.position.copy(p), this.curve.getTangent(Math.max(.01, l), this.tangent), this.smokeHand.lookAt(p.x + this.tangent.x, p.y + this.tangent.y, p.z + this.tangent.z), this.smokeHand.scale.setScalar(1.6);
    let m = t < a - .1 ? .15 : R(L((t - a + .1) / .12)) * 1.6;
    this.fingers.forEach((e, t) => {
      e.rotation.x = t === 4 ? m * .6 : m;
    }), Math.random() < .6 && r.fx.particles.emit(this.curve.getPoint(Math.random() * l, this.v3), {
      count: 1,
      speed: .4,
      color: pg,
      life: .6,
      size: .3,
      gravity: -.5,
      drag: 2
    });
  }
  stepFrog(t, n) {
    let r = this.d,
      {
        POOF: i,
        UNPOOF: a
      } = e;
    if (!this.frog.root.visible) return;
    let o = t - i,
      s = o < .25 ? R(o / .25) * 1.15 : 1.15 - .15 * L((o - .25) / .15);
    this.frog.root.scale.setScalar(Math.max(.001, s * 1.3));
    let c = [.35, .85];
    for (let e = 0; e < c.length; e++) this.croaks === e && o >= c[e] && (this.croaks++, r.audio.frogCroak(), r.popup(`RIBBIT!`, this.v1.set(this.frog.root.position.x, 1, .3), `#7dff6a`), r.arena.cheer(.6));
    let l = 1;
    for (let e of c) {
      let t = (o - e) / .4;
      t > 0 && t < 1 && (l = 1 + Math.sin(t * Math.PI) * 1.2);
    }
    this.frog.sac.scale.set(.1 * l, .07 * l, .08 * l);
    let u = 0;
    for (let e of [.6, 1.05]) {
      let t = (o - e) / .22;
      t > 0 && t < 1 && (u = Math.sin(t * Math.PI) * .22);
    }
    this.frog.body.position.y = u, this.frog.body.scale.set(1, 1 + u * .6, 1), u > .2 && Math.random() < .5 && r.fx.dust(this.v1.set(this.frog.root.position.x, .05, .1), .3), t > a - .05 && (this.frog.root.visible = !1);
  }
  strikeBolt() {
    let e = this.d.target,
      t = [],
      n = e.x + (Math.random() - .5) * .8;
    for (let e = 0; e <= 9; e++) {
      let r = 7 - e / 9 * 6;
      t.push(new O(n, r, -.3 + (Math.random() - .5) * .3)), n += (Math.random() - .5) * .6;
    }
    t[t.length - 1].set(e.x, 1, 0);
    let r = new Ye(new Ze(t, !1, `catmullrom`, .1), 40, .04, 6, !1);
    this.bolt = new C(r, Tg(15257855, 1)), this.root.add(this.bolt), this.boltLife = .35;
  }
  stepBolt(e) {
    if (!this.bolt) return;
    this.boltLife -= e;
    let t = this.bolt.material;
    t.opacity = this.boltLife > 0 ? (Math.random() < .7 ? 1 : .2) * Math.min(1, this.boltLife / .15) : 0, this.boltLife <= 0 && (this.root.remove(this.bolt), this.bolt.geometry.dispose(), this.bolt = null);
  }
  stepCamera(t) {
    let n = this.d,
      {
        BOIL: r,
        POOF: i,
        UNPOOF: a
      } = e,
      o = n.caster,
      s = n.target,
      c = o.facing,
      l = this.v1,
      u = this.v2,
      d = (o.x + s.x) / 2;
    if (t < .7) l.set(o.x, 1.25, 0), u.set(o.x + c * 1.1, 1.35, 2.5), n.cam.set(u, l, t < .15 ? 10 : 4, 38);else if (t < 2.4) {
      let e = (t - .7) / 1.7;
      l.set(o.x + c * .35, .95, 0), u.set(o.x + c * (.9 + e * .3), 1.45 - e * .15, 3.5 - e * .3), n.cam.set(u, l, 2.5, 40);
    } else t < 3.9 ? (l.set(d, .9, 0), u.set(d - c * .4, 2.6, 6.3), n.cam.set(u, l, 2.2, 42)) : t < r ? (l.set(o.x + c * .2, 1.1, 0), u.set(this.potPos.x - c * .15, .4, 2.3), n.cam.set(u, l, 3, 46)) : t < i + .1 ? (l.set(d, 1.2, 0), u.set(d, 2.1, 6.6), n.cam.set(u, l, 4, 44)) : t < a ? (l.set(s.x, .4, 0), u.set(s.x + c * .25, .85, 2.7), n.cam.set(u, l, 4, 36)) : (l.set((d + s.x) / 2, .9, 0), u.set(d, 1.9, 6.6), n.cam.set(u, l, 2.5, 42));
  }
  dispose() {
    let e = this.d;
    e.audio.stopSuperBed(.3), e.targetRig.root.visible = !0, e.scene.remove(this.root), this.root.traverse(e => {
      let t = e;
      t.geometry && t.geometry.dispose();
    });
  }
};
fg = Og, k(Og, `CHANT_START`, .7), k(Og, `BOIL`, 6.45), k(Og, `GRAB`, fg.BOIL + .55), k(Og, `POOF`, fg.BOIL + .6), k(Og, `UNPOOF`, fg.BOIL + 1.9), k(Og, `END`, fg.BOIL + 3), k(Og, `TOSS_AT`, [1.9, 3.2, 4.5]), k(Og, `TOSS_DUR`, .55);
var kg = (e, t, n) => e + (t - e) * n,
  Ag = new O(),
  jg = new O(0, 1, 0),
  Mg = e => e > 0 ? Math.PI / 2 : -Math.PI / 2;
function Ng(e, t, n) {
  return [e * Math.cos(n) + t * Math.sin(n), -e * Math.sin(n) + t * Math.cos(n)];
}
var Pg = class {
    constructor(e) {
      k(this, `d`, void 0), k(this, `t`, 0), k(this, `done`, !1), k(this, `attPose`, null), k(this, `defPose`, null), k(this, `attClip`, null), k(this, `poseRate`, 18), k(this, `attTf`, null), k(this, `defTf`, null), k(this, `dir`, void 0), k(this, `ax`, void 0), k(this, `bx0`, void 0), k(this, `released`, !1), k(this, `v`, new O()), this.d = e, this.dir = e.attacker.facing, this.ax = e.attacker.x, this.bx0 = e.defender.x, e.attacker.attack = null, e.attacker.vx = 0, e.attacker.forceState(`super`), e.defender.attack = null, e.defender.vx = 0, e.defender.vy = 0, e.defender.forceState(`frozen`);
    }
    afterVisuals() {}
    dispose() {
      this.d.attRig.wink(0);
    }
    damage(e) {
      let t = this.d.attacker,
        n = Math.round(e * t.damageMul),
        r = this.d.defender;
      return r.hp = Math.max(0, r.hp - n), t.addMeter(Math.min(100, n * .9 + 2)), r.addMeter(n * .6), this.d.onImpact(n, !0), n;
    }
    stepDefenderPhysics() {
      this.released && this.d.defender.update(et(), this.d.attacker.x);
    }
  },
  Fg = class extends Pg {
    constructor(...e) {
      super(...e), k(this, `REACH`, .35), k(this, `SQUEEZE`, .75), k(this, `SPIN_END`, 2.15), k(this, `END`, 2.75), k(this, `SEP`, .5), k(this, `TURNS`, 2), k(this, `lastHalfTurn`, 0), k(this, `bubbled`, !1);
    }
    openArms(e) {
      return F(V(e, this.d.attacker.char.id), {
        rootY: -.04,
        ...B(-.04, .22, -.26),
        hipsT: 0,
        spineT: 0,
        spineF: -.05,
        headT: .35,
        headF: -.1,
        lShF: 1.1,
        lShO: 1,
        lShT: .5,
        lEl: .3,
        lHand: 1,
        rShF: 1.1,
        rShO: 1,
        rShT: .5,
        rEl: .3,
        rHand: 1
      });
    }
    hug(e, t) {
      return F(V(e, this.d.attacker.char.id), {
        rootY: -.12,
        ...B(-.12, .3, -.32),
        hipsT: 0,
        spineT: 0,
        spineF: .1 - t * .35,
        chestF: -.05,
        headT: .25,
        headF: -.1 - t * .2,
        lShF: 1.35,
        lShO: -.2,
        lShT: 0,
        lEl: 1.75,
        lHand: 1,
        rShF: 1.35,
        rShO: -.2,
        rShT: 0,
        rEl: 1.75,
        rHand: 1
      });
    }
    squeezed(e, t) {
      let n = Math.sin(e * 22);
      return F(Kl(e, this.d.defender.char.id), {
        rootY: 0,
        hipsT: 0,
        spineT: 0,
        spineF: -.15 - t * .15,
        headF: -.45,
        headT: .3,
        lShF: .3,
        lShO: .12,
        lEl: .8 + n * .5,
        lHand: 1,
        rShF: .3,
        rShO: .12,
        rEl: .8 - n * .5,
        rHand: 1,
        lThF: .15 - t * .7 + n * .25,
        lThO: .15 + t * .25,
        lKn: .5 + t * .4,
        lAnk: .5,
        rThF: .15 - t * .7 - n * .25,
        rThO: .15 + t * .25,
        rKn: .5 + t * .4,
        rAnk: .5
      });
    }
    dizzy(e) {
      let t = Math.sin(e * 9);
      return F(V(e, this.d.attacker.char.id), {
        rootY: -.06,
        spineS: t * .18,
        spineF: .1,
        headS: -t * .3,
        headF: .15,
        headT: .4,
        lShF: .4,
        lShO: .7 + t * .3,
        lEl: .4,
        lHand: 1,
        rShF: .4,
        rShO: .7 - t * .3,
        rEl: .4,
        rHand: 1
      });
    }
    step(e) {
      let t = this.d;
      this.t += e;
      let n = this.t,
        r = t.attacker,
        i = t.defender,
        a = this.dir,
        o = this.ax + a * this.SEP / 2;
      if (n < this.SPIN_END) {
        let s = 0,
          c = 0,
          l = 0,
          u;
        if (n < this.REACH) {
          let e = R(n / this.REACH);
          u = this.bx0 + (this.ax + a * this.SEP - this.bx0) * e, this.attPose = this.openArms(n), this.defPose = F(Kl(n, i.char.id), {
            headF: -.3
          }), !this.bubbled && n > .05 && (this.bubbled = !0, t.speech(`attacker`, `Gale milo, mitron!`));
        } else {
          u = this.ax + a * this.SEP;
          let r = L((n - this.REACH) / (this.SQUEEZE - this.REACH));
          c = z(L((n - this.REACH - .15) / .45));
          let i = L((n - this.SQUEEZE) / (this.SPIN_END - this.SQUEEZE));
          if (s = this.TURNS * Math.PI * 2 * z(i) * a, l = Math.sin(i * Math.PI), this.attPose = I(this.openArms(n), this.hug(n, c), R(r * 2)), this.defPose = this.squeezed(n, l), r > 0 && r < 1 && Math.random() < .5 && (this.v.set(o, 1.6 + Math.random() * .3, .2), t.fx.particles.emit(this.v, {
            count: 2,
            speed: 1.6,
            color: 16732067,
            life: .9,
            size: .35,
            gravity: -1.5,
            drag: 1.2
          })), n - e < this.REACH + .05 && n >= this.REACH + .05) {
            for (let e = 0; e < 3; e++) this.v.set(o + (e - 1) * .3, 2 + e * .1, .3), t.popup(`❤`, this.v, `#ff4fa3`);
            t.audio.block(), t.arena.cheer(.6);
          }
          let d = Math.floor(Math.abs(s) / Math.PI);
          d > this.lastHalfTurn && (this.lastHalfTurn = d, t.audio.whoosh()), l > .3 && Math.random() < .4 && t.fx.dust(this.v.set(o, .05, 0), .25);
        }
        let [d, f] = Ng(this.ax - o, 0, s),
          [p, m] = Ng(u - o, 0, s);
        this.attTf = {
          x: o + d,
          y: 0,
          z: f,
          yaw: Mg(a) + s,
          roll: 0
        }, this.defTf = {
          x: o + p,
          y: c * .38,
          z: m,
          yaw: Mg(-a) + s,
          roll: 0
        }, r.x = this.attTf.x, i.x = this.defTf.x, i.y = 0, this.v.set(o, 1.35, 0);
        let h = Math.sin(n * 1.4) * .6;
        t.cam.set(Ag.set(o + Math.sin(h) * 3.8, 1.75, Math.cos(h) * 3.8), this.v, 3.5, 40);
        return;
      }
      this.released || (this.released = !0, r.x = this.ax, i.x = this.ax + a * this.SEP, i.y = .38, this.damage(14), i.hp <= 0 ? i.knockOut(a, 6.5, 6) : (i.forceState(`knockdown`), i.vx = a * 6.2, i.vy = 5.5, i.grounded = !1, i.downFrames = 0), this.defTf = null, this.defPose = null, t.audio.hit(1.2), t.cam.shake(.25, .4), t.arena.cheer(1.2), this.v.set(i.x, 1.4, .3), t.fx.hitSpark(this.v, 1.3, !1, a), t.popup(r.char.moveNames.grab ?? `GRAB!`, this.v.set(o, 2.2, .3), r.char.accent)), this.stepDefenderPhysics();
      let s = Math.sin(n * 7) * .5 * (1 - L((n - this.SPIN_END) / (this.END - this.SPIN_END)));
      if (this.attPose = I(this.dizzy(n), V(n, r.char.id), z((n - this.SPIN_END - .35) / .25)), this.attTf = {
        x: this.ax,
        y: 0,
        z: 0,
        yaw: Mg(a) + s,
        roll: 0
      }, Math.random() < .25) {
        let e = n * 8;
        this.v.set(this.ax + Math.cos(e) * .25, 2.25, Math.sin(e) * .25), t.fx.particles.emit(this.v, {
          count: 1,
          speed: .1,
          color: 16769357,
          life: .4,
          size: .18,
          drag: 4
        });
      }
      let c = (r.x + i.x) / 2;
      t.cam.set(Ag.set(c, 1.8, 6.2), this.v.set(c, 1, 0), 3, 42), n >= this.END && (this.attTf = null, this.done = !0);
    }
  },
  Ig = class extends Pg {
    constructor(...e) {
      super(...e), k(this, `GRAB`, .3), k(this, `PIVOT`, .72), k(this, `THROW`, 1.3), k(this, `END`, 1.75), k(this, `clicked`, !1);
    }
    reach(e) {
      return F(V(e, this.d.attacker.char.id), {
        rootY: -.1,
        ...B(-.1, .36, -.3),
        hipsT: -.2,
        spineF: .15,
        lShF: 1.45,
        lShO: -.05,
        lEl: .25,
        lHand: 1,
        rShF: 1.2,
        rShO: .1,
        rEl: .9,
        rHand: 1
      });
    }
    pivot(e) {
      return F(V(e, this.d.attacker.char.id), {
        rootY: -.32,
        ...B(-.32, .3, -.34),
        hipsT: 0,
        spineT: 0,
        spineF: .25,
        headT: .6,
        headF: -.1,
        lShF: 2.5,
        lShO: -.1,
        lEl: 1.3,
        lHand: 0,
        rShF: 2.3,
        rShO: -.1,
        rEl: 1.5,
        rHand: 0
      });
    }
    heave(e) {
      return F(V(e, this.d.attacker.char.id), {
        rootY: -.38,
        ...B(-.38, .34, -.4),
        hipsT: 0,
        spineT: 0,
        spineF: .95,
        headT: .3,
        headF: .2,
        lShF: .7,
        lShO: -.1,
        lEl: .5,
        lHand: 0,
        rShF: .6,
        rShO: -.1,
        rEl: .6,
        rHand: 0
      });
    }
    pulled(e, t) {
      return F(Kl(e, this.d.defender.char.id), {
        rootY: -.02,
        hipsT: 0,
        spineT: 0,
        spineF: .2 + t * .7,
        headF: .3 * t,
        headT: .2,
        lShF: 1.5,
        lShO: -.1,
        lEl: .1,
        lHand: 1,
        rShF: .9 + Math.sin(e * 20) * .3,
        rShO: .6,
        rEl: .8,
        rHand: 1,
        ...B(-.02, .25 + t * .15, -.2, 0, t * .1)
      });
    }
    airborne(e) {
      let t = Math.sin(e * 24);
      return F(Kl(e, this.d.defender.char.id), {
        rootY: 0,
        hipsT: 0,
        spineT: 0,
        spineF: .25,
        headF: -.3,
        lShF: 2.4 + t * .4,
        lShO: .6,
        lEl: .4,
        lHand: 1,
        rShF: 2.2 - t * .4,
        rShO: .7,
        rEl: .5,
        rHand: 1,
        lThF: .6 + t * .3,
        lKn: .9,
        rThF: .3 - t * .3,
        rKn: .7,
        lAnk: .3,
        rAnk: .3
      });
    }
    step(e) {
      let t = this.d;
      this.t += e;
      let n = this.t,
        r = t.attacker,
        i = t.defender,
        a = this.dir,
        o = this.ax,
        s = o;
      if (n < this.GRAB) {
        let e = R(n / this.GRAB);
        this.attPose = this.reach(n), this.defPose = this.pulled(n, e * .3), this.attTf = {
          x: o,
          y: 0,
          z: 0,
          yaw: Mg(a),
          roll: 0
        };
        let r = this.bx0 + (o + a * .72 - this.bx0) * e;
        this.defTf = {
          x: r,
          y: 0,
          z: 0,
          yaw: Mg(-a),
          roll: 0
        }, !this.clicked && n > .18 && (this.clicked = !0, t.audio.block(), t.speech(`attacker`, `Wrist lock!`));
      } else if (n < this.PIVOT) {
        let e = z((n - this.GRAB) / (this.PIVOT - this.GRAB));
        this.attPose = I(this.reach(n), this.pivot(n), e), this.defPose = this.pulled(n, .3 + e * .7), this.attTf = {
          x: o,
          y: 0,
          z: 0,
          yaw: Mg(a) + Math.PI * e,
          roll: 0
        }, this.defTf = {
          x: o + a * (.72 - .3 * e),
          y: 0,
          z: 0,
          yaw: Mg(-a),
          roll: 0
        };
      } else if (n < this.THROW) {
        let r = z((n - this.PIVOT) / (this.THROW - this.PIVOT));
        this.attPose = I(this.pivot(n), this.heave(n), R(r * 1.5)), this.attTf = {
          x: o,
          y: 0,
          z: 0,
          yaw: Mg(a) + Math.PI,
          roll: 0
        }, this.defPose = this.airborne(n);
        let s = o + a * .42,
          c = o + a * .05,
          l = o - a * .95,
          u = 1 - r,
          d = u * u * s + 2 * u * r * c + r * r * l,
          f = u * u * .95 + 2 * u * r * 2.75 + r * r * .16,
          p = a * 1.5 * Math.PI * r,
          m = yt * (i.char.modelHeight ?? 1);
        this.defTf = {
          x: d + m * Math.sin(p),
          y: f - m * Math.cos(p),
          z: 0,
          yaw: Mg(-a),
          roll: p
        }, Math.random() < .6 && t.fx.particles.emit(this.v.set(d, f, .1), {
          count: 1,
          speed: .5,
          color: 10477823,
          life: .35,
          size: .25,
          drag: 3
        }), n - e < this.PIVOT + .05 && n >= this.PIVOT + .05 && t.audio.whoosh();
      } else {
        this.released || (this.released = !0, i.x = o - a * .95, i.y = 0, this.damage(14), i.vx = 0, i.vy = 0, i.grounded = !0, i.downFrames = 0, i.hp <= 0 ? (i.hp = 0, i.forceState(`ko`)) : i.forceState(`knockdown`), this.defTf = null, this.defPose = Ul(n), r.facing = a * -1, t.fx.dust(this.v.set(i.x, .05, 0), 2.2), t.fx.shockwave(this.v.set(i.x, .04, 0), 16769184, .5, 1.4), t.fx.hitSpark(this.v.set(i.x, .3, .3), 1.4, !1, -a), t.cam.shake(.35, .45), t.audio.thud(), t.audio.hit(1.3), t.arena.cheer(1.3), t.arena.paparazzi(8), t.popup(r.char.moveNames.grab ?? `GRAB!`, this.v.set(i.x, 1.4, .3), r.char.accent)), n > this.THROW + .05 && (this.defPose = null), this.stepDefenderPhysics();
        let e = z((n - this.THROW) / .45);
        this.attPose = I(this.heave(n), V(n, r.char.id), e), this.attTf = null;
      }
      this.v.set(s - a * .2, 1.3, 0), t.cam.set(Ag.set(s - a * .3, 1.9, 5), this.v, 3.5, 44), n >= this.END && (this.done = !0);
    }
  },
  Lg = class e extends Pg {
    constructor(e) {
      super(e), k(this, `chappal`, this.prop()), k(this, `lines`, {
        start: `Ei! Shono!`,
        slaps: [`THAPPAD!`, `CHATAAK!`, `THAPPAD!`]
      }), k(this, `slapIdx`, 0), k(this, `spoke`, !1), k(this, `SEP`, .62), k(this, `tmpQ`, new Ve()), this.chappal.visible = !1, e.scene.add(this.chappal);
    }
    prop() {
      return _g(1.5);
    }
    hold(e) {
      return F(V(e, this.d.attacker.char.id), {
        rootY: -.06,
        ...B(-.06, .3, -.26),
        hipsT: 0,
        spineT: .1,
        spineF: .12,
        headF: -.05,
        headT: .3,
        lShF: 1.45,
        lShO: -.05,
        lShT: 0,
        lEl: .55,
        lHand: 0
      });
    }
    slapArm(e, t) {
      return F(e, {
        rShF: 1.35 + Math.abs(t) * .15,
        rShO: .9 * -t + .1,
        rShT: .5 * -t,
        rEl: .5 + (1 - Math.abs(t)) * .3,
        rHand: 0,
        spineT: .1 + t * .25
      });
    }
    overhead(e, t) {
      return F(this.hold(e), {
        rShF: 2.9 - t * 1.7,
        rShO: .15,
        rEl: .9 - t * .8,
        rHand: 0,
        spineF: .12 + t * .3,
        rootY: -.06 - t * .08
      });
    }
    slapped(e, t, n) {
      return F(Kl(e, this.d.defender.char.id), {
        rootY: -.04,
        hipsT: 0,
        spineT: 0,
        spineF: .05,
        headT: t * .75 * n,
        headS: t * .3 * n,
        headF: -.1,
        lShF: .5,
        lShO: .6,
        lEl: 1.2,
        lHand: 1,
        rShF: .5,
        rShO: .6,
        rEl: 1.2,
        rHand: 1
      });
    }
    step(t) {
      let n = this.d;
      this.t += t;
      let r = this.t,
        i = n.attacker,
        a = n.defender,
        o = this.dir,
        {
          GRAB: s,
          SLAPS: c,
          WHACK: l,
          END: u
        } = e;
      if (r < l) {
        let e = R(L(r / s)),
          t = this.bx0 + (this.ax + o * this.SEP - this.bx0) * e;
        this.attTf = {
          x: this.ax,
          y: 0,
          z: 0,
          yaw: Mg(o),
          roll: 0
        }, this.defTf = {
          x: t,
          y: 0,
          z: 0,
          yaw: Mg(-o),
          roll: 0
        }, a.x = t, !this.spoke && r > .08 && (this.spoke = !0, n.speech(`attacker`, this.lines.start), n.audio.block());
        let i = this.hold(r),
          u = -1,
          d = 0,
          f = 0;
        for (let e = 0; e < c.length; e++) {
          let t = c[e],
            n = e % 2 == 0 ? -1 : 1,
            i = (r - (t - .12)) / .16;
          i >= 0 && (u = i < 1 ? n + -2 * n * z(i) : -n), r >= t && (d = -n * o, f = Math.exp(-(r - t) * 5));
        }
        let p = this.slapArm(i, u);
        for (r > l - .3 && (p = I(p, this.overhead(r, 0), R((r - l + .3) / .18))), this.attPose = p, this.defPose = this.slapped(r, d, f), r > s && !this.chappal.visible && (this.chappal.visible = !0, n.fx.particles.emit(n.attRig.handWorld(`r`, this.v), {
          count: 14,
          speed: 1.2,
          color: 16777215,
          life: .4,
          size: .2,
          drag: 3
        }), n.audio.whoosh()); this.slapIdx < c.length && r >= c[this.slapIdx];) this.slapIdx++, n.audio.slap(.8 + this.slapIdx * .1), n.cam.shake(.08, .15), a.hp = Math.max(1, a.hp - 1), n.defRig.headWorld(this.v), n.fx.hitSpark(this.v, .6, !1, o), n.popup(this.lines.slaps[this.slapIdx - 1], this.v.setY(this.v.y + .4), `#ffe14d`), n.arena.cheer(.4);
      } else {
        this.released || (this.released = !0, this.attTf = null, this.defTf = null, this.defPose = null, a.x = this.ax + o * this.SEP, a.y = 0, this.damage(14), a.hp <= 0 ? a.knockOut(o, 4.5, 4) : (a.forceState(`knockdown`), a.vx = o * 4.2, a.vy = 4.2, a.grounded = !1, a.downFrames = 0), n.audio.slap(1.4), n.audio.hit(1.1), n.cam.shake(.3, .4), n.arena.cheer(1.2), n.arena.paparazzi(6), this.v.set(a.x, 1.5, .3), n.fx.hitSpark(this.v, 1.3, !1, o), n.popup(i.char.moveNames.grab ?? `GRAB!`, this.v.set(this.ax + o * .3, 2, .3), i.char.accent)), this.stepDefenderPhysics();
        let e = R(L((r - l) / .15));
        this.attPose = I(this.overhead(r, e), V(r, i.char.id), z((r - l - .25) / .3));
      }
      this.chappal.visible && (n.attRig.handWorld(`r`, this.v), this.chappal.position.copy(this.v), this.tmpQ.setFromAxisAngle(jg, Mg(o)), this.chappal.quaternion.copy(this.tmpQ), this.chappal.rotateX(-Math.PI / 2), this.chappal.rotateZ(Math.sin(r * 20) * .2), r > l + .35 && (this.chappal.visible = !1));
      let d = this.ax + o * .3;
      this.v.set(d, 1.2, 0), n.cam.set(Ag.set(d - o * .2, 1.6, 4), this.v, 3.5, 40), r >= u && (this.attTf = null, this.done = !0);
    }
    dispose() {
      super.dispose(), this.d.scene.remove(this.chappal);
    }
  };
k(Lg, `GRAB`, .3), k(Lg, `SLAPS`, [.62, .9, 1.18]), k(Lg, `WHACK`, 1.62), k(Lg, `END`, 2.2);
var Rg = class e extends Pg {
  constructor(...e) {
    super(...e), k(this, `words`, {
      start: `Great to see you!`,
      grip: `DEAL!`,
      yank: `YANK!`,
      pat: `PAT!`,
      shove: `DEAL OFF!`
    }), k(this, `SEP`, .72), k(this, `YANK_SEP`, .5), k(this, `patIdx`, 0), k(this, `yanked`, !1), k(this, `spoke`, !1);
  }
  offer(e, t) {
    return F(V(e, this.d.attacker.char.id), {
      rootY: -.03,
      ...B(-.03, .26, -.24),
      hipsT: 0,
      spineT: .05,
      spineF: .05,
      chestF: -.04,
      headF: -.12,
      headT: .3,
      rShF: 1.15 + t * .18,
      rShO: -.05,
      rShT: .1,
      rEl: .45 + t * .1,
      rHand: .35,
      lShF: .3,
      lShO: .25,
      lEl: .6,
      lHand: 1
    });
  }
  pat(e, t) {
    return F(e, {
      lShF: 1.05 + (1 - t) * .35,
      lShO: -.15,
      lShT: .2,
      lEl: .75 + (1 - t) * .4,
      lHand: 1
    });
  }
  yank(e, t) {
    return F(this.offer(e, 0), {
      rShF: 1.15 - t * .55,
      rEl: .45 + t * .9,
      spineF: .05 - t * .12,
      spineT: .05 - t * .25,
      rootY: -.06
    });
  }
  shove(e, t) {
    return F(V(e, this.d.attacker.char.id), {
      rootY: -.1,
      ...B(-.1, .42, -.34),
      hipsT: .15,
      spineT: -.1,
      spineF: .25 * t,
      headF: -.05,
      headT: .2,
      lShF: 1.4 * t + .3,
      lShO: -.05,
      lEl: 1.4 - t * 1.25,
      lHand: 1,
      rShF: 1.4 * t + .3,
      rShO: -.05,
      rEl: 1.4 - t * 1.25,
      rHand: 1
    });
  }
  shaken(e, t, n) {
    return F(Kl(e, this.d.defender.char.id), {
      rootY: -.04 - n * .08,
      ...B(-.04 - n * .08, .22, -.2),
      hipsT: 0,
      spineT: 0,
      spineF: .05 + n * .35,
      headF: .1 + n * .25,
      headT: .2,
      rShF: 1.1 + t * .18 + n * .2,
      rShO: -.05,
      rEl: .4,
      rHand: .35,
      lShF: .3 + n * .5,
      lShO: .45,
      lEl: .9,
      lHand: 1
    });
  }
  step(t) {
    let n = this.d;
    this.t += t;
    let r = this.t,
      i = n.attacker,
      a = n.defender,
      o = this.dir,
      {
        GRIP: s,
        YANK: c,
        PATS: l,
        SHOVE: u,
        END: d
      } = e;
    if (r < u) {
      let e = R(L(r / s)),
        i = R(L((r - c) / .14)),
        d = this.SEP + (this.YANK_SEP - this.SEP) * i,
        f = this.bx0 + (this.ax + o * d - this.bx0) * e;
      this.attTf = {
        x: this.ax,
        y: 0,
        z: 0,
        yaw: Mg(o),
        roll: 0
      }, this.defTf = {
        x: f,
        y: 0,
        z: 0,
        yaw: Mg(-o),
        roll: 0
      }, a.x = f, !this.spoke && r > .08 && (this.spoke = !0, n.speech(`attacker`, this.words.start));
      let p = r > s ? Math.sin((r - s) * 26) * (r > c ? 1 : .6) : 0,
        m = r < c ? this.offer(r, p) : this.yank(r, i * (1 - L((r - c - .2) / .2)));
      r > c + .1 && (m = F(m, {
        rShF: m.rShF + p * .15
      }));
      for (let e of l) {
        let t = (r - (e - .09)) / .18;
        t > 0 && t < 1 && (m = this.pat(m, Math.sin(t * Math.PI)));
      }
      for (r > u - .25 && (m = I(m, this.shove(r, 0), R((r - u + .25) / .2))), this.attPose = m, this.defPose = this.shaken(r, r > s ? p : 0, i * (1 - L((r - c - .35) / .3)) + (r > l[0] ? .25 : 0)), r >= s && r - t < s && (n.audio.block(), n.popup(this.words.grip, n.attRig.handWorld(`r`, this.v).setY(this.v.y + .35), `#ffd23f`)), !this.yanked && r >= c && (this.yanked = !0, n.audio.whoosh(), n.audio.slap(.6), n.cam.shake(.1, .2), n.popup(this.words.yank, this.v.set((this.ax + a.x) / 2, 1.9, .3), `#ff4040`), n.speech(`defender`, {
        modi: `Arre, haath chhodo!`,
        rahul: `Bhai, haath toh chhodo!`,
        didi: `Ei! Haath chharo!`,
        trump: `Hey! My hand!`,
        mbapu: `Chhodiye, beta!`,
        yogi: `Haath chhodiye, shrimaan!`,
        nitin: `Arre bhau, haath sodo!`,
        ravi: `Arre bhaiya, haath chhodo na!`,
        lalu: `Arre bhai, haath chhodo, gaadi chhoot jaayegi!`,
        amit: `Haath chhodo, warna chaal badal dunga!`,
        akhilesh: `Haath chhodo, handle pakadna hai!`,
        vijay: `Haath chhodo nanba, shot baaki hai!`,
        amitabh: `Haath chhodiye, yeh hot seat hai!`,
        samay: `Haath chhodo, touch-move rule hai!`,
        dhruv: `Haath chhodo! Yeh fact-check mein aayega!`
      }[a.char.id] ?? `Arre, haath chhodo!`)); this.patIdx < l.length && r >= l[this.patIdx];) this.patIdx++, n.audio.slap(.45), a.hp = Math.max(1, a.hp - 1), n.popup(this.words.pat, n.attRig.handWorld(`l`, this.v).setY(this.v.y + .3), `#ffffff`);
    } else {
      this.released || (this.released = !0, this.attTf = null, this.defTf = null, this.defPose = null, a.x = this.ax + o * this.YANK_SEP, a.y = 0, this.damage(14), a.hp <= 0 ? a.knockOut(o, 5, 4) : (a.forceState(`knockdown`), a.vx = o * 5, a.vy = 3.8, a.grounded = !1, a.downFrames = 0), n.audio.hit(1.1), n.cam.shake(.25, .35), n.arena.cheer(1.1), n.arena.paparazzi(6), this.v.set(this.ax + o * .6, 1.4, .3), n.fx.hitSpark(this.v, 1.2, !1, o), n.popup(this.words.shove, this.v.set(this.ax + o * .4, 2.1, .3), i.char.accent)), this.stepDefenderPhysics();
      let e = R(L((r - u) / .12));
      this.attPose = I(this.shove(r, e), V(r, i.char.id), z((r - u - .3) / .3));
    }
    let f = this.ax + o * .35;
    this.v.set(f, 1.25, 0), n.cam.set(Ag.set(f - o * .15, 1.55, 3.6), this.v, 3.5, 40), r >= d && (this.attTf = null, this.done = !0);
  }
};
k(Rg, `GRIP`, .3), k(Rg, `YANK`, .62), k(Rg, `PATS`, [.85, 1.05]), k(Rg, `SHOVE`, 1.5), k(Rg, `END`, 2.15);
var zg = class e extends Pg {
  constructor(e) {
    super(e), k(this, `SEP`, .72), k(this, `Z`, .42), k(this, `arm`, void 0), k(this, `neck`, void 0), k(this, `lastHalf`, 0), k(this, `slammed1`, !1), k(this, `spoke`, !1), this.arm = this.dir > 0 ? `r` : `l`, this.neck = 1.47 * (e.defender.char.modelHeight ?? 1);
  }
  gripPose(e, t, n, r) {
    let i = -.04 - n * .3,
      a = F(V(e, `yogi`), {
        rootY: i,
        ...B(i, .24 + n * .08, -.3),
        hipsT: 0,
        spineT: 0,
        spineF: r,
        headT: .2,
        headF: -.1 + r * .4
      }),
      o = {
        ShF: .25,
        ShO: .5,
        ShT: -.3,
        El: 1.7,
        Hand: 0
      },
      s = {
        ShF: t,
        ShO: .12,
        ShT: 0,
        El: .12,
        Hand: 0
      },
      [c, l] = this.arm === `r` ? [`r`, `l`] : [`l`, `r`];
    for (let [e, t] of [[c, s], [l, o]]) a[`${e}ShF`] = t.ShF, a[`${e}ShO`] = t.ShO, a[`${e}ShT`] = t.ShT, a[`${e}El`] = t.El, a[`${e}Hand`] = t.Hand;
    return a;
  }
  namaste(e, t) {
    return F(V(e, `yogi`), {
      rootY: -.02,
      ...B(-.02, .1, -.1),
      hipsT: 0,
      spineT: 0,
      spineF: .04 + t * .25,
      headT: .4,
      headF: t * .3,
      ...$l
    });
  }
  flail(e, t) {
    let n = Math.sin(e * 26);
    return F(Kl(e, this.d.defender.char.id), {
      rootY: 0,
      hipsT: 0,
      spineT: 0,
      spineF: .05,
      headF: -.2,
      lShF: 2.6 + n * .4 * t,
      lShO: .5,
      lEl: .3,
      lHand: 1,
      rShF: 2.4 - n * .4 * t,
      rShO: .6,
      rEl: .4,
      rHand: 1,
      lThF: .15 + n * .35 * t,
      lKn: .25,
      rThF: .1 - n * .35 * t,
      rKn: .3,
      lAnk: .2,
      rAnk: .2
    });
  }
  hang(e, t, n, r = this.Z) {
    return {
      x: e + this.neck * Math.sin(n),
      y: t - this.neck * Math.cos(n),
      z: r,
      yaw: Mg(-this.dir),
      roll: n
    };
  }
  aim(e, t) {
    let n = this.ax + this.dir * .05;
    return Math.PI - Math.atan2((e - n) * this.dir, t - 1.48);
  }
  slamFx(e, t) {
    let n = this.d;
    n.fx.dust(this.v.set(e, .05, this.Z * .5), t ? 2.6 : 1.6), n.fx.shockwave(this.v.set(e, .04, this.Z * .5), 16756832, .5, t ? 1.8 : 1.2), t && n.fx.shockwave(this.v.set(e, .04, this.Z * .5), 16777215, .35, 1.1), n.fx.hitSpark(this.v.set(e, .3, this.Z), t ? 1.4 : 1, !1, this.dir), n.cam.shake(t ? .4 : .25, t ? .45 : .3), n.audio.thud(), n.audio.hit(t ? 1.3 : .9), t && n.audio.boom(), n.arena.cheer(t ? 1.3 : .7);
  }
  step(t) {
    let n = this.d;
    this.t += t;
    let r = this.t,
      i = n.attacker,
      a = n.defender,
      o = this.dir,
      s = this.ax,
      {
        GRAB: c,
        LIFT: l,
        SPIN: u,
        SLAM1: d,
        HAUL: f,
        SLAM2: p,
        END: m
      } = e,
      h = {
        x: s + o * .55,
        y: 2
      },
      g = {
        x: s + o * .12,
        y: 2.3
      },
      _ = {
        x: s - o * .5,
        y: .2
      },
      v = {
        x: s + o * .55,
        y: .2
      },
      y = (e, t, n) => ({
        x: e.x + (t.x - e.x) * n,
        y: e.y + (t.y - e.y) * n
      });
    if (this.attTf = {
      x: s,
      y: 0,
      z: 0,
      yaw: Mg(o),
      roll: 0
    }, r < c) {
      let e = R(r / c),
        i = this.bx0 + (s + o * this.SEP - this.bx0) * e;
      this.defTf = {
        x: i,
        y: 0,
        z: 0,
        yaw: Mg(-o),
        roll: 0
      }, a.x = i, this.attPose = this.gripPose(r, .6 + e * .8, .1, .12), this.defPose = F(Kl(r, a.char.id), {
        headF: -.3,
        spineF: -.1
      }), !this.spoke && r > .08 && (this.spoke = !0, n.speech(`attacker`, `Dhobi pachhad!`)), r + t >= c && r < c && n.audio.block();
    } else if (r < l) {
      let e = z((r - c) / (l - c)),
        t = y({
          x: s + o * this.SEP,
          y: this.neck
        }, h, e),
        n = Math.sin(r * 9) * .12 * e;
      this.defTf = this.hang(t.x, t.y, n * o, this.Z * e), this.attPose = this.gripPose(r, this.aim(t.x, t.y), .1 - e * .1, .12 - e * .2), this.defPose = this.flail(r, e), a.x = t.x;
    } else if (r < p + .02) {
      let e,
        t,
        i = 0,
        s = -.08;
      if (r < u) {
        let n = z((r - l) / (u - l));
        e = y(h, g, Math.min(1, n * 2)), t = n * 3 * Math.PI, s = -.12;
      } else if (r < d) {
        let n = (r - u) / (d - u);
        e = y(g, _, n * n), t = (3 + .5 * n * n) * Math.PI, i = n, s = -.12 - n * .3;
      } else if (r < f) {
        let n = R((r - d) / (f - d));
        e = y(_, g, n), t = (3.5 - .5 * n) * Math.PI, i = 1 - n, s = -.42 + n * .3;
      } else {
        let n = L((r - f) / (p - f));
        e = y(g, v, n * n), t = (3 - .5 * n * n) * Math.PI, i = n, s = -.12 + n * .62;
      }
      this.defTf = this.hang(e.x, e.y, t * o), this.attPose = this.gripPose(r, this.aim(e.x, e.y), i, s), this.defPose = this.flail(r, 1), a.x = this.defTf.x;
      let c = Math.floor(Math.abs(t) / Math.PI);
      c > this.lastHalf && (this.lastHalf = c, n.audio.whoosh()), Math.random() < .5 && n.fx.particles.emit(this.v.set(this.defTf.x, this.defTf.y + .5, this.Z), {
        count: 1,
        speed: .4,
        color: 16752704,
        life: .3,
        size: .22,
        drag: 3
      }), !this.slammed1 && r >= d && (this.slammed1 = !0, a.hp = Math.max(1, a.hp - 2), this.slamFx(_.x - o * this.neck * .5, !1), n.popup(`PATAK!`, this.v.set(_.x - o * .6, 1.2, .3), `#ffffff`));
    } else {
      this.released || (this.released = !0, a.x = v.x + o * this.neck * .5, a.y = 0, this.damage(14), a.vx = 0, a.vy = 0, a.grounded = !0, a.downFrames = 0, a.hp <= 0 ? (a.hp = 0, a.forceState(`ko`)) : a.forceState(`knockdown`), this.defTf = null, this.defPose = Ul(r), n.defRig.snapTo?.(this.defPose), this.slamFx(a.x, !0), n.popup(i.char.moveNames.grab ?? `GRAB!`, this.v.set(a.x, 1.5, .3), i.char.accent)), r > p + .1 && (this.defPose = null), this.stepDefenderPhysics();
      let e = z((r - p - .15) / .4);
      this.attPose = I(this.gripPose(r, this.aim(v.x, v.y), 1, .5), this.namaste(r, Math.sin(L((r - p - .2) / .5) * Math.PI)), e);
    }
    let b = r > p ? z(L((r - p) / .5)) : 0;
    this.v.set(s + o * .25, 1.7 - b * .6, 0), n.cam.set(Ag.set(s + o * .2, 1.9 - b * .2, 7.2 - b * 1.2), this.v, 3.5, 48), r >= m && (this.attTf = null, this.done = !0);
  }
};
k(zg, `GRAB`, .28), k(zg, `LIFT`, .62), k(zg, `SPIN`, 1.38), k(zg, `SLAM1`, 1.6), k(zg, `HAUL`, 1.92), k(zg, `SLAM2`, 2.12), k(zg, `END`, 2.85);
var Bg = class e extends Pg {
  constructor(...t) {
    super(...t), k(this, `poseRate`, 60), k(this, `CLIP_REACH`, 1.7), k(this, `CLIP_READY`, 2), k(this, `CLIP_SLAM`, 3.45), k(this, `LET_GO`, [3.1, 3.3]), k(this, `R`, 1.2), k(this, `CLEAR_HEAD`, .46), k(this, `throws`, e.THROWS), k(this, `end`, e.END), k(this, `between`, 4), k(this, `words`, {
      start: `Great Patki!`,
      first: `PATKI!`,
      next: `PHIR SE!`,
      last: `GREAT PATKI!`
    }), k(this, `landed`, 0), k(this, `row`, []), k(this, `otherRow`, []), k(this, `grip`, 0), k(this, `fromHand`, new O()), k(this, `path`, new O()), k(this, `hand`, new O()), k(this, `chest`, new O());
  }
  arcOf(e) {
    let t = this.throws;
    for (let n = 0; n < t.length; n++) if (e >= t[n][0] && e < t[n][1]) return {
      index: n,
      k: (e - t[n][0]) / (t[n][1] - t[n][0])
    };
    return null;
  }
  throwDir(e) {
    return e % 2 == 0 ? this.dir : -this.dir;
  }
  rowAt(e, t) {
    let n = L((e - lg) / (ug * (dg.length - 1))) * (dg.length - 1),
      r = Math.min(dg.length - 2, Math.floor(n)),
      i = dg[r],
      a = dg[r + 1];
    for (let e = 0; e < i.length; e++) t[e] = i[e] + (a[e] - i[e]) * (n - r);
    return t;
  }
  bodyPose(e, t) {
    return F(Kl(t, this.d.defender.char.id), {
      rootY: 0,
      hipsF: 0,
      hipsT: 0,
      spineF: e[7],
      spineT: 0,
      headF: -.2,
      lShF: e[8],
      rShF: e[9],
      lEl: e[10],
      rEl: e[11],
      lShO: .2,
      rShO: .2,
      lThF: e[12],
      rThF: e[13],
      lKn: e[14],
      rKn: e[15]
    });
  }
  placePath(e, t, n, r) {
    let i = L((n - this.LET_GO[0]) / (this.CLIP_SLAM - this.LET_GO[0]));
    return r.set(this.ax - this.throwDir(t) * e[3], e[4], e[5] * (1 - i));
  }
  slam(e, t) {
    let n = this.d,
      r = e === this.throws.length - 1,
      i = this.v.set(t, .1, .1);
    n.fx.dust(i, r ? 3 : 1.6), n.fx.shockwave(i, 16765024, .5, r ? 6 : 2.6), n.fx.particles.emit(i, {
      count: r ? 70 : 28,
      speed: r ? 7 : 4.5,
      color: 16777215,
      life: .8,
      size: .16,
      drag: 1.6
    }), n.cam.shake(r ? .42 : .2, r ? .5 : .25), n.audio.thud(), n.audio.slap(1), r && n.audio.boom(), n.arena.cheer(r ? 1 : .5), r ? n.popup(this.words.last, this.v.set(t, 2.3, .3), n.attacker.char.accent) : n.popup(e === 0 ? this.words.first : this.words.next, this.v.set(t, 1.7, .3), `#ffffff`);
  }
  step(t) {
    let n = this.d;
    this.t += t;
    let r = this.t,
      i = n.defender,
      {
        GRIP: a,
        REST: o
      } = e,
      s = this.throws,
      c = this.end,
      l = s[s.length - 1][1],
      {
        CLIP_REACH: u,
        CLIP_READY: d,
        CLIP_SLAM: f,
        LET_GO: p,
        row: m,
        otherRow: h
      } = this,
      g = this.arcOf(r);
    for (; this.landed < s.length && r >= s[this.landed][1];) {
      let e = this.landed++;
      this.slam(e, this.ax - this.throwDir(e) * this.R), e < s.length - 1 && this.between > 0 && (i.hp = Math.max(1, i.hp - this.between));
    }
    if (this.attTf = {
      x: this.ax,
      y: 0,
      z: 0,
      yaw: 0,
      roll: 0
    }, r < a) {
      let e = R(r / a),
        o = u + (d - u) * e;
      this.rowAt(d, m), n.attRig.setMirror?.(this.dir > 0), this.attClip = {
        name: `throw`,
        time: o,
        fade: .1
      }, this.placePath(m, 0, d, this.path), this.path.x = this.bx0 + (this.path.x - this.bx0) * e, this.path.z *= e, this.fromHand.set(-this.dir * m[0], m[1], m[2]), this.grip = e, this.defTf = {
        x: this.path.x,
        y: 0,
        z: this.path.z,
        yaw: Mg(-this.dir),
        roll: this.dir * m[6] * e
      }, i.x = this.path.x, this.defPose = I(F(Kl(r, i.char.id), {
        headF: -.3,
        spineF: -.1
      }), this.bodyPose(m, r), e), r >= .08 && r - t < .08 && n.speech(`attacker`, this.words.start);
    } else if (g) {
      let e = this.throwDir(g.index),
        t = d + (f - d) * g.k;
      this.rowAt(t, m), n.attRig.setMirror?.(e > 0), this.attClip = {
        name: `throw`,
        time: t,
        fade: .05
      }, this.placePath(m, g.index, t, this.path);
      let a = R(L(g.k / .16)) * (1 - z(L((g.k - .4) / .3)));
      this.fromHand.set(-e * m[0], m[1], m[2] + this.CLEAR_HEAD * a), this.grip = 1 - L((t - p[0]) / (p[1] - p[0])), this.defTf = {
        x: this.path.x,
        y: 0,
        z: this.path.z,
        yaw: Mg(-e),
        roll: e * m[6]
      }, i.x = this.path.x, this.defPose = this.bodyPose(m, r), g.k < .05 && n.audio.whoosh();
    } else if (this.landed < s.length) {
      let e = this.landed - 1,
        t = z(L((r - s[e][1] - o) / (s[this.landed][0] - s[e][1] - o))),
        a = this.throwDir(this.landed);
      this.rowAt(f, m), this.rowAt(d, h), n.attRig.setMirror?.((t > 0 ? a : this.throwDir(e)) > 0), this.attClip = {
        name: `throw`,
        time: t > 0 ? d : f,
        fade: .28
      }, this.placePath(m, e, f, this.path), this.path.lerp(this.placePath(h, this.landed, d, this.chest), t), this.fromHand.set(-a * h[0], h[1], h[2]), this.grip = t;
      let c = fp(this.throwDir(e) * m[6]),
        l = Mg(-this.throwDir(e));
      this.defTf = {
        x: this.path.x,
        y: 0,
        z: this.path.z,
        yaw: l + (Mg(-a) - l) * t,
        roll: c + (a * h[6] - c) * t
      }, i.x = this.path.x, this.defPose = t > 0 ? I(this.bodyPose(m, r), this.bodyPose(h, r), t) : this.bodyPose(m, r);
    } else this.released || (this.released = !0, i.x = this.ax - this.throwDir(s.length - 1) * this.R, i.y = 0, this.damage(14), i.vx = 0, i.vy = 0, i.grounded = !0, i.downFrames = 0, i.hp <= 0 ? (i.hp = 0, i.forceState(`ko`)) : i.forceState(`knockdown`), this.defTf = null, this.defPose = Ul(r), n.defRig.snapTo?.(this.defPose)), r > l + .1 && (this.defPose = null), this.stepDefenderPhysics(), this.attClip = {
      name: `throw`,
      time: f + (r - l) * .8,
      fade: .1
    };
    let _ = r > l ? z(L((r - l) / .5)) : 0;
    this.v.set(this.ax, 1.35 - _ * .3, 0), n.cam.set(Ag.set(this.ax, 1.6 - _ * .2, 6.6 - _ * .8), this.v, 3.5, 48), r >= c && (this.attTf = null, this.attClip = null, this.done = !0);
  }
  afterVisuals() {
    let e = this.defTf;
    if (!e || this.released) return;
    let t = this.d,
      n = this.v.copy(this.path);
    this.grip > 0 && n.lerp(t.attRig.handWorld(`r`, this.hand).add(this.fromHand), this.grip), n.y = Math.max(.14, n.y), t.defRig.chestWorld(this.chest);
    let r = t.defRig.root.position;
    t.defRig.setFree(r.x + n.x - this.chest.x, r.y + n.y - this.chest.y, r.z + n.z - this.chest.z, e.yaw, e.roll);
  }
};
k(Bg, `GRIP`, .35), k(Bg, `THROWS`, [[.35, 1.05], [1.45, 2.15], [2.55, 3.3]]), k(Bg, `REST`, .1), k(Bg, `END`, 4.05);
var Vg = class extends Bg {
    constructor(...e) {
      super(...e), k(this, `throws`, [[.35, 1.3]]), k(this, `end`, 2.2), k(this, `between`, 0), k(this, `words`, {
        start: `Dhobi pachhad!`,
        first: `DHOBI PACHHAD!`,
        next: `DHOBI PACHHAD!`,
        last: `DHOBI PACHHAD!`
      });
    }
    slam(e, t) {
      super.slam(e, t);
      let n = this.d;
      n.audio.cupBreak(), n.fx.particles.emit(this.v.set(t, .3, .1), {
        count: 30,
        speed: 4,
        color: 11884079,
        life: .7,
        size: .07,
        gravity: 9,
        drag: .8
      });
    }
  },
  Hg = class extends Bg {
    constructor(e) {
      super(e), k(this, `throws`, [[.35, 1], [1.35, 2]]), k(this, `end`, 2.9), k(this, `between`, void 0), k(this, `words`, {
        start: `Judo class shuru.`,
        first: `O-GOSHI!`,
        next: `SEOI-NAGE!`,
        last: `IPPON!`
      }), this.between = e.attacker.classic ? 5 : 2;
    }
    slam(e, t) {
      super.slam(e, t);
      let n = this.d;
      n.fx.shockwave(this.v.set(t, .05, 0), 9430015, .45, 1.4), n.fx.particles.emit(this.v.set(t, .2, .1), {
        count: 24,
        speed: 3.2,
        color: 15268863,
        life: .6,
        size: .08,
        gravity: 6,
        drag: 1
      });
    }
  },
  Ug = class extends Rg {
    constructor(...e) {
      super(...e), k(this, `words`, {
        start: `Selfie, please!`,
        grip: `CLICK!`,
        yank: `#MELODI!`,
        pat: `VIRAL!`,
        shove: `TRENDING!`
      });
    }
  },
  Wg = class extends Lg {
    constructor(...e) {
      super(...e), k(this, `lines`, {
        start: `One is not amused.`,
        slaps: [`HANDBAG!`, `ROYAL WHACK!`, `HANDBAG!`]
      });
    }
    prop() {
      let e = new x(),
        t = new E({
          color: 1710618,
          roughness: .45
        }),
        n = new C(new T(.3, .22, .11), t),
        r = new C(new pe(.09, .012, 8, 20, Math.PI), t),
        i = new C(new T(.05, .03, .12), new E({
          color: 13938487,
          metalness: .8,
          roughness: .3
        }));
      return r.position.y = .11, i.position.y = .09, e.add(n, r, i), e;
    }
  },
  Gg = .35,
  Kg = .22,
  qg = class extends Pg {
    constructor(e, t) {
      super(e), k(this, `cfg`, void 0), k(this, `poseRate`, 40), k(this, `table`, void 0), k(this, `row`, []), k(this, `path`, new O()), k(this, `startChest`, new O()), k(this, `chest`, new O()), k(this, `attX`, void 0), k(this, `beat`, 0), k(this, `roll`, 0), this.cfg = t, this.table = cg[t.pair], this.attX = this.ax, e.defRig.chestWorld(this.startChest);
    }
    clip() {
      return this.table.from + this.t * this.cfg.rate;
    }
    rowAt(e) {
      let t = this.table.rows,
        n = Math.max(0, Math.min(t.length - 1, (e - this.table.from) / sg)),
        r = Math.min(t.length - 2, Math.floor(n)),
        i = t[r],
        a = t[r + 1];
      for (let e = 0; e < i.length; e++) this.row[e] = i[e] + (a[e] - i[e]) * (n - r);
      return this.row;
    }
    bodyPose(e, t) {
      return F(Kl(t, this.d.defender.char.id), {
        rootY: 0,
        hipsF: 0,
        hipsT: 0,
        spineF: e[5],
        spineT: 0,
        headF: -.2,
        lShF: e[6],
        rShF: e[7],
        lEl: e[8],
        rEl: e[9],
        lShO: .2,
        rShO: .2,
        lThF: e[10],
        rThF: e[11],
        lKn: e[12],
        rKn: e[13]
      });
    }
    land(e) {
      let t = this.d,
        n = e.power;
      this.v.set(this.path.x, Math.max(.3, this.path.y), .2), t.fx.hitSpark(this.v, .6 + n, !1, this.dir), n >= .6 && (this.v.set(this.path.x, .08, .1), t.fx.dust(this.v, 1 + n * 2), t.fx.shockwave(this.v, 16765024, .5, 2 + n * 3)), t.cam.shake(.12 + n * .3, .2 + n * .3), t.audio.hit(.8 + n * .6), n >= .6 && t.audio.thud(), n >= 1 && t.audio.boom(), t.arena.cheer(.4 + n * .6), t.popup(e.word, this.v.set(this.path.x, 2 + n * .3, .3), n >= 1 ? t.attacker.char.accent : `#ffffff`);
    }
    step(e) {
      let t = this.d,
        n = this.cfg;
      this.t += e;
      let r = this.t,
        i = this.clip(),
        a = t.attacker,
        o = t.defender,
        s = this.dir,
        c = this.rowAt(Math.min(i, n.release));
      for (r >= .06 && r - e < .06 && t.speech(`attacker`, n.start), r >= .35 && r - e < .35 && t.speech(`defender`, n.ouch); this.beat < n.beats.length && i >= n.beats[this.beat].at;) this.land(n.beats[this.beat++]);
      let l = j - .3;
      if (this.attX = Math.max(-l, Math.min(l, this.ax + s * c[0])), a.x = this.attX, this.attClip = {
        name: n.pair,
        time: Math.min(i, n.end),
        fade: r < .1 ? .12 : .05
      }, this.attTf = {
        x: this.attX,
        y: 0,
        z: 0,
        yaw: Mg(s),
        roll: 0
      }, this.released) i > n.release + .15 && (this.defPose = null), this.stepDefenderPhysics();else {
        this.roll = -s * c[4], this.path.set(this.attX + s * c[1], c[2], c[3] * Gg);
        let e = R(L(r / Kg));
        e < 1 && this.path.lerpVectors(this.startChest, this.path, e);
        let a = Math.max(-j, Math.min(j, this.path.x));
        this.path.x = a, this.defTf = {
          x: a,
          y: 0,
          z: 0,
          yaw: Mg(-s),
          roll: this.roll * e
        }, o.x = a;
        let l = this.bodyPose(c, r);
        this.defPose = e < 1 ? I(F(Kl(r, o.char.id), {
          headF: -.3
        }), l, e) : l, i >= n.release && (this.released = !0, o.y = 0, this.damage(14), o.vx = 0, o.vy = 0, o.grounded = !0, o.downFrames = 0, o.hp <= 0 ? (o.hp = 0, o.forceState(`ko`)) : o.forceState(`knockdown`), this.defTf = null, this.defPose = Ul(r), t.defRig.snapTo?.(this.defPose));
      }
      let u = (this.attX + (this.released ? o.x : this.path.x)) / 2;
      t.cam.set(Ag.set(u, 1.6, 6), this.v.set(u, 1.05, 0), 3.2, 46), i >= n.end && (a.x = this.attX, this.attTf = null, this.attClip = null, this.done = !0);
    }
    afterVisuals() {
      let e = this.defTf;
      if (!e || this.released) return;
      let t = this.d;
      this.path.y = Math.max(.14, this.path.y), t.defRig.chestWorld(this.chest);
      let n = t.defRig.root.position;
      t.defRig.setFree(n.x + this.path.x - this.chest.x, n.y + this.path.y - this.chest.y, n.z + this.path.z - this.chest.z, e.yaw, e.roll);
    }
  },
  Jg = {
    rahul: {
      pair: `shackle`,
      rate: 1.05,
      release: 3.35,
      end: 3.75,
      start: `Aikido, bhai!`,
      ouch: `Aah, haath!`,
      beats: [{
        at: 1.75,
        word: `TWIST!`,
        power: .3
      }, {
        at: 2.7,
        word: `KHATA-KHAT!`,
        power: .7
      }, {
        at: 3.3,
        word: `AIKIDO FATAFAT!`,
        power: 1
      }]
    },
    yogi: {
      pair: `slammer`,
      rate: 1.25,
      release: 6,
      end: 6.3,
      start: `Bulldozer chalega!`,
      ouch: `Arre, utaro mujhe!`,
      beats: [{
        at: 4.6,
        word: `UTHA!`,
        power: .3
      }, {
        at: 5.4,
        word: `PALAT!`,
        power: .4
      }, {
        at: 5.95,
        word: `BULLDOZER SLAM!`,
        power: 1
      }]
    },
    nitin: {
      pair: `takedown`,
      rate: 1,
      release: 1.6,
      end: 2.6,
      start: `Road roller aa raha hai!`,
      ouch: `Arre, rukiye!`,
      beats: [{
        at: .85,
        word: `TOLL FREE!`,
        power: .3
      }, {
        at: 1.55,
        word: `HIGHWAY TAKEDOWN!`,
        power: 1
      }]
    },
    ravi: {
      pair: `upper`,
      rate: .75,
      release: 2,
      end: 2.4,
      start: `Dekh, hero ki entry!`,
      ouch: `Nahi, hero nahi!`,
      beats: [{
        at: 1.3,
        word: `DHISHOOM!`,
        power: .7
      }, {
        at: 1.98,
        word: `FILMY UPPERCUT!`,
        power: 1
      }]
    },
    kim_jong_un: {
      pair: `gnp`,
      rate: 1.2,
      release: 4.55,
      end: 4.8,
      start: `Supreme takedown!`,
      ouch: `Arre, utho mere upar se!`,
      beats: [{
        at: 1.75,
        word: `TAKEDOWN!`,
        power: .5
      }, {
        at: 2.97,
        word: `POUND!`,
        power: .3
      }, {
        at: 3.6,
        word: `POUND!`,
        power: .3
      }, {
        at: 4.23,
        word: `POUND!`,
        power: .3
      }, {
        at: 4.5,
        word: `JUCHE POUND!`,
        power: 1
      }]
    },
    amit: {
      pair: `takedown`,
      rate: 1,
      release: 1.6,
      end: 2.6,
      start: `Ghera daal do!`,
      ouch: `Arre, yeh kaisa ghera?!`,
      beats: [{
        at: .85,
        word: `GHERA!`,
        power: .3
      }, {
        at: 1.55,
        word: `Z-PLUS TAKEDOWN!`,
        power: 1
      }]
    },
    dhruv: {
      pair: `shackle`,
      rate: 1.05,
      release: 3.35,
      end: 3.75,
      start: `Ruko, pehle source batao!`,
      ouch: `Aah, mera haath!`,
      beats: [{
        at: 1.75,
        word: `SOURCE?!`,
        power: .3
      }, {
        at: 2.7,
        word: `FACT #1!`,
        power: .7
      }, {
        at: 3.3,
        word: `FACT-CHECK LOCK!`,
        power: 1
      }]
    },
    akhilesh: {
      pair: `slammer`,
      rate: 1.25,
      release: 6,
      end: 6.3,
      start: `Akhade mein swagat hai!`,
      ouch: `Arre, neeche utaaro!`,
      beats: [{
        at: 4.6,
        word: `UTHAO!`,
        power: .3
      }, {
        at: 5.4,
        word: `GHUMAO!`,
        power: .4
      }, {
        at: 5.95,
        word: `DHOBI PACHHAD!`,
        power: 1
      }]
    },
    vijay: {
      pair: `shackle`,
      rate: 1.05,
      release: 3.35,
      end: 3.75,
      start: `Nanba, yeh shot ek take mein!`,
      ouch: `Aah, cut bolo, cut!`,
      beats: [{
        at: 1.75,
        word: `ACTION!`,
        power: .3
      }, {
        at: 2.7,
        word: `RETAKE!`,
        power: .7
      }, {
        at: 3.3,
        word: `STUNT-DOUBLE LOCK!`,
        power: 1
      }]
    },
    amitabh: {
      pair: `upper`,
      rate: .75,
      release: 2,
      end: 2.4,
      start: `Godown mein aao, baat karte hain.`,
      ouch: `Arre, itna gussa kyun?!`,
      beats: [{
        at: 1.3,
        word: `GUSSA!`,
        power: .7
      }, {
        at: 1.98,
        word: `GODOWN UPPERCUT!`,
        power: 1
      }]
    },
    samay: {
      pair: `takedown`,
      rate: 1,
      release: 1.6,
      end: 2.6,
      start: `Check!`,
      ouch: `Arre, mera king!`,
      beats: [{
        at: .85,
        word: `CHECK!`,
        power: .3
      }, {
        at: 1.55,
        word: `CHECKMATE TAKEDOWN!`,
        power: 1
      }]
    }
  };
function Yg(e) {
  let t = Jg[e.attacker.char.id];
  if (t) return new qg(e, t);
  switch (e.attacker.char.id) {
    case `mbapu`:
      return new Bg(e);
    case `lalu`:
      return new Vg(e);
    case `putin`:
      return new Hg(e);
    case `modi`:
      return new Fg(e);
    case `didi`:
      return new Lg(e);
    case `trump`:
      return new Rg(e);
    case `melodi`:
      return new Ug(e);
    case `queen_elizabeth`:
      return new Wg(e);
    default:
      return new Ig(e);
  }
}
function Xg(e, t, n) {
  if (typeof document > `u`) return null;
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t;
  let i = r.getContext(`2d`);
  if (!i) return null;
  n(i);
  let a = new fe(r);
  return a.colorSpace = Le, a.userData.owned = !0, a;
}
var W = N ? .5 : 1,
  Zg = (e, t, n) => e >= n && t < n,
  G = (e, t, n) => L((e - t) / (n - t));
function Qg(e, t) {
  let n = e.material;
  n.opacity = t, e.visible = t > .002;
}
var $g = class {
    constructor(e, t, n, r, i) {
      k(this, `root`, void 0), k(this, `arena`, void 0), k(this, `dome`, void 0), k(this, `mat`, void 0), k(this, `fog`, void 0), k(this, `fogFrom`, new Xe()), k(this, `fogTo`, void 0), this.root = e, this.arena = n, this.mat = new ye({
        side: 1,
        transparent: !0,
        depthWrite: !1,
        fog: !1,
        uniforms: {
          top: {
            value: new Xe(r)
          },
          horizon: {
            value: new Xe(i)
          },
          opacity: {
            value: 0
          }
        },
        vertexShader: `varying vec3 vPos; void main(){ vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform float opacity; varying vec3 vPos;
        void main(){ vec3 c = mix(horizon, top, smoothstep(-0.05, 0.55, vPos.y)); gl_FragColor = vec4(c, opacity); }`
      }), this.dome = new C(new w(118, 32, 16), this.mat), this.dome.renderOrder = -10, this.dome.visible = !1, e.add(this.dome);
      let a = t.fog;
      this.fog = a instanceof ee ? a : null, this.fog && this.fogFrom.copy(this.fog.color), this.fogTo = new Xe(i);
    }
    set(e, t = .65 + .3 * e) {
      this.mat.uniforms.opacity.value = .94 * e, this.dome.visible = e > .002, this.fog && this.fog.color.copy(this.fogFrom).lerp(this.fogTo, e), this.arena.setMood(t);
    }
    tint(e, t) {
      this.mat.uniforms.top.value.copy(e), this.mat.uniforms.horizon.value.copy(t), this.fogTo.copy(t);
    }
    dispose() {
      this.fog && this.fog.color.copy(this.fogFrom), this.root.remove(this.dome), this.dome.geometry.dispose();
    }
  },
  e_ = class {
    constructor(e) {
      k(this, `root`, void 0), k(this, `pieces`, []), this.root = e;
    }
    add(e, t, n, r, i = 9.8, a = !0) {
      e.visible = !0, this.root.add(e), this.pieces.push({
        o: e,
        vel: t,
        spin: n,
        base: e.scale.clone(),
        life: r,
        max: r,
        gravity: i,
        floor: a
      });
    }
    update(e) {
      for (let t = this.pieces.length - 1; t >= 0; t--) {
        let n = this.pieces[t];
        if (n.life -= e, n.life <= 0) {
          this.root.remove(n.o), this.pieces.splice(t, 1);
          continue;
        }
        n.vel.y -= n.gravity * e, n.o.position.addScaledVector(n.vel, e), n.floor && n.o.position.y < .04 && (n.o.position.y = .04, n.vel.y = Math.abs(n.vel.y) * .3, n.vel.x *= .6, n.vel.z *= .6, n.spin.multiplyScalar(.6)), n.o.rotation.x += n.spin.x * e, n.o.rotation.y += n.spin.y * e, n.o.rotation.z += n.spin.z * e;
        let r = Math.min(1, n.life / Math.min(.4, n.max));
        n.o.scale.copy(n.base).multiplyScalar(Math.max(.001, r));
      }
    }
    get count() {
      return this.pieces.length;
    }
    clear() {
      for (let e of this.pieces) this.root.remove(e.o);
      this.pieces.length = 0;
    }
  };
function t_(e) {
  e.traverse(e => {
    let t = e.material;
    for (let e of Array.isArray(t) ? t : t ? [t] : []) for (let t of Object.values(e)) {
      let e = t;
      e?.isTexture && e.userData.owned && e.dispose();
    }
    if (e.isSprite) return;
    let n = e;
    n.geometry && !n.geometry.userData.shared && n.geometry.dispose();
  });
}
function n_(e, t, n, r, i) {
  i.subVectors(n, t);
  let a = Math.max(1e-4, i.length());
  e.position.copy(t).addScaledVector(i, .5), e.quaternion.setFromUnitVectors(r_, i.multiplyScalar(1 / a)), e.scale.set(r, a, r);
}
var r_ = new O(0, 1, 0),
  i_ = new D(1, 1, 1, 10, 1, !0);
i_.userData.shared = !0;
function a_(e, t) {
  let n = new Float32Array(e * 3);
  for (let t = 0; t < e; t++) {
    let e = Math.random() * Math.PI * 2,
      r = .12 + Math.random() * .85,
      i = Math.sqrt(1 - r * r);
    n.set([Math.cos(e) * i * 100, r * 100, Math.sin(e) * i * 100], t * 3);
  }
  let r = new we();
  r.setAttribute(`position`, new Ee(n, 3));
  let i = new xe(r, new Ge({
    color: t,
    size: 2,
    sizeAttenuation: !1,
    transparent: !0,
    opacity: 0,
    depthWrite: !1,
    fog: !1
  }));
  return i.renderOrder = -6, i.frustumCulled = !1, i;
}
var o_ = 16718378,
  s_ = 9080985,
  c_ = 16763194,
  l_ = [14100029, 16036864, 1797288],
  u_ = new O(0, -1, 0);
function d_(e, t) {
  let n = e.canvas.width,
    r = e.canvas.height,
    i = (e, n) => L((t - e) / (n - e));
  e.fillStyle = `#f3ead8`, e.fillRect(0, 0, n, r);
  let a = i(0, .25);
  if (a > 0) {
    let t = e.createLinearGradient(0, 0, 0, r * .55);
    t.addColorStop(0, `#6a0d1c`), t.addColorStop(1, `#e8602c`), e.fillStyle = t, e.fillRect(0, 0, n * a, r * .55);
  }
  let o = i(.25, .42);
  o > 0 && (e.fillStyle = `#3b2a20`, e.fillRect(0, r * .55, n * o, r * .45));
  let s = i(.42, .62);
  s > 0 && (e.globalAlpha = s, e.strokeStyle = `#111`, e.lineCap = `round`, e.lineWidth = 11, e.fillStyle = `#f1c27d`, e.beginPath(), e.arc(n / 2, r * .42, 24, 0, Math.PI * 2), e.fill(), e.stroke(), e.beginPath(), e.moveTo(n / 2, r * .48), e.lineTo(n / 2, r * .7), e.moveTo(n / 2 - 46, r * .5), e.lineTo(n / 2, r * .56), e.lineTo(n / 2 + 46, r * .5), e.moveTo(n / 2 - 34, r * .86), e.lineTo(n / 2, r * .7), e.lineTo(n / 2 + 34, r * .86), e.stroke(), e.globalAlpha = 1);
  let c = i(.62, .92);
  if (c > 0) {
    e.strokeStyle = `#141414`, e.lineWidth = 14;
    for (let t = 0; t < Math.ceil(7 * c); t++) {
      let i = n / 2 - 105 + t * 35,
        a = Math.min(1, 7 * c - t);
      e.beginPath(), e.moveTo(i, r * .2), e.lineTo(i, r * .2 + r * .65 * a), e.stroke();
    }
    c >= 1 && (e.beginPath(), e.moveTo(n / 2 - 120, r * .2), e.lineTo(n / 2 + 120, r * .2), e.moveTo(n / 2 - 120, r * .85), e.lineTo(n / 2 + 120, r * .85), e.stroke());
  }
  t > .94 && (e.fillStyle = `#d7263d`, e.font = `italic bold 36px Georgia, serif`, e.textAlign = `right`, e.fillText(`V.G.`, n - 22, r - 22));
}
function f_() {
  return Xg(256, 64, e => {
    e.fillStyle = `#c9a23a`, e.fillRect(0, 0, 256, 64), e.strokeStyle = `#7a5a12`, e.lineWidth = 4, e.strokeRect(4, 4, 248, 56), e.fillStyle = `#2a1a04`, e.textAlign = `center`, e.font = `bold 20px Georgia, serif`, e.fillText(`"LOCKED UP"`, 128, 28), e.font = `italic 15px Georgia, serif`, e.fillText(`V.G., oil on canvas — priceless`, 128, 50);
  });
}
var p_ = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `sky`, void 0), k(this, `alarm`, void 0), k(this, `beacons`, []), k(this, `emitters`, []), k(this, `lasers`, []), k(this, `laserMat`, void 0), k(this, `laserGlowMat`, void 0), k(this, `scan`, void 0), k(this, `bars`, []), k(this, `barMat`, void 0), k(this, `ring`, void 0), k(this, `lock`, new x()), k(this, `key`, new x()), k(this, `arcs`, []), k(this, `arcMat`, void 0), k(this, `heart`, void 0), k(this, `debris`, new e_(this.root)), k(this, `dir`, void 0), k(this, `cx`, void 0), k(this, `keyFrom`, new O()), k(this, `blown`, !1), k(this, `arcClock`, 0), k(this, `easel`, new x()), k(this, `easelX`, void 0), k(this, `canvasEl`, null), k(this, `canvasTex`, null), k(this, `canvasFace`, void 0), k(this, `brush`, new x()), k(this, `bristleMat`, new E({
      color: l_[0],
      roughness: .6
    })), k(this, `palette`, new x()), k(this, `frame`, new x()), k(this, `goldMat`, new E({
      color: 15250746,
      metalness: .85,
      roughness: .25,
      emissive: 9069072,
      emissiveIntensity: .75
    })), k(this, `paintMats`, l_.map(e => new E({
      color: e,
      roughness: .2,
      metalness: .05
    }))), k(this, `blobGeo`, new m(1, 1)), k(this, `splats`, []), k(this, `painted`, -1), k(this, `splashed`, !1), k(this, `parriedAt`, 0);
    let n = t.caster,
      r = t.target;
    this.dir = Math.sign(r.x - n.x) || n.facing, this.cx = r.x, t.scene.add(this.root), this.sky = new $g(this.root, t.scene, t.arena, 131073, 2884359), this.alarm = new c(16715808, 0, 18, 1.4), this.alarm.position.set(r.x, 4.5, 2.5), this.root.add(this.alarm);
    let i = new E({
        color: 1710622,
        roughness: .6,
        metalness: .5
      }),
      a = new h({
        color: 16719920,
        transparent: !0,
        opacity: 0,
        blending: 2,
        depthWrite: !1,
        side: 2
      });
    for (let e of [-1, 1]) {
      let t = new x();
      t.position.set(r.x + e * 5.2, 0, -2.6);
      let n = new C(new D(.07, .09, 3.2, 10), i);
      n.position.y = 1.6, t.add(n);
      let o = new C(new D(.22, .25, .3, 16), i);
      o.position.y = 3.3, t.add(o);
      let s = new x();
      s.position.y = 3.55;
      for (let e of [-1, 1]) {
        let t = new C(new ie(1.1, 6, 20, 1, !0), a);
        t.rotation.z = e * Math.PI / 2, t.position.x = e * 3, s.add(t);
      }
      t.add(s);
      let c = M(16719920, 1.6, 0);
      c.position.y = 3.55, t.add(c), this.root.add(t), this.beacons.push({
        spin: s,
        glow: c
      });
    }
    this.laserMat = new h({
      color: 16765140,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1
    }), this.laserGlowMat = new h({
      color: o_,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1
    });
    let o = [new O(r.x - .9, 0, -.8), new O(r.x + .9, 0, -.8), new O(r.x + .9, 0, .8), new O(r.x - .9, 0, .8)];
    for (let e of o) {
      let t = M(o_, .6, 0);
      t.position.copy(e).setY(.05), this.root.add(t), this.emitters.push(t);
    }
    for (let [t, n] of [.3, .85, 1.4, 1.95].entries()) for (let r = 0; r < 4; r++) {
      let i = o[r].clone().setY(n),
        a = o[(r + 1) % 4].clone().setY(n),
        s = new C(i_, this.laserMat),
        c = new C(i_, this.laserGlowMat);
      s.visible = c.visible = !1, this.root.add(s, c), this.lasers.push({
        core: s,
        glow: c,
        a: i,
        b: a,
        at: e.LASERS + t * .22 + r * .05
      });
    }
    this.scan = new C(new S(1.8, 1.6), new h({
      color: o_,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      side: 2
    })), this.scan.rotation.x = -Math.PI / 2, this.scan.position.set(r.x, .1, 0), this.root.add(this.scan), this.barMat = new E({
      color: s_,
      roughness: .35,
      metalness: .85,
      emissive: 16726544,
      emissiveIntensity: 0
    });
    let s = new D(.055, .055, 3, 10);
    s.translate(0, 1.5, 0);
    for (let t = 0; t < 12; t++) {
      let n = t / 12 * Math.PI * 2,
        i = new C(s, this.barMat),
        a = r.x + Math.cos(n) * 1.05,
        o = Math.sin(n) * .95;
      i.position.set(a, 9, o), i.visible = !1, i.castShadow = !0, this.root.add(i), this.bars.push({
        m: i,
        x: a,
        z: o,
        at: e.BARS + t * 5 % 12 * .045,
        landed: !1
      });
    }
    this.ring = new C(new pe(1.05, .09, 10, 48), this.barMat), this.ring.rotation.x = Math.PI / 2, this.ring.position.set(r.x, 10, 0), this.ring.visible = !1, this.root.add(this.ring);
    let l = new E({
        color: c_,
        roughness: .25,
        metalness: .9,
        emissive: 3810304,
        emissiveIntensity: .4
      }),
      u = new C(new T(.5, .42, .16), l);
    this.lock.add(u);
    let d = new C(new pe(.17, .045, 10, 24, Math.PI), new E({
      color: 13159634,
      roughness: .3,
      metalness: .95
    }));
    d.position.y = .21, this.lock.add(d);
    let f = new C(new ge(.05, 16), new h({
      color: 1116160
    }));
    f.position.set(0, -.03, .081), this.lock.add(f), this.lock.position.set(r.x, 1.15, 1.08), this.lock.scale.setScalar(.001), this.lock.visible = !1, this.root.add(this.lock);
    let p = new C(new pe(.14, .04, 10, 28), l);
    p.position.x = -.42, this.key.add(p);
    let g = new C(new D(.03, .03, .62, 10), l);
    g.rotation.z = Math.PI / 2, g.position.x = -0, this.key.add(g);
    for (let [e, t] of [[.2, .12], [.28, .08]]) {
      let n = new C(new T(.05, t, .04), l);
      n.position.set(e, -t / 2 - .02, 0), this.key.add(n);
    }
    let _ = M(c_, .7, .5);
    this.key.add(_), this.key.visible = !1, this.root.add(this.key), this.arcMat = new h({
      color: 16769248,
      transparent: !0,
      opacity: .95,
      blending: 2,
      depthWrite: !1
    });
    let v = N ? 4 : 7;
    for (let e = 0; e < v; e++) {
      let e = [];
      for (let t = 0; t < 6; t++) {
        let t = new C(i_, this.arcMat);
        t.visible = !1, this.root.add(t), e.push(t);
      }
      this.arcs.push({
        segs: e,
        pts: Array.from({
          length: 7
        }, () => new O())
      });
    }
    this.heart = M(16734778, 2.4, 0), this.heart.position.set(r.x, 1.2, 0), this.root.add(this.heart), this.easelX = n.x + this.dir * .85;
    let y = new E({
        color: 7029795,
        roughness: .8
      }),
      b = new D(.025, .03, 1.9, 6);
    b.translate(0, .95, 0);
    for (let [e, t, n, r] of [[-.38, .1, .08, .18], [.38, .1, .08, -.18], [0, -.35, -.3, 0]]) {
      let i = new C(b, y);
      i.position.set(e, 0, t), i.rotation.set(n, 0, r), this.easel.add(i);
    }
    let ee = new C(new T(.95, .04, .1), y);
    ee.position.set(0, .72, .17), this.easel.add(ee), typeof document < `u` && (this.canvasEl = document.createElement(`canvas`), this.canvasEl.width = 512, this.canvasEl.height = 400, this.canvasTex = new fe(this.canvasEl), this.canvasTex.colorSpace = Le);
    let te = new E({
      color: 14208436,
      roughness: .9
    });
    this.canvasFace = new C(new T(1, .8, .035), [te, te, te, te, new E({
      map: this.canvasTex,
      color: 16777215,
      roughness: .85,
      emissive: 2103312,
      emissiveIntensity: .25,
      emissiveMap: this.canvasTex
    }), te]), this.canvasFace.position.set(0, 1.15, .16), this.canvasFace.rotation.x = -.1, this.easel.add(this.canvasFace), this.easel.position.set(this.easelX, -2.2, .75), this.easel.rotation.y = -this.dir * .45, this.easel.visible = !1, this.root.add(this.easel);
    let ne = new C(new D(.012, .018, .42, 6), new E({
      color: 9051164,
      roughness: .5
    }));
    ne.position.y = .12, this.brush.add(ne);
    let re = new C(new ie(.03, .11, 8), this.bristleMat);
    re.rotation.x = Math.PI, re.position.y = -.13, this.brush.add(re), this.brush.visible = !1, this.root.add(this.brush);
    let ae = new C(new D(.17, .17, .015, 20), y);
    ae.scale.z = .75, this.palette.add(ae);
    for (let [e, t] of [...this.paintMats, new E({
      color: 1315860
    })].entries()) {
      let n = new C(new w(.03, 8, 6), t),
        r = e / 4 * Math.PI * 1.4 + .3;
      n.position.set(Math.cos(r) * .1, .012, Math.sin(r) * .07), n.scale.y = .4, this.palette.add(n);
    }
    this.palette.visible = !1, this.root.add(this.palette);
    let oe = 2.6,
      se = 3.1,
      ce = .16;
    for (let [e, t, n, r] of [[0, se, 2.7600000000000002, ce], [0, .04, 2.7600000000000002, ce], [-2.6 / 2, se / 2, ce, se], [oe / 2, se / 2, ce, se]]) {
      let i = new C(new T(n, r, .14), this.goldMat);
      i.position.set(e, t, 0), i.castShadow = !0, this.frame.add(i);
      let a = new C(new T(n > r ? n - ce : .05, r > n ? r - ce : .05, .05), new E({
        color: 5902368,
        roughness: .9
      }));
      a.position.set(e + (r > n ? -Math.sign(e) * .09 : 0), t + (n > r ? t > 1 ? -.09 : .09 : 0), .04), this.frame.add(a);
    }
    for (let e of [-1, 1]) for (let t of [.04, se]) {
      let n = new C(new w(.14, 12, 8), this.goldMat);
      n.position.set(e * oe / 2, t, .05), this.frame.add(n);
    }
    let le = new C(new pe(.2, .06, 8, 20), this.goldMat);
    le.position.set(0, 3.2800000000000002, .02), this.frame.add(le);
    let ue = f_(),
      de = new C(new T(.9, .22, .03), [this.goldMat, this.goldMat, this.goldMat, this.goldMat, new E({
        map: ue,
        color: ue ? 16777215 : 13214266,
        metalness: .6,
        roughness: .35
      }), this.goldMat]);
    de.position.set(0, -.12, .1), de.scale.setScalar(.9), this.frame.add(de), this.frame.position.set(r.x, 8, 1.2), this.frame.visible = !1, this.root.add(this.frame);
    let me = new ge(1, 14);
    for (let e = 0; e < (N ? 4 : 7); e++) {
      let t = new C(me, new E({
        color: l_[e % l_.length],
        roughness: .15,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2 - e * .1
      }));
      t.rotation.x = -Math.PI / 2;
      let n = Math.random() * Math.PI * 2;
      t.position.set(r.x + Math.cos(n) * (.3 + Math.random() * .8), .011 + e * .001, Math.sin(n) * .6), t.scale.set(.25 + Math.random() * .3, .18 + Math.random() * .25, 1), t.visible = !1, this.root.add(t), this.splats.push(t);
    }
  }
  id() {
    return this.d.caster.char.id;
  }
  paintPose(e, t) {
    let n = Math.sin(e * 26);
    return F(V(e, this.id()), {
      rootY: -.04,
      hipsT: 0,
      spineT: .35 * t,
      spineF: .12,
      headF: .12,
      headT: .6 * t,
      rShF: .5 + (.8 + .22 * n) * t,
      rShO: .15 + .35 * t,
      rShT: .3,
      rEl: .45 + .25 * n * t,
      rHand: 0,
      lShF: .55,
      lShO: .25,
      lShT: -.4,
      lEl: 1.45,
      lHand: 1
    });
  }
  punchPalmPose(e, t) {
    return F(V(e, this.id()), {
      rootY: -.05,
      hipsT: 0,
      spineT: .1 * t,
      spineF: .08,
      headF: .1,
      headT: .3,
      rShF: .9 + .3 * t,
      rShO: .1,
      rShT: -.6,
      rEl: 1.7,
      rHand: 0,
      lShF: .9,
      lShO: .1,
      lShT: -.7,
      lEl: 1.5,
      lHand: 1
    });
  }
  armsCrossedPose(e) {
    return F(V(e, this.id()), {
      rootY: -.02,
      hipsT: 0,
      spineT: 0,
      spineF: -.06,
      headF: -.1,
      headT: .3,
      lShF: .75,
      lShO: -.15,
      lShT: -.9,
      lEl: 2.15,
      lHand: 0,
      rShF: .85,
      rShO: -.15,
      rShT: -.9,
      rEl: 2.05,
      rHand: 0
    });
  }
  throwPose(e, t) {
    return I(F(V(e, this.id()), {
      spineT: -.4,
      rShF: 1,
      rShO: .5,
      rShT: .6,
      rEl: 1.5,
      rHand: 0,
      lShF: .6,
      lShO: .3,
      lEl: .8,
      headT: .4
    }), F(V(e, this.id()), {
      spineT: .35,
      spineF: .15,
      rShF: 1.55,
      rShO: 0,
      rShT: .2,
      rEl: .08,
      rHand: 0,
      lShF: .3,
      lShO: .4,
      lEl: .9,
      headT: .3
    }), t);
  }
  turnPose(e, t) {
    return F(this.throwPose(e, 1), {
      rWr: 1.5 * t,
      rShT: .2 + .9 * t,
      rHand: 0
    });
  }
  chargePose(e) {
    let t = Math.sin(e * 40) * .03;
    return F(V(e, this.id()), {
      rootY: -.12,
      hipsT: 0,
      spineT: 0,
      spineF: .18,
      headF: .15,
      headT: .3,
      lShF: 1.45 + t,
      lShO: .35,
      lShT: .5,
      lEl: .15,
      lHand: 1,
      lWf: -.6,
      rShF: 1.45 - t,
      rShO: .35,
      rShT: .5,
      rEl: .15,
      rHand: 1,
      rWf: -.6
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
    if (this.parried) {
      this.stepParried(a, t);
      return;
    }
    c(.15) && n.speech(`caster`, `Ek masterpiece banata hoon…`), c(r.FRAME + .15) && n.speech(`target`, `Yeh painting nahi, jail hai!`), c(r.LASERS - .1) && n.speech(`caster`, `LOCKDOWN!`), c(r.SEAL + .25) && n.speech(`target`, `Mujhe bahar nikalo!`), c(r.BLAST + .75) && n.speech(`caster`, `Koi chaabi nahi. Koi raasta nahi.`);
    let l = z(G(a, 0, .6)) * (1 - z(G(a, r.CLEAR, r.END - .1)));
    this.sky.set(l, .65 + .33 * l);
    let u = .5 + .5 * Math.sin(a * 9);
    this.alarm.intensity = l * (4 + 9 * u);
    for (let e of this.beacons) {
      e.spin.rotation.y += t * 7;
      for (let t of e.spin.children) Qg(t, .35 * l);
      Qg(e.glow, l * (.6 + .4 * u));
    }
    (c(r.LASERS - .2) || c(r.LASERS + 1.05) || c(r.SEAL + .7)) && n.audio.reverseBeeps(4), this.stepPainting(a, i);
    for (let e of this.emitters) Qg(e, G(a, r.LASERS - .2, r.LASERS) * (1 - G(a, r.BLAST, r.BLAST + .1)) * (.7 + .3 * u));
    let d = G(a, r.CHARGE, r.BLAST);
    this.laserMat.opacity = .95, this.laserGlowMat.opacity = .5 + .4 * d;
    for (let e of this.lasers) {
      let t = R(G(a, e.at, e.at + .18)),
        n = t > 0 && !this.blown;
      if (e.core.visible = e.glow.visible = n, !n) continue;
      this.v3.lerpVectors(e.a, e.b, t);
      let r = d * .02 * Math.sin(a * 70 + e.at * 30);
      this.v1.copy(e.a).setY(e.a.y + r), n_(e.core, this.v1, this.v3, .011 + d * .008, this.v2), n_(e.glow, this.v1, this.v3, .045 + d * .04, this.v2);
    }
    (c(r.LASERS) || c(r.LASERS + .45)) && n.audio.eyeZing();
    let f = a > r.LASERS + .2 && a < r.BARS;
    this.scan.position.y = .1 + 2 * (.5 - .5 * Math.cos((a - r.LASERS) * 4.5)), Qg(this.scan, f ? .22 : 0), c(r.LASERS + .5) && n.popup(`INTRUDER DETECTED`, this.v1.set(this.cx, 2.7, .3), `#ff3b4a`);
    for (let e of this.bars) {
      if (a < e.at - .3 || (e.m.visible = !this.blown, this.blown)) continue;
      let t = G(a, e.at - .3, e.at);
      e.m.position.set(e.x, 9 * (1 - t * t), e.z), !e.landed && a >= e.at && (e.landed = !0, e.m.position.y = 0, n.fx.particles.emit(this.v1.set(e.x, .08, e.z), {
        count: Math.round(10 * W),
        speed: 3.4,
        color: 16765056,
        life: .35,
        size: .08,
        gravity: 9,
        drag: 1.2
      }), n.fx.dust(this.v1, .35));
    }
    if ((c(r.BARS) || c(r.BARS + .3) || c(r.BARS + .5)) && (n.audio.stampSlam(), n.cam.shake(.22, .25)), a >= r.SEAL - .25 && !this.blown) {
      let e = G(a, r.SEAL - .25, r.SEAL);
      this.ring.visible = !0, this.ring.position.y = 3 + 7 * (1 - e * e);
    }
    c(r.SEAL) && (n.audio.metalCrunch(), n.cam.shake(.35, .35), n.fx.particles.emit(this.v1.set(this.cx, 3, 0), {
      count: Math.round(40 * W),
      speed: 3,
      color: 16765056,
      life: .5,
      size: .1,
      gravity: 8,
      drag: 1,
      jitter: .8
    }), n.popup(`SEALED!`, this.v1.set(this.cx, 3.5, .3), `#d0d6de`));
    let p = R(G(a, r.SEAL, r.SEAL + .3));
    if (this.lock.visible = p > 0 && !this.blown, this.lock.scale.setScalar(Math.max(.001, p * 1.15)), a >= r.KEY - .15 && a < r.BLAST && !this.blown) {
      this.key.visible = !0;
      let e = z(G(a, r.KEY + .15, r.KEY + .55));
      Zg(a, i, r.KEY + .15) && n.casterRig.handWorld(`r`, this.keyFrom), a < r.KEY + .15 ? n.casterRig.handWorld(`r`, this.v1) : this.v1.lerpVectors(this.keyFrom, this.v2.set(this.cx - this.dir * .05, 1.12, 1.25), e), this.key.position.copy(this.v1);
      let t = e < 1 ? e * Math.PI * 4 : 0,
        o = R(G(a, r.TURN, r.TURN + .2)) * (Math.PI / 2);
      this.key.rotation.set(0, Math.PI / 2 * e + (this.dir < 0 ? Math.PI : 0) * (1 - e), t), this.key.rotateX(o), Zg(a, i, r.KEY + .15) && n.audio.whoosh(), Zg(a, i, r.KEY + .55) && n.audio.snap();
    } else this.key.visible = !1;
    if (c(r.TURN) && (n.audio.metalCrunch(), n.cam.shake(.2, .2), n.flash(`rgba(255,40,40,0.35)`, 160), n.popup(`LOCKED!`, this.v1.set(this.cx, 2.4, 1.2), `#ffc93a`)), this.barMat.emissiveIntensity = d * d * 2.2, Qg(this.heart, d * (.5 + .5 * Math.random()) * !this.blown), this.heart.scale.setScalar(1.6 + d * 2), this.stepArcs(a, t, d), c(r.CHARGE) && n.audio.thunder(), d > 0 && !this.blown && Math.random() < t * 8 && n.audio.snap(), d > .2 && !this.blown && Math.random() < t * 40 * W) {
      let e = this.bars[Math.floor(Math.random() * this.bars.length)];
      n.fx.particles.emit(this.v1.set(e.x, .3 + Math.random() * 2.6, e.z), {
        count: 2,
        speed: 2.5,
        color: 16756832,
        life: .4,
        size: .08,
        gravity: 9,
        drag: 1
      });
    }
    if (!this.blown && a >= r.BLAST && this.blowOut(), this.debris.update(t), this.casterPose = a < r.REVEAL ? this.paintPose(a, R(G(a, r.EASEL, r.PAINT))) : a < r.SPLASH + .3 ? I(this.paintPose(a, 1), this.throwPose(a, R(G(a, r.SPLASH - .12, r.SPLASH + .04))), R(G(a, r.REVEAL, r.REVEAL + .15))) : a < r.LASERS + .3 ? I(this.throwPose(a, 1), this.punchPalmPose(a, 1), z(G(a, r.SPLASH + .3, r.LASERS))) : a < r.KEY - .3 ? I(this.punchPalmPose(a, 1), this.armsCrossedPose(a), z(G(a, r.LASERS + .3, r.LASERS + .6))) : a < r.KEY + .15 ? I(this.armsCrossedPose(a), this.throwPose(a, 0), R(G(a, r.KEY - .3, r.KEY))) : a < r.TURN ? this.throwPose(a, R(G(a, r.KEY + .1, r.KEY + .22))) : a < r.CHARGE ? this.turnPose(a, R(G(a, r.TURN, r.TURN + .2))) : a < r.BLAST + .4 ? I(this.turnPose(a, 1), this.chargePose(a), R(G(a, r.CHARGE, r.CHARGE + .25))) : I(this.chargePose(a), this.armsCrossedPose(a), z(G(a, r.BLAST + .4, r.BLAST + .9))), this.blown) this.targetPose = null, s.update(et(), o.x);else {
      let e = d > 0 ? Math.sin(a * 55) * .12 * d : 0,
        n = this.splashed ? Math.max(0, 1 - (a - r.SPLASH - .35) * 2.5) : 0,
        i = F(Kl(a, s.char.id), {
          spineF: -.15 + e,
          spineS: e,
          headF: -.2 + e,
          lShF: 1.2 + e * 3,
          lShO: .9,
          lEl: .5,
          lHand: 1,
          rShF: 1.2 - e * 3,
          rShO: .9,
          rEl: .5,
          rHand: 1
        }),
        o = a < r.LASERS ? Kl(a, s.char.id) : I(Kl(a, s.char.id), i, R(G(a, r.LASERS, r.LASERS + .4)));
      this.targetPose = n > 0 ? F(o, {
        spineF: -.4 * n,
        headF: -.35 * n,
        lShF: 2.2 * n,
        rShF: 2.2 * n,
        lEl: 1.6 * n,
        rEl: 1.6 * n
      }) : o, this.settleTarget(t);
    }
    this.stepCamera(a), a >= r.END && (o.y = 0, this.done = !0);
  }
  stepPainting(t, n) {
    let r = this.d,
      i = e,
      a = r.target,
      o = e => Zg(t, n, e),
      s = R(G(t, i.EASEL, i.EASEL + .3)),
      c = z(G(t, i.FRAME + .4, i.FRAME + 1));
    this.easel.position.y = -2.2 * (1 - s) - 2.2 * c, this.easel.visible = s > 0 && c < 1, o(i.EASEL) && (r.audio.thud(), r.fx.dust(this.v1.set(this.easelX, .05, .75), .6));
    let l = G(t, i.PAINT, i.REVEAL),
      u = Math.floor(l * 20);
    if (u !== this.painted && this.canvasEl && this.canvasTex) {
      this.painted = u;
      let e = this.canvasEl.getContext(`2d`);
      e && d_(e, u / 20), this.canvasTex.needsUpdate = !0;
    }
    (o(i.PAINT) || l > 0 && l < 1 && Math.floor(l * 5) !== Math.floor(G(n, i.PAINT, i.REVEAL) * 5)) && r.audio.sfx(`brush_stroke`, .9, .85 + Math.random() * .3);
    let d = t > i.EASEL && t < i.SPLASH + .35;
    if (this.brush.visible = d, this.palette.visible = d, d) {
      r.casterRig.handWorld(`r`, this.v1), this.brush.position.copy(this.v1), this.canvasFace.getWorldPosition(this.v2), t > i.REVEAL && this.v2.set(a.x, 1.2, 0), this.v3.subVectors(this.v2, this.v1).normalize(), this.brush.quaternion.setFromUnitVectors(u_, this.v3), r.casterRig.handWorld(`l`, this.v2), this.palette.position.copy(this.v2);
      let e = t > i.REVEAL ? c_ : l < .25 ? l_[0] : l < .42 ? 3877408 : l < .94 ? 1315860 : l_[0];
      this.bristleMat.color.setHex(e), l > 0 && l < 1 && Math.random() < .35 && (this.v2.copy(this.v1).addScaledVector(this.v3, .15), r.fx.particles.emit(this.v2, {
        count: 1,
        speed: .8,
        color: e,
        life: .4,
        size: .05,
        gravity: 6,
        drag: 1
      }));
    }
    if (o(i.REVEAL) && (r.audio.stampSlam(), r.flash(`rgba(255,220,150,0.35)`, 120), r.popup(`MASTERPIECE!`, this.v1.set(this.easelX, 2.2, .9), `#ffc93a`)), o(i.SPLASH)) {
      r.audio.whoosh(), r.casterRig.handWorld(`r`, this.v1);
      let e = .35,
        t = Math.round(9 * Math.max(.6, W));
      for (let n = 0; n < t; n++) {
        let t = new C(this.blobGeo, this.paintMats[n % this.paintMats.length]);
        t.scale.setScalar(.06 + Math.random() * .06), t.position.copy(this.v1), this.v2.set(a.x + (Math.random() - .5) * .4, 1.1 + Math.random() * .5, (Math.random() - .5) * .3);
        let r = new O().subVectors(this.v2, this.v1).multiplyScalar(1 / e);
        r.y += 4.9 * e, this.debris.add(t, r, new O(6, 6, 6), e + .02 * n, 9.8, !1);
      }
    }
    if (o(i.SPLASH + .35)) {
      this.splashed = !0, r.audio.sfx(`paint_splash`, 1), r.cam.shake(.2, .2);
      for (let [e, t] of l_.entries()) r.fx.particles.emit(this.v1.set(a.x, 1.1 + e * .2, .2), {
        count: Math.round(28 * W),
        speed: 4,
        color: t,
        life: .6,
        size: .12,
        gravity: 9,
        drag: 1.2
      });
      r.popup(`SPLAT!`, this.v1.set(a.x, 2, .3), `#f4b400`);
    }
    for (let [e, n] of this.splats.entries()) Qg(n, .9 * R(G(t, i.SPLASH + .38 + e * .03, i.SPLASH + .6 + e * .03)) * (1 - G(t, i.CLEAR, i.END - .2)));
    if (t >= i.FRAME - .3 && !this.blown) {
      let e = G(t, i.FRAME - .3, i.FRAME),
        n = Math.max(0, t - i.FRAME);
      this.frame.visible = !0, this.frame.position.set(this.cx, 8 * (1 - e * e) + (n > 0 ? .14 * Math.abs(Math.sin(n * 14)) * Math.exp(-n * 8) : 0), 1.2);
    }
    o(i.FRAME) && (r.audio.sfx(`frame_slam`, 1), r.audio.thud(), r.cam.shake(.45, .4), r.fx.dust(this.v1.set(this.cx, .05, 1.2), 1.4), r.flash(`rgba(255,210,120,0.4)`, 140), r.popup(`FRAMED!`, this.v1.set(this.cx, 3.9, 1.3), `#ffc93a`), r.arena.cheer(.8));
  }
  stepArcs(e, t, n) {
    let r = this.d,
      i = n > .05 && !this.blown;
    this.arcClock -= t;
    let a = this.arcClock <= 0;
    a && (this.arcClock = .06);
    let o = this.v3.set(r.target.x, 1.2, 0);
    for (let [t, r] of this.arcs.entries()) {
      let s = i && n > t / this.arcs.length * .8;
      for (let e of r.segs) e.visible = s;
      if (s) {
        if (a) {
          let n = this.bars[(t * 3 + Math.floor(e * 10)) % this.bars.length],
            i = r.pts[0].set(n.x, .5 + Math.random() * 2.3, n.z),
            a = r.pts.length - 1;
          for (let e = 1; e <= a; e++) {
            let t = e / a;
            r.pts[e].lerpVectors(i, o, t), e < a && r.pts[e].add(this.v1.set((Math.random() - .5) * .35, (Math.random() - .5) * .35, (Math.random() - .5) * .35));
          }
        }
        for (let e = 0; e < r.segs.length; e++) n_(r.segs[e], r.pts[e], r.pts[e + 1], .012 + .01 * n, this.v2);
      }
    }
  }
  parryOpen() {
    let t = e;
    return !this.parried && this.t >= t.FRAME - t.PARRY_EARLY && this.t <= t.FRAME + t.PARRY_LATE;
  }
  parry() {
    if (this.parried) return;
    super.parry(), this.parriedAt = this.t;
    let e = this.d;
    this.frame.visible = !1;
    for (let e of this.frame.children) {
      let t = new C(e.geometry, e.material);
      t.position.copy(e.position).add(this.frame.position);
      let n = new O(e.position.x, e.position.y - 1.5, 1).normalize();
      this.debris.add(t, new O(n.x * 7, 4 + n.y * 4 + Math.random() * 3, 3 + Math.random() * 3), new O(Math.random() * 6, Math.random() * 6, Math.random() * 6), 1.4);
    }
    let t = this.v1.set(e.target.x, 1.6, .6);
    e.fx.particles.emit(t, {
      count: Math.round(90 * W),
      speed: 8,
      color: 16765803,
      life: .7,
      size: .14,
      gravity: 6,
      drag: 1.4
    }), e.fx.shockwave(t, 16765803, .4, 1.2, !0), e.audio.sfx(`frame_slam`, 1, 1.25), e.audio.stampSlam(), e.flash(`rgba(255,236,170,0.9)`, 220), e.cam.shake(.5, .45), e.popup(`PARRIED!`, this.v2.set(e.target.x, 3, .6), `#ffd36b`), e.speech(`target`, `Frame mein nahi aaunga!`), e.speech(`caster`, `Mera masterpiece!`), e.arena.cheer(1.4);
  }
  stepParried(t, n) {
    let r = this.d,
      i = e;
    this.debris.update(n);
    let a = 1 - z(G(t, this.parriedAt, this.parriedAt + i.PARRY_OUTRO));
    this.sky.set(a, .65 + .33 * a), this.alarm.intensity = 0;
    for (let e of this.beacons) for (let t of [...e.spin.children, e.glow]) Qg(t, 0);
    this.casterPose = Kl(t, r.caster.char.id), this.targetPose = null, r.target.update(et(), r.caster.x), t >= this.parriedAt + i.PARRY_OUTRO && (r.caster.y = 0, this.done = !0);
  }
  blowOut() {
    let e = this.d,
      t = e.target;
    this.blown = !0;
    for (let e of this.arcs) for (let t of e.segs) t.visible = !1;
    this.lock.visible = !1, this.key.visible = !1;
    for (let e of this.bars) {
      e.m.visible = !1;
      let t = new C(e.m.geometry, this.barMat);
      t.position.set(e.x, .2, e.z);
      let n = new O(e.x - this.cx, 0, e.z).normalize();
      this.debris.add(t, new O(n.x * (5 + Math.random() * 3), 5 + Math.random() * 4, n.z * (4 + Math.random() * 3)), new O(Math.random() * 6, Math.random() * 4, Math.random() * 6), 1.7);
    }
    this.ring.visible = !1;
    let n = new C(this.ring.geometry, this.barMat);
    n.position.copy(this.ring.position), n.rotation.copy(this.ring.rotation), this.debris.add(n, new O(0, 9, .5), new O(3, 0, 2), 1.6), this.frame.visible = !1;
    for (let e of this.frame.children) {
      let t = new C(e.geometry, e.material);
      t.position.copy(e.position).add(this.frame.position);
      let n = new O(e.position.x, e.position.y - 1.5, 1).normalize();
      this.debris.add(t, new O(n.x * 6, 3 + n.y * 4 + Math.random() * 3, 3 + Math.random() * 3), new O(Math.random() * 5, Math.random() * 5, Math.random() * 5), 1.6);
    }
    e.audio.sfx(`frame_slam`, .9, .8), e.audio.sfx(`big_blast`, 1);
    let r = this.v1.set(this.cx, 1.2, 0);
    e.fx.particles.emit(r, {
      count: Math.round(170 * W),
      speed: 10,
      color: 16738874,
      life: .8,
      size: .16,
      gravity: 5,
      drag: 1.6
    }), e.fx.particles.emit(r, {
      count: Math.round(60 * W),
      speed: 6,
      color: 16777215,
      life: .5,
      size: .12,
      drag: 2
    }), e.fx.particles.emit(r, {
      count: Math.round(25 * W),
      speed: 2.5,
      color: 3814454,
      life: 2,
      size: 1.6,
      drag: 1.4,
      gravity: -.8,
      jitter: .5
    }), e.fx.shockwave(r, 16726586, .45, 1.3, !0), e.fx.shockwave(this.v2.set(this.cx, .05, 0), 16732208, .9, 2.6), this.landSuperHit(t.hp, this.dir, 5, 8), e.flash(`rgba(255,90,90,0.95)`, 300), e.cam.shake(.7, .7), e.audio.boom(), e.audio.thunder(), e.popup(`OVERLOAD!`, this.v2.set(this.cx, 3.1, .3), `#ff4a4a`), e.arena.cheer(1.5);
  }
  stepCamera(t) {
    let n = this.d,
      r = e,
      i = n.caster,
      a = this.dir,
      o = (i.x + this.cx) / 2,
      s = this.v1,
      c = this.v2;
    if (t < r.REVEAL) s.set(this.easelX + a * .5, 1.45, 3.4), c.set(this.easelX - a * .35, 1.15, .4), n.cam.set(s, c, t < .2 ? 10 : 3, 42);else if (t < r.SPLASH + .12) s.set(this.easelX - a * .1, 1.25, 2.6), c.set(this.easelX, 1.12, .75), n.cam.set(s, c, 4, 40);else if (t < r.LASERS) s.set(o + a * .6, 1.9, 7.6), c.set(this.cx - a * .3, 1.4, 0), n.cam.set(s, c, 3, 48);else if (t < r.BARS - .1) {
      let e = .5 + (t - r.LASERS) * .5;
      s.set(this.cx + Math.sin(e) * 4.2, 1.9, Math.cos(e) * 4.2), c.set(this.cx, 1.1, 0), n.cam.set(s, c, 3, 46);
    } else if (t < r.KEY) s.set(this.cx - a * 1.2, .5, 4.6), c.set(this.cx, 2.4, 0), n.cam.set(s, c, 3, 52);else if (t < r.CHARGE) s.set(o, 1.7, 6.2), c.set(o, 1.25, .4), n.cam.set(s, c, 3, 46);else if (t < r.BLAST) {
      let e = G(t, r.CHARGE, r.BLAST);
      s.set(this.cx - a * .8, 1.6, 4.4 - e * 1.2), c.set(this.cx, 1.3, 0), n.cam.set(s, c, 3, 44 - e * 4);
    } else s.set(o, 2.4, 8.4), c.set(o, 1.2, 0), n.cam.set(s, c, 2.5, 48);
  }
  dispose() {
    let e = this.d;
    this.sky.dispose(), this.debris.clear(), e.scene.remove(this.root), t_(this.root), this.blobGeo.dispose(), this.canvasTex?.dispose();
  }
};
k(p_, `EASEL`, .1), k(p_, `PAINT`, .3), k(p_, `REVEAL`, 1.05), k(p_, `SPLASH`, 1.25), k(p_, `FRAME`, 1.6), k(p_, `LASERS`, 2.05), k(p_, `BARS`, 3.3), k(p_, `SEAL`, 4), k(p_, `KEY`, 4.35), k(p_, `TURN`, 5.2), k(p_, `CHARGE`, 5.55), k(p_, `BLAST`, 7), k(p_, `CLEAR`, 7.6), k(p_, `END`, 9.1), k(p_, `PARRY_EARLY`, .08), k(p_, `PARRY_LATE`, .07), k(p_, `PARRY_OUTRO`, .9);
var m_ = 16764730;
function h_() {
  let e = new w(.5, 36, 22),
    t = e.attributes.position,
    n = new O(),
    r = new Float32Array(t.count * 3),
    i = new Xe(14464124),
    a = new Xe(15519898),
    o = new Xe(12094293),
    s = new Xe();
  for (let e = 0; e < t.count; e++) {
    n.fromBufferAttribute(t, e);
    let c = 1 + .045 * Math.sin(n.x * 5 + 1) * Math.cos(n.z * 4) + .03 * Math.sin(n.y * 6 + n.x * 2.5);
    n.set(n.x * 1.42, n.y * .8, n.z * .92).multiplyScalar(c), n.y < -.26 && (n.y = -.26 + (n.y + .26) * .45), t.setXYZ(e, n.x, n.y, n.z);
    let l = .5 + .5 * Math.sin(n.x * 7 + n.z * 5) * Math.cos(n.y * 9);
    s.copy(i).lerp(a, l * .45);
    let u = Math.sin(e * 12.9898) * 43758.5453;
    u - Math.floor(u) > .93 && s.lerp(o, .6), r[e * 3] = s.r, r[e * 3 + 1] = s.g, r[e * 3 + 2] = s.b;
  }
  return e.setAttribute(`color`, new Ee(r, 3)), e.computeVertexNormals(), e;
}
function g_(e) {
  let t = new x(),
    n = new C(e, new E({
      vertexColors: !0,
      roughness: .85,
      metalness: 0
    }));
  n.castShadow = !0, t.add(n);
  let r = e.attributes.position,
    i = e.attributes.normal,
    a = new E({
      color: 11042892,
      roughness: 1
    }),
    o = new w(.035, 8, 6),
    s = new E({
      color: 15327928,
      roughness: .8
    }),
    c = new ie(.018, .07, 6),
    l = new O(),
    u = new O(),
    d = new O(0, 1, 0);
  return [.11, .27, .36, .52, .64, .78, .9].forEach((e, t) => {
    let f = Math.floor(e * r.count);
    if (l.fromBufferAttribute(r, f), l.y < -.2) return;
    u.fromBufferAttribute(i, f);
    let p = new C(o, a);
    if (p.position.copy(l).addScaledVector(u, -.012), p.quaternion.setFromUnitVectors(d, u), p.scale.set(1, .3, 1), n.add(p), t === 1 || t === 4) {
      let e = new C(c, s);
      e.position.copy(l).addScaledVector(u, .03), e.quaternion.setFromUnitVectors(d, u), n.add(e);
    }
  }), {
    root: t,
    body: n
  };
}
function __() {
  let e = new T(.62, .22, .32),
    t = e.attributes.position;
  for (let e = 0; e < t.count; e++) t.getY(e) > 0 && t.setXYZ(e, t.getX(e) * .78, t.getY(e), t.getZ(e) * .72);
  return e.computeVertexNormals(), e;
}
function v_(e) {
  let t = new x(),
    n = new E({
      color: 16762170,
      emissive: 9067008,
      emissiveIntensity: .45,
      metalness: 1,
      roughness: .2
    }),
    r = new E({
      color: 16764746,
      emissive: 9067008,
      emissiveIntensity: .5,
      metalness: 1,
      roughness: .3,
      flatShading: !0
    }),
    i = __(),
    a = new m(.2, 0),
    o = [];
  return [[-.38, .11, .05, !0], [0, .11, .12, !0], [.38, .11, 0, !0], [-.19, .33, .07, !0], [.2, .33, .06, !0], [-.72, .16, .25, !1], [.7, .16, .3, !1], [.02, .5, .1, !1]].forEach(([s, c, l, u], d) => {
    let f = new C(u ? i : a, u ? n : r);
    f.castShadow = !0, u || f.scale.set(1.4, 1.1, 1.2), f.visible = !1, t.add(f), o.push({
      mesh: f,
      delay: d * .09,
      end: new O(e + s, c, l),
      spin: new O(6 + Math.random() * 6, 4 + Math.random() * 5, 3 + Math.random() * 4),
      rest: new je(0, (Math.random() - .5) * .5, 0)
    });
  }), {
    root: t,
    pieces: o
  };
}
function y_() {
  if (typeof document > `u`) return null;
  let e = document.createElement(`canvas`);
  e.width = 512, e.height = 160;
  let t = e.getContext(`2d`);
  if (!t) return null;
  t.fillStyle = `#16120a`, t.fillRect(0, 0, 512, 160), t.strokeStyle = `#ffcf3a`, t.lineWidth = 10, t.strokeRect(8, 8, 496, 144), t.font = `bold 64px Impact, "Arial Black", sans-serif`, t.textAlign = `center`, t.textBaseline = `middle`, t.fillStyle = `#c98a45`, t.fillText(`ALOO`, 130, 82), t.fillStyle = `#ffffff`, t.fillText(`→`, 256, 78), t.fillStyle = `#ffd84a`, t.fillText(`SONA`, 385, 82);
  let n = new fe(e);
  return n.colorSpace = Le, n;
}
function b_(e, t) {
  let n = new x(),
    r = new C(new D(e, e, .05, 20), t);
  r.rotation.x = Math.PI / 2, n.add(r);
  let i = new T(.07, .08, .05),
    a = Math.round(e * 40);
  for (let r = 0; r < a; r++) {
    let o = r / a * Math.PI * 2,
      s = new C(i, t);
    s.position.set(Math.cos(o) * (e + .03), Math.sin(o) * (e + .03), 0), s.rotation.z = o, n.add(s);
  }
  return n;
}
function x_(e) {
  let t = new x(),
    n = new x();
  t.add(n);
  let r = new E({
      color: 4608094,
      metalness: .75,
      roughness: .35
    }),
    i = new E({
      color: 2303790,
      metalness: .6,
      roughness: .5
    }),
    a = new E({
      color: 16762938,
      emissive: 8014336,
      emissiveIntensity: .35,
      metalness: .9,
      roughness: .25
    }),
    o = (e, t, r, i, a, o, s = 0) => {
      let c = new C(new T(e, t, r), i);
      return c.position.set(a, o, s), c.castShadow = !0, n.add(c), c;
    };
  o(1.25, .18, .9, i, 0, .09), o(1.05, 1, .75, r, 0, .68), o(1.09, .07, .79, a, 0, .22), o(1.09, .07, .79, a, 0, 1.16);
  let s = new w(.025, 6, 4);
  for (let e of [-.46, .46]) for (let t of [.32, .6, .88, 1.06]) {
    let r = new C(s, a);
    r.position.set(e, t, .38), n.add(r);
  }
  let l = new C(new D(.42, .16, .42, 20, 1, !0), new E({
    color: 6976900,
    metalness: .8,
    roughness: .3,
    side: 2
  }));
  l.position.set(-e * .12, 1.42, 0), n.add(l);
  let u = new C(new pe(.42, .03, 8, 28), a);
  u.rotation.x = Math.PI / 2, u.position.set(-e * .12, 1.63, 0), n.add(u);
  let d = new C(new D(.07, .09, .55, 10), i);
  d.position.set(e * .36, 1.45, -.18), n.add(d);
  let f = o(.5, .08, .42, a, e * .7, .42);
  f.rotation.z = e * -.45;
  let p = new h({
      color: 4063098
    }),
    m = new C(new ge(.17, 28), p);
  m.position.set(-.18, .72, .38), n.add(m);
  let g = new C(new pe(.18, .025, 8, 28), a);
  g.position.copy(m.position), n.add(g);
  let _ = [b_(.16, a), b_(.1, i)];
  _[0].position.set(.22, .76, .4), _[1].position.set(.37, .52, .4), n.add(..._);
  let v = y_(),
    y = new C(new S(.9, .28), new h({
      map: v,
      color: v ? 16777215 : 1446410
    }));
  y.position.set(0, .36, .385), n.add(y);
  let b = [16726831, 16756736].map((e, t) => {
      let r = new h({
          color: e
        }),
        i = new C(new w(.05, 10, 8), r);
      return i.position.set(t === 0 ? -.45 : .45, 1.24, .3), n.add(i), r;
    }),
    ee = new c(8257434, 0, 5, 2);
  ee.position.set(0, .8, .8), t.add(ee);
  let te = M(8257434, 1.4, 0);
  return te.position.copy(m.position).setZ(.45), n.add(te), {
    root: t,
    body: n,
    gears: _,
    window: p,
    lamps: b,
    light: ee,
    glow: te,
    hopperTop: new O(-e * .12, 1.7, 0),
    chimneyTop: new O(e * .36, 1.78, -.18),
    chuteMouth: new O(e * .98, .3, 0)
  };
}
var S_ = class e extends ou {
  constructor(e) {
    super(e), k(this, `root`, new x()), k(this, `potato`, void 0), k(this, `gold`, void 0), k(this, `goldGlow`, void 0), k(this, `machine`, void 0), k(this, `machinePos`, new O()), k(this, `alooHome`, new O()), k(this, `tossFrom`, new O()), k(this, `bolt`, void 0), k(this, `gearSpin`, 0);
    let t = e.caster,
      n = e.target,
      r = t.facing;
    e.scene.add(this.root);
    let i = h_();
    this.potato = g_(i), this.potato.root.visible = !1, this.gold = v_(n.x), this.goldGlow = M(16767072, 2.6, 0), this.goldGlow.position.set(n.x, .35, .2), this.goldGlow.visible = !1, this.gold.root.add(this.goldGlow), this.root.add(this.potato.root, this.gold.root);
    let a = Math.abs(n.x - t.x);
    this.machinePos.set(t.x + r * Math.min(1.5, Math.max(.8, a * .45)), 0, -.9), this.machine = x_(r), this.machine.root.position.copy(this.machinePos).setY(-2), this.machine.root.visible = !1, this.root.add(this.machine.root), this.alooHome.set(n.x, .42, .1), this.bolt = new C(new D(.035, .035, 1, 6, 1, !0), new h({
      color: 12579071,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1
    })), this.root.add(this.bolt), e.audio.whoosh();
  }
  pointPose(e) {
    return F(V(e, `rahul`), {
      spineT: -.15,
      headT: -.05,
      rShF: 1.55,
      rShO: .05,
      rEl: .05,
      rHand: 0,
      lShF: .25,
      lEl: .5
    });
  }
  catchPose(e) {
    return F(V(e, `rahul`), {
      spineF: .08,
      rShF: 1.05,
      rShO: .15,
      rEl: .95,
      rHand: 1,
      lShF: 1,
      lShO: .15,
      lEl: .95,
      lHand: 1
    });
  }
  windupPose(e) {
    return F(V(e, `rahul`), {
      spineT: .3,
      spineF: -.12,
      headT: -.15,
      rShF: 2.75,
      rShO: .35,
      rEl: .65,
      rHand: 1,
      lShF: 1,
      lShO: .2,
      lEl: .4
    });
  }
  throwPose(e) {
    return F(V(e, `rahul`), {
      spineT: -.25,
      spineF: .2,
      rShF: 1.35,
      rShO: .05,
      rEl: .1,
      rHand: 1,
      lShF: .5,
      lEl: .6
    });
  }
  presentPose(e) {
    let t = Math.sin(e * 6) * .06;
    return F(V(e, `rahul`), {
      headF: -.12,
      spineF: -.05,
      rShF: 1.15 + t,
      rShO: 1.05,
      rEl: .3,
      rHand: 1,
      lShF: 1.15 - t,
      lShO: 1.05,
      lEl: .3,
      lHand: 1
    });
  }
  step(t) {
    let n = this.d,
      r = e,
      i = this.t;
    this.advance(t, 0);
    let a = this.t,
      o = n.caster,
      s = n.target,
      c = o.facing,
      l = e => a >= e && i < e;
    this.casterPose = a < r.ZAP + .3 ? I(V(a, `rahul`), this.pointPose(a), R(a / .35)) : a < r.PICK ? I(this.pointPose(a), this.presentPose(a), z((a - r.ZAP - .3) / .4)) : a < r.WINDUP ? I(this.presentPose(a), this.catchPose(a), R((a - r.PICK) / .3)) : a < r.TOSS ? I(this.catchPose(a), this.windupPose(a), R((a - r.WINDUP) / .22)) : a < r.IN ? I(this.windupPose(a), this.throwPose(a), R((a - r.TOSS) / .15)) : a < r.END - .6 ? I(this.throwPose(a), this.presentPose(a), z((a - r.IN) / .5)) : I(this.presentPose(a), V(a, `rahul`), z((a - (r.END - .6)) / .5)), l(.15) && n.speech(`caster`, `Ek aisi machine lagaunga...`), l(r.TOSS - .1) && n.speech(`caster`, `Is side se aloo ghusega...`), l(r.IN + .9) && n.speech(`caster`, `...us side se SONA niklega!`), this.stepBolt(a), l(r.ZAP) && (n.audio.eyeZing(), n.flash(`rgba(190,240,255,0.35)`, 120)), l(r.ALOO) && (n.targetRig.root.visible = !1, this.targetPose = null, this.potato.root.visible = !0, this.potato.root.position.copy(this.alooHome), this.puff(this.v1.set(s.x, .8, .1), 12159570), n.popup(`ALOO!`, this.v1.set(s.x, 1.6, .3), `#e0a060`), n.audio.plop(), n.arena.cheer(1.2)), this.stepPotato(a, i, c), this.stepMachine(a, i, t, c), this.stepGold(a, i, t), l(r.BACK) && (this.gold.root.visible = !1, this.puff(this.v1.set(s.x, .7, .1), m_, 90), n.targetRig.root.visible = !0, this.landSuperHit(s.hp, c, 3, 6), this.layFlat(), n.audio.poof(), n.audio.thud(), n.cam.shake(.3, .4), n.arena.cheer(1.5)), a >= r.BACK && (this.targetPose = Ul(a, Math.max(0, .06 - (a - r.BACK) * .06))), this.stepCamera(a), a >= r.END && (o.y = 0, this.done = !0);
  }
  stepBolt(t) {
    let {
        ZAP: n,
        ALOO: r
      } = e,
      i = this.bolt.material;
    if (t < n || t > r) {
      i.opacity = 0;
      return;
    }
    let a = this.d.casterRig.handWorld(`r`, this.v1),
      o = this.targetChest(this.v2);
    this.bolt.position.copy(a).add(o).multiplyScalar(.5), this.bolt.scale.set(1, a.distanceTo(o), 1), this.bolt.quaternion.setFromUnitVectors(this.v3.set(0, 1, 0), o.clone().sub(a).normalize()), i.opacity = Math.random() < .75 ? .95 : .25, Math.random() < .6 && this.d.fx.particles.emit(o, {
      count: 4,
      speed: 2.2,
      color: 12579071,
      life: .25,
      size: .16,
      drag: 4,
      jitter: .25
    });
  }
  stepPotato(t, n, r) {
    let i = e,
      a = this.potato.root;
    if (!a.visible) return;
    let o = this.d;
    if (t < i.PICK) {
      let e = R(L((t - i.ALOO) / .25)),
        n = 1 + Math.sin((t - i.ALOO) * 26) * Math.exp(-(t - i.ALOO) * 5) * .25;
      a.scale.set(e * n, e / n, e), a.position.copy(this.alooHome), a.rotation.set(0, r > 0 ? -.4 : .4, Math.sin(t * 18) * .08);
    } else if (t < i.TOSS) {
      let e = z(L((t - i.PICK) / .6)),
        n = o.casterRig.handWorld(`r`, this.v1);
      a.position.lerpVectors(this.alooHome, n, e), a.position.y += Math.sin(e * Math.PI) * .7, a.scale.setScalar(1 - e * .6), a.rotation.y += .25, e >= 1 && this.tossFrom.copy(n), Math.random() < .3 && o.fx.particles.emit(a.position, {
        count: 1,
        speed: .4,
        color: 16771488,
        life: .4,
        size: .12,
        drag: 2
      });
    } else if (t < i.IN) {
      let e = L((t - i.TOSS) / (i.IN - i.TOSS)),
        r = this.v2.copy(this.machine.hopperTop).add(this.machinePos);
      a.position.lerpVectors(this.tossFrom, r, e), a.position.y += Math.sin(e * Math.PI) * 1.1, a.rotation.x += .35, a.rotation.z += .2, a.scale.setScalar(.4 - e * .12), t >= i.TOSS && n < i.TOSS && o.audio.whoosh();
    } else n < i.IN && (a.visible = !1, o.audio.plop(), o.popup(`GULP!`, this.v1.copy(this.machine.hopperTop).add(this.machinePos).setY(2.2), `#ffffff`));
  }
  stepMachine(t, n, r, i) {
    let a = e,
      o = this.d,
      s = this.machine,
      c = e => t >= e && n < e;
    if (c(a.RISE) && (s.root.visible = !0, this.puff(this.v1.copy(this.machinePos).setY(.3), 10132128, 70), o.fx.dust(this.v1.copy(this.machinePos).setY(.05), 2), o.audio.horn(.32), o.audio.startSuperBed(a.OUT - a.RISE, `tariff`), o.cam.shake(.18, .35)), !s.root.visible) return;
    let l = t < a.RISE + .55 ? R((t - a.RISE) / .55) * 1.06 - Math.max(0, (t - a.RISE - .4) / .15) * .06 : 1,
      u = t > a.END - .8 ? z((t - (a.END - .8)) / .7) : 0,
      d = t >= a.IN && t < a.OUT + .2,
      f = d ? L((t - a.IN) / (a.OUT - a.IN)) : 0,
      p = d ? .012 + f * .03 : 0;
    s.root.position.set(this.machinePos.x + (Math.random() - .5) * p, -2 + 2 * Math.min(1, l) - u * 2.2, this.machinePos.z + (Math.random() - .5) * p), s.body.rotation.z = d ? Math.sin(t * 40) * .015 * (.4 + f) : 0, this.gearSpin += r * (d ? 4 + f * 18 : 1.2), s.gears[0].rotation.z = this.gearSpin, s.gears[1].rotation.z = -this.gearSpin * 1.6;
    let m = d ? Math.floor(t * (6 + f * 10)) % 2 : Math.floor(t * 2) % 2;
    s.lamps[0].color.setHex(m ? 16726831 : 4198412), s.lamps[1].color.setHex(m ? 3811840 : 16756736), s.window.color.lerpColors(new Xe(4063098), new Xe(m_), t >= a.OUT ? 1 : f), s.light.color.copy(s.window.color), s.light.intensity = (d ? 1.2 + f * 2.5 + Math.random() * .6 : t >= a.OUT ? Math.max(0, 2.5 - (t - a.OUT) * 2) : .6) * (1 - u), s.glow.material.color.copy(s.window.color), s.glow.material.opacity = (d ? .35 + f * .5 : .25) * (1 - u);
    let h = this.v1.copy(s.chimneyTop).add(s.root.position);
    if (Math.random() < (d ? .8 : .2) && o.fx.particles.emit(h, {
      count: d ? 3 : 1,
      speed: .8,
      color: 13619151,
      life: 1.1,
      size: .35,
      gravity: -1.4,
      drag: 1.5,
      jitter: .05
    }), d && Math.random() < .25 + f * .4) {
      let e = this.v2.set(this.machinePos.x + (Math.random() - .5) * 1, 1 + Math.random() * .3, this.machinePos.z + .4);
      o.fx.particles.emit(e, {
        count: 3,
        speed: 2.6,
        color: 16756784,
        life: .35,
        size: .1,
        gravity: 6,
        drag: 1,
        jitter: .1
      });
    }
    c(a.IN) && (o.audio.startEngine(), o.audio.drumroll(a.OUT - a.IN)), d && o.audio.setEngine(.5 + f * .5, f), c(a.OUT + .3) && o.audio.stopEngine(.4), c(a.OUT - .5) && o.popup(`PROCESSING...`, this.v1.copy(this.machinePos).setY(2.3), `#7dff9a`), c(a.END - .8) && (this.puff(this.v1.copy(this.machinePos).setY(.3), 10132128, 40), o.audio.poof());
  }
  stepGold(t, n, r) {
    let i = e,
      a = this.d;
    if (t < i.OUT || !this.gold.root.visible) return;
    let o = this.v1.copy(this.machine.chuteMouth).add(this.machinePos);
    o.z = .1, n < i.OUT && (a.audio.superRelease(`tariff`), a.audio.kaching(1), a.audio.coins(16), a.flash(`rgba(255,215,90,0.75)`, 260), a.cam.shake(.35, .5), a.fx.particles.emit(o, {
      count: 70,
      speed: 4.5,
      color: m_,
      life: .9,
      size: .22,
      gravity: 7,
      drag: 1.2,
      jitter: .15
    }), a.fx.particles.emit(o, {
      count: 25,
      speed: 2.5,
      color: 16777215,
      life: .5,
      size: .14,
      drag: 3
    }), a.popup(`SONA!`, this.v2.copy(o).setY(1.9), `#ffd84a`), a.arena.cheer(2));
    let s = i.LAND - i.OUT,
      c = 0;
    for (let e of this.gold.pieces) {
      let n = e.mesh,
        l = (t - i.OUT - e.delay) / s;
      if (!(l < 0)) {
        if (n.visible || (n.visible = !0, a.fx.particles.emit(o, {
          count: 10,
          speed: 3,
          color: m_,
          life: .5,
          size: .16,
          gravity: 5,
          drag: 1.5
        })), l < 1) n.position.lerpVectors(o, e.end, l), n.position.y += Math.sin(l * Math.PI) * (1.2 + e.delay * 2), n.rotation.x += r * e.spin.x, n.rotation.y += r * e.spin.y, n.rotation.z += r * e.spin.z, Math.random() < .5 && a.fx.particles.emit(n.position, {
          count: 1,
          speed: .5,
          color: m_,
          life: .4,
          size: .12,
          drag: 2
        });else {
          let t = (l - 1) * s;
          t < r * 1.5 && (a.fx.dust(this.v3.set(e.end.x, .05, e.end.z), .6), e.delay === 0 && a.audio.thud(), e.delay > .3 && e.delay < .4 && a.audio.kaching(.6)), n.position.copy(e.end), n.position.y += Math.abs(Math.sin(t * 11)) * .12 * Math.exp(-t * 6), n.rotation.copy(e.rest), c++;
        }
      }
    }
    if (this.goldGlow.visible = c > 0, this.goldGlow.material.opacity = (.35 + Math.sin(t * 12) * .12) * (c / this.gold.pieces.length), c > 3 && Math.random() < .4) {
      let e = this.gold.pieces[Math.floor(Math.random() * this.gold.pieces.length)];
      a.fx.particles.emit(this.v3.copy(e.end).add(this.v2.set(0, .15, .2)), {
        count: 1,
        speed: .1,
        color: 16777215,
        life: .3,
        size: .2
      });
    }
  }
  puff(e, t, n = 55) {
    let r = this.d;
    r.fx.particles.emit(e, {
      count: n,
      speed: 3,
      color: t,
      life: .7,
      size: .45,
      gravity: -.6,
      drag: 2.6,
      jitter: .4
    }), r.fx.particles.emit(e, {
      count: 12,
      speed: 2.2,
      color: 16777215,
      life: .35,
      size: .2,
      gravity: -.4,
      drag: 3,
      jitter: .3
    }), r.audio.poof();
  }
  stepCamera(t) {
    let n = e,
      r = this.d,
      i = r.caster,
      a = r.target,
      o = i.facing,
      s = this.v1,
      c = this.v2,
      l = (i.x + a.x) / 2,
      u = this.machinePos.x;
    if (t < n.ZAP) s.set(i.x + o * .2, 1.4, 0), c.set(i.x + o * 1.2, 1.5, 2.6), r.cam.set(c, s, t < .15 ? 10 : 4, 38);else if (t < n.RISE) s.set(a.x, .9, 0), c.set(a.x - o * .6, 1.3, 3), r.cam.set(c, s, 4, 40);else if (t < n.PICK) s.set((u + a.x) / 2, .9, -.4), c.set(u + o * .3, .55, 4.4), r.cam.set(c, s, 3, 46);else if (t < n.IN) s.set((i.x + u) / 2, 1.3, -.3), c.set((i.x + u) / 2 - o * .5, 1.9, 4.6), r.cam.set(c, s, 2.6, 42);else if (t < n.OUT) {
      let e = (t - n.IN) / (n.OUT - n.IN),
        a = i.x * .4 + u * .6;
      s.set(a, 1.2, this.machinePos.z * .5), c.set(a + o * .2, 1.55, 4.8 - e * .8), r.cam.set(c, s, 2.4, 42 - e * 3);
    } else t < n.BACK + .2 ? (s.set((u + a.x) / 2, .7, 0), c.set((u + a.x) / 2, 1.3, 4.2), r.cam.set(c, s, 3, 42)) : (s.set(l, .9, 0), c.set(l, 1.9, 6.6), r.cam.set(c, s, 2.5, 42));
  }
  dispose() {
    let e = this.d;
    e.audio.stopSuperBed(.3), e.audio.stopEngine(.2), e.targetRig.root.visible = !0, e.scene.remove(this.root), this.root.traverse(e => {
      let t = e;
      t.geometry && t.geometry.dispose();
    });
  }
};
k(S_, `ZAP`, .75), k(S_, `ALOO`, 1.2), k(S_, `RISE`, 1.5), k(S_, `PICK`, 2.55), k(S_, `WINDUP`, 3.25), k(S_, `TOSS`, 3.55), k(S_, `IN`, 4.1), k(S_, `OUT`, 6.1), k(S_, `LAND`, 6.8), k(S_, `BACK`, 7.6), k(S_, `END`, 8.7);
var C_,
  w_ = 14689839,
  T_ = 16763200,
  E_ = (e, t = .6, n = {}) => new E({
    color: e,
    roughness: t,
    ...n
  }),
  D_ = new O(0, 1, 0),
  O_ = new Map();
function k_(e, t) {
  if (!O_.has(e)) {
    let n = t();
    n && (n.userData.shared = !0), O_.set(e, n);
  }
  return O_.get(e);
}
function A_(e, t, n) {
  if (typeof document > `u`) return null;
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t;
  let i = r.getContext(`2d`);
  if (!i) return null;
  n(i);
  let a = new fe(r);
  return a.colorSpace = Le, a.anisotropy = 4, a;
}
function j_(e, t, n, r, i) {
  e.strokeStyle = `#111`, e.lineWidth = Math.max(3, i * .06), e.lineJoin = `miter`, e.beginPath(), e.moveTo(t, n + i * .6);
  for (let a = 1; a <= 22; a++) {
    let o = t + a / 22 * r,
      s = a % 2 == 1,
      c = (.55 + .45 * Math.sin(a * 1.7)) * i;
    e.lineTo(o, s ? n + i * .6 - c * .9 : n + i * .6 + c * .15);
  }
  e.stroke(), e.beginPath(), e.moveTo(t - r * .02, n + i * .78), e.lineTo(t + r * 1.02, n + i * .72), e.stroke();
}
function M_() {
  return A_(256, 256, e => {
    e.fillStyle = `#b07a3e`, e.fillRect(0, 0, 256, 256);
    for (let t = 0; t < 4; t++) {
      e.fillStyle = t % 2 ? `#a06b33` : `#b98545`, e.fillRect(0, t * 64 + 2, 256, 60);
      for (let n = 0; n < 18; n++) {
        e.strokeStyle = `rgba(70,40,15,0.25)`, e.lineWidth = 1, e.beginPath();
        let n = t * 64 + 6 + Math.random() * 52;
        e.moveTo(0, n), e.bezierCurveTo(80, n + Math.random() * 6 - 3, 170, n + Math.random() * 6 - 3, 256, n), e.stroke();
      }
    }
    e.strokeStyle = `#6e4317`, e.lineWidth = 16, e.strokeRect(8, 8, 240, 240), e.lineWidth = 12, e.beginPath(), e.moveTo(16, 240), e.lineTo(240, 16), e.stroke(), e.save(), e.translate(128, 128), e.rotate(-.12), e.fillStyle = `rgba(200,16,46,0.92)`, e.font = `bold 54px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`TARIFF`, 0, -24), e.font = `bold 64px Impact, sans-serif`, e.fillStyle = `rgba(20,20,20,0.9)`, e.fillText(`50%`, 0, 36), e.restore();
  });
}
function N_(e) {
  return A_(256, 128, t => {
    t.fillStyle = `#d61f2c`, t.beginPath(), t.moveTo(52, 6), t.lineTo(250, 6), t.lineTo(250, 122), t.lineTo(52, 122), t.lineTo(6, 64), t.closePath(), t.fill(), t.strokeStyle = `#fff`, t.lineWidth = 6, t.stroke(), t.fillStyle = `#fff`, t.beginPath(), t.arc(40, 64, 10, 0, Math.PI * 2), t.fill(), t.font = `bold 66px Impact, sans-serif`, t.textAlign = `center`, t.textBaseline = `middle`, t.fillText(e, 152, 68);
  });
}
function P_() {
  return A_(512, 512, e => {
    e.lineWidth = 26;
    for (let t = 0; t < 24; t++) e.strokeStyle = t % 2 ? `#ffffff` : `#e0262f`, e.beginPath(), e.arc(256, 256, 228, t / 24 * Math.PI * 2, (t + 1) / 24 * Math.PI * 2), e.stroke();
    e.strokeStyle = `#2a56d6`, e.lineWidth = 10, e.beginPath(), e.arc(256, 256, 196, 0, Math.PI * 2), e.stroke(), e.fillStyle = `#ffffff`, e.font = `bold 34px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`;
    let t = `TARIFF ★ 50% ★ TARIFF ★ 50% ★ `.split(``);
    t.forEach((n, r) => {
      let i = r / t.length * Math.PI * 2;
      e.save(), e.translate(256 + Math.cos(i) * 160, 256 + Math.sin(i) * 160), e.rotate(i + Math.PI / 2), e.fillText(n, 0, 0), e.restore();
    }), e.strokeStyle = `rgba(255,255,255,0.85)`, e.lineWidth = 6;
    for (let t of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) e.beginPath(), e.moveTo(256 + Math.cos(t) * 40, 256 + Math.sin(t) * 40), e.lineTo(256 + Math.cos(t) * 120, 256 + Math.sin(t) * 120), e.stroke();
  });
}
function F_() {
  return A_(384, 512, e => {
    e.fillStyle = `#1a1a1f`, e.fillRect(0, 0, 384, 512), e.fillStyle = `#f6f0dc`, e.fillRect(20, 20, 344, 472), e.fillStyle = `#1a1a1f`, e.textAlign = `center`, e.font = `bold 30px Georgia, serif`, e.fillText(`EXECUTIVE ORDER`, 192, 78), e.fillStyle = `#c8102e`, e.font = `bold 76px Impact, sans-serif`, e.fillText(`TARIFF`, 192, 176), e.fillStyle = `#1a1a1f`, e.font = `bold 92px Impact, sans-serif`, e.fillText(`50%`, 192, 272), e.strokeStyle = `rgba(0,0,0,0.25)`, e.lineWidth = 2;
    for (let t = 300; t < 360; t += 14) e.beginPath(), e.moveTo(60, t), e.lineTo(324, t), e.stroke();
    j_(e, 70, 370, 250, 90), e.fillStyle = `#d4a019`, e.beginPath();
    for (let t = 0; t < 10; t++) {
      let n = t / 10 * Math.PI * 2 - Math.PI / 2,
        r = t % 2 ? 16 : 36;
      e.lineTo(316 + Math.cos(n) * r, 450 + Math.sin(n) * r);
    }
    e.fill();
  });
}
function I_() {
  return A_(512, 256, e => {
    e.strokeStyle = `rgba(200,16,46,0.9)`, e.lineWidth = 16, e.strokeRect(20, 20, 472, 216), e.fillStyle = `rgba(200,16,46,0.9)`, e.font = `bold 120px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`TARIFFED`, 256, 132), e.globalCompositeOperation = `destination-out`;
    for (let t = 0; t < 260; t++) e.fillStyle = `rgba(0,0,0,${.3 + Math.random() * .7})`, e.beginPath(), e.arc(Math.random() * 512, Math.random() * 256, 1 + Math.random() * 4, 0, Math.PI * 2), e.fill();
  });
}
function L_() {
  return A_(128, 56, e => {
    e.fillStyle = `#7fb27a`, e.fillRect(0, 0, 128, 56), e.strokeStyle = `#2f5e2c`, e.lineWidth = 4, e.strokeRect(4, 4, 120, 48), e.fillStyle = `#2f5e2c`, e.beginPath(), e.ellipse(64, 28, 14, 18, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = `#d9ecd4`, e.font = `bold 22px Georgia, serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`$`, 64, 29), e.fillStyle = `#2f5e2c`, e.font = `bold 16px Georgia, serif`, e.fillText(`100`, 20, 16), e.fillText(`100`, 108, 42);
  });
}
function R_() {
  let e = new x(),
    t = E_(4860434, .45, {
      metalness: .05
    }),
    n = E_(T_, .3, {
      metalness: .85
    }),
    r = new C(new T(.66, .06, 1.25), t);
  r.position.y = .76, e.add(r);
  let i = new C(new T(.58, .7, 1.15), t);
  i.position.y = .38, e.add(i);
  for (let t of [.735, .04]) {
    let r = new C(new T(.62, .03, 1.19), n);
    r.position.y = t, e.add(r);
  }
  let a = new C(new T(.02, .46, .8), E_(5977368, .4));
  a.position.set(.3, .4, 0), e.add(a);
  let o = new Ne();
  for (let e = 0; e < 10; e++) {
    let t = e / 10 * Math.PI * 2 + Math.PI / 2,
      n = e % 2 ? .05 : .12;
    e === 0 ? o.moveTo(Math.cos(t) * n, Math.sin(t) * n) : o.lineTo(Math.cos(t) * n, Math.sin(t) * n);
  }
  let s = new C(new l(o, {
    depth: .02,
    bevelEnabled: !1
  }), n);
  s.rotation.y = Math.PI / 2, s.position.set(.315, .42, 0), e.add(s);
  let c = new C(new pe(.16, .012, 8, 40), n);
  return c.rotation.y = Math.PI / 2, c.position.set(.315, .42, 0), e.add(c), e;
}
function z_() {
  let e = new x(),
    t = new C(new D(.022, .022, .26, 12), E_(T_, .25, {
      metalness: .9
    }));
  t.position.y = -.05, e.add(t);
  let n = new C(new ie(.02, .06, 10), E_(1118481, .5));
  return n.rotation.x = Math.PI, n.position.y = -.21, e.add(n), e;
}
function B_() {
  let e = new x(),
    t = E_(11735583, .55),
    n = E_(T_, .3, {
      metalness: .85
    }),
    r = E_(7027223, .5),
    i = new C(new T(1.5, .14, 1.05), t);
  i.position.y = .07, e.add(i);
  let a = new C(new T(1.62, .36, 1.16), r);
  a.position.y = .32, e.add(a);
  let o = new C(new T(1.66, .06, 1.2), n);
  o.position.y = .46, e.add(o);
  let s = new C(new D(.12, .16, .85, 16), r);
  s.position.y = .92, e.add(s);
  let l = new C(new w(.3, 20, 16), n);
  l.position.y = 1.45, l.scale.set(1, .85, 1), e.add(l);
  let u = k_(`stamp-label`, () => A_(512, 128, e => {
    e.fillStyle = `#f6f0dc`, e.fillRect(0, 0, 512, 128), e.fillStyle = `#c8102e`, e.font = `bold 92px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`TARIFF 50%`, 256, 68);
  }));
  if (u) for (let t of [.585, -.585]) {
    let n = new C(new S(1.2, .26), new E({
      map: u,
      roughness: .6
    }));
    n.position.set(0, .32, t), t < 0 && (n.rotation.y = Math.PI), e.add(n);
  }
  let d = new c(w_, 0, 6, 2);
  return d.position.y = -.3, e.add(d), {
    root: e,
    light: d
  };
}
var V_ = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `desk`, R_()), k(this, `deskPos`, new O()), k(this, `paper`, void 0), k(this, `marker`, z_()), k(this, `folder`, void 0), k(this, `ring`, void 0), k(this, `ringLight`, new c(w_, 0, 5, 2)), k(this, `deskLight`, new c(T_, 0, 4, 2)), k(this, `deskGlow`, void 0), k(this, `keyLight`, new c(16769720, 0, 7, 1.6)), k(this, `stamp`, B_()), k(this, `ink`, void 0), k(this, `crates`, []), k(this, `tags`, []), k(this, `bills`, []), k(this, `chantIdx`, 0), k(this, `nextChant`, e.SHOW_END + .2), k(this, `spawned`, 0), k(this, `stamped`, !1), k(this, `lifted`, !1);
    let n = t.caster.facing;
    t.scene.add(this.root), this.deskPos.set(t.caster.x + n * .62, 0, .12), this.desk.position.copy(this.deskPos).setY(-.9), this.desk.rotation.y = n > 0 ? 0 : Math.PI, this.root.add(this.desk), this.deskGlow = M(T_, 2.2, 0), this.deskGlow.position.copy(this.deskPos).setY(.9), this.deskLight.position.copy(this.deskPos).setY(1.4), this.keyLight.position.set(t.caster.x + n * .9, 2.3, 2), this.root.add(this.deskGlow, this.deskLight, this.keyLight);
    let r = k_(`order`, F_),
      i = new E({
        color: r ? 16777215 : 16183516,
        map: r,
        roughness: .8,
        side: 2
      });
    this.paper = new C(new S(.3, .4), i), this.paper.rotation.x = -Math.PI / 2, this.paper.rotation.z = n > 0 ? Math.PI / 2 : -Math.PI / 2, this.paper.visible = !1, this.desk.add(this.paper), this.paper.position.set(-.08, .795, 0), this.folder = new C(new S(.42, .56), i), this.folder.visible = !1, this.root.add(this.folder), this.marker.visible = !1, this.root.add(this.marker);
    let a = k_(`ring`, P_),
      o = new h({
        color: a ? 16777215 : w_,
        map: a,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        side: 2
      });
    this.ring = new C(new ge(1.15, 48), o), this.ring.rotation.x = -Math.PI / 2, this.ring.position.set(t.target.x, .03, 0), this.ringLight.position.set(t.target.x, .8, .4), this.root.add(this.ring, this.ringLight), this.stamp.root.visible = !1, this.root.add(this.stamp.root);
    let s = k_(`ink`, I_);
    this.ink = new C(new S(1.6, .8), new h({
      color: s ? 16777215 : w_,
      map: s,
      transparent: !0,
      opacity: 0,
      depthWrite: !1
    })), this.ink.rotation.x = -Math.PI / 2, this.ink.visible = !1, this.root.add(this.ink);
    let l = k_(`crate`, M_),
      u = E_(l ? 16777215 : 11565630, .75, {
        map: l
      }),
      d = new T(.42, .42, .42),
      {
        CRATES: f,
        TAGS: p,
        SHOW_END: m,
        STAMP_IN: g
      } = e,
      _ = g + .9 - m;
    for (let e = 0; e < f; e++) {
      let t = new C(d, u);
      t.visible = !1, t.castShadow = !N, this.root.add(t), this.crates.push({
        m: t,
        at: m + e / f * _,
        phase: e * 2.399 % (Math.PI * 2),
        r: 1 + e % 4 * .26,
        h: 2 + e * 7 % 11 * .2,
        spin: new O(Math.random() * 3, Math.random() * 3, Math.random() * 3),
        vel: new O(),
        bounces: 0,
        free: !1
      });
    }
    let v = new S(.36, .18),
      y = [`+50%`, `+25%`, `+100%`, `TAX!`].map(e => {
        let t = k_(`tag:${e}`, () => N_(e));
        return new h({
          color: t ? 16777215 : w_,
          map: t,
          transparent: !0,
          alphaTest: .3,
          side: 2
        });
      });
    for (let e = 0; e < p; e++) {
      let t = new C(v, y[e % y.length]);
      t.visible = !1, this.root.add(t), this.tags.push({
        m: t,
        at: m + .1 + e / p * _,
        phase: e * 1.7 % (Math.PI * 2),
        r: .55 + e % 3 * .3,
        h: 1.8 + e % 5 * .3,
        spin: new O(0, 2 + Math.random() * 3, 0),
        vel: new O(),
        bounces: 0,
        free: !1
      });
    }
    let b = k_(`bill`, L_),
      ee = new h({
        color: b ? 16777215 : 8368762,
        map: b,
        side: 2
      }),
      te = new S(.26, .11);
    for (let e = 0; e < 16; e++) {
      let e = new C(te, ee);
      e.visible = !1, this.root.add(e), this.bills.push({
        m: e,
        at: 0,
        phase: Math.random() * Math.PI * 2,
        r: 0,
        h: 0,
        spin: new O(Math.random() * 4, Math.random() * 4, Math.random() * 4),
        vel: new O(),
        bounces: 0,
        free: !1
      });
    }
    t.audio.startSuperBed(e.STAMP / bt, `tariff`), t.audio.whoosh();
  }
  presentPose(e) {
    return F(V(e, `trump`), {
      rootY: 0,
      ...B(0, .12, -.14),
      hipsT: 0,
      spineT: 0,
      spineF: -.08,
      chestF: -.05,
      headF: -.2,
      headT: .3,
      lShF: .65,
      lShO: .95,
      lShT: .4,
      lEl: .35,
      lHand: 1,
      rShF: .65,
      rShO: .95,
      rShT: .4,
      rEl: .35,
      rHand: 1
    });
  }
  signPose(e) {
    let t = Math.sin(e * 19),
      n = Math.cos(e * 13);
    return F(V(e, `trump`), {
      rootY: -.06,
      ...B(-.06, .2, -.22),
      hipsT: 0,
      spineT: .05,
      spineF: .36,
      headF: .38,
      headT: .1,
      rShF: .95 + t * .07,
      rShO: .18 + n * .12,
      rShT: .1,
      rEl: .85 + t * .08,
      rHand: 0,
      lShF: .78,
      lShO: .3,
      lShT: -.1,
      lEl: .55,
      lHand: 1
    });
  }
  showPose(e) {
    let t = Math.sin(e * 6) * .04;
    return F(V(e, `trump`), {
      rootY: 0,
      ...B(0, .12, -.14),
      hipsT: 0,
      spineT: .15,
      spineF: -.12,
      chestF: -.05,
      headF: -.18,
      headT: .45,
      lShF: 1.75 + t,
      lShO: .12,
      lShT: .45,
      lEl: 1,
      lHand: .3,
      rShF: 1.75 + t,
      rShO: .12,
      rShT: .45,
      rEl: 1,
      rHand: .3
    });
  }
  commandPose(e) {
    let t = Math.sin(e * 7) * .05;
    return F(V(e, `trump`), {
      rootY: -.02,
      ...B(-.02, .16, -.18),
      hipsT: .1,
      spineT: .1,
      spineF: -.14,
      chestF: -.06,
      headF: -.42,
      headT: .3,
      rShF: 2.95 + t,
      rShO: .15,
      rShT: .1,
      rEl: .05,
      rHand: .35,
      lShF: -.15,
      lShO: .55,
      lShT: -.4,
      lEl: 1.75,
      lHand: 0
    });
  }
  chopPose(e, t) {
    return F(this.commandPose(e), {
      rShF: 2.95 - t * 1.85,
      rEl: .05 + t * .1,
      spineF: -.14 + t * .3,
      headF: -.42 + t * .4,
      rootY: -.02 - t * .06
    });
  }
  gloatPose(e) {
    let t = Math.sin(e * 3.4);
    return F(V(e, `trump`), {
      rootY: 0,
      ...B(0, .12, -.12),
      hipsT: 0,
      spineT: .05,
      spineF: -.06,
      chestF: -.05,
      headT: .55,
      headF: -.22,
      headS: t * .06,
      lShF: 1.05,
      lShO: .25 + t * .22,
      lShT: .35,
      lEl: 1.1,
      lHand: 1,
      rShF: 1.05,
      rShO: .25 + t * .22,
      rShT: .35,
      rEl: 1.1,
      rHand: 1
    });
  }
  lookUpPose(e, t) {
    let n = Math.sin(e * 28) * .1 * t;
    return F(Kl(e, this.d.target.char.id), {
      spineF: -.1 - t * .12,
      headF: -.2 - t * .45 + n * .3,
      headT: .15,
      lShF: .6 + t * 1.9 + n,
      lShO: .45,
      lShT: .2,
      lEl: 1.2 + t * .2,
      lHand: 1,
      rShF: .6 + t * 1.9 - n,
      rShO: .45,
      rShT: .2,
      rEl: 1.2 + t * .2,
      rHand: 1
    });
  }
  squashedPose(e) {
    return F(Kl(e, this.d.target.char.id), {
      rootY: -.3,
      ...B(-.3, .3, -.3),
      spineF: .45,
      headF: .3,
      lShF: 2.2,
      lShO: .9,
      lEl: .6,
      lHand: 1,
      rShF: 2.2,
      rShO: .9,
      rEl: .6,
      rHand: 1
    });
  }
  step(t) {
    let n = this.d,
      {
        DESK_UP: r,
        SIGN_END: i,
        SHOW_END: a,
        STAMP: o,
        STAMP_IN: s,
        LIFT: c,
        END: l
      } = e,
      u = this.t;
    this.advance(t, o);
    let d = this.t,
      f = n.caster,
      p = n.target,
      m = f.facing,
      h = e => d >= e && u < e,
      g = n.clipTime() !== null;
    !g && h(.15) && n.speech(`caster`, `Tariff time!`), !g && h(a - .4) && n.speech(`caster`, `Beautiful, isn't it?`), !g && h(s + .2) && n.speech(`caster`, `Fifty percent. Tremendous!`), this.casterPose = d < r ? I(V(d, `trump`), this.presentPose(d), R(d / .3)) : d < i ? I(this.presentPose(d), this.signPose(d), z((d - r) / .3)) : d < a ? I(this.signPose(d), this.showPose(d), R((d - i) / .25)) : d < o - .35 ? I(this.showPose(d), this.commandPose(d), z((d - a) / .35)) : d < c ? this.chopPose(d, R(L((d - o + .35) / .3))) : I(this.chopPose(d, 1), this.gloatPose(d), z((d - c) / .4)), d < a ? (this.targetPose = Kl(d, p.char.id), this.settleTarget(t)) : d < o ? (this.targetPose = this.lookUpPose(d, L((d - a) / 1.2)), this.settleTarget(t), h(s - .4) && n.speech(`target`, {
      modi: `Mitron... yeh kya aa raha hai?!`,
      rahul: `Bhai, yeh tariff nahi, tsunami hai!`,
      didi: `Ei! Eta ki tariff?!`,
      trump: `Fake tariff!`,
      yogi: `Tariff? Hum swadeshi hain!`,
      nitin: `Tariff se pehle toll toh bharo!`,
      mbapu: `Shanti apnao, tariff bhulao!`,
      ravi: `Tariff? Paisa toh mere peeche aata hai!`,
      lalu: `Tariff? Railway mein toh concession milta hai!`,
      amit: `Tariff? Iski bhi chronology hai!`,
      akhilesh: `Tariff? Cycle pe toh tax nahi lagta!`,
      vijay: `Tariff? Ticket pe pehle hi tax hai!`,
      amitabh: `Tariff? Crore jeeto toh tax toh lagta hi hai!`,
      samay: `Tariff? Chess board pe bhi GST?!`,
      dhruv: `Tariff? Iska poora explainer banega!`
    }[p.char.id] ?? `Yeh tariff hai ya toofan?!`)) : d < c ? this.targetPose = this.squashedPose(d) : (this.targetPose = null, p.update(et(), f.x)), this.stepDesk(d, u), this.stepRing(d, t), this.stepChant(d), this.stepCrates(d, t), this.stepTags(d, t), this.stepStamp(d, u), this.stepBills(d, t), this.stepSquash(d, t), this.stepInk(d), !this.stamped && d >= o && (this.stamped = !0, n.audio.superRelease(`tariff`), n.audio.stampSlam(), n.audio.crateCrash(), n.audio.coins(16), n.flash(`rgba(255,235,200,0.9)`, 220), n.cam.shake(.5, .7), this.v1.set(p.x, .06, 0), n.fx.shockwave(this.v1, w_, .7, 2.2), n.fx.shockwave(this.v1, 16777215, .5, 1.4), n.fx.dust(this.v1, 2.5), n.fx.particles.emit(this.v1.set(p.x, .4, 0), {
      count: 90,
      speed: 6,
      color: T_,
      life: 1.2,
      size: .12,
      gravity: 9,
      drag: .8,
      dir: D_,
      spread: 1.1
    }), n.fx.particles.emit(this.v1, {
      count: 40,
      speed: 4,
      color: 16777215,
      life: .6,
      size: .3,
      gravity: 1,
      drag: 3
    }), n.popup(`TARIFFED!`, this.v2.set(p.x, 2.4, .3), `#ff4040`), n.arena.cheer(1.5), this.burst(p.x)), !this.lifted && d >= c && (this.lifted = !0, this.landSuperHit(p.hp, m, 3.4, 6.5), n.audio.thud(), n.audio.kaching(1), n.cam.shake(.2, .3), n.popup(`-30%`, this.v1.set(p.x, 2, .3), `#ffd23f`), n.speech(`caster`, `Tremendous!`)), this.stepCamera(d), this.keyLight.intensity = 2.6 * R(L(d / .4)) * (1 - L((d - (l - .6)) / .5)), d >= l && (f.y = 0, this.done = !0);
  }
  stepDesk(t, n) {
    let r = this.d,
      {
        DESK_UP: i,
        SIGN_END: a,
        SHOW_END: o,
        LIFT: s,
        END: c
      } = e,
      l = r.caster.facing,
      u = R(L((t - .1) / (i - .1)));
    t > s + .4 && (u *= 1 - z(L((t - s - .4) / (c - s - .8)))), this.desk.position.y = -.9 * (1 - u), this.desk.visible = u > .01;
    let d = Math.max(0, 1 - Math.abs(t - i) / .5);
    this.deskGlow.material.opacity = d * .7, this.deskLight.intensity = (d * 2 + (t > i && t < o ? .8 : 0)) * u, t > .1 && n <= .1 && (r.fx.particles.emit(this.v1.copy(this.deskPos).setY(.1), {
      count: 50,
      speed: 2.5,
      color: T_,
      life: .9,
      size: .12,
      gravity: -1,
      drag: 2
    }), r.fx.dust(this.v1, 1.2), r.audio.thud());
    let f = t > i && t < a;
    this.paper.visible = f, this.marker.visible = f, t > i + .05 && n <= i + .05 && r.audio.penScribble((a - i - .1) / bt, 7), f && (r.casterRig.handWorld(`r`, this.v1), this.marker.position.copy(this.v1), this.marker.rotation.set(Math.sin(t * 19) * .25, 0, l * (.35 + Math.cos(t * 13) * .15)), Math.random() < .3 && (this.v2.copy(this.v1).setY(this.v1.y - .2), r.fx.particles.emit(this.v2, {
      count: 1,
      speed: .4,
      color: T_,
      life: .4,
      size: .05,
      drag: 3
    })));
    let p = t >= a && t < o + .6;
    if (this.folder.visible = p, m(a) && (r.popup(`SIGNED!`, this.v1.set(r.caster.x, 2.35, .3), `#ffd23f`), r.audio.kaching(.8), r.flash(`rgba(255,255,255,0.5)`, 90), r.arena.cheer(.8)), p) {
      let e = r.casterRig.handWorld(`l`, this.v1),
        n = r.casterRig.handWorld(`r`, this.v2);
      this.v3.addVectors(e, n).multiplyScalar(.5), this.v3.y += .18;
      let i = L((t - o) / .6);
      this.v3.y += i * i * 4, this.folder.position.copy(this.v3), this.folder.rotation.set(0, l * .35, i * 6 * l), this.folder.scale.setScalar(1 - i * .6), t < o && Math.random() < .12 && r.flash(`rgba(255,255,255,0.35)`, 60);
    }
    function m(e) {
      return t >= e && n < e;
    }
  }
  stepRing(t, n) {
    let {
        SHOW_END: r,
        LIFT: i,
        STAMP: a
      } = e,
      o = this.d.target,
      s = R(L((t - r) / .6)),
      c = t < i ? 1 : 1 - L((t - i) / .5),
      l = L((t - r) / (a - r));
    this.ring.position.x = this.ringLight.position.x = o.x, this.ring.scale.setScalar(Math.max(.001, s * (1.25 - l * .25))), this.ring.rotation.z += n * (.6 + l * 3);
    let u = this.ring.material;
    u.opacity = (.55 + Math.sin(t * (6 + l * 14)) * .2 * l) * s * c, this.ringLight.intensity = (.5 + l * 1.5) * s * c;
  }
  stepChant(t) {
    let n = this.d,
      {
        STAMP_IN: r,
        CHANT: i
      } = e;
    if (t < this.nextChant || t > r + .6) return;
    let a = i[this.chantIdx % i.length],
      o = this.chantIdx % 2 == 0 ? -1 : 1,
      s = n.target,
      c = (n.caster.x + s.x) / 2;
    n.popup(a, this.v1.set(c + o * (.8 + Math.random() * .5), 2.2 + Math.random() * .6, .3), o < 0 ? `#ff4040` : `#5aa0ff`), n.arena.cheer(.5), this.chantIdx++;
    let l = L((t - e.SHOW_END) / (r - e.SHOW_END));
    this.nextChant = t + .55 - l * .3, this.chantIdx === 1 && n.audio.drumroll((e.STAMP - t) / bt);
  }
  orbit(e, t, n, r, i) {
    let a = this.d.target,
      o = e.phase + t * n,
      s = e.r * r;
    return i.set(a.x + Math.cos(o) * s, e.h + Math.sin(t * 2 + e.phase) * .15, Math.sin(o) * s * .75);
  }
  stepCrates(t, n) {
    let r = this.d,
      {
        SHOW_END: i,
        STAMP: a,
        END: o
      } = e,
      s = L((t - i) / (a - i)),
      c = 1.2 + s * s * 3.5,
      l = 1 - z(L((t - a + .5) / .5)) * .45;
    for (let e of this.crates) if (!(t < e.at) && (!e.m.visible && !e.free && t < a && (e.m.visible = !0, this.spawned++, this.spawned % 3 == 1 ? r.audio.kaching(.45) : r.audio.whoosh()), e.m.visible)) {
      if (e.free) {
        this.fall(e, n, .21, 16, .38);
        let r = L((t - (o - .7)) / .6);
        e.m.scale.setScalar(Math.max(.001, 1 - r)), r >= 1 && (e.m.visible = !1);
      } else {
        let r = this.orbit(e, t, c, l, this.v1),
          i = R(L((t - e.at) / .55));
        e.m.position.set(r.x, 10 + (r.y - 10) * i, r.z), e.m.rotation.x += e.spin.x * n, e.m.rotation.y += e.spin.y * n, e.m.rotation.z += e.spin.z * n, e.m.scale.setScalar(Math.max(.001, .4 + i * .6));
      }
    }
  }
  stepTags(t, n) {
    let {
        SHOW_END: r,
        STAMP: i,
        END: a
      } = e,
      o = L((t - r) / (i - r)),
      s = -(1.6 + o * o * 4);
    for (let e of this.tags) if (!(t < e.at)) {
      if (e.free) e.m.position.x += e.vel.x * n, e.m.position.z += e.vel.z * n, e.vel.x *= 1 - 1.5 * n, e.vel.z *= 1 - 1.5 * n, e.m.position.y = Math.max(.02, e.m.position.y - n * .9), e.m.position.x += Math.sin(t * 4 + e.phase) * n * .6, e.m.rotation.y += e.spin.y * n, e.m.rotation.x = Math.sin(t * 6 + e.phase) * .6, e.m.visible = t < a - .2;else {
        e.m.visible = !0;
        let r = this.orbit(e, t, s, 1, this.v1),
          i = R(L((t - e.at) / .5));
        e.m.position.set(r.x, 9 + (r.y - 9) * i, r.z), e.m.rotation.y += e.spin.y * n, e.m.rotation.z = Math.sin(t * 5 + e.phase) * .4;
      }
    }
  }
  stepBills(t, n) {
    let {
      END: r
    } = e;
    for (let e of this.bills) e.free && (e.vel.multiplyScalar(1 - 2.2 * n), e.vel.y -= 2.5 * n, e.vel.y = Math.max(e.vel.y, -.8), e.m.position.addScaledVector(e.vel, n), e.m.position.x += Math.sin(t * 5 + e.phase) * n * .5, e.m.position.y = Math.max(.02, e.m.position.y), e.m.rotation.x += e.spin.x * n, e.m.rotation.y += e.spin.y * n, e.m.visible = t < r - .15);
  }
  fall(e, t, n, r, i) {
    e.vel.y -= r * t, e.m.position.addScaledVector(e.vel, t), e.m.rotation.x += e.spin.x * t, e.m.rotation.z += e.spin.z * t, e.m.position.y < n && (e.m.position.y = n, e.vel.y < -1 && e.bounces < 2 ? (e.vel.y = -e.vel.y * i, e.bounces++, e.bounces === 1 && Math.random() < .4 && this.d.audio.thud()) : e.vel.y = 0, e.vel.x *= .6, e.vel.z *= .6, e.spin.multiplyScalar(.5));
  }
  burst(e) {
    for (let t of this.crates) {
      if (!t.m.visible) continue;
      t.free = !0;
      let n = t.m.position.x - e,
        r = t.m.position.z,
        i = Math.hypot(n, r) || 1,
        a = 3 + Math.random() * 3.5;
      t.vel.set(n / i * a, 2 + Math.random() * 4, r / i * a * .6), t.spin.set((Math.random() - .5) * 12, (Math.random() - .5) * 8, (Math.random() - .5) * 12);
    }
    for (let e of this.tags) e.m.visible && (e.free = !0, e.vel.set((Math.random() - .5) * 4, 0, (Math.random() - .5) * 2));
    for (let t of this.bills) {
      t.free = !0, t.m.visible = !0, t.m.position.set(e + (Math.random() - .5) * .5, .6 + Math.random() * .6, (Math.random() - .5) * .4);
      let n = Math.random() * Math.PI * 2;
      t.vel.set(Math.cos(n) * (2 + Math.random() * 3), 3 + Math.random() * 3, Math.sin(n) * 1.5);
    }
  }
  stepStamp(t, n) {
    let r = this.d,
      {
        STAMP_IN: i,
        STAMP: a,
        LIFT: o,
        END: s
      } = e,
      c = this.stamp,
      l = r.target;
    if (c.root.visible = t >= i && t < s - .3, !c.root.visible) return;
    t >= i && n < i && (r.audio.whoosh(), r.popup(`TARIFF STAMP!`, this.v1.set(l.x, 3.6, .3), `#ffd23f`));
    let u = .66,
      d;
    if (t < a - .4) d = 10 + -6.8 * R(L((t - i) / .5)) + Math.sin(t * 9) * .05;else if (t < a) {
      let e = (t - (a - .4)) / .4;
      d = e < .5 ? 3.2 + R(e / .5) * .5 : 3.7 - 3.04 * ((e - .5) / .5) ** 2.2;
    } else d = t < o ? u + Math.max(0, Math.sin((t - a) * 18) * .05 * Math.exp(-(t - a) * 6)) : u + z(L((t - o) / .6)) * 9;
    c.root.position.set(l.x, d, 0), c.root.rotation.y = Math.sin(t * 2) * .08, c.light.intensity = t < a ? 1.2 + Math.sin(t * 20) * .3 : Math.max(0, 2.5 - (t - a) * 4);
  }
  stepSquash(t, n) {
    let {
        LIFT: r
      } = e,
      i = this.d.targetRig.root;
    if (!this.stamped) return;
    let a;
    if (t < r) a = .42;else {
      let e = t - r;
      a = 1 + Math.sin(e * 22) * .35 * Math.exp(-e * 7), e > .6 && (a = 1);
    }
    let o = 1 + (1 - a) * .6;
    i.scale.set(o, a, o);
  }
  stepInk(t) {
    let {
        LIFT: n,
        END: r
      } = e,
      i = this.d.target;
    if (t < n) return;
    this.ink.visible || (this.ink.visible = !0, this.ink.position.set(i.x, .035, .1), this.ink.rotation.z = (Math.random() - .5) * .4);
    let a = L((t - n) / .15);
    this.ink.material.opacity = a * (1 - L((t - (r - .8)) / .7));
  }
  stepCamera(t) {
    let n = this.d,
      {
        DESK_UP: r,
        SIGN_END: i,
        SHOW_END: a,
        STAMP_IN: o,
        STAMP: s,
        LIFT: c
      } = e,
      l = n.caster,
      u = n.target,
      d = l.facing,
      f = this.v1,
      p = this.v2,
      m = (l.x + u.x) / 2;
    if (t < r) f.set(l.x + d * .4, 1, 0), p.set(l.x + d * 1.9, 1.25, 2.9), n.cam.set(p, f, t < .15 ? 10 : 3.5, 40);else if (t < i) {
      let e = (t - r) / (i - r);
      f.set(l.x + d * .3, 1.2, .05), p.set(l.x + d * (.55 + e * .15), 1.75 - e * .1, 2.75 - e * .2), n.cam.set(p, f, 3, 40);
    } else t < a ? (f.set(l.x + d * .15, 1.55, 0), p.set(l.x + d * .5, 1.6, 2.7), n.cam.set(p, f, 4, 38)) : t < o ? (f.set(m + d * .35, 2, 0), p.set(m - d * .2, 1.2, 6.6), n.cam.set(p, f, 2, 48)) : t < s ? (f.set(u.x, 2.4, 0), p.set(u.x - d * 1.8, 1, 5), n.cam.set(p, f, 3, 50)) : t < c + .3 ? (f.set(u.x - d * .3, 1, 0), p.set(m, 2, 6.4), n.cam.set(p, f, 5, 46)) : (f.set((m + u.x) / 2, .9, 0), p.set(m, 1.9, 6.8), n.cam.set(p, f, 2.5, 42));
  }
  dispose() {
    let e = this.d;
    e.audio.stopSuperBed(.3), e.targetRig.root.scale.set(1, 1, 1), e.scene.remove(this.root);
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
C_ = V_, k(V_, `DESK_UP`, .6), k(V_, `SIGN_END`, 2), k(V_, `SHOW_END`, 2.8), k(V_, `STAMP`, 5), k(V_, `STAMP_IN`, 3.5), k(V_, `LIFT`, C_.STAMP + .6), k(V_, `END`, C_.STAMP + 2.4), k(V_, `CRATES`, 20), k(V_, `TAGS`, 10), k(V_, `CHANT`, [`TARIFF!`, `TARIFF!!`, `50%!`, `HUGE!`, `TARIFF!`, `TREMENDOUS!`]);
var H_,
  U_ = 16718362,
  W_ = 16711680,
  G_ = 15751680,
  K_ = new O(0, 1, 0),
  q_ = .036,
  J_ = .108,
  Y_ = -.02,
  X_ = `radial-gradient(ellipse at center, rgba(255,0,0,0) 42%, rgba(150,0,0,0.6) 100%)`,
  Z_ = new Map();
function Q_(e, t, n, r) {
  if (!Z_.has(e)) {
    let i = null;
    if (typeof document < `u`) {
      let e = document.createElement(`canvas`);
      e.width = t, e.height = n;
      let a = e.getContext(`2d`);
      a && (r(a), i = new fe(e), i.colorSpace = Le, i.userData.shared = !0);
    }
    Z_.set(e, i);
  }
  return Z_.get(e);
}
var $_ = () => Q_(`dozer-puff`, 64, 64, e => {
    let t = e.createRadialGradient(32, 32, 0, 32, 32, 32);
    t.addColorStop(0, `rgba(255,255,255,0.95)`), t.addColorStop(.45, `rgba(255,255,255,0.55)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 64, 64);
  }),
  ev = () => {
    let e = Q_(`dozer-tread`, 128, 64, e => {
      e.fillStyle = `rgba(40,28,18,0.5)`, e.fillRect(0, 6, 128, 52), e.fillStyle = `rgba(25,16,10,0.85)`;
      for (let t = 0; t < 4; t++) {
        let n = t * 32;
        e.beginPath(), e.moveTo(n + 4, 8), e.lineTo(n + 16, 32), e.lineTo(n + 4, 56), e.lineTo(n + 14, 56), e.lineTo(n + 26, 32), e.lineTo(n + 14, 8), e.closePath(), e.fill();
      }
    });
    return e && (e.wrapS = ke), e;
  },
  tv = () => Q_(`dozer-dust`, 256, 256, e => {
    let t = e.createRadialGradient(128, 128, 8, 128, 128, 92);
    t.addColorStop(0, `rgba(176, 150, 112, 0.96)`), t.addColorStop(.55, `rgba(196, 170, 130, 0.9)`), t.addColorStop(.85, `rgba(186, 160, 122, 0.55)`), t.addColorStop(1, `rgba(170, 145, 110, 0)`), e.fillStyle = t, e.beginPath(), e.arc(128, 128, 92, 0, Math.PI * 2), e.fill();
    for (let [t, n, r] of [[72, 96, 34], [182, 104, 30], [96, 174, 32], [168, 166, 28], [52, 136, 20], [204, 140, 22], [128, 56, 24], [134, 202, 22], [38, 88, 11], [218, 92, 12], [60, 198, 13], [198, 204, 10], [96, 40, 9], [166, 44, 10], [28, 152, 8], [228, 162, 9]]) {
      let i = e.createRadialGradient(t, n, 1, t, n, r);
      i.addColorStop(0, `rgba(190, 164, 124, 0.92)`), i.addColorStop(.7, `rgba(176, 150, 112, 0.7)`), i.addColorStop(1, `rgba(170, 145, 110, 0)`), e.fillStyle = i, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill();
    }
  });
function nv() {
  let e = new x(),
    t = new E({
      color: 15246138,
      roughness: .55,
      metalness: .2
    }),
    n = new E({
      color: 2236446,
      roughness: .8
    }),
    r = new E({
      color: 9422040,
      roughness: .15,
      metalness: .3
    }),
    i = (t, n, r, i, a, o, s) => {
      let c = new C(new T(t, n, r), i);
      c.position.set(a, o, s), e.add(c);
    };
  return i(.42, .62, 2.3, n, -.6, .31, -.25), i(.42, .62, 2.3, n, .6, .31, -.25), i(1.05, .7, 1.9, t, 0, .85, -.2), i(.95, .9, .85, r, 0, 1.65, -.55), i(1.05, .08, .95, t, 0, 2.14, -.55), i(1.64, .8, .14, t, 0, .45, 1.53), i(.12, .65, .12, n, -.35, 1.55, .35), e;
}
var rv = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `dozer`, new x()), k(this, `tilt`, new x()), k(this, `loader`, void 0), k(this, `eyes`, []), k(this, `beams`, []), k(this, `eyeLight`, new c(U_, 0, 3.2, 2)), k(this, `eyeTmp`, new O()), k(this, `headLight`, new c(16769184, 0, 7, 1.6)), k(this, `lamps`, []), k(this, `treads`, []), k(this, `dustPools`, []), k(this, `puffs`, []), k(this, `chunks`, []), k(this, `puffIdx`, 0), k(this, `casterX0`, void 0), k(this, `targetX0`, void 0), k(this, `casterX1`, void 0), k(this, `targetX1`, void 0), k(this, `crushX`, 0), k(this, `dozerX`, 0), k(this, `prevDozerX`, 0), k(this, `slamCount`, 0), k(this, `crushed`, !1), k(this, `popped`, !1), k(this, `reversing`, !1), k(this, `hornCount`, 0), k(this, `prevReach`, null), k(this, `popT`, void 0), k(this, `clearT`, void 0);
    let n = t.caster.facing,
      {
        GAP: r
      } = e;
    t.scene.add(this.root), this.casterX0 = t.caster.x, this.targetX0 = t.target.x;
    let i = j - .45,
      a = Math.abs(t.target.x - t.caster.x) < r ? t.caster.x + n * r : t.target.x;
    a = Math.max(-i, Math.min(i, a));
    let o = t.caster.x;
    (a - o) * n < r && (o = Math.max(-i, Math.min(i, a - n * r))), this.casterX1 = o, this.targetX1 = a;
    for (let e = 0; e < 2; e++) {
      let e = M(U_, .3, 0),
        t = M(16730682, .035, 0),
        n = M(U_, 1, 0);
      n.scale.set(.9, .05, 1), this.root.add(e, t, n), this.eyes.push({
        glow: e,
        core: t,
        flare: n
      });
      let r = new C(new D(.03, .012, 1, 6, 1, !0), new h({
        color: W_,
        transparent: !0,
        opacity: 0,
        blending: 2,
        depthWrite: !1
      }));
      r.visible = !1, this.root.add(r), this.beams.push(r);
    }
    this.root.add(this.eyeLight);
    let s = kp(`bulldozer`) ?? nv();
    this.loader = s.getObjectByName(`Loader`) ?? null, this.tilt.add(s), this.dozer.add(this.tilt), this.dozer.rotation.y = -n * (Math.PI / 2), this.dozer.visible = !1, this.root.add(this.dozer);
    for (let e of [-.36, .36]) {
      let t = M(16770720, .32, 0);
      t.position.set(e, 1.2, .55), this.tilt.add(t), this.lamps.push(t);
    }
    this.headLight.position.set(0, 1.3, 3), this.tilt.add(this.headLight);
    let l = tv();
    for (let e = 0; e < 3; e++) {
      let t = new h({
          color: l ? 16777215 : 12888706,
          map: l,
          transparent: !0,
          opacity: 0,
          depthWrite: !1
        }),
        n = new C(new S(1, 1), t);
      n.rotation.x = -Math.PI / 2, n.rotation.z = e * 1.15, n.position.set(this.targetX1 + (e - 1) * .14, .022 + e * .002, e === 1 ? .08 : -.06), n.scale.setScalar(.01), n.visible = !1, this.root.add(n), this.dustPools.push({
        mesh: n,
        mat: t,
        maxScale: 1.25 + e * .55
      });
    }
    let u = ev(),
      d = new h({
        color: u ? 16777215 : 2759698,
        map: u,
        transparent: !0,
        opacity: 0,
        depthWrite: !1
      });
    for (let e of [-.6, .6]) {
      let t = new C(new S(1, .42), d);
      t.rotation.x = -Math.PI / 2, t.position.set(0, .025, e), t.visible = !1, this.root.add(t), this.treads.push(t);
    }
    let f = $_();
    for (let e = 0; e < (N ? 20 : 32); e++) {
      let e = new Ce(new ze({
        map: f,
        color: 7829367,
        transparent: !0,
        opacity: 0,
        depthWrite: !1
      }));
      e.visible = !1, this.root.add(e), this.puffs.push({
        s: e,
        vel: new O(),
        life: 0,
        max: 1,
        size: .5,
        grow: 1,
        alpha: .6
      });
    }
    let p = new T(.16, .1, .12),
      m = [new E({
        color: 10129284,
        roughness: .9
      }), new E({
        color: 10769722,
        roughness: .85
      })];
    for (let e = 0; e < 14; e++) {
      let t = new C(p, m[e % 2]);
      t.visible = !1, t.scale.setScalar(.7 + e % 4 * .25), this.root.add(t), this.chunks.push({
        m: t,
        vel: new O(),
        spin: new O()
      });
    }
    t.audio.startSuperBed(e.CRUSH / bt, `bulldozer`);
  }
  namaste(e, t, n = 0) {
    return F(V(e, `yogi`), {
      rootY: -.02,
      ...B(-.02, .1, -.1),
      hipsT: -this.d.caster.facing * .85 * n,
      spineT: 0,
      spineF: .04 + t * .12,
      chestF: 0,
      headT: 0,
      headF: -.06 + t * .34,
      ...$l
    });
  }
  shield(e, t) {
    return F(Kl(e, this.d.target.char.id), {
      rootY: -.08 * t,
      ...B(-.08 * t, .18, -.34),
      spineF: -.18 * t,
      headF: .25 * t,
      headT: .5 * t,
      lShF: .8 + t * .85,
      lShO: .4 - t * .7,
      lEl: 1.3 + t * .9,
      lHand: 1,
      rShF: .9 + t * .7,
      rShO: .5 - t * .8,
      rEl: 1.4 + t * .9,
      rHand: 1
    });
  }
  panic(e, t) {
    let n = Math.sin(e * 30) * .08 * t;
    return F(Kl(e, this.d.target.char.id), {
      rootY: -.06,
      ...B(-.06, .16 + n * .3, -.2 - n * .3),
      hipsT: .2 * t,
      spineT: .5 * t,
      headT: .25 + t * .9,
      headF: -.15,
      spineF: -.08,
      lShF: .6 + t * 2.1 + n,
      lShO: .45,
      lShT: .2,
      lEl: 1.3 + t * .5,
      lHand: 1,
      rShF: .6 + t * 2.1 - n,
      rShO: .45,
      rShT: .2,
      rEl: 1.3 + t * .5,
      rHand: 1
    });
  }
  pancake(e) {
    return F(Ul(e), {
      headT: 0,
      headF: 0,
      spineF: 0,
      lShF: .25,
      lShO: 1.45,
      lEl: .1,
      lHand: 1,
      rShF: .25,
      rShO: 1.45,
      rEl: .1,
      rHand: 1,
      lThF: .05,
      lThO: .5,
      lKn: .05,
      lAnk: .2,
      rThF: .05,
      rThO: .5,
      rKn: .05,
      rAnk: .2
    });
  }
  step(t) {
    let n = this.d,
      {
        IGNITE: r,
        GLARE: i,
        POINT: a,
        ARRIVE: o,
        SLAMS: s,
        CRUSH: c,
        STOP: l,
        REVERSE: u,
        END: d
      } = e,
      f = this.t;
    this.advance(t, c);
    let p = this.t,
      m = n.caster,
      h = n.target,
      g = m.facing,
      _ = e => p >= e && f < e,
      v = n.clipTime() !== null,
      y = R(L((p - r - .15) / (i + .25 - r - .15)));
    if (p < o ? (m.x = this.casterX0 + (this.casterX1 - this.casterX0) * y, h.x = this.targetX0 + (this.targetX1 - this.targetX0) * y, y > 0 && y < .95 && Math.abs(this.targetX1 - this.targetX0) > .05 && Math.random() < .35 && n.fx.dust(this.v1.set(h.x, .05, 0), .25)) : this.crushX || (m.x = this.casterX1, h.x = this.targetX1, this.crushX = this.targetX1 + g * e.BUCKET_REACH), this.casterPose = p < r ? I(V(p, `yogi`), this.namaste(p, 1, 1), R(p / .25)) : p < a ? this.namaste(p, 1 - R((p - r) / .3), 1) : this.namaste(p, .25 * Math.sin(L((p - a) / .6) * Math.PI), 1 - z((p - a) / .5)), p < o) {
      let e = R(L((p - r - .1) / .3)) * (1 - .5 * L((p - i - .3) / .35));
      this.targetPose = this.shield(p, e), this.settleTarget(t);
    } else p < s[0] ? (this.targetPose = this.panic(p, R(L((p - o - .15) / .35))), this.settleTarget(t)) : this.popped ? (this.targetPose = null, h.update(et(), m.x)) : this.targetPose = this.pancake(p);
    !v && _(.12) && n.speech(`caster`, `Shaanti…`), _(a) && n.speech(`caster`, `Site clear karo!`), _(o + .35) && n.speech(`target`, {
      modi: `Arre, yeh bulldozer kiska hai?!`,
      rahul: `Bhai, bulldozer?! Seriously?!`,
      didi: `Ei! Bulldozer thamao!`,
      trump: `Is that a... bulldozer?!`,
      yogi: `Mera hi bulldozer?!`,
      nitin: `Bulldozer? Mere highway pe?!`,
      ravi: `Bulldozer? Shooting ka set mat todo!`,
      lalu: `Bulldozer? Patri pe mat chadhao!`,
      mbapu: `Bulldozer nahi, shanti chahiye!`,
      amit: `Bulldozer? Yeh chaal maine nahi chali!`,
      dhruv: `Bulldozer?! Doston, yeh dekho!`,
      akhilesh: `Bulldozer? Cycle ko raasta do!`,
      vijay: `Bulldozer? Yeh set mera hai!`,
      amitabh: `Bulldozer? Yeh sawaal syllabus mein nahi tha!`,
      samay: `Bulldozer? Yeh opening maine kabhi nahi padhi!`
    }[h.char.id] ?? `Arre! Yeh kya aa raha hai?!`), _(r) && (n.audio.eyeZing(), n.flash(X_, 650)), _(i) && (n.audio.whoosh(), n.flash(X_, 550), n.cam.shake(.08, .28)), _(a) && n.flash(X_, 450), _(o) && (n.audio.horn(.55), n.audio.startEngine(), n.popup(`BULLDOZER AA GAYA!`, this.v1.set(this.targetX1 + g * 1.2, 2.5, .3), `#ffb020`), n.arena.cheer(.8)), this.hornCount === 0 && p >= o + .65 && (this.hornCount = 1, n.audio.horn(.32)), this.stepEyes(p, t), this.stepDozer(p, t), this.stepPuffs(t), this.stepChunks(t);
    let b = [`CRUSH!`, `SQUASH!`, `BULLDOZED!`],
      ee = [`#ff4d2e`, `#ff2222`, `#ff0022`];
    for (; this.slamCount < 3 && p >= s[this.slamCount];) {
      let e = this.slamCount++,
        t = e === 2;
      t && (this.crushed = !0, n.audio.superRelease(`bulldozer`)), n.audio.metalCrunch(), n.audio.hit(.9 + e * .25), n.flash(t ? `rgba(255,236,190,0.75)` : `rgba(240,214,160,0.48)`, t ? 280 : 180), n.cam.shake(.32 + e * .14, t ? .75 : .35), this.v1.set(h.x, .05, 0), n.fx.shockwave(this.v1, 12888706, .45 + e * .18, 1.5 + e * .45), t && n.fx.shockwave(this.v1, G_, .7, 2.4), n.fx.dust(this.v1, 1.5 + e * .8), n.fx.particles.emit(this.v2.set(h.x, .22, 0), {
        count: 38 + e * 22,
        speed: 3.6 + e * 1.1,
        color: 12888706,
        life: .75 + e * .15,
        size: .11 + e * .02,
        gravity: 11,
        drag: 1.2,
        dir: K_,
        spread: 1.35
      }), n.fx.particles.emit(this.v2.set(h.x, .14, 0), {
        count: 24 + e * 14,
        speed: 2.8 + e * .9,
        color: 9402970,
        life: .85,
        size: .13,
        gravity: 12,
        drag: 1.5,
        dir: K_,
        spread: 1.45
      });
      for (let t = 0; t < 6 + e * 2; t++) {
        let n = t / (6 + e * 2) * Math.PI * 2;
        this.puff(this.v2.set(h.x + Math.cos(n) * .35, .18, Math.sin(n) * .4), this.v3.set(Math.cos(n) * (1.6 + e * .4), .4 + Math.random() * .6, Math.sin(n) * 1.2), .55 + e * .18, 1.7, 1.1, t % 2 == 0 ? 9045004 : 11901560, .72);
      }
      this.burst(h.x), n.popup(b[e], this.v1.set(h.x, 2.4 + e * .15, .3), ee[e]), n.arena.cheer(.9 + e * .35);
    }
    if (this.stepDust(p), this.stepSquash(p), _(l) && (n.audio.thud(), n.popup(`RUK JAO!`, this.v1.set(this.casterX1 + g * .4, 2.2, .3), `#ffffff`)), _(u) && n.audio.reverseBeeps(4), this.reversing && (this.dozerX - h.x) * g > e.HALF_LEN + .55 && this.clearT === void 0 && (this.clearT = p), !this.popped && this.crushed && (this.clearT !== void 0 && p >= this.clearT + .25 || p >= d - .4)) {
      this.popped = !0, h.y = 0, this.landSuperHit(h.hp, g, 2.2, 5.6), n.audio.thud(), n.audio.hit(1.1), n.cam.shake(.18, .3), n.popup(`-30%`, this.v1.set(h.x, 2, .3), `#ffd23f`), v || n.speech(`caster`, `Kaam chalu hai!`);
      for (let e = 0; e < 5; e++) this.puff(this.v2.set(h.x + (Math.random() - .5) * .8, .15, (Math.random() - .5) * .4), this.v3.set(0, 1.2, 0), .5, 1.6, .9, 11901560, .55);
    }
    this.stepCamera(p), p >= d - .4 && f < d - .4 && n.audio.stopEngine(.5), p >= d && (m.y = 0, n.targetRig.root.scale.set(1, 1, 1), this.done = !0);
  }
  eyeWorld(e, t) {
    let n = this.d.casterRig;
    if (e !== 0 && n.eyeWorld?.(e > 0 ? `l` : `r`, t)) return t;
    if (e === 0 && n.eyeWorld?.(`l`, t) && n.eyeWorld(`r`, this.eyeTmp)) return t.lerp(this.eyeTmp, .5);
    n.headWorld(t);
    let r = n.current,
      i = (n.root?.rotation.y ?? (this.d.caster.facing > 0 ? Math.PI / 2 : -Math.PI / 2)) + (r ? r.hipsT + r.spineT + r.headT : 0),
      a = this.d.caster.char.modelHeight ?? 1,
      o = e * q_ * a,
      s = J_ * a;
    return t.set(t.x + o * Math.cos(i) + s * Math.sin(i), t.y + Y_ * a, t.z - o * Math.sin(i) + s * Math.cos(i));
  }
  stepEyes(t, n) {
    let {
        IGNITE: r,
        GLARE: i,
        CRUSH: a,
        REVERSE: o
      } = e,
      s = R(L((t - r) / (i - r))) * (1 - L((t - a - .6) / (o - a - .6))),
      c = .85 + Math.sin(t * 37) * .08 + Math.sin(t * 61) * .07,
      l = 1 + .6 * Math.max(0, 1 - Math.abs(t - i) / .25) + .4 * Math.max(0, 1 - Math.abs(t - a) / .3),
      u = s * c * l,
      d = this.d.target,
      f = L((t - i + .12) / .1) * (1 - L((t - i - 1.68) / .2));
    for (let e = 0; e < 2; e++) {
      let n = this.eyes[e],
        r = this.eyeWorld(e === 0 ? 1 : -1, this.v1);
      n.glow.position.copy(r), n.core.position.copy(r), n.flare.position.copy(r), n.glow.scale.setScalar(.06 + .11 * u), n.glow.material.opacity = Math.min(1, .95 * u), n.core.material.opacity = Math.min(1, 1.3 * u), n.flare.scale.set(.1 + .42 * u, .014 + .008 * u, 1), n.flare.material.opacity = Math.min(1, .8 * u);
      let i = this.beams[e];
      if (i.visible = f > .01, i.visible) {
        let n = this.targetChest(this.v2);
        n.z += (e === 0 ? -.06 : .06) + Math.sin(t * 40 + e) * .02, n.y = d.y + 1.5;
        let a = this.v3.subVectors(n, r),
          o = a.length();
        i.position.copy(r).addScaledVector(a, .5), i.quaternion.setFromUnitVectors(K_, a.multiplyScalar(1 / o)), i.scale.set(1 + Math.sin(t * 50) * .3, o, 1 + Math.sin(t * 50) * .3), i.material.opacity = .95 * f * c, Math.random() < .5 && this.d.fx.particles.emit(n, {
          count: 1,
          speed: 1.2,
          color: W_,
          life: .25,
          size: .18,
          drag: 4
        });
      }
    }
    let p = this.eyeWorld(0, this.v1);
    this.eyeLight.position.copy(p).add(this.v2.set(this.d.caster.facing * .45, .05, .3)), this.eyeLight.intensity = 1.3 * u;
  }
  bucketLiftAt(t) {
    let {
        ARRIVE: n,
        SLAMS: r,
        STOP: i,
        REVERSE: a
      } = e,
      o = r[0] - .5;
    if (t < n) return 0;
    if (t < o) return z(L((t - (n + .25)) / Math.max(.1, o - (n + .25))));
    for (let e = 0; e < r.length; e++) {
      let n = r[e],
        i = e === 0 ? o : r[e - 1] + .08;
      if (t <= n + .08) {
        let r = n - .16;
        if (t < r) {
          let n = L((t - i) / Math.max(.05, r - i));
          return e === 0 ? 1 : R(n);
        }
        if (t < n) {
          let e = L((t - r) / .16);
          return 1 - e * e;
        }
        return 0;
      }
    }
    return t < i ? 0 : t < a ? .25 * z(L((t - i) / (a - i))) : .25 * (1 - L((t - a) / .5));
  }
  dozerXAt(t) {
    let {
        ARRIVE: n,
        SLAMS: r,
        REVERSE: i,
        END: a,
        ENTRY: o
      } = e,
      s = this.d.caster.facing,
      c = r[0] - .35;
    if (t < c) {
      let e = R(L((t - n) / (c - n)));
      return this.crushX + s * o * (1 - e);
    }
    if (t < i) return this.crushX;
    let l = L((t - i) / (a - i));
    return this.crushX + s * (o + 1.5) * l * l;
  }
  stepDozer(t, n) {
    let r = this.d,
      {
        ARRIVE: i,
        CRUSH: a,
        REVERSE: o,
        END: s,
        HALF_LEN: c
      } = e,
      l = r.caster.facing,
      u = t >= i && t < s && !!this.crushX;
    this.dozer.visible = u;
    for (let e of this.treads) e.visible = u || t >= s;
    if (!u) return;
    this.prevDozerX = this.dozerX || this.dozerXAt(t), this.dozerX = this.dozerXAt(t), this.reversing = t >= o;
    let d = Math.abs(this.dozerX - this.prevDozerX) / Math.max(1e-4, n),
      f = d > .3;
    this.dozer.position.set(this.dozerX, 0, 0);
    let p = this.bucketLiftAt(t);
    this.loader ? (this.loader.rotation.x = -p * e.LIFT_ANGLE, this.tilt.position.y = Math.abs(Math.sin(t * 31)) * .015, this.tilt.rotation.x = Math.sin(t * 23) * .01 + p * .025) : (this.tilt.position.y = Math.abs(Math.sin(t * 31)) * .015 + p * .42, this.tilt.rotation.x = Math.sin(t * 23) * .01 - p * .44), this.tilt.rotation.z = Math.sin(t * 17) * .008;
    let m = L((t - i) / .3) * (.8 + Math.sin(t * 13) * .1);
    for (let e of this.lamps) e.material.opacity = m * .7;
    this.headLight.intensity = 1.1 * m;
    let h = 1 - L(Math.abs(this.dozerX - this.targetX1) / 9);
    r.audio.setEngine(.45 + h * .55, f ? Math.min(1, d / 5) : .35 + p * .65);
    let g = this.tilt.localToWorld(this.v1.set(-.3, 1.9, -.4));
    if (Math.random() < (f ? .5 : .18) && this.puff(g, this.v2.set(l * .3 * Math.random(), 1.3 + Math.random() * .6, (Math.random() - .5) * .3), .25, 1.4, 1.1, 2894376, .55), f && Math.random() < .45) {
      let e = this.reversing ? -1 : 1,
        t = Math.random() < .5 ? -.6 : .6;
      this.puff(this.v1.set(this.dozerX + l * e * (c - .3), .15, t), this.v2.set(l * e * .8, .5 + Math.random() * .4, t * .8), .35, 1.5, .9, 10783336, .5);
    }
    f && Math.random() < .08 && r.fx.dust(this.v1.set(this.dozerX, .05, .75), .4), Math.floor(t * 5) !== Math.floor((t - n) * 5) && t < a && r.cam.shake(.03 + h * .09, .25);
    let _ = this.targetX1 + l * (e.ENTRY - 1),
      v = Math.min((this.dozerX - this.casterX1) * l, this.prevReach ?? 1 / 0);
    this.prevReach = v;
    let y = this.casterX1 + l * (v - .9),
      b = Math.max(.01, (_ - y) * l),
      ee = 1 - L((t - (s - .35)) / .3);
    for (let e of this.treads) {
      e.position.x = (_ + y) / 2, e.scale.x = b;
      let t = e.material;
      t.opacity = .85 * ee, t.map && t.map.repeat.set(b / .55, 1);
    }
  }
  puff(e, t, n, r, i, a, o) {
    let s = this.puffs[this.puffIdx++ % this.puffs.length];
    s.s.position.copy(e), s.vel.copy(t), s.life = 0, s.max = i, s.size = n, s.grow = r, s.alpha = o, s.s.material.color.setHex(a), s.s.material.rotation = Math.random() * Math.PI * 2, s.s.visible = !0;
  }
  stepPuffs(e) {
    for (let t of this.puffs) {
      if (!t.s.visible) continue;
      t.life += e;
      let n = t.life / t.max;
      n >= 1 ? t.s.visible = !1 : (t.vel.multiplyScalar(1 - 1.8 * e), t.s.position.addScaledVector(t.vel, e), t.s.scale.setScalar(t.size * (1 + t.grow * R(n))), t.s.material.opacity = t.alpha * Math.min(1, n * 6) * (1 - n));
    }
  }
  burst(e) {
    let t = this.d.caster.facing;
    for (let n of this.chunks) {
      n.m.visible = !0, n.m.position.set(e + (Math.random() - .5) * .6, .2 + Math.random() * .3, (Math.random() - .5) * .8);
      let r = (Math.random() - .5) * 2.2;
      n.vel.set(-t * (1.5 + Math.random() * 3) * Math.cos(r), 3 + Math.random() * 4, Math.sin(r) * 3), n.spin.set((Math.random() - .5) * 16, (Math.random() - .5) * 12, (Math.random() - .5) * 16);
    }
  }
  stepChunks(t) {
    let {
      END: n
    } = e;
    for (let e of this.chunks) e.m.visible && (e.vel.y -= 16 * t, e.m.position.addScaledVector(e.vel, t), e.m.rotation.x += e.spin.x * t, e.m.rotation.y += e.spin.y * t, e.m.rotation.z += e.spin.z * t, e.m.position.y < .05 && (e.m.position.y = .05, e.vel.y = Math.abs(e.vel.y) > 1.5 ? -e.vel.y * .3 : 0, e.vel.x *= .5, e.vel.z *= .5, e.spin.multiplyScalar(.4)), this.t > n - .5 && e.m.scale.multiplyScalar(1 - 4 * t));
  }
  stepDust(t) {
    let {
        SLAMS: n,
        END: r
      } = e,
      i = 1 - L((t - (r - .45)) / .4);
    for (let e = 0; e < this.dustPools.length; e++) {
      let r = this.dustPools[e],
        a = t - n[e];
      if (a < 0) {
        r.mesh.visible = !1;
        continue;
      }
      r.mesh.visible = !0, r.mesh.position.x = this.targetX1 + (e - 1) * .16;
      let o = (.25 + .75 * R(L(a / .28))) * r.maxScale;
      r.mesh.scale.set(o * 1.25, o * .85, 1), r.mat.opacity = .88 * Math.min(1, a * 10) * i;
    }
  }
  stepSquash(t) {
    let {
      SLAMS: n
    } = e;
    if (this.slamCount === 0 && t < n[0]) return;
    let r = this.d.targetRig.root,
      i = 1;
    if (this.popped) {
      let e = t - (this.popT ?? (this.popT = t));
      i = e > .55 ? 1 : 1 - .86 * Math.exp(-e * 8) * Math.cos(e * 18);
    } else {
      let e = [.52, .28, .14];
      for (let r = 0; r < n.length; r++) if (t >= n[r] - .06) {
        let a = r === 0 ? 1 : e[r - 1],
          o = R(L((t - (n[r] - .04)) / .08)),
          s = r < 2 && t > n[r] + .12 ? Math.sin(L((t - n[r] - .12) / .4) * Math.PI) * .1 : 0;
        i = a + (e[r] - a) * o + s;
      }
    }
    let a = 1 + (1 - i) * .45;
    r.scale.set(a, i, a);
  }
  stepCamera(t) {
    let n = this.d,
      {
        IGNITE: r,
        POINT: i,
        ARRIVE: a,
        SLAMS: o,
        CRUSH: s,
        REVERSE: c
      } = e,
      l = n.caster.facing,
      u = this.v1,
      d = this.v2,
      f = this.casterX1,
      p = this.targetX1;
    if (t < i) {
      let e = n.casterRig.headWorld(u),
        a = 1.05 - z(L((t - r) / (i - r))) * .35;
      d.set(e.x + l * a * .5, e.y + .03, e.z + a * .87), u.y -= .02, n.cam.set(d, u, t < .1 ? 12 : 5, 30);
    } else if (t < a + .35) u.set(p + l * .3, 1.2, 0), d.set(f - l * .9, 1.75, 2.5), n.cam.set(d, u, 4, 46);else if (t < o[0] - .25) {
      let e = (this.dozerX + p) / 2;
      u.set(e, 1.05, 0), d.set(e - l * .8, .9, 6), n.cam.set(d, u, 3.5, 50);
    } else if (t < s + .45) u.set(p + l * .35, .65, 0), d.set(p - l * 2.1, .52, 3.3), n.cam.set(d, u, 6.5, 50);else if (t < c + .3) u.set(f + l * 1.3, 1.2, 0), d.set(f - l * 1.1, 1.35, 3.6), n.cam.set(d, u, 3.5, 46);else {
      let e = (f + p) / 2;
      u.set(e + l * .6, 1, 0), d.set(e, 1.8, 7.2), n.cam.set(d, u, 2.5, 46);
    }
  }
  dispose() {
    let e = this.d;
    e.audio.stopSuperBed(.3), e.audio.stopEngine(.3), e.targetRig.root.scale.set(1, 1, 1), e.targetRig.root.visible = !0, e.scene.remove(this.root);
    let t = new Set();
    this.root.traverse(e => {
      let n = e;
      n.geometry && !n.geometry.userData.shared && n.geometry.dispose();
      let r = n.material;
      r && (Array.isArray(r) ? r : [r]).forEach(e => t.add(e));
    });
    for (let e of t) e.userData.shared || e.dispose();
  }
};
