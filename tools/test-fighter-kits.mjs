import assert from 'node:assert/strict';
import fs from 'node:fs';
import {test} from 'node:test';
import {LOCAL_FIGHTERS, LOCAL_STAGES} from '../src/engine/rules/local-lineup.js';
import {loadEngine, root} from './headless-engine.mjs';

const engine = loadEngine(['fighterKits', 'superPhases', 'skillColors', 'beatPose', 'V', 'readMotionPack', 'superMoveRegistry', 'fighterProfiles', 'superCommentary']);
const kits = engine.fighterKits, all = LOCAL_FIGHTERS.map(id => [id, kits[id]]);
const noShade = all.filter(([id]) => id !== 'shade');

function distinct(what, pick, list = all) {
  const seen = new Map();
  for (const [id, kit] of list) {
    const value = pick(kit, id), key = typeof value === 'function' ? value.toString() : JSON.stringify(value, (_, v) => typeof v === 'function' ? v.toString() : v);
    assert.ok(key && key !== '[]', `${id} has no ${what}`);
    assert.ok(!seen.has(key), `${id} and ${seen.get(key)} share the same ${what}`);
    seen.set(key, id);
  }
}
/** Largest difference between two held poses, in radians, over arms and torso. */
const armKeys = ['ShF', 'ShO', 'El'].flatMap(k => ['l' + k, 'r' + k]), bodyKeys = ['spineF', 'spineT', 'spineS', 'headF', 'headT', 'headS', 'hipsS'];
const poseGap = (a, b) => Math.max(...[...armKeys, ...bodyKeys].map(k => Math.abs(a[k] - b[k])));
function distinctPoses(what, pick) {
  const poses = all.map(([id, kit]) => {
    const beat = pick(kit);
    return [id, engine.beatPose(id, {...beat, wave: {}}, 0, 0)];
  });
  for (let i = 0; i < poses.length; i++) for (let j = 0; j < i; j++) {
    const gap = poseGap(poses[i][1], poses[j][1]);
    assert.ok(gap > .25, `${poses[i][0]} and ${poses[j][0]} have nearly the same ${what} (${gap.toFixed(2)} rad)`);
  }
}

test('every fighter in the lineup has a complete kit', () => {
  assert.equal(LOCAL_FIGHTERS.length, 19);
  assert.deepEqual(Object.keys(kits).sort(), [...LOCAL_FIGHTERS].sort());
  const pack = engine.readMotionPack(new Uint8Array(fs.readFileSync(root + 'characters/shared/motion-pack.bin')).buffer), used = new Set(all.flatMap(([, kit]) => kit.moves));
  for (const [id, kit] of all) {
    assert.ok(engine.superMoveRegistry[id] && engine.superCommentary[id] && engine.fighterProfiles[id].superName, id);
    assert.ok(Number.isInteger(kit.color) && kit.weight >= .9 && kit.weight <= 1.1, id);
  }
  assert.deepEqual(Object.keys(pack.clips).filter(name => !used.has(name)), [], 'the pack only carries moves that somebody uses');
});

test('openers, poses, signs and shots belong to one fighter each', () => {
  const opener = kit => kit.super.acts[0][0];
  distinct('opener clip', kit => opener(kit).clip[0]);
  distinctPoses('charge pose', kit => kit.super.acts[1].at(-1));
  distinctPoses('finishing pose', kit => kit.super.acts[2].at(-1));
  distinctPoses('intro pose', kit => kit.super.acts[0].find(beat => beat.arms));
  distinct('colour', kit => kit.color);
  distinct('sky', kit => kit.super.sky);
  distinct('motif drawing', kit => kit.super.motif.glyphs);
  distinct('motif path', kit => kit.super.motif.path);
  distinct('camera track', kit => kit.super.acts.flat().map(beat => beat.cam));
  distinct('rival reaction', kit => kit.super.rival);
});

