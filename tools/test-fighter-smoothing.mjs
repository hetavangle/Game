import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group, xt as Vec, rt as Quat, k as Euler, ft as Color} from "../public/assets/three-JO4bes34.js";

const source = readFileSync(new URL("../src/engine/runtime/fighter-smoothing.js", import.meta.url), "utf8");
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const {begin, finish, reset, push, facing, state} = new Function("Ve", "O", "je", "Xe", "fp", "N",
  source + "\nreturn {begin: beginMotion, finish: finishMotion, reset: resetMotion, push: pushMotion, facing: easeFacing, state: motionState};")(
  Quat, Vec, Euler, Color, wrap, false);

const turn = (x, y, z) => new Quat().setFromEuler(new Euler(x, y, z));
function makeRig() {
  const body = new Group(), hips = new Group(), j = {}, boneRest = [];
  body.add(hips);
  const add = (name, bone, x = 0) => {
    bone.name = name;
    bone.position.set(x, .4, 0);
    j[name] = {bone, P: new Quat(), Pinv: new Quat()};
    boneRest.push({bone, q: bone.quaternion.clone()});
  };
  add("Hips", hips);
  for (const [name, x] of [["LeftArm", .2], ["RightArm", -.2], ["Spine", 0], ["Head", 0]]) { const b = new Group(); hips.add(b); add(name, b, x); }
  return {body, j, boneRest, mixer: {}, hipsRestPos: new Vec(0, .4, 0), yaw: 0};
}
const pose = (rig, key, arm, time = 0, loop = true) => {
  begin(rig);
  rig.j.LeftArm.bone.quaternion.copy(arm);
  finish(rig, key, time, loop, .15, 1 / 60);
  return rig.j.LeftArm.bone.quaternion.clone();
};

test("a new move starts from the pose on screen and reaches its own pose", () => {
  const rig = makeRig(), a = turn(0, 0, 0), b = turn(1.4, 0, 0);
  pose(rig, "stance", a);
  let last = pose(rig, "stance", a), biggest = 0;
  assert.ok(pose(rig, "kick", b).angleTo(a) < .05, "no jump on the first frame");
  for (let i = 0; i < 20; i++) { const q = pose(rig, "kick", b); biggest = Math.max(biggest, q.angleTo(last)); last = q; }
  assert.ok(last.angleTo(b) < 1e-3, "settles exactly on the new move");
  assert.ok(biggest < .35, "never covers most of the distance in one frame");
});

test("repeating the same punch blends, and an unchanged clip keeps its raw pose", () => {
  const rig = makeRig(), start = turn(0, 0, 0), end = turn(1, 0, 0);
  pose(rig, "jab", end, .9, false);
  assert.ok(pose(rig, "jab", start, .1, false).angleTo(end) < .05);
  // The mixer skips tracks that did not change, so it must get its values back.
  begin(rig);
  assert.ok(rig.j.LeftArm.bone.quaternion.angleTo(start) < 1e-6);
});

test("turning round swaps left and right instead of flipping the picture", () => {
  const rig = makeRig(), arm = turn(0, 0, .8);
  pose(rig, "stance", arm);
  begin(rig);
  rig.body.scale.x = -1;
  rig.j.LeftArm.bone.quaternion.identity();
  rig.j.RightArm.bone.quaternion.identity();
  finish(rig, "stance", 0, true, .15, 1 / 60);
  assert.ok(rig.j.RightArm.bone.quaternion.angleTo(turn(0, 0, -.8)) < .05, "the other arm carries on from the same place");
  assert.ok(rig.j.LeftArm.bone.quaternion.angleTo(turn(0, 0, 0)) < .05);
});

test("hits move the body and die away; a cut does not blend", () => {
  const rig = makeRig(), still = turn(0, 0, 0);
  pose(rig, "stance", still);
  push(rig, "high", "cross", 12, false);
  let peak = 0;
  for (let i = 0; i < 120; i++) { pose(rig, "stance", still); peak = Math.max(peak, rig.j.Head.bone.quaternion.angleTo(still)); begin(rig); rig.j.Head.bone.quaternion.identity(); finish(rig, "stance", 0, true, .15, 1 / 60); }
  assert.ok(peak > .05 && peak < .6, `head whip ${peak}`);
  assert.ok(Math.abs(state(rig).hit.x) < .01);
  reset(rig);
  assert.ok(pose(rig, "intro", turn(1, 0, 0)).angleTo(turn(1, 0, 0)) < 1e-6);
});

test("supers ease into their facing", () => {
  const rig = makeRig();
  rig.yaw = 1;
  assert.ok(Math.abs(facing(rig, 1.4, 1 / 60) - 1) < .02);
  let yaw;
  for (let i = 0; i < 15; i++) yaw = facing(rig, 1.4, 1 / 60);
  assert.equal(yaw, 1.4);
});
