/* Extends a fighter's super to 10-12 seconds. The super itself still owns its
   hit, damage, parry window and props. Around it this adds a recorded flourish,
   a power-up, slow motion on the hit and a finishing pose. */
const LONG_SUPER = Object.freeze({slowRate: .35, slowFor: .45});
// Longer supers need less added, so all of them land between 10 and 12 seconds.
const longSuperLength = core => Math.max(10.4, Math.min(11.7, 10.4 + (core - 4.5) * .36));

// Arms as [shoulder forward, shoulder out, elbow, fist]; the rest are extras.
function superArms(right, left = right, extra = {}) {
  const [rShF, rShO, rEl, rHand] = right, [lShF, lShO, lEl, lHand] = left;
  return {rShF, rShO, rEl, rHand, lShF, lShO, lEl, lHand, ...extra};
}
const superFlex = [1.45, .95, 2.05, 1], superHip = [-.35, .62, 1.5, .8], superGuard = [1.05, .2, 1.75, 1],
  superSky = [2.95, .2, .1, .2], superDown = [.1, .28, .2, 1], superPoint = [1.6, .06, .06, .7], superWide = [1.35, 1.15, .25, .1];
// core: seconds the original super runs. clip: recorded move, from, to.
const longSuperStyles = {
  hetav: {core: 5, clip: ["twirl", .3, 2.1],
    charge: superArms([1.3, .1, 1.3, .3], undefined, {headF: .22}), burst: superArms(superSky, [1.2, .2, 1.4, .3], {headF: -.2}), finish: superArms(superPoint, superHip, {spineT: .2})},
  kenneth: {core: 5, clip: ["hurricane", .2, 1.75],
    charge: superArms([1.1, .7, 1.2, .1], undefined, {headF: -.18}), burst: superArms(superSky, undefined, {headF: -.38, spineF: -.12}), finish: superArms(superHip, undefined, {headF: -.1})},
  shade: {core: 5, clip: ["halo_kick", 0, .66], mirrored: true,
    charge: superArms([.5, .5, .6, .9], undefined, {headF: .34}), burst: superArms([.35, .95, .2, .1], undefined, {headF: -.2, spineF: -.14}), finish: superArms(superDown, [1.5, .1, 1.9, .5], {headF: .16, spineT: -.2})},
  abhishek: {core: 6, clip: ["palm_m", .3, 1.8],
    charge: superArms([1.15, -.12, 1.55, 0], undefined, {headF: .2}), burst: superArms(superWide, undefined, {headF: -.16, spineF: -.08}), finish: superArms([1.2, -.12, 1.6, 0], undefined, {headF: .3, spineF: .26})},
  aryan: {core: 7.75, clip: ["uppercut", .1, 1.2],
    charge: superArms([1.1, .1, 1.35, .2], undefined, {headF: .25}), burst: superArms(superFlex, superDown, {headF: -.12}), finish: superArms([2.75, .3, .35, 1], superHip, {headF: -.2})},
  tushar: {core: 5, clip: ["eightpunch", .2, 2.4],
    charge: superArms([1.75, .5, 2.2, .5], superHip, {headF: .1, headT: -.2}), burst: superArms(superPoint, superDown, {spineT: .3}), finish: superArms(superDown, [1.75, .5, 2.2, .5], {headF: -.12, headS: .12})},
  dwayne: {core: 5, clip: ["palm", .3, 1.8],
    charge: superArms([1.15, .12, 1.1, .3], undefined, {headF: .3, spineF: .16}), burst: superArms([1.5, .9, 1.3, 0], undefined, {headF: -.1}), finish: superArms(superGuard, [.75, -.1, 1.9, 1], {headF: .1, spineF: -.06})},
  dhruv_singer: {core: 5, clip: ["sweep360", .3, 2],
    charge: superArms([1.5, .15, 2.15, .8], superDown, {headF: .3}), burst: superArms([1.5, .15, 2.15, .8], [2.6, .7, .2, .1], {headF: -.32, spineF: -.14}), finish: superArms(superWide, undefined, {headF: .34, spineF: .3})},
  sarthak: {core: 5, clip: ["highkick", .1, 1.5],
    charge: superArms([1.25, .3, .95, 1], undefined, {headF: .1}), burst: superArms([1.25, .3, .55, 1], undefined, {spineF: .24, headF: -.14}), finish: superArms([1.7, .75, 2.1, .3], superHip, {headS: -.1})},
  nikhil: {core: 7.4, clip: ["kick", .1, 1.3],
    charge: superArms([1.45, .1, 1.95, .7], superHip, {headF: -.2}), burst: superArms(superFlex, undefined, {headF: -.14}), finish: superArms([1.35, .15, 1.5, .7], superHip, {headF: -.06})},
  ayush: {core: 5, clip: ["twirl", .3, 2.1],
    charge: superArms([.4, .75, 1.3, 0], undefined, {headS: .16}), burst: superArms([1.3, .75, 1.15, 0], undefined, {headF: -.16, spineF: -.08}), finish: superArms(superGuard, superDown, {headS: .14, spineT: .16})},
  deepam_schoolboy: {core: 5, clip: ["spinflip", .4, 2.6],
    charge: superArms([1.2, -.05, 1.35, .1], undefined, {headF: .3}), burst: superArms(superSky, superGuard, {headF: -.18}), finish: superArms([2.8, .2, .15, .7], superHip, {headF: -.12})},
  rishi: {core: 6, clip: ["cross", .05, .85],
    charge: superArms([1.2, .3, .9, .1], undefined, {headF: .2, spineF: .1}), burst: superArms([2.3, .35, .5, .1], superHip, {headF: -.2}), finish: superArms([1.4, .5, 1.6, .1], [1.4, .5, 1.6, .1], {headF: .08, spineF: -.06})},
  akash: {core: 7.4, clip: ["jab", .05, .95],
    charge: superArms([.7, .1, .45, 1], undefined, {headF: .16, spineF: .2}), burst: superArms(superSky, superDown, {headF: -.24}), finish: superArms([2.8, .3, .2, 1], undefined, {headF: -.34, spineF: -.1})},
  taksh: {core: 6.3, clip: ["hurricane", .2, 1.75],
    charge: superArms([.6, .25, .9, .1], [.9, .4, 1.1, .4], {spineF: .26, headF: -.1}), burst: superArms(superSky, superWide, {headF: -.26}), finish: superArms(superFlex, undefined, {headF: -.16})},
  shishir: {core: 6.5, clip: ["g_bigupper", .05, 1.1],
    charge: superArms([.35, .55, 1.2, 1], undefined, {headF: .2, spineF: .18}), burst: superArms(superFlex, undefined, {headF: -.2, spineF: -.1}), finish: superArms(superFlex, superHip, {headT: -.35, spineT: .16})},
  hrushikesh: {core: 8, clip: ["pushkick", .4, 1.5],
    charge: superArms([1.5, .1, 1.7, .6], superHip, {headF: .12}), burst: superArms([2.4, .2, .5, .7], superHip, {spineT: .2, headF: -.1}), finish: superArms(superGuard, [.75, -.1, 1.9, 1], {headF: -.12, spineF: -.08})},
  shaurya: {core: 5, clip: ["lowjab_m", .1, 1.5],
    charge: superArms([1.15, .1, 1.25, .1], undefined, {headF: .28, spineF: .1}), burst: superArms([1.6, .6, .5, 0], undefined, {headF: -.2}), finish: superArms(superPoint, superDown, {spineT: .24, headF: -.08})},
  siddhant: {core: 4.5, clip: ["spinflip", .4, 2.6],
    charge: superArms([1.2, .3, 1.35, .3], undefined, {headF: .22}), burst: superArms(superSky, [2.5, .7, .2, .1], {headF: -.34, spineF: -.1}), finish: superArms([2.75, .25, .1, .7], superHip, {headF: -.26})}
};

