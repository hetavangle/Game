// Animation helpers use the local clock of the move. A beat has a short
// attack and a longer release, with zero velocity at either end.
function skillEase(u) {
  u = L(u);
  return u * u * (3 - 2 * u);
}
function skillBeat(t, peak, attack, release) {
  return skillEase(1 - Math.abs(t - peak) / (t < peak ? attack : release));
}

// Underdamped spring impulse for recoil, button rebound, lid taps, and gyro recovery.
function skillSpring(age, freq = 24, damping = 8) {
  return age <= 0 ? 0 : Math.exp(-damping * age) * Math.sin(freq * age);
}

// Underdamped step response for props/UI that snap in and settle with subtle overshoot.
function skillSettle(age, freq = 18, damping = 7.5) {
  if (age <= 0) return 0;
  const decay = Math.exp(-damping * age);
  return 1 - decay * (Math.cos(freq * age) + (damping / Math.max(.001, freq)) * Math.sin(freq * age));
}

// Exact analytical ballistic arc: leaves `from` at u=0, hits exact `to` at u=1 under `gravity`.
function skillBallistic(from, to, duration, u, gravity = 9.8) {
  const dur = Math.max(.001, duration);
  const t = L(u) * dur;
  const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
  const vx = dx / dur, vz = dz / dur;
  const vy0 = (dy + .5 * gravity * dur * dur) / dur;
  return {
    x: from.x + vx * t,
    y: from.y + vy0 * t - .5 * gravity * t * t,
    z: from.z + vz * t,
    vx,
    vy: vy0 - gravity * t,
    vz
  };
}

// Post-impact rigid-body ricochet with air drag, gravity, and a damped floor bounce.
function skillRicochet(origin, vx, vy, vz, age, gravity = 11.5, floorY = .08, bounce = .34, drag = 1.6) {
  if (age <= 0) return {x: origin.x, y: origin.y, z: origin.z, vx, vy, vz, bounced: false, impactAge: 0};
  const damp = k => drag > .001 ? (1 - Math.exp(-drag * k)) / drag : k;
  const h = damp(age);
  let y = origin.y + vy * h - .5 * gravity * age * age;
  let curVx = vx * Math.exp(-drag * age);
  let curVz = vz * Math.exp(-drag * age);
  let curVy = vy - gravity * age;
  let bounced = false, impactAge = 0;
  if (y < floorY) {
    // Solve approximate first floor contact time from free-fall quadratic.
    const disc = Math.max(0, vy * vy + 2 * gravity * Math.max(0, origin.y - floorY));
    const hitT = Math.max(0, (vy + Math.sqrt(disc)) / Math.max(.001, gravity));
    if (age > hitT) {
      bounced = true;
      impactAge = age - hitT;
      // Slide starts at the remaining horizontal speed, not launch speed.
      const slide = damp(hitT) + .62 * Math.exp(-drag * hitT) * damp(impactAge * 2.2) / 2.2;
      const hitVy = Math.abs(vy - gravity * hitT) * bounce;
      const y2 = floorY + hitVy * impactAge - .5 * gravity * impactAge * impactAge;
      y = Math.max(floorY, y2);
      curVy = y2 <= floorY ? 0 : hitVy - gravity * impactAge;
      curVx = vx * Math.exp(-drag * hitT - drag * 2.2 * impactAge) * .62;
      curVz = vz * Math.exp(-drag * hitT - drag * 2.2 * impactAge) * .62;
      return {
        x: origin.x + vx * slide,
        y,
        z: origin.z + vz * slide,
        vx: curVx,
        vy: curVy,
        vz: curVz,
        bounced,
        impactAge
      };
    }
  }
  return {
    x: origin.x + vx * h,
    y: Math.max(floorY, y),
    z: origin.z + vz * h,
    vx: curVx,
    vy: curVy,
    vz: curVz,
    bounced,
    impactAge
  };
}

function skillContactPitch(shot, gravity) {
  const end = skillBallistic(shot.from, shot.to, shot.flight, 1, gravity);
  return Math.atan2(end.vy, Math.max(.4, Math.abs(end.vx)));
}

