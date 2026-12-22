/* Siddhant: GDG member and organiser, Claude Campus Ambassador and Builder Club lead.
   Two lanyards, one mic. The super is a keynote that ends as a demo day.
   This file is the complete reference kit; see docs/fighters.md. */
const gdgColors = [0x4285f4, 0xea4335, 0xfbbc04, 0x34a853];
const builderClay = 0xd97757, builderCream = 0xf5efe6;
const gdgInk = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

function siddhantBracket(side, [upper, lower], size = 1) {
  const root = new x();
  [upper, lower].forEach((color, i) => {
    const bar = new C(new Je(.055 * size, .44 * size, 4, 10), new E({color, emissive: color, emissiveIntensity: .55, roughness: .38, transparent: true}));
    bar.position.set(0, (i ? -1 : 1) * .2 * size, 0);
    bar.rotation.z = (i ? -1 : 1) * side * -.72;
    root.add(bar);
  });
  root.name = "keynote-bracket";
  return root;
}
function siddhantMic() {
  const root = new x(), dark = new E({color: 0x24262d, roughness: .5, metalness: .3});
  const handle = new C(new D(.017, .012, .15, 12), dark), head = new C(new w(.03, 14, 10), new E({color: 0xb9bec8, roughness: .35, metalness: .65}));
  const band = new C(new pe(.021, .0045, 6, 18), new E({color: builderClay, emissive: builderClay, emissiveIntensity: .4}));
  handle.position.y = -.05;
  head.position.y = .045;
  band.position.y = .02;
  band.rotation.x = Math.PI / 2;
  root.add(handle, head, band);
  return root;
}
const siddhantPanel = (g, w, h, bar, title) => {
  g.fillStyle = "rgba(24,27,36,.94)";
  g.beginPath();
  g.roundRect?.(4, 4, w - 8, h - 8, 18);
  g.fill();
  bar.forEach((ink, i) => { g.fillStyle = ink; g.fillRect(24 + i * (w - 48) / bar.length, h - 26, (w - 48) / bar.length - 4, 8); });
  showcaseText(g, title, 26, 46, "#f5efe6", "700 28px system-ui, sans-serif");
};
const siddhantSlides = [
  g => { siddhantPanel(g, 384, 240, gdgInk, "HELLO, PCCE"); showcaseText(g, "< / >", 192, 140, "#ffffff", "800 74px ui-monospace, monospace", "center"); },
  g => { siddhantPanel(g, 384, 240, ["#D97757"], "PROMPT"); ["idea", "prompt", "artifact"].forEach((word, i) => showcaseText(g, (i ? "→ " : "   ") + word, 40, 96 + i * 38, i === 2 ? "#D97757" : "#f5efe6", "600 28px ui-monospace, monospace")); },
  g => { siddhantPanel(g, 384, 240, [...gdgInk, "#D97757"], "IT WORKS!"); gdgInk.concat("#D97757").forEach((ink, i) => { g.fillStyle = ink; g.fillRect(56 + i * 56, 170 - 22 * (i + 1), 38, 22 * (i + 1)); }); }
];

