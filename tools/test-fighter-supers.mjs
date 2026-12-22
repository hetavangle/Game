import assert from 'node:assert/strict';
import {test} from 'node:test';
import {LOCAL_FIGHTERS} from '../src/engine/rules/local-lineup.js';
import {battleParts, loadEngine, startBattle} from './headless-engine.mjs';
import {phaseTable, writtenTable} from './fighter-table.mjs';

const engine = loadEngine([...battleParts, 'fighterProfiles']);

/** Plays one real super. `act` runs before each frame and may press keys or break things off. */
async function play(id, side, act = () => {}) {
  const rival = id === 'hetav' ? 'tushar' : 'hetav';
  const m = await startBattle(engine, ...(side ? [rival, id] : [id, rival])), {battle} = m;
  const caster = battle.fighters[side], target = battle.fighters[1 - side];
  // Only a human defender can parry, so put the player on the other side.
  battle.playerSide = 1 - side;
  m.tick(5);
  const things = m.scene.children.length;
  battle.triggerSuper(side, false);
  const move = battle.superMove;
  let frames = 0, still = 0, longest = 0, last = null, hits = 0, at = null;
  while (battle.phase === 'super' && frames < 1500) {
    if (act({m, battle, move, frames, target}) === 'stop') break;
    const hp = target.hp;
    m.tick();
    frames++;
    if (target.hp < hp) hits++, at ??= frames;
    for (const v of [...Object.values(move.casterPose ?? {}), ...Object.values(move.casterTf ?? {}), ...m.shots.at(-1), target.x, target.y]) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${id} frame ${frames}`);
    const now = battle.rigs[side].j.RightForeArm.bone.quaternion.toArray().concat(battle.rigs[side].j.LeftArm.bone.quaternion.toArray(), m.shots.at(-1));
    still = last && now.every((v, i) => Math.abs(v - last[i]) < 1e-5) ? still + 1 : 0;
    longest = Math.max(longest, still);
    last = now;
  }
  return {m, battle, caster, target, move, frames, longest, hits, at, things};
}
function assertClean({m, battle, things}, what) {
  m.sound.tick(.2);
  assert.equal(m.scene.children.length, things, what + ' leaves something in the arena');
  const left = [...m.sound.live];
  assert.ok(left.every(s => s.until <= m.sound.ctx.currentTime + 1), what + ' leaves a sound running');
  assert.equal(battle.superMove, null, what);
  battle.dispose();
}
const away = ({battle, move, m, target}, pressed) => { m.input.moveX = pressed ? Math.sign(target.x - battle.fighters[1 - target.side].x) : 0; };

for (const side of [0, 1]) for (const id of LOCAL_FIGHTERS) test(`${id} from side ${side}: hit, parry, late parry and cut-offs all end cleanly`, async () => {
  const hit = await play(id, side);
  assert.equal(hit.battle.phase, 'fight');
  assert.ok(hit.frames / 60 >= 12 && hit.frames / 60 <= 15, `${hit.frames / 60}s`);
  assert.ok(hit.target.hp < 100 && hit.hits >= 1);
  assert.ok(hit.longest < 18, `picture stands still for ${hit.longest} frames`);
  assert.ok(hit.battle.fighters.every(f => f.state !== 'frozen' && f.state !== 'super'));
  const strongest = 100 - hit.target.hp;
  assertClean(hit, 'a hit');

  // Pressing away the moment the window opens. Nothing may hurt, and the ending is skipped.
  let opened = 0;
  const parried = await play(id, side, s => { if (s.move.parryOpen()) opened++; away(s, opened > 3); });
  assert.ok(opened, 'has a parry window');
  assert.ok(parried.move.parried, 'can be parried');
  assert.equal(parried.target.hp, 100);
  assert.ok(parried.frames < hit.frames - 90, 'a parry skips the ending');
  assert.equal(parried.battle.phase, 'fight');
  assertClean(parried, 'a parry');

  // Holding away from the start is not a parry.
  const held = await play(id, side, s => away(s, true));
  assert.ok(!held.move.parried && held.target.hp === 100 - strongest);
  assertClean(held, 'a held guard');

  // Tapping while nothing can be parried yet must not use up the real try.
  let seen = 0;
  const patient = await play(id, side, s => { if (s.move.parryOpen()) seen++; away(s, s.frames < 60 ? s.frames % 20 < 5 : seen > 3); });
  assert.ok(patient.move.parried, 'early taps do not block a real parry');
  patient.battle.dispose();

  // A tap just before contact counts even when the window itself has closed.
  const late = await play(id, side, s => away(s, s.frames >= hit.at - 5));
  assert.ok(late.move.parried && late.target.hp === 100, 'a tap right before contact parries');
  assertClean(late, 'a late parry');

  // Thrown away in the middle of each act: a quit, a lost connection or a new match.
  for (const at of [40, 200, 500, hit.frames - 40]) {
    const cut = await play(id, side, s => s.frames >= at ? 'stop' : null);
    cut.battle.dispose();
    cut.m.sound.tick(.2);
    assert.equal(cut.m.sound.live.size, 0, `cut at ${at} leaves a sound`);
    assert.ok(cut.m.scene.children.length <= cut.things - 2, `cut at ${at} leaves something in the arena`);
  }
});

test('the phase table in docs/fighters.md is what the game really does', async () => {
  assert.equal(writtenTable(), await phaseTable(engine), 'run: node tools/fighter-table.mjs --write');
});

test('a new round after a super starts clean', async () => {
  const {m, battle, things} = await play('siddhant', 0, s => s.frames > 300 ? 'stop' : null);
  battle.superMove.dispose();
  battle.superMove = null;
  battle.startRound(false);
  battle.setPhase('fight');
  m.tick(5);
  assert.equal(m.scene.children.length, things);
  assert.ok(battle.fighters.every(f => f.state === 'idle' && f.hp === 100));
  battle.dispose();
});