// Integrate angular speed after contact. Starting at the terminal flight
// angles keeps a tumbling prop continuous even on a skipped render frame.
function skillTumble(node, hit, age, dir, tilt, yaw, roll, spin) {
  const time = hit.bounced
    ? age - hit.impactAge + (1 - Math.exp(-4 * hit.impactAge)) / 4
    : age;
  node.rotation.set(tilt + time * 3.4,
    dir * (yaw + time * 4.1), dir * (roll - time * spin));
}

// Keep both soles planted while the pelvis moves over the lead or rear foot.
// B is the same two-leg IK solver used by V, the fighter's guard pose.
function skillStance(pose, shift, dip, twist) {
  const height = pose.rootY - dip;
  Object.assign(pose, B(height, .24 - shift, -.26 - shift));
  pose.rootZ += shift;
  pose.rootY = height;
  pose.hipsT += twist;
  pose.chestT += twist * .45;
  return pose;
}

// Flinch on the early contacts only. The combat simulation owns the final
// hit, shield, knockout and parry. Never change the defender's world position.
function skillBrace(t, id, shots, clock = 1) {
  let impact = 0, turn = 0, brace = 0, head = 0, settle = 0;
  for (let i = 0; i < shots.length; i++) {
    const shot = shots[i];
    const age = (t - ((shot.at ?? shot.launch) + (shot.flight ?? shot.fly))) / clock;
    brace += skillBeat(age, -.08, .34, .15);
    if (i === shots.length - 1 || age < 0) continue;
    const hit = skillBeat(age, .055, .055, .31);
    impact += hit;
    // Chest takes the contact first. Head follows, then knees catch the weight.
    head += skillBeat(age, .103, .082, .27);
    settle += skillBeat(age, .225, .14, .25);
    turn += i % 2 ? -hit : hit;
  }
  const p = I(V(t, id), Kl(t, id), skillEase(t / (.48 * clock)));
  p.spineF += .15 * brace - .32 * impact;
  p.spineT += .32 * turn;
  p.headF += .16 * brace - .27 * head + .07 * settle;
  p.headS -= .18 * turn;
  p.lShF += .41 * brace - .24 * impact;
  p.rShF += .37 * brace - .24 * impact;
  p.lShO += .25 * impact;
  p.rShO += .25 * impact;
  p.spineF += .095 * settle;
  return skillStance(p, -.084 * impact - .025 * settle, .04 * brace + .055 * settle, .12 * turn);
}

// One indexed strip per moving object. History is in world space, so the
// tapered tail follows the actual animated path even on a mirrored attack.
class SkillRibbon {
  constructor(parent, color, width, lifetime) {
    this.width = width;
    this.lifetime = lifetime;
    const count = 16, indices = [];
    this.history = Array.from({length: count}, () => new O());
    this.times = new Float64Array(count);
    this.length = 0;
    this.lastNx = 0;
    this.lastNy = 1;
    this.position = new Ee(new Float32Array(count * 6), 3);
    this.tint = new Ee(new Float32Array(count * 8), 4);
    const geometry = new we();
    geometry.setAttribute("position", this.position);
    geometry.setAttribute("color", this.tint);
    for (let i = 2; i < count * 2; i += 2) indices.push(i - 2, i - 1, i, i, i - 1, i + 1);
    geometry.setIndex(indices);
    this.mesh = new C(geometry, new h({
      color, side: 2, vertexColors: true, transparent: true,
      depthWrite: false, toneMapped: false
    }));
    this.mesh.name = "skill-ribbon";
    this.mesh.visible = false;
    this.mesh.frustumCulled = false;
    parent.add(this.mesh);
  }
  clear() {
    this.length = 0;
    this.mesh.visible = false;
  }
  sample(t, point) {
    const {history, times, lifetime, mesh} = this;
    if (this.length && t < times[0]) this.clear();
    while (this.length && t - times[this.length - 1] > lifetime) this.length--;
    if (point) {
      if (!this.length || t - times[0] >= lifetime / (history.length - 1)) {
        this.length = Math.min(history.length, this.length + 1);
        for (let i = this.length - 1; i > 0; i--) {
          history[i].copy(history[i - 1]);
          times[i] = times[i - 1];
        }
        times[0] = t;
      }
      history[0].copy(point);
    }
    mesh.visible = this.length > 1;
    if (!mesh.visible) return;
    for (let i = 0; i < this.length; i++) {
      const i0 = Math.max(0, i - 1), i1 = Math.min(this.length - 1, i + 1);
      const a = history[i0], b = history[i1];
      const dx = a.x - b.x, dy = a.y - b.y, p = history[i];
      const span = Math.hypot(dx, dy);
      let nx = this.lastNx, ny = this.lastNy;
      if (span > .006) {
        nx = -dy / span;
        ny = dx / span;
        if (i === 0) {
          this.lastNx = nx;
          this.lastNy = ny;
        }
      }
      const spanDt = Math.max(.008, times[i0] - times[i1]);
      const speedBoost = .78 + Math.min(.46, (span / spanDt) * .055);
      const life = 1 - (t - times[i]) / lifetime;
      const radius = this.width * life * speedBoost;
      this.position.setXYZ(i * 2, p.x + nx * radius, p.y + ny * radius, p.z);
      this.position.setXYZ(i * 2 + 1, p.x - nx * radius, p.y - ny * radius, p.z);
      const alpha = i === this.length - 1 ? 0 : .68 * life * life;
      this.tint.setXYZW(i * 2, 1, 1, 1, alpha);
      this.tint.setXYZW(i * 2 + 1, 1, 1, 1, alpha * .16);
    }
    mesh.geometry.setDrawRange(0, (this.length - 1) * 6);
    this.position.needsUpdate = this.tint.needsUpdate = true;
  }
}

