import assert from "node:assert/strict";
import {test} from "node:test";
import {LOCAL_FIGHTERS} from "../src/engine/rules/local-lineup.js";
import {readModel} from "./read-model.mjs";

const degrees = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.reduce((s, x, i) => s + x * b[i], 0)))) * 180 / Math.PI;

// Shade has a separate hand-made rig and clip set.
for (const id of LOCAL_FIGHTERS.filter(id => id !== "shade")) test(`${id}: whole cloth, closing hands and unbroken kicks`, async () => {
  const root = await readModel(new URL(`../public/models/${id}.glb`, import.meta.url));
  const mesh = root.listMeshes()[0].listPrimitives()[0], joints = root.listSkins()[0].listJoints();
  const names = joints.map(j => j.getName());
  for (const side of ["Left", "Right"]) for (const part of ["Index1", "Index2", "Index3", "Thumb1", "Thumb2"]) {
    assert.ok(names.includes(`${side}Hand${part}`), `${side} ${part}`);
  }
  assert.ok(mesh.getAttribute("COLOR_0"), "baked soft shadow");

  // Neighbouring cloth must follow nearly the same bones. When it does not, one
  // polygon is pulled into a spike between two limbs.
  const ids = mesh.getAttribute("JOINTS_0"), weights = mesh.getAttribute("WEIGHTS_0"), index = mesh.getIndices(), j = [], w = [];
  const part = k => names[k].replace(/Hand.+/, "Hand"); // fingers sit side by side
  const pull = Array.from({length: ids.getCount()}, (_, i) => {
    ids.getElement(i, j); weights.getElement(i, w);
    const m = new Map();
    for (let k = 0; k < 4; k++) if (w[k]) m.set(part(j[k]), (m.get(part(j[k])) ?? 0) + w[k]);
    return m;
  });
  const apart = (a, b) => { let same = 0; for (const [k, v] of a) same += Math.min(v, b.get(k) ?? 0); return 1 - same; };
  let worst = 0;
  for (let i = 0; i < index.getCount(); i += 3) for (let k = 0; k < 3; k++) {
    worst = Math.max(worst, apart(pull[index.getScalar(i + k)], pull[index.getScalar(i + (k + 1) % 3)]));
  }
  assert.ok(worst < .6, `cloth tears apart by ${worst.toFixed(2)}`);

  for (const clip of root.listAnimations()) for (const channel of clip.listChannels()) {
    const bone = channel.getTargetNode().getName();
    if (channel.getTargetPath() !== "rotation" || !/UpLeg|Leg$/.test(bone)) continue;
    const out = channel.getSampler().getOutput();
    for (let i = 1; i < out.getCount(); i++) {
      const jump = degrees(out.getElement(i - 1, []), out.getElement(i, []));
      assert.ok(jump < 60, `${clip.getName()}/${bone} snaps ${jump.toFixed(0)} degrees at key ${i}`);
    }
  }
});
