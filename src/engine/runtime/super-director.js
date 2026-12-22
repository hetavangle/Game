/* Turns a fighter's super into four acts. The super class still owns Act III:
   its props, hit, damage and parry window. The kit describes the rest as beats:
   Act I opens, Act II builds, Act IV is the ending a parry skips.
   Everything here runs on the 60 Hz combat clock and is torn down in dispose(). */
const SUPER_SLOW = Object.freeze({rate: .35, seconds: .45});
const superSlowExtra = SUPER_SLOW.seconds * (1 / SUPER_SLOW.rate - 1);
const superActLength = act => act.reduce((sum, beat) => sum + beat.for, 0);

/** Start and end of each act for a super that lands its hit. */
function superPhases(kit) {
  const [open, build, finish] = kit.super.acts.map(superActLength), marks = [0, open, open + build];
  marks.push(marks[2] + kit.super.core + superSlowExtra);
  marks.push(marks[3] + finish);
  return marks;
}

// Camera moves around the fighter: eye x, y, z, then look x, y. x points at the rival.
const superShots = {
  hero: u => [.95 - .4 * u, .85, 3.75 - .2 * u, .05, 1.16],
  push: u => [.35, 1.4 - .1 * u, 4.6 - 1.15 * u, .05, 1.13],
  pull: u => [.2, 1.2 + .2 * u, 3.5 + 1.1 * u, .1, 1.13],
  orbit: u => [Math.sin(-.95 + 1.5 * u) * 3.7, 1.35, Math.cos(-.95 + 1.5 * u) * 3.7, 0, 1.12],
  counter: u => [Math.sin(.95 - 1.3 * u) * 3.7, 1.15, Math.cos(.95 - 1.3 * u) * 3.7, 0, 1.14],
  crane: u => [.35, 3 - 1.5 * u, 4.5 - .7 * u, .05, 1.05],
  rise: u => [.25, .5 + .75 * u, 3.7, .05, 1.2 - .05 * u],
  side: u => [2.2 - .35 * u, 1.2, 3.05, .05, 1.12],
  back: u => [-1.5 + .2 * u, 1.75, 3.6, .75, 1.08]
};

/** Overhead light, a pool on the floor and a tint over the whole arena. */
class SuperStage {
  constructor(d, color, sky) {
    this.d = d;
    this.root = new x();
    this.root.name = "super-stage";
    this.ink = showcaseInk(8, 64, g => {
      const fade = g.createLinearGradient(0, 0, 0, 64);
      fade.addColorStop(0, "rgba(255,255,255,.9)");
      fade.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = fade;
      g.fillRect(0, 0, 8, 64);
    });
    const light = map => new h({map, color, transparent: true, opacity: 0, blending: 2, depthWrite: false, side: 2, toneMapped: false});
    this.beam = light(this.ink);
    this.pool = light(Ct());
    const cone = new ie(1.05, 5.4, 28, 1, true);
    this.beams = [-1, 1].map(side => {
      const mesh = new C(cone, this.beam);
      mesh.position.set(side * .85, 2.62, -.55);
      mesh.rotation.z = -side * .3;
      this.root.add(mesh);
      return mesh;
    });
    const floor = new C(new ge(1.75, 32), this.pool);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = .025;
    this.root.add(floor);
    const [skyTop, skyMid, skyBottom] = sky;
    this.look = {skyTop, skyMid, skyBottom, fog: skyMid, sunColor: color, hemiSky: skyBottom, sun: 1.15, hemi: 1.05, exposure: .92};
    d.scene.add(this.root);
  }
  step(t, cx, power) {
    this.root.position.x = cx;
    this.root.visible = power > .01;
    this.beam.opacity = .17 * power * (.92 + .08 * Math.sin(t * 9));
    this.pool.opacity = .6 * power;
    this.beams.forEach((mesh, i) => { mesh.rotation.x = Math.sin(t * 1.3 + i * 2) * .06; });
    this.d.arena.setLook?.(power > .01 ? this.look : null, power * .82);
  }
  dispose() {
    this.root.removeFromParent();
    this.beams[0].geometry.dispose();
    this.root.children.at(-1).geometry.dispose();
    this.beam.dispose();
    this.pool.dispose();
    this.ink.dispose();
  }
}

