import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const source = await readFile(new URL('../src/engine/runtime/fighter-motion.js', import.meta.url), 'utf8');
const {record, show, changed, room, tint} = new Function('restoreLocalStrikeRig', `${source}
return {record: recordFighterStep, show: showFighterStep, changed: rigPoseChanged, room: hitRoom, tint: popupColor};`)(() => {});
const fighter = x => ({x, y: 0, stateFrames: 4, walkDistance: 1, state: 'walk', attack: null});

test('fighters are drawn between two combat steps and then put back exactly', () => {
  const battle = {fighters: [fighter(-1), fighter(1)]}, [a] = battle.fighters;
  record(battle);
  Object.assign(a, {x: -.96, stateFrames: 5, walkDistance: 1.04});
  const restore = show(battle, .25);
  assert.ok(Math.abs(a.x + .99) < 1e-9);
  assert.equal(a.stateFrames, 4.25);
  restore();
  assert.deepEqual([a.x, a.stateFrames, a.walkDistance], [-.96, 5, 1.04]);
});

test('attacks ease between frames, and hit stop holds the contact frame', () => {
  const battle = {fighters: [fighter(-1), fighter(1)]}, [a] = battle.fighters;
  const attack = {frame: 6};
  Object.assign(a, {state: 'attack', attack});
  record(battle);
  let restore = show(battle, .4);
  assert.equal(attack.frame, 6);
  restore();
  attack.frame = 7;
  restore = show(battle, .5);
  assert.equal(attack.frame, 6.5);
  restore();
  assert.equal(attack.frame, 7);
});

test('resets, new moves and online guests are never blended', () => {
  const battle = {fighters: [fighter(-3), fighter(1)]}, [a] = battle.fighters;
  record(battle);
  Object.assign(a, {x: 2, state: 'attack', stateFrames: 0, attack: {frame: 0}});
  show(battle, .5);
  assert.deepEqual([a.x, a.stateFrames, a.attack.frame], [2, 0, 0]);
  battle.isGuest = true;
  a.x = 2.04;
  show(battle, .5);
  assert.equal(a.x, 2.04);
});

test('pose blending starts on a pose switch or restarted move, not on a loop', () => {
  const clip = (time, loop) => ({kind: 'clip', name: 'jab', time, loop});
  assert.equal(changed(clip(.4), {kind: 'pose'}), true);
  assert.equal(changed(clip(.4), clip(0)), true);
  assert.equal(changed(clip(.4), clip(.41)), false);
  assert.equal(changed(clip(.9, true), clip(0, true)), false);
});

test('a struck fighter is drawn clear of the attacker, including at the edge', () => {
  const settle = battle => { for (let i = 0; i < 60; i++) room(battle, 1 / 60); return room(battle, 1 / 60); };
  for (const dir of [1, -1]) {
    const hurt = {...fighter(dir * .72), state: 'knockdown', facing: -dir}, hitter = {...fighter(0), state: 'attack', facing: dir};
    const battle = {phase: 'fight', fighters: [hitter, hurt]};
    const first = Math.abs(room(battle, 1 / 60)[1]);
    assert.ok(first > 0 && first < .25);
    let [a, b] = settle(battle);
    assert.ok(Math.abs(Math.abs(hurt.x + b - hitter.x - a) - 1.2) < 1e-3);
    assert.equal(hurt.x, dir * .72);
    hurt.x = dir * 6.5; hitter.x = dir * 5.78;
    [a, b] = settle(battle);
    assert.ok(Math.abs(hurt.x + b) <= 6.701);
    assert.ok(Math.abs(Math.abs(hurt.x + b - hitter.x - a) - 1.2) < 1e-3);
    hurt.x = dir * 3; hitter.x = 0;
    assert.ok(settle(battle).every(v => Math.abs(v) < 1e-3));
  }
});

test('popup colours are lifted for contrast and other values pass through', () => {
  assert.equal(tint('#000000'), 'rgb(140, 140, 140)');
  assert.equal(tint('gold'), 'gold');
});