// Light around a charging fighter: two orbiting ribbons, a glow and sparks.
class SuperAura {
  constructor(d, color) {
    this.d = d;
    this.color = color;
    this.root = new x();
    this.root.name = "super-aura";
    this.ribbons = [0, 1].map(() => new SkillRibbon(this.root, color, .05, .3));
    this.glow = M(color, 3.1, 0);
    this.glow.renderOrder = -1;
    this.root.add(this.glow);
    this.point = new O();
    this.up = new O(0, 1, 0);
    this.sparkAt = 0;
    d.scene.add(this.root);
  }
  step(t, cx, power) {
    this.glow.position.set(cx, 1.05, -.45);
    this.glow.material.opacity = .42 * power * (.88 + .12 * Math.sin(t * 23));
    this.ribbons.forEach((ribbon, i) => {
      const a = t * 7.2 + i * Math.PI;
      ribbon.sample(t, power > .08 ? this.point.set(cx + Math.cos(a) * .66, 1.08 + .84 * Math.sin(t * 3.1 + i * Math.PI), Math.sin(a) * .66) : null);
    });
    if (power > .25 && t >= this.sparkAt) {
      this.sparkAt = t + .06;
      this.d.fx.particles?.emit(this.point.set(cx, .12, 0), {
        count: N ? 2 : 4, speed: 2.6, color: this.color, life: .62, size: .085,
        gravity: -1.5, drag: 1.1, dir: this.up, spread: .22, jitter: .42
      });
    }
  }
  ring(cx, size) {
    this.d.fx.shockwave?.(this.point.set(cx, .04, 0), this.color, .45, size);
  }
  dispose() {
    this.root.removeFromParent();
    for (const {mesh} of this.ribbons) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    this.glow.material.dispose();
  }
}

