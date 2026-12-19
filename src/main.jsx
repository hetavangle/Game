import React from 'react';
import { createPortal, flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { GameShell } from './GameShell.jsx';
import { bindEarlyLegalNotice, loadGameEngine } from './engine-bridge.mjs';

const mount = document.getElementById('game-ui-root');
const status = document.getElementById('game-boot-status');

async function startGame() {
  // The existing engine expects the canvas and screens as direct body children.
  // Commit this one-time React render before the engine binds any DOM nodes.
  const root = createRoot(mount);
  flushSync(() => root.render(createPortal(<GameShell />, document.body)));
  bindEarlyLegalNotice(document, window);
  mount.dataset.ready = 'true';
  status.remove();

  // The import map maps legacy lazy chunks back to this exact versioned URL.
  // Leave the engine outside Vite's bundling so its lazy relative imports work.
  await loadGameEngine(document);
}

startGame().catch(error => {
  console.error('Could not start the game', error);
  const message = document.getElementById('game-boot-status') ??
    document.getElementById('loading')?.querySelector('p');
  if (message) message.textContent = 'Could not start the game. Refresh to try again.';
});
