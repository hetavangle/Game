// Compatibility entry point. Prefer npm run game:sync.
process.argv[2] ??= '--write';
await import('./build-game.mjs');
