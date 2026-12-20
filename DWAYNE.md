# Dwayne

Pick Dwayne after Tushar in Chapter 1 of the local guest game. With a full super meter, press **L** to use **Hack Attack**. Dwayne sits at a desk, opens his laptop and types. The opponent checks their buzzing phone. On a successful hit, a fictional Campus Pay alert shows a $1,000 deduction and the opponent recoils. The five-second move deals 30 damage. A parry or shield prevents the debit. The wallet and phone exist only in the animation.

The source is meshy-model-20261219-1520.glb, kept unchanged in Downloads. The local derivative preserves its original textures and has 22 joints, fitted sleeve weights, and 26 fighting clips.

Run `node --test tools/test-dwayne-arcade-debit.mjs` to check the scene timing and hit outcomes. After `npm run build`, run `python tools/smoke-skill-motion.py` with Playwright installed to exercise the full roster in Chromium.