/** The fighter's own sign: small drawn glyphs that follow the kit's `path`, then fly off on the hit. */
class SuperMotif {
  constructor(d, {glyphs, colors, count, size, path}) {
    this.path = path;
    this.size = size;
    this.root = new x();
    this.root.name = "super-motif";
    this.inks = glyphs.map(draw => showcaseInk(64, 64, g => {
      g.fillStyle = g.strokeStyle = "#fff";
      g.lineWidth = 6;
      g.lineCap = g.lineJoin = "round";
      g.textAlign = "center";
      g.textBaseline = "middle";
      draw(g);
    }));
    this.materials = colors.map((color, i) => new h({map: this.inks[i % this.inks.length], color, transparent: true, opacity: 0, depthWrite: false, side: 2, toneMapped: false}));
    this.plane = new S(1, 1);
    const total = N ? Math.ceil(count * .6) : count;
    this.items = Array.from({length: total}, (_, i) => {
      const mesh = new C(this.plane, this.materials[i % colors.length]);
      this.root.add(mesh);
      return mesh;
    });
    this.origin = new O();
    this.burstAt = null;
    d.scene.add(this.root);
  }
  step(t, cx, dir, power) {
    const age = this.burstAt === null ? 0 : t - this.burstAt, flying = age > 0 && age < .9;
    this.root.visible = flying || power > .01;
    if (!this.root.visible) return;
    const n = this.items.length, alpha = flying ? 1 - (age / .9) ** 2 : power;
    for (const material of this.materials) material.opacity = alpha;
    this.items.forEach((mesh, i) => {
      if (flying) {
        const a = i / n * Math.PI * 2 + i, out = (1.9 + i % 3 * .7) * age * (1 - .35 * age);
        mesh.position.set(this.origin.x + dir * (.5 * age + Math.cos(a) * out), Math.max(.12, this.origin.y + Math.sin(a) * out + 1.2 * age - 2.6 * age * age), .3 + Math.sin(a * 2) * .5 * age);
        mesh.rotation.set(age * 3, age * 4 + i, a + age * 6);
        mesh.scale.setScalar(this.size * (1.25 - .5 * age));
        return;
      }
      const [px, py, pz, scale = 1, roll = 0, yaw = 0] = this.path(i, n, t, power);
      mesh.position.set(cx + dir * px, py, pz);
      mesh.rotation.set(0, dir * yaw, dir * roll);
      mesh.scale.setScalar(Math.max(.001, this.size * scale * power));
    });
  }
  burst(t, at) {
    this.origin.copy(at);
    this.burstAt = t;
  }
  dispose() {
    this.root.removeFromParent();
    this.plane.dispose();
    for (const part of [...this.materials, ...this.inks]) part.dispose();
  }
}

function disposeTree(root) {
  root.removeFromParent();
  root.traverse(part => {
    part.geometry?.dispose();
    for (const material of [part.material].flat()) {
      material?.map?.dispose();
      material?.dispose();
    }
  });
}

/** Something held during Acts I, II and IV. It swings on a damped spring as the hand moves. */
class SuperProp {
  constructor(d, {make, hand = "r", at = [0, 0, 0]}) {
    this.hand = hand;
    this.at = at;
    this.root = new x();
    this.root.name = "super-prop";
    this.body = make();
    this.root.add(this.body);
    this.root.visible = false;
    this.grip = new O();
    this.last = new O();
    this.swing = this.spin = 0;
    this.clock = -1;
    this.loose = null;
    d.scene.add(this.root);
  }
  follow(rig, t, dir, {tilt = [0, 0, 0], toss = 0, spins = 0, age = 0, length = 1}) {
    rig.handWorld(this.hand, this.grip);
    const dt = Math.min(.05, Math.max(0, t - this.clock)), fresh = this.clock < 0;
    this.clock = t;
    if (dt > 0 && !fresh) {
      const pull = Math.max(-9, Math.min(9, (this.grip.x - this.last.x) / dt));
      for (let left = dt; left > 1e-6; left -= 1 / 120) {
        const step = Math.min(left, 1 / 120);
        this.spin += (-150 * this.swing - 13 * this.spin - pull * 9) * step;
        this.swing += this.spin * step;
      }
    }
    this.last.copy(this.grip);
    // A toss leaves the hand on an arc and is back when the beat ends.
    const u = toss ? L(age / length) : 0, air = 4 * u * (1 - u);
    this.root.position.set(this.grip.x + dir * this.at[0], this.grip.y + this.at[1] + toss * air, this.grip.z + this.at[2]);
    this.root.rotation.set(tilt[0], dir * tilt[1], dir * tilt[2] + Math.max(-.6, Math.min(.6, this.swing)) + dir * spins * Math.PI * 2 * skillEase(u));
  }
  /** Let go: it falls, bounces and stays on the floor. */
  fall(t, dir) {
    this.loose ??= {t, at: this.root.position.clone(), roll: this.root.rotation.z};
    const age = t - this.loose.t, spot = skillRicochet(this.loose.at, dir * .35, .1, .25, age, 13, .04);
    this.root.position.set(spot.x, spot.y, spot.z);
    this.root.rotation.set(0, 0, this.loose.roll + (dir * Math.PI / 2 - this.loose.roll) * skillEase(age / .5));
  }
  dispose() { disposeTree(this.root); }
}