/** Set dressing for Acts I and II: slides fan out, a terminal types itself and a countdown fills. */
class SiddhantStageSet {
  constructor(d) {
    this.root = new x();
    this.root.name = "keynote-set";
    this.slides = siddhantSlides.map((draw, i) => showcaseBoard("keynote-slide-" + (i + 1), .92, .575, showcaseInk(384, 240, draw), .7));
    this.terminal = showcaseBoard("keynote-terminal", 1.05, .56, showcaseInk(448, 240, g => {
      siddhantPanel(g, 448, 240, ["#D97757"], "builder-club");
      ["$ git pull origin gdg", "$ claude \"make it real\"", "✓ artifact ready"].forEach((line, i) => showcaseText(g, line, 30, 92 + i * 36, i === 2 ? "#7ee2a0" : "#f5efe6", "500 25px ui-monospace, monospace"));
    }), .75);
    this.bar = new x();
    const track = new C(new T(1.5, .05, .012), new E({color: 0x20242e, roughness: .7}));
    this.fill = new C(new T(1.46, .032, .02), new E({color: builderClay, emissive: builderClay, emissiveIntensity: .9}));
    this.bar.add(track, this.fill);
    this.root.add(...this.slides, this.terminal, this.bar);
    d.scene.add(this.root);
  }
  step(t, {act, cx, dir, into, left}) {
    const on = act === 1 ? skillSettle(into, 9, 6) * skillEase(left / .25) : 0;
    this.root.visible = on > .01;
    if (!this.root.visible) return;
    this.root.position.x = cx;
    this.slides.forEach((slide, i) => {
      const pop = skillSettle(into - .12 * i, 10, 6.5) * skillEase(left / .25);
      slide.position.set(dir * (-1.35 + i * .2), 1.62 - i * .46 + .02 * Math.sin(t * 2.4 + i), -.62 + i * .12);
      slide.rotation.set(0, dir * (.42 - .05 * i), dir * .03 * Math.sin(t * 1.7 + i));
      slide.scale.setScalar(Math.max(.001, pop));
    });
    const type = skillSettle(into - .85, 9, 6) * skillEase(left / .25);
    this.terminal.position.set(dir * 1.28, 1.5, -.7);
    this.terminal.rotation.y = -dir * .38;
    this.terminal.scale.setScalar(Math.max(.001, type));
    this.bar.position.set(0, 2.22, -.35);
    this.bar.scale.setScalar(Math.max(.001, type));
    const full = L((into - .9) / Math.max(.1, into + left - 1.1));
    this.fill.scale.x = Math.max(.001, full);
    this.fill.position.x = -.73 * (1 - full);
  }
}