test('no two fighters share a move list, stance or strike feel', () => {
  distinct('strike style', kit => kit.style, noShade);
  distinct('stance', kit => kit.stance, noShade);
  for (const slot of ['jab', 'cross', 'kick', 'finisher', 'special1', 'special2']) distinct(slot + ' clip', kit => kit.strikes[slot], noShade);
  for (const [a, kitA] of noShade) for (const [b, kitB] of noShade) {
    if (a >= b) continue;
    const same = Object.keys(kitA.strikes).filter(slot => kitA.strikes[slot] === kitB.strikes[slot]);
    assert.ok(same.length <= 3, `${a} and ${b} share ${same}`);
  }
});

test('every fighter has an own full set of sounds and no act is silent', () => {
  const needed = ['swing', 'hit', 'heavy', 'block', 'jump', 'land', 'step', 'intro', 'boom', 'sting', 'bed'];
  for (const cue of needed) distinct(cue + ' sound', kit => kit.sound[cue]);
  for (const [id, {sound, super: {acts}}] of all) {
    for (const act of acts) assert.ok(act.some(beat => beat.cue), id);
    for (const beat of acts.flat()) for (const name of [beat.cue, ...(beat.cues ?? []).map(c => c[1])]) assert.ok(!name || sound[name], `${id} has no cue ${name}`);
    for (const [name, layers] of Object.entries(sound)) for (const l of name === 'bed' ? layers.steps.flat() : layers) {
      assert.ok([l.f0, l.f1, l.len, l.gain, l.at, l.pan].every(Number.isFinite) && l.f0 > 0 && l.f1 > 0 && l.len > 0 && l.gain > 0 && l.gain <= 1 && l.at >= 0, `${id} ${name}`);
    }
  }
});

test('supers last 12 to 15 seconds with no held-still beat', () => {
  for (const [id, kit] of all) {
    const [, two, three, four, end] = engine.superPhases(kit);
    assert.ok(end >= 12 && end <= 15, `${id} lasts ${end}`);
    assert.ok(two >= 1.5 && three - two >= 1.5 && end - four >= 1.5, id);
    for (const beat of kit.super.acts.flat()) {
      assert.ok(beat.for <= 1.6 && beat.cam && (beat.arms || beat.clip), `${id} holds one beat for ${beat.for}s`);
      assert.ok(beat.clip || beat.arms.length === 2, id);
    }
  }
});

test('Siddhant is a speaker now: nothing of the star theme is left', () => {
  const sid = kits.siddhant, words = JSON.stringify([sid.profile, sid.commentary, sid.super.acts]);
  assert.equal(sid.profile.superName, 'DEMO DAY KEYNOTE');
  assert.match(words, /GDG/);
  assert.match(words, /Builder Club/);
  assert.doesNotMatch(words, /\bstar\b|shooting|off the shirt/i);
  const files = fs.readdirSync(root + 'src/engine', {recursive: true}).filter(f => f.endsWith('.js'));
  for (const file of files) assert.doesNotMatch(fs.readFileSync(root + 'src/engine/' + file, 'utf8'), /siddhant.?star|SHOOTING STAR|Straight off the shirt|shooting star has been/i, file);
  // Same palette as the two communities, and not Shaurya's sunburst.
  for (const color of [0x4285f4, 0xea4335, 0xfbbc04, 0x34a853, 0xd97757, 0xf5efe6]) assert.ok(sid.super.motif.colors.includes(color));
});

test('arenas and online rooms are still here and chapters are still gone', () => {
  assert.deepEqual([...LOCAL_STAGES].sort(), ['devfest', 'pcce', 'pool']);
  for (const file of ['src/engine/chunks/rooms.js', 'api/ice.js']) assert.ok(fs.existsSync(root + file), file);
  for (const file of fs.readdirSync(root + 'src', {recursive: true})) assert.doesNotMatch(file, /campus-chapters|campus-story|ChapterSelect/);
  assert.doesNotMatch(fs.readFileSync(root + 'src/engine/document.html', 'utf8'), /chapters-btn/);
});