// A short dip the other way, then a fast move that overshoots a little and settles.
function beatEase(age, snap) {
  const wind = Math.min(.09, snap * .3);
  return age < wind ? -.09 * Math.sin(Math.PI * age / wind) : skillSettle((age - wind) / snap, 5.2, 4.6);
}
function beatPose(id, beat, t, age) {
  const pose = F(V(t, id), F(superArms(...beat.arms), beat.body ?? {}));
  for (const [key, [amount, speed, phase = 0]] of Object.entries(beat.wave ?? {})) pose[key] += amount * Math.sin((age * speed + phase) * Math.PI * 2);
  return F(skillStance(pose, beat.shift ?? 0, beat.dip ?? 0, 0), beat.legs ?? {});
}

function directSuper(move, kit, before) {
  const {d} = move, spec = kit.super, caster = d.caster, id = caster.char.id, dir = caster.facing || 1;
  const core = {step: move.step, tryParry: move.tryParry, afterVisuals: move.afterVisuals, dispose: move.dispose, land: move.landSuperHit};
  const timeline = (acts, from) => {
    let at = from;
    return acts.flatMap((act, n) => act.map(beat => ({...beat, act: n, at, end: at += beat.for})));
  };
  const opening = timeline(spec.acts.slice(0, 2), 0), openEnd = opening.at(-1).end;
  const stage3D = new SuperStage(d, kit.color, spec.sky), motif = new SuperMotif(d, spec.motif);
  const prop = spec.prop && new SuperProp(d, spec.prop), set = spec.set && new spec.set(d), sound = new CueGroup(d.audio, .26);
  const own = new Set([stage3D.root, motif.root, prop?.root, set?.root]);
  // Act III builds its props with the move, so keep them out of the opening.
  const props = d.scene.children.filter(o => !own.has(o) && !before.has(o) && o.visible);
  const showProps = on => { for (const o of props) o.visible = on; };
  showProps(false);

  const eye = new O(), aim = new O(), point = new O(), up = new O(0, 1, 0);
  const readyYaw = dir * (Math.PI / 2 - .22), firstTf = move.casterTf, firstClip = move.casterClip;
  const portrait = Math.max(1, 1 + (1 - (d.cam.camera?.aspect ?? 1.7)) * .9);
  let home = caster.x, real = 0, stage = "open", slow = 0, beats = opening, beat = null, from = null, power = 0, fired = 0, bedAt = 0, bedStep = 0, endTf = null;

  function enter(next, t) {
    from = beat && !beat.clip ? move.casterPose : null;
    beat = next;
    fired = 0;
    if (next.ring) d.fx.shockwave?.(point.set(home, .04, 0), kit.color, .5, next.ring);
    if (next.spark) d.fx.particles?.emit(point.set(home, next.sparkAt ?? .15, .1), {count: N ? Math.ceil(next.spark / 2) : next.spark, speed: 3.4, color: kit.color, life: .7, size: .09, gravity: 1.5, drag: 1.3, dir: up, spread: .5});
    if (next.shake) d.cam.shake(next.shake, .25);
    if (next.cheer) d.arena.cheer?.(next.cheer);
    if (next.flash) d.arena.paparazzi?.(next.flash);
    if (next.say) d.speech("caster", next.say);
    if (next.reply) d.speech("target", next.reply);
    if (next.sign) d.popup(next.sign, point.set(home + dir * .1, 2.35, .3), caster.char.accent);
    if (next.cue) sound.play(kit.sound[next.cue]);
    d.cam.tilt?.(dir * (next.roll ?? 0));
    aimCamera(next, t);
    if (next.cut) d.cam.snap?.();
  }
  function aimCamera(b, t) {
    const u = L((t - b.at) / b.for), shot = superShots[b.cam] ?? superShots.push;
    const [ex, ey, ez, lx, ly] = shot(skillEase(u)), far = b.far ?? 1;
    d.cam.set(eye.set(home + dir * ex, ey, ez * far * portrait), aim.set(home + dir * lx, ly, 0), 8, 42);
  }
  function runBeat(t) {
    const next = beats.find(b => t < b.end) ?? beats.at(-1);
    if (next !== beat) enter(next, t);
    const age = t - beat.at, u = L(age / beat.for);
    // Extra sounds inside a beat: [seconds after it starts, cue].
    while (beat.cues && fired < beat.cues.length && age >= beat.cues[fired][0]) sound.play(kit.sound[beat.cues[fired++][1]]);
    if (beat.clip) {
      const [name, a, b] = beat.clip;
      move.casterClip = {name, time: a + (b - a) * u, fade: .12, open: beat.open};
      move.casterPose = null;
    } else {
      move.casterClip = null;
      const pose = beatPose(id, beat, t, age);
      move.casterPose = I(from ?? V(t, id), pose, beatEase(age, beat.snap ?? .3));
    }
    aimCamera(beat, t);
    return {age, u};
  }
  // `turn` is how far the fighter faces the camera: 0 looks at the rival, 1 straight out.
  function place(age, u, back) {
    const last = beats[beats.indexOf(beat) - 1], k = skillEase(age / .3), mix = (key, base = 0) => (last?.[key] ?? base) + ((beat[key] ?? base) - (last?.[key] ?? base)) * k;
    const turn = mix("turn", .5) * back, spin = (beat.spin ?? 0) * Math.PI * 2 * skillEase(u);
    move.casterTf = {x: home + dir * mix("dx") * back, y: (beat.hop ?? 0) * 4 * u * (1 - u), z: 0, yaw: readyYaw * (1 - turn) + dir * .12 * turn + dir * spin};
  }
  function bed(t, volume) {
    const {every, steps} = kit.sound.bed;
    if (t < bedAt) return;
    bedAt = Math.max(bedAt + every, t);
    sound.play(steps[bedStep++ % steps.length], volume);
  }

  function open(t) {
    const act = beat?.act ?? 0, {age, u} = runBeat(t), back = 1 - skillEase((t - openEnd + .28) / .28);
    place(age, u, back);
    d.target.state === "frozen" && move.settleTarget(1 / 60);
    const watch = skillEase((t - superActLength(spec.acts[0]) + .2) / .5), rival = spec.rival;
    move.targetPose = I(V(t, d.target.char.id), beatPose(d.target.char.id, rival, t, t), .35 + .65 * watch);
    const goal = act ? 1 : .55;
    power += (goal - power) * .07;
    stage3D.step(t, home, power * back);
    motif.step(t, home, dir, power * back);
    const actEnd = act ? openEnd : superActLength(spec.acts[0]), actStart = act ? superActLength(spec.acts[0]) : 0;
    set?.step(t, {act, cx: home, dir, into: t - actStart, left: actEnd - t});
    bed(t, act ? 1 : .55);
  }
  function finish(t) {
    const end = beats.at(-1).end, {age, u} = runBeat(t), back = 1 - skillEase((t - end + .4) / .4);
    place(age, u, back);
    const settle = 1 - skillEase((t - beats[0].at) / .4);
    move.casterTf.x += (endTf.x - home) * settle;
    move.casterTf.y += endTf.y * settle;
    move.casterTf.z = endTf.z * settle;
    move.casterPose &&= I(V(t, id), move.casterPose, back);
    move.targetPose = null;
    if (d.target.state !== "frozen") d.target.update(et(), home);
    power += ((back < 1 ? 0 : .75) - power) * .09;
    stage3D.step(t, home, power);
    motif.step(t, home, dir, power);
    if (back < 1) {
      // Hand the picture back to the fight camera without a jump.
      const gap = Math.abs(d.target.x - home), mid = (d.target.x + home) / 2, wide = Math.min(8.5, Math.max(4.4, 3.4 + gap * .85)) * portrait;
      d.cam.set(eye.lerp(point.set(mid, 1.55 + gap * .06, wide), 1 - back), aim.lerp(point.set(mid, 1, 0), 1 - back), 7, 42);
      d.cam.tilt?.(0);
    }
    if (t >= end) move.done = true;
  }
  function climax() {
    slow = SUPER_SLOW.seconds;
    sound.play(kit.sound.boom);
    d.audio.dipMusic?.(.03, 1.1);
    move.targetChest?.(point);
    motif.burst(real, point);
    d.fx.shockwave?.(point, kit.color, .5, 2.1, true);
    d.cam.punch?.(5, dir * .05);
  }

  move.poseRate = 26;
  move.longPlay = {mirrored: !!spec.mirrored};
  move.casterClip = null;
  d.audio.dipMusic?.(.07, superPhases(kit)[2]);
  // Guard pressed before the attack should not use up the only parry try.
  move.tryParry = function () { stage === "core" && core.tryParry.call(this); };
  move.landSuperHit = function (...args) {
    core.land.apply(this, args);
    if (!this.parried && !slow) climax();
  };
  move.step = function (dt) {
    if (this.done) return;
    real += dt / this.timeScale;
    if (stage === "open") {
      open(real);
      if (real < openEnd - 1e-6) return;
      stage = "core";
      this.longPlay = null;
      this.poseRate = undefined;
      this.casterTf = firstTf;
      this.casterClip = firstClip;
      this.casterPose = this.targetPose = null;
      d.cam.tilt?.(0);
      stage3D.step(real, home, 0);
      motif.step(real, home, dir, 0);
      showProps(true);
      if (set) set.root.visible = false;
      core.step.call(this, 1e-6);
      return;
    }
    if (stage === "core") {
      const hold = slow;
      core.step.call(this, dt);
      // A held pose still breathes.
      if (this.casterPose) {
        const breath = .014 * Math.sin(real * 3.1);
        this.casterPose = {...this.casterPose, chestF: this.casterPose.chestF + breath, rShF: this.casterPose.rShF - breath, lShF: this.casterPose.lShF - breath * 1.4};
      }
      if (hold > 0) slow = Math.max(1e-9, hold - dt);
      this.timeScale = slow > 1e-6 && !this.done ? SUPER_SLOW.rate : 1;
      if (this.parried) sound.stop();
      else if (!slow) bed(real, .45);
      motif.step(real, home, dir, 0);
      if (!this.done || this.parried) return;
      this.done = false;
      stage = "finish";
      this.poseRate = 20;
      this.longPlay = {mirrored: !!spec.mirrored};
      endTf = {y: 0, z: 0, ...this.casterTf};
      // Some supers carry the fighter forward.
      home = caster.x;
      endTf.x ??= home;
      beats = timeline([spec.acts[2]], real);
      beat = null;
      showProps(false);
      return;
    }
    finish(real);
  };
  move.afterVisuals = function () {
    if (stage === "core") core.afterVisuals?.call(this);
    if (!prop) return;
    prop.root.visible = stage !== "core" && (!!beat?.held || !!prop.loose);
    if (prop.loose || beat?.drop && real - beat.at > .22) prop.fall(real, dir);
    else if (prop.root.visible) prop.follow(d.casterRig, real, dir, {tilt: beat.tilt, toss: beat.toss, spins: beat.spins, age: real - beat.at, length: beat.for});
  };
  move.dispose = function () {
    sound.stop();
    d.cam.tilt?.(0);
    d.arena.setLook?.(null);
    for (const part of [stage3D, motif, prop]) part?.dispose();
    if (set) disposeTree(set.root);
    core.dispose.call(this);
  };
  return move;
}

/** `before` tells a super's own props apart from the arena, fighters and effects. */
function startDirectedSuper(d) {
  const id = d.caster.char.id, kit = fighterKits[id], before = new Set(d.scene.children), move = new superMoveRegistry[id](d);
  return kit?.super ? directSuper(move, kit, before) : move;
}
