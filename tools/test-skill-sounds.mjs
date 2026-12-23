import assert from "node:assert/strict";
import {readFileSync, readdirSync, statSync} from "node:fs";
import {createHash} from "node:crypto";
import {test} from "node:test";
import {LOCAL_FIGHTERS} from "../src/engine/rules/local-lineup.js";

const folder = new URL("../public/assets/skills/", import.meta.url);
const files = new Map(), preload = {};
const {scores, names, wrap, score} = new Function("Fa", "Va",
  readFileSync(new URL("../src/engine/runtime/skill-sounds.js", import.meta.url), "utf8") +
  "\nreturn {scores: skillScores, names: skillSoundNames, wrap: skillAudio, score: scoreSkill};")(files, preload);

function fakeAudio(ready = true) {
  const audio = {played: [], faded: 0, shared: 0, muted: false, sfxBuffers: {has: () => ready},
    play(name, options) { this.played.push(name); return {name, options}; }, fadeOut() { this.faded++; },
    whoosh() { this.shared++; }, thud() { this.shared++; }, block() { this.shared += 100; }, playClip() { this.clip = true; }};
  return audio;
}
const run = (id, audio, {until = 9, parryAt = Infinity} = {}) => {
  const move = {t: 0, parried: false, step(dt) { this.t += dt; if (this.t >= parryAt) this.parried = true; }};
  const landed = score(move, id, audio);
  while (move.t < until) move.step(1 / 60);
  return landed;
};

test("every fighter's skill has its own files, and none is shared or left over", () => {
  assert.deepEqual(Object.keys(scores).sort(), [...LOCAL_FIGHTERS].sort());
  const listed = Object.values(names).flat(), seen = new Set();
  assert.equal(new Set(listed).size, listed.length);
  assert.deepEqual(readdirSync(folder).sort(), listed.map(name => `${name}.mp3`).sort());
  for (const name of listed) {
    assert.ok(files.get(name).startsWith(`/assets/skills/${name}.mp3`));
    const data = readFileSync(new URL(`${name}.mp3`, folder)), hash = createHash("sha1").update(data).digest("hex");
    assert.ok(data.length > 500 && data.length < 60000, `${name} ${data.length} bytes`);
    assert.ok(!seen.has(hash), `${name} repeats another sound`);
    seen.add(hash);
  }
  for (const id of LOCAL_FIGHTERS) {
    assert.ok(preload[id].includes(`${id}_hit`));
    assert.ok(names[id].reduce((sum, name) => sum + statSync(new URL(`${name}.mp3`, folder)).size, 0) < 90000, `${id} downloads too much`);
  }
});

for (const id of LOCAL_FIGHTERS) test(`${id}: each cue plays once, and the hit only when it lands`, () => {
  const audio = fakeAudio(), landed = run(id, audio);
  assert.deepEqual(audio.played, [...scores[id]].sort((a, b) => a[0] - b[0]).map(cue => `${id}_${cue[1]}`));
  landed();
  assert.equal(audio.played.at(-1), `${id}_hit`);
  assert.equal(audio.faded, scores[id].filter(cue => cue[4]).length, "long sounds stop at the hit");
});

test("a parry cuts the rest of the skill's sounds", () => {
  const audio = fakeAudio();
  run("kenneth", audio, {parryAt: 2.5});
  assert.deepEqual(audio.played, ["kenneth_rotors", "kenneth_lock"]);
  assert.equal(audio.faded, 1);
});

test("shared sounds are replaced when ready, and used when not", () => {
  const ready = fakeAudio(), own = wrap(ready, "hetav");
  own.whoosh(); own.thud(); assert.equal(ready.shared, 0);
  own.block(); assert.equal(ready.shared, 100, "a parry keeps its own sound");
  own.playClip(); assert.equal(ready.clip, true, "voice lines reach the real player");
  const slow = fakeAudio(false), old = wrap(slow, "hetav");
  old.whoosh(); assert.equal(slow.shared, 1);
  run("hetav", slow)(); assert.deepEqual(slow.played, []);
  assert.equal(wrap(ready, "modi"), ready);
});
