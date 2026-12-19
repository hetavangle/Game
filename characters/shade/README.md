# Shade

Pick **Play As → Shade → FIGHT!** in Chapter 1. Shade is fourth, next to Deepam. The local guest roster includes both fighters. The online service has not been changed.

## Eclipse Break

Fill SHAKTI and press **L** or **Space**, or tap **SUPER** on mobile. Shade adjusts his glasses, dashes twice through blue and violet afterimages, then launches the opponent with a rising kick. The first two strikes produce reactions. The kick applies 30 damage once. A parry or shield can stop it.

| Input | Attack |
| --- | --- |
| J | Flicker |
| K | Piston Heel |
| J, J, J | Razor Elbow |
| J, J, K | Halo Kick |
| K, K | Breaker Heel |
| Forward + K | Vault Knee |
| Down + K | Ankle Reap |

## Files

- Open `Shade-Eclipse.blend` in Blender 5.3. The active action is `eclipse_break`. The model has 52 joints and three packed 2048 px textures.
- `shade-eclipse.glb` has 55,000 triangles. `shade-eclipse-mobile.glb` has 24,000 triangles and a 1024 px color map. The installer publishes them locally as `models/shade.glb` and `models/mobile/shade.glb`.
- Both files have 19 new actions covering 13 strikes, a stance, two walks, a block, a crouch and the super. Jump, hit, knockdown, getup and the victory dance carry over. The original `Shade.blend`, `shade.glb` and `shade-mobile.glb` remain available as the previous version.
- `tools/animate-shade.mjs` builds the skeletal actions and `tools/shade-moves.mjs` specifies contact times and reach. The game controls the fingers. The eclipse, camera, dash across the stage, effects, opponent and damage run in `tools/shade-eclipse.js`. The Blender action shows the body motion in place.
- `Eclipse-Break.png`, `Eclipse-Heel.png` and `Eclipse-Mobile.png` show the super in the game.

## Build and test

From `D:\Game\src-rebuild`, run `npm run build` and `npm run preview -- --host 127.0.0.1 --port 4173`. Run `node tools/test-shade.mjs` to check strike timings, super damage, parries, shields and cleanup. Run `python tools/smoke-shade.py` with Playwright and Chromium installed to exercise guest selection, desktop controls and the super, then run the super again in mobile emulation. For consistent input checks the test holds the CPU still and triggers a charged super. The test saves screenshots in the current directory.

## Regenerate the rig from the original T-pose

These commands use Blender 5.3, Node.js and Python with NumPy and Pillow. They regenerate the GLBs and Blender file in this folder. Save any manual edits separately first.

```powershell
$blender = 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
$inputModel = Join-Path $HOME 'Downloads\meshy-model-20261219-1351.glb'
$work = Join-Path $env:TEMP 'shade-1351'
& $blender -b --factory-startup --python-exit-code 1 -P tools/simplify-shade.py -- $inputModel $work
python tools/rig-shade.py $inputModel $work
node tools/animate-shade.mjs
& $blender -b --factory-startup --python-exit-code 1 -P tools/blend-eclipse.py
node tools/install-deepam.mjs
npm run build
```

The shared installer uses `tools/shade-roster.mjs`, `tools/install-eclipse.mjs` and the original mirror under `D:\Game\_latest`. It checks existing files and stops if their contents differ from the expected versions. It installs the local fighters into the root game and Vite public directory. The import map keeps the main script and lazy chunks on the same module URL.