const skillColors = {
  deepam_schoolboy: 0xffd16b, shade: 0x60ddff, hetav: 0x54fcdf,
  kenneth: 0x6affcc, abhishek: 0xffab59, aryan: 0xff9260,
  tushar: 0xffdb73, dwayne: 0x70fb8e, dhruv_singer: 0xdca1ff,
  nikhil: 0xffb669, ayush: 0xff7270, sarthak: 0x67d9c5, rishi: 0xf7bd60, akash: 0xdb6a75, taksh: 0x479c83, shishir: 0xb67c64, hrushikesh: 0xbb8066, shaurya: 0xe0a971, siddhant: 0x4c8bf5, dhiraj: 0xe2473f
};

// Sample after the rig's clip has advanced. Only allocate when a fighter
// uses a special. The two strips are reused for the rest of the match.
function trackSpecial(battle, fighter, rig) {
  const attack = fighter.attack, id = attack?.def.id;
  const active = battle.phase === "fight" && (id === "special1" || id === "special2");
  let pair = rig.skillTrails;
  if (!active) {
    if (pair?.attack) {
      pair.attack = null;
      pair.left.clear();
      pair.right.clear();
    }
    return;
  }
  const color = skillColors[fighter.char.id];
  if (!color || !rig.j) return;
  if (!pair) {
    const root = new x();
    battle.ctx.scene.add(root);
    pair = rig.skillTrails = {
      root, pos: new O(), left: new SkillRibbon(root, color, .061, .125),
      right: new SkillRibbon(root, color, .061, .125)
    };
  }
  if (attack !== pair.attack) {
    pair.left.clear();
    pair.right.clear();
    pair.attack = attack;
  }
  const time = attack.frame * st;
  const show = attack.frame <= attack.def.startup + attack.def.active + 3;
  const joint = fighter.char.id === "shade"
    ? (id === "special1" ? "ForeArm" : "Leg")
    : (id === "special1" ? "Hand" : "Foot");
  pair.left.sample(time, !show ? null : joint === "Hand" ? rig.handWorld("l", pair.pos) : rig.j["Left" + joint].bone.getWorldPosition(pair.pos));
  pair.right.sample(time, !show ? null : joint === "Hand" ? rig.handWorld("r", pair.pos) : rig.j["Right" + joint].bone.getWorldPosition(pair.pos));
}

function disposeSpecialTrails(rig) {
  const pair = rig.skillTrails;
  if (!pair) return;
  pair.root.removeFromParent();
  for (const trail of [pair.left, pair.right]) {
    trail.mesh.geometry.dispose();
    trail.mesh.material.dispose();
  }
  rig.skillTrails = null;
}
