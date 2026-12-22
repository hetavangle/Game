import assert from "node:assert/strict";
import fs from "node:fs";
import {test} from "node:test";
import {N as Group, xt as Vec} from "../public/assets/three-JO4bes34.js";

const read = name => fs.readFileSync(new URL(`../src/engine/runtime/${name}`, import.meta.url), "utf8");
const source = read("long-supers.js");
const clamp = v => Math.min(1, Math.max(0, v));
const noop = () => {};

// A stand-in super: hits at 60% of its own length and leaves one prop behind it.
class FakeSuper {
  constructor(d) {
    Object.assign(this, {d, t: 0, done: false, parried: false, timeScale: 1, tries: 0, casterPose: null, casterClip: null, casterTf: {x: d.caster.x, y: 0, z: 0, yaw: 1}});
    this.prop = new Group();
    d.scene.add(this.prop);
  }
  parryOpen() { return this.t >= this.core * .6 - .3 && this.t < this.core * .6; }
  tryParry() { this.tries++; if (this.parryOpen()) this.parried = true; }
  settleTarget() {}
  landSuperHit(hp) { this.d.target.hp = hp - 30; this.d.target.state = "knockdown"; this.d.hits++; }
  step(dt) {
    this.t += dt;
    if (this.parried) { this.done = true; return; }
    if (!this.hit && this.t >= this.core * .6) { this.hit = true; this.landSuperHit(this.d.target.hp); }
    if (this.t >= this.core - 1e-6) this.done = true;
  }
  dispose() { this.prop.removeFromParent(); }
}

class Ribbon {
  constructor(parent) { this.mesh = new Group(); this.mesh.geometry = this.mesh.material = {dispose: noop}; parent.add(this.mesh); }
  sample() {}
}
const glow = () => Object.assign(new Group(), {material: {opacity: 0, dispose: noop}});
const registry = {};
const pose = (base, extra) => ({...base, ...extra});
const blend = (a, b, t) => Object.fromEntries(Object.keys({...a, ...b}).map(k => [k, (a[k] ?? 0) * (1 - t) + (b[k] ?? 0) * t]));
const {longSuperMove, longSuperStyles, longSuperLength} = new Function(
  "x", "O", "M", "N", "V", "F", "I", "et", "SkillRibbon", "skillColors", "skillEase", "skillSettle", "skillStance", "superMoveRegistry",
  source + "\nreturn {longSuperMove,longSuperStyles,longSuperLength};")(
  Group, Vec, glow, false, () => ({rootY: 0, spineF: 0}), pose, blend, () => ({}), Ribbon, {}, clamp, clamp, p => p, registry);

function run(id, dir, act = noop) {
  registry[id] = class extends FakeSuper { core = longSuperStyles[id].core; };
  const scene = new Group();
  scene.add(new Group());
  const d = {
    scene, hits: 0, cam: {set(a, b) { for (const v of [a.x, a.y, a.z, b.x, b.y, b.z]) assert(Number.isFinite(v)); }, shake: noop},
    fx: {particles: {emit: noop}, shockwave: noop}, audio: {}, arena: {},
    caster: {x: -1.3 * dir, facing: dir, char: {id}},
    target: {x: 1.3 * dir, hp: 100, state: "frozen", char: {id: "ravi"}, update: noop}
  };
  const move = longSuperMove(d);
  let frames = 0;
  for (; frames < 1200 && !move.done; frames++) {
    act(move, frames);
    move.step(1 / 60 * move.timeScale);
    for (const part of [move.casterPose, move.casterTf]) for (const v of Object.values(part ?? {})) assert(Number.isFinite(v));
  }
  move.dispose();
  assert.equal(scene.children.length, 1, "leaves only what was in the scene before");
  return {move, d, seconds: frames / 60};
}

const lineup = fs.readFileSync(new URL("../src/engine/rules/local-lineup.js", import.meta.url), "utf8");
test("every selectable fighter has a long super", () => {
  for (const id of Object.keys(longSuperStyles)) assert(lineup.includes(id), id);
  assert.equal(Object.keys(longSuperStyles).length, 19);
});

for (const id of Object.keys(longSuperStyles)) test(`${id} super lasts 10 to 12 seconds and hits once`, () => {
  for (const dir of [-1, 1]) {
    const {d, seconds} = run(id, dir);
    assert(seconds >= 10 && seconds <= 12, `${seconds}s`);
    assert(Math.abs(seconds - longSuperLength(longSuperStyles[id].core)) < .1);
    assert.equal(d.hits, 1);
    assert.equal(d.target.hp, 70);
  }
});

test("props stay hidden until the attack starts", () => {
  run("hetav", 1, (move, frame) => {
    if (frame === 30) assert.equal(move.prop.visible, false);
    if (frame === 240) assert.equal(move.prop.visible, true);
  });
});

test("an early guard press does not use up the parry, and a parry skips the finish", () => {
  const {move, d, seconds} = run("siddhant", 1, (m, frame) => {
    if (frame === 20) m.tryParry();
    if (m.parryOpen()) m.tryParry();
  });
  assert.equal(move.tries, 1);
  assert(move.parried && move.done);
  assert.equal(d.hits, 0);
  assert(seconds < 7);
});

test("a fighter without a long style keeps the original super", () => {
  registry.modi = class extends FakeSuper { core = 3; };
  const d = {scene: new Group(), caster: {x: 0, facing: 1, char: {id: "modi"}}};
  assert.equal(longSuperMove(d).step, FakeSuper.prototype.step);
});
