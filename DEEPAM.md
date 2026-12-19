# Deepam SchoolBoy

Open the local preview, choose **Play as a guest**, then **Play As**, **Deepam SchoolBoy**, and **FIGHT!**. Deepam has his own portrait and 52-joint Meshy model. None of the original characters or donor GLBs is replaced.

The new model uses Ravi's 24 base clips and Amitabh's push kick and rising uppercut. The original unanimated Meshy file remains untouched. This is a local/offline modification; no online services or published builds were changed.

From this folder use `npm run build`, then `npm run preview -- --host 127.0.0.1 --port 4173`.

The source asset can be rebuilt with `node tools/retarget-deepam.mjs` and installed locally with `node tools/install-deepam.mjs`. The untouched mirror under `D:\Game\_latest` is the baseline for the patch.