function longSuper(move, style, color, before) {
  const d = move.d, caster = d.caster, dir = caster.facing || 1, home = caster.x;
  const core = {step: move.step, tryParry: move.tryParry, afterVisuals: move.afterVisuals, dispose: move.dispose, land: move.landSuperHit};
  const total = longSuperLength(style.core);
  const slowExtra = LONG_SUPER.slowFor * (1 / LONG_SUPER.slowRate - 1);
  // Split what is left between the opening and the ending.
  const opening = (total - style.core - slowExtra) * .54;
  const flourish = opening * .56;
  const eye = new O(), aim = new O(), aura = new SuperAura(d, color);
  const ease = (t, a, b) => skillEase((t - a) / (b - a));
  // Fast attack with a small overshoot, so poses land instead of drifting.
  const strike = (t, a, b) => t <= a ? 0 : skillSettle((t - a) / (b - a), 5.2, 4.6);
  const readyYaw = dir * (Math.PI / 2 - .22), openYaw = dir * .62;
  const firstTf = move.casterTf, firstClip = move.casterClip;
  // Props are built with the move but belong to the attack, so hide them until then.
  const props = d.scene.children.filter(o => o !== aura.root && !before.has(o) && o.visible);
  const showProps = on => { for (const o of props) o.visible = on; };
  showProps(false);
  let clock = 0, real = 0, stage = "open", endAt = 0, slow = 0, endTf = null, last = 0;
  const stance = (t, pose, shift, dip) => skillStance(F(V(t, caster.char.id), pose), shift, dip, 0);
  const crossed = a => last < a && clock >= a;

  function open() {
    const t = clock, yawEnd = firstTf?.yaw ?? readyYaw;
    const turn = ease(t, 0, .3) * (1 - ease(t, opening - .3, opening));
    move.casterTf = {x: home, y: 0, z: 0, yaw: (t > opening * .7 ? yawEnd : readyYaw) * (1 - turn) + openYaw * turn};
    d.target.state === "frozen" && move.settleTarget(1 / 60);
    const watch = ease(t, flourish, opening);
    move.targetPose = F(V(t, d.target.char.id), {
      headF: .06 - .14 * watch, spineF: .1 - .16 * watch,
      lShF: 1 + .45 * watch, rShF: .9 + .4 * watch, lEl: 1.6, rEl: 1.6
    });
    if (t < flourish) {
      const [name, from, to] = style.clip;
      move.casterClip = {name, time: from + (to - from) * t / flourish, fade: .12};
      move.casterPose = null;
    } else {
      move.casterClip = null;
      const mid = flourish + (opening - flourish) * .5;
      const gather = stance(t, style.charge, 0, .1 + .012 * Math.sin(t * 38));
      const burst = stance(t, style.burst, .03, .02);
      move.casterPose = I(I(gather, burst, strike(t, mid, mid + .3)), V(t, caster.char.id), ease(t, opening - .2, opening));
      if (crossed(mid)) {
        aura.ring(home, 1.5);
        d.audio.whoosh?.();
        d.cam.shake(.09, .22);
      }
    }
    if (crossed(.02)) d.audio.whoosh?.();
    if (crossed(flourish)) {
      aura.ring(home, .9);
      d.audio.shimmer?.(.7);
    }
    aura.step(t, home, ease(t, flourish * .7, flourish + .15) * (1 - ease(t, opening - .18, opening)));
    const push = ease(t, flourish - .1, opening), orbit = dir * (1.5 - 1.9 * t / opening);
    d.cam.set(eye.set(home + orbit * (1 - .35 * push), 1.5 - .5 * push, 4.4 - .65 * push), aim.set(home + dir * .1, 1.1 + .22 * push, 0), 9, 42);
  }

  function finish() {
    const t = clock - endAt, length = Math.max(1.2, total - endAt), cx = endTf.x;
    const turn = ease(t, 0, .32) * (1 - ease(t, length - .5, length));
    const home2 = ease(t, 0, .4);
    move.casterClip = null;
    move.casterTf = {
      x: cx + (caster.x - cx) * home2, y: (endTf.y ?? 0) * (1 - home2), z: (endTf.z ?? 0) * (1 - home2),
      yaw: (t < length * .5 ? endTf.yaw : readyYaw) * (1 - turn) + dir * .42 * turn
    };
    const wind = stance(clock, style.charge, -.03, .13), pose = stance(clock, style.finish, .02, .015 + .01 * Math.sin(clock * 5));
    move.casterPose = I(I(V(clock, caster.char.id), wind, ease(t, .02, .3)), pose, strike(t, .34, .68));
    move.casterPose = I(move.casterPose, V(clock, caster.char.id), ease(t, length - .5, length - .05));
    move.targetPose = null;
    if (d.target.state !== "frozen") d.target.update(et(), caster.x);
    if (last - endAt < .36 && t >= .36) {
      aura.ring(caster.x, 1.7);
      d.audio.thud?.();
      d.cam.shake(.08, .2);
      d.arena.cheer?.(1);
    }
    aura.step(clock, caster.x, ease(t, .1, .4) * (1 - ease(t, length - .8, length - .3)));
    // Low hero shot, then back out to where the fight camera picks up.
    const out = ease(t, length - .75, length), gap = Math.abs(d.target.x - caster.x), mid = (d.target.x + caster.x) / 2;
    const near = caster.x + dir * (.95 - .7 * t / length), wide = Math.min(8.5, Math.max(4.4, 3.4 + gap * .85));
    d.cam.set(eye.set(near + (mid - near) * out, .95 + .6 * out, 3.7 + (wide - 3.7) * out),
      aim.set(caster.x + (mid - caster.x) * out, 1.32 - .32 * out, 0), 7, 42);
    if (t >= length) move.done = true;
  }

  move.longPlay = {mirrored: !!style.mirrored};
  move.casterClip = null;
  // A guard pressed during the power-up should not use up the only parry try.
  move.tryParry = function () { stage === "core" && core.tryParry.call(this); };
  move.landSuperHit = function (...args) {
    core.land.apply(this, args);
    if (!this.parried) slow = LONG_SUPER.slowFor;
  };
  move.step = function (dt) {
    if (this.done) return;
    last = clock;
    real += dt / this.timeScale;
    clock = real;
    if (stage === "open") {
      open();
      if (clock < opening) return;
      stage = "core";
      this.longPlay = null;
      this.casterTf = firstTf;
      this.casterClip = firstClip;
      this.casterPose = this.targetPose = null;
      showProps(true);
      return core.step.call(this, 1e-6);
    }
    if (stage === "core") {
      const hold = slow;
      core.step.call(this, dt);
      aura.step(clock, home, 0);
      if (hold > 0) slow = Math.max(0, hold - dt);
      this.timeScale = slow > 0 ? LONG_SUPER.slowRate : 1;
      if (!this.done || this.parried) return;
      this.done = false;
      this.timeScale = 1;
      stage = "finish";
      this.longPlay = {mirrored: !!style.mirrored};
      endAt = clock;
      endTf = {x: caster.x, y: 0, z: 0, yaw: readyYaw, ...this.casterTf};
      // The attack is over; nothing it left behind belongs in the last shot.
      showProps(false);
      return;
    }
    finish();
  };
  move.afterVisuals = function () { stage === "core" && core.afterVisuals?.call(this); };
  move.dispose = function () {
    aura.dispose();
    core.dispose.call(this);
  };
  return move;
}

// `before` tells a super's own props apart from the arena, fighters and effects.
function longSuperMove(d) {
  const id = d.caster.char.id, style = longSuperStyles[id], Move = superMoveRegistry[id];
  if (!style) return new Move(d);
  const before = new Set(d.scene.children);
  return longSuper(new Move(d), style, skillColors[id], before);
}
