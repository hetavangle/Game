/* Presentation only. Runs after a fighter has been posed and never touches
   position, hitboxes, timing or damage.
   - Every change of move starts from the pose on screen, then eases across.
   - Hits push the head and body the way the blow came.
   - Fighters keep their eyes on a rival who jumps. */
const motionEase = n => { const x = Math.max(0, Math.min(1, n)); return x * x * x * (x * (6 * x - 15) + 10); };
const motionSwap = name => /^Left/.test(name) ? name.replace("Left", "Right") : name.replace("Right", "Left");

function motionState(rig) {
  if (rig.motionState !== undefined) return rig.motionState;
  if (!rig.mixer || !rig.boneRest.length || !rig.j.Hips) return rig.motionState = null;
  const rests = new Map(rig.boneRest.map(({bone, q}) => [bone, q]));
  const bones = rig.boneRest.map(({bone, q}) => {
    // Bind-pose frame of the parent, so a pose can be mirrored left to right.
    const P = new Ve();
    for (let n = bone.parent; n && n !== rig.body; n = n.parent) P.premultiply(rests.get(n) ?? n.quaternion);
    return {bone, name: bone.name, rest: q.clone(), P, raw: q.clone(), shown: q.clone(), offset: new Ve(), twin: null};
  });
  for (const b of bones) b.twin = bones.find(o => o.name === motionSwap(b.name)) ?? b;
  return rig.motionState = {
    bones, hips: rig.j.Hips.bone, hipsRaw: new O(), hipsShown: new O(), hipsOffset: new O(),
    ready: false, posed: false, key: null, time: 0, mirror: false, left: 0, span: 0,
    q: new Ve(), r: new Ve(), v: new O(), hit: {x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0}, look: 0, lookGoal: 0, turn: new Ve(), euler: new je()
  };
}

// A cut, not a move: the next pose is shown as it is.
function resetMotion(rig) {
  const s = rig.motionState;
  if (s) s.ready = s.posed = false, s.left = 0;
}

// Call before a new pose is written: remember what is on screen, then hand the
// mixer back exactly the bones it wrote last time.
function beginMotion(rig) {
  const s = motionState(rig);
  if (!s || !s.posed) return;
  s.posed = false;
  for (const b of s.bones) { b.shown.copy(b.bone.quaternion); b.bone.quaternion.copy(b.raw); }
  s.hipsShown.copy(s.hips.position); s.hips.position.copy(s.hipsRaw);
}

// Call after the pose. `key` names the move, `span` is how long to ease.
function finishMotion(rig, key, time, loop, span, dt) {
  const s = motionState(rig);
  if (!s) return;
  const mirror = rig.body.scale.x < 0;
  const restarted = key === s.key && !loop && time < s.time - .02;
  for (const b of s.bones) b.raw.copy(b.bone.quaternion);
  s.hipsRaw.copy(s.hips.position);
  if (s.ready && (key !== s.key || restarted || mirror !== s.mirror)) {
    for (const b of s.bones) {
      const from = mirror === s.mirror ? s.q.copy(b.shown) : motionMirror(s, b);
      b.offset.copy(from).multiply(s.r.copy(b.raw).invert());
      if (b.offset.w < 0) b.offset.set(-b.offset.x, -b.offset.y, -b.offset.z, -b.offset.w);
    }
    s.hipsOffset.copy(s.hipsShown);
    if (mirror !== s.mirror) s.hipsOffset.x = 2 * rig.hipsRestPos.x - s.hipsOffset.x;
    s.hipsOffset.sub(s.hipsRaw);
    s.left = s.span = span;
  }
  s.key = key; s.time = time; s.mirror = mirror; s.ready = true; s.posed = true;
  if (s.left > 0) {
    const k = motionEase(s.left / s.span);
    for (const b of s.bones) b.bone.quaternion.premultiply(s.q.identity().slerp(b.offset, k));
    s.hips.position.addScaledVector(s.hipsOffset, k);
    s.left -= dt;
  }
  motionAccents(rig, s, dt);
}

// The same pose seen in a mirror: swap sides and flip across the body.
function motionMirror(s, b) {
  const t = b.twin;
  s.q.copy(t.P).multiply(t.shown).multiply(s.r.copy(t.rest).invert()).multiply(s.r.copy(t.P).invert());
  s.q.set(s.q.x, -s.q.y, -s.q.z, s.q.w);
  return s.q.premultiply(s.r.copy(b.P).invert()).multiply(b.P).multiply(b.rest);
}

function motionAccents(rig, s, dt) {
  const h = s.hit, step = Math.min(dt, 1 / 30);
  for (const [p, v] of [["x", "vx"], ["y", "vy"], ["z", "vz"]]) {
    h[v] += (-170 * h[p] - 17 * h[v]) * step;
    h[p] += h[v] * step;
  }
  s.look += (s.lookGoal - s.look) * (1 - Math.exp(-dt * 9));
  if (Math.abs(h.x) + Math.abs(h.y) + Math.abs(h.z) + Math.abs(s.look) < .002) return;
  for (const [name, share, look] of [["Spine", .35, 0], ["Spine1", .35, 0], ["Neck", .35, .4], ["Head", .55, .6]]) {
    const joint = rig.j[name];
    if (!joint) continue;
    s.turn.setFromEuler(s.euler.set(h.x * share - s.look * look, h.y * share, h.z * share, "XYZ"));
    joint.bone.quaternion.premultiply(s.q.copy(joint.Pinv).multiply(s.turn).multiply(joint.P));
  }
}

// Low blows fold the body, high ones snap the head back, uppercuts lift the chin.
function pushMotion(rig, height, moveId, force, blocked) {
  const s = motionState(rig);
  if (!s) return;
  const h = s.hit, k = Math.min(1.5, .55 + force / 14) * (blocked ? .35 : 1);
  const side = (s.side = -(s.side ?? 1));
  if (height === "low" || /body|low|sweep|knee/i.test(moveId)) { h.vx += 9 * k; h.vz += side * 1.5 * k; }
  else if (/upper/i.test(moveId)) h.vx -= 13 * k;
  else { h.vx -= 7 * k; h.vy += side * 9 * k; h.vz += side * 3 * k; }
}

function lookMotion(rig, dx, dy) {
  const s = motionState(rig);
  if (s) s.lookGoal = Math.max(-.2, Math.min(.5, Math.atan2(dy, Math.max(.8, Math.abs(dx))) * .6));
}

// A super sets its own facing. Ease into it instead of snapping round.
function easeFacing(rig, yaw, dt) {
  const s = motionState(rig);
  if (!s) return yaw;
  if (!s.free) { s.free = true; s.yawOff = fp(rig.yaw - yaw); s.yawLeft = .2; }
  s.yawLeft = Math.max(0, s.yawLeft - dt);
  return yaw + s.yawOff * motionEase(s.yawLeft / .2);
}

// Sparks in the fighter's own colour, and dust kicked up under the target.
function superImpactBurst(fx, target, accent) {
  const at = new O(target.x, target.y + 1.2, .15), color = new Xe(accent).getHex();
  fx.particles?.emit(at, {count: N ? 22 : 46, speed: 6.5, color, life: .5, size: .11, gravity: 6, drag: 1.6});
  fx.particles?.emit(at, {count: N ? 8 : 16, speed: 3.2, color: 0xffffff, life: .3, size: .16, gravity: 1, drag: 2.4});
  fx.dust?.(at.set(target.x, .05, .1), 1.1);
}
