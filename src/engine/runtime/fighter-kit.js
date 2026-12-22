/* One descriptor per campus fighter. src/engine/fighters/<id>.js calls
   defineFighter once and every table the engine reads is filled from it.
   docs/fighters.md explains each field. */
const fighterKits = {};

// When each recorded move lands, in clip seconds, measured on the campus rig.
const strikeContacts = {
  jab: .57, jab_m: .57, k_jab: .41, q_jab: .36, g_jab: .41, bxjab: .51, g_leadhook: .44, q_hook: .34, q_midjab: .49,
  k_longjab: .49, m_bodyjab: .36, m_bodyjab2: .41, m_bodyjablong: .44, q_midhook: .46, q_bodyjab: .47, g_bodyjab: .47,
  longhook: .59, longhook_m: .66, g_fourpunch: .62, bxflurry: .44, quadpunch: .5, cross: .37, cross_m: .34, g_cross: .67,
  bxcross: .21, bxbody: .27, jabcross: .67, jabcross_m: .64, k_jabcross: .44, palm: 1.41, palm_m: 1.77, jabelbow: .97,
  elbowhead: .74, elbowupper: .62, sbcombo: .46, sbupper: .19, q_solar: .72, g_elbowstep: .62, g_elbow: .36, hook: .6,
  headbutt: .82, eightpunch: 1.64, flyingfist: .99, bodypunch: 1.04, q_bodyhook: .84, lowjab: .84, lowjab_m: .92,
  uppercut: .46, uppercut_m: 1.02, g_bigupper: .44, k_flipupper: 2.67, k_kneekick: .82,
  kick: .32, kick_m: .62, highkick: .76, highkick_m: .56, highkick2: .59, m_martelo: .42, m_martelo3: .86, m_bencao: .67,
  m_pontera: .67, k_alt1: .67, k_alt2: .71, m_alt1: .52, sidekick: .71, g_sidekick: .66, thrustkick: 1.04, frontkick: 1.16,
  spartankick: .73, bigfront: .88, snapkick2: .67, k_snapkick: .93, pushkick: 1.27, flyingkick: .44, hurricane: .5,
  hurricane_m: .87, twirl: 1.69, roundhouse: .97, roundhouse_m: 1.07, m_meialua: .86, crescent: 1.34, crescent_m: 1.31,
  spinkick: .89, q_lowkick: .61, mmaround: .78, m_alt2: 2.17, m_martelochau: 1.18, spinflip: 1.94, butterfly: 1.8,
  spinback: .94, spinback_m: 1.03, spinback2: 1.84, flipkick: 1.33, dropkick: 1.38, k_flyknee: 1.29, m_chapeu: 1.1,
  sweep: .88, sweep360: 1.34, sweep360_m: 1.44, k_sweep: .87, q_sweep360: 1.01, q_backsweep: 1.02, stomp: .72
};
const openHandStrikes = new Set(["palm", "palm_m", "q_solar"]);

// Arms as [shoulder forward, shoulder out, elbow, open hand, twist]; right arm first.
function superArms(right, left = right, extra = {}) {
  const [rShF, rShO, rEl, rHand, rShT = 0] = right, [lShF, lShO, lEl, lHand, lShT = 0] = left;
  return {rShF, rShO, rShT, rEl, rHand, lShF, lShO, lShT, lEl, lHand, ...extra};
}

function defineFighter(id, kit) {
  fighterKits[id] = kit;
  skillColors[id] = kit.color;
  if (kit.style) localStrikeStyles[id] = kit.style;
  if (kit.profile) fighterProfiles[id] = {id, fightClips: true, ...kit.profile};
  fighterProfiles[id].weight = kit.weight ?? 1;
  if (kit.model) Sp[id] = Cp[id] = `${bp}models/${kit.model}`;
  if (kit.commentary) {
    const {nameplate, headlines, excuses, taunts, ...lines} = kit.commentary;
    fighterDisplayNames[id] = nameplate;
    fighterShortNames[id] = fighterProfiles[id].name;
    superCommentary[id] = lines;
    Vh[id] = excuses;
    Uh[id] = taunts;
  }
  const clips = new Set([kit.stance?.clip, ...(kit.super?.acts ?? []).flat().map(beat => beat.clip?.[0])]);
  if (kit.strikes) {
    // Reach and height decide what a hit can touch, so they never change here.
    const volumes = Qm[id] ?? Qm.dhruv_singer, strikes = {}, timings = {};
    for (const [move, clip] of Object.entries(kit.strikes)) {
      const strike = U(clip, openHandStrikes.has(clip) ? 1 : undefined), hit = strikeContacts[clip];
      strikes[move] = {...strike, hit, start: Math.min(strike.start, hit - .12), end: Math.max(strike.end, hit + .25)};
      if (volumes[move]) timings[move] = [volumes[move][0], volumes[move][1], hit];
      clips.add(clip);
    }
    fighterHitTimings[id] = Qm[id] = timings;
    fighterMoveClips[id] = th[id] = {stance: kit.stance.clip, pace: kit.stance.pace, getup: Ym, strikes,
      chains: {cross: {punch: "special1", kick: "roundhouse"}, kick: {kick: "finisher"}}};
  }
  clips.delete(undefined);
  kit.moves = [...clips];
}

/** Arms and small body changes that give each fighter an own outline on top of the shared steps. */
function stanceCue(id, state, time) {
  const stance = fighterKits[id]?.stance;
  if (!stance) return null;
  if (state === "hitstun") {
    const [pitch, yaw, roll] = stance.hurt;
    return {hipsY: -.02, hipsPitch: 0, hipsYaw: yaw * .4, torsoPitch: pitch, torsoYaw: yaw, torsoRoll: roll, headPitch: pitch * .6, guard: 0, arms: stance.ouch, hold: .55};
  }
  const [amount, speed] = stance.sway, sway = Math.sin(time * speed * Math.PI * 2);
  const blocking = state === "block";
  return {
    hipsY: -stance.dip - (blocking ? .02 : Math.abs(sway) * amount * .12), hipsPitch: 0, hipsYaw: sway * amount * .5,
    torsoPitch: stance.lean + (blocking ? .06 : 0), torsoYaw: blocking ? 0 : sway * amount, torsoRoll: stance.tilt ?? 0,
    headPitch: -stance.lean * .7, guard: 0, arms: blocking ? stance.guard : stance.arms, hold: blocking ? .85 : .72
  };
}
// The same outline for the states drawn from computed poses instead of clips.
const kitVictoryFrames = 150;
function kitStatePose(f, pose, time) {
  const id = f.char.id, kit = fighterKits[id], stance = kit?.stance, acts = kit?.super?.acts, clock = f.stateFrames * st;
  const arms = (set, amount) => set ? I(pose, F(pose, set), amount) : pose;
  switch (f.state) {
    case "idle": case "walk": case "crouch": return f.holdingBack ? arms(stance?.guard, .85) : arms(stance?.arms, .72);
    case "blockstun": return arms(stance?.guard, .85);
    case "intro": return acts ? beatPose(id, acts[0].find(beat => beat.arms), time, clock) : pose;
    case "victory": return acts ? beatPose(id, acts[2].at(-1), time, clock) : pose;
    default: return pose;
  }
}

// Small held props are a few solid shapes; the director disposes them.
function propPart(shape, color, at = [0, 0, 0], turn = [0, 0, 0], glow = 0) {
  const part = new C(shape, new E({color, roughness: .55, emissive: color, emissiveIntensity: glow}));
  part.position.set(...at);
  part.rotation.set(...turn);
  return part;
}
const propOf = (...parts) => new x().add(...parts);
