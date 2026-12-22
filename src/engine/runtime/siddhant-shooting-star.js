// Siddhant's super takes its shape from the star print on the shirt: gather
// light into a star, then throw it. All positions are in arena units.
const SIDDHANT_STAR = Object.freeze({release: 2.42, parry: 2.52, hit: 2.94, end: 4.50});

function siddhantStar() {
  const rim = Array.from({length: 10}, (_, i) => {
    const a = Math.PI * (.5 + i / 5), r = i % 2 ? .115 : .27;
    return [Math.cos(a) * r, Math.sin(a) * r, 0];
  });
  const points = [];
  rim.forEach((p, i) => {
    const q = rim[(i + 1) % rim.length];
    points.push(...p, ...q, 0, 0, .085, ...q, ...p, 0, 0, -.085);
  });
  const shape = new we();
  shape.setAttribute("position", new Ee(new Float32Array(points), 3));
  shape.computeVertexNormals();
  const star = new C(shape, new E({color: 0xf4f9ff, emissive: 0x6fb4ff, emissiveIntensity: .85, roughness: .34}));
  star.name = "siddhant-star";
  return star;
}

class SiddhantShootingStar extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "siddhant-shooting-star";
    this.star = siddhantStar();
    this.root.add(this.star);
    d.scene.add(this.root);
    this.dir = d.caster.facing || 1;
    this.home = d.caster.x;
    this.casterTf = {x: this.home, y: 0, z: 0, yaw: this.dir * 1.2};
    this.from = new O(); this.contact = new O(); this.grip = new O(); this.fingers = new O();
    this.eye = new O(); this.aim = new O();
    this.trail = new SkillRibbon(this.root, 0x8fc6ff, .15, .24);
    this.hold = 0;
    this.hit = false;
  }
  parryOpen() { return this.t >= SIDDHANT_STAR.parry && this.t < SIDDHANT_STAR.hit; }
  step(dt) {
    if (this.parried) { this.parryBurst(); this.done = true; return; }
    const f = SIDDHANT_STAR, d = this.d, o = d.target, dir = this.dir, old = this.t;
    const t = this.t = Math.min(f.end, old + dt + 1e-10);
    const cross = a => old < a && t >= a;
    const ease = (a, b) => skillEase((t - a) / (b - a));
    const beat = (a, b, c) => ease(a, b) * (1 - ease(b, c));
    const gather = ease(.18, .72), wind = beat(1.52, 2.10, f.release), push = ease(2.12, f.release);
    const active = ease(.05, .5) * (1 - ease(3.55, 4.35));
    this.hold = ease(.28, .66) * (1 - ease(f.release, f.release + .10));

    const base = V(t, d.caster.char.id);
    const pose = F(base, {
      hipsT: .20 * push - .22 * wind, spineT: .36 * push - .40 * wind,
      spineF: .05 + .20 * push - .10 * wind, headF: .16 * gather * (1 - push),
      lShF: 1.12 + .10 * push, lShO: .16 + .30 * push, lEl: 1.22 - .30 * push, lHand: .55,
      rShF: 1.12 + .44 * push - .20 * wind, rShO: .16 + .16 * wind, rEl: 1.22 + .42 * wind - 1.06 * push, rHand: .75
    });
    this.casterPose = I(base, skillStance(pose, .13 * push - .09 * wind, .05 * wind + .03 * push, 0), active);
    this.casterTf.yaw = dir * (1.2 + .18 * push * (1 - ease(3.4, 4.2)));

    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, o.char.id, [{at: f.release, flight: f.hit - f.release}]);
      this.targetChest(this.contact);
      this.contact.x -= dir * .34;
      this.contact.z += .22;
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), d.caster.x);
    }

    const star = this.star, reach = .50 - .22 * wind + .34 * push;
    this.from.set(this.home + dir * reach, 1.24 + .05 * Math.sin(t * 5) * (1 - push) + .10 * push, .16);
    if (t < f.release) star.position.copy(this.from);
    else {
      const u = Math.min(1, (t - f.release) / (f.hit - f.release));
      star.position.copy(this.from).lerp(this.contact, u);
      star.position.y += .62 * u * (1 - u);
    }
    star.visible = t < f.hit;
    star.scale.setScalar(Math.max(.001, ease(.36, 1.42) * (1 + .10 * Math.sin(t * 17) * gather * (1 - push) + .28 * push)));
    star.rotation.set(0, dir * .45, -dir * (1.3 * t + 9 * Math.max(0, t - f.release)));
    this.trail.sample(t, t >= f.release && t < f.hit ? star.position : null);

    if (cross(.36)) { d.audio.uiTap?.(); d.speech("caster", "Make a wish."); }
    if (cross(f.release)) d.audio.whoosh();
    if (cross(f.hit)) {
      this.hit = true;
      const hp = o.hp;
      this.landSuperHit(hp, dir, 3.25, 4.3);
      if (this.parried || this.done) { this.root.visible = false; return; }
      if (o.hp < hp) {
        d.fx.hitSpark(this.contact, 1.5, true, dir);
        d.fx.shockwave?.(this.contact, 0x8fc6ff, .4, .8, true);
        d.cam.shake(.24, .24); d.audio.thud();
        d.arena.cheer?.(.66);
      }
    }

    const near = ease(0, .45), pan = ease(2.20, 2.86), out = ease(3.35, 4.35);
    const span = Math.abs(o.x - this.home), mid = (o.x + this.home) / 2;
    const focus = this.home + dir * .30 + (o.x - dir * .30 - this.home - dir * .30) * pan;
    const wide = Math.max(4.4, 2.4 + span * 1.12), close = 2.75 + Math.sin(Math.PI * pan) * (.9 + span * .5) + .8 * pan;
    const tight = near * (1 - out), center = mid + (focus - mid) * tight;
    d.cam.set(this.eye.set(center + dir * .9 * (1 - pan) * tight, 1.52, wide + (close - wide) * tight),
      this.aim.set(center, 1.16, 0), 8, 42);
    if (t >= f.end) this.done = true;
  }
  afterVisuals() {
    const rig = this.d.casterRig;
    if (!this.hold || !rig.reachGrip) return;
    // Palms cup the star from either side; the front hand leaves with the throw.
    for (const side of ["l", "r"]) {
      const s = side === "l" ? 1 : -1;
      this.grip.copy(this.star.position);
      this.grip.x -= this.dir * .10;
      this.grip.y -= .10;
      this.grip.z -= s * this.dir * .15;
      this.fingers.set(this.dir, .35, 0);
      const weight = side === "l" ? this.hold * (1 - skillEase((this.t - 1.52) / .4)) : this.hold;
      rig.reachGrip(side, this.grip, weight, this.fingers);
    }
  }
  dispose() {
    this.root.removeFromParent();
    this.root.traverse(part => {
      part.geometry?.dispose();
      part.material?.dispose();
    });
  }
}
superMoveRegistry.siddhant = SiddhantShootingStar;
