/* Every campus skill has its own set of sounds, made by tools/skill-sounds.
   Each cue is [seconds into the skill, sound, volume, speed]. The "hit" sound
   is not listed: it plays only when the skill really lands. A cue marked
   "bed" is a long sound that stops at the hit. */
const skillScores = Object.freeze({
  // phone alert, three papers thrown
  hetav: [[.32, "ping"], [1.03, "throw"], [1.67, "throw", 1, 1.1], [2.25, "ping", .55, 1.2], [2.58, "throw", 1.15, .88]],
  // rotors spin up, lock on, dive
  kenneth: [[.40, "rotors", .85, 1, "bed"], [2.28, "lock"], [3.18, "dive"]],
  // the light drains, two cuts before the last one
  shade: [[.10, "rise"], [1.13, "cut"], [1.68, "cut", 1.05, 1.16], [2.23, "cut", .8, .82]],
  // fanfare, four gifts that climb in pitch
  abhishek: [[.10, "fanfare", .9], [1.24, "gift"], [2.04, "gift", 1, 1.08], [2.86, "gift", 1, 1.17], [3.69, "gift", 1.1, 1.28]],
  // exam paper, pass stamp, next page, twelve crore, briefcase
  aryan: [[.80, "turn"], [1.49, "turn", .7, 1.15], [1.90, "passed"], [2.68, "turn", 1, .92], [4.05, "coins"], [5.69, "swing"]],
  // incoming call, then two shouts
  tushar: [[.46, "ring", .9], [1.64, "wave"], [2.59, "wave", 1.15, 1.12]],
  // one key per letter typed, then access granted
  dwayne: [...[.96, 1.08, 1.19, 1.40, 1.50, 1.63, 1.74, 1.90, 2.14, 2.25, 2.37, 2.54].map((t, i) => [t, "key", .7, .92 + i % 4 * .07]), [2.66, "access"]],
  // the music is already playing: only the long note goes on top
  dhruv_singer: [[2.62, "note", .75]],
  // full throttle, horn, crash, and the car comes down
  sarthak: [[.80, "engine", 1.2, 1, "bed"], [1.22, "horn", .9], [3.06, "land", 1.1]],
  // chai, table, chair
  nikhil: [[1.62, "cup"], [2.86, "cup", .7, .9], [4.25, "heave"], [4.95, "heave", 1, 1.22], [5.04, "table", 1.2]],
  // snooze, snooze, snooze, and the deadline drops
  ayush: [[1.00, "alarm"], [1.80, "alarm", 1, 1.12], [2.54, "alarm", 1.1, 1.26], [3.18, "fall"]],
  // three books, then the school bell
  deepam_schoolboy: [[.71, "flutter"], [.91, "flutter", 1, 1.12], [1.09, "flutter", 1.1, 1.24], [2.06, "bell", .7]],
  // cart bell, hot ghee, spinning plate
  rishi: [[.18, "cart", .8], [1.30, "sizzle"], [4.26, "spin"]],
  // two bat taps, delivery, bounce, stumps, and the bat goes flying
  akash: [[.98, "tap"], [1.52, "tap", 1, 1.08], [2.18, "ball"], [2.89, "pitch", 1.1], [3.56, "stumps", 1.2], [5.20, "whirl"]],
  // dribble, squeak, take-off, rim
  taksh: [[.33, "dribble"], [1.04, "dribble", 1, 1.05], [1.79, "dribble", 1, .97], [2.48, "dribble", 1.1, 1.08], [2.71, "squeak", .7], [3.23, "squeak", .8, 1.12], [3.47, "jump"], [4.39, "slam", 1.35], [5.32, "dribble", .8], [5.91, "dribble", .55, 1.06]],
  // grip, too heavy, strain, heave, and it bounces away
  shishir: [[.93, "grab"], [1.72, "drop", 1.2], [2.10, "strain", .9], [3.98, "throw"], [5.35, "roll"]],
  // three forms, hand over, swing, case closed
  hrushikesh: [[.81, "form"], [1.94, "form", 1, 1.1], [3.06, "form", 1.05, 1.21], [4.12, "hand"], [5.89, "swing"], [6.74, "close", 1.1]],
  // type, think, send
  shaurya: [[.42, "keys", .8], [1.72, "think", .9], [2.48, "send"]],
  // mic check, brackets, cards, the live demo
  siddhant: [[.13, "mic"], [1.38, "brackets"], [2.24, "cards"], [2.82, "beam"]],
  // laces, bell, two jabs, cross, body hook, head hook, wind-up, bell
  dhiraj: [[.06, "strap", .9], [.30, "gong", .8], [1.65, "jab"], [1.93, "jab", 1, 1.08], [2.25, "jab", 1.2, .92], [2.62, "hook"], [2.96, "hook", 1.1, 1.1], [3.26, "wind"], [4.60, "gong", .6]]
});
const skillSoundNames = Object.fromEntries(Object.entries(skillScores).map(([id, score]) =>
  [id, [...new Set([...score.map(cue => cue[1]), "hit"])].map(name => `${id}_${name}`)]));

// Loaded with the two fighters in the match, not with the whole roster.
for (const [id, names] of Object.entries(skillSoundNames)) {
  for (const name of names) Fa.set(name, `/assets/skills/${name}.mp3?v=1`);
  Va[id] = names;
}

// The shared whoosh and thud step aside, but only once this skill's own sounds
// are ready. On a slow connection the old ones still play.
const sharedSkillSounds = new Set(["whoosh", "thud", "boom", "uiTap", "slap", "plop", "kaching", "sfx"]);
const ownSkillSounds = (audio, id) => !!skillSoundNames[id]?.every(name => audio.sfxBuffers?.has(name));
function skillAudio(audio, id) {
  if (!skillScores[id]) return audio;
  return new Proxy(audio, {
    get(target, key) {
      const value = target[key];
      if (typeof value !== "function") return value;
      if (sharedSkillSounds.has(key) && ownSkillSounds(target, id)) return () => {};
      return value.bind(target);
    },
    set(target, key, value) { target[key] = value; return true; }
  });
}

// Follows the skill's own clock, so slow motion and pauses stay in step.
function scoreSkill(move, id, audio) {
  const score = skillScores[id], step = move.step;
  if (!score) return () => {};
  const beds = [];
  const hush = () => { for (const voice of beds.splice(0)) audio.fadeOut?.(voice, .09); };
  let last = -1e-6;
  move.step = function (dt) {
    const result = step.call(this, dt);
    if (this.parried) { hush(); last = Infinity; return result; }
    for (const [time, name, gain = 1, rate = 1, bed] of score) {
      if (!(last < time && this.t >= time)) continue;
      if (!ownSkillSounds(audio, id)) continue;
      const voice = audio.play(`${id}_${name}`, {gain, rate, keep: !!bed});
      if (bed && voice) beds.push(voice);
    }
    last = Math.max(last, this.t);
    if (this.done) hush();
    return result;
  };
  return () => {
    hush();
    if (ownSkillSounds(audio, id)) audio.play(`${id}_hit`, {keep: true});
  };
}
