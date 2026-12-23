import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group, W as Mesh, m as Box, q as Material, xt as Vec, w as Cylinder, G as Basic, g as Geometry, h as Attribute} from "../public/assets/three-JO4bes34.js";

const read = name => readFileSync(new URL("../src/engine/runtime/" + name, import.meta.url), "utf8");
const noop = () => {}, registry = {};
class Fixture {
  constructor(d) { Object.assign(this, {d, t: 0, hits: 0}); }
  settleTarget() {}
  parryBurst() { this.burst = true; }
  landSuperHit(hp) {
    if (this.d.mode === "shield") return;
    if (this.d.mode === "buffer") { this.parried = this.done = true; this.parryBurst(); return; }
    this.d.target.hp = hp - 30;
    this.hits++;
  }
}
const zero = new Proxy({}, {get: (o, k) => o[k] ?? 0});
const {gloves, bout} = new Function("ou", "x", "E", "D", "T", "w", "C", "O", "h", "we", "Ee", "V", "F", "I", "Kl", "B", "et", "L", "superMoveRegistry",
  read("skill-motion.js") + "\n" + read("dhiraj-knockout.js") + "\nreturn {gloves: dhirajGloves, bout: DHIRAJ_BOUT};")(
  Fixture, Group, Material, Cylinder, Box, Box, Mesh, Vec, Basic, Geometry, Attribute,
  () => ({rootY: 0, rootZ: 0, hipsT: 0, spineT: 0, spineF: 0, spineS: 0, chestT: 0, headF: 0, headS: 0, lShF: 0, rShF: 0, lShO: 0, rShO: 0}),
  (a, b) => ({...a, ...b}), (_, p) => p, () => zero, () => ({}), noop, n => Math.max(0, Math.min(1, n)), registry);

for (const dir of [1, -1]) for (const gap of [.6, 3.2]) for (const mode of ["hit", "parry", "buffer", "shield", "interrupt"]) {
  test(`Knockout Round ${dir} gap ${gap} ${mode}`, () => {
    const contacts = [], worn = [];
    const d = {mode, scene: new Group(), caster: {facing: dir, x: -dir * gap / 2, char: {id: "dhiraj"}},
      target: {x: dir * gap / 2, hp: 100, char: {id: "shade"}, state: "frozen"},
      casterRig: {reachGrip: (side, goal, weight) => assert.ok([goal.x, goal.y, goal.z, weight].every(Number.isFinite)), handWorld: (_, v) => v, wear: {wear: on => worn.push(on)}},
      cam: {set: noop, shake: noop}, fx: {hitSpark: at => contacts.push(at.y)}, audio: {}, arena: {}, speech: noop};
    const move = new registry.dhiraj(d);
    let frames = 0;
    for (; frames < 500 && !move.done; frames++) {
      if (mode === "interrupt" && frames === 130) break;
      if (mode === "parry" && move.parryOpen()) move.parried = true;
      move.step(1 / 60);
      move.afterVisuals();
      for (const v of [...Object.values(move.casterPose), ...Object.values(move.casterTf)]) assert.ok(Number.isFinite(v));
      if (move.t < bout.hit) assert.equal(d.target.hp, 100, "only the uppercut does damage");
    }
    assert.equal(move.hits, mode === "hit" ? 1 : 0);
    assert.equal(d.target.hp, mode === "hit" ? 70 : 100);
    if (mode === "hit") {
      assert.equal(frames, Math.round(bout.end * 60));
      assert.equal(contacts.length, 6, "five punches, then the uppercut");
      assert.ok(Math.abs(move.casterTf.x - d.caster.x) < .001, "walks back to where the fight resumes");
    }
    if (mode === "parry" || mode === "buffer") assert.ok(move.burst && move.done);
    if (mode !== "interrupt") assert.equal(Math.max(...worn), 1);
    move.dispose();
    assert.equal(worn.at(-1), 0, "gloves always come off");
    assert.equal(d.scene.children.length, 0);
  });
}
test("the super keeps to the usual five to six seconds", () => assert.ok(bout.end >= 5 && bout.end <= 6));
test("hands start bare, and gloves go on and come off cleanly", () => {
  const hands = {l: new Group(), r: new Group()};
  const rig = {hands, boneRest: Object.values(hands).map(bone => ({bone, s: bone.scale.clone()}))};
  const pair = gloves(rig);
  for (const {bone} of rig.boneRest) {
    assert.equal(bone.children[0].visible, false);
    assert.equal(bone.scale.x, 1);
  }
  pair.wear(1);
  for (const rest of rig.boneRest) {
    assert.equal(rest.bone.children[0].visible, true);
    assert.equal(rest.bone.children.length, 1);
    assert.equal(rest.s.x, rest.bone.scale.x);
    assert.ok(Math.abs(rest.bone.scale.x * rest.bone.children[0].scale.x - 1) < 1e-9);
  }
  pair.dispose();
  assert.ok(rig.boneRest.every(({bone, s}) => !bone.children.length && bone.scale.x === 1 && s.x === 1));
  assert.equal(gloves({hands: {}, boneRest: []}), null);
});