/** Two lanyards that hang on damped springs, so they lag, swing and slap back with every move. */
function siddhantLanyards(rig) {
  const root = new x(), bones = ["LeftArm", "RightArm", "Neck", "Spine1"].map(key => rig.j[key]?.bone);
  if (bones.some(bone => !bone)) return {update() {}, dispose() {}};
  root.name = "siddhant-lanyards";
  rig.root.add(root);
  const badges = [
    {side: .062, drop: .3, strap: 0x3d7de8, ink: g => {
      g.fillStyle = "#ffffff"; g.fillRect(0, 0, 96, 128);
      gdgInk.forEach((ink, i) => { g.fillStyle = ink; g.fillRect(i * 24, 0, 24, 26); });
      g.lineWidth = 9; g.lineCap = "round";
      [[42, 58, 26, 74, 0], [26, 74, 42, 90, 1], [54, 58, 70, 74, 2], [70, 74, 54, 90, 3]].forEach(([a, b, c2, e2, i]) => { g.strokeStyle = gdgInk[i]; g.beginPath(); g.moveTo(a, b); g.lineTo(c2, e2); g.stroke(); });
      showcaseText(g, "ORGANISER", 48, 116, "#30343c", "700 13px system-ui, sans-serif", "center");
    }},
    {side: -.066, drop: .355, strap: builderClay, ink: g => {
      g.fillStyle = "#F5EFE6"; g.fillRect(0, 0, 96, 128);
      g.fillStyle = "#D97757"; g.fillRect(0, 0, 96, 26);
      g.strokeStyle = "#D97757"; g.lineWidth = 8; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath(); g.moveTo(26, 90); g.lineTo(26, 58); g.lineTo(48, 74); g.lineTo(70, 58); g.lineTo(70, 90); g.stroke();
      showcaseText(g, "BUILDER", 48, 116, "#5b3a2c", "700 14px system-ui, sans-serif", "center");
    }}
  ].map(({side, drop, strap, ink}) => {
    const map = showcaseInk(96, 128, ink), card = new C(new T(.088, .118, .006), new E({map, roughness: .55}));
    const ribbon = new we(), points = new Ee(new Float32Array(24), 3);
    ribbon.setAttribute("position", points);
    ribbon.setIndex([0, 1, 2, 2, 1, 3, 4, 5, 6, 6, 5, 7]);
    const cloth = new C(ribbon, new h({color: strap, side: 2}));
    cloth.frustumCulled = false;
    root.add(card, cloth);
    return {side, drop, card, cloth, points, at: new O(), speed: new O(), rest: new O(), fresh: true};
  });
  const [l, r, neck, chest, across, up, front, a, b] = Array.from({length: 9}, () => new O()), basis = new se();
  return {
    update(dt) {
      rig.root.updateWorldMatrix(true, false);
      const toRoot = v => rig.root.worldToLocal(v);
      bones[0].getWorldPosition(l); bones[1].getWorldPosition(r); bones[2].getWorldPosition(neck); bones[3].getWorldPosition(chest);
      across.subVectors(l, r).normalize();
      up.subVectors(neck, chest).normalize();
      front.crossVectors(across, up).normalize().multiplyScalar(rig.body.scale.x < 0 ? -1 : 1);
      if (rig.body.scale.x < 0) across.negate();
      for (const badge of badges) {
        badge.rest.copy(neck).addScaledVector(up, -badge.drop).addScaledVector(front, .185).addScaledVector(across, badge.side);
        // Hangs a little straighter than the chest when leaning.
        badge.rest.y -= .02;
        if (badge.fresh || badge.at.distanceToSquared(badge.rest) > .5) badge.at.copy(badge.rest), badge.speed.set(0, 0, 0), badge.fresh = false;
        for (let left = Math.min(dt, .1); left > 1e-6; left -= 1 / 120) {
          const step = Math.min(left, 1 / 120);
          badge.speed.addScaledVector(a.subVectors(badge.rest, badge.at), 210 * step).multiplyScalar(Math.exp(-9 * step));
          badge.at.addScaledVector(badge.speed, step);
        }
        a.subVectors(badge.at, badge.rest);
        if (a.length() > .13) a.setLength(.13);
        // Cloth cannot pass through the chest.
        const depth = a.dot(front);
        if (depth < 0) a.addScaledVector(front, -depth), badge.speed.addScaledVector(front, -badge.speed.dot(front) * .6);
        badge.at.copy(badge.rest).add(a);
        const roll = Math.max(-.7, Math.min(.7, -a.dot(across) * 5));
        badge.card.quaternion.setFromRotationMatrix(basis.makeBasis(across, b.crossVectors(front, across).normalize(), front)).premultiply(rig.root.quaternion.clone().invert());
        badge.card.rotateZ(roll);
        badge.card.position.copy(toRoot(b.copy(badge.at)));
        const top = b.copy(badge.at).addScaledVector(up, .066).clone();
        [1, -1].forEach((s, i) => {
          const from = a.copy(neck).addScaledVector(across, s * .075).addScaledVector(up, -.015).addScaledVector(front, .075);
          for (const [k, point, wide] of [[0, from, .011], [2, top, .008]]) for (const e of [-1, 1]) {
            const v = toRoot(b.copy(point).addScaledVector(across, e * wide));
            badge.points.setXYZ(i * 4 + k + (e > 0 ? 1 : 0), v.x, v.y, v.z);
          }
        });
        badge.points.needsUpdate = true;
      }
    },
    dispose() { disposeTree(root); }
  };
}

// Seconds into Act III. The brackets only pin the rival; the demo stack is the one hit.
const SIDDHANT_KEYNOTE = Object.freeze({brackets: 1.45, pinned: 2.1, beam: 2.75, parry: 3.22, hit: 3.64, end: 5.2});

