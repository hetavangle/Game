/* Presentation only. Combat still runs at 60 Hz on the real fighter values;
   these helpers decide what is drawn between two of its steps. */
const drawnFields = ["x", "y", "stateFrames", "walkDistance"];
// Anything faster than this per step is a reset or teleport, not movement.
const drawnJump = .6;

function recordFighterStep(battle) {
  battle.fighters.forEach((f, i) => {
    const last = (battle.lastStep ??= [{}, {}])[i];
    for (const key of drawnFields) last[key] = f[key];
    last.state = f.state;
    last.attack = f.attack;
    last.frame = f.attack?.frame ?? 0;
  });
}
// Put the in-between values on the fighters and return a function that takes
// them off again. Nothing that decides a fight may run between the two.
function showFighterStep(battle, amount) {
  if (!battle.lastStep || battle.isGuest || !(amount < 1)) return () => {};
  const mix = (from, to) => from + (to - from) * Math.max(0, amount);
  const real = battle.fighters.map((f, i) => {
    const last = battle.lastStep[i], attack = f.attack;
    const saved = {f, attack, frame: attack?.frame};
    for (const key of drawnFields) saved[key] = f[key];
    if (Math.abs(f.x - last.x) < drawnJump && Math.abs(f.y - last.y) < drawnJump) {
      f.x = mix(last.x, f.x);
      f.y = mix(last.y, f.y);
    }
    if (f.walkDistance >= last.walkDistance) f.walkDistance = mix(last.walkDistance, f.walkDistance);
    if (f.state === last.state && f.stateFrames >= last.stateFrames) f.stateFrames = mix(last.stateFrames, f.stateFrames);
    if (attack && attack === last.attack && attack.frame >= last.frame) attack.frame = mix(last.frame, attack.frame);
    return saved;
  });
  return () => {
    for (const {f, attack, frame, ...values} of real) {
      Object.assign(f, values);
      if (attack) attack.frame = frame;
    }
  };
}

// Switching between a recorded clip and a computed pose, or restarting the
// same clip, has no crossfade. Carry over the difference from the pose last
// drawn and let it fade, so the new pose still plays on time.
function undoRigBlend(rig) {
  const blend = rig.motionBlend;
  if (!blend?.applied) return;
  blend.applied = false;
  for (const p of blend.parts) p.bone.quaternion.copy(p.raw);
  if (blend.hips) blend.hips.position.copy(blend.hipsRaw);
}
function restoreRigPose(rig) {
  undoRigBlend(rig);
  restoreLocalStrikeRig(rig);
}
function rigPoseChanged(last, next) {
  if (last.kind !== next.kind) return true;
  return next.kind === "clip" && last.name === next.name && !next.loop && next.time < last.time - .08;
}
function blendRigPose(rig, next, seconds, dt, enabled) {
  if (!rig.boneRest) return;
  let blend = rig.motionBlend;
  if (!blend) {
    const hips = rig.j?.Hips?.bone;
    blend = rig.motionBlend = {
      applied: false, left: 0, length: 1, last: null, hips,
      hipsRaw: hips?.position.clone(), hipsShown: hips?.position.clone(), hipsOffset: hips?.position.clone(),
      parts: rig.boneRest.map(({bone}) => ({
        bone, raw: bone.quaternion.clone(), shown: bone.quaternion.clone(), offset: bone.quaternion.clone()
      }))
    };
  }
  const {parts, hips, last} = blend;
  // A mirrored body cannot share bone rotations with an unmirrored one.
  if (!enabled || !last || last.mirror !== next.mirror) blend.left = 0;
  else if (rigPoseChanged(last, next)) {
    blend.left = blend.length = seconds;
    for (const p of parts) {
      p.offset.copy(p.bone.quaternion).invert().premultiply(p.shown);
      if (p.offset.w < 0) p.offset.set(-p.offset.x, -p.offset.y, -p.offset.z, -p.offset.w);
    }
    if (hips) blend.hipsOffset.copy(blend.hipsShown).sub(hips.position);
  } else blend.left = Math.max(0, blend.left - dt);
  blend.last = next;
  const u = blend.left / blend.length, weight = u * u * (3 - 2 * u);
  blend.applied = weight > 0;
  for (const p of parts) {
    p.raw.copy(p.bone.quaternion);
    if (weight > 0) {
      p.shown.identity().slerp(p.offset, weight).multiply(p.raw);
      p.bone.quaternion.copy(p.shown);
    } else p.shown.copy(p.raw);
  }
  if (hips) {
    blend.hipsRaw.copy(hips.position);
    if (weight > 0) hips.position.addScaledVector(blend.hipsOffset, weight);
    blend.hipsShown.copy(hips.position);
  }
}
