import assert from 'node:assert/strict';
import { test } from 'node:test';
import { objectAt, one } from './game-build/patch-utils.mjs';
import { fighters } from './game-build/fighter-assets.mjs';

test('patch anchors must match exactly once, even when overlap is possible', () => {
  assert.equal(one('first OLD last', 'OLD', 'NEW'), 'first NEW last');
  assert.throws(() => one('missing', 'OLD', 'NEW'), /one bundle anchor/);
  assert.throws(() => one('aaa', 'aa', 'x'), /one bundle anchor/);
});

test('fighter tables preserve nested records and braces in quoted strings', () => {
  const text = 'earlier:{a:0},fighters={id:{a:{b:"}"}},next:{a:1}}';
  assert.equal(objectAt(text, 'id:{', text.indexOf('fighters')), '{a:{b:"}"}}');
  assert.throws(() => objectAt('fighters={id:{a:1', 'id:{', 0), /Unclosed/);
  assert.throws(() => objectAt(text, 'missing:{', 0), /Missing object/);
  assert.throws(() => objectAt(text, 'id:{', -1), /Missing base table/);
});

test('each custom fighter has a unique asset identity', () => {
  assert.equal(fighters.length, 9);
  assert.equal(new Set(fighters.map(fighter => fighter.id)).size, fighters.length);
});
