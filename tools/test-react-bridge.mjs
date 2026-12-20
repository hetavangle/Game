import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { getEngineEntry, loadGameEngine } from '../src/engine-bridge.mjs';

test('React chooses the same engine module as the original lazy import alias', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const entry = html.match(/<meta name="game-engine-entry" content="([^"]+)">/)?.[1];
  const map = JSON.parse(html.match(/<script type="importmap">([^<]+)<\/script>/)?.[1]);
  assert.equal(getEngineEntry({ querySelector: () => ({ content: entry }) }), entry);
  assert.equal(map.imports['/assets/main-_enmwo5C.js?v=2'], entry);
  assert.match(html, /src="\/src\/main\.jsx"/);
  assert.doesNotMatch(html, /<canvas id="game"/);
  assert.throws(() => getEngineEntry({ querySelector: () => ({ content: 'https://example.com/' }) }));
});

test('startup skips the notice without recording acceptance', () => {
  for (const path of ['GameShell.jsx', 'main.jsx', 'engine-bridge.mjs']) {
    const source = readFileSync(new URL('../src/' + path, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /LegalNotice|legal-ok|legal-v1/);
  }
});

test('loads the public engine as a browser module with the exact preload URL', async () => {
  const url = '/assets/main-engine.js?v=source-1234';
  const handlers = {};
  const script = {
    addEventListener(event,handler,options) {
      assert.equal(options.once,true);
      handlers[event] = handler;
    },
  };
  const doc = {
    querySelector: () => ({ content: url }),
    createElement: tag => { assert.equal(tag,'script'); return script; },
    head: { append(node) {
      assert.equal(node,script);
      assert.equal(node.type,'module');
      assert.equal(node.crossOrigin,'anonymous');
      assert.equal(node.src,url);
      assert(!node.src.includes('&import'));
      handlers.load();
    } },
  };
  await loadGameEngine(doc);
});

test('reports a missing game engine instead of silently hiding an error', async () => {
  const handlers = {};
  let removed = false;
  const doc = {
    querySelector: () => ({ content: '/assets/main-engine.js?v=bad-build' }),
    createElement: () => ({
      addEventListener(event,handler) { handlers[event] = handler; },
      remove() { removed = true; },
    }),
    head: { append() { handlers.error(); } },
  };
  await assert.rejects(loadGameEngine(doc), /Could not load the game engine/);
  assert(removed);
});
