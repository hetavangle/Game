/* Weight, dust, footsteps and body lag, read from the fight once per drawn frame.
   Presentation only: apart from the hit-stop table, nothing here is seen by combat. */
const heavyMoves = new Set(["uppercut", "roundhouse", "finisher", "sweep"]);
const specialMoves = new Set(["special1", "special2"]);

// Frames both fighters freeze on contact. Host and guest read the same hit event, so they agree.
function hitStopFrames({moveId, blocked, grab, knockdown, ko}) {
  const special = specialMoves.has(moveId), heavy = heavyMoves.has(moveId);
  if (grab === "break") return 6;
  if (blocked) return special ? 5 : heavy ? 4 : 3;
  return ko ? 12 : special ? 9 : knockdown ? 9 : heavy ? 7 : 5;
}

/** Critically slow spring that trails a moving value. Substeps keep it the same at any frame rate. */
function trailSpring(s, goal, dt, stiff = 190, damp = 17) {
  for (let left = Math.min(dt, .1); left > 1e-6; left -= 1 / 120) {
    const h = Math.min(left, 1 / 120);
    s.v += (stiff * (goal - s.x) - damp * s.v) * h;
    s.x += s.v * h;
  }
  return s.x;
}

function undoBodyLag(rig) {
  const lag = rig.bodyLag;
  if (!lag?.applied) return;
  lag.applied = false;
  for (const part of lag.parts) part.bone.quaternion.copy(part.saved);
  if (lag.hips) lag.hips.position.y = lag.hipsY;
}
/** The chest trails the hips, the head trails the chest and the hands trail both. Landings compress the legs. */
function poseBodyLag(rig, dt, facing) {
  if (!rig.j?.Spine1 || !rig.fromEuler) return;
  const lag = rig.bodyLag ??= {
    applied: false, at: rig.root.position.x, pace: {x: 0, v: 0}, neck: {x: 0, v: 0}, dip: {x: 0, v: 0}, hips: rig.j.Hips?.bone, hipsY: 0,
    parts: [["Spine1", 1, 0], ["Head", 0, 1], ["LeftForeArm", .7, .5], ["RightForeArm", .7, .5]].filter(([key]) => rig.j[key])
      .map(([key, chest, neck]) => ({bone: rig.j[key].bone, saved: rig.j[key].bone.quaternion.clone(), chest, neck}))
  };
  const moved = rig.root.position.x - lag.at;
  lag.at = rig.root.position.x;
  if (!(dt > 0)) return;
  const speed = Math.abs(moved) > .6 ? 0 : Math.max(-7, Math.min(7, moved / dt)) * facing;
  const chest = Math.max(-.2, Math.min(.2, (trailSpring(lag.pace, speed, dt) - speed) * .034));
  const neck = Math.max(-.16, Math.min(.16, (trailSpring(lag.neck, chest, dt, 120, 11) - chest) * 1.4));
  const dip = Math.max(-.09, trailSpring(lag.dip, 0, dt, 260, 19));
  for (const part of lag.parts) {
    part.saved.copy(part.bone.quaternion);
    part.bone.quaternion.multiply(rig.fromEuler(chest * part.chest + neck * part.neck, 0, 0));
  }
  if (lag.hips) {
    lag.hipsY = lag.hips.position.y;
    lag.hips.position.y += dip / Math.max(.01, rig.scale);
  }
  lag.applied = true;
}

// A sole may touch the floor but never sink into it.
const soleHeight = .035;
function groundFeet(rig, point) {
  let low = soleHeight;
  for (const foot of rig.soles ??= [cm(rig.model, "LeftToeBase"), cm(rig.model, "RightToeBase")].filter(Boolean)) low = Math.min(low, foot.getWorldPosition(point).y);
  if (low < soleHeight) rig.root.position.y += Math.min(.25, soleHeight - low);
}

const feelStride = .55, feelLying = new Set(["knockdown", "ko", "getup"]);
function feelFight(battle, dt) {
  const {audio, fx} = battle.ctx, fighting = battle.phase === "fight" || battle.phase === "roundOver" || battle.phase === "ko";
  battle.fighters.forEach((f, i) => {
    const last = (battle.feel ??= [{}, {}])[i], rig = battle.rigs[i], id = f.char.id, pan = Math.max(-.7, Math.min(.7, f.x / 6));
    const attack = f.attack, move = attack?.def.id, step = Math.floor(f.walkDistance / feelStride);
    if (fighting) {
      // A guest rebuilds the attack object on every snapshot, so compare its move and frame.
      if (attack && move !== "landing" && (last.move !== move || attack.frame < last.frame)) fighterCue(audio, id, "swing", specialMoves.has(move) ? 1.15 : heavyMoves.has(move) ? 1 : .75, pan);
      if (f.state === "walk" && last.state === "walk" && step !== last.step) fighterCue(audio, id, "step", .8, pan);
      if (f.state === "jump" && last.state && last.state !== "jump") {
        fighterCue(audio, id, "jump", 1, pan);
        fx.dust?.(battle.tmp2.set(f.x, .05, 0), .5);
      }
      if (f.grounded && last.grounded === false && !feelLying.has(f.state)) {
        fighterCue(audio, id, "land", 1, pan);
        fx.dust?.(battle.tmp2.set(f.x, .05, 0), .65);
        if (rig.bodyLag) rig.bodyLag.dip.v = -1.5;
      }
      if (feelLying.has(f.state) && last.vy < -1 && f.vy > .2) {
        audio.thud();
        fx.dust?.(battle.tmp2.set(f.x, .05, 0), 1.35);
        fx.shockwave?.(battle.tmp2.set(f.x, .03, 0), 0xd9c7a3, .3, .75);
        battle.ctx.cam.shake(.1, .16);
      }
    }
    Object.assign(last, {state: f.state, grounded: f.grounded, vy: f.vy, step, move, frame: attack?.frame ?? 0});
    if (!fighting) return void (rig.bodyLag && (rig.bodyLag.at = rig.root.position.x));
    poseBodyLag(rig, dt, f.facing);
    if (f.grounded && f.y <= 0 && !feelLying.has(f.state) && rig.model) groundFeet(rig, battle.tmp2);
  });
}

/** The fighter's own impact layer, plus a camera kick that grows with the hit. */
function feelHit(battle, e) {
  const {audio, cam} = battle.ctx, id = e.attacker.char.id, pan = Math.max(-.7, Math.min(.7, e.x / 6));
  if (e.blocked) return fighterCue(audio, e.defender.char.id, "block", 1, pan);
  const heavy = heavyMoves.has(e.moveId) || specialMoves.has(e.moveId) || e.knockdown;
  fighterCue(audio, id, heavy ? "heavy" : "hit", 1, pan);
  if (heavy) cam.punch(e.ko ? 5 : e.knockdown ? 3.2 : 2, e.attacker.facing * (e.knockdown ? .03 : .015));
}
