/* Recovered game source. Shared bindings follow files.json order. */
H_ = rv, k(rv, `IGNITE`, .35), k(rv, `GLARE`, .85), k(rv, `POINT`, 1.2), k(rv, `ARRIVE`, 1.5), k(rv, `SLAMS`, [2.65, 3.35, 4.05]), k(rv, `CRUSH`, H_.SLAMS[2]), k(rv, `STOP`, H_.CRUSH + .55), k(rv, `REVERSE`, H_.CRUSH + .95), k(rv, `END`, H_.CRUSH + 2.6), k(rv, `GAP`, 2.6), k(rv, `HALF_LEN`, 1.6), k(rv, `ENTRY`, 9.5), k(rv, `BUCKET_REACH`, 1.35), k(rv, `LIFT_ANGLE`, 1.2);
function iv() {
  if (typeof document > `u`) return null;
  let e = document.createElement(`canvas`);
  e.width = 256, e.height = 256;
  let t = e.getContext(`2d`);
  if (!t) return null;
  t.fillStyle = `#d81f26`, t.fillRect(0, 0, 256, 256), t.fillStyle = `#ffd21a`, t.fillRect(28, 64, 200, 128), t.strokeStyle = `#1a1a1a`, t.lineWidth = 8, t.strokeRect(28, 64, 200, 128), t.fillStyle = `#1a1a1a`, t.font = `bold 96px Impact, "Arial Black", sans-serif`, t.textAlign = `center`, t.textBaseline = `middle`, t.fillText(`E20`, 128, 132);
  let n = new fe(e);
  return n.colorSpace = Le, n;
}
var av = e => new h({
    color: e,
    transparent: !0,
    opacity: 0,
    blending: 2,
    depthWrite: !1
  }),
  ov = class e extends ou {
    constructor(e) {
      super(e), k(this, `root`, new x()), k(this, `hole`, void 0), k(this, `rim`, void 0), k(this, `machine`, void 0), k(this, `gears`, []), k(this, `tankGlow`, void 0), k(this, `cane`, void 0), k(this, `machineX`, void 0), k(this, `stream`, void 0), k(this, `match`, void 0), k(this, `matchFlame`, void 0), k(this, `flames`, []), k(this, `fireGlow`, void 0), k(this, `fireLight`, void 0), k(this, `holePos`, new O()), k(this, `flickFrom`, new O()), k(this, `startX`, void 0), k(this, `edgeX`, void 0), k(this, `f`, void 0);
      let t = e.caster,
        n = e.target;
      this.f = t.facing, e.scene.add(this.root), this.holePos.set(n.x, .02, 0), this.startX = t.x, this.edgeX = Math.max(-j, Math.min(j, n.x - this.f * 2.95)), this.machineX = n.x - this.f * 1.15, this.hole = new C(new ge(.75, 32), new h({
        color: 328707
      })), this.hole.rotation.x = -Math.PI / 2, this.hole.position.copy(this.holePos), this.hole.scale.setScalar(.001);
      let r = new he(.72, .95, 32, 1),
        i = r.attributes.position;
      for (let e = 0; e < i.count; e++) if (Math.hypot(i.getX(e), i.getY(e)) > .8) {
        let t = 1 + (Math.sin(e * 7.3) * .5 + .5) * .18;
        i.setXY(e, i.getX(e) * t, i.getY(e) * t);
      }
      this.rim = new C(r, new E({
        color: 2827810,
        roughness: 1
      })), this.rim.rotation.x = -Math.PI / 2, this.rim.position.copy(this.holePos).setY(.025), this.rim.scale.setScalar(.001), this.root.add(this.hole, this.rim);
      let a = this.f;
      this.machine = new x();
      let o = new E({
          color: 2067004,
          roughness: .45,
          metalness: .3
        }),
        s = new E({
          color: 15909424,
          roughness: .5,
          metalness: .2
        }),
        l = new E({
          color: 9080985,
          roughness: .3,
          metalness: .8
        }),
        u = (e, t, n, r, i, a, o = 0) => {
          let s = new C(new T(e, t, n), r);
          return s.position.set(i, a, o), s.castShadow = !0, this.machine.add(s), s;
        };
      u(1, .14, .8, l, 0, .07);
      let d = iv();
      u(.85, .85, .65, [o, o, o, o, new E({
        map: d,
        color: d ? 16777215 : 16765466,
        roughness: .5
      }), o], 0, .56), u(.89, .06, .69, s, 0, .22), u(.89, .06, .69, s, 0, .98);
      let f = new C(new D(.16, .09, .3, 14, 1, !0), new E({
        color: 6976900,
        metalness: .8,
        roughness: .3,
        side: 2
      }));
      f.rotation.z = Math.PI / 2, f.position.set(-a * .57, .78, 0), this.machine.add(f);
      let p = new C(new ge(.09, 14), new h({
        color: 526344
      }));
      p.rotation.y = -a * Math.PI / 2, p.position.set(-a * .426, .78, 0), this.machine.add(p), this.tankGlow = new h({
        color: 3811848
      });
      let m = new C(new ge(.11, 20), this.tankGlow);
      m.position.set(a * .25, .75, .331), this.machine.add(m);
      for (let [e, t, n] of [[-.25, .42, .1], [-.1, .38, .07]]) {
        let r = new C(new D(n, n, .04, 10), s);
        r.rotation.x = Math.PI / 2, r.position.set(a * e, t, .34), this.machine.add(r), this.gears.push(r);
      }
      let g = new C(new D(.05, .05, .45, 10), l);
      g.position.set(a * .6, .72, 0), g.rotation.z = a * .9, this.machine.add(g), this.machine.position.set(this.machineX, -1.6, -.15), this.machine.visible = !1, this.root.add(this.machine), this.cane = new x();
      let _ = new E({
          color: 10270778,
          roughness: .6
        }),
        v = new E({
          color: 6254114,
          roughness: .7
        });
      for (let [e, t] of [[0, 0], [.05, .04], [.05, -.04]]) {
        let n = new C(new D(.025, .028, 1.2, 8), _);
        n.position.set(0, e, t), this.cane.add(n);
        for (let e = -4; e <= 4; e++) {
          let t = new C(new pe(.027, .006, 4, 10), v);
          t.rotation.x = Math.PI / 2, t.position.set(0, e * .14, 0), n.add(t);
        }
      }
      this.cane.visible = !1, this.root.add(this.cane), this.stream = new C(new D(.012, .02, 1, 6, 1, !0), av(16757818)), this.root.add(this.stream), this.match = new x();
      let y = new C(new D(.009, .009, .14, 5), new E({
          color: 15255696
        })),
        b = new C(new w(.012, 6, 5), new E({
          color: 9048080
        }));
      b.position.y = .07, this.matchFlame = M(16752672, .3, 0), this.matchFlame.position.y = .1, this.match.add(y, b, this.matchFlame), this.match.visible = !1, this.root.add(this.match);
      for (let e = 0; e < 11; e++) {
        let t = new C(new ie(.65, 1.4, 10, 1, !0), av(e % 3 == 0 ? 13138448 : e % 3 == 1 ? 11551240 : 9052160));
        t.position.copy(this.holePos), t.userData = {
          ph: e * 1.7,
          dx: (Math.random() - .5) * 1,
          dz: (Math.random() - .5) * .7
        }, this.flames.push(t), this.root.add(t);
      }
      this.fireGlow = M(16740368, 8.5, 0), this.fireGlow.position.copy(this.holePos).setY(2.6), this.root.add(this.fireGlow), this.fireLight = new c(16742944, 0, 12, 2), this.fireLight.position.copy(this.holePos).setY(1.2), this.root.add(this.fireLight);
    }
    carryPose(e, t) {
      return F(Pl(e, t, 1, `nitin`), {
        rShF: .9,
        rShO: .15,
        rEl: 1.2,
        rHand: 0,
        lShF: .9,
        lShO: .15,
        lEl: 1.2,
        lHand: 0
      });
    }
    feedPose(e, t) {
      return F(V(e, `nitin`), {
        spineF: .2 * t,
        rShF: .9 + .6 * t,
        rShO: .1,
        rEl: 1.2 - .9 * t,
        rHand: 0,
        lShF: .9 + .6 * t,
        lShO: .1,
        lEl: 1.2 - .9 * t,
        lHand: 0
      });
    }
    watchPose(e) {
      let t = Math.sin(e * 5) * .05;
      return F(V(e, `nitin`), {
        headF: .15,
        rShF: 1.2 + t,
        rShO: .55,
        rEl: .2,
        rHand: 1,
        lShF: .35,
        lShO: .25,
        lEl: 1.9,
        lHand: 0
      });
    }
    strikePose(e) {
      let t = Math.sin(e * 18) * .06;
      return F(V(e, `nitin`), {
        headF: .35,
        spineF: .08,
        rShF: .75 + t,
        rShO: -.3,
        rEl: 1.55,
        rHand: 0,
        lShF: .7,
        lShO: -.3,
        lEl: 1.5,
        lHand: 0
      });
    }
    flickPose(e) {
      return F(V(e, `nitin`), {
        spineT: -.15,
        rShF: 1.5,
        rShO: .1,
        rEl: .15,
        rHand: 1,
        lShF: .3,
        lEl: .4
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
        c = this.f,
        l = e => a >= e && i < e,
        u = R(L((a - r.CRACK) / .35)),
        d = a > r.OUT ? z(L((a - r.OUT) / .5)) : 0;
      if (this.hole.scale.setScalar(Math.max(.001, u * (1 - d))), this.rim.scale.setScalar(Math.max(.001, u * (1 - d))), l(r.CRACK) && (n.audio.thunder(), n.cam.shake(.25, .4), n.fx.dust(this.v1.copy(this.holePos), 2), n.fx.particles.emit(this.v1.copy(this.holePos).setY(.1), {
        count: 40,
        speed: 3.5,
        color: 3814962,
        life: .7,
        size: .18,
        gravity: 9,
        drag: .8,
        jitter: .5
      }), n.popup(`GADDHA!`, this.v1.copy(this.holePos).setY(1.9), `#ffb43a`)), a < r.CRACK) this.targetPose = null;else if (a < r.SINK) {
        let e = Math.sin((a - r.CRACK) * 16);
        this.targetPose = F(V(a, s.char.id), {
          spineF: -.25 - .08 * e,
          headF: -.3,
          lShF: 2 + .7 * e,
          rShF: 2 - .7 * e,
          lShO: .6,
          rShO: .6,
          lEl: .4,
          rEl: .4
        }), l(r.CRACK + .25) && n.speech(`target`, `Arre arre... yeh gaddha kahan se aaya?!`);
      } else if (a < r.GONE) {
        let e = L((a - r.SINK) / (r.GONE - r.SINK));
        s.y = -2.6 * e * e, this.targetPose = F(V(a, s.char.id), {
          lShF: 3,
          rShF: 3,
          lShO: .3,
          rShO: .3,
          lEl: .15,
          rEl: .15,
          headF: -.5,
          spineF: -.15
        }), l(r.SINK) && (n.speech(`target`, `Arey pothole!!`), n.popup(`AAAAAH!`, this.v1.copy(this.holePos).setY(1.6), `#ffffff`), n.audio.whoosh());
      } else a < r.OUT && (l(r.GONE) && (n.audio.thud(), n.cam.shake(.15, .3), n.fx.particles.emit(this.v1.copy(this.holePos).setY(.15), {
        count: 45,
        speed: 2.2,
        color: 7035464,
        life: 1.1,
        size: .45,
        gravity: -1.2,
        drag: 2,
        jitter: .35
      })), n.targetRig.root.visible = !1);
      if (a < r.WALK) this.casterPose = V(a, `nitin`);else if (a < r.POUR) {
        let e = z(L((a - r.WALK) / (r.POUR - r.WALK - .1)));
        o.x = this.startX + (this.edgeX - this.startX) * e, this.casterPose = this.carryPose(a, Math.abs(o.x - this.startX));
      } else if (a < r.FLOW) this.casterPose = this.feedPose(a, z(L((a - r.POUR) / (r.FLOW - r.POUR - .1))));else if (a < r.MATCH) this.casterPose = I(this.feedPose(a, 1), this.watchPose(a), R((a - r.FLOW) / .4));else if (a < r.FLICK) this.casterPose = I(this.watchPose(a), this.strikePose(a), R((a - r.MATCH) / .25));else if (a < r.TURN) this.casterPose = I(this.strikePose(a), this.flickPose(a), R((a - r.FLICK) / .12));else {
        l(r.TURN) && (o.facing = -c);
        let e = Math.max(0, a - r.FIRE) * .55;
        o.x = Math.max(-j, Math.min(j, this.edgeX - c * e)), this.casterPose = a < r.FIRE ? V(a, `nitin`) : Pl(a, e, 1, `nitin`);
      }
      l(.3) && n.speech(`caster`, `Gaddha-mukt Bharat... ek minute.`), this.stepMachine(a, i, t), this.stepMatch(a, i), this.stepFire(a, i, t), l(r.OUT) && (n.targetRig.root.visible = !0, this.landSuperHit(s.hp, c, 0, 0), this.layFlat(), n.fx.particles.emit(this.v1.copy(this.holePos).setY(.5), {
        count: 40,
        speed: 2,
        color: 2763306,
        life: 1,
        size: .4,
        gravity: -1,
        drag: 2
      }), n.audio.poof()), a >= r.OUT && (this.targetPose = Ul(a, Math.max(0, .08 - (a - r.OUT) * .08))), this.stepCamera(a), a >= r.END && (o.y = 0, this.done = !0);
    }
    stepMachine(t, n, r) {
      let i = e,
        a = this.d,
        o = this.f,
        s = this.machine,
        c = e => t >= e && n < e;
      c(i.RISE) && (s.visible = !0, a.fx.dust(this.v1.set(this.machineX, .05, -.15), 1.6), a.fx.particles.emit(this.v1.set(this.machineX, .3, 0), {
        count: 40,
        speed: 2.6,
        color: 9077368,
        life: .7,
        size: .4,
        gravity: -.6,
        drag: 2.4,
        jitter: .4
      }), a.audio.horn(.32), a.popup(`GANNA → E20!`, this.v1.set(this.machineX, 2, .3), `#3dff7a`)), c(i.HIDE) && (a.fx.particles.emit(this.v1.set(this.machineX, .3, 0), {
        count: 30,
        speed: 2,
        color: 9077368,
        life: .6,
        size: .35,
        gravity: -.6,
        drag: 2.4,
        jitter: .4
      }), a.audio.poof());
      let l = R(L((t - i.RISE) / .45)),
        u = z(L((t - i.HIDE) / .5)),
        d = t >= i.POUR + .4 && t < i.POUR_END;
      s.position.y = -1.6 + 1.6 * l - 1.7 * u + (d ? Math.sin(t * 40) * .01 : 0), s.position.x = this.machineX + (d ? (Math.random() - .5) * .015 : 0), t >= i.HIDE + .55 && (s.visible = !1);
      for (let [e, t] of this.gears.entries()) t.rotation.y += r * (d ? 14 : 2) * (e ? -1.5 : 1);
      let f = L((t - i.FLOW + .4) / .6) * (1 - L((t - i.POUR_END) / .3));
      this.tankGlow.color.setRGB(.23 + .77 * f, .16 + .55 * f, .03 + .1 * f);
      let p = t >= i.WALK && t < i.FLOW;
      if (this.cane.visible = p, p) {
        let e = a.casterRig.handWorld(`l`, this.v1),
          n = a.casterRig.handWorld(`r`, this.v2),
          c = this.v3.copy(e).add(n).multiplyScalar(.5),
          l = new O(this.machineX - o * .72, s.position.y + .78, -.15),
          u = t < i.POUR ? 0 : z(L((t - i.POUR) / (i.FLOW - i.POUR - .1))),
          d = L(u / .3),
          f = 1.2 * (1 - .92 * L((u - .3) / .7)),
          p = this.v1.copy(l).setX(l.x - f / 2 * o);
        this.cane.position.lerpVectors(c, p, d), this.cane.rotation.set(0, 0, o * Math.PI / 2), this.cane.scale.set(1, f / 1.2, 1), t >= i.POUR + .3 && Math.random() < r * 30 && (a.fx.particles.emit(l, {
          count: 3,
          speed: 1.4,
          color: 12113994,
          life: .35,
          size: .08,
          gravity: 4,
          drag: 2
        }), Math.random() < .15 && a.audio.plop());
      }
      c(i.POUR + .4) && a.audio.metalCrunch();
      let m = this.stream.material;
      if (!(t >= i.FLOW && t < i.POUR_END)) {
        m.opacity = 0;
        return;
      }
      c(i.FLOW) && a.popup(`E20!`, this.v1.set(this.machineX + o * .6, 1.5, .3), `#ffd21a`);
      let h = this.v2.set(this.machineX + o * .82, s.position.y + .55, -.15),
        g = this.v3.copy(this.holePos).setY(.02);
      g.x = this.holePos.x - o * .25, this.stream.position.copy(h).add(g).multiplyScalar(.5), this.stream.scale.set(1.6, h.distanceTo(g), 1.6), this.stream.quaternion.setFromUnitVectors(new O(0, 1, 0), g.clone().sub(h).normalize()), m.opacity = .75 + Math.random() * .2, Math.random() < r * 40 && a.fx.particles.emit(g, {
        count: 2,
        speed: .8,
        color: 16757818,
        life: .3,
        size: .09,
        gravity: 3,
        drag: 2
      }), Math.random() < r * 4 && a.audio.plop();
    }
    stepMatch(t, n) {
      let r = e,
        i = this.d,
        a = this.matchFlame.material;
      if (t < r.MATCH || t >= r.FIRE) {
        this.match.visible = !1;
        return;
      }
      this.match.visible = !0;
      let o = t >= r.MATCH + .25;
      if (t >= r.MATCH + .25 && n < r.MATCH + .25 && (i.audio.snap(), i.fx.particles.emit(i.casterRig.handWorld(`r`, this.v1), {
        count: 10,
        speed: 1.2,
        color: 16760896,
        life: .25,
        size: .06,
        drag: 3
      }), i.popup(`TSSK!`, this.v1.setY(this.v1.y + .4), `#ffb43a`)), a.opacity = o ? .8 + Math.random() * .2 : 0, this.matchFlame.scale.setScalar(o ? .3 + Math.random() * .08 : .01), t < r.FLICK) i.casterRig.handWorld(`r`, this.v1), this.match.position.copy(this.v1), this.match.rotation.set(0, 0, .4), this.flickFrom.copy(this.v1);else {
        let e = L((t - r.FLICK) / (r.FIRE - r.FLICK));
        this.match.position.lerpVectors(this.flickFrom, this.holePos, e), this.match.position.y += Math.sin(e * Math.PI) * .6, this.match.rotation.z += .5;
      }
    }
    stepFire(t, n, r) {
      let i = e,
        a = this.d;
      if (t >= i.FIRE && n < i.FIRE && (a.audio.superRelease(`bulldozer`), a.audio.thunder(), a.flash(`rgba(255,160,60,0.6)`, 220), a.cam.shake(.5, .7), a.fx.particles.emit(this.v1.copy(this.holePos).setY(.4), {
        count: 160,
        speed: 8,
        color: 16747040,
        life: 1,
        size: .5,
        gravity: -3,
        drag: 1.4,
        jitter: .6
      }), a.popup(`DHADAAM!`, this.v1.copy(this.holePos).setY(4.2), `#ff7a10`), a.arena.cheer(2)), sv(t, n, i.FIRE + .6) && a.speech(`caster`, `Quality ka koi compromise nahi!`), t < i.FIRE) return;
      let o = R(L((t - i.FIRE) / .35)) * (t > i.OUT - .4 ? 1 - L((t - (i.OUT - .4)) / .5) : 1);
      this.flames.forEach((e, n) => {
        let r = e.userData,
          i = .75 + Math.sin(t * (13 + n) + r.ph) * .2 + Math.random() * .15,
          a = (3 + n % 3 * 1.1) * i * o;
        e.scale.set(Math.max(.001, o * (1.2 + n % 2 * .6)), Math.max(.001, a), Math.max(.001, o * (1.2 + n % 2 * .6))), e.position.set(this.holePos.x + r.dx * o, a * .8, this.holePos.z + r.dz * o), e.material.opacity = .32 * o;
      }), this.fireGlow.material.opacity = .35 * o * (.85 + Math.random() * .15), this.fireLight.intensity = 10 * o * (.8 + Math.random() * .3), o > .05 && (Math.random() < r * 80 && a.fx.particles.emit(this.v1.copy(this.holePos).setY(.4 + Math.random() * 2.5), {
        count: 3,
        speed: 2,
        color: Math.random() < .5 ? 16756784 : 16734736,
        life: .6,
        size: .3,
        gravity: -4,
        drag: 1.2,
        jitter: .4
      }), Math.random() < r * 18 && a.fx.particles.emit(this.v1.copy(this.holePos).setY(3.8), {
        count: 3,
        speed: .9,
        color: 2762276,
        life: 1.6,
        size: .8,
        gravity: -1.5,
        drag: 1,
        jitter: .5
      }));
    }
    stepCamera(t) {
      let n = e,
        r = this.d,
        i = r.caster,
        a = this.f,
        o = this.v1,
        s = this.v2,
        c = this.holePos.x;
      if (t < n.CRACK) o.set(i.x + a * .2, 1.45, 0), s.set(i.x + a * 1.2, 1.55, 2.6), r.cam.set(s, o, t < .15 ? 10 : 4, 38);else if (t < n.WALK) o.set(c, .5, 0), s.set(c - a * 1.4, 2.5, 3.6), r.cam.set(s, o, 4, 44);else if (t < n.FLOW) o.set((i.x + c) / 2, .8, 0), s.set((i.x + c) / 2 - a * .3, 1.7, 4.4), r.cam.set(s, o, 3, 42);else if (t < n.FLOW + 1.5) {
        let e = (t - n.FLOW) / 1.5,
          i = this.machineX;
        o.set(i + a * .55, .55, -.1), s.set(i - a * (.35 - e * .3), .75 + e * .1, 2 - e * .35), r.cam.set(s, o, t < n.FLOW + .1 ? 12 : 2.2, 38);
      } else if (t < n.FLICK) o.set(i.x + a * .18, 1.45, 0), s.set(i.x + a * 1.05, 1.55, 1.25), r.cam.set(s, o, t < n.FLOW + 1.6 ? 12 : 3, 36);else {
        let e = (i.x + c) / 2;
        o.set(e, 1.5, 0), s.set(e, 2.3, 8), r.cam.set(s, o, t < n.FLICK + .1 ? 12 : 2.5, 44);
      }
    }
    dispose() {
      let e = this.d;
      e.audio.stopSuperBed(.3), e.targetRig.root.visible = !0, e.target.y = 0, e.scene.remove(this.root), this.root.traverse(e => {
        let t = e;
        t.geometry && t.geometry.dispose();
      });
    }
  };
k(ov, `CRACK`, 1.1), k(ov, `SINK`, 1.9), k(ov, `GONE`, 2.65), k(ov, `WALK`, 2.75), k(ov, `RISE`, 2.85), k(ov, `POUR`, 3.55), k(ov, `FLOW`, 4.2), k(ov, `POUR_END`, 5.7), k(ov, `HIDE`, 5.75), k(ov, `MATCH`, 6.05), k(ov, `FLICK`, 6.8), k(ov, `TURN`, 7.05), k(ov, `FIRE`, 7.2), k(ov, `OUT`, 8.95), k(ov, `END`, 9.45);
function sv(e, t, n) {
  return e >= n && t < n;
}
var cv = 16763196,
  lv = 9427199,
  uv = new O(0, 1, 0),
  dv = N ? 34 : 60,
  fv = 2;
function pv() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 512;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(200, 190, 30, 256, 256, 256);
  n.addColorStop(0, `#fff3b8`), n.addColorStop(.55, `#ffc93c`), n.addColorStop(1, `#9a6400`), t.fillStyle = n, t.beginPath(), t.arc(256, 256, 252, 0, Math.PI * 2), t.fill(), t.strokeStyle = `rgba(110,70,0,0.9)`, t.lineWidth = 10, t.beginPath(), t.arc(256, 256, 226, 0, Math.PI * 2), t.stroke();
  for (let e = 0; e < 60; e++) {
    let n = e / 60 * Math.PI * 2;
    t.lineWidth = e % 5 == 0 ? 7 : 3, t.beginPath(), t.moveTo(256 + Math.sin(n) * 206, 256 - Math.cos(n) * 206), t.lineTo(256 + Math.sin(n) * 220, 256 - Math.cos(n) * 220), t.stroke();
  }
  t.fillStyle = `#6b4300`, t.font = `bold 34px Impact, sans-serif`, t.textAlign = `center`, t.textBaseline = `middle`, t.fillText(`TIME IS MONEY`, 256, 330), t.font = `bold 26px Impact, sans-serif`, t.fillText(`BROTHER`, 256, 362);
  let r = new fe(e);
  return r.colorSpace = Le, r;
}
var mv = class e extends ou {
  constructor(e) {
    super(e), k(this, `root`, new x()), k(this, `clock`, new x()), k(this, `clockGlow`, void 0), k(this, `minuteHand`, void 0), k(this, `hourCoins`, []), k(this, `coins`, []), k(this, `headGlow`, void 0), k(this, `wheel`, void 0), k(this, `wheelGlow`, void 0), k(this, `flip`, void 0), k(this, `streak`, void 0), k(this, `trail`, []), k(this, `head`, new O()), k(this, `headGoal`, new O()), k(this, `slammed`, !1), k(this, `lifted`, !1), k(this, `flipCaught`, !1), k(this, `struck`, 0), k(this, `startX`, void 0), k(this, `look`, new O()), k(this, `pos`, new O()), this.startX = e.caster.x, e.scene.add(this.root);
    let t = new E({
        color: cv,
        emissive: 11565056,
        emissiveIntensity: .65,
        metalness: .3,
        roughness: .32
      }),
      n = new D(.12, .12, .026, 24);
    n.rotateX(Math.PI / 2);
    let r = (e.caster.x + e.target.x) / 2;
    this.clock.position.set(r, 3.5, -2.6);
    let i = new C(new ge(1.9, 64), new h({
      map: pv(),
      transparent: !0
    }));
    this.clock.add(i);
    let a = new C(new pe(1.92, .1, 12, 72), t);
    this.clock.add(a), this.minuteHand = new C(new T(.08, 1.4, .04), new h({
      color: 5904906
    })), this.minuteHand.geometry.translate(0, .65, .04), this.clock.add(this.minuteHand);
    for (let e = 0; e < 12; e++) {
      let r = e / 12 * Math.PI * 2,
        i = new C(n, t);
      i.scale.setScalar(1.6), i.position.set(Math.sin(r) * 1.5, Math.cos(r) * 1.5, .06), this.clock.add(i), this.hourCoins.push(i);
    }
    this.clockGlow = M(16765024, 7.5, 0), this.clockGlow.position.z = -.05, this.clock.add(this.clockGlow), this.clock.scale.setScalar(.01), this.root.add(this.clock);
    for (let e = 0; e < dv; e++) {
      let r = new C(n, t);
      r.visible = !1, r.scale.setScalar(1.6 - e / dv * .9), this.root.add(r), this.coins.push(r);
    }
    this.headGlow = M(16769162, 1.6, 0), this.root.add(this.headGlow);
    let o = new D(.95, .95, .16, 48);
    o.rotateX(Math.PI / 2), this.wheel = new C(o, t), this.wheel.visible = !1, this.root.add(this.wheel), this.wheelGlow = M(16765024, 3.4, 0), this.root.add(this.wheelGlow), this.flip = new C(n, t), this.flip.visible = !1, this.root.add(this.flip), this.streak = M(16769162, 1, 0), this.root.add(this.streak);
  }
  dashAt(t) {
    let n = e.DASHES;
    for (let e = n.length - 1; e >= 0; e--) if (t >= n[e].at) return n[e];
    return null;
  }
  step(t) {
    let n = this.d,
      {
        PEEL: r,
        FREEZE: i,
        SLAM: a,
        LIFT: o,
        END: s
      } = e,
      c = this.t;
    this.advance(t, s);
    let l = this.t,
      u = n.caster,
      d = n.target,
      f = e => l >= e && c < e;
    n.clipTime() === null && f(.1) && n.speech(`caster`, `Money follows, brother!`), f(a + .9) && n.speech(`caster`, `Main nahi bhaagta, yeh mere peeche aata hai!`), this.stepClock(l, c, t);
    let p = L((l - i) / .25) * (1 - L((l - a) / .3));
    n.arena.setMood(p * .75), f(i) && (n.audio.eyeZing(), n.audio.reverseBeeps(5), n.flash(`rgba(140,200,255,0.55)`, 260), n.fx.shockwave(this.v1.copy(this.clock.position), lv, .8, 4, !0), n.fx.shockwave(this.v1.set(d.x, .06, 0), lv, .6, 2.4), n.popup(`TIME FREEZE!`, this.v2.set(d.x, 2.5, .3), `#8fd8ff`), n.cam.shake(.15, .3)), p > .5 && Math.random() < (N ? .3 : .6) && (this.v1.set(d.x + (Math.random() - .5) * 3, Math.random() * 2.4, (Math.random() - .5) * 1.5), n.fx.particles.emit(this.v1, {
      count: 1,
      speed: .4,
      color: lv,
      life: 1.1,
      size: .07,
      gravity: -1.2,
      drag: 1
    })), this.slammed ? l < o ? this.targetPose = this.squashedPose(l) : (this.targetPose = null, d.update(et(), u.x)) : (this.targetPose = Kl(l >= i ? i : l, d.char.id), this.settleTarget(t), f(i + .25) && n.speech(`target`, `Arre! Main hil kyun nahi pa raha?!`)), this.slammed && !this.lifted && l >= o && (this.lifted = !0, this.landSuperHit(d.hp, u.facing, 3.4, 6), n.audio.thud(), n.audio.kaching(1), n.cam.shake(.2, .3)), this.stepSquash(l), this.stepCaster(l, c), this.stepDragon(l, c), this.stepWheel(l, c), this.stepFlip(l), this.stepCamera(l), f(r) && n.audio.snap(), l >= s && (n.arena.setMood(0), u.y = 0, this.done = !0);
  }
  stepClock(t, n, r) {
    let i = this.d,
      {
        PEEL: a,
        FREEZE: o,
        WHEEL: s
      } = e,
      c = R(L((t - .05) / .8)) * (1 - z(L((t - s) / .5)));
    if (this.clock.scale.setScalar(Math.max(.01, c)), this.clock.visible = c > .02, this.clockGlow.material.opacity = .55 * c, t < o) {
      let e = Math.floor(t * 4);
      this.minuteHand.rotation.z = -e * .12, e !== Math.floor(n * 4) && t < a && i.audio.snap();
    } else this.minuteHand.rotation.z += r * 12;
    this.hourCoins.forEach((e, r) => {
      let o = a + r * .05;
      e.visible = t < o, t >= o && n < o && (i.audio.kaching(.25 + r * .03), e.getWorldPosition(this.v1), i.fx.particles.emit(this.v1, {
        count: 6,
        speed: 1.4,
        color: cv,
        life: .5,
        size: .07,
        drag: 2
      }));
    });
  }
  stepCaster(t, n) {
    let r = this.d,
      i = r.caster,
      a = r.target,
      {
        FREEZE: o,
        SLAM: s
      } = e,
      c = this.streak.material;
    if (c.opacity = Math.max(0, c.opacity - .08), this.casterPose = V(t, `ravi`), t >= s + .4) {
      i.x += (this.startX - i.x) * .12, i.facing = a.x >= i.x ? 1 : -1, this.casterClip = {
        name: `dance`,
        time: t - s + .6,
        loop: !0,
        fade: .25
      };
      return;
    }
    let l = t >= o ? this.dashAt(t) : null;
    if (!l) {
      this.casterClip = {
        name: `stance`,
        time: t,
        loop: !0,
        fade: .2
      };
      return;
    }
    if (t >= l.at && n < l.at) {
      let e = a.x + l.side * .8;
      r.audio.whoosh(), this.streak.position.set((i.x + e) / 2, 1.1, .1), this.streak.scale.set(Math.max(.6, Math.abs(e - i.x) + .6), .5, 1), c.opacity = .95, r.fx.particles.emit(this.v1.set(i.x, 1, 0), {
        count: 20,
        speed: 2.5,
        color: cv,
        life: .5,
        size: .1,
        drag: 2
      }), i.x = e, i.facing = l.side > 0 ? -1 : 1;
    }
    let u = L((t - l.at) / ((l.hit - l.at) * 2.2));
    this.casterClip = {
      name: l.clip,
      time: l.from + (l.to - l.from) * u,
      fade: .06
    }, t >= l.hit && n < l.hit && (this.struck++, this.v1.set(a.x - i.facing * .2, 1.25, .2), r.fx.hitSpark(this.v1, 1.3, !1, i.facing), r.fx.shockwave(this.v1, cv, .4, 1.6, !0), r.fx.particles.emit(this.v1, {
      count: N ? 20 : 40,
      speed: 5,
      color: cv,
      life: .7,
      size: .1,
      gravity: 7,
      drag: 1
    }), r.audio.hit(1.3), r.audio.kaching(.7), r.cam.shake(.2, .2), r.popup(l.word, this.v2.set(a.x, 2.1 + this.struck * .25, .3), l.color));
  }
  stepDragon(t, n) {
    let r = this.d,
      i = r.caster,
      a = r.target,
      {
        PEEL: o,
        DRAGON_UP: s,
        FREEZE: c,
        WHEEL: l
      } = e,
      u = this.headGlow.material;
    if (t < o || t >= l + .3) {
      this.coins.forEach(e => e.visible = !1), u.opacity = 0;
      return;
    }
    let d = t >= c ? this.dashAt(t) : null;
    if (t < s) {
      let e = z(L((t - o) / (s - o)));
      this.headGoal.lerpVectors(this.clock.position, this.v1.set(i.x - i.facing * .6, 1.6, .6), e);
    } else if (t >= l - .25) this.headGoal.set(a.x, 3.2, 0);else if (d && t < d.hit + .15) {
      let e = L((t - d.at) / (d.hit - d.at));
      this.headGoal.set(a.x - d.side * .2 * (1 - e), 1.25 + .8 * (1 - e), .4);
    } else this.headGoal.set(i.x + Math.sin(t * 3.1) * 1.1, 1.5 + Math.sin(t * 4.7) * .5, .5 + Math.cos(t * 3.1) * .8);
    this.trail.length === 0 && this.head.copy(this.clock.position), this.head.lerp(this.headGoal, t < s ? .25 : .18), this.trail.unshift(this.head.clone()), this.trail.length > dv * fv + 2 && this.trail.pop();
    let f = Math.round(12 + (dv - 12) * R(L((t - s + .3) / 1.2))),
      p = 1 - L((t - l) / .3);
    this.coins.forEach((e, n) => {
      let r = this.trail[Math.min(this.trail.length - 1, n * fv)];
      e.visible = n < f && p > 0, e.visible && (e.position.copy(r), e.position.y += Math.sin(t * 9 - n * .4) * .05, e.rotation.set(0, t * 7 + n * .5, 0), t >= l - .25 && e.position.lerp(this.headGoal, L((t - l + .25) / .5)));
    }), this.headGlow.position.copy(this.head), u.opacity = .75 * p, t < c && Math.random() < .35 && this.d.audio.kaching(.08), t >= s && n < s && r.audio.coins(12);
  }
  stepWheel(t, n) {
    let r = this.d,
      {
        WHEEL: i,
        SLAM: a,
        LIFT: o
      } = e,
      s = r.target,
      c = this.wheelGlow.material;
    if (t < i) {
      this.wheel.visible = !1, c.opacity = 0;
      return;
    }
    this.wheel.visible = !0, r.targetRig.headWorld(this.v3);
    let l = this.v3.y + .2 * this.squash(t) + .08;
    if (t < a - .3) {
      let e = R(L((t - i) / .45));
      this.wheel.scale.setScalar(Math.max(.05, e)), this.wheel.position.set(s.x, 3.2, 0), this.wheel.rotation.set(z(L((t - i) / .45)) * (Math.PI / 2), 0, t * 10), c.opacity = .6 * e, t >= i && n < i && (r.audio.coins(16), r.flash(`rgba(255,240,170,0.4)`, 90));
    } else if (t < a) {
      let e = L((t - a + .3) / .3);
      this.wheel.scale.setScalar(1), this.wheel.position.set(s.x, 3.2 + (l - 3.2) * e * e, 0), this.wheel.rotation.set(Math.PI / 2, 0, t * 10), c.opacity = .6;
    } else if (t < o) {
      this.slammed || this.slam();
      let e = t - a;
      this.wheel.position.set(s.x, l, 0), this.wheel.rotation.set(Math.PI / 2 + Math.sin(e * 40) * .05 * Math.exp(-e * 5), 0, this.wheel.rotation.z), c.opacity = .6;
    } else {
      let e = L((t - o) / .5);
      this.wheel.position.y = l + 1.4 * R(e), this.wheel.position.z = -.4 * e, this.wheel.rotation.set(Math.PI / 2 + e * 1.2, 0, t * 14), this.wheel.scale.setScalar(Math.max(.01, 1 - e)), c.opacity = .6 * (1 - e);
    }
    this.wheelGlow.position.copy(this.wheel.position);
  }
  squash(t) {
    let {
      SLAM: n,
      LIFT: r
    } = e;
    if (!this.slammed || t < n) return 1;
    if (t < r) return 1 - .58 * R(L((t - n) / .12));
    let i = t - r;
    return i > .6 ? 1 : 1 + Math.sin(i * 22) * .35 * Math.exp(-i * 7);
  }
  stepSquash(e) {
    if (!this.slammed) return;
    let t = this.squash(e),
      n = 1 + (1 - t) * .6;
    this.d.targetRig.root.scale.set(n, t, n);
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
  slam() {
    let e = this.d,
      t = e.target;
    this.slammed = !0, e.audio.superRelease(`tariff`), e.audio.boom(), e.audio.coins(18), e.audio.metalCrunch(), e.flash(`rgba(255,255,255,0.9)`, 220), e.cam.shake(.5, .7), this.v1.set(t.x, .06, 0), e.fx.shockwave(this.v1, cv, .7, 2.8), e.fx.shockwave(this.v2.set(t.x, 1, 0), lv, .6, 3.2, !0), e.fx.dust(this.v1, 2.6), e.fx.particles.emit(this.v1.set(t.x, .6, 0), {
      count: N ? 60 : 120,
      speed: 7,
      color: cv,
      life: 1.2,
      size: .12,
      gravity: 9,
      drag: .8,
      dir: uv,
      spread: 1.2
    }), e.popup(`TIME IS MONEY!`, this.v2.set(t.x, 2.6, .3), `#ffd23f`), e.arena.cheer(1.5);
  }
  stepFlip(t) {
    let n = this.d,
      {
        SLAM: r,
        END: i
      } = e,
      a = r + .55;
    if (t < a || t > i) {
      this.flip.visible = !1;
      return;
    }
    let o = L((t - a) / .6);
    n.casterRig.handWorld(`r`, this.v3), this.flip.visible = !0, this.flip.position.set(this.v3.x, this.v3.y + Math.sin(o * Math.PI) * .75, this.v3.z), this.flip.rotation.set(o * Math.PI * 8, 0, 0), o >= 1 && !this.flipCaught && (this.flipCaught = !0, n.audio.kaching(.7));
  }
  stepCamera(t) {
    let n = this.d,
      {
        DRAGON_UP: r,
        FREEZE: i,
        SLAM: a
      } = e,
      o = n.caster,
      s = n.target,
      c = (o.x + s.x) / 2,
      {
        look: l,
        pos: u
      } = this;
    if (t < r) l.set(this.clock.position.x, 2.4, -1.2), u.set(c, 1.3, 6.4), n.cam.set(u, l, 2.5, 50);else if (t < i) l.set(o.x, 1.4, 0), u.set(o.x + o.facing * 1.2, 1.5, 4.8), n.cam.set(u, l, 3, 46);else if (t < a) {
      let e = Math.sin(t * .9) * 1.4;
      l.set(s.x, 1.5, 0), u.set(s.x + e, 1.6, 5), n.cam.set(u, l, 3.5, 48);
    } else l.set(c, 1.3, -.4), u.set(c, 1.8, 7), n.cam.set(u, l, 2.5, 46);
  }
  dispose() {
    let e = this.d;
    e.arena.setMood(0), e.targetRig.root.scale.set(1, 1, 1), e.scene.remove(this.root);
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
k(mv, `PEEL`, 1.22), k(mv, `DRAGON_UP`, 1.9), k(mv, `FREEZE`, 3.42), k(mv, `WHEEL`, 5.6), k(mv, `SLAM`, 6.5), k(mv, `LIFT`, 7.3), k(mv, `END`, 8.3), k(mv, `DASHES`, [{
  at: 3.75,
  hit: 4,
  clip: `cross`,
  from: .1,
  to: .8,
  side: -1,
  word: `NAAM!`,
  color: `#ffd23f`
}, {
  at: 4.35,
  hit: 4.65,
  clip: `highkick`,
  from: .25,
  to: 1.3,
  side: 1,
  word: `YA!`,
  color: `#ffffff`
}, {
  at: 4.95,
  hit: 5.3,
  clip: `hurricane`,
  from: .46,
  to: 1.8,
  side: -1,
  word: `DAAM!`,
  color: `#ffd23f`
}]);
var hv = 16763196,
  gv = 16747050,
  _v = new O(0, 1, 0),
  vv = 3.9,
  yv = N ? 14 : 32,
  bv = N ? 10 : 22;
function xv(e, t, n, r = !1) {
  let i = document.createElement(`canvas`);
  i.width = e, i.height = t, n(i.getContext(`2d`));
  let a = new fe(i);
  return a.colorSpace = Le, r && (a.repeat.x = -1, a.offset.x = 1), a;
}
function Sv() {
  return xv(512, 200, e => {
    e.fillStyle = `#ffd21f`, e.fillRect(0, 0, 512, 200), e.strokeStyle = `#111`, e.lineWidth = 10, e.strokeRect(5, 5, 502, 190), e.fillStyle = `#111`, e.textAlign = `center`, e.textBaseline = `middle`, e.font = `bold 64px "Noto Sans Devanagari", "Kohinoor Devanagari", sans-serif`, e.fillText(`संसद जंक्शन`, 256, 68), e.font = `bold 60px Impact, sans-serif`, e.fillText(`SANSAD JN.`, 256, 148);
  });
}
function Cv(e) {
  return xv(512, 96, e => {
    e.fillStyle = `#5a0d0d`, e.fillRect(0, 0, 512, 96), e.fillStyle = `#ffd23f`, e.font = `bold 70px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`RAIL RAJA`, 256, 52);
  }, e);
}
function wv() {
  return xv(512, 160, e => {
    e.fillStyle = `#f1e3c0`, e.fillRect(0, 0, 512, 160), e.fillStyle = `#b3121b`, e.fillRect(0, 0, 512, 30), e.fillRect(0, 128, 512, 32), e.fillStyle = `#ffd23f`, e.fillRect(0, 30, 512, 5), e.fillRect(0, 123, 512, 5);
    for (let t = 0; t < 8; t++) {
      let n = 20 + t * 60,
        r = e.createLinearGradient(0, 46, 0, 104);
      r.addColorStop(0, `#fff6c8`), r.addColorStop(1, `#ffb347`), e.fillStyle = r, e.fillRect(n, 46, 40, 56), e.fillStyle = `rgba(60,30,10,0.55)`, e.fillRect(n + 6, 74, 12, 28), e.fillRect(n + 22, 70, 12, 32);
    }
    e.fillStyle = `#fff`, e.font = `bold 22px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`SANSAD EXPRESS  •  संसद एक्सप्रेस`, 256, 144);
  });
}
function Tv() {
  return xv(256, 256, e => {
    let t = e.createRadialGradient(128, 128, 0, 128, 128, 128);
    t.addColorStop(0, `rgba(255,250,220,1)`), t.addColorStop(.18, `rgba(255,190,80,1)`), t.addColorStop(.55, `rgba(200,60,10,0.95)`), t.addColorStop(1, `rgba(60,8,0,0.95)`), e.fillStyle = t, e.fillRect(0, 0, 256, 256);
    for (let t = 0; t < 6; t++) for (let n = 0; n < 50; n++) {
      let r = n / 50,
        i = Math.PI / 3 * t + r * 4.4,
        a = 10 + r * 118;
      e.fillStyle = `rgba(255,${Math.round(220 - r * 120)},${Math.round(120 - r * 100)},${.5 * (1 - r)})`, e.beginPath(), e.arc(128 + Math.cos(i) * a, 128 + Math.sin(i) * a, 4 + r * 10, 0, Math.PI * 2), e.fill();
    }
  });
}
function Ev(e) {
  let t = new x(),
    n = new E({
      color: 2500134,
      emissive: 1181702,
      emissiveIntensity: 1,
      metalness: .55,
      roughness: .35
    }),
    r = new E({
      color: 9049108,
      emissive: 2753540,
      emissiveIntensity: 1,
      metalness: .2,
      roughness: .45
    }),
    i = new E({
      color: 13840175,
      emissive: 3802630,
      emissiveIntensity: 1,
      metalness: .2,
      roughness: .45
    }),
    a = new E({
      color: hv,
      emissive: 9067008,
      emissiveIntensity: .6,
      metalness: .45,
      roughness: .3
    }),
    o = new E({
      color: 13840175,
      emissive: 16726528,
      emissiveIntensity: 0,
      metalness: .3,
      roughness: .4
    }),
    s = (e, n, r, i, a = 0) => {
      let o = new C(e, n);
      return o.position.set(r, i, a), o.castShadow = !0, t.add(o), o;
    };
  s(new T(3.6, .3, 1.1), n, 0, .62);
  let c = s(new D(.55, .55, 2.3, 32), n, .45, 1.25);
  c.rotation.z = Math.PI / 2;
  for (let e of [-.4, .45, 1.3]) {
    let t = s(new D(.57, .57, .07, 32), a, e, 1.25);
    t.rotation.z = Math.PI / 2;
  }
  let l = s(new D(.58, .58, .32, 32), n, 1.62, 1.25);
  l.rotation.z = Math.PI / 2;
  let u = s(new D(.45, .45, .06, 32), a, 1.8, 1.25);
  u.rotation.z = Math.PI / 2;
  let d = s(new D(.18, .14, .62, 18), n, 1.35, 2.05);
  s(new D(.24, .18, .1, 18), a, 1.35, 2.38), s(new D(.2, .2, .32, 18), a, .5, 1.92), s(new T(1.1, 1.25, 1.15), r, -1.2, 1.5), s(new T(1.3, .1, 1.3), n, -1.2, 2.17);
  let f = new h({
    color: 16767370,
    side: 2
  });
  for (let e of [-.58, .58]) s(new S(.42, .36), f, -1.15, 1.7, e);
  s(new T(.16, .32, 1.25), i, 1.82, .7);
  let p = s(new ie(.6, .5, 4), o, 2, .42);
  p.rotation.set(0, Math.PI / 4, -Math.PI / 2), p.scale.set(1, 1, 1.6);
  let m = new C(new S(1.2, .22), new h({
    map: Cv(e),
    side: 2
  }));
  m.position.set(.45, 1.25, .58), t.add(m);
  let g = [],
    _ = new D(.42, .42, .1, 24);
  for (let e of [-.9, .1, 1.05]) for (let t of [-.55, .55]) {
    let n = s(_, i, e, .42, t);
    n.rotation.x = Math.PI / 2, g.push(n);
    let r = s(new D(.12, .12, .12, 12), a, e, .42, t * 1.02);
    r.rotation.x = Math.PI / 2;
  }
  let v = [-.62, .62].map(e => s(new T(2.1, .06, .04), a, .07, .42, e)),
    y = M(16773296, 2.2, .95);
  y.position.set(1.95, 1.25, 0), t.add(y);
  let b = new C(new ie(1.3, 7, 32, 1, !0), new h({
    color: 16773824,
    transparent: !0,
    opacity: .16,
    blending: 2,
    depthWrite: !1,
    side: 2
  }));
  b.rotation.z = Math.PI / 2, b.position.set(5.45, 1, 0), t.add(b);
  let ee = M(16738842, 1.8, .8);
  return ee.position.set(-.9, .75, .5), t.add(ee), {
    root: t,
    wheels: g,
    rods: v,
    chimney: d,
    beam: b,
    glare: y,
    firebox: ee,
    catcher: o
  };
}
function Dv() {
  let e = new x(),
    t = new E({
      color: 11735579,
      emissive: 2753540,
      emissiveIntensity: 1,
      roughness: .5
    }),
    n = new E({
      color: 4868682,
      metalness: .4,
      roughness: .5
    }),
    r = new C(new T(3.7, 1.25, 1.12), t);
  r.position.y = 1.3, e.add(r);
  let i = new C(new D(.6, .6, 3.75, 20), n);
  i.rotation.z = Math.PI / 2, i.scale.x = .35, i.position.y = 1.9, e.add(i);
  let a = new h({
    map: wv(),
    side: 2
  });
  for (let t of [-.57, .57]) {
    let n = new C(new S(3.6, 1.12), a);
    n.position.set(0, 1.3, t), e.add(n);
  }
  let o = new C(new T(3.3, .25, .9), n);
  o.position.y = .55, e.add(o);
  let s = [],
    c = new D(.3, .3, .08, 18),
    l = new E({
      color: 2236962,
      metalness: .6,
      roughness: .4
    });
  for (let t of [-1.4, -.85, .85, 1.4]) for (let n of [-.5, .5]) {
    let r = new C(c, l);
    r.rotation.x = Math.PI / 2, r.position.set(t, .3, n), e.add(r), s.push(r);
  }
  return {
    root: e,
    wheels: s
  };
}
var Ov = class e extends ou {
  constructor(e) {
    super(e), k(this, `root`, new x()), k(this, `board`, void 0), k(this, `rails`, new x()), k(this, `railMat`, void 0), k(this, `sleepers`, []), k(this, `portal`, new x()), k(this, `portalRings`, []), k(this, `portalDisc`, void 0), k(this, `portalGlow`, void 0), k(this, `signal`, new x()), k(this, `redLamp`, void 0), k(this, `greenLamp`, void 0), k(this, `engine`, void 0), k(this, `coaches`, []), k(this, `sky`, void 0), k(this, `stars`, void 0), k(this, `flag`, new x()), k(this, `sip`, void 0), k(this, `flyers`, []), k(this, `streaks`, []), k(this, `dir`, void 0), k(this, `portalX`, void 0), k(this, `hitX`, void 0), k(this, `engineX`, void 0), k(this, `engineSpeed`, 0), k(this, `wheelAng`, 0), k(this, `chuff`, 0), k(this, `hit`, !1), k(this, `hornOn`, !1), k(this, `landX`, void 0), k(this, `look`, new O()), k(this, `pos`, new O()), e.scene.add(this.root);
    let t = e.caster.facing,
      n = t < 0;
    this.dir = t, this.portalX = e.caster.x - t * 3.4, this.hitX = e.target.x - t * .45, this.landX = e.target.x - t * 1.3, this.engineX = this.portalX, this.sky = new C(new w(120, 32, 16), new h({
      color: 395804,
      transparent: !0,
      opacity: 0,
      side: 1,
      depthWrite: !1,
      fog: !1
    })), this.root.add(this.sky);
    let r = [];
    for (let e = 0; e < 400; e++) {
      let e = Math.random() * Math.PI * 2,
        t = .08 + Math.random() * 1.3;
      r.push(Math.cos(e) * Math.cos(t) * 110, Math.sin(t) * 110, Math.sin(e) * Math.cos(t) * 110);
    }
    this.stars = new xe(new we().setAttribute(`position`, new Ae(r, 3)), new Ge({
      color: 16777215,
      size: .7,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      fog: !1
    })), this.root.add(this.stars), this.board = new x();
    let i = new C(new S(1.8, .7), new h({
      map: Sv()
    }));
    i.position.y = 2.5, this.board.add(i);
    let a = new E({
      color: 3355443,
      roughness: .6
    });
    for (let e of [-.75, .75]) {
      let t = new C(new D(.04, .04, 2.5, 8), a);
      t.position.set(e, 1.25, -.02), this.board.add(t);
    }
    let o = M(16773296, 2.4, .35);
    o.position.set(0, 2.5, .05), this.board.add(o), this.board.position.set(e.caster.x - t * .6, -3, -2.2), this.root.add(this.board);
    let s = new C(new D(.05, .06, 2.8, 8), a);
    s.position.y = 1.4;
    let c = new C(new T(.32, .7, .2), new E({
      color: 1118481
    }));
    c.position.y = 2.75, this.signal.add(s, c), this.redLamp = M(16722474, .9, 0), this.redLamp.position.set(0, 2.92, .12), this.greenLamp = M(2817898, .9, 0), this.greenLamp.position.set(0, 2.58, .12), this.signal.add(this.redLamp, this.greenLamp), this.signal.position.set(this.portalX + t * 1.9, -3.2, -1.2), this.root.add(this.signal), this.railMat = new E({
      color: 14211288,
      emissive: hv,
      emissiveIntensity: .6,
      metalness: .7,
      roughness: .3
    });
    for (let e of [-.55, .55]) {
      let n = new C(new T(22, .06, .07), this.railMat);
      n.position.set(t * 22 / 2, .05, e), this.rails.add(n);
    }
    let l = new E({
      color: 5913122,
      roughness: .9
    });
    for (let e = 0; e < 40; e++) {
      let n = new C(new T(.2, .04, 1.45), l);
      n.position.set(e * .55 * t, .02, 0), n.visible = !1, this.rails.add(n), this.sleepers.push(n);
    }
    this.rails.position.set(this.portalX, 0, 0), this.rails.scale.x = .001, this.root.add(this.rails);
    for (let [e, t, n] of [[1.6, .16, gv], [1.85, .07, hv], [1.35, .05, 16773312]]) {
      let r = new C(new pe(e, t, 12, 64), new h({
        color: n
      }));
      this.portal.add(r), this.portalRings.push(r);
    }
    this.portalDisc = new C(new ge(1.55, 48), new h({
      map: Tv(),
      transparent: !0,
      opacity: .95
    })), this.portal.add(this.portalDisc), this.portalGlow = M(gv, 7, 0), this.portal.add(this.portalGlow), this.portal.position.set(this.portalX, 1.5, 0), this.portal.rotation.y = t * 1.15, this.portal.scale.setScalar(.01), this.root.add(this.portal), this.engine = Ev(n), this.engine.root.scale.x = t, this.engine.root.visible = !1, this.root.add(this.engine.root);
    for (let e = 0; e < 2; e++) {
      let e = Dv();
      e.root.visible = !1, this.root.add(e.root), this.coaches.push(e);
    }
    let u = new C(new D(.015, .015, .7, 6), new E({
      color: 9132587
    }));
    u.position.y = .35;
    let d = new C(new S(.42, .28), new h({
      color: 1622874,
      side: 2
    }));
    d.position.set(.21, .56, 0);
    let f = M(2817898, .7, .5);
    f.position.set(.21, .56, 0), this.flag.add(u, d, f), this.flag.visible = !1, this.root.add(this.flag);
    let p = new E({
        color: 13658684,
        emissive: 5905928,
        emissiveIntensity: .5,
        roughness: .8
      }),
      m = new D(.07, .05, .11, 14);
    this.sip = new C(m, p), this.sip.visible = !1, this.root.add(this.sip);
    let g = new S(.16, .09),
      _ = [16748472, 16773800, 16777215, 11069183].map(e => new h({
        color: e,
        side: 2
      }));
    for (let e = 0; e < yv + 18; e++) {
      let t = e < yv,
        n = new C(t ? g : m, t ? _[e % _.length] : p);
      n.visible = !1, this.root.add(n), this.flyers.push({
        m: n,
        vel: new O(),
        spin: (Math.random() - .5) * 18,
        paper: t
      });
    }
    let v = new h({
      color: 16774876,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1
    });
    for (let e = 0; e < bv; e++) {
      let e = new C(new T(1.6, .025, .025), v.clone());
      e.visible = !1, this.root.add(e), this.streaks.push({
        m: e,
        life: 0
      });
    }
  }
  flagPose(e) {
    let t = Math.sin(e * 9) * .25;
    return F(V(e, `lalu`), {
      spineF: -.08,
      headF: -.2,
      headT: .3,
      rShF: 2.6 + t,
      rShO: .25,
      rEl: .25,
      rHand: 0,
      lShF: .2,
      lShO: .35,
      lEl: 1.1
    });
  }
  ridePose(e) {
    let t = Math.sin(e * 11) * .3;
    return F(V(e, `lalu`), {
      rootY: -.14,
      spineF: .2,
      headF: -.15,
      rShF: 2.7 + t,
      rShO: .2,
      rEl: .2,
      rHand: 0,
      lShF: .9,
      lShO: .9,
      lEl: .3,
      lHand: 1
    });
  }
  sipPose(e) {
    return F(V(e, `lalu`), {
      headF: .1,
      rShF: 1.2,
      rShO: -.25,
      rEl: 2.1,
      rHand: 0,
      lShF: .2,
      lShO: .3,
      lEl: .4
    });
  }
  step(t) {
    let n = this.d,
      {
        RAILS: r,
        PORTAL: i,
        SIGNAL: a,
        OUT: o,
        IMPACT: s,
        END: c
      } = e,
      l = this.t;
    this.advance(t, 0);
    let u = this.t,
      d = n.caster,
      f = n.target,
      p = this.dir,
      m = e => u >= e && l < e;
    m(.15) && (n.speech(`caster`, `Yatrigan kripya dhyan dein!`), n.audio.newsSting()), m(s + 1.1) && n.speech(`caster`, `Chai garam, gaadi time pe!`);
    let h = R(L(u / .6)) * (1 - z(L((u - c + .9) / .8)));
    n.arena.setMood(h * .72), this.sky.material.opacity = .85 * h, this.stars.material.opacity = h;
    let g = R(L((u - .1) / .6)) * (1 - z(L((u - c + .6) / .5)));
    this.board.position.y = -3 + 3 * g, this.signal.position.y = -3.2 + 3.2 * R(L((u - .5) / .5)) * (1 - z(L((u - c + .6) / .5)));
    let _ = u >= a,
      v = .85 + Math.sin(u * 30) * .15;
    this.redLamp.material.opacity = _ ? .15 : .95 * v * L((u - .6) / .3), this.greenLamp.material.opacity = _ ? .95 * v : .12, m(a) && (n.audio.horn(.45), this.greenLamp.getWorldPosition(this.v1), n.fx.shockwave(this.v1, 2817898, .4, 1.2, !0), n.popup(`GREEN SIGNAL!`, this.v2.set(this.portalX + p * 1.9, 3.3, 0), `#3dff8a`)), this.flag.visible = u < o + .9, this.flag.visible && (n.casterRig.handWorld(`r`, this.v3), this.flag.position.copy(this.v3), this.flag.rotation.set(0, p > 0 ? 0 : Math.PI, Math.sin(u * 9) * .3));
    let y = z(L((u - r) / .7)) * (1 - z(L((u - c + .5) / .4)));
    this.rails.scale.x = Math.max(.001, y);
    let b = Math.floor(y * this.sleepers.length);
    this.sleepers.forEach((e, t) => e.visible = t < b), m(r) && n.audio.metalCrunch(), y > 0 && y < 1 && Math.random() < .7 && n.fx.particles.emit(this.v1.set(this.portalX + p * 22 * y, .08, (Math.random() < .5 ? -1 : 1) * .55), {
      count: 3,
      speed: 2.5,
      color: hv,
      life: .45,
      size: .06,
      drag: 2,
      dir: _v,
      spread: 1
    });
    let ee = u < s ? L((u - o) / (s - o)) : Math.max(0, 1 - (u - s) * .8);
    this.railMat.emissiveIntensity = .6 + 1.4 * ee;
    let x = R(L((u - i) / .45)) * (1 - z(L((u - s - 1) / .5)));
    if (this.portal.scale.setScalar(Math.max(.01, x * (1 + Math.sin(u * 14) * .03))), this.portalGlow.material.opacity = .8 * x, this.portalRings.forEach((e, n) => e.rotation.z += t * (n === 1 ? -3.5 : 2.5 + n)), this.portalDisc.rotation.z -= t * 4, x > .05) for (let e = 0; e < (N ? 1 : 3); e++) {
      let e = Math.random() * Math.PI * 2;
      this.v1.set(this.portalX + Math.cos(e) * .35, 1.5 + Math.sin(e) * 1.6, Math.cos(e) * 1.4), n.fx.particles.emit(this.v1, {
        count: 1,
        speed: 1.6,
        color: Math.random() < .5 ? gv : hv,
        life: .7,
        size: .11,
        gravity: -1.5,
        drag: 1.5
      });
    }
    m(i) && (n.audio.thunder(), n.flash(`rgba(255,140,40,0.35)`, 140), n.cam.shake(.2, .3), n.fx.shockwave(this.v1.set(this.portalX, 1.5, 0), gv, .6, 3.5, !0)), this.stepTrain(u, t, l);
    let te = this.engineX - p * 1.2;
    if (u < o + .3) this.casterPose = this.flagPose(u);else if (u < s + .15) {
      let e = R(L((u - o - .3) / .3));
      d.x += (te - d.x) * e, d.y = 2.22 * e + Math.sin(e * Math.PI) * .5 + Math.sin(u * 30) * .015, d.facing = p, this.casterPose = this.ridePose(u);
    } else {
      let e = L((u - s - .15) / .8);
      d.x += (this.landX - d.x) * Math.min(1, t * 7), d.y = Math.max(0, 2.22 * (1 - e * e * e) + Math.sin(e * Math.PI) * .9), d.facing = f.x >= d.x ? 1 : -1, this.casterPose = e < 1 ? this.ridePose(u) : this.sipPose(u), e >= 1 && l < s + .95 && (n.fx.dust(this.v1.set(d.x, .05, 0), 1.5), n.audio.thud());
    }
    this.sip.visible = u > s + 1, this.sip.visible && (n.casterRig.handWorld(`r`, this.v3), this.sip.position.copy(this.v3), Math.random() < .3 && n.fx.particles.emit(this.v1.copy(this.v3).setY(this.v3.y + .1), {
      count: 1,
      speed: .2,
      color: 16777215,
      life: .8,
      size: .08,
      gravity: -1.2,
      drag: 1
    })), this.hit ? (this.targetPose = null, f.update(et(), d.x)) : (this.targetPose = Kl(u, f.char.id), this.settleTarget(t), m(o + .2) && n.speech(`target`, `Arre! Gaadi aa rahi hai?!`)), !this.hit && u >= s && this.impact(), this.stepFlyers(t), this.stepCamera(u), u >= c && (n.arena.setMood(0), d.y = 0, this.done = !0);
  }
  stepTrain(t, n, r) {
    let i = this.d,
      {
        OUT: a,
        IMPACT: o
      } = e,
      s = this.dir,
      c = this.engine;
    if (!(t < a)) {
      if (r < a && (c.root.visible = !0, i.audio.horn(1.4), i.audio.startEngine(), this.hornOn = !0, i.cam.shake(.35, .6), i.flash(`rgba(255,170,60,0.45)`, 160), i.fx.shockwave(this.v1.set(this.portalX, 1.5, 0), hv, .6, 4, !0)), t < o) {
        let e = L((t - a) / (o - a));
        this.engineX = this.portalX + (this.hitX - s * 2 - this.portalX) * (e * e * (1.6 - .6 * e)), this.engineSpeed = 15;
      } else this.engineX += s * this.engineSpeed * n, this.engineSpeed = Math.min(26, this.engineSpeed + n * 10);
      c.root.position.set(this.engineX, 0, 0), c.root.visible = Math.abs(this.engineX) < 16, this.wheelAng += n * 18;
      for (let e of c.wheels) e.rotation.y = -this.wheelAng;
      c.rods.forEach((e, t) => e.position.set(.07 + Math.cos(this.wheelAng + t * Math.PI) * .22, .42 + Math.sin(this.wheelAng + t * Math.PI) * .22, e.position.z)), c.glare.material.opacity = .85 + Math.sin(t * 40) * .1, c.firebox.material.opacity = .6 + Math.random() * .35, c.catcher.emissiveIntensity = t < o ? 1.6 * L((t - a - .6) / (o - a - .6)) : Math.max(0, 1.6 - (t - o) * 2), this.coaches.forEach((e, t) => {
        let n = this.engineX - s * (2.05 + vv * (t + .5));
        e.root.position.set(n, 0, 0), e.root.visible = s * (n + s * vv / 2 - this.portalX) > .3 && Math.abs(n) < 16;
        for (let t of e.wheels) t.rotation.y = -this.wheelAng * 1.4;
      }), i.audio.setEngine(.95, t < o ? 1.3 : .85), c.chimney.getWorldPosition(this.v1), this.v1.y += .4, i.fx.particles.emit(this.v1, {
        count: N ? 1 : 2,
        speed: 1.2,
        color: 15658734,
        life: 1.2,
        size: .45,
        gravity: -2.2,
        drag: 1.2
      }), this.chuff -= n, this.chuff <= 0 && (this.chuff = .16, i.fx.particles.emit(this.v1, {
        count: N ? 4 : 8,
        speed: 2.4,
        color: 16777215,
        life: 1.4,
        size: .6,
        gravity: -2.6,
        drag: 1.4,
        dir: _v,
        spread: .6
      }), this.v2.set(this.engineX + s * .9, .4, .7), i.fx.particles.emit(this.v2, {
        count: N ? 2 : 4,
        speed: 1.6,
        color: 16053492,
        life: .6,
        size: .3,
        gravity: -.5,
        drag: 2
      })), Math.random() < .8 && (this.v2.set(this.engineX + s * (Math.random() * 2.2 - .8), .08, (Math.random() < .5 ? -1 : 1) * .55), i.fx.particles.emit(this.v2, {
        count: N ? 2 : 4,
        speed: 3,
        color: 16760896,
        life: .35,
        size: .05,
        gravity: 7,
        drag: 1,
        dir: _v,
        spread: 1.2
      })), this.stepStreaks(n, t < o + .8), this.hornOn && t > o + 1.6 && (this.hornOn = !1, i.audio.stopEngine(.6));
    }
  }
  stepStreaks(e, t) {
    let n = this.dir;
    for (let r of this.streaks) {
      let i = r.m.material;
      if (r.life <= 0) {
        if (!t || Math.random() > .25) {
          r.m.visible = !1;
          continue;
        }
        r.life = .3, r.m.position.set(this.engineX + n * (Math.random() * 4 - 1), .3 + Math.random() * 2.4, (Math.random() - .5) * 3);
      }
      r.life -= e, r.m.visible = !0, r.m.position.x -= n * e * 22, i.opacity = .55 * Math.sin(L(r.life / .3) * Math.PI);
    }
  }
  impact() {
    let e = this.d,
      t = e.target;
    this.hit = !0, e.audio.superRelease(`bulldozer`), e.audio.boom(), e.audio.metalCrunch(), e.audio.thunder(), e.audio.horn(.5), e.flash(`rgba(255,236,190,0.95)`, 260), e.cam.shake(.8, .8), this.v1.set(t.x, 1, 0), e.fx.shockwave(this.v1, gv, .8, 4.5, !0), e.fx.shockwave(this.v1, 16777215, .4, 2.2, !0), e.fx.shockwave(this.v2.set(t.x, .06, 0), hv, .8, 4), e.fx.dust(this.v2, 3.5), e.fx.particles.emit(this.v1, {
      count: N ? 70 : 160,
      speed: 8,
      color: gv,
      life: 1,
      size: .12,
      gravity: 5,
      drag: 1.2
    }), e.fx.particles.emit(this.v1, {
      count: N ? 30 : 70,
      speed: 5,
      color: hv,
      life: .8,
      size: .08,
      gravity: 4,
      drag: 1.4,
      dir: _v,
      spread: 1.3
    }), e.fx.particles.emit(this.v1, {
      count: N ? 15 : 30,
      speed: 2.5,
      color: 16777215,
      life: 1.5,
      size: .55,
      gravity: -1.5,
      drag: 1
    }), e.popup(`RAIL RAJA EXPRESS!`, this.v2.set(t.x, 2.7, .3), `#ffd23f`), e.arena.cheer(1.8);
    for (let e of this.flyers) {
      e.m.visible = !0, e.m.position.set(t.x + (Math.random() - .5) * .6, 1 + Math.random() * .8, (Math.random() - .5) * .6);
      let n = e.paper ? 1.3 : 1;
      e.vel.set((Math.random() - .2) * 6 * this.dir * n, (4 + Math.random() * 5) * n, (Math.random() - .5) * 5 * n);
    }
    this.landSuperHit(t.hp, this.dir, 5.5, 7.5);
  }
  stepFlyers(t) {
    let n = this.d,
      r = 0;
    this.hit && this.t > e.IMPACT + .5 && this.t - t <= e.IMPACT + .5 && n.popup(`NO WAITING LIST!`, this.v2.set(n.target.x, 2.2, .3), `#ff8fb8`);
    for (let e of this.flyers) {
      let i = e.m;
      i.visible && (e.paper ? (e.vel.y -= 4 * t, e.vel.multiplyScalar(Math.exp(-t * 1.6)), i.position.addScaledVector(e.vel, t), i.position.x += Math.sin(this.t * 6 + e.spin) * t * .6, i.rotation.x += e.spin * t, i.rotation.y += e.spin * .7 * t, i.position.y <= .03 && (i.visible = !1)) : (e.vel.y -= 12 * t, i.position.addScaledVector(e.vel, t), i.rotation.x += e.spin * t, i.rotation.z += e.spin * .6 * t, i.position.y <= .06 && (i.visible = !1, n.fx.particles.emit(this.v1.copy(i.position).setY(.08), {
        count: 6,
        speed: 2,
        color: 11884079,
        life: .5,
        size: .05,
        gravity: 8,
        drag: 1
      }), r++ < 2 && n.audio.cupBreak())));
    }
  }
  stepCamera(t) {
    let n = this.d,
      {
        OUT: r,
        IMPACT: i
      } = e,
      a = n.caster,
      o = n.target,
      s = this.dir,
      {
        look: c,
        pos: l
      } = this;
    t < r ? (c.set(a.x - s * 1.6, 1.6, -.6), l.set(a.x + s * 1.4, 1.3, 6.6), n.cam.set(l, c, 2.5, 52)) : t < r + .75 ? (c.set(this.engineX + s * 1.5, 1.4, 0), l.set(o.x + s * 2.6, .7, 2.6), n.cam.set(l, c, 5, 56)) : t < i + .25 ? (c.set(this.engineX + s * 2.4, 1.6, 0), l.set(this.engineX + s * .6, .9, 6), n.cam.set(l, c, 4, 56)) : (c.set((a.x + o.x) / 2 + s * .5, 1.2, 0), l.set((a.x + o.x) / 2, 1.9, 7.6), n.cam.set(l, c, 2.5, 46));
  }
  dispose() {
    let e = this.d;
    e.audio.stopEngine(.2), e.arena.setMood(0), e.scene.remove(this.root);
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
k(Ov, `RAILS`, .6), k(Ov, `PORTAL`, 1), k(Ov, `SIGNAL`, 1.45), k(Ov, `OUT`, 1.75), k(Ov, `IMPACT`, 3.4), k(Ov, `END`, 5.9);
var kv = new Map();
function Av(e, t, n, r) {
  if (typeof document > `u`) return null;
  let i = kv.get(e);
  if (i) return i;
  let a = document.createElement(`canvas`);
  a.width = t, a.height = n;
  let o = a.getContext(`2d`);
  if (!o) return null;
  r(o);
  let s = new fe(a);
  return s.userData.shared = !0, kv.set(e, s), s;
}
function jv(e, t, n, r, i = .05) {
  let a = Math.min(L((e - t + i) / i), L((n + i - e) / i));
  return 1 + (r - 1) * a;
}
function Mv(e, t) {
  let n = 1 / 240,
    r = 0;
  for (let i = 0; i < e; i += n / t(r)) r += n;
  return r;
}
function Nv(e, t, n, r = .9) {
  return {
    x: e.x + Math.sin(n) * Math.cos(t) * r,
    y: e.y - Math.cos(n) * r,
    z: e.z - Math.sin(n) * Math.sin(t) * r,
    yaw: t,
    roll: n
  };
}
var Pv = (e, t, n = 0) => new h({
    map: t,
    color: e,
    transparent: !0,
    opacity: 0,
    blending: 2,
    depthWrite: !1,
    side: n
  }),
  Fv = .5,
  Iv = new O(),
  Lv = new Ve(),
  Rv = new O(),
  zv = new O(),
  Bv = new Ve(),
  Vv = new O(0, 0, 1);
function Hv() {
  return Av(`speedlines`, 512, 512, e => {
    e.translate(256, 256);
    for (let t = 0; t < 120; t++) {
      let t = Math.random() * Math.PI * 2,
        n = 95 + Math.random() * 130,
        r = .004 + Math.random() * .012;
      e.fillStyle = `rgba(255,255,255,${.3 + Math.random() * .7})`, e.beginPath(), e.moveTo(Math.cos(t) * n, Math.sin(t) * n), e.lineTo(Math.cos(t - r) * 380, Math.sin(t - r) * 380), e.lineTo(Math.cos(t + r) * 380, Math.sin(t + r) * 380), e.closePath(), e.fill();
    }
  });
}
var Uv = class {
  constructor(e) {
    k(this, `mesh`, void 0), k(this, `mat`, void 0), k(this, `frame`, 0), k(this, `roll`, 0), this.mat = Pv(e, Hv()), this.mat.depthTest = !1, this.mesh = new C(new S(1, 1), this.mat), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 999, this.mesh.visible = !1, this.mesh.onBeforeRender = (e, t, n) => {
      let r = n;
      ++this.frame % 3 == 0 && (this.roll = Math.random() * Math.PI * 2);
      let i = 2 * Math.tan(g.degToRad(r.fov ?? 45) / 2) * Fv,
        a = Math.max(i, i * (r.aspect ?? 1)) * 1.45;
      r.matrixWorld.decompose(Iv, Lv, Rv), Iv.add(zv.set(0, 0, -.5).applyQuaternion(Lv)), Lv.multiply(Bv.setFromAxisAngle(Vv, this.roll)), this.mesh.matrixWorld.compose(Iv, Lv, Rv.set(a, a, 1));
    };
  }
  set(e, t) {
    this.mat.opacity = e, t !== void 0 && this.mat.color.set(t), this.mesh.visible = e > .01 && !!this.mat.map;
  }
};
function Wv() {
  return Av(`pillar`, 4, 128, e => {
    let t = e.createLinearGradient(0, 0, 0, 128);
    t.addColorStop(0, `rgba(255,255,255,0)`), t.addColorStop(.55, `rgba(255,255,255,0.4)`), t.addColorStop(1, `rgba(255,255,255,1)`), e.fillStyle = t, e.fillRect(0, 0, 4, 128);
  });
}
function Gv(e, t, n) {
  let r = new D(t, t * .85, n, 28, 1, !0);
  return r.translate(0, n / 2, 0), new C(r, Pv(e, Wv(), 2));
}
function Kv(e, t, n) {
  let r = new S(t, n);
  r.translate(0, n / 2, 0);
  let i = new C(r, Pv(e, Wv(), 2));
  return i.rotation.y = Math.PI / 2, i;
}
function qv(e) {
  return Av(`circle_${e}`, 512, 512, t => {
    t.translate(256, 256), t.strokeStyle = `#ffffff`, t.fillStyle = `#ffffff`;
    let n = (e, n, r = 0, i = Math.PI * 2) => {
      t.lineWidth = n, t.beginPath(), t.arc(0, 0, e, r, i), t.stroke();
    };
    n(244, 8), n(226, 3);
    for (let e = 0; e < 72; e++) {
      let n = e / 72 * Math.PI * 2,
        r = e % 6 == 0;
      t.lineWidth = r ? 5 : 2, t.beginPath(), t.moveTo(Math.cos(n) * 226, Math.sin(n) * 226), t.lineTo(Math.cos(n) * (r ? 196 : 210), Math.sin(n) * (r ? 196 : 210)), t.stroke();
    }
    if (e === `chess`) {
      for (let e = 0; e < 24; e++) e % 2 || (t.lineWidth = 26, t.beginPath(), t.arc(0, 0, 168, e / 24 * Math.PI * 2, (e + 1) / 24 * Math.PI * 2), t.stroke());
      n(150, 3), t.lineWidth = 5;
      for (let e of [0, Math.PI / 4]) t.save(), t.rotate(e), t.strokeRect(-100, -100, 200, 200), t.restore();
      n(70, 6);
    } else {
      for (let e = 0; e < 6; e++) n(170, 12, e / 6 * Math.PI * 2 + .12, (e + 1) / 6 * Math.PI * 2 - .12);
      n(140, 2), t.lineWidth = 5, t.beginPath();
      for (let e = 0; e <= 6; e++) {
        let n = e / 6 * Math.PI * 2;
        e === 0 ? t.moveTo(Math.cos(n) * 120, Math.sin(n) * 120) : t.lineTo(Math.cos(n) * 120, Math.sin(n) * 120);
      }
      t.stroke(), t.lineWidth = 3;
      for (let e = 0; e < 4; e++) {
        let n = e / 4 * Math.PI * 2;
        t.beginPath(), t.moveTo(Math.cos(n) * 40, Math.sin(n) * 40), t.lineTo(Math.cos(n) * 110, Math.sin(n) * 110), t.stroke();
      }
      n(28, 6);
    }
  });
}
function Jv(e, t, n) {
  let r = Pv(e, qv(n));
  r.polygonOffset = !0, r.polygonOffsetFactor = -3;
  let i = new C(new S(t, t), r);
  return i.rotation.x = -Math.PI / 2, i.visible = !!r.map, i;
}
function Yv(e, t) {
  e.material.opacity = Math.max(0, t);
}
function Xv(e, t, n, r = `#160800`) {
  let i = null,
    a = Math.max(1, e.length * .62);
  if (typeof document < `u`) {
    let n = document.createElement(`canvas`),
      o = n.getContext(`2d`);
    if (o) {
      let s = `bold 120px Impact, "Arial Black", sans-serif`;
      o.font = s, n.width = Math.ceil(o.measureText(e).width + 70), n.height = 170, o.font = s, o.textAlign = `center`, o.textBaseline = `middle`, o.lineJoin = `round`, o.lineWidth = 18, o.strokeStyle = r, o.strokeText(e, n.width / 2, 90), o.fillStyle = t, o.fillText(e, n.width / 2, 90), i = new fe(n), i.colorSpace = Le, a = n.width / n.height;
    }
  }
  let o = new C(new S(n * a, n), new h({
    map: i,
    transparent: !0,
    depthWrite: !1,
    side: 2
  }));
  return o.visible = !1, o.renderOrder = 5, o;
}
function Zv() {
  return Av(`heart`, 128, 128, e => {
    e.fillStyle = `#ffffff`, e.beginPath(), e.moveTo(64, 112), e.bezierCurveTo(10, 72, 4, 40, 24, 22), e.bezierCurveTo(42, 6, 60, 16, 64, 34), e.bezierCurveTo(68, 16, 86, 6, 104, 22), e.bezierCurveTo(124, 40, 118, 72, 64, 112), e.fill();
  });
}
function Qv(e, t) {
  let n = new Ce(new ze({
    map: Zv(),
    color: e,
    transparent: !0,
    depthWrite: !1
  }));
  return n.scale.setScalar(t), n.visible = !1, n;
}
var $v,
  ey = 16764746,
  ty = 16734751,
  ny = new Xe(ty),
  ry = 1976906,
  iy = new O(0, 1, 0),
  ay = 15.5,
  oy = 8,
  sy = 6.5,
  cy = 1.8,
  ly = 2.15,
  uy = 1.2,
  dy = [{
    x: -.85,
    z: .55,
    hx: -.62,
    hz: .38,
    bx: -1.3,
    bz: -.8,
    word: `DHISHUM!`
  }, {
    x: .8,
    z: .5,
    hx: .62,
    hz: .38,
    bx: 1.3,
    bz: -.8,
    word: `THAPPAD!`
  }, {
    x: -.75,
    z: -.55,
    hx: -.2,
    hz: -.4,
    bx: -.55,
    bz: -1.3,
    word: `GHOONSA!`
  }, {
    x: .85,
    z: -.5,
    hx: .75,
    hz: -.4,
    bx: .55,
    bz: -1.3,
    word: `DHAPP!`
  }, {
    x: -1.7,
    z: 1.25,
    hx: -1.7,
    hz: 1.25,
    bx: -2,
    bz: -.4,
    word: ``
  }, {
    x: 1.65,
    z: -1.15,
    hx: 1.65,
    hz: -1.15,
    bx: 2,
    bz: -.4,
    word: ``
  }],
  fy = 4,
  py = 8.7,
  my = [12618340, 10118466, 11565136, 9067066],
  hy = [1.7, 2.15],
  gy = e => Mv(e, e => jv(e, hy[0], hy[1], .3)),
  _y = [`KYA`, `BAAT`, `KAR`, `RAHE HO`, `AAP?!`],
  vy = .22;
function yy() {
  if (typeof document > `u`) return null;
  let e = document.createElement(`canvas`);
  e.width = 1024, e.height = 512;
  let t = e.getContext(`2d`);
  if (!t) return null;
  for (let e = 0; e < 16; e++) for (let n = 0; n < 8; n++) t.fillStyle = (e + n) % 2 ? `#1e2a4a` : `#efe6cf`, t.fillRect(e * 64, n * 64, 64, 64);
  t.strokeStyle = `rgba(212,160,23,0.7)`, t.lineWidth = 2;
  for (let e = 0; e <= 16; e++) t.beginPath(), t.moveTo(e * 64, 0), t.lineTo(e * 64, 512), t.stroke();
  for (let e = 0; e <= 8; e++) t.beginPath(), t.moveTo(0, e * 64), t.lineTo(1024, e * 64), t.stroke();
  let n = new fe(e);
  return n.colorSpace = Le, n.anisotropy = 4, n;
}
function by(e, t) {
  let n = new C(new b(e.map(([e, t]) => new _e(e, t)), 24), t);
  return n.castShadow = !0, n;
}
var xy = () => ({
  torso: new D(.19, .25, .78, 12),
  head: new w(.13, 14, 10),
  hair: new w(.135, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.2),
  limb: new Je(.055, .42, 4, 8),
  leg: new Je(.065, .5, 4, 8),
  hand: new w(.06, 8, 6),
  shoe: new T(.1, .06, .22),
  stick: new D(.012, .012, .95, 6),
  flag: new S(.42, .28)
});
function Sy(e, t, n) {
  let r = new x(),
    i = (e, t, n, r, i, a) => {
      let o = new C(e, t);
      return o.position.set(r, i, a), o.castShadow = !0, n.add(o), o;
    },
    a = new E({
      color: t,
      roughness: .85
    }),
    o = new E({
      color: my[e % my.length],
      roughness: .7
    }),
    s = new E({
      color: 1840916,
      roughness: .8
    }),
    c = new E({
      color: 15789282,
      roughness: .9
    }),
    l = new E({
      color: t,
      roughness: .7,
      side: 2
    });
  i(n.torso, a, r, 0, 1.12, 0), i(n.head, o, r, 0, 1.66, 0), i(n.hair, s, r, 0, 1.68, -.01);
  let u = [-.1, .1].map(e => {
      let t = new x();
      return t.position.set(e, .78, 0), r.add(t), i(n.leg, c, t, 0, -.38, 0), i(n.shoe, s, t, 0, -.75, .05), t;
    }),
    d = [-.26, .26].map(e => {
      let t = new x();
      return t.position.set(e, 1.42, 0), r.add(t), i(n.limb, a, t, 0, -.28, 0), i(n.hand, o, t, 0, -.56, 0), t;
    });
  i(n.stick, s, d[1], 0, -.98, 0), i(n.flag, l, d[1], 0, -1.3, .21).rotation.y = Math.PI / 2;
  let f = Gv(ey, .36, 2.8);
  return r.add(f), {
    root: r,
    arms: d,
    legs: u,
    kurta: a,
    flag: l,
    pillar: f,
    from: new O(),
    spot: new O(),
    hoist: new O(),
    home: new O(),
    go: 0,
    speed: sy,
    flipAt: 1 / 0,
    yaw: 0,
    struck: 0
  };
}
function Cy(e, t, n) {
  let r = new x();
  r.add(by([[0, 0], [.62, 0], [.62, .12], [.52, .2], [.5, .3], [.4, .42], [.44, .5], [0, .52]], e));
  let i = new Ne(),
    a = [[-.42, 0], [.38, 0], [.3, .3], [.12, .55], [.42, .66], [.7, .76], [.78, .92], [.66, 1.04], [.36, 1.22], [.24, 1.42], [.14, 1.6], [.04, 1.42], [-.2, 1.36], [-.38, 1.18], [-.48, .86], [-.5, .5], [-.44, .2]];
  i.moveTo(a[0][0], a[0][1]);
  for (let [e, t] of a.slice(1)) i.lineTo(e, t);
  i.closePath();
  let o = new l(i, {
    depth: .42,
    bevelEnabled: !0,
    bevelThickness: .08,
    bevelSize: .06,
    bevelSegments: 3
  });
  o.translate(0, .48, -.21);
  let s = new C(o, e);
  s.castShadow = !0, r.add(s), o.computeBoundingBox();
  let c = o.boundingBox.getCenter(new O()),
    u = o.clone().translate(-c.x, -c.y, -c.z).scale(1.07, 1.05, 1.3).translate(c.x, c.y, c.z);
  r.add(new C(u, t));
  for (let e of [-.28, .28]) {
    let t = new C(new w(.055, 10, 8), n);
    t.position.set(.5, 1.56, e), r.add(t);
  }
  return r;
}
var wy = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `board`, void 0), k(this, `boardGlow`, void 0), k(this, `fans`, []), k(this, `theirs`, void 0), k(this, `ours`, new Xe(16052712)), k(this, `oursFlag`, new Xe(ey)), k(this, `aura`, void 0), k(this, `circle`, void 0), k(this, `eyes`, void 0), k(this, `words`, void 0), k(this, `shouts`, void 0), k(this, `wall`, void 0), k(this, `wallFrom`, void 0), k(this, `wallSpeed`, void 0), k(this, `wallEnd`, void 0), k(this, `knight`, void 0), k(this, `knightGlow`, void 0), k(this, `knightPillar`, void 0), k(this, `knightX`, void 0), k(this, `light`, void 0), k(this, `lines`, new Uv(16773312)), k(this, `cx`, void 0), k(this, `f`, void 0), k(this, `flinchAt`, -10), k(this, `shattered`, !1), k(this, `released`, !1), k(this, `physAcc`, 0), k(this, `body`, new O()), k(this, `look`, new O()), k(this, `pos`, new O()), k(this, `tint`, new Xe());
    let n = t.caster;
    this.f = n.facing, this.cx = t.target.x, t.scene.add(this.root);
    let r = yy(),
      i = new S(ay, oy);
    i.translate(-n.x, 0, 0), this.board = new C(i, new E({
      map: r,
      color: r ? 16777215 : ry,
      roughness: .45,
      metalness: .1,
      polygonOffset: !0,
      polygonOffsetFactor: -2
    })), this.board.rotation.x = -Math.PI / 2, this.board.position.set(n.x, .012, 0), this.board.receiveShadow = !0, this.board.scale.setScalar(.001), this.boardGlow = new C(i, new h({
      color: ey,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -3
    })), this.boardGlow.rotation.x = -Math.PI / 2, this.boardGlow.position.set(n.x, .014, 0), this.boardGlow.scale.setScalar(.001), this.root.add(this.board, this.boardGlow), this.aura = M(ey, 3.2, 0), this.circle = Jv(ey, 2.6, `chess`), this.eyes = [0, 1].map(() => M(16726544, .22, 0)), this.root.add(this.aura, this.circle, ...this.eyes), this.words = _y.map((e, t) => Xv(e, t === _y.length - 1 ? `#ff4a2a` : `#ffd23f`, .5, `#5a0000`)), this.shouts = [Xv(`AGGRESSIVE?!`, `#ff5a1f`, .36, `#3a0000`), Xv(`AGGRESSIVE!`, `#ff3a10`, .6, `#3a0000`)], this.root.add(...this.words, ...this.shouts), this.wall = Kv(ey, 6.5, 2.6), this.wallFrom = n.x + this.f * .4;
    let a = Math.abs(this.f * 9.7 - this.wallFrom);
    this.wallSpeed = a / .38, this.wallEnd = e.WAVE + .42, this.root.add(this.wall), this.theirs = new Xe(t.target.char.accent);
    let o = xy();
    dy.forEach((t, r) => {
      let i = Sy(r, this.theirs, o);
      i.spot.set(this.cx + this.f * t.x, 0, t.z), i.from.set(this.f * (py + r % 3 * .9), r % 3 * .45, 2.6 - r * .75), i.hoist.set(this.cx + this.f * t.hx, 0, t.hz), i.home.set(n.x + this.f * t.bx, 0, t.bz), i.go = e.FANS + r * .22, i.speed = Math.max(sy, i.from.distanceTo(i.spot) / (e.BEAT + .15 - i.go)), i.yaw = -this.f * Math.PI / 2, i.root.position.copy(i.from), this.fans.push(i), this.root.add(i.root);
    }), this.knightX = n.x + this.f * 1, this.knight = Cy(new E({
      color: ey,
      roughness: .22,
      metalness: .9,
      emissive: 9064960,
      emissiveIntensity: .55
    }), new h({
      color: 16752704,
      transparent: !0,
      opacity: .3,
      blending: 2,
      depthWrite: !1,
      side: 1
    }), new h({
      color: 16740416
    })), this.knight.scale.setScalar(1.2), this.knight.visible = !1, this.knightGlow = M(16752704, 4.5, 0), this.knightPillar = Gv(ty, .8, 4.5), this.knightPillar.position.set(this.knightX, 0, .9), this.light = new c(16752736, 0, 10, 2), this.root.add(this.knight, this.knightGlow, this.knightPillar, this.light, this.lines.mesh);
  }
  aggroPose(e) {
    let t = Math.sin(e * 40) * .015;
    return F(V(e, `amit`), {
      rootY: -.06,
      ...B(-.06, .22, -.2),
      hipsT: 0,
      spineT: .25,
      spineF: .16 + t,
      chestF: .08,
      headT: .35,
      headF: .08,
      lShF: .35,
      lShO: .4,
      lShT: 0,
      lEl: 1.25,
      lHand: 0,
      rShF: .35,
      rShO: .4,
      rShT: 0,
      rEl: 1.25,
      rHand: 0
    });
  }
  jaanPose(e, t) {
    return F(this.aggroPose(e), {
      spineF: .05 - .15 * t,
      headF: -.05 - .2 * t,
      rShF: .95 + 1.9 * t,
      rShO: -.25 + .45 * t,
      rShT: 0,
      rEl: 2.1 - 1.8 * t,
      rHand: 0
    });
  }
  accusePose(t) {
    let n = 0;
    for (let r of e.WORD_AT) t >= r && (n = Math.max(0, 1 - (t - r) / .18));
    return F(this.aggroPose(t), {
      spineF: .12 + .08 * n,
      headF: .05 + .08 * n,
      rShF: 1.4 + .12 * n,
      rShO: .1,
      rShT: 0,
      rEl: .25 - .15 * n,
      rHand: .3
    });
  }
  calmPose(e) {
    return F(V(e, `amit`), {
      rootY: 0,
      ...B(0, .1, -.1),
      hipsT: 0,
      spineT: .1,
      spineF: -.04,
      chestF: -.04,
      headT: .45,
      headF: -.12 + Math.sin(e * 1.3) * .03,
      lShF: -.55,
      lShO: .25,
      lShT: .6,
      lEl: 1.45,
      lHand: .6,
      rShF: -.55,
      rShO: .25,
      rShT: .6,
      rEl: 1.45,
      rHand: .6
    });
  }
  pointPose(e) {
    return F(this.calmPose(e), {
      spineT: .2,
      headT: .3,
      rShF: 1.45,
      rShO: .12,
      rShT: 0,
      rEl: .12,
      rHand: .3
    });
  }
  movePose(e, t) {
    return F(this.calmPose(e), {
      spineF: .06 * t,
      headF: -.2 + .25 * t,
      rShF: 2.85 - 1.75 * t,
      rShO: .2,
      rShT: 0,
      rEl: .35 + .2 * t,
      rHand: t > .5 ? 1 : .2
    });
  }
  glassesPose(e) {
    return F(this.calmPose(e), {
      headF: -.05,
      rShF: 1.5,
      rShO: -.25,
      rShT: 0,
      rEl: 2.4,
      rHand: .4
    });
  }
  step(t) {
    let n = this.d,
      r = e,
      i = this.t;
    this.advance(t, 0), i < r.IMPACT && this.followClip(gy);
    let a = this.t,
      o = n.caster,
      s = e => a >= e && i < e;
    this.timeScale = Math.min(jv(a, r.WAVE, r.SLOW_END, .22), jv(a, r.IMPACT, r.RELEASE, .15));
    let c = L(a / .4) * (1 - L((a - r.END + .7) / .6));
    n.arena.setMood(c * Math.min(1, .55 + .45 * (1 - this.timeScale))), this.stepAura(a, i, t), this.stepBoard(a, i, t), this.stepWall(a, i, t), this.stepWords(a, i), this.stepFans(a, i, t), this.stepKnight(a, i, t), this.stepTarget(a, i, t), this.casterPose = a < r.AGGRO - .08 ? I(V(a, `amit`), this.pointPose(a), R(a / .3)) : a < r.JAAN ? I(this.pointPose(a), this.aggroPose(a), R((a - r.AGGRO + .08) / .12)) : a < r.SLOW_END + .2 ? I(this.aggroPose(a), this.jaanPose(a, z((a - r.WAVE) / .15)), R((a - r.JAAN) / .06)) : a < r.WORD_AT[0] - .12 ? I(this.jaanPose(a, 1), this.aggroPose(a), R((a - r.SLOW_END - .2) / .25)) : a < r.HOIST ? I(this.aggroPose(a), this.accusePose(a), R((a - r.WORD_AT[0] + .12) / .1)) : a < r.KNIGHT - .1 ? I(this.accusePose(a), this.aggroPose(a), R((a - r.HOIST) / .25)) : a < r.CHARGE ? I(this.aggroPose(a), this.movePose(a, 0), R((a - r.KNIGHT + .1) / .2)) : a < r.RELEASE + .3 ? this.movePose(a, z((a - r.CHARGE) / .2)) : a < r.END - .5 ? I(this.movePose(a, 1), this.glassesPose(a), R((a - r.RELEASE - .3) / .3)) : I(this.glassesPose(a), V(a, `amit`), z((a - r.END + .5) / .45)), s(r.RELEASE + .5) && n.speech(`caster`, `Shah-maat.`);
    let l = a >= r.AGGRO ? .6 * Math.max(0, 1 - (a - r.AGGRO) / .5) : 0,
      u = a >= r.WAVE && a < r.SLOW_END + .1 ? .5 * Math.min(L((a - r.WAVE) / .05), L((r.SLOW_END + .1 - a) / .1)) : 0,
      d = a >= r.CHARGE && a < r.IMPACT ? .35 : 0,
      f = a >= r.IMPACT ? .95 * (1 - L((a - r.IMPACT) / (r.RELEASE - r.IMPACT + .15))) : 0;
    this.lines.set(Math.max(l, u, d, f), l > Math.max(u, d, f) ? 16752752 : 16773312), this.stepCamera(a, i), a >= r.END && (n.arena.setMood(0), o.y = 0, this.timeScale = 1, this.done = !0);
  }
  stepAura(t, n, r) {
    let i = this.d,
      a = e,
      o = i.caster,
      s = e => t >= e && n < e,
      c = L(t / .3) * (1 - L((t - a.END + .7) / .5)),
      l = L((t - a.AGGRO) / .15) * (1 - L((t - a.RELEASE - .6) / .6)),
      u = Math.exp(-(((t - a.AGGRO - .1) / .25) ** 2)) + Math.exp(-(((t - a.JAAN - .1) / .3) ** 2)) + Math.exp(-(((t - a.KNIGHT - .1) / .3) ** 2));
    this.tint.setHex(ey).lerp(ny, l * .75);
    let d = this.aura.material;
    d.color.copy(this.tint), d.opacity = c * (.25 + .15 * l + .3 * u), this.aura.position.set(o.x, 1.25, -.3), this.aura.scale.setScalar(3.2 + u + l * .6), this.circle.material.color.copy(this.tint), this.circle.position.set(o.x, .035, 0), this.circle.rotation.z += r * (.8 + 4 * u + 2 * l), Yv(this.circle, c * (.7 + .3 * u)), l > .1 && Math.random() < (N ? 25 : 60) * r ? (this.v1.set(o.x + (Math.random() - .5) * .8, .1 + Math.random() * 1.5, (Math.random() - .5) * .6), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: 1.5,
      color: Math.random() < .55 ? ty : ey,
      life: .55,
      size: .13,
      gravity: -4,
      drag: 1.2,
      dir: iy,
      spread: .3
    })) : c > .5 && Math.random() < 30 * r && (this.v1.set(o.x + (Math.random() - .5) * 1.6, .1, (Math.random() - .5) * 1.2), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: .4,
      color: ey,
      life: 1.2,
      size: .09,
      gravity: -1.8,
      drag: 1
    })), this.eyes.forEach((e, n) => {
      let r = n ? `r` : `l`;
      i.casterRig.eyeWorld?.(r, this.v2) || (i.casterRig.headWorld(this.v2), this.v2.x += this.f * .11, this.v2.y += .02, this.v2.z += (n ? .035 : -.035) + .03), e.position.copy(this.v2), e.scale.setScalar(.16 + .12 * u), e.material.opacity = l * (.75 + .25 * Math.sin(t * 30 + n));
    }), s(a.AGGRO) && (i.audio.boom(), i.audio.heartbeat(1), i.flash(`rgba(255,90,30,0.35)`, 180), i.cam.shake(.25, .4), this.v1.set(o.x, .06, 0), i.fx.shockwave(this.v1, ty, .7, 3), i.fx.dust(this.v1, 1.5), i.fx.particles.emit(this.v1.setY(.9), {
      count: N ? 35 : 80,
      speed: 4.5,
      color: ty,
      life: .8,
      size: .12,
      gravity: -1,
      drag: 1.5,
      dir: iy,
      spread: 1.1
    })), s(a.JAAN) && (i.audio.thud(), i.audio.hit(1.2), i.cam.shake(.3, .3), this.v1.set(o.x + this.f * .15, 1.35, .2), i.fx.shockwave(this.v1, ey, .45, 1.1, !0), i.fx.particles.emit(this.v1, {
      count: N ? 20 : 45,
      speed: 3.5,
      color: ey,
      life: .6,
      size: .1,
      drag: 2
    }));
  }
  stepBoard(t, n, r) {
    let i = this.d,
      a = e,
      o = i.caster,
      s = R(L((t - a.BOARD) / a.BOARD_FOR)),
      c = z(L((t - a.END + 1) / .6)),
      l = Math.max(.001, s * (1 - c));
    if (this.board.scale.setScalar(l), this.boardGlow.scale.setScalar(l), this.boardGlow.material.opacity = (.1 + Math.sin(t * 5) * .04 + .2 * (1 - this.timeScale)) * s * (1 - c), s > .02 && s < .97) {
      let e = o.x + (-15.5 / 2 - o.x) * l,
        t = o.x + (ay / 2 - o.x) * l;
      for (let n = 0; n < (N ? 2 : 4); n++) {
        let r = Math.random();
        n % 2 ? this.v1.set(r < .5 ? e : t, .05, (Math.random() - .5) * oy * l) : this.v1.set(e + (t - e) * Math.random(), .05, oy / 2 * (r < .5 ? -1 : 1) * l), i.fx.particles.emit(this.v1, {
          count: 1,
          speed: 1.5,
          color: ey,
          life: .5,
          size: .13,
          gravity: -2,
          drag: 2,
          dir: iy,
          spread: .6
        });
      }
    } else l > .5 && Math.random() < 50 * r && (this.v1.set((Math.random() - .5) * ay * .95, .05, (Math.random() - .5) * oy * .9), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: .3,
      color: ey,
      life: 1.3,
      size: .07,
      gravity: -1.4,
      drag: 1
    }));
    t >= a.BOARD && n < a.BOARD && (i.audio.whoosh(), i.audio.shimmer(.8), i.cam.shake(.1, .2), i.fx.shockwave(this.v1.set(o.x, .05, 0), ey, .8, 5), i.popup(`CHAAL!`, this.v1.set(o.x + this.f * 1.2, 2.4, .3), `#ffcf4a`));
  }
  stepWall(t, n, r) {
    let i = this.d,
      a = e;
    if (this.wall.visible = t >= a.WAVE && t < this.wallEnd + .1, !this.wall.visible) return;
    n < a.WAVE && (i.audio.whoosh(), i.audio.heartbeat(1), i.flash(`rgba(255,214,120,0.4)`, 180), i.fx.shockwave(this.v1.set(i.caster.x, .06, 0), ey, .8, 5), i.popup(`DAL-BADAL!`, this.v1.set(this.cx + this.f * 3, 3, .3), `#ffcf4a`));
    let o = this.wallFrom + this.f * this.wallSpeed * (t - a.WAVE);
    this.wall.position.set(o, 0, 0), Yv(this.wall, .42 * L((t - a.WAVE) / .04) * (1 - L((t - this.wallEnd + .1) / .2))), Math.random() < 60 * r && (this.v1.set(o, .15, (Math.random() - .5) * 6), i.fx.particles.emit(this.v1, {
      count: N ? 2 : 3,
      speed: 2.5,
      color: ey,
      life: .7,
      size: .09,
      gravity: -2,
      drag: 1.5,
      dir: iy,
      spread: .6
    }));
  }
  stepWords(t, n) {
    let r = this.d,
      i = e,
      a = r.caster,
      o = e => t >= e && n < e;
    this.targetChest(this.v2), this.words.forEach((e, n) => {
      let s = i.WORD_AT[n],
        c = s + vy,
        l = e.material;
      if (e.visible = !!l.map && t >= s && t < c + .3, t < s) return;
      if (o(s) && r.audio.whoosh(), this.v3.set(this.v2.x - this.f * .15, this.v2.y + .3 + (n % 2 ? .2 : -.05), .5), t < c) {
        let i = (t - s) / vy;
        this.v1.set(a.x + this.f * .35, 1.8, .3), e.position.lerpVectors(this.v1, this.v3, i * i), e.position.y += Math.sin(i * Math.PI) * .3, e.scale.setScalar(.45 + .75 * i), e.rotation.z = this.f * (.12 - .24 * i), l.opacity = 1, Math.random() < .6 && r.fx.particles.emit(e.position, {
          count: N ? 1 : 2,
          speed: .5,
          color: n === _y.length - 1 ? ty : ey,
          life: .3,
          size: .16,
          drag: 3,
          jitter: .2
        });
        return;
      }
      o(c) && (this.flinchAt = t, r.fx.hitSpark(this.v2, 1.3, !1, this.f), r.fx.shockwave(this.v3, n === _y.length - 1 ? ty : ey, .35, .9, !0), r.fx.particles.emit(this.v3, {
        count: N ? 15 : 35,
        speed: 4,
        color: n === _y.length - 1 ? ty : ey,
        life: .5,
        size: .1,
        drag: 2
      }), r.audio.hit(n === _y.length - 1 ? 1.4 : 1), r.audio.slap(.7), r.cam.shake(n === _y.length - 1 ? .25 : .12, .15));
      let u = (t - c) / .3;
      e.scale.setScalar(1.2 + .7 * u), l.opacity = 1 - u;
    }), [i.AGGRO, i.KNIGHT].forEach((e, n) => {
      let r = this.shouts[n],
        i = (t - e) / .9;
      r.visible = !!r.material.map && i >= 0 && i < 1, r.visible && (r.position.set(a.x + this.f * .2, 2.3 + n * .4, .3), r.scale.setScalar((1 + .8 * Math.max(0, 1 - i * 6)) * (1 + Math.sin(t * 40) * .02)), r.material.opacity = i < .75 ? 1 : (1 - i) / .25);
    });
  }
  stepFans(t, n, r) {
    let i = this.d,
      a = e,
      o = e => t >= e && n < e;
    this.targetChest(this.v2), o(a.SLOW_END + .02) && i.popup(`JAAN DE DENGE!`, this.v1.set(this.cx, 3.1, .3), i.caster.char.accent);
    let s = this.wallFrom + this.f * this.wallSpeed * (t - a.WAVE);
    this.fans.forEach((e, c) => {
      let l = e.root,
        u = c < fy,
        d = e.from.distanceTo(e.spot) / e.speed,
        f = e.go + d;
      e.flipAt === 1 / 0 && t >= a.WAVE && (s - l.position.x) * this.f >= 0 && (e.flipAt = t);
      let p = t >= e.flipAt,
        m = z(L((t - e.flipAt) / .2));
      e.kurta.color.copy(this.theirs).lerp(this.ours, m), e.flag.color.copy(this.theirs).lerp(this.oursFlag, m), Yv(e.pillar, .45 * Math.sin(Math.PI * L((t - e.flipAt) / .45))), o(e.flipAt) && (i.audio.shimmer(.5), this.v1.set(l.position.x, 1.2, l.position.z), i.fx.particles.emit(this.v1, {
        count: N ? 16 : 34,
        speed: 2.6,
        color: ey,
        life: .7,
        size: .09,
        drag: 2,
        dir: iy,
        spread: 1
      }), i.fx.shockwave(this.v1.setY(.06), ey, .5, .9));
      let h = L((t - e.flipAt) / .3),
        g = p && h < 1 ? z(h) * Math.PI * 2 : 0,
        _ = Math.sign(this.cx - l.position.x) || -this.f,
        v = Math.sin(t * 16 + c),
        y = Math.sin(t * 10 + c * 1.7),
        b = _ * Math.PI / 2,
        ee = 0,
        x = 0,
        te = -2.6 - y * .3,
        ne = -2.8 + y * .35,
        S = 0;
      if (t < e.go) l.position.copy(e.from), b = -this.f * Math.PI / 2, x = e.from.y + Math.max(0, y) * .1;else if (t < f) {
        let n = (t - e.go) / d;
        l.position.lerpVectors(e.from, e.spot, n);
        let r = Math.min(1, n * d * e.speed / 1.4);
        b = Math.atan2(e.spot.x - e.from.x, e.spot.z - e.from.z), ee = v * .7, x = e.from.y * (1 - r) + Math.sin(r * Math.PI) * .5 + Math.abs(v) * .05, te = -v * .6, ne = -2.7 + v * .2;
      } else if (t < a.HOIST || !u && t < a.RELEASE) {
        if (o(f) && c === 0 && i.popup(`${i.target.char.name}! ${i.target.char.name}!`, this.v1.set(this.cx, 2.6, .3), i.target.char.accent), !p || h < 1 || !u) l.position.copy(e.spot), b *= .6, x = Math.max(0, y) * .12;else {
          let r = R(L((t - e.flipAt - .3) / .25));
          l.position.set(e.spot.x + (this.cx - e.spot.x) * .42 * r, 0, e.spot.z * (1 - .25 * r)), te = -.3, ne = -2.6 + Math.sin(t * 8 + c) * .25;
          let i = Math.max(a.BEAT, e.flipAt + .3) + c * .085;
          if (t >= i) {
            let r = (t - i) % .34 / .34,
              a = Math.sin(r * Math.PI) ** 2;
            c === 3 ? S = -1.3 * a : te = -.3 - 1.3 * a, (n >= i ? (n - i) % .34 / .34 : 0) < .5 && r >= .5 && this.strike(e, c);
          }
        }
      } else if (t < a.RELEASE) {
        o(a.HOIST + .15) && c === 0 && i.popup(`GHAR MANTRI! GHAR MANTRI!`, this.v1.set(this.cx, 3.5, .3), i.caster.char.accent);
        let n = z(L((t - a.HOIST) / .3)),
          r = e.spot.x + (this.cx - e.spot.x) * .42,
          s = e.spot.z * .75;
        l.position.set(r + (e.hoist.x - r) * n, 0, s + (e.hoist.z - s) * n), b *= 1 - n, t < a.TOSS ? (te = -2.2 - .85 * n + Math.sin(t * 9) * .08 * n, ne = te) : t < a.TOSS + .25 ? (x = Math.sin((t - a.TOSS) / .25 * Math.PI) * .22, te = -3.05, ne = -3.05) : x = Math.max(0, y) * .1;
      } else {
        this.v1.subVectors(e.home, l.position).setY(0);
        let t = this.v1.length();
        t > .05 ? (l.position.addScaledVector(this.v1, Math.min(1, sy * 1.2 * r / t)), b = Math.atan2(this.v1.x, this.v1.z), ee = v * .7, x = Math.abs(v) * .05, te = -v * .6, ne = -2.7 + v * .2) : (b = (c % 2 ? 1 : -1) * .75, x = Math.max(0, y) * .12);
      }
      p && h < 1 && (x += Math.sin(Math.PI * h) * .25), e.yaw += fp(b - e.yaw) * Math.min(1, r * 14), l.position.y = x, l.rotation.set(0, e.yaw + g, 0), e.arms[0].rotation.x = te, e.arms[1].rotation.x = ne, e.legs[0].rotation.x = ee + S, e.legs[1].rotation.x = -ee;
    });
  }
  strike(e, t) {
    let n = this.d;
    this.flinchAt = this.t, n.fx.hitSpark(this.v2, 1.1, !1, Math.sign(this.cx - e.root.position.x) || this.f), n.audio.slap(.6), n.audio.hit(.8), n.cam.shake(.08, .12), e.struck++ === 0 && n.popup(dy[t].word, this.v1.set(this.cx + (t % 2 ? .7 : -.7), 2 + t * .22, .3), `#ffffff`);
  }
  stepKnight(t, n, r) {
    let i = this.d,
      a = e,
      o = this.f,
      s = e => t >= e && n < e,
      c = this.knightGlow.material;
    if (Yv(this.knightPillar, .5 * Math.sin(Math.PI * L((t - a.KNIGHT) / .7))), this.knightPillar.visible = t >= a.KNIGHT && t < a.KNIGHT + .7, t < a.KNIGHT || this.shattered) {
      this.knight.visible = !1, c.opacity = 0, this.light.intensity = 0;
      return;
    }
    s(a.KNIGHT) && (i.audio.bell(.8), i.audio.shimmer(1), i.flash(`rgba(255,220,140,0.4)`, 160), i.cam.shake(.2, .4), i.fx.shockwave(this.v1.set(this.knightX, .06, .9), ey, .7, 3), i.fx.particles.emit(this.v1.setY(.3), {
      count: N ? 40 : 90,
      speed: 6,
      color: ey,
      life: 1,
      size: .12,
      gravity: 3,
      drag: 1.2,
      dir: iy,
      spread: .7
    })), this.knight.visible = !0;
    let l = this.knightX,
      u = 0,
      d = .9,
      f = 0;
    if (t < a.CHARGE) u = -2.9 * (1 - R(L((t - a.KNIGHT) / .4))), f = .3 * z(L((t - a.CHARGE + .3) / .25));else if (t < a.LEAP) {
      s(a.CHARGE) && (i.audio.whoosh(), i.popup(`DHAI GHAR KI CHAAL!`, this.v1.set((this.knightX + this.cx) / 2, 3, .3), `#ffcf4a`));
      let e = (t - a.CHARGE) / (a.LEAP - a.CHARGE);
      l = this.knightX + (this.cx - o * 1.15 - this.knightX) * e * e, d = .9 * (1 - e), f = -.18, Math.random() < 30 * r && i.fx.dust(this.v1.set(l - o * .4, .05, d), .5);
    } else if (t < a.IMPACT) {
      let e = (t - a.LEAP) / (a.IMPACT - a.LEAP);
      l = this.cx - o * (1.15 - .8 * e), d = 0, u = 1.15 * Math.sin(e * Math.PI / 2), f = -.18 + .68 * e, s(a.LEAP) && i.audio.whoosh();
    } else {
      s(a.IMPACT) && this.impact();
      let e = t - a.IMPACT;
      if (l = this.cx - o * .35 + o * 1.4 * e, u = 1.15 + 1 * e, f = .5 + .4 * e, t >= a.RELEASE) {
        this.shatter(l, u);
        return;
      }
    }
    this.knight.position.set(l, u, d), this.knight.rotation.set(0, o > 0 ? 0 : Math.PI, f), this.v1.set(l + o * .3, u + 1.5, d), this.knightGlow.position.copy(this.v1), c.opacity = u > -1 ? .28 : 0, this.light.position.copy(this.v1), this.light.intensity = 3.5, t >= a.CHARGE && Math.random() < 60 * r && i.fx.particles.emit(this.v1, {
      count: N ? 1 : 2,
      speed: 1,
      color: ey,
      life: .5,
      size: .1,
      drag: 2,
      jitter: .5
    });
  }
  impact() {
    let e = this.d;
    e.audio.superRelease(`bulldozer`), e.audio.boom(), e.audio.hit(1.5), e.audio.heartbeat(1), e.flash(`rgba(255,244,214,0.9)`, 220), e.cam.shake(.6, .8), this.v1.set(this.cx, 3.3499999999999996, 0), e.fx.shockwave(this.v1, ey, .6, 1.2, !0), e.fx.particles.emit(this.v1, {
      count: N ? 50 : 110,
      speed: 7,
      color: ey,
      life: 1.1,
      size: .09,
      gravity: 4,
      drag: 1
    }), e.fx.particles.emit(this.v1, {
      count: N ? 6 : 12,
      speed: 2,
      color: 16777215,
      life: .4,
      size: .25,
      drag: 2
    }), e.popup(`SHAH-MAAT!`, this.v2.set(this.cx, 4.35, .3), `#ffcf4a`), e.arena.cheer(1.8);
  }
  shatter(e, t) {
    let n = this.d;
    this.shattered = !0, this.knight.visible = !1, this.knightGlow.material.opacity = 0, this.light.intensity = 0, this.v1.set(e + this.f * .3, t + 1.3, 0), n.audio.shimmer(1), n.fx.particles.emit(this.v1, {
      count: N ? 40 : 90,
      speed: 5,
      color: ey,
      life: 1,
      size: .1,
      gravity: 5,
      drag: 1,
      jitter: .6
    }), n.fx.shockwave(this.v1, ey, .5, 1.4, !0);
  }
  stepTarget(t, n, r) {
    let i = this.d,
      a = e,
      o = i.target,
      s = this.f,
      c = e => t >= e && n < e;
    if (t < a.HOIST) {
      let e = Math.max(0, 1 - (t - this.flinchAt) / .22),
        n = Math.sin(t * 9) * .35,
        s = F(V(t, o.char.id), {
          rootY: 0,
          ...B(0, .1, -.1),
          hipsT: 0,
          spineT: 0,
          spineF: -.08,
          headF: -.2,
          headT: .4,
          lShF: 2.5 + n,
          lShO: .5,
          lEl: .3,
          lHand: 1,
          rShF: 2.5 - n,
          rShO: .5,
          rEl: .3,
          rHand: 1
        }),
        l = F(Kl(t, o.char.id), {
          headT: Math.sin(t * 3.2) * .5,
          spineF: -.2 - .35 * e,
          headF: -.35 - .35 * e
        }),
        u = L((t - a.FANS - .8) / .3) * (1 - L((t - a.WAVE - .1) / .15));
      this.targetPose = I(l, s, u), this.settleTarget(r), c(a.FANS + 1) && i.speech(`target`, `Dekho, mere supporters aa gaye!`), c(a.SLOW_END + .05) && i.speech(`target`, `Arre! Tum log toh mere the!`);
    } else if (t < a.RELEASE) {
      let e = -s * Math.PI / 2,
        n = 0,
        r,
        l = Math.sin(t * 13),
        u = F(Kl(t, o.char.id), {
          rootY: 0,
          spineF: -.15,
          headF: -.3 + Math.sin(t * 7) * .15,
          headT: Math.sin(t * 5) * .4,
          lShF: 2.4 + l * .5,
          lShO: .8,
          lEl: .5,
          lHand: 1,
          rShF: 2.4 - l * .5,
          rShO: .8,
          rEl: .5,
          rHand: 1,
          lThF: .5 + l * .6,
          lKn: .9 - l * .5,
          lAnk: 0,
          rThF: .5 - l * .6,
          rKn: .9 + l * .5,
          rAnk: 0
        });
      if (t < a.TOSS) {
        let o = z(L((t - a.HOIST) / .35));
        this.body.set(this.cx, cy / 2 + (ly - cy / 2) * o + Math.sin(t * 9) * .05 * o, 0), r = s * Math.PI / 2 * o, n = e * (1 - o), c(a.HOIST + .2) && i.speech(`target`, `Arre, utaaro mujhe!`);
      } else if (t < a.IMPACT) {
        let e = a.IMPACT - a.TOSS,
          n = 2 * uy / (e * e),
          o = t - a.TOSS;
        this.body.set(this.cx, ly + n * e * o - .5 * n * o * o, 0), r = s * (Math.PI / 2 + 1.5 * Math.PI * R(o / e)), c(a.TOSS) && (i.audio.whoosh(), i.audio.drumroll(e));
      } else {
        let e = t - a.IMPACT;
        this.body.set(Math.max(-j, Math.min(j, this.cx + s * 1.6 * e)), 3.3499999999999996 + e, 0), r = -s * .7 * Math.sin(Math.PI * e / (a.RELEASE - a.IMPACT)), u = F(Kl(t, o.char.id), {
          rootY: 0,
          spineF: -.55,
          chestF: -.2,
          headF: -.6,
          headT: 0,
          lShF: 1.6,
          lShO: 1.3,
          lEl: .3,
          lHand: 1,
          rShF: 1.6,
          rShO: 1.3,
          rEl: .3,
          rHand: 1,
          lThF: .9,
          lKn: 1.2,
          lAnk: 0,
          rThF: .3,
          rKn: .6,
          rAnk: 0
        });
      }
      this.targetTf = Nv(this.body, n, r, cy / 2), this.targetPose = u;
    } else for (this.released || (this.released = !0, this.targetTf = null, this.targetPose = null, o.x = this.body.x, o.y = Math.max(0, this.body.y - cy / 2), this.landSuperHit(o.hp, s, 3.4, 3), i.audio.thud()), this.physAcc += r; this.physAcc >= st - 1e-9;) this.physAcc -= st, o.update(et(), i.caster.x);
  }
  stepCamera(t, n) {
    let r = this.d,
      i = e,
      a = r.caster,
      o = this.f,
      {
        look: s,
        pos: c
      } = this,
      l = e => t >= e && n < e,
      u = (a.x + this.cx) / 2,
      d = Math.abs(this.cx - a.x);
    if (t < i.AGGRO) s.set(a.x + o * 1.2, .5, 0), c.set(a.x + o * .6, 3.4, 5.6), r.cam.set(c, s, t < .15 ? 10 : 4, 48);else if (t < i.WAVE) s.set(a.x + o * .1, 1.45, 0), c.set(a.x + o * 1.5, 1.6, 3.3), r.cam.set(c, s, 6, 46), l(i.AGGRO) && r.cam.snap(!0);else if (t < i.SLOW_END + .1) {
      let e = L((t - i.WAVE) / (i.SLOW_END + .1 - i.WAVE)),
        n = 0,
        a = 0;
      for (let e of this.fans) t < e.go || (n += e.root.position.x, a++);
      let u = o * py,
        d = a ? n / a : u;
      s.set(u + (d - u) * (.4 + .5 * e), 1, .4), c.set(this.cx + (u - this.cx) * .25 - o * .9 * e, 1.5 + .3 * (1 - e), 5.8 - 1.2 * e), r.cam.set(c, s, 6, 52), l(i.WAVE) && r.cam.snap();
    } else if (t < i.WORD_AT[0] - .15) s.set(this.cx, 1.2, 0), c.set(this.cx - o * 1.6, 1.5, 4.9), r.cam.set(c, s, 3, 46);else if (t < i.HOIST) s.set(u, 1.6, 0), c.set(u, 1.7, 5.4 + d * .35), r.cam.set(c, s, 4, 48);else if (t < i.CHARGE) s.set(u, 1.8, 0), c.set(u, 1.4, 7.6), r.cam.set(c, s, 2.5, 50);else if (t < i.IMPACT) s.set(this.knight.position.x + o * .8, 2.3, 0), c.set(this.knight.position.x - o * .6, 1.2, 6.2), r.cam.set(c, s, 5, 54);else if (t < i.RELEASE) {
      let e = o * (.55 - .7 * ((t - i.IMPACT) / (i.RELEASE - i.IMPACT)));
      s.set(this.cx, 2.9499999999999997, 0), c.set(this.cx + Math.sin(e) * 5.4, 1.2, Math.cos(e) * 5.4), r.cam.set(c, s, 6, 50), l(i.IMPACT) && r.cam.snap();
    } else {
      let e = (a.x + r.target.x) / 2;
      s.set(e, 1.3, 0), c.set(e, 2, 7.4 + Math.abs(a.x - r.target.x) * .2), r.cam.set(c, s, 2.5, 48);
    }
  }
  dispose() {
    let e = this.d;
    e.arena.setMood(0), e.scene.remove(this.root);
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
$v = wy, k(wy, `BOARD`, .1), k(wy, `BOARD_FOR`, .45), k(wy, `FANS`, .55), k(wy, `AGGRO`, .58), k(wy, `JAAN`, 1.54), k(wy, `WAVE`, hy[0]), k(wy, `SLOW_END`, hy[1]), k(wy, `WORD_AT`, [3.3, 3.86, 4.1, 4.28, 4.48].map(gy)), k(wy, `BEAT`, gy(3.2)), k(wy, `HOIST`, gy(4.75)), k(wy, `KNIGHT`, gy(5.34)), k(wy, `CHARGE`, gy(6.12)), k(wy, `TOSS`, gy(6.3)), k(wy, `LEAP`, gy(6.62)), k(wy, `IMPACT`, gy(6.95)), k(wy, `RELEASE`, $v.IMPACT + .3), k(wy, `END`, $v.RELEASE + 1.8);
var Ty,
  Ey = 2282478,
  Dy = 16727423,
  Oy = new O(0, 1, 0),
  ky = 2.3,
  Ay = 4.1,
  jy = 1.45,
  My = [6.92, 7.06],
  Ny = e => Mv(e, e => jv(e, My[0], My[1], .25)),
  Py = [`KAL`, `PARSO`, `AGLE HAFTE`, `KABHI NAHI`],
  Fy = .28,
  Iy = 12;
function Ly(e, t, n) {
  if (typeof document > `u`) return null;
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t;
  let i = r.getContext(`2d`);
  if (!i) return null;
  n(i);
  let a = new fe(r);
  return a.colorSpace = Le, a;
}
var Ry = e => `bold ${e}px Impact, "Arial Black", sans-serif`;
function zy(e) {
  return Ly(256, 200, t => {
    t.fillStyle = `#fbfaf5`, t.fillRect(0, 0, 256, 200), t.fillStyle = `#e23b3b`, t.fillRect(0, 0, 256, 44), t.textAlign = `center`, t.textBaseline = `middle`, t.fillStyle = `#ffffff`, t.font = Ry(26), t.fillText(`TO-DO: LADAI`, 128, 23), t.fillStyle = `#1a1a2e`, t.font = Ry(e.length > 6 ? 40 : 66), t.fillText(e, 128, 116), t.strokeStyle = `#c9c4b5`, t.lineWidth = 2;
    for (let e = 162; e < 196; e += 12) t.beginPath(), t.moveTo(24, e), t.lineTo(232, e), t.stroke();
  });
}
function By(e) {
  let t = Ly(512, 2048, t => {
    let n = (e, n, r, i) => {
      let a = t.createLinearGradient(0, e, 0, e + 1024);
      a.addColorStop(0, n), a.addColorStop(1, r), t.fillStyle = a, t.fillRect(0, e, 512, 1024), t.fillStyle = `#ffffff`, t.strokeStyle = `#ffffff`, t.textAlign = `left`, t.textBaseline = `middle`, t.font = Ry(46), t.fillText(`REELS`, 36, e + 78), t.lineWidth = 6, t.strokeRect(420, e + 56, 56, 44), t.beginPath(), t.arc(448, e + 78, 12, 0, Math.PI * 2), t.stroke(), i(e), t.fillStyle = `#ffffff`, t.beginPath(), t.moveTo(448, e + 590), t.bezierCurveTo(412, e + 562, 410, e + 536, 428, e + 528), t.bezierCurveTo(440, e + 522, 448, e + 532, 448, e + 540), t.bezierCurveTo(448, e + 532, 456, e + 522, 468, e + 528), t.bezierCurveTo(486, e + 536, 484, e + 562, 448, e + 590), t.fill(), t.lineWidth = 6, t.beginPath(), t.arc(448, e + 690, 24, .4, Math.PI * 2 - .2), t.lineTo(474, e + 712), t.closePath(), t.stroke(), t.beginPath(), t.moveTo(424, e + 820), t.lineTo(476, e + 796), t.lineTo(452, e + 846), t.lineTo(446, e + 824), t.closePath(), t.stroke(), t.textAlign = `center`, t.font = Ry(26), t.fillText(`1.2M`, 448, e + 620), t.fillText(`48K`, 448, e + 744), t.fillText(`9K`, 448, e + 872), t.textAlign = `left`, t.font = Ry(34), t.fillText(`@factbhai`, 36, e + 890), t.font = `bold 26px Arial, sans-serif`, t.fillStyle = `#d6dcff`, t.fillText(`aaj mood nahi... #relax`, 36, e + 936), t.fillStyle = `rgba(255,255,255,0.35)`, t.fillRect(36, e + 984, 440, 8), t.fillStyle = `#ffffff`, t.fillRect(36, e + 984, 300, 8);
    };
    n(0, `#1f3b73`, `#0a1022`, e => {
      t.fillStyle = `rgba(255,255,255,0.92)`, t.beginPath(), t.ellipse(256, e + 470, 72, 58, 0, 0, Math.PI * 2), t.fill();
      for (let [n, r] of [[172, 382], [222, 338], [290, 338], [340, 382]]) t.beginPath(), t.ellipse(n, e + r, 27, 33, 0, 0, Math.PI * 2), t.fill();
      t.textAlign = `center`, t.font = Ry(56), t.fillText(`GERMAN`, 256, e + 610), t.fillText(`SHEPHERD`, 256, e + 674);
    }), n(1024, `#5a1240`, `#140616`, n => {
      t.textAlign = `center`, t.fillStyle = `#ffffff`, t.font = Ry(e.length > 9 ? 52 : 70), t.fillText(e, 256, n + 430), t.fillStyle = `#ff9ec4`, t.font = Ry(46), t.fillText(`SCROLLED`, 256, n + 530), t.fillText(`AWAY!`, 256, n + 588);
    });
  });
  return t && (t.repeat.set(1, .5), t.offset.set(0, .5)), t;
}
function Vy(e, t, n) {
  let r = new Ne(),
    i = -e / 2,
    a = -t / 2;
  return r.moveTo(i + n, a), r.lineTo(i + e - n, a), r.quadraticCurveTo(i + e, a, i + e, a + n), r.lineTo(i + e, a + t - n), r.quadraticCurveTo(i + e, a + t, i + e - n, a + t), r.lineTo(i + n, a + t), r.quadraticCurveTo(i, a + t, i, a + t - n), r.lineTo(i, a + n), r.quadraticCurveTo(i, a, i + n, a), r;
}
function Hy(e, t) {
  e.visible = t && !!e.material.map;
}
var Uy = [{
    fromX: -.6,
    fromY: 2.6,
    spotX: -1.7,
    spotZ: .8,
    homeX: -.9,
    homeZ: -1.1,
    word: `BHOW!`
  }, {
    fromX: .6,
    fromY: 2.2,
    spotX: 1.6,
    spotZ: .6,
    homeX: -1.6,
    homeZ: -1.7,
    word: `BHOW BHOW!`
  }, {
    fromX: 0,
    fromY: 1.6,
    spotX: -.8,
    spotZ: 1.7,
    homeX: .7,
    homeZ: -1.5,
    word: `GRRR... BHOW!`
  }],
  Wy = 7.5,
  Gy = 2,
  Ky = class e extends ou {
    constructor(e) {
      super(e), k(this, `root`, new x()), k(this, `aura`, void 0), k(this, `circle`, void 0), k(this, `lines`, new Uv(14220287)), k(this, `meter`, new x()), k(this, `fill`, void 0), k(this, `meterWord`, void 0), k(this, `zero`, void 0), k(this, `zzz`, void 0), k(this, `calendar`, new x()), k(this, `pages`, []), k(this, `pageFrom`, Py.map(() => new O())), k(this, `phone`, new x()), k(this, `pivot`, new x()), k(this, `feed`, void 0), k(this, `phoneGlow`, void 0), k(this, `handPhone`, new x()), k(this, `hearts`, []), k(this, `tip`, void 0), k(this, `trail`, void 0), k(this, `dogs`, []), k(this, `f`, void 0), k(this, `tx`, void 0), k(this, `px`, void 0), k(this, `flinchAt`, -10), k(this, `slammed`, !1), k(this, `lifted`, !1), k(this, `physAcc`, 0), k(this, `look`, new O()), k(this, `pos`, new O());
      let t = e.caster;
      this.f = t.facing, this.tx = e.target.x, this.px = this.tx + this.f * .2, e.scene.add(this.root), this.aura = M(Ey, 3, 0), this.circle = Jv(Ey, 2.4, `tech`), this.root.add(this.aura, this.circle, this.lines.mesh);
      let n = new h({
        color: Ey
      });
      for (let [e, t, r, i] of [[.03, .74, -.18, 0], [.03, .74, .18, 0], [.39, .03, 0, .36], [.39, .03, 0, -.36], [.14, .05, 0, .4]]) {
        let a = new C(new S(e, t), n);
        a.position.set(r, i, 0), this.meter.add(a);
      }
      let r = new S(.3, .66);
      r.translate(0, .33, 0), this.fill = new C(r, new h({
        color: 4906624,
        transparent: !0,
        opacity: .9
      })), this.fill.position.y = -.33, this.meterWord = Xv(`MOOD`, `#22d3ee`, .17), this.meterWord.position.y = .56, this.zero = Xv(`0%`, `#ff3030`, .22), this.zero.position.set(.42, -.1, 0), this.zzz = Xv(`Zzz`, `#a5f3fc`, .22), this.meter.add(this.fill, this.meterWord, this.zero, this.zzz), this.meter.scale.setScalar(.001), this.meter.visible = !1, this.root.add(this.meter), this.calendar.position.set((t.x + this.tx) / 2, 2.25, -.2), this.calendar.scale.setScalar(.001), this.calendar.visible = !1;
      let i = new C(new S(1.08, .86), new h({
        color: 2764613
      }));
      i.position.set(0, 0, -.02);
      let a = new C(new T(1.12, .09, .06), new E({
        color: 9054762,
        roughness: .5
      }));
      a.position.y = .43, this.calendar.add(i, a), [...Py, `MOOD OFF`].forEach((e, t) => {
        let n = zy(e),
          r = new S(1, .78);
        r.translate(0, -.39, 0);
        let i = new C(r, new h({
          map: n,
          color: n ? 16777215 : 16052712,
          side: 2
        }));
        i.position.set(0, .4, .05 - t * .008), this.calendar.add(i), t < Py.length && this.pages.push(i);
      }), this.root.add(this.calendar);
      let o = new C(new l(Vy(ky, Ay, .3), {
        depth: .14,
        bevelEnabled: !0,
        bevelThickness: .03,
        bevelSize: .03,
        bevelSegments: 2
      }), new E({
        color: 1382173,
        roughness: .35,
        metalness: .6
      }));
      o.geometry.translate(0, 0, -.07), o.castShadow = !0, this.feed = By(e.target.char.name);
      let s = new C(new S(2.0999999999999996, 3.76), new h({
        map: this.feed,
        color: this.feed ? 16777215 : 2046835
      }));
      s.position.z = .11;
      let c = new C(new T(.5, .08, .02), new h({
        color: 329226
      }));
      c.position.set(0, Ay / 2 - .12, .125), this.phoneGlow = M(Dy, 7, 0), this.phoneGlow.position.z = -.4, this.phone.add(this.phoneGlow, o, s, c), this.phone.position.set(0, Ay / 2, -.12), this.phone.scale.setScalar(.001), this.pivot.position.set(this.px, .15, -1.38), this.pivot.visible = !1, this.pivot.add(this.phone), this.root.add(this.pivot);
      let u = new C(new T(.085, .165, .014), new E({
          color: 1382173,
          roughness: .4,
          metalness: .5
        })),
        d = new C(new S(.075, .15), new h({
          color: 10479871
        }));
      d.position.z = .008, this.handPhone.add(u, d), this.handPhone.visible = !1, this.root.add(this.handPhone);
      for (let e = 0; e < Iy; e++) {
        let t = Qv(e % 3 ? Dy : 16722506, .34);
        this.hearts.push(t), this.root.add(t);
      }
      this.tip = M(15269375, .9, 0), this.trail = Kv(Ey, .4, 1), this.trail.rotation.set(0, 0, Math.PI), this.trail.visible = !1, this.tip.position.z = .16, this.trail.position.z = .15, this.phone.add(this.tip, this.trail);
      let f = Ap(`shepherd`);
      Uy.forEach(e => {
        let n = kp(`shepherd`);
        if (!n) return;
        n.scale.setScalar(Gy), n.rotation.order = `YXZ`, n.visible = !1;
        let r = new Re(n),
          i = {};
        for (let e of [`run`, `play`, `idle`]) {
          let t = f.find(t => t.name === e);
          t && (i[e] = r.clipAction(t));
        }
        this.root.add(n), this.dogs.push({
          root: n,
          mixer: r,
          actions: i,
          current: null,
          from: new O(this.px + this.f * e.fromX, e.fromY, -1.3),
          spot: new O(this.tx + this.f * e.spotX, 0, e.spotZ),
          home: new O(t.x + this.f * e.homeX, 0, e.homeZ)
        });
      }), e.audio.startSuperBed(9.6, `tariff`);
    }
    feelPose(e) {
      return F(V(e, `dhruv`), {
        rootY: 0,
        ...B(0, .1, -.1),
        hipsT: 0,
        spineT: .3,
        spineF: .02,
        headT: .6,
        headF: .08,
        headS: .12,
        rShF: .7,
        rShO: -.35,
        rShT: .2,
        rEl: 2,
        rHand: 1,
        lShF: .1,
        lShO: .2,
        lShT: 0,
        lEl: .3,
        lHand: 1
      });
    }
    stretchPose(e, t) {
      return F(this.feelPose(e), {
        spineF: -.15 * t,
        headF: .08 - .45 * t,
        headS: .12 * (1 - t),
        lShF: .1 + 2.8 * t,
        lShO: .2 + .15 * t,
        lEl: .3,
        lHand: 1,
        rShF: .7 + 2.2 * t,
        rShO: -.35 + .5 * t,
        rShT: .2 * (1 - t),
        rEl: 2 - 1.7 * t,
        rHand: 1
      });
    }
    lazyPose(e) {
      return F(V(e, `dhruv`), {
        rootY: -.05,
        ...B(-.05, .08, -.06),
        hipsT: 0,
        spineT: .35,
        spineF: .25,
        chestF: .1,
        headT: .6,
        headF: .25 + Math.sin(e * 2) * .05,
        headS: .15,
        lShF: .05,
        lShO: .15,
        lShT: 0,
        lEl: .2,
        lHand: 1,
        rShF: .05,
        rShO: .15,
        rShT: 0,
        rEl: .2,
        rHand: 1
      });
    }
    flickPose(t) {
      let n = 1;
      for (let r of e.PAGE_AT) t >= r - .15 && (n = L((t - r + .15) / .2));
      return F(this.lazyPose(t), {
        spineF: .12,
        headF: .08,
        rShF: 1 + .45 * n,
        rShO: .5 - .65 * n,
        rShT: 0,
        rEl: 1.4 - 1.2 * n,
        rHand: 1
      });
    }
    shrugPose(e) {
      return F(V(e, `dhruv`), {
        rootY: 0,
        ...B(0, .1, -.1),
        hipsT: 0,
        spineT: .35,
        spineF: -.05,
        headT: .65,
        headF: -.05,
        headS: .15,
        lShF: .6,
        lShO: .7,
        lShT: .5,
        lEl: 1.3,
        lHand: 1,
        rShF: .6,
        rShO: .7,
        rShT: .5,
        rEl: 1.3,
        rHand: 1
      });
    }
    phonePose(e) {
      return F(this.lazyPose(e), {
        spineF: .12,
        headF: .3,
        headT: .4,
        headS: .05,
        rShF: 1,
        rShO: -.15,
        rShT: .3,
        rEl: 2 + Math.sin(e * 6) * .05,
        rHand: .6,
        lShF: .1,
        lShO: .2,
        lEl: .4
      });
    }
    relaxPose(e) {
      return F(this.phonePose(e), {
        rootY: -.04,
        spineF: -.18,
        chestF: -.1,
        headF: .1,
        lShF: 2.6,
        lShO: .9,
        lShT: .5,
        lEl: 2.4,
        lHand: 1
      });
    }
    swipePose(e, t) {
      return F(this.relaxPose(e), {
        spineF: -.1,
        headF: -.2,
        rShF: 1.2 + 1.6 * t,
        rShO: .1,
        rShT: 0,
        rEl: 1.2 - 1 * t,
        rHand: .5
      });
    }
    step(t) {
      let n = this.d,
        r = e,
        i = this.t;
      this.advance(t, 0), i < r.SWIPE && this.followClip(Ny);
      let a = this.t,
        o = n.caster;
      this.timeScale = Math.min(jv(a, r.SLOW, r.SLOW_END, .25), jv(a, r.SLAM - .16, r.SLAM + .1, .2));
      let s = L(a / .4) * (1 - L((a - r.END + .7) / .6));
      n.arena.setMood(s * Math.min(1, .45 + .5 * (1 - this.timeScale))), this.stepAura(a, t), this.stepMeter(a, i, t), this.stepCalendar(a, i), this.stepPhone(a, i, t), this.stepHearts(a, i), this.stepDogs(a, i, t), this.stepTarget(a, i, t), this.casterPose = a < r.MOOD ? I(V(a, `dhruv`), this.feelPose(a), R(a / .35)) : a < r.DRAIN ? this.feelPose(a) : a < r.DRAIN_END ? this.stretchPose(a, Math.sin(Math.PI * L((a - r.DRAIN) / (r.DRAIN_END - r.DRAIN)))) : a < r.CAL ? I(this.stretchPose(a, 0), this.lazyPose(a), R((a - r.DRAIN_END) / .25)) : a < r.SHRUG ? I(this.lazyPose(a), this.flickPose(a), R((a - r.CAL) / .2)) : a < r.PHONE_HAND ? I(this.flickPose(a), this.shrugPose(a), R((a - r.SHRUG) / .2)) : a < r.RELAX ? I(this.shrugPose(a), this.phonePose(a), R((a - r.PHONE_HAND) / .25)) : a < r.SWIPE ? I(this.phonePose(a), this.relaxPose(a), R((a - r.RELAX) / .3)) : a < r.LIFT ? this.swipePose(a, R((a - r.SWIPE) / .12)) : a < r.END - .5 ? I(this.swipePose(a, 1), this.relaxPose(a), R((a - r.LIFT) / .3)) : I(this.relaxPose(a), V(a, `dhruv`), z((a - r.END + .5) / .45));
      let c = a >= r.DOG_OUT && a < r.SLOW_END + .15 ? .5 * Math.min(L((a - r.DOG_OUT) / .05), L((r.SLOW_END + .15 - a) / .1)) : 0,
        l = a >= r.FALL && a < r.SLAM ? .4 * L((a - r.FALL) / .3) : 0,
        u = a >= r.SLAM ? .95 * (1 - L((a - r.SLAM) / .4)) : 0;
      this.lines.set(Math.max(c, l, u), u > c ? 16766698 : 14220287), this.stepCamera(a, i), a >= r.END && (n.arena.setMood(0), o.y = 0, this.timeScale = 1, this.done = !0);
    }
    stepAura(t, n) {
      let r = this.d,
        i = e,
        a = r.caster,
        o = L(t / .3) * (1 - L((t - i.END + .7) / .5)),
        s = Math.exp(-(((t - i.PHONE) / .3) ** 2)) + Math.exp(-(((t - i.SWIPE) / .25) ** 2));
      this.aura.position.set(a.x, 1.25, -.3), this.aura.scale.setScalar(3 + s), this.aura.material.opacity = o * (.22 + .3 * s), this.circle.position.set(a.x, .035, 0), this.circle.rotation.z -= n * (.9 + 4 * s), Yv(this.circle, o * (.65 + .35 * s)), o > .5 && Math.random() < 30 * n && (this.v1.set(a.x + (Math.random() - .5) * 1.5, .1, (Math.random() - .5) * 1.2), r.fx.particles.emit(this.v1, {
        count: 1,
        speed: .4,
        color: Ey,
        life: 1.1,
        size: .08,
        gravity: -1.8,
        drag: 1
      }));
    }
    stepMeter(t, n, r) {
      let i = this.d,
        a = e,
        o = e => t >= e && n < e,
        s = R(L((t - a.MOOD) / .25)) * (1 - z(L((t - a.CAL - .3) / .35)));
      if (this.meter.visible = s > .002, !this.meter.visible) return;
      this.meter.scale.setScalar(s * .75), this.meter.position.set(i.caster.x - this.f * .55, 2.45 + Math.sin(t * 2) * .03, .3);
      let c = 1 - z(L((t - a.DRAIN) / (a.DRAIN_END - a.DRAIN)));
      this.fill.scale.y = Math.max(.001, c), this.fill.material.color.setHSL(.33 * c, .85, .55);
      let l = t >= a.DRAIN_END;
      Hy(this.meterWord, !0), Hy(this.zero, l && Math.sin(t * 14) > 0);
      let u = ((t - a.DRAIN_END) % .9 + .9) % .9 / .9;
      Hy(this.zzz, l), this.zzz.position.set(.3 + u * .25, .5 + u * .5, 0), this.zzz.material.opacity = 1 - u, t > a.DRAIN && !l && Math.random() < 40 * r && (this.v1.set(this.meter.position.x + (Math.random() - .5) * .3, this.meter.position.y - .33 + c * .66, .35), i.fx.particles.emit(this.v1, {
        count: 1,
        speed: .6,
        color: c > .4 ? 4906624 : 16728128,
        life: .6,
        size: .07,
        gravity: 3,
        drag: 1
      })), o(a.MOOD) && (i.audio.plop(), i.audio.shimmer(.5)), o(a.DRAIN_END) && (i.audio.plop(), i.popup(`MOOD: OFF`, this.v1.set(i.caster.x, 3.4, .3), `#ff4d4d`));
    }
    stepCalendar(t, n) {
      let r = this.d,
        i = e,
        a = e => t >= e && n < e,
        o = R(L((t - i.CAL) / .3)) * (1 - z(L((t - i.SHRUG - .2) / .35)));
      this.calendar.visible = o > .002, this.calendar.scale.setScalar(Math.max(.001, o)), this.calendar.position.y = 2.25 + Math.sin(t * 1.8) * .04, this.calendar.rotation.y = Math.sin(t * 1.2) * .08, a(i.CAL) && (r.audio.whoosh(), r.audio.shimmer(.6), r.popup(`KAL DEKHTE HAIN!`, this.v1.set(this.calendar.position.x, 3.2, 0), `#22d3ee`)), this.targetChest(this.v2), this.pages.forEach((e, n) => {
        let o = i.PAGE_AT[n],
          s = o + Fy;
        if (!(t < o)) {
          if (a(o) && (this.root.updateMatrixWorld(!0), this.root.attach(e), this.pageFrom[n].copy(e.position), r.audio.whoosh(), r.fx.particles.emit(e.position, {
            count: N ? 6 : 14,
            speed: 1.5,
            color: 16777215,
            life: .4,
            size: .06,
            drag: 2
          })), this.v3.set(this.v2.x - this.f * .1, this.v2.y + .55, .3), t < s) {
            let i = (t - o) / Fy;
            e.position.lerpVectors(this.pageFrom[n], this.v3, i), e.position.y += Math.sin(i * Math.PI) * .35, e.rotation.set(.3 * Math.sin(t * 10), t * 12 * this.f, Math.sin(t * 9) * .4), e.scale.setScalar(1 - .35 * i), Math.random() < .6 && r.fx.particles.emit(e.position, {
              count: 1,
              speed: .4,
              color: Ey,
              life: .3,
              size: .12,
              drag: 3
            });
          } else e.visible = !1, a(s) && (this.flinchAt = t, r.fx.hitSpark(this.v2, 1.2, !1, this.f), r.fx.shockwave(this.v3, 16777215, .3, .7, !0), r.fx.particles.emit(this.v3, {
            count: N ? 10 : 24,
            speed: 3,
            color: 16513781,
            life: .45,
            size: .08,
            drag: 2
          }), r.audio.hit(n === Py.length - 1 ? 1.3 : 1), r.audio.slap(.6), r.cam.shake(n === Py.length - 1 ? .22 : .12, .15), r.popup(`${Py[n]}!`, this.v1.set(this.tx + (n - 1.5) * .5, 2.4 + n * .18, .3), n === Py.length - 1 ? `#ff4d4d` : `#ffffff`));
        }
      });
    }
    stepPhone(t, n, r) {
      let i = this.d,
        a = e,
        o = e => t >= e && n < e;
      this.handPhone.visible = t >= a.PHONE_HAND && t < a.END - .3, this.handPhone.visible && (i.casterRig.handWorld(`r`, this.v1), this.handPhone.position.set(this.v1.x + this.f * .02, this.v1.y + .06, this.v1.z + .05), this.handPhone.rotation.set(-.2, this.f * .5, 0));
      let s = R(L((t - a.PHONE) / .3)) * (1 - z(L((t - a.LIFT - .15) / .45))),
        c = t >= a.PHONE && t < a.PHONE + .3 || t >= a.LIFT && t < a.LIFT + .6;
      this.pivot.visible = s > .002 && (!c || Math.random() < .7);
      let l = c ? 1 + (Math.random() - .5) * .2 : 1;
      this.phone.scale.set(Math.max(.001, s * l), Math.max(.001, s), Math.max(.001, s)), this.phone.position.y = Ay / 2 + (t < a.SWIPE ? Math.sin(t * 1.5) * .03 : 0), this.phoneGlow.material.opacity = .3 * s * (1 + .6 * (1 - this.timeScale)), o(a.PHONE) && (i.audio.eyeZing(), i.audio.whoosh(), i.cam.shake(.15, .3), i.popup(`REELS TIME!`, this.v1.set(this.px, 4.6, -1.2), `#ff6aa6`), this.v1.set(this.px, 2.2, -1.2), i.fx.particles.emit(this.v1, {
        count: N ? 30 : 70,
        speed: 4,
        color: Dy,
        life: .7,
        size: .1,
        drag: 1.5,
        jitter: 1
      }), i.fx.particles.emit(this.v1, {
        count: N ? 20 : 40,
        speed: 4,
        color: Ey,
        life: .7,
        size: .1,
        drag: 1.5,
        jitter: 1
      }));
      let u = 0;
      if (t >= a.SWIPE && t < a.FALL) u = -.06 * Math.sin((t - a.SWIPE) / (a.FALL - a.SWIPE) * Math.PI);else if (t >= a.FALL && t < a.SLAM) u = jy * ((t - a.FALL) / (a.SLAM - a.FALL)) ** 2;else if (t >= a.SLAM && t < a.LIFT) {
        let e = t - a.SLAM;
        u = jy - .05 * Math.sin(e * 30) * Math.exp(-e * 9);
      } else t >= a.LIFT && (u = jy * (1 - z((t - a.LIFT) / .45)));
      this.pivot.rotation.x = u, o(a.SWIPE) && (i.audio.whoosh(), i.popup(`SCROLL!`, this.v1.set(this.px, 1.2, .4), `#bff8ff`)), o(a.FALL) && i.audio.whoosh(), t >= a.FALL && t < a.SLAM && Math.random() < 40 * r && (this.v1.set(this.px + (Math.random() - .5) * ky, .15 + Ay * Math.cos(u), -1.38 + Ay * Math.sin(u)), i.fx.particles.emit(this.v1, {
        count: 2,
        speed: 1,
        color: Ey,
        life: .4,
        size: .12,
        drag: 2,
        jitter: .3
      })), o(a.SLAM) && this.slam(), o(a.LIFT) && (i.audio.eyeZing(), this.v1.set(this.px, 1.2, .2), i.fx.particles.emit(this.v1, {
        count: N ? 40 : 90,
        speed: 3.5,
        color: Ey,
        life: .8,
        size: .1,
        drag: 1.5,
        jitter: 1.2
      }), i.fx.particles.emit(this.v1, {
        count: N ? 20 : 40,
        speed: 3,
        color: Dy,
        life: .8,
        size: .1,
        drag: 1.5,
        jitter: 1.2
      }));
      let d = L((t - a.SWIPE) / .3),
        f = t >= a.SWIPE && d < 1;
      if (this.tip.visible = f, this.trail.visible = f, f) {
        let e = -1.6 + 3.2 * R(d);
        this.tip.position.y = e, this.tip.material.opacity = .9, this.trail.position.y = e, this.trail.scale.y = Math.max(.01, e + 1.6), Yv(this.trail, .6 * (1 - d));
      }
      this.feed && (this.feed.offset.y = .5 - .5 * z(L((t - a.SWIPE) / .35)));
    }
    slam() {
      let e = this.d;
      this.slammed = !0, e.audio.superRelease(`tariff`), e.audio.boom(), e.audio.hit(1.5), e.audio.heartbeat(1), e.flash(`rgba(200,250,255,0.7)`, 200), e.cam.shake(.65, .8), this.v1.set(this.tx, .06, .3), e.fx.shockwave(this.v1, Ey, .7, 3.2), e.fx.shockwave(this.v2.set(this.tx, .5, .6), Dy, .5, 1.4, !0), e.fx.dust(this.v1, 3), e.fx.particles.emit(this.v1.set(this.tx, .3, .6), {
        count: N ? 50 : 110,
        speed: 7,
        color: Ey,
        life: 1,
        size: .09,
        gravity: 5,
        drag: 1,
        dir: Oy,
        spread: 1.4
      }), e.fx.particles.emit(this.v1, {
        count: N ? 20 : 45,
        speed: 5,
        color: Dy,
        life: .9,
        size: .08,
        gravity: 5,
        drag: 1.2,
        dir: Oy,
        spread: 1.4
      }), e.popup(`DOOMSCROLLED!`, this.v2.set(this.tx, 2.2, .6), `#ff6aa6`), e.arena.cheer(1.7);
    }
    squash(t) {
      let n = e;
      if (!this.slammed || t < n.SLAM) return 1;
      if (t < n.LIFT) return 1 - .85 * R(L((t - n.SLAM) / .05));
      let r = t - n.LIFT;
      return r > .6 ? 1 : 1 + Math.sin(r * 22) * .35 * Math.exp(-r * 7);
    }
    stepHearts(t, n) {
      let r = this.d,
        i = e;
      this.targetChest(this.v2), this.hearts.forEach((e, a) => {
        let o = i.HEARTS + a * .1,
          s = (t - o) / .55;
        if (Hy(e, s >= 0 && s < 1), s < 0) return;
        if (s >= 1) {
          (n - o) / .55 < 1 && a % 2 == 0 && (r.fx.particles.emit(this.v2, {
            count: N ? 5 : 12,
            speed: 2,
            color: Dy,
            life: .4,
            size: .08,
            drag: 2
          }), a % 4 == 0 && r.audio.plop());
          return;
        }
        let c = this.px + Math.sin(a * 12.9898) * .8,
          l = 1.2 + (Math.sin(a * 78.233) + 1) / 2 * 2.4;
        this.v1.set(c, l, -1.25), this.v3.set(this.v2.x + Math.sin(a * 3.1) * .3, this.v2.y + Math.cos(a * 2.3) * .3, .2), e.position.lerpVectors(this.v1, this.v3, s), e.position.x += Math.sin(t * 12 + a) * .12, e.position.y += Math.sin(s * Math.PI) * .4, e.scale.setScalar(.34 * (1 + .25 * Math.sin(t * 16 + a)));
      });
    }
    playDog(e, t, n = 1) {
      let r = e.actions[t];
      r && (r.timeScale = n, r !== e.current && (r.reset().play(), e.current && e.current.crossFadeTo(r, .15, !1), e.current = r));
    }
    aimDog(e, t, n, r = 0) {
      Math.abs(t) + Math.abs(n) > 1e-4 && (e.root.rotation.y = Math.atan2(t, n)), e.root.rotation.x = r;
    }
    stepDogs(t, n, r) {
      let i = this.d,
        a = e,
        o = e => t >= e && n < e;
      if (this.dogs.length) {
        o(a.DOG_OUT) && (i.audio.bark(1), i.audio.heartbeat(.8), i.cam.shake(.2, .3), i.flash(`rgba(160,240,255,0.3)`, 160), i.popup(`GERMAN SHEPHERD REELS!`, this.v1.set(this.px, 4.3, -.8), `#22d3ee`), this.v1.set(this.px, 2.2, -1.1), i.fx.shockwave(this.v1, Ey, .5, 1.6, !0)), this.dogs.forEach((e, n) => {
          let s = e.root;
          if (!(t < a.DOG_OUT)) {
            if (t >= a.END - .35 + n * .05) s.visible && (s.visible = !1, this.v1.copy(s.position).setY(.8), i.fx.particles.emit(this.v1, {
              count: N ? 20 : 45,
              speed: 3,
              color: Ey,
              life: .6,
              size: .12,
              drag: 2,
              jitter: .6
            }), i.fx.shockwave(this.v1.setY(.06), Ey, .4, 1.2));else if (s.visible = !0, t < a.DOG_OUT + a.EMERGE) {
              let n = (t - a.DOG_OUT) / a.EMERGE;
              s.position.lerpVectors(e.from, e.spot, n), s.position.y = e.from.y * (1 - n) + Math.sin(n * Math.PI) * .6, this.aimDog(e, e.spot.x - e.from.x, e.spot.z - e.from.z, .6 * (n - .35)), this.playDog(e, `run`, 1.4), Math.random() < .5 && i.fx.particles.emit(s.position, {
                count: 1,
                speed: .5,
                color: Ey,
                life: .4,
                size: .18,
                drag: 2,
                jitter: .6
              });
            } else if (t < a.POUNCE + n * .03) o(a.DOG_OUT + a.EMERGE) && (i.fx.dust(e.spot, 1), n === 0 && i.audio.thud()), s.position.copy(e.spot), this.aimDog(e, this.tx - e.spot.x, -e.spot.z), this.playDog(e, `play`, 1.4);else if (t < a.POUNCE + n * .03 + a.LEAP) {
              let r = (t - a.POUNCE - n * .03) / a.LEAP;
              s.position.set(e.spot.x + (this.tx - e.spot.x) * .55 * r, Math.sin(r * Math.PI) * 1, e.spot.z * (1 - .5 * r)), this.aimDog(e, this.tx - e.spot.x, -e.spot.z, -.7 * Math.cos(r * Math.PI)), this.playDog(e, `run`, 2);
            } else if (t < a.SWIPE) s.position.y = 0, this.aimDog(e, this.tx - s.position.x, -s.position.z, -.25), this.playDog(e, `play`, 1.6), Math.random() < r * 1.5 && i.audio.bark(.45);else {
              this.v1.subVectors(e.home, s.position).setY(0);
              let t = this.v1.length();
              s.position.y = 0, t > .08 ? (s.position.addScaledVector(this.v1, Math.min(1, Wy * r / t)), this.aimDog(e, this.v1.x, this.v1.z), this.playDog(e, `run`, 1.5)) : (this.aimDog(e, this.f, .35), this.playDog(e, `idle`, 1));
            }
          }
        });
        for (let e of this.dogs) e.mixer.update(r);
      }
    }
    pounceHit() {
      let e = this.d;
      this.flinchAt = this.t, this.targetChest(this.v2), e.audio.hit(1.3), e.audio.slap(.8), e.audio.thud(), e.cam.shake(.35, .4), e.flash(`rgba(200,250,255,0.28)`, 140), e.fx.shockwave(this.v2, Ey, .5, 1.2, !0), e.fx.dust(this.v1.set(this.tx, .05, 0), 2), this.dogs.length && (e.audio.bark(1), this.dogs.forEach((t, n) => {
        e.fx.hitSpark(this.v2, 1.2, !1, Math.sign(this.tx - t.spot.x) || this.f), e.popup(Uy[n].word, this.v1.set(this.tx + (n - 1) * .9, 2.3 + n * .3, .3), `#ffb020`);
      }));
    }
    stepTarget(t, n, r) {
      let i = this.d,
        a = e,
        o = i.target;
      if ((e => t >= e && n < e)(a.HIT) && this.pounceHit(), t < a.SLAM) {
        let e = Math.max(0, 1 - (t - this.flinchAt) / .22),
          n = this.dogs.length ? L((t - a.DOG_OUT - .2) / .3) : 0,
          i = Math.sin(t * 30) * .05 * n,
          s = F(Kl(t, o.char.id), {
            headF: -.25 - .3 * e,
            spineF: -.2 - .3 * e
          }),
          c = F(s, {
            spineF: -.3 - .3 * e,
            headF: .15 + i,
            headS: i,
            lShF: 1.7,
            lShO: .45,
            lEl: 1.9,
            lHand: 1,
            rShF: 1.8,
            rShO: .45,
            rEl: 1.8,
            rHand: 1,
            ...B(-.12, .05, -.2, .12 * Math.max(0, Math.sin(t * 9)), .12 * Math.max(0, -Math.sin(t * 9)))
          }),
          l = F(Kl(t, o.char.id), {
            rootY: -.12,
            ...B(-.12, .12, -.12),
            spineF: -.25,
            headF: -.6,
            headT: 0,
            lShF: 2.8,
            lShO: .35,
            lEl: 1.1,
            lHand: 1,
            rShF: 2.8,
            rShO: .35,
            rEl: 1.1,
            rHand: 1
          }),
          u = n > 0 ? I(s, c, n) : s;
        this.targetPose = t >= a.SWIPE ? I(u, l, R((t - a.SWIPE) / .2)) : u, this.settleTarget(r);
      } else if (t < a.LIFT) this.targetPose = F(Kl(t, o.char.id), {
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
      });else for (this.lifted || (this.lifted = !0, this.targetPose = null, this.landSuperHit(o.hp, this.f, 3.6, 6), i.audio.thud(), i.cam.shake(.2, .3)), this.physAcc += r; this.physAcc >= st - 1e-9;) this.physAcc -= st, o.update(et(), i.caster.x);
      let s = this.squash(t);
      this.slammed && i.targetRig.root.scale.set(1 + (1 - s) * .8, s, 1 + (1 - s) * .8);
    }
    stepCamera(t, n) {
      let r = this.d,
        i = e,
        a = r.caster,
        o = this.f,
        {
          look: s,
          pos: c
        } = this,
        l = e => t >= e && n < e,
        u = (a.x + this.tx) / 2,
        d = Math.abs(this.tx - a.x);
      if (t < i.MOOD - .08) s.set(a.x + o * .2, 1.45, 0), c.set(a.x + o * 1.3, 1.55, 2.7), r.cam.set(c, s, t < .15 ? 10 : 4, 38);else if (t < i.CAL) s.set(a.x - o * .2, 1.7, 0), c.set(a.x + o * 1.6, 1.8, 4.4), r.cam.set(c, s, 4, 44);else if (t < i.SHRUG) s.set(u, 1.8, -.2), c.set(u, 1.9, 5.6 + d * .35), r.cam.set(c, s, 3.5, 48);else if (t < i.PHONE) s.set(a.x + o * .2, 1.55, 0), c.set(a.x + o * 1.3, 1.6, 2.9), r.cam.set(c, s, 5, 40);else if (t < i.DOG_OUT) s.set(this.tx, 2.1, -.6), c.set(this.tx - o * 1.2, 1.9, 7.2), r.cam.set(c, s, 4, 50);else if (t < i.SLOW_END + .1) {
        let e = o * (-.6 + 1 * L((t - i.DOG_OUT) / (i.SLOW_END + .1 - i.DOG_OUT)));
        s.set(this.tx, 1.7, -.4), c.set(this.tx + Math.sin(e) * 6.2, 1.3, Math.cos(e) * 6.2), r.cam.set(c, s, 8, 52), l(i.DOG_OUT) && r.cam.snap();
      } else if (t < i.HIT) s.set(this.tx, 1.4, 0), c.set(this.tx - o * 1.8, 1.5, 6.4), r.cam.set(c, s, 4, 50);else if (t < i.SWIPE) s.set(this.tx, 1.8, -.4), c.set(this.tx - o * 1.2, 1.8, 7.4), r.cam.set(c, s, 4, 52);else if (t < i.SLAM - .16) s.set(this.tx, 1, .2), c.set(this.tx - o * 5.2, 2.8, 5.2), r.cam.set(c, s, 5, 50);else if (t < i.LIFT) {
        let e = o * (.95 - .4 * L((t - i.SLAM + .16) / (i.LIFT - i.SLAM + .16)));
        s.set(this.tx, .5, .3), c.set(this.tx + Math.sin(e) * 4.2, .55, .3 + Math.cos(e) * 4.2), r.cam.set(c, s, 6, 52), l(i.SLAM - .16) && r.cam.snap();
      } else {
        let e = (a.x + r.target.x) / 2;
        s.set(e, 1.4, -.3), c.set(e, 2, 7.6 + Math.abs(a.x - r.target.x) * .2), r.cam.set(c, s, 2.5, 48);
      }
    }
    dispose() {
      let e = this.d;
      e.audio.stopSuperBed(.3), e.arena.setMood(0), e.targetRig.root.scale.set(1, 1, 1), e.scene.remove(this.root);
      for (let e of this.dogs) e.mixer.stopAllAction();
      let t = new Set();
      this.root.traverse(e => {
        let n = e;
        n.skeleton?.dispose(), n.geometry && !n.geometry.userData.shared && n.geometry.dispose();
        let r = n.material;
        r && (Array.isArray(r) ? r : [r]).forEach(e => !e.userData.shared && t.add(e));
      });
      for (let e of t) {
        let t = e.map;
        t && !t.userData.shared && t.dispose(), e.dispose();
      }
    }
  };
Ty = Ky, k(Ky, `MOOD`, .58), k(Ky, `DRAIN`, 1.58), k(Ky, `DRAIN_END`, 2.5), k(Ky, `CAL`, 2.8), k(Ky, `PAGE_AT`, [3.26, 3.76, 4.12, 4.58]), k(Ky, `SHRUG`, 4.72), k(Ky, `PHONE_HAND`, 5.62), k(Ky, `PHONE`, 5.96), k(Ky, `HEARTS`, 6.58), k(Ky, `DOG_OUT`, 6.84), k(Ky, `EMERGE`, .42), k(Ky, `SLOW`, My[0]), k(Ky, `SLOW_END`, My[1]), k(Ky, `RELAX`, Ny(7.6)), k(Ky, `POUNCE`, 7.3), k(Ky, `LEAP`, .36), k(Ky, `HIT`, 7.62), k(Ky, `SWIPE`, Ny(8.44)), k(Ky, `FALL`, Ty.SWIPE + .12), k(Ky, `SLAM`, Ty.FALL + .55), k(Ky, `LIFT`, Ty.SLAM + .75), k(Ky, `END`, Ty.LIFT + 1.6);
var qy = 14753066,
  Jy = 16734780,
  Yy = 16740280,
  Xy = 16763210,
  Zy = 14673646,
  Qy = 1447450,
  $y = new O(0, 1, 0),
  eb = .34,
  tb = -.52,
  nb = .55,
  rb = [-.05, .3],
  ib = [-.24, .93],
  ab = [.3, 1.02],
  ob = .17,
  sb = 1.18,
  cb = 1.05,
  lb = .62,
  ub = .08,
  db = .97,
  fb = 13,
  pb = 12,
  mb = 1.8,
  hb = [.9, 1.25, 1.75, 1.5, 1.35],
  gb = [.4, .4, .35, 1.5],
  _b = [0, .45, .95, .7],
  vb = [`TAKKAR!`, `OVERTAKE!`, `PEDAL MAARO!`, `PUNCTURE!`],
  yb = N ? 1 : 3,
  bb = [-1.35, 1.3, -2.05],
  xb = [.15, .5, .85],
  Sb = .42,
  Cb = .13,
  wb = N ? 8 : 16,
  Tb = N ? 8 : 16,
  Eb = 36,
  Db = new O(),
  Ob = new O(),
  kb = new O(),
  Ab = new Ve();
function jb(e, t, n) {
  if (typeof document > `u`) return null;
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t;
  let i = r.getContext(`2d`);
  if (!i) return null;
  n(i);
  let a = new fe(r);
  return a.colorSpace = Le, a;
}
function Mb() {
  return jb(128, 128, e => {
    e.translate(64, 64);
    let t = e.createRadialGradient(0, 0, 8, 0, 0, 62);
    t.addColorStop(0, `rgba(255,255,255,0.05)`), t.addColorStop(1, `rgba(255,255,255,0.22)`), e.fillStyle = t, e.beginPath(), e.arc(0, 0, 62, 0, Math.PI * 2), e.fill(), e.strokeStyle = `#ffffff`, e.lineWidth = 1.5;
    for (let t = 0; t < 20; t++) {
      let n = t / 20 * Math.PI * 2;
      e.beginPath(), e.moveTo(Math.cos(n) * 6, Math.sin(n) * 6), e.lineTo(Math.cos(n + .22) * 62, Math.sin(n + .22) * 62), e.stroke();
    }
    e.lineWidth = 3, e.beginPath(), e.arc(0, 0, 61, 0, Math.PI * 2), e.stroke(), e.fillStyle = `#ffffff`, e.beginPath(), e.arc(0, 0, 7, 0, Math.PI * 2), e.fill();
  });
}
function Nb() {
  return jb(128, 32, e => {
    let t = e.createLinearGradient(0, 0, 128, 0);
    t.addColorStop(0, `rgba(255,255,255,0)`), t.addColorStop(.7, `rgba(255,255,255,0.55)`), t.addColorStop(1, `rgba(255,255,255,1)`), e.fillStyle = t, e.fillRect(0, 0, 128, 32), e.globalCompositeOperation = `destination-in`;
    let n = e.createLinearGradient(0, 0, 0, 32);
    n.addColorStop(0, `rgba(255,255,255,0)`), n.addColorStop(.5, `rgba(255,255,255,1)`), n.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = n, e.fillRect(0, 0, 128, 32);
  });
}
function Pb() {
  let e = jb(128, 128, e => {
    let t = e.createLinearGradient(0, 0, 0, 128);
    t.addColorStop(0, `rgba(255,255,255,0)`), t.addColorStop(.5, `rgba(255,255,255,0.28)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 128, 128), e.strokeStyle = `#ffffff`, e.lineWidth = 12, e.lineJoin = `miter`;
    for (let t of [22, 70]) e.beginPath(), e.moveTo(t, 26), e.lineTo(t + 34, 64), e.lineTo(t, 102), e.stroke();
  });
  return e && (e.wrapS = ke, e.repeat.set(Eb / 1.6, 1)), e;
}
function Fb() {
  return jb(320, 220, e => {
    e.fillStyle = `#1d5fc4`, e.fillRect(0, 0, 320, 220), e.fillStyle = `#ffffff`, e.textAlign = `center`, e.textBaseline = `middle`;
    for (let t = 0; t < 8; t++) {
      let n = t / 8 * Math.PI * 2;
      e.globalAlpha = .25 + t / 8 * .75, e.beginPath(), e.arc(160 + Math.cos(n) * 16, 46 + Math.sin(n) * 16, 4, 0, Math.PI * 2), e.fill();
    }
    e.globalAlpha = 1, e.font = `bold 23px "Arial Black", Impact, sans-serif`, e.fillText(`UPDATE INSTALLING...`, 160, 96), e.font = `bold 54px "Arial Black", Impact, sans-serif`, e.fillText(`99%`, 160, 146), e.fillStyle = `rgba(255,255,255,0.3)`, e.fillRect(40, 182, 240, 12), e.fillStyle = `#ffffff`, e.fillRect(40, 182, 237, 12), e.font = `15px sans-serif`, e.fillText(`Do not switch off your laptop`, 160, 207);
  });
}
function Ib(e, t, n) {
  let r = e.clone(),
    i = r.attributes.color;
  if (!i) return r;
  let a = new Xe(t),
    o = new Xe(n);
  for (let e = 0; e < i.count; e++) Math.abs(i.getX(e) - a.r) + Math.abs(i.getY(e) - a.g) + Math.abs(i.getZ(e) - a.b) < .02 && i.setXYZ(e, o.r, o.g, o.b);
  return r;
}
function Lb(e, t) {
  let n = new Xe(t),
    r = e.attributes.position.count,
    i = new Float32Array(r * 3);
  for (let e = 0; e < r; e++) i[e * 3] = n.r, i[e * 3 + 1] = n.g, i[e * 3 + 2] = n.b;
  return e.setAttribute(`color`, new Ee(i, 3)), e;
}
function Rb(e, t, n, r, i = 7) {
  Db.set(e[0], e[1], e[2]), Ob.set(t[0], t[1], t[2]);
  let a = new D(n, n, Db.distanceTo(Ob), i, 1);
  return a.applyQuaternion(Ab.setFromUnitVectors($y, kb.subVectors(Ob, Db).normalize())), a.translate((e[0] + t[0]) / 2, (e[1] + t[1]) / 2, (e[2] + t[2]) / 2), Lb(a, r);
}
function zb(e, t, n, r, i) {
  let a = new T(e, t, n);
  return a.translate(r[0], r[1], r[2]), Lb(a, i);
}
function Bb(e, t, n) {
  let r = new pe(.385, .011, 4, 12, n);
  return r.scale(1, 1, 3.6), r.rotateZ(t), r.translate(e, eb, 0), Lb(r, qy);
}
function Vb(e) {
  let t = Oe(e) ?? new we();
  for (let t of e) t.dispose();
  return t;
}
function Hb() {
  let [e, t] = rb,
    n = .055,
    r = [Rb([e, t, 0], [-.22, .86, 0], .022, qy), Rb([-.205, .79, 0], [.345, .85, 0], .022, qy), Rb([e, t, 0], [.37, .72, 0], .024, qy), Rb([.375, .7, 0], [.335, .9, 0], .03, qy), Rb([.335, .9, 0], [ab[0], ab[1], 0], .016, Zy), Rb([ab[0], ab[1], -.26], [ab[0], ab[1], .26], .014, Zy), Rb([-.22, .86, 0], [-.235, .9, 0], .016, Zy), zb(.28, .05, .15, [ib[0], ib[1] - .015, 0], 3809814), zb(.4, .016, .18, [-.62, .74, 0], Zy), Bb(tb, .3, Math.PI * .95), Bb(nb, .55, Math.PI * .6), Rb([.41, .82, 0], [.5, .82, 0], .055, Zy, 10), Rb([e, t, .05], [e, t, .064], .085, Zy, 14)];
  for (let i of [-1, 1]) r.push(Rb([e, t, i * n], [tb, eb, i * n * 1.3], .014, qy), Rb([-.21, .8, i * n * .6], [tb, eb, i * n * 1.3], .012, qy), Rb([.375, .7, i * n], [nb, eb, i * n * 1.3], .016, Zy), Rb([-.8, .735, i * n * 1.5], [tb, eb, i * n * 1.3], .008, Zy), Rb([ab[0] - .12, ab[1] - .01, i * .27], [ab[0], ab[1], i * .26], .02, Qy));
  let i = new w(.036, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  return i.translate(ab[0] - .02, ab[1] + .012, .13), r.push(Lb(i, Xy)), Vb(r);
}
function Ub() {
  return Vb([Lb(new pe(.30500000000000005, .035, 7, 26), Qy), Lb(new pe(.26, .014, 5, 26), Zy), Rb([0, 0, -.05], [0, 0, .05], .03, Zy)]);
}
function Wb() {
  return Vb([Rb([0, 0, .085], [ob, 0, .085], .012, Zy, 5), Rb([0, 0, -.085], [-.17, 0, -.085], .012, Zy, 5), zb(.1, .025, .09, [ob, 0, .14], Qy), zb(.1, .025, .09, [-.17, 0, -.14], Qy)]);
}
function Gb(e, t, n, r) {
  let i = new x(),
    a = new x();
  a.position.set(tb, eb, 0);
  let o = new x();
  o.position.set(.52, -.34, 0), a.add(o), o.add(new C(e.frame, t));
  let s = [tb, nb].map(n => {
      let r = new x();
      return r.position.set(n, eb, 0), r.add(new C(e.wheel, t), new C(e.spokes, e.spokeMat)), o.add(r), r;
    }),
    c = new C(e.crank, t);
  c.position.set(rb[0], rb[1], 0), o.add(c);
  let l = M(16773572, r, .9);
  l.position.set(.58, .82, 0), o.add(l);
  let u = new C(e.trail, n);
  return i.add(a, u), i.visible = !1, {
    root: i,
    tilt: a,
    wheels: s,
    crank: c,
    lamp: l,
    trail: u,
    spin: 0
  };
}
var Kb = class e extends ou {
  constructor(t) {
    super(t), k(this, `root`, new x()), k(this, `dir`, void 0), k(this, `c0`, void 0), k(this, `xs`, []), k(this, `heroHitX`, void 0), k(this, `skid`, void 0), k(this, `land`, void 0), k(this, `hop`, void 0), k(this, `sky`, void 0), k(this, `bokeh`, []), k(this, `lane`, new x()), k(this, `laneMat`, void 0), k(this, `roadMat`, new h({
      color: 2754316,
      transparent: !0,
      opacity: 0,
      depthWrite: !1
    })), k(this, `edgeMat`, void 0), k(this, `trailMat`, void 0), k(this, `heroPaint`, void 0), k(this, `hitters`, []), k(this, `flanks`, []), k(this, `hero`, void 0), k(this, `tiny`, void 0), k(this, `trainers`, []), k(this, `streamers`, []), k(this, `tinyFrom`, void 0), k(this, `tinyTap`, void 0), k(this, `aura`, void 0), k(this, `laptop`, new x()), k(this, `lid`, new x()), k(this, `basketAnchor`, new v()), k(this, `lapFrom`, new O()), k(this, `lapVel`, new O()), k(this, `bell`, new x()), k(this, `bellGlow`, void 0), k(this, `burst`, void 0), k(this, `lines`, new Uv(16771542)), k(this, `streaks`, []), k(this, `body`, new O()), k(this, `seat`, new O()), k(this, `look`, new O()), k(this, `pos`, new O()), k(this, `heroX`, 0), k(this, `heroPitch`, 0), k(this, `crankAng`, 0), k(this, `hit`, !1), k(this, `burstAt`, -1), k(this, `physAcc`, 0);
    let n = e,
      r = t.caster,
      i = t.target,
      a = r.facing;
    this.dir = a, this.c0 = r.x, t.scene.add(this.root);
    let o = j - 1,
      s = Math.max(-o, Math.min(o, r.x + a * Math.max(Math.abs(i.x - r.x) + 1.5, 5.5)));
    a * (s - i.x) < 0 && (s = i.x);
    for (let e = 0; e <= 4; e++) this.xs.push(i.x + (s - i.x) * e / 4);
    this.heroHitX = s - a * cb * sb;
    let c = a > 0 ? j - .9 - this.heroHitX : this.heroHitX + j - .9;
    this.skid = Math.max(.3, Math.min(2.2, c));
    let l = a * (this.heroHitX - r.x) + ib[0] * sb;
    this.land = Math.min(n.IMPACT - l / pb, n.IMPACT - .45), this.hop = this.land - .32, this.tinyTap = i.x - a * .36, this.tinyFrom = this.tinyTap - a * Math.min(Math.abs(this.tinyTap - r.x) + .6, 3.2), this.sky = new C(new w(120, 32, 16), new h({
      color: 1836816,
      transparent: !0,
      opacity: 0,
      side: 1,
      depthWrite: !1,
      fog: !1
    })), this.sky.position.set(0, -10, 0), this.root.add(this.sky);
    for (let e = 0; e < Tb; e++) {
      let t = M(e % 3 ? 16769704 : Jy, .5 + Math.random() * .9, 0);
      t.position.set(r.x - a * (6 + Math.random() * 22), .5 + Math.random() * 2.6, -7 - Math.random() * 14), this.root.add(t), this.bokeh.push(t);
    }
    this.laneMat = new h({
      map: Pb(),
      color: Jy,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      side: 2
    }), this.edgeMat = new h({
      color: 16743002,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1
    });
    let u = new S(Eb, 1.8);
    u.rotateX(-Math.PI / 2), u.translate(Eb / 2, .03, 0);
    let d = new S(Eb, 1.96);
    d.rotateX(-Math.PI / 2), d.translate(Eb / 2, .022, 0), this.lane.add(new C(d, this.roadMat)), this.lane.add(new C(u, this.laneMat));
    for (let e of [-.98, .98]) {
      let t = new T(Eb, .03, .06);
      t.translate(Eb / 2, .04, e), this.lane.add(new C(t, this.edgeMat));
    }
    this.lane.position.set(r.x - a * 11, 0, 0), this.lane.scale.x = a * .001, this.root.add(this.lane);
    let f = new S(3.4, .6);
    f.translate(-2, .52, 0);
    let p = {
        frame: Hb(),
        wheel: Ub(),
        crank: Wb(),
        spokes: new ge(.27, 20),
        trail: f,
        spokeMat: new h({
          map: Mb(),
          color: 13950182,
          transparent: !0,
          depthWrite: !1,
          side: 2
        })
      },
      m = new E({
        vertexColors: !0,
        metalness: .3,
        roughness: .38,
        emissive: 3802887
      });
    this.heroPaint = new E({
      vertexColors: !0,
      metalness: .3,
      roughness: .3,
      emissive: 9050120
    }), this.trailMat = new h({
      map: Nb(),
      color: Jy,
      transparent: !0,
      opacity: .6,
      blending: 2,
      depthWrite: !1,
      side: 2
    });
    let g = (e, t, n = 1) => {
      let r = Gb(p, e, this.trailMat, t);
      return r.root.scale.set(a * n, n, n), this.root.add(r.root), r;
    };
    for (let e = 0; e < n.HITS.length; e++) this.hitters.push(g(m, 1.1));
    for (let e = 0; e < yb; e++) this.flanks.push(g(m, 1));
    let _ = [zb(.3, .02, .32, [.7, .78, 0], 8015396), zb(.3, .17, .02, [.7, .865, .16], 9067051), zb(.3, .17, .02, [.7, .865, -.16], 9067051), zb(.02, .17, .32, [.85, .865, 0], 9067051), zb(.02, .17, .32, [.55, .865, 0], 9067051)],
      y = this.hitters[0].tilt.children[0];
    y.add(new C(Vb(_), m)), this.basketAnchor.position.set(.7, .82, 0), y.add(this.basketAnchor);
    let b = new E({
        color: 2830134,
        metalness: .4,
        roughness: .45
      }),
      ee = new C(new T(.24, .02, .34), b);
    ee.position.set(.12, -.01, 0);
    let te = new C(new T(.15, .004, .28), new E({
      color: 1382171,
      roughness: .8
    }));
    te.position.set(.14, .001, 0);
    let ne = new C(new T(.24, .012, .34), b);
    ne.position.set(.12, .016, 0);
    let re = new S(.31, .21);
    re.applyMatrix4(new se().makeBasis(new O(0, 0, -1), new O(1, 0, 0), new O(0, -1, 0))), re.translate(.12, .0095, 0);
    let ie = new C(re, new h({
      map: Fb(),
      color: 16777215
    }));
    this.lid.add(ne, ie), this.laptop.add(ee, te, this.lid), this.laptop.scale.setScalar(1.3), this.laptop.visible = !1, this.root.add(this.laptop), this.hero = g(this.heroPaint, .95, sb);
    let ae = new E({
      vertexColors: !0,
      metalness: .2,
      roughness: .45,
      emissive: 3803684
    });
    this.tiny = Gb({
      ...p,
      frame: Ib(p.frame, qy, Yy)
    }, ae, this.trailMat, .5), this.tiny.root.scale.set(a * Sb, Sb, Sb), this.tiny.trail.visible = !1;
    let oe = this.tiny.tilt.children[0];
    for (let e of [-1, 1]) {
      let t = new x();
      t.position.set(-.56, Cb, e * .3), t.scale.setScalar(Cb / eb), t.add(new C(p.wheel, ae)), oe.add(t, new C(Rb([tb, eb, e * .07], [-.56, Cb, e * .3], .016, Zy), ae)), this.trainers.push(t);
      for (let [t, n] of [[0, 16769354], [1, 4905215]]) {
        let r = new S(.62, .07);
        r.translate(-.31, 0, 0);
        let i = new C(r, new h({
          color: n,
          side: 2
        }));
        i.position.set(ab[0] - .12, ab[1] - .02 - t * .05, e * .28), oe.add(i), this.streamers.push(i);
      }
    }
    this.root.add(this.tiny.root), this.aura = M(Jy, 3.4, 0), this.aura.position.set(0, .6, -.1), this.hero.root.add(this.aura);
    let ce = new E({
        color: 15922423,
        metalness: .5,
        roughness: .2,
        emissive: 9075280
      }),
      le = new C(new w(.075, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), ce),
      ue = new C(new D(.078, .078, .018, 16), ce);
    this.bellGlow = M(Xy, .9, .5), this.bell.add(le, ue, this.bellGlow), this.root.add(this.bell), this.burst = new C(new S(1, 1), new h({
      map: Mb(),
      color: 16769712,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      side: 2
    })), this.burst.visible = !1, this.root.add(this.burst, this.lines.mesh);
    let de = new h({
        color: 16769740,
        transparent: !0,
        opacity: 0,
        blending: 2,
        depthWrite: !1
      }),
      fe = new T(1.7, .025, .025);
    for (let e = 0; e < wb; e++) {
      let e = new C(fe, de.clone());
      e.visible = !1, this.root.add(e), this.streaks.push({
        m: e,
        life: 0
      });
    }
    de.dispose();
  }
  bellPose(e, t) {
    let n = Math.sin(e * 46) * .22 * t;
    return F(V(e, `akhilesh`), {
      spineF: -.06,
      headF: -.16,
      headT: .45,
      rShF: 2.7 + n,
      rShO: .2,
      rEl: .3 + t * .2,
      rHand: 0,
      rWf: n,
      lShF: .25,
      lShO: .55,
      lEl: 1.5,
      lHand: 0
    });
  }
  pointPose(e) {
    return F(V(e, `akhilesh`), {
      spineF: .16,
      spineT: .2,
      headF: -.1,
      headT: .1,
      lShF: 1.5,
      lShO: .1,
      lEl: .08,
      lHand: 1,
      rShF: .9,
      rShO: .25,
      rEl: 1.9,
      rHand: 0
    });
  }
  cheerPose(e, t) {
    return F(V(e, `akhilesh`), {
      spineF: .04 - t * .1,
      headF: -.12,
      headT: .2,
      rShF: 1.3 + t * 1.4,
      rShO: .3,
      rEl: 1.9 - t * 1.3,
      rHand: 0,
      lShF: .3,
      lShO: .5,
      lEl: 1.4,
      lHand: 0
    });
  }
  leapPose(e) {
    return F(V(e, `akhilesh`), {
      rootY: 0,
      hipsT: 0,
      spineT: 0,
      spineF: .3,
      headF: -.2,
      headT: .15,
      lShF: 1.3,
      lShO: .3,
      lEl: .6,
      lHand: 1,
      rShF: 1.3,
      rShO: .3,
      rEl: .6,
      rHand: 1,
      lThF: 1.2,
      lKn: 1.5,
      lAnk: 0,
      rThF: .8,
      rKn: 1.3,
      rAnk: 0
    });
  }
  pedalLeg(e, t) {
    let n = Math.cos(t),
      r = Math.sin(t),
      i = rb[0] - tb + e * ob * Math.cos(this.crankAng),
      a = rb[1] - eb + e * ob * Math.sin(this.crankAng),
      o = ib[0] - tb,
      s = ib[1] - eb,
      c = i * n - a * r - (o * n - s * r);
    return Ml((o * r + s * n - (i * r + a * n) + ub) * sb + vt, c * sb);
  }
  ridePose(e, t) {
    let n = this.pedalLeg(1, this.heroPitch),
      r = this.pedalLeg(-1, this.heroPitch),
      i = this.dir > 0 ? n : r,
      a = this.dir > 0 ? r : n,
      o = .42 - .56 * t;
    return F(V(e, `akhilesh`), {
      rootY: 0,
      hipsT: 0,
      hipsS: 0,
      hipsF: 0,
      spineT: 0,
      spineS: 0,
      spineF: o,
      chestF: .05,
      headF: -o * .7 - .05,
      headT: .18,
      headS: 0,
      lShF: .95 + .3 * t,
      lShO: .16,
      lShT: 0,
      lEl: .3 + .95 * t,
      lHand: 0,
      rShF: .95 + .3 * t,
      rShO: .16,
      rShT: 0,
      rEl: .3 + .95 * t,
      rHand: 0,
      lThF: a.thF,
      lThO: .1,
      lKn: a.kn,
      lAnk: a.thF - a.kn,
      rThF: i.thF,
      rThO: .1,
      rKn: i.kn,
      rAnk: i.thF - i.kn
    });
  }
  laughPose(e, t) {
    let n = Math.abs(Math.sin(e * 24));
    return F(V(e, t), {
      rootY: -.02 - .03 * n,
      spineF: -.3 + .08 * n,
      chestF: -.08,
      headF: -.4 + .12 * n,
      headT: .15,
      lShF: .5,
      lShO: .3,
      lEl: 1.8,
      lHand: 1,
      rShF: .75 + .1 * n,
      rShO: .15,
      rEl: .25,
      rHand: 1
    });
  }
  waitPose(t, n) {
    let r = e,
      i = F(Kl(t, n), {
        headT: Math.sin(t * 3.4) * .5
      });
    if (t < r.TINY + .35) return i;
    if (t < r.TAP) return I(i, this.laughPose(t, n), R(L((t - r.TINY - .35) / .2)));
    let a = F(V(t, n), {
      spineF: .12,
      headF: .5,
      headT: 0,
      lShF: .05,
      lShO: .12,
      lEl: .2,
      lHand: 1,
      rShF: .05,
      rShO: .12,
      rEl: .2,
      rHand: 1
    });
    if (t < r.CALL + .1) return I(this.laughPose(t, n), a, R(L((t - r.TAP - .1) / .2)));
    let o = F(Kl(t, n), {
      headT: Math.sin(t * 9) * .35,
      headF: -.1,
      rootY: -.1 + Math.sin(t * 50) * .01
    });
    if (t < r.SMACK) return I(a, o, R(L((t - r.CALL - .1) / .25)));
    let s = Math.sin(t * 61) > .85 ? (Math.random() - .5) * .08 : 0;
    return I(o, F(V(t, n), {
      rootY: -.03,
      spineF: -.16,
      chestF: -.04,
      headF: -.2,
      headT: s,
      spineT: s,
      lShF: 1.05,
      lShO: .65,
      lEl: .25,
      lHand: 1,
      rShF: 1,
      rShO: .7,
      rEl: .3,
      rHand: 1
    }), R(L((t - r.SMACK) / .1)));
  }
  flailPose(e, t) {
    let n = Math.sin(e * 15);
    return F(Kl(e, t), {
      rootY: 0,
      spineF: -.2,
      headF: -.3 + Math.sin(e * 8) * .15,
      headT: Math.sin(e * 6) * .4,
      lShF: 2.2 + n * .6,
      lShO: .9,
      lEl: .5,
      lHand: 1,
      rShF: 2.2 - n * .6,
      rShO: .9,
      rEl: .5,
      rHand: 1,
      lThF: .5 + n * .6,
      lKn: .9 - n * .5,
      lAnk: 0,
      rThF: .5 - n * .6,
      rKn: .9 + n * .5,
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
      l = e => a >= e && i < e,
      u = 1 - jv(a, n.IMPACT - n.SLOW, n.IMPACT, 0);
    this.timeScale = jv(a, n.IMPACT - n.SLOW, n.IMPACT, .25);
    let d = R(L(a / .5)) * (1 - z(L((a - n.END + .8) / .7)));
    r.arena.setMood(d * .72), this.sky.material.opacity = .82 * d, this.bokeh.forEach((e, r) => {
      e.material.opacity = d * L((a - n.CALL - .1) / .5) * (.28 + .2 * Math.sin(a * 5 + r * 1.7)), e.position.x += c * t * 1.2;
    }), l(.12) && r.speech(`caster`, `Ghanti baj gayi!`);
    let f = 0;
    [n.BELLS[0], n.BELLS[1], n.CALL].forEach((e, t) => {
      f = Math.max(f, a >= e ? Math.max(0, 1 - (a - e) / .28) : 0), l(e) && this.ringBell(t), l(e + .09) && r.audio.sfx(`chai_ting`, .8, 1.9);
    }), this.bell.visible = a < this.hop, this.bell.visible && (r.casterRig.handWorld(`r`, this.v3), this.bell.position.copy(this.v3).setY(this.v3.y + .06), this.bell.rotation.z = Math.sin(a * 46) * .3 * f, this.bellGlow.material.opacity = .35 + .65 * f, this.bellGlow.scale.setScalar(.7 + 1.5 * f));
    let p = R(L((a - n.LANE) / .5)),
      m = 1 - z(L((a - n.END + .75) / .6));
    if (this.lane.scale.x = c * Math.max(.001, p), this.laneMat.opacity = .7 * p * m * (.85 + .15 * Math.sin(a * 18)), this.edgeMat.opacity = p * m, this.roadMat.opacity = .62 * p * m, this.laneMat.map && (this.laneMat.map.offset.x -= t * 2.6), l(n.LANE) && (r.audio.whoosh(), r.audio.shimmer(.8), r.flash(`rgba(255,70,40,0.3)`, 150), r.cam.shake(.16, .25), r.fx.shockwave(this.v1.set(o.x, .06, 0), Jy, .6, 5), r.popup(`RAASTA DO!`, this.v2.set(o.x + c * 1.2, 2.6, .3), `#ff7a5a`)), p > 0 && p < 1) for (let e of [-.98, .98]) r.fx.particles.emit(this.v1.set(this.lane.position.x + c * Eb * p * .6, .08, e), {
      count: 3,
      speed: 3,
      color: Xy,
      life: .4,
      size: .06,
      drag: 2,
      dir: $y,
      spread: 1
    });
    if (l(n.CALL + .12) && (r.audio.startSuperBed(n.IMPACT + n.SLOW * 3 - n.CALL, `bulldozer`), r.audio.sfx(`thud`, .6, .5), r.cam.shake(.12, n.RUSH - n.CALL)), a > n.CALL + .12 && a < n.HITS[0] && Math.random() < (N ? .35 : .7) && (this.v1.set(this.xs[0] + (Math.random() - .5) * 4, .04, (Math.random() - .5) * 2.4), r.fx.particles.emit(this.v1, {
      count: 1,
      speed: 1.6,
      color: 10127992,
      life: .35,
      size: .05,
      gravity: 9,
      drag: .5,
      dir: $y,
      spread: .4
    })), [.2, .1, 0].forEach((e, t) => {
      l(n.RUSH - e) && r.audio.sfx(`chai_ting`, .7, 1.5 + t * .3);
    }), l(n.RUSH) && (r.audio.whoosh(), r.arena.cheer(1), r.popup(`TRING TRING TRING!`, this.v2.set(this.c0 - c * 1.2, 1.9, .3), `#ffd23f`)), this.stepTiny(a, t, i), this.stepRally(a, t), this.stepLaptop(a, t, i), this.stepHero(a, t, i), a < this.hop) {
      if (o.facing = c, a < n.LANE) this.casterPose = this.bellPose(a, f);else if (a < n.CALL - .15) this.casterPose = I(this.bellPose(a, 0), this.pointPose(a), R((a - n.LANE) / .18));else if (a < n.RUSH) this.casterPose = I(this.pointPose(a), this.bellPose(a, f), R((a - n.CALL + .15) / .15));else if (a < n.HITS[0] - .1) this.casterPose = I(this.bellPose(a, 0), this.pointPose(a), R((a - n.RUSH) / .18));else {
        let e = 0;
        for (let t of n.HITS) a >= t && (e = Math.max(e, Math.max(0, 1 - (a - t) / .26)));
        this.casterPose = I(this.pointPose(a), this.cheerPose(a, e), R((a - n.HITS[0] + .1) / .2));
      }
    } else if (a < n.END - .42) {
      let e = this.heroPitch / lb,
        t = R(L((a - this.hop) / .32));
      this.heroSeat(this.seat), o.x += (this.seat.x - o.x) * t, o.y = (this.seat.y - db + ub) * t + Math.sin(t * Math.PI) * .55, o.facing = c;
      let i = this.ridePose(a, e),
        s = R(L((a - n.HISS - .1) / .2)),
        u = s > 0 ? I(i, F(i, {
          headF: .6,
          headT: .3,
          spineF: .3
        }), s) : i;
      this.casterPose = t < 1 ? I(this.leapPose(a), u, t * t) : u, l(this.hop) && r.audio.whoosh(), l(this.land) && (r.audio.thud(), r.fx.dust(this.v1.set(this.heroX - c * .5, .05, 0), 1.2), r.popup(`WHEELIE!`, this.v2.set(o.x, 3, .3), `#ffd23f`));
    } else {
      let e = z(L((a - n.END + .42) / .3));
      o.y = Math.max(0, (this.seat.y - db + ub) * (1 - e)), o.facing = c, this.casterPose = I(this.ridePose(a, 0), V(a, `akhilesh`), e);
    }
    if (this.hit) for (this.physAcc += t; this.physAcc >= st - 1e-9;) this.physAcc -= st, s.update(et(), o.x);else if (a < n.HITS[0] ? (this.targetPose = this.waitPose(a, s.char.id), this.settleTarget(t), l(n.TINY + .45) && r.speech(`target`, `Hahaha! Bas itni si rally?!`), l(n.RUSH + .2) && r.speech(`target`, `Arre! Itni saari cycle?!`), l(n.SMACK + .15) && r.speech(`target`, `Mmmph!!`)) : this.juggle(a), n.HITS.forEach((e, t) => {
      l(e) && this.bump(t);
    }), a >= n.IMPACT && this.impact(), this.done) return;
    l(n.IMPACT - n.SLOW) && (r.audio.eyeZing(), r.speech(`target`, `Brake! Brake maaro!`));
    let h = a >= n.IMPACT ? Math.max(0, 1 - (a - n.IMPACT) / .35) : 0;
    if (this.lines.set(Math.max(u * .75, h * .9), h > 0 ? 16773320 : 16767432), this.burstAt >= 0) {
      let e = (a - this.burstAt) / .5;
      this.burst.visible = e < 1, this.burst.scale.setScalar(.8 + 7.5 * R(e)), this.burst.rotation.z -= t * 9, this.burst.material.opacity = .95 * (1 - e) * (1 - e);
    }
    l(n.IMPACT + .8) && r.audio.sfx(`chai_ting`, 1, 1.6), l(n.IMPACT + .95) && r.speech(`caster`, `Rasta saaf. Rally poori!`), l(n.HISS + .35) && r.speech(`caster`, `Arre... puncture!`), this.stepStreaks(t, a), this.stepCamera(a, i), a >= n.END && (r.arena.setMood(0), o.y = 0, o.x = Math.max(-j + .5, Math.min(j - .5, o.x)), this.timeScale = 1, this.done = !0);
  }
  ringBell(e) {
    let t = this.d,
      n = e === 2;
    t.audio.sfx(`chai_ting`, 1, n ? 1.3 : 1.6), t.casterRig.handWorld(`r`, this.v1), t.fx.shockwave(this.v1, Xy, .4, n ? 1.5 : e ? 2.4 : 1.6, !0), t.fx.particles.emit(this.v1, {
      count: N ? 8 : 16,
      speed: n ? 4 : 2.5,
      color: Xy,
      life: .5,
      size: .06,
      drag: 2
    });
    let r = [`TRING!`, `TRING TRING!`, `TRING!!!`][e];
    t.popup(r, this.v2.set(this.v1.x + this.dir * (e ? 1.5 : 1.1), this.v1.y - (e === 1 ? .55 : .1), .3), `#ffd23f`), t.cam.shake(n ? .14 : .05, n ? .2 : .12), n && (t.flash(`rgba(255,210,90,0.25)`, 120), t.speech(`caster`, `Ab asli rally.`));
  }
  stepTiny(t, n, r) {
    let i = e,
      a = this.d,
      o = this.dir,
      s = this.tiny,
      c = e => t >= e && r < e,
      l = t - i.HITS[0];
    if (t < i.TINY || l > 1.05) {
      s.root.visible = !1;
      return;
    }
    let u,
      d = 0,
      f,
      p = 0;
    if (t < i.TAP) {
      let e = (t - i.TINY) / (i.TAP - i.TINY);
      u = this.tinyFrom + (this.tinyTap - this.tinyFrom) * e, p = Math.abs(this.tinyTap - this.tinyFrom) / (i.TAP - i.TINY), f = .07 * Math.sin(t * 11);
    } else if (l < 0) {
      let e = t - i.TAP;
      u = this.tinyTap - o * .07 * R(L(e / .12));
      let n = L((e - .18) / .3);
      f = e < .18 ? .14 * Math.sin(e * 40) * (1 - e / .18) : (Math.PI / 2 - .12) * n * n, n >= 1 && (f -= .08 * Math.abs(Math.sin((e - .48) * 20)) * Math.max(0, 1 - (e - .48) / .3));
    } else u = this.tinyTap + o * 4.5 * l, d = 5.5 * l - 4.9 * l * l, f = Math.PI / 2 - .12 + l * 14;
    this.place(s, u, Math.max(0, d), .28, 0, p / Sb, n), s.root.rotation.x = f, s.crank.rotation.z = -s.spin * .5;
    for (let e of this.trainers) e.rotation.z = -s.spin * (eb / Cb);
    this.streamers.forEach((e, n) => {
      e.rotation.z = (p > 0 ? .15 : -.9) + Math.sin(t * 26 + n * 1.3) * (p > 0 ? .35 : .08);
    });
    let m = this.v2.set(u, 1, .4);
    (c(i.TINY + .3) || c(i.TINY + .62)) && (a.audio.sfx(`horn_short`, .45, 2.3), a.popup(`pom pom!`, m, `#ff8fd0`)), c(i.TAP) && (a.audio.sfx(`plop`, .8, 1.2), a.popup(`tuk.`, this.v2.set(this.tinyTap + o * .2, .9, .5), `#ffffff`), a.fx.particles.emit(this.v1.set(this.tinyTap + o * .25, .35, .3), {
      count: 6,
      speed: 1.2,
      color: 16777215,
      life: .3,
      size: .04,
      drag: 3
    })), c(i.TAP + .48) && (a.audio.sfx(`thud`, .35, 1.7), a.fx.dust(this.v1.set(this.tinyTap, .04, .45), .4)), c(i.HITS[0]) && a.audio.sfx(`horn_short`, .4, 2.6);
  }
  place(e, t, n, r, i, a, o) {
    e.root.position.set(t, n, r), e.root.visible = Math.abs(t) < 17, e.tilt.rotation.z = i, e.spin += a / eb * o;
    for (let t of e.wheels) t.rotation.z = -e.spin;
    e.lamp.material.opacity = .8 + Math.sin(this.t * 40 + r * 7) * .12;
  }
  stepRally(t, n) {
    let r = e,
      i = this.d,
      a = this.dir;
    if (!(t < r.RUSH - .4)) {
      this.hitters.forEach((e, i) => {
        let o = t - r.HITS[i],
          s = _b[i] * Math.max(0, 1 - o / .36 * (o / .36)),
          c = s > 0 ? o / .36 * -.42 + .08 : i === 0 ? .16 * Math.max(0, 1 - Math.abs(o) / .3) : 0,
          l = (i % 2 ? -1 : 1) * (.55 + .5 * R(L(o / .6))),
          u = this.xs[i] - a * 1.04 + a * fb * o,
          d = s,
          f = fb,
          p = l;
        if (i === 0 && o < 0) {
          let e = this.firstBike(t);
          u = e.x, f = e.speed, c = e.pitch, d = c < 0 ? 1.07 * Math.sin(-c) : 0, p = .55;
        }
        this.place(e, u, d, p, c, f, n), e.crank.rotation.z = -e.spin * .4;
      }), this.flanks.forEach((e, i) => {
        let o = t - r.HITS[0] - xb[i],
          s = bb[i] + Math.sin(t * 3 + i * 2) * .12;
        this.place(e, this.xs[0] + a * 14.5 * o, 0, s, i === 1 ? .5 + Math.sin(t * 7) * .05 : 0, 14.5, n), e.crank.rotation.z = -e.spin * .4;
      });
      for (let e of [...this.hitters, ...this.flanks]) !e.root.visible || e.root.position.y > .05 || Math.random() > (N ? .3 : .6) || (this.v1.set(e.root.position.x + a * tb, .06, e.root.position.z), i.fx.particles.emit(this.v1, {
        count: 2,
        speed: 3,
        color: Xy,
        life: .3,
        size: .05,
        gravity: 7,
        drag: 1,
        dir: $y,
        spread: 1.2
      }));
    }
  }
  firstBike(t) {
    let n = e,
      r = this.dir,
      i = .25,
      a = .3,
      o = this.xs[0] - r * 3.04,
      s = fb * i / 2;
    if (t < n.LAUNCH - i) return {
      x: o - r * (s + fb * (n.LAUNCH - i - t)),
      speed: fb,
      pitch: 0
    };
    if (t < n.LAUNCH) {
      let e = t - (n.LAUNCH - i),
        a = fb / i;
      return {
        x: o - r * s + r * (fb * e - .5 * a * e * e),
        speed: fb - a * e,
        pitch: -.42 * Math.sin(Math.PI / 2 * (e / i))
      };
    }
    if (t < n.HITS[0] - a) {
      let e = L((t - n.LAUNCH) / .25);
      return {
        x: o,
        speed: 0,
        pitch: -.42 * (1 - R(e)) + .05 * Math.sin(e * Math.PI) * (1 - e)
      };
    }
    let c = t - (n.HITS[0] - a),
      l = 4 / (a * a);
    return {
      x: o + r * .5 * l * c * c,
      speed: l * c,
      pitch: .12 * Math.sin(Math.PI * L(c / a))
    };
  }
  stepLaptop(t, n, r) {
    let i = e,
      a = this.d,
      o = this.dir,
      s = this.laptop,
      c = e => t >= e && r < e,
      l = t - i.HITS[0];
    if (s.visible = t >= i.RUSH - .4 && l < 1 && this.hitters[0].root.visible, !s.visible) return;
    let u = o > 0 ? Math.PI : 0;
    if (t < i.LAUNCH) this.basketAnchor.getWorldPosition(s.position), s.rotation.set(0, u + Math.PI, this.hitters[0].tilt.rotation.z * o), this.lid.rotation.z = 0, this.lapFrom.copy(s.position);else if (t < i.SMACK) {
      let e = (t - i.LAUNCH) / (i.SMACK - i.LAUNCH),
        n = a.targetRig.headWorld(this.v1);
      this.v2.set(n.x - o * .32, n.y - .2, n.z), s.position.lerpVectors(this.lapFrom, this.v2, e), s.position.y += .45 * Math.sin(e * Math.PI), s.rotation.set(0, u + Math.PI * (1 - e), -o * e * Math.PI * 4), this.lid.rotation.z = .5 + .4 * Math.sin(t * 30);
    } else if (l < 0) {
      let e = a.targetRig.headWorld(this.v1);
      s.position.set(e.x - o * .32, e.y - .2, e.z), s.rotation.set(0, u, 0), this.lid.rotation.z = 1.6 * R(L((t - i.SMACK) / .12));
    } else (c(i.HITS[0]) || this.lapVel.lengthSq() === 0) && this.lapVel.set(o * 4, 4.5, 1.2), this.lapVel.y -= 9.8 * n, s.position.addScaledVector(this.lapVel, n), s.rotation.z -= o * n * 14, s.rotation.x += n * 9;
    c(i.LAUNCH) && (a.audio.whoosh(), a.audio.sfx(`horn_short`, .35, 1.6), a.fx.dust(this.v1.set(this.hitters[0].root.position.x + o * nb, .05, .55), .8)), c(i.SMACK) && (a.audio.sfx(`slap`, 1, .9), a.audio.sfx(`snap`, .7, 1.2), a.cam.shake(.12, .15), a.popup(`FREE LAPTOP!`, this.v2.set(s.position.x, s.position.y + .75, .3), `#7fd4ff`)), c(i.SMACK + .22) && a.audio.sfx(`chai_ting`, .7, .75);
  }
  heroSeat(e) {
    let t = Math.cos(this.heroPitch),
      n = Math.sin(this.heroPitch),
      r = ib[0] - tb,
      i = ib[1] - eb;
    return e.set(this.heroX + this.dir * sb * (tb + r * t - i * n), sb * (eb + r * n + i * t), 0);
  }
  stepHero(t, n, r) {
    let i = e,
      a = this.d,
      o = this.dir,
      s = this.hero;
    if (t < i.HITS[2]) return;
    let c = pb;
    if (t < i.IMPACT) this.heroX = this.heroHitX - o * pb * (i.IMPACT - t);else {
      let e = 144 / (2 * this.skid),
        n = Math.min(t - i.IMPACT, pb / e);
      this.heroX = this.heroHitX + o * (pb * n - .5 * e * n * n), c = Math.max(0, pb - e * (t - i.IMPACT));
    }
    let l = R(L((t - this.land - .02) / .22)),
      u = L((t - i.IMPACT - .06) / .2),
      d = t > i.IMPACT + .26 ? Math.max(0, 1 - (t - i.IMPACT - .26) / .3) * Math.abs(Math.sin((t - i.IMPACT - .26) * 16)) * .07 : 0,
      f = R(L((t - i.HISS) / .4));
    this.heroPitch = lb * l * (1 - u * u) + d - .108 * f, s.wheels[1].scale.set(1 + .08 * f, 1 - .34 * f, 1), t < i.IMPACT && (this.crankAng -= n * 9);
    let p = L((t - i.END + .42) / .3);
    this.place(s, this.heroX, 0, 0, this.heroPitch, c, n), f > 0 && (s.wheels[1].rotation.z = 0), s.crank.rotation.z = this.crankAng, s.root.scale.set(o * sb * (1 - p), sb * (1 - p), sb * (1 - p)), s.root.visible = s.root.visible && p < 1, s.root.rotation.y = -o * .3 * R(L((t - i.IMPACT - .1) / .4));
    let m = L((t - this.land) / .3) * (1 - L((t - i.IMPACT - .2) / .5));
    this.aura.material.opacity = .55 * m * (.85 + .15 * Math.sin(t * 30)), this.heroPaint.emissiveIntensity = 1 + 1.6 * m, s.lamp.material.opacity *= 1 - .65 * L((t - i.IMPACT - .1) / .4), s.trail.visible = c > 2, s.root.visible && (m > .2 && (this.v1.set(this.heroX + o * tb * sb, .08, 0), a.fx.particles.emit(this.v1, {
      count: N ? 2 : 4,
      speed: 3.5,
      color: Math.random() < .5 ? Jy : Xy,
      life: .4,
      size: .09,
      gravity: 5,
      drag: 1.2,
      dir: this.v2.set(-o, .6, 0),
      spread: .7
    })), t > i.IMPACT && c > .5 && (this.v1.set(this.heroX + o * tb * sb, .06, .1), a.fx.particles.emit(this.v1, {
      count: N ? 3 : 6,
      speed: 4,
      color: Xy,
      life: .35,
      size: .06,
      gravity: 8,
      drag: 1,
      dir: $y,
      spread: 1.3
    }), a.fx.dust(this.v1, .5)), t >= i.IMPACT + .26 && r < i.IMPACT + .26 && (a.audio.thud(), a.cam.shake(.2, .25), a.fx.dust(this.v1.set(this.heroX + o * nb * sb, .05, 0), 1.6)), t >= i.HISS && r < i.HISS && (a.audio.sfx(`poof`, .9, .45), a.audio.sfx(`whoosh`, .4, .5), a.popup(`PSSSSHHH...`, this.v2.set(this.heroX + o * nb * sb, 1.05, .5), `#9ee7ff`)), t > i.HISS && t < i.HISS + .35 && (this.v1.set(this.heroX + o * nb * sb, .08, .2), a.fx.particles.emit(this.v1, {
      count: N ? 1 : 2,
      speed: 2.4,
      color: 15659766,
      life: .45,
      size: .07,
      drag: 2.2,
      dir: this.v2.set(0, .5, 1),
      spread: 1
    })), t >= i.END - .42 && r < i.END - .42 && (a.audio.poof(), this.v1.set(this.heroX, .6, 0), a.fx.particles.emit(this.v1, {
      count: N ? 20 : 40,
      speed: 3,
      color: Jy,
      life: .6,
      size: .1,
      gravity: -1,
      drag: 1.5
    }), a.fx.shockwave(this.v1, Jy, .4, 1.8, !0)));
  }
  juggle(t) {
    let n = e,
      r = this.dir,
      i = this.d.target,
      a = 0;
    for (; a < n.HITS.length - 1 && t >= n.HITS[a + 1];) a++;
    let o = n.HITS[a],
      s = a < n.HITS.length - 1 ? n.HITS[a + 1] : n.IMPACT,
      c = L((t - o) / (s - o)),
      l = a === n.HITS.length - 1 ? R(c) : c,
      u = this.xs[a] + (this.xs[a + 1] - this.xs[a]) * l,
      d = hb[a] + (hb[a + 1] - hb[a]) * c + gb[a] * 4 * c * (1 - c),
      f = Math.PI * 2,
      p;
    p = a === 0 ? f * z(c) : a === 1 ? f * (1 - z(c)) : a === 2 ? f * z(c) : f + (f - 1) * R(c);
    let m = R(L((t - n.HITS[0]) / .12));
    this.body.set(u, d, 0), this.targetTf = Nv(this.body, Mg(-r) * (1 - m), r * p, mb / 2), this.targetPose = this.flailPose(t, i.char.id);
  }
  bump(e) {
    let t = this.d,
      n = this.dir,
      r = this.v1.set(this.xs[e], hb[e], .3);
    t.fx.hitSpark(r, 1.3, !1, n), t.fx.particles.emit(r, {
      count: N ? 14 : 30,
      speed: 6,
      color: e % 2 ? Xy : Jy,
      life: .5,
      size: .08,
      gravity: 6,
      drag: 1.2
    }), t.fx.shockwave(r, Jy, .3, 1.7, !0), e === 0 && t.fx.dust(this.v2.set(this.xs[e], .05, 0), 1.5), t.audio.hit(.6 + e * .15), e === 3 && t.audio.metalCrunch(), t.cam.shake(.22 + e * .05, .22), t.flash(`rgba(255,90,60,0.2)`, 90), t.popup(vb[e], this.v2.set(this.xs[e] + n * (e % 2 ? 1.1 : -1.1), hb[e] + (e % 2 ? 1.5 : .75), .4), e % 2 ? `#ffd23f` : `#ff6b5a`), t.arena.cheer(.6);
  }
  impact() {
    let e = this.d,
      t = e.target,
      n = this.dir;
    this.hit = !0, this.targetTf = null, this.targetPose = null, this.interceptShield?.() || (t.x = this.body.x, t.y = Math.max(0, this.body.y - mb / 2));
    let r = this.v1.set(t.x, 1.3, .2);
    e.audio.superRelease(`bulldozer`), e.audio.boom(), e.audio.metalCrunch(), e.flash(`rgba(255,236,200,0.7)`, 200), e.cam.shake(.85, .8), e.fx.shockwave(r, Jy, .8, 4.6, !0), e.fx.shockwave(r, 16777215, .4, 2.4, !0), e.fx.shockwave(this.v2.set(t.x, .06, 0), Xy, .8, 4), e.fx.dust(this.v2, 3), e.fx.particles.emit(r, {
      count: N ? 70 : 160,
      speed: 8.5,
      color: Jy,
      life: 1,
      size: .12,
      gravity: 5,
      drag: 1.2
    }), e.fx.particles.emit(r, {
      count: N ? 30 : 70,
      speed: 5.5,
      color: Xy,
      life: .8,
      size: .08,
      gravity: 4,
      drag: 1.4,
      dir: this.v3.set(n, .8, 0),
      spread: 1.1
    }), e.fx.particles.emit(r, {
      count: N ? 8 : 16,
      speed: 2.5,
      color: 16773596,
      life: 1.2,
      size: .34,
      gravity: -1.4,
      drag: 1
    }), e.popup(`CYCLE RALLY!`, this.v2.set(t.x, 2.8, .3), `#ffd23f`), e.arena.cheer(1.8), this.burst.position.set(t.x - n * .2, 1.35, .6), this.burstAt = this.t, this.landSuperHit(t.hp, n, 5.5, 7.5);
  }
  stepStreaks(t, n) {
    let r = e,
      i = this.dir,
      a = n > r.RUSH && n < r.IMPACT + .3,
      o = n >= this.hop ? this.heroX : this.body.x || this.xs[0];
    for (let e of this.streaks) {
      let n = e.m.material;
      if (e.life <= 0) {
        if (!a || Math.random() > .25) {
          e.m.visible = !1;
          continue;
        }
        e.life = .3, e.m.position.set(o + i * (Math.random() * 5 - 1.5), .25 + Math.random() * 2.4, (Math.random() - .5) * 3.4);
      }
      e.life -= t, e.m.visible = !0, e.m.position.x -= i * t * 20, n.opacity = .5 * Math.sin(L(e.life / .3) * Math.PI);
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
      u = e => t >= e && n < e;
    if (t < r.LANE) c.set(a.x + s * .25, .85, 0), l.set(a.x + s * 2.2, .8, 4.7), i.cam.set(l, c, t < .15 ? 10 : 4, 46);else if (t < r.TINY_SHOT) c.set(this.c0 - s * 1.5, 1, 0), l.set(this.xs[0] + s * 2.7, .7, 2.5), i.cam.set(l, c, 5, 58), u(r.LANE) && i.cam.snap(!0);else if (t < r.CALL - .12) c.set(this.tinyTap - s * .5, .8, .1), l.set(this.tinyTap - s * .3, .7, 2.9), i.cam.set(l, c, 6, 50), u(r.TINY_SHOT) && i.cam.snap(!0);else if (t < r.RUSH) c.set(a.x + s * .25, .95, 0), l.set(a.x + s * 2.2, .9, 4.4), i.cam.set(l, c, 8, 46), u(r.CALL - .12) && i.cam.snap(!0);else if (t < r.SMACK) c.set(this.c0 - s * 1.5, 1, 0), l.set(this.xs[0] + s * 2.7, .7, 2.5), i.cam.set(l, c, 5, 58), u(r.RUSH) && i.cam.snap(!0);else if (t < r.HITS[0] - .08) i.targetRig.headWorld(c), c.set(c.x - s * .1, c.y - .05, 0), l.set(c.x - s * 1.35, c.y + .02, .7), i.cam.set(l, c, 8, 40), u(r.SMACK) && i.cam.snap(!0);else if (t < this.hop - .05) {
      let e = this.body.x || this.xs[0];
      c.set(e + s * .3, Math.max(1.3, this.body.y * .85), 0), l.set(e - s * .9, 1.2, 6.4), i.cam.set(l, c, 6, 50), u(r.HITS[0] - .08) && i.cam.snap(!0);
    } else if (t < r.IMPACT + .3) {
      let e = z(L((t - r.IMPACT + r.SLOW + .05) / .2));
      c.set(this.heroX + s * (1.6 - .5 * e), 1.3 + .15 * e, 0), l.set(this.heroX + s * (1.2 + .6 * e), .75, 5.6 - 1.7 * e), i.cam.set(l, c, 7, 54), u(this.hop - .05) && i.cam.snap(!0);
    } else t < r.HISS - .15 ? (c.set((a.x + o.x) / 2 + s * .5, 1.2, 0), l.set((a.x + o.x) / 2, 1.9, 7.6), i.cam.set(l, c, 2.5, 46)) : (c.set(this.heroX + s * .35, 1.2, 0), l.set(this.heroX + s * 1.5, 1.3, 4.6), i.cam.set(l, c, 4, 46));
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
