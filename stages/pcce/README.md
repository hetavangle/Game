# PCCE Goa courtyard

PCCE Goa opens by default in local guest play. Use the Stage row or T to cycle through the four local stages. Online rooms use the original three stage IDs. Story encounters keep their assigned arenas.

This is a stylized mesh built from two campus references. The courtyard artwork is original. The concrete frame, vertical letters, windows, ramp and palms are generated locally in `tools/pcce-stage.js`. The stage has no external texture requests.

From `src-rebuild`, run `node tools/install-deepam.mjs` to regenerate the local game bundle, then `npm run build`. The shared installer checks the current bundle before replacing it. Run `python tools/smoke-campus.py` with Playwright and Chromium to verify the stage picker and a guest fight on desktop and emulated mobile.
