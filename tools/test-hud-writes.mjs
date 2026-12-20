import test from 'node:test';
import assert from 'node:assert/strict';
import { setHudText, setHudAttribute, setHudPercent } from '../src/engine/rules/hud-writes.js';

test('HUD text updates only when it changes', () => {
  let value = 'ready', writes = 0;
  const node = {
    get textContent() { return value; },
    set textContent(next) { value = next; writes++; },
  };
  setHudText(node, 'ready');
  setHudText(node, 'go');
  setHudText(node, 'go');
  assert.equal(value, 'go');
  assert.equal(writes, 1);
});

test('HUD attributes skip identical writes and tolerate missing nodes', () => {
  let value = null, writes = 0;
  const node = {
    getAttribute: () => value,
    setAttribute: (key, next) => { assert.equal(key, 'aria-disabled'); value = next; writes++; },
  };
  setHudAttribute(null, 'aria-disabled', 'true');
  setHudAttribute(node, 'aria-disabled', 'true');
  setHudAttribute(node, 'aria-disabled', 'true');
  setHudAttribute(node, 'aria-disabled', 'false');
  assert.equal(value, 'false');
  assert.equal(writes, 2);
});

test('HUD percentages update width only on change', () => {
  let value = '0%', writes = 0;
  const style = {
    get width() { return value; },
    set width(next) { value = next; writes++; },
  };
  const node = { style };
  setHudPercent(node, 0);
  setHudPercent(node, 30);
  setHudPercent(node, 30);
  setHudPercent(node, 75);
  assert.equal(value, '75%');
  assert.equal(writes, 2);
});