class SiddhantKeynote extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "siddhant-keynote";
    this.dir = d.caster.facing || 1;
    this.home = d.caster.x;
    this.casterTf = {x: this.home, y: 0, z: 0, yaw: this.dir * 1.25};
    this.pair = [siddhantBracket(-1, [gdgColors[0], gdgColors[1]], 1.55), siddhantBracket(1, [gdgColors[2], gdgColors[3]], 1.55)];
    this.cards = siddhantSlides.map((draw, i) => showcaseBoard("demo-card-" + (i + 1), 1.05, .656, showcaseInk(384, 240, draw), .65));
    this.beam = new x();
    [[.075, builderCream, .85], [.17, builderClay, .42]].forEach(([radius, color, opacity]) => {
      const core = new C(new D(radius, radius * .8, 1, 20, 1, true), new h({color, transparent: true, opacity, blending: 2, depthWrite: false, side: 2, toneMapped: false}));
      core.rotation.z = Math.PI / 2;
      core.position.x = .5;
      this.beam.add(core);
    });
    this.beam.name = "builder-beam";
    this.mic = siddhantMic();
    this.root.add(...this.pair, ...this.cards, this.beam, this.mic);
    d.scene.add(this.root);
    this.trails = gdgColors.map(color => new SkillRibbon(this.root, color, .05, .26));
    this.contact = new O(); this.from = new O(); this.grip = new O(); this.eye = new O(); this.aim = new O(); this.tip = new O();
    this.hit = false;
  }
  parryOpen() { return this.t >= SIDDHANT_KEYNOTE.parry && this.t < SIDDHANT_KEYNOTE.hit; }
  step(dt) {
    if (this.parried) { this.root.visible = false; this.parryBurst(); this.done = true; return; }
    const f = SIDDHANT_KEYNOTE, d = this.d, o = d.target, dir = this.dir, old = this.t, t = this.t = Math.min(f.end, old + dt + 1e-10);
    const crossed = a => old < a && t >= a, ease = (a, b) => skillEase((t - a) / (b - a)), beat = (a, b, c) => ease(a, b) * (1 - ease(b, c));
    const gather = ease(.1, .75), wind = beat(.8, 1.3, f.brackets), shove = ease(1.3, f.brackets) * (1 - ease(2.3, 2.7));
    const load = beat(2.35, 2.95, 3.4), point = ease(3.2, 3.42) * (1 - ease(4.5, 5.1)), rest = 1 - ease(4.5, 5.15);

    const base = V(t, d.caster.char.id);
    const pose = F(base, {
      hipsT: .3 * shove - .34 * wind + .3 * point - .2 * load, spineT: .42 * shove - .5 * wind + .4 * point - .3 * load,
      spineF: .04 + .24 * shove - .16 * wind + .16 * point - .18 * load, headF: -.06 + .1 * wind,
      lShF: 1.1 + .75 * gather * (1 - shove) * (1 - point) + .45 * shove - .4 * point, lShO: .25 + .75 * gather * (1 - shove) * (1 - point) + .1 * shove, lEl: .9 - .65 * shove + .5 * point, lHand: 1,
      rShF: 1.35 + .45 * shove - .5 * wind + .25 * point - .3 * load, rShO: .2 + .5 * wind + .35 * load, rEl: 1.9 - 1.3 * shove * (1 - load) - 1.7 * point, rHand: .15
    });
    this.casterPose = I(base, skillStance(pose, .16 * shove - .1 * wind + .15 * point - .08 * load, .07 * wind + .05 * shove + .08 * load, 0), rest);
    this.casterTf.yaw = dir * (1.25 + .12 * shove + .1 * point);
    this.casterTf.x = this.home + dir * (.16 * shove + .1 * point) * rest;

    const pinned = t >= f.pinned && !this.hit;
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, o.char.id, [{at: f.brackets, flight: f.pinned - f.brackets}, {at: f.beam, flight: f.hit - f.beam}]);
      // Arms are held in by the brackets until the stack lands.
      if (pinned) this.targetPose = I(this.targetPose, F(this.targetPose, {lShF: .35, rShF: .35, lShO: .05, rShO: .05, lEl: .5, rEl: .5, headF: -.32, spineS: .05 * Math.sin(t * 31)}), ease(f.pinned, f.pinned + .16) * (1 - .8 * ease(f.parry, f.hit)));
      this.targetChest(this.contact);
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), d.caster.x);
    }

    // Phase one: < and > gather beside the speaker, then sweep out and close on the rival.
    const fly = skillEase((t - f.brackets) / (f.pinned - f.brackets)), snapped = skillSettle((t - f.pinned) / .3, 5, 4);
    this.pair.forEach((bracket, i) => {
      const s = i ? 1 : -1, wide = 1.05 - .15 * gather + .25 * wind, gone = this.hit ? skillEase((t - f.hit) / .5) : 0;
      const startX = this.home + s * wide - dir * .25 * wind, endX = this.contact.x + s * (.95 - .4 * snapped);
      bracket.position.set(startX + (endX - startX) * fly + s * gone * 1.5, 1.15 + .2 * Math.sin(Math.PI * fly) + gone * .5, .1 + .25 * Math.sin(Math.PI * fly) * s);
      bracket.rotation.set(0, dir * Math.PI * 2 * fly, s * (.1 * Math.sin(t * 7) * (1 - fly) + gone * 1.8));
      bracket.scale.setScalar(Math.max(.001, skillSettle((t - .1 - i * .1) / .5, 5, 4) * (1 + .18 * wind) * (1 - gone)));
      for (const j of [0, 1]) {
        this.tip.copy(bracket.position);
        this.tip.y += j ? -.32 : .32;
        this.trails[i * 2 + j].sample(t, t >= f.brackets && t < f.pinned + .1 ? this.tip : null);
      }
    });

    // Phase two: three demo cards stack over the rival and the builder beam rams them home.
    this.cards.forEach((card, i) => {
      const up = skillSettle((t - 2.3 - i * .15) / .42, 5, 4.2), fall = L((t - f.hit + .2 - i * .02) / .2), age = t - f.hit;
      const x0 = this.contact.x - dir * (.2 - i * .2), hover = 2.42 + i * .3 + .03 * Math.sin(t * 6 + i * 2);
      if (this.hit) {
        const shot = skillRicochet({x: this.crash.x - dir * i * .1, y: 1 + i * .3, z: .2}, dir * (1.7 - i * 1.9), 2.6 + i * .8, .5 - i * .4, age, 11.5, .06);
        card.position.set(shot.x, shot.y, shot.z);
        card.rotation.set(age * (2 + i), age * 1.4, dir * age * (3.4 - i));
        card.scale.setScalar(Math.max(.001, 1 - ease(f.hit + .75, f.hit + 1.2)));
      } else {
        card.position.set(x0, hover - (hover - 1.3 - i * .12) * fall * fall, .12 + i * .05);
        card.rotation.set(-.12 * up + .3 * fall, 0, dir * (.07 * Math.sin(t * 5 + i) - .2 * fall));
        card.scale.setScalar(Math.max(.001, up));
      }
    });

    const charge = ease(f.beam, f.parry + .1), firing = t >= f.hit - .1 && t < f.hit + .5;
    this.from.set(this.home + dir * .62, 1.36, .14);
    this.beam.position.copy(this.from);
    const length = Math.max(.02, Math.abs(this.contact.x - this.from.x) * (firing ? ease(f.hit - .1, f.hit) : .1 * charge));
    this.beam.scale.set(dir * length, firing ? 1.15 - ease(f.hit + .15, f.hit + .5) : .6 * charge, firing ? 1.15 - ease(f.hit + .15, f.hit + .5) : .6 * charge);
    this.beam.visible = !this.hit ? charge > .01 : firing;

    if (crossed(.12)) { d.audio.uiTap?.(); d.speech("caster", "Slide one."); }
    if (crossed(f.brackets)) { d.audio.whoosh(); d.cam.shake(.06, .15); }
    if (crossed(f.pinned)) {
      d.audio.snap?.();
      d.cam.shake(.12, .16);
      d.fx.hitSpark?.(this.contact, .5, true, dir);
      d.popup("< RIVAL />", this.v3.set(o.x, 2.25, .3), "#8ab4ff");
    }
    if (crossed(f.beam)) d.speech("caster", "And now… the live demo!");
    if (crossed(f.hit)) {
      this.hit = true;
      this.crash = this.contact.clone();
      const hp = o.hp;
      this.landSuperHit(hp, dir, 3.25, 4.4);
      if (this.parried || this.done) { this.root.visible = false; return; }
      if (o.hp < hp) {
        d.fx.hitSpark?.(this.crash, 1.6, false, dir);
        d.flash("rgba(255,246,230,.62)", 170);
        gdgColors.forEach((color, i) => d.fx.particles.emit(this.crash, {count: N ? 7 : 14, speed: 4.2 + i * .5, color, life: .75, size: .07, gravity: 4, drag: 1.3}));
        d.fx.shockwave?.(this.crash, builderClay, .5, 1.6, true);
        d.cam.shake(.28, .3);
        d.audio.thud();
        d.arena.cheer?.(.9);
        d.arena.paparazzi?.(6);
      }
    }

    // Speaker, then across with the brackets, then low on the pinned rival, then wide.
    const span = Math.abs(o.x - this.home), mid = (o.x + this.home) / 2, across = ease(1.4, 2.2), low = beat(2.25, 2.85, 3.9), out = ease(3.75, 4.8);
    const focus = this.home + dir * .2 + (mid + dir * span * .22 - this.home - dir * .2) * across, wide = Math.max(4.5, 2.7 + span * 1.05);
    d.cam.set(this.eye.set(focus + dir * (.9 * (1 - across) - .7 * low) + (mid - focus) * out, 1.45 - .55 * low, 3.75 + (wide - 3.75) * Math.max(across, out)),
      this.aim.set(focus + (mid - focus) * out, 1.2 + .15 * low * (1 - out), 0), 8, 42);
    if (t >= f.end) this.done = true;
  }
  afterVisuals() {
    const rig = this.d.casterRig;
    this.mic.visible = !!rig.handWorld && !this.parried;
    if (!this.mic.visible) return;
    rig.handWorld("r", this.grip);
    this.mic.position.copy(this.grip);
    const out = skillEase((this.t - 3.2) / .2) * (1 - skillEase((this.t - 4.5) / .5));
    this.mic.rotation.set(.1, 0, -this.dir * (.25 + 1.15 * out));
  }
  dispose() { disposeTree(this.root); }
}
superMoveRegistry.siddhant = SiddhantKeynote;

