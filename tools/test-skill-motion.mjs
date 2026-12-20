import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {attackDuration} from '../src/engine/rules/attack-rules.js';
import {LOCAL_FIGHTERS} from '../src/engine/rules/local-lineup.js';
import {N as Group, W as Mesh, xt as Vec, G as Basic, g as Geometry, h as Attribute} from '../public/assets/three-JO4bes34.js';

function runtime(name) {
  return readFileSync(new URL('../src/engine/runtime/' + name, import.meta.url), 'utf8');
}
const motion = new Function('x', 'C', 'O', 'h', 'we', 'Ee', 'st', 'L',
  runtime('skill-motion.js') + '\nreturn {trackSpecial,disposeSpecialTrails,skillColors,skillSpring,skillSettle,skillBallistic,skillRicochet}'
)(Group, Mesh, Vec, Basic, Geometry, Attribute, 1/60, v=>Math.min(1,Math.max(0,v)));

test('ballistic, spring, and ricochet physics helpers hit exact endpoints and bounce above the floor', () => {
  assert.equal(motion.skillSpring(0), 0);
  assert(motion.skillSpring(.05, 24, 8) > 0);
  assert(Math.abs(motion.skillSpring(2, 24, 8)) < 1e-4);
  assert.equal(motion.skillSettle(0), 0);
  assert(motion.skillSettle(.2, 18, 7.5) > 1); // underdamped overshoot
  assert(Math.abs(motion.skillSettle(2, 18, 7.5) - 1) < 1e-4);
  const from = {x:-1.2, y:1.1, z:0}, to = {x:1.4, y:1.3, z:.1};
  const start = motion.skillBallistic(from, to, .8, 0, 10);
  const mid = motion.skillBallistic(from, to, .8, .5, 10);
  const end = motion.skillBallistic(from, to, .8, 1, 10);
  assert(Math.hypot(start.x - from.x, start.y - from.y, start.z - from.z) < 1e-9);
  assert(Math.hypot(end.x - to.x, end.y - to.y, end.z - to.z) < 1e-9);
  assert(mid.y > Math.max(from.y, to.y) + .5);
  let sawBounce = false;
  for (let i = 1; i <= 40; i++) {
    const p = motion.skillRicochet(to, -1.3, 2.2, .8, i * .03, 11.8, .08, .34, 1.6);
    assert(p.y >= .08 - 1e-9 && [p.x,p.y,p.z,p.vx,p.vy,p.vz].every(Number.isFinite));
    sawBounce ||= p.bounced;
  }
  assert(sawBounce);
});

test('special clip timing stays monotonic and locked to contact and recovery', () => {
  const source = runtime('07-commentary-and-effects.js');
  const sample = new Function('qm', source.slice(source.indexOf('function ih('),
    source.indexOf('function ah(')) + '\nreturn ih;')(attackDuration);
  const clip = {start: .2, hit: .9, end: 1.7};
  for (const id of ['special1', 'special2', 'jab']) {
    const def = {id, startup: 10, active: 4, recovery: 16};
    const times = Array.from({length: 31}, (_, i) => sample(clip, def, i));
    assert.equal(times[0], clip.start);
    assert.equal(times.at(-1), clip.end);
    assert(times.every((value, i) => i === 0 || value >= times[i-1]));
    assert(times.slice(10, 15).every(time => time === clip.hit));
    if (id === 'jab') assert.equal(times[5], .55);
    else {
      assert(times[5] < .55);
      assert(times[22] > 1.3);
    }
  }
});

test('special trails follow both directions, expire, reuse buffers and leave the arena', () => {
  const battle = {phase:'fight', ctx:{scene:new Group()}};
  for (const id of LOCAL_FIGHTERS) {
    assert(Object.hasOwn(motion.skillColors, id));
    const fighter = {char:{id}, attack:null};
    const point = new Vec();
    const joint = {bone:{getWorldPosition: out => out.copy(point)}};
    const rig = {j:{LeftFoot:joint, RightFoot:joint, LeftForeArm:joint,
      RightForeArm:joint, LeftLeg:joint, RightLeg:joint},
      handWorld: (_, out) => out.copy(point)};
    let strip;
    for (const dir of [-1,1]) {
      const attack = fighter.attack = {def:{id:dir > 0 ? 'special1':'special2', startup:10, active:4}};
      for (let frame=0; frame<30; frame++) {
        attack.frame = frame;
        point.set(dir * frame * .08, 1 + Math.sin(frame * .3), 0);
        motion.trackSpecial(battle, fighter, rig);
        const trail = rig.skillTrails.left;
        strip ??= trail.position;
        assert.equal(trail.position, strip);
        if (frame === 7) {
          assert(trail.mesh.visible);
          assert(trail.position.array.every(Number.isFinite));
          assert.equal(trail.history[0].x, point.x);
        }
        if (frame === 0 || frame === 29) assert(!trail.mesh.visible);
      }
    }
    let disposed = 0;
    rig.skillTrails.root.traverse(node => {
      for (const resource of [node.geometry, node.material])
        resource?.addEventListener('dispose', () => disposed++);
    });
    motion.disposeSpecialTrails(rig);
    assert.equal(disposed, 4);
    assert.equal(battle.ctx.scene.children.length, 0);
  }
});
