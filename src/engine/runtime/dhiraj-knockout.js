/* Dhiraj, the campus boxer. Fights bare-handed until the super: the red
   gloves go on, a ring goes up and Dhiraj steps in with jab, jab, cross, body
   hook, head hook, then the uppercut. Only the uppercut does damage. */
const DHIRAJ_BOUT = Object.freeze({
  close: 1.42, parry: 3.60, hit: 3.98, away: 4.62, end: 5.80,
  // side, contact time, height, sideways swing, and gap from fist to target
  punches: Object.freeze([
    ["l", 1.74, 1.56, 0, .30], ["l", 2.02, 1.58, 0, .30], ["r", 2.34, 1.57, 0, .28],
    ["l", 2.72, 1.12, .52, .20], ["r", 3.06, 1.55, .56, .18]
  ])
});

function dhirajDispose(root) {
  const owned = new Set();
  root.traverse(part => {
    if (!part.geometry) return;
    owned.add(part.geometry);
    owned.add(part.material);
    if (part.material.map) owned.add(part.material.map);
  });
  for (const item of owned) item.dispose();
}

// Built around the hand bone: +Y runs from wrist to fingertips and the thumb
// is on local -X for the left hand, +X for the right.
function dhirajGloves(rig) {
  const hands = [[rig.hands.l, -1], [rig.hands.r, 1]];
  if (hands.some(([bone]) => !bone)) return null;
  const round = new w(1, 24, 18), sleeve = new D(1, .9, 1, 24);
  const red = new E({color: 0xc81e24, roughness: .36, metalness: .04});
  const dark = new E({color: 0x8e1218, roughness: .5});
  const white = new E({color: 0xf3efe6, roughness: .62});
  const fist = .42, gloves = [];
  for (const [bone, thumb] of hands) {
    const glove = new x();
    glove.name = "boxing-glove";
    glove.visible = false;
    const part = (geometry, material, px, py, pz, sx, sy, sz, roll = 0) => {
      const mesh = new C(geometry, material);
      mesh.position.set(px, py, pz);
      mesh.scale.set(sx, sy, sz);
      mesh.rotation.z = roll;
      mesh.castShadow = true;
      glove.add(mesh);
    };
    part(round, red, 0, .118, 0, .088, .112, .080);
    part(round, red, 0, .060, 0, .068, .076, .066);
    part(round, dark, thumb * .074, .088, .012, .032, .068, .036, thumb * .24);
    part(sleeve, red, 0, -.012, 0, .062, .085, .060);
    part(sleeve, white, 0, -.040, 0, .065, .036, .063);
    bone.add(glove);
    gloves.push({glove, bone, rest: rig.boneRest.find(rest => rest.bone === bone)?.s});
  }
  // 0 is bare hands, 1 is gloves on. The open hand shrinks into the glove,
  // and so does the size it returns to when the rig resets.
  const wear = on => {
    const hand = 1 - (1 - fist) * on;
    for (const {glove, bone, rest} of gloves) {
      glove.visible = on > .01;
      glove.scale.setScalar(Math.max(.01, on) / hand);
      bone.scale.setScalar(hand);
      rest?.setScalar(hand);
    }
  };
  return {
    update() {},
    wear,
    dispose() {
      wear(0);
      for (const {glove} of gloves) glove.removeFromParent();
      for (const item of [round, sleeve, red, dark, white]) item.dispose();
    }
  };
}

// Open towards the camera: ropes run along the back and down both sides.
function dhirajRing(half) {
  const ring = new x();
  ring.name = "boxing-ring";
  const post = new D(.05, .05, 1, 14), rope = new D(.021, .021, 1, 10), pad = new T(.17, .74, .17);
  const steel = new E({color: 0xb9c0ca, roughness: .42, metalness: .2});
  const cloth = [0xd22b2f, 0xf4f1ea, 0x2b62c9].map(color => new E({color, roughness: .6}));
  const back = -1.62, front = 1.02, high = 1.44;
  const add = (geometry, material, px, py, pz) => {
    const mesh = new C(geometry, material);
    mesh.position.set(px, py, pz);
    ring.add(mesh);
    return mesh;
  };
  for (const side of [-1, 1]) {
    for (const z of [back, front]) add(post, steel, side * half, high / 2, z).scale.y = high;
    add(pad, side < 0 ? cloth[0] : cloth[2], side * half, .86, back + .07);
  }
  [.56, .88, 1.20].forEach((y, i) => {
    const long = add(rope, cloth[i], 0, y, back);
    long.rotation.z = Math.PI / 2;
    long.scale.y = half * 2;
    for (const side of [-1, 1]) {
      const across = add(rope, cloth[i], side * half, y, (back + front) / 2);
      across.rotation.x = Math.PI / 2;
      across.scale.y = front - back;
    }
  });
  return ring;
}

