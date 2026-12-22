# Fighters

Each campus fighter is described by one file: `src/engine/fighters/<id>.js`. It calls `defineFighter(id, kit)`, and every table the engine reads (moves, colours, text, sounds, super) is filled from that kit. `siddhant.js` is the complete example, with its own profile, super class, props and lanyards.

## Add a fighter

1. Put the model in `characters/<id>/` and the portrait in `public/faces/<id>.webp`, as the other fighters do.
2. Copy `src/engine/fighters/siddhant.js` to `src/engine/fighters/<id>.js` and change it.
3. Add `fighters/<id>.js` to `src/engine/files.json`, next to the other fighters.
4. Add the id to `src/engine/rules/local-lineup.js`.
5. Run `npm run game:sync`, `node tools/fighter-table.mjs --write`, then `npm test`.

The tests fail if the new fighter shares an opener, pose, colour, sign, camera track, main strike or sound with somebody else, if the super is shorter than 12 or longer than 15 seconds, or if it leaves anything behind after a hit, parry or cut-off.

## The kit

| Field | What it does |
| --- | --- |
| `color`, `weight` | Accent for ribbons, lights and shockwaves. Weight (0.94–1.08) divides the knockback taken. |
| `profile`, `model`, `commentary` | Names, movement numbers, lines, headlines and the model file. The older fighters keep these in the shared tables. |
| `strikes` | One recorded clip per move. Reach and height never change with the clip, so hits stay fair. |
| `style` | Strike feel: load, follow-through, dip, turn, guard, pace. |
| `stance` | Base clip plus the arms, lean, sway, guard and hurt pose that give the fighter an own outline. |
| `sound` | Recipes built from `tone`, `hiss` and `notes`. Needed: `swing hit heavy block jump land step intro boom sting bed`. |
| `wear(rig)` | Optional accessories. Returns `{update(dt), dispose()}`. |
| `super` | See below. |

Arms are written `superArms([shoulder forward, shoulder out, elbow, open hand, twist], left)`, right arm first, in radians.

A clip that is not in the fighter's own model comes from `characters/shared/motion-pack.bin`. To add one, list it in `tools/build-motion-pack.mjs`, run that script, and add its contact time to `strikeContacts` in `src/engine/runtime/fighter-kit.js`.

## Supers

A super has four acts. The kit writes Acts I, II and IV as beats in `super.acts`. Act III is the super class in `superMoveRegistry[id]`; it owns the props, the hit and the parry window.

- **Act I**: opener clip, stance, prop, first line.
- **Act II**: the build-up. The arena takes on the kit's `sky`, and the `motif` signs gather.
- **Act III**: the attack. A hit plays 0.45 s of the action at 35% speed.
- **Act IV**: the fighter's own ending. A parry skips it.

A beat is `{for: seconds, clip: [name, from, to]}` or `{for: seconds, arms: superArms arguments}`, plus any of:

| Key | Effect |
| --- | --- |
| `body`, `legs`, `wave` | Extra joint angles. `wave` keeps a joint moving: `{joint: [size, times per second, phase]}`. |
| `turn`, `spin`, `hop`, `dx`, `dip`, `shift`, `snap` | Facing (0 rival, 1 camera), whole turns, jump, step, crouch, lean, speed into the pose. |
| `cam`, `far`, `roll`, `cut` | A shot from `superShots`, its distance and tilt, and whether to cut to it. |
| `cue`, `cues` | Sound at the start, and sounds at given seconds into the beat. |
| `say`, `reply`, `sign` | Lines and a sign above the fighter. |
| `ring`, `spark`, `shake`, `cheer`, `flash` | Shockwave, particles, camera shake, crowd, photo flashes. |
| `held`, `tilt`, `toss`, `spins`, `drop` | Shows the kit's `prop` in the hand, turns it, throws it up, or lets it fall. |

`motif.path(i, n, t, power)` returns `[x, y, z, scale, roll, yaw]` for each sign. `super.set` is an optional class with `root` and `step(t, {act, cx, dir, into, left})` for scenery in the opening acts.

### Rules a super class must keep

- Extend `ou`, move only in `step(dt)`, and use no timers.
- Return true from `parryOpen()` for at least 0.25 s, ending just before the hit.
- Deal damage only through `landSuperHit()`. It handles a late parry.
- Release everything in `dispose()`. `disposeTree(root)` does this for a group.

