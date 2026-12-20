# Hetav (local fighter)

Open the local game preview and choose Play As > Hetav (the fifth tile in Chapter 1, after Shade). Press J for the phone strike, K for Headline Kick, and L when Shakti is full for **Latest Tech News**. The super sends two paper planes and an unfolding newspaper across the arena and uses the existing meter, damage and parry rules.

The active source is meshy-model-20261219-1413.glb. It was static and includes its own textures; the playable asset preserves them. The source file in Downloads is unchanged. The playable model at public/models/hetav.glb has a 22-bone fitted humanoid rig, normalized weights, and 26 retargeted game clips. The game mesh was reduced from the high-resolution export before rigging. Desktop and mobile asset paths both resolve to the animated GLB. Hetav's portrait is rendered from that character, not a donor face.

Build with npm run build. Local preview: npm run preview -- --host 127.0.0.1 --port 4183. Test props and super fixtures with node tools/test-hetav.mjs. The optional Chromium integration test is python tools/smoke-hetav.py (Playwright and a compatible Chromium required).

Rebuild steps: tools/prepare-hetav.py (Blender background with the 1413 download), tools/rig-hetav.mjs (static-1413.glb to bind-1413.glb), tools/retarget-hetav.mjs (bind-1413.glb to hetav-1413.glb), then tools/install-deepam.mjs (shared local roster installer). The character uses original prop geometry and local animation donors; no online match/server behavior was changed.