const siddhantKeys = [0, .07, .12, .21, .27, .31, .4, .47, .52, .6, .66, .7, .79, .84].flatMap((at, i) =>
  hiss("bandpass", 2300 + i % 4 * 420, 1500, .028, .34, at, i % 2 ? .3 : -.3, 3).concat(tone("square", 310 + i % 3 * 45, 180, .018, .05, at)));

defineFighter("siddhant", {
  color: 0x4c8bf5,
  weight: 1,
  model: "siddhant.glb?v=siddhant-1449-v1",
  profile: {
    name: "Siddhant", fullName: "Siddhant", party: "Team Builder Club", accent: "#4c8bf5",
    look: {...io, scale: 1, glasses: false, beardStyle: "none", hair: 2368291, top: 9417414, pants: 2434341, shoes: 15263971},
    modelHeight: 1, headScale: 1, walkFwd: 2.26, walkBack: 1.78, jumpV: 7.6, jumpVx: 2.52, damageMul: 1,
    moveNames: {jab: "MIC CHECK!", cross: "NEXT SLIDE!", kick: "LANYARD SWING!", uppercut: "SHIP IT!", special1: "LIVE CODING!", special2: "LIGHTNING TALK!"},
    superName: "DEMO DAY KEYNOTE",
    superDesc: "Siddhant opens with a keynote, frames the rival in a pair of code brackets, then lets three live demos and a builder beam land the point.",
    introLine: "Welcome, builders. Badges on?",
    winLine: "Slides are in the group. Go build something.",
    facePhoto: "faces/siddhant.webp?v=siddhant-portrait-v1",
    dance: {label: "DEMO DAY DONE!", colors: [gdgColors[0], gdgColors[2], builderClay]}
  },
  commentary: {
    nameplate: "SIDDHANT", hype: "DEMO DAY KEYNOTE!", spin: "The live demo worked. First try.",
    ticker: "Campus Desk: GDG and the Claude Builder Club have booked the same stage, and the same speaker.",
    headlines: {sweep: "SIDDHANT SHIPS IT!", close: "SIDDHANT WINS IN THE Q&A!"},
    excuses: ["The projector had one job.", "Moving that to the Q&A."],
    taunts: ["Badges on, laptops open.", "Any questions so far?"]
  },
  wear: siddhantLanyards,
  strikes: {jab: "quadpunch", cross: "cross", kick: "m_alt1", uppercut: "uppercut_m", roundhouse: "crescent", finisher: "twirl", lowJab: "g_bodyjab",
    sweep: "sweep360_m", special1: "jabcross", special2: "hurricane", airPunch: "g_cross", airKick: "kick", grab: "jabelbow"},
  stance: {
    clip: "bxguard", pace: 1.2, lean: -.02, dip: .015, sway: [.07, .85],
    arms: superArms([1.2, .1, 1.95, .3], [.78, .42, 1.15, .9]), guard: superArms([1.45, -.1, 2.05, .6], [1.5, .12, 1.7, 1]),
    ouch: superArms([.9, .5, 1.9, .4], [1.1, .7, 1.2, 1]), hurt: [-.1, .16, .06]
  },
  style: [.23, .21, .034, .20, .15, .20],
  sound: {
    swing: hiss("bandpass", 2100, 800, .1, .3, 0, 0, 1.2).concat(tone("triangle", 990, 620, .05, .08)),
    hit: tone("square", 700, 350, .045, .12).concat(hiss("bandpass", 2600, 1700, .03, .35, .02, 0, 3)),
    heavy: tone("sine", 170, 62, .2, .6).concat(notes("triangle", [72, 79], .05, .12, .14)),
    block: hiss("bandpass", 1500, 1100, .05, .4, 0, 0, 4).concat(tone("square", 420, 390, .04, .08)),
    jump: tone("triangle", 380, 760, .12, .12), land: tone("sine", 130, 60, .1, .3), step: hiss("bandpass", 520, 260, .04, .12),
    // Lanyards slapped on, then two taps on the mic and a squeak of feedback.
    intro: hiss("bandpass", 600, 3600, .3, .3).concat(hiss("highpass", 5200, 2600, .05, .6, .3, -.3), tone("square", 1900, 800, .03, .16, .3, -.3), hiss("highpass", 5600, 2800, .05, .6, .42, .3), tone("square", 2200, 900, .03, .16, .42, .3)),
    mic: tone("sine", 165, 70, .13, .75).concat(tone("sine", 150, 62, .14, .8, .2), tone("sine", 2280, 2420, .4, .06, .36), tone("sine", 3420, 3500, .3, .03, .4)),
    slides: notes("triangle", [60, 64, 67, 72], .13, .42, .3).concat(notes("sine", [72, 76, 79, 84], .13, .5, .12, .02), hiss("bandpass", 500, 3000, .5, .2)),
    keys: siddhantKeys, artifact: hiss("bandpass", 380, 4200, .5, .42, 0, .3, 1.5).concat(tone("sawtooth", 180, 720, .45, .06), notes("sine", [84, 91], .06, .3, .12, .42)),
    crowd: hiss("bandpass", 850, 1500, 1.5, .5, 0, -.5, .7, .9).concat(hiss("bandpass", 1200, 2000, 1.4, .4, .1, .5, .8, .9)),
    count: notes("square", [67, 67, 67, 79], .26, .09, .13),
    boom: tone("sine", 105, 27, 1.35, 1).concat(tone("sawtooth", 82, 41, .7, .2), hiss("lowpass", 1500, 90, .8, .7), notes("triangle", [48, 60, 64, 67, 72], .02, 1, .16)),
    drop: tone("sine", 220, 60, .16, .8, .66).concat(hiss("bandpass", 900, 300, .1, .5, .66), tone("sine", 260, 90, .1, .35, .95), tone("sine", 2100, 2500, .5, .04, .74)),
    sting: notes("triangle", [67, 71, 74, 79], .1, .7, .26).concat(notes("sine", [79, 83, 86, 91], .1, .8, .12), hiss("bandpass", 1000, 1700, 1.3, .35, .1, 0, .7, .6)),
    bed: {every: .25, steps: [
      tone("sine", 110, 48, .16, .5).concat(tone("sawtooth", 65.4, 65.4, .2, .09)), hiss("highpass", 7000, 6000, .03, .12, 0, .3),
      hiss("bandpass", 1800, 1200, .07, .25, 0, -.1, 1).concat(tone("sawtooth", 98, 98, .18, .07)), hiss("highpass", 7000, 6000, .03, .12, 0, -.3)]}
  },
  super: {
    core: SIDDHANT_KEYNOTE.end,
    sky: [0x0b1430, 0x1b2b57, 0x3a4f86],
    motif: {
      count: 14, size: .3, colors: [...gdgColors, builderClay, builderCream],
      glyphs: [g => { g.beginPath(); g.moveTo(42, 14); g.lineTo(20, 32); g.lineTo(42, 50); g.stroke(); }, g => { g.beginPath(); g.moveTo(22, 14); g.lineTo(44, 32); g.lineTo(22, 50); g.stroke(); }, g => { g.beginPath(); g.moveTo(39, 12); g.lineTo(25, 52); g.stroke(); }],
      // Brackets turn on a tilted halo that opens with the build-up.
      path: (i, n, t, p) => { const a = i / n * Math.PI * 2 + t * 1.1, r = .75 + .45 * p; return [Math.cos(a) * r, 1.2 + Math.sin(a) * .95 * (.7 + .3 * p), -.45 + .25 * Math.sin(a + t), .8 + .3 * Math.sin(t * 5 + i * 1.7), Math.sin(t * 2 + i) * .2]; }
    },
    prop: {make: siddhantMic, at: [0, .02, .03]},
    set: SiddhantStageSet,
    rival: {arms: [[.5, .3, 1.9, .2], [1.35, .5, 2.2, .1]], body: {headS: .18, headF: -.08}, wave: {headT: [.12, .5]}},
    acts: [
      [
        {for: .95, clip: ["crescent_m", .75, 2.05], cam: "hero", cut: true, cue: "intro", turn: .2},
        {for: .75, arms: [[.95, -.18, 1.75, .8], [.95, -.12, 1.85, .8]], body: {headF: .1, spineF: -.06}, dip: .04, cam: "push", ring: 1.1, shake: .05, turn: .8, held: true, say: "Welcome to PCCE!"},
        {for: .9, arms: [[1.5, .35, 1.35, .5], [.35, .5, .9, .9]], body: {headF: -.28, headT: .1}, cam: "rise", held: true, toss: .62, spins: 2, turn: .75, cue: "mic"}
      ], [
        {for: 1, arms: [[1.32, .08, 2.12, .2], [1.75, 1.05, .25, 1]], body: {spineT: -.22, headT: -.25}, wave: {lShF: [.12, 1.4], rootY: [.012, 2.8]}, cam: "orbit", held: true, turn: .85, cue: "slides", ring: 1.5, say: "GDG brought the crowd. The Builder Club brought the demo."},
        {for: 1.05, arms: [[.68, .02, 1.12, .5], [.68, .02, 1.12, .5]], body: {headF: .24, spineF: .14}, wave: {rEl: [.16, 9], lEl: [.16, 9, .5], rShF: [.05, 9, .25], headT: [.06, 1.5]}, dip: .06, cam: "push", turn: .55, cue: "keys", cues: [[.3, "count"], [.62, "artifact"]], sign: "DEMO DAY IN 3… 2… 1…", spark: 10, sparkAt: 1.2},
        {for: 1, arms: [[2.85, .45, .25, .2], [2.7, .7, .2, 1]], body: {headF: -.3, spineF: -.14}, legs: {}, hop: .12, wave: {rShO: [.12, 3], lShO: [.14, 3, .3]}, cam: "crane", held: true, turn: .9, cue: "crowd", ring: 2, spark: 24, cheer: .9, flash: 5, shake: .08}
      ], [
        {for: .85, arms: [[1.62, .42, .06, 1], [-.2, .5, 1.3, .6]], body: {headF: -.14, headT: .15, spineT: .1}, cam: "hero", held: true, drop: true, turn: .7, cue: "drop", ring: 1.4, say: "Any questions?"},
        {for: 1.35, arms: [[1.05, -.3, 1.95, .9], [.15, .85, .35, 1]], body: {spineF: .62, chestF: .16, headF: .3}, dip: .05, wave: {spineF: [.03, 1.2]}, cam: "push", turn: .92, cue: "sting", cheer: 1.2, flash: 8, spark: 20, snap: .42}
      ]
    ]
  }
});
