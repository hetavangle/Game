import assert from 'node:assert/strict';
import {test} from 'node:test';
import {LOCAL_FIGHTERS} from '../src/engine/rules/local-lineup.js';
import {battleParts, loadEngine, startBattle} from './headless-engine.mjs';

const engine = loadEngine([...battleParts, 'hitStopFrames', 'trailSpring', 'Qm', 'fighterProfiles', 'soleHeight', 'j']);
const {hitStopFrames, trailSpring, fighterKits} = engine;

test('hit-stop grows from block to light, heavy, special and knockout', () => {
  const hit = extra => hitStopFrames({moveId: 'jab', ...extra});
  assert.ok(hit({blocked: true}) < hit() && hit() < hit({moveId: 'uppercut'}) && hit({moveId: 'uppercut'}) < hit({moveId: 'special1'}) && hit({moveId: 'special1'}) < hit({ko: true}));
  assert.ok(hit({ko: true}) <= 12, 'never long enough to feel like a freeze');
});

test('the trailing spring is the same at 30, 60 and 120 frames a second and settles', () => {
  const run = (fps, seconds) => { const s = {x: 0, v: 0}; for (let i = 0; i < fps * seconds; i++) trailSpring(s, 1, 1 / fps); return s.x; };
  for (const at of [.1, .3]) for (const fps of [30, 120]) assert.ok(Math.abs(run(fps, at) - run(60, at)) < 1e-6);
  assert.ok(Math.abs(run(60, 2) - 1) < 1e-4);
});

// A fixed set of key presses, one entry per 60 Hz combat step.
const script = step => ({
  moveX: step % 90 < 40 ? 1 : step % 90 < 50 ? -1 : 0, jump: step % 140 === 60, crouch: step % 200 > 180,
  punch: step % 23 === 5, kick: step % 31 === 9
});
async function fight(a, b, fps, seconds, watch = () => {}) {
  const m = await startBattle(engine, a, b), {battle} = m, log = [];
  let step = 0, keys = script(0);
  battle.ctx.input.poll = () => ({...keys, grab: false, super: false, block: false, moveY: 0});
  const real = battle.step.bind(battle);
  battle.step = () => {
    keys = script(step++);
    real();
    log.push(battle.fighters.map(f => [f.x, f.y, f.vx, f.vy, f.hp, f.state].join()).join('|') + '|' + battle.hitStop);
  };
  for (let i = 0; i < fps * seconds; i++) { battle.update(1 / fps); watch(battle); }
  return {battle, log};
}

test('a match plays out the same at 30, 60 and 120 frames a second', async () => {
  const [slow, normal, fast] = await Promise.all([30, 60, 120].map(fps => fight('taksh', 'siddhant', fps, 9)));
  const n = Math.min(slow.log.length, normal.log.length, fast.log.length);
  assert.ok(n > 500);
  assert.ok(normal.battle.fighters.some(f => f.hp < 100), 'the script lands hits');
  assert.deepEqual(slow.log.slice(0, n), normal.log.slice(0, n));
  assert.deepEqual(fast.log.slice(0, n), normal.log.slice(0, n));
});

test('nobody leaves the arena, sinks, runs away or turns into NaN', async () => {
  for (let i = 0; i < LOCAL_FIGHTERS.length; i++) {
    const a = LOCAL_FIGHTERS[i], b = LOCAL_FIGHTERS[(i + 7) % LOCAL_FIGHTERS.length];
    const {battle} = await fight(a, b, 60, 6, battle => battle.fighters.forEach((f, n) => {
      assert.ok([f.x, f.y, f.vx, f.vy].every(Number.isFinite), f.char.id);
      assert.ok(Math.abs(f.x) <= engine.j + .01 && f.y >= 0 && Math.abs(f.vx) < 14 && Math.abs(f.vy) < 14, `${f.char.id} at ${f.x},${f.y}`);
      assert.ok(battle.rigs[n].boneRest.every(({bone}) => bone.quaternion.toArray().every(Number.isFinite)), f.char.id);
    }));
    battle.dispose();
  }
});

test('a heavier fighter is pushed less by the same hit, and only a little', async () => {
  const {fighters} = (await startBattle(engine, 'nikhil', 'sarthak')).battle;
  assert.ok(fighters[0].char.weight < fighters[1].char.weight);
  const weights = Object.values(fighterKits).map(kit => kit.weight);
  assert.ok(Math.max(...weights) / Math.min(...weights) < 1.16);
});

test('Siddhant\'s two lanyards swing, stay near the chest and go away with the fighter', async () => {
  const m = await startBattle(engine, 'siddhant', 'hetav'), {battle} = m, rig = battle.rigs[0];
  const straps = rig.root.getObjectByName('siddhant-lanyards');
  const cards = straps.children.filter((_, i) => i % 2 === 0), chest = straps.position.clone(), spot = straps.position.clone();
  assert.equal(cards.length, 2);
  let least = 9, most = 0;
  m.input.moveX = 1;
  for (let i = 0; i < 90; i++) {
    if (i === 40) m.input.moveX = -1;
    m.tick();
    rig.root.updateWorldMatrix(true, true);
    rig.j.Spine1.bone.getWorldPosition(chest);
    const gap = cards[0].getWorldPosition(spot).distanceTo(chest);
    least = Math.min(least, gap); most = Math.max(most, gap);
  }
  assert.ok(most - least > .004, 'they swing');
  assert.ok(most < .5 && least > .02, `${least} to ${most}`);
  let freed = 0;
  straps.traverse(part => part.geometry?.addEventListener('dispose', () => freed++));
  battle.dispose();
  assert.equal(freed, 4);
});
