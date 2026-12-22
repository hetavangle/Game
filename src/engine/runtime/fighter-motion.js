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

// Hit reactions fold a body forward, towards the attacker, before the push has
// carried it away. Draw the hurt fighter this far off so the two do not merge.
// As the real gap opens the extra room closes, so nobody slides back.
const hitRoomWanted = {knockdown: 1.2, ko: 1.2, hitstun: 1};
const drawnEdge = 6.7;
function hitRoom(battle, dt) {
  const shown = battle.hitRoomShown ??= [0, 0], fighters = battle.fighters;
  const [a, b] = fighters, gap = Math.abs(a.x - b.x);
  // Someone passing overhead needs no sideways room.
  const level = Math.max(0, 1 - Math.abs(a.y - b.y) / .9);
  const fighting = battle.phase === `fight` || battle.phase === `roundOver`;
  const goal = [0, 0];
  fighters.forEach((f, i) => {
    const need = fighting ? Math.max(0, (hitRoomWanted[f.state] ?? 0) - gap) * level : 0;
    if (!need) return;
    const other = fighters[1 - i];
    const away = f.x === other.x ? -f.facing : Math.sign(f.x - other.x);
    // Against the edge of the stage the attacker gives up the ground instead.
    const own = Math.min(need, Math.max(0, drawnEdge - away * f.x));
    goal[i] += away * own;
    goal[1 - i] -= away * (need - own);
  });
  for (const i of [0, 1]) {
    const rate = Math.abs(goal[i]) > Math.abs(shown[i]) ? 26 : 14;
    shown[i] += (goal[i] - shown[i]) * (1 - Math.exp(-dt * rate));
  }
  return shown;
}

// Fighter colours are picked for dark panels. Over the campus greenery they
// need lifting towards white to be readable.
function popupColor(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color ?? ``)) return color;
  const lift = at => Math.round(parseInt(color.slice(at, at + 2), 16) * .45 + 255 * .55);
  return `rgb(${lift(1)}, ${lift(3)}, ${lift(5)})`;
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
  undoBodyLag(rig);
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
