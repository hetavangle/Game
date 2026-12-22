# PCCE Showdown

A campus-themed 3D fighting game for the browser. Pick from 19 fighters in the local build, each with their own 12–15 second super, and take on the CPU at PCCE Goa, the swimming pool or the DevFest hall, or challenge a friend online with a 4-character room code.

**[Play PCCE Showdown](https://fightkaro-clone.vercel.app/)**

## Run locally

Install Node.js 22.12 or newer, then run:

```sh
npm ci
npm run dev
```

Use the local URL printed by Vite. On desktop, move with **A/D** or the arrow keys, punch with **J**, kick with **K**, grab with **I**, and use **L** or **Space** for your super when the meter is full. On phones, use the on-screen controls in landscape.

## Build and test

```sh
npm run check
npm test
npm run build
npm run preview
```

The production build is a static site in `dist/`. Source maps are omitted from production builds; set `GAME_SOURCEMAPS=1` before running `npm run game:sync` or `npm run dev` if you need them locally. CPU matches don’t require an account or a separate server.

## Project layout

- `src/ui/` and `src/GameShell.jsx`: React screens, character selection, and HUD.
- `src/engine/runtime/`: combat, animation, physics (`fight-physics.js`, `skill-motion.js`, `local-strike-motion.js`), CPU behavior, and arena effects.
- `src/engine/files.json`: engine module order.
- `src/engine/runtime/pool-arena.js`, `devfest-arena.js`: swimming pool and DevFest hall arenas. Arena IDs are listed in `rules/local-lineup.js`.
- `src/engine/chunks/rooms.js`: WebRTC peer-to-peer room signaling (PeerJS broker + `/api/ice` STUN/TURN endpoint) for **Play with a Friend**.
- `src/engine/fighters/`: one file per fighter with its moves, stance, sounds and super. See [docs/fighters.md](docs/fighters.md) to change one or add a new one.
- `characters/`: active source fighter models, portraits, audio, and reusable rig templates (`tools/game-build/fighter-assets.mjs` copies them into `public/`).
- `public/`: served static assets (shared compact `.glb` models across desktop and mobile except `models/mobile/shade.glb`).
- `tools/`: build, asset preparation, and regression tests.

Edit the source files rather than generated output. Vite runs the game source build automatically. Fighter models load in the background so the title and character menu can open before all downloads finish.