### Phase times

Seconds after the super starts, measured in the real 60 Hz match. Only the first press away from the attacker inside Act III counts as a parry try, so guarding early does not work. A press up to 0.15 s before the hit also counts. Online matches have no super parry.

<!-- phases:start -->
| Fighter | Super | Act I | Act II | Act III | Parry window | Hit | Act IV | End |
| --- | --- | --: | --: | --: | --: | --: | --: | --: |
| hetav | LATEST TECH NEWS | 0.00 | 2.40 | 5.05 | 8.42–8.67 | 8.68 | 10.90 | 13.20 |
| kenneth | DRONE SWARM | 0.00 | 2.50 | 5.05 | 8.63–8.93 | 8.95 | 10.90 | 13.20 |
| shade | ECLIPSE BREAK | 0.00 | 2.35 | 5.10 | 8.53–8.87 | 8.88 | 10.95 | 13.30 |
| abhishek | AMBASSADOR KE SAMNE | 0.00 | 2.30 | 4.60 | 9.07–9.38 | 9.40 | 11.45 | 13.65 |
| aryan | PLACEMENT DAY | 0.00 | 1.65 | 3.35 | 9.43–9.83 | 9.85 | 11.95 | 13.85 |
| tushar | JOSHUA ATTACK | 0.00 | 2.50 | 5.00 | 8.42–8.75 | 8.77 | 10.85 | 13.15 |
| dwayne | HACK ATTACK | 0.00 | 2.45 | 5.00 | 8.63–8.97 | 8.98 | 10.85 | 13.15 |
| dhruv_singer | HIGH NOTE ENCORE | 0.00 | 2.50 | 5.00 | 8.58–8.90 | 8.92 | 10.85 | 13.15 |
| sarthak | GADDI SE UDHA DUNGA | 0.00 | 2.40 | 5.00 | 7.10–7.42 | 7.43 | 10.85 | 13.15 |
| nikhil | CANTEEN CHAOS | 0.00 | 2.00 | 4.00 | 9.48–9.77 | 9.78 | 12.25 | 14.15 |
| ayush | TRUST ME BRO | 0.00 | 2.45 | 5.00 | 8.60–8.88 | 8.90 | 10.85 | 13.15 |
| deepam_schoolboy | BOOK BARRAGE | 0.00 | 2.50 | 5.00 | 8.13–8.53 | 8.60 | 10.85 | 13.15 |
| rishi | LITTI CHOKHA EXPRESS | 0.00 | 2.30 | 4.60 | 9.28–9.62 | 9.63 | 11.45 | 13.65 |
| akash | BOWLED OVER | 0.00 | 2.00 | 4.00 | 9.68–10.02 | 10.03 | 12.25 | 14.15 |
| taksh | POSTER DUNK | 0.00 | 2.20 | 4.45 | 8.78–9.17 | 9.18 | 11.60 | 13.70 |
| shishir | DUMBBELL THROW | 0.00 | 2.25 | 4.30 | 8.68–9.07 | 9.08 | 11.65 | 13.75 |
| hrushikesh | COMPLAINT ESCALATION | 0.00 | 1.65 | 3.60 | 9.38–9.72 | 9.73 | 12.45 | 14.35 |
| shaurya | MERE PAAS CLAUDE PRO MAX HAI | 0.00 | 2.45 | 4.95 | 8.38–8.68 | 8.70 | 10.80 | 13.10 |
| siddhant | DEMO DAY KEYNOTE | 0.00 | 2.60 | 5.65 | 8.88–9.28 | 9.30 | 11.70 | 13.90 |
<!-- phases:end -->

## Shared parts

| File in `src/engine/runtime/` | Job |
| --- | --- |
| `fighter-kit.js` | `defineFighter`, stances, small props |
| `motion-pack.js` | Loads the shared clips and fits them to each skeleton |
| `super-director.js` | Beats, camera shots, stage light, signs, props, clean-up |
| `sound-cues.js` | Sound recipes and `CueGroup`, which stops everything it started |
| `fight-feel.js` | Hit-stop, body lag, footsteps, dust, landing and impact cues |

Combat runs at a fixed 60 steps a second. Everything in `fight-feel.js` except the hit-stop table is drawn on top and cannot change a result.