class DhirajKnockout extends ou {
  constructor(d) {
    super(d);
    this.dir = d.caster.facing || 1;
    this.home = d.caster.x;
    // Fists reach from here whether the fighters start close or far apart.
    this.mark = d.target.x - this.dir * .92;
    this.root = new x();
    this.root.name = "dhiraj-knockout";
    this.ring = dhirajRing(Math.max(2.35, Math.abs(d.target.x - this.home) / 2 + 2.05));
    this.ring.position.x = (this.home + d.target.x) / 2;
    this.root.add(this.ring);
    d.scene.add(this.root);
    this.casterTf = {x: this.home, y: 0, z: 0, yaw: this.dir * 1.2};
    this.trails = {l: new SkillRibbon(this.root, 0xff5a4a, .075, .15), r: new SkillRibbon(this.root, 0xff5a4a, .075, .15)};
    this.goal = {l: new O(), r: new O()};
    this.aimAt = {l: new O(), r: new O()};
    this.reach = {l: 0, r: 0};
    this.contact = new O(); this.glove = new O();
    this.eye = new O(); this.aim = new O();
    this.shots = [...DHIRAJ_BOUT.punches.map(([, at]) => ({at, flight: 0})), {at: DHIRAJ_BOUT.hit, flight: 0}];
    this.hit = false;
  }
  parryOpen() { return this.t >= DHIRAJ_BOUT.parry && this.t < DHIRAJ_BOUT.hit; }
  // Where a fist should be. `out` runs from 0 (guard) to 1 (contact).
  punch(side, out, height, swing, gap) {
    const {dir} = this, lane = side === "l" ? -dir : dir, target = this.d.target.x;
    this.reach[side] = out;
    this.goal[side].set(target - dir * (gap + .30 * (1 - out)), height - .10 * (1 - out), lane * (.05 + swing * (1 - .72 * out)));
    this.aimAt[side].set(dir * (swing ? .45 : 1), 0, swing ? -lane : 0);
  }
  step(dt) {
    if (this.parried) { this.root.visible = false; this.parryBurst(); this.done = true; return; }
    const f = DHIRAJ_BOUT, d = this.d, o = d.target, dir = this.dir, old = this.t;
    const t = this.t = Math.min(f.end, old + dt + 1e-10);
    const cross = a => old < a && t >= a;
    const ease = (a, b) => skillEase((t - a) / (b - a));
    const beat = (a, b, c) => ease(a, b) * (1 - ease(b, c));

    this.ring.scale.y = Math.max(.001, skillSettle((t - .04) / .6, 6, 5) * (1 - ease(f.end - .5, f.end)));

    d.casterRig.wear?.wear?.(ease(.06, .34) * (1 - ease(f.end - .4, f.end - .05)));

    const tap = beat(.42, .66, .92), close = ease(.86, f.close), away = ease(f.away, f.end - .15);
    const load = beat(3.16, 3.62, f.hit), rise = ease(f.hit - .16, f.hit + .05);
    const proud = ease(f.hit + .34, f.hit + .62) * (1 - ease(f.end - .55, f.end - .1));
    this.casterTf.x = this.home + (this.mark - this.home) * close * (1 - away);

    // One more step in, to get under the chin.
    this.casterTf.x += dir * .24 * beat(3.58, f.hit - .04, f.away + .3);

    // Weight goes into the arm that is throwing.
    let left = 0, right = 0, hook = 0;
    this.reach.l = this.reach.r = 0;
    for (const [side, at, height, swing, gap] of f.punches) {
      const wind = swing ? .20 : .13, out = beat(at - wind, at, at + .20);
      if (out <= 0) continue;
      this.punch(side, out, height, swing, gap);
      if (side === "l") left = Math.max(left, out); else right = Math.max(right, out);
      if (swing) hook = Math.max(hook, out);
    }
    const twist = right - left, lifted = rise * (1 - proud);
    const hop = Math.abs(Math.sin(t * 9.5)) * (1 - ease(3.0, 3.3) * (1 - ease(4.5, 4.8)));
    const base = V(t, d.caster.char.id);
    const guard = {lShF: 1.28, lShO: .12, lEl: 2.02, rShF: 1.16, rShO: .14, rEl: 2.16, spineF: .16, headF: .06, headT: .12, lHand: 1, rHand: 1};
    const pose = F(base, {
      ...guard,
      hipsT: base.hipsT + .34 * twist - .42 * load + .46 * lifted,
      spineT: base.spineT + .30 * twist - .34 * load + .34 * lifted,
      spineF: .16 + .10 * (left + right) + .30 * load - .30 * rise * (1 - .5 * away),
      headF: .06 + .12 * load - .24 * rise * (1 - away),
      spineS: .10 * Math.sin(t * 4.75) * (1 - close * (1 - away)),
      lShF: 1.28 - .22 * tap + .12 * load + 1.35 * proud, lEl: 2.02 - .62 * tap - 1.55 * proud, lShO: .12 + .30 * proud,
      rShF: 1.16 - .10 * tap - .86 * load + 1.62 * rise * (1 - away),
      rEl: 2.16 - .76 * tap - .62 * load - 1.72 * rise * (1 - away),
      rShO: .14 + .12 * load + .16 * proud
    });
    this.casterPose = I(base, skillStance(pose, .10 * (left + right) - .06 * load + .08 * lifted, .035 * (1 - hop) + .24 * load + .03 * hook, 0),
      ease(.06, .34) * (1 - ease(f.end - .35, f.end)));
    this.casterTf.yaw = dir * (1.2 + .10 * twist - .22 * load + .20 * lifted - .55 * proud);

    // The uppercut travels up under the chin and carries on through.
    if (t >= f.hit - .20 && t < f.hit + .44) {
      const up = L((t - f.hit + .20) / .20), through = ease(f.hit, f.hit + .20);
      this.reach.r = ease(f.hit - .20, f.hit - .05) * (1 - ease(f.hit + .22, f.hit + .44));
      if (!this.hit) this.contact.set(o.x - dir * .05, 1.50, .12);
      this.goal.r.set(this.contact.x - dir * (.24 - .10 * up), .84 + .46 * up * up + .72 * through, dir * .06);
      this.aimAt.r.set(dir * .28, 1, 0);
    }

    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, o.char.id, this.shots);
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), d.caster.x);
    }

    if (cross(.30)) { d.audio.sfx?.("bell", .7); d.speech("caster", "Gloves pehen liye. Aaja!"); }
    if (cross(.66)) d.audio.thud?.();
    for (const [side, at, height, swing] of f.punches) {
      if (cross(at - .12)) d.audio.whoosh?.();
      if (!cross(at)) continue;
      this.glove.set(o.x - dir * .14, height, side === "l" ? .06 : .16);
      d.fx.hitSpark?.(this.glove, swing ? .8 : .55, false, dir);
      d.audio.sfx?.(swing ? "hit_2" : "hit_1", .6);
      d.cam.shake(swing ? .10 : .055, .12);
    }
    if (cross(3.24)) d.speech("caster", "Yeh lo, last wala!");
    if (cross(f.hit - .16)) d.audio.whoosh?.();
    if (cross(f.hit)) {
      this.hit = true;
      const hp = o.hp;
      this.landSuperHit(hp, dir, 2.9, 5.1);
      if (this.parried || this.done) { this.root.visible = false; return; }
      if (o.hp < hp) {
        d.fx.hitSpark?.(this.contact, 1.55, true, dir);
        d.fx.shockwave?.(this.contact, 0xff6a55, .42, 1.35, true);
        d.flash?.("rgba(255,236,220,.32)", 105);
        d.cam.shake(.30, .28);
        d.audio.sfx?.("hit_3", .9);
        d.audio.boom?.();
        d.arena.cheer?.(1);
      }
    }
    if (cross(f.hit + .62)) d.audio.sfx?.("bell", .8);

    // Hero shot, side-on for the combination, low for the uppercut, then wide.
    const inside = ease(.8, 1.6), low = beat(3.1, 3.75, 4.5), out = ease(4.2, 5.2);
    const mid = (o.x + this.casterTf.x) / 2, span = Math.abs(o.x - this.home);
    const focus = this.home + dir * .15 + (mid - this.home - dir * .15) * inside;
    const wide = Math.min(8.5, Math.max(4.6, 3.4 + span * .85));
    d.cam.set(
      this.eye.set(focus + dir * (1.25 * (1 - inside) - .75 * low) * (1 - out), 1.48 - .62 * low + .07 * out, 3.75 + .25 * inside - .15 * low + (wide - 4) * out),
      this.aim.set(focus, 1.24 + .16 * low - .16 * out, 0), 8.5, 42);
    if (t >= f.end) this.done = true;
  }
  afterVisuals() {
    const rig = this.d.casterRig;
    if (!rig.reachGrip) return;
    for (const side of ["l", "r"]) {
      if (this.reach[side] > 0) rig.reachGrip(side, this.goal[side], this.reach[side], this.aimAt[side]);
      this.trails[side].sample(this.t, this.reach[side] > .15 ? rig.handWorld(side, this.glove) : null);
    }
  }
  dispose() {
    this.d.casterRig.wear?.wear?.(0);
    this.root.removeFromParent();
    dhirajDispose(this.root);
  }
}
superMoveRegistry.dhiraj = DhirajKnockout;
