/* Rishi: a cook's hands. Rolls, presses and slaps, with a planted base. */
defineFighter("rishi", {
  color: 0xf7bd60, weight: 1.05, style: [.21, .23, .033, .17, .13, .19],
  strikes: {jab: "q_jab", cross: "g_elbow", kick: "k_kneekick", uppercut: "bodypunch", roundhouse: "roundhouse_m", finisher: "mmaround", lowJab: "q_midjab",
    sweep: "sweep", special1: "headbutt", special2: "spinkick", airPunch: "elbowupper", airKick: "flyingkick", grab: "elbowhead"},
  stance: {clip: "k_stance", pace: .9, lean: .04, dip: .04, sway: [.05, .65],
    arms: superArms([1.05, -.1, 1.45, .8], [1.15, -.1, 1.55, .8]), guard: superArms([1.4, -.3, 1.6, .9], [1.65, -.35, 1.75, .9]),
    hurt: [.22, -.12, .02], ouch: superArms([.85, -.1, 1.9, .9], [.95, -.1, 1.9, .9])},
  sound: {
    swing: hiss("bandpass", 1100, 500, .13, .32), hit: hiss("lowpass", 900, 300, .06, .6).concat(tone("sine", 200, 120, .06, .3)),
    heavy: tone("sine", 145, 48, .24, .66).concat(hiss("lowpass", 700, 200, .14, .5)), block: hiss("lowpass", 1100, 500, .07, .5).concat(tone("sine", 230, 180, .05, .2)),
    jump: tone("triangle", 200, 380, .14, .12), land: tone("sine", 106, 46, .14, .38), step: hiss("lowpass", 520, 190, .055, .15),
    intro: hiss("bandpass", 420, 1500, .7, .4, 0, 0, 1.4, .25).concat(notes("triangle", [62, 65, 69], .16, .4, .2)),
    roll: tone("triangle", 150, 210, .16, .2).concat(tone("triangle", 210, 150, .16, .2, .18), tone("triangle", 150, 210, .16, .2, .36), tone("triangle", 210, 150, .16, .2, .54)),
    crackle: [0, .07, .11, .2, .26, .37, .41, .52, .6, .66].flatMap((at, i) => hiss("bandpass", 2600 + i % 3 * 900, 1800, .018, .5, at, i % 2 ? .4 : -.4, 3)).concat(hiss("bandpass", 380, 900, .75, .26, 0, 0, 1, .2)),
    ghee: tone("sine", 300, 880, .5, .14, 0, 0, .1).concat(hiss("highpass", 5200, 7000, .6, .2, .1)),
    boom: hiss("bandpass", 500, 90, 1.1, .9).concat(tone("sine", 116, 31, 1.1, 1), notes("triangle", [50, 57, 62, 65], .02, .8, .14)),
    sting: notes("triangle", [69, 67, 65, 62, 69], .11, .36, .22).concat(tone("sine", 165, 62, .16, .5, .5)),
    bed: {every: .24, steps: [tone("triangle", 73, 70, .18, .36), hiss("bandpass", 3000, 2200, .02, .3, 0, .4, 3), tone("triangle", 87, 84, .16, .26), hiss("bandpass", 2600, 2000, .02, .3, 0, -.4, 3)]}
  },
  super: {
    core: 6, sky: [0x260f08, 0x7b2f12, 0xf29a3a],
    motif: {count: 15, size: .24, colors: [0xf7bd60, 0xff7a2a, 0xffe6b0],
      glyphs: [g => { g.beginPath(); g.arc(32, 32, 23, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; for (const [px, py] of [[24, 24], [38, 28], [28, 40]]) { g.beginPath(); g.arc(px, py, 4, 0, 7); g.fill(); } }, g => { g.beginPath(); g.moveTo(32, 5); g.quadraticCurveTo(52, 26, 46, 44); g.quadraticCurveTo(32, 64, 18, 44); g.quadraticCurveTo(16, 30, 27, 25); g.quadraticCurveTo(26, 14, 32, 5); g.fill(); }],
      // Littis are juggled in arcs from hand to hand over the embers.
      path: (i, n, t) => { const u = (t * .62 + i / n) % 1, side = i % 2 ? 1 : -1; return [side * (u * 2 - 1) * .95, .75 + 1.75 * 4 * u * (1 - u) * (.72 + .28 * ((i * .6) % 1)), .3 - (i % 3) * .4, 1, t * 5 + i]; }},
    prop: {make: () => propOf(propPart(new D(.17, .14, .025, 28), 0xc9ced6), ...[[-.06, 0], [.06, .02], [0, -.06]].map(([px, pz]) => propPart(new w(.045, 14, 10), 0xb97836, [px, .04, pz], [0, 0, 0], .15)), propPart(new w(.04, 12, 8), 0x9a4a24, [0, .03, .07])), hand: "l", at: [.06, .05, .08]},
    rival: {arms: [[.7, -.2, 1.6, .9], [.7, -.2, 1.6, .9]], body: {headF: .16, spineF: .08}, wave: {headF: [.04, 1.2]}},
    acts: [
      [{for: .85, clip: ["elbowupper", .05, 1.15], cam: "push", cut: true, cue: "intro", turn: .35},
        {for: .8, arms: [[.68, -.25, 1.3, .9], [.68, -.25, 1.3, .9]], body: {headF: .24}, wave: {rShF: [.13, 2.6], lShF: [.13, 2.6, .5]}, cam: "hero", turn: .85, cue: "roll", ring: .9, say: "Haath se banega."},
        {for: .65, arms: [[1, .5, 1.3, .8], [1.45, .3, 1, 1]], body: {headF: .1, headT: -.15}, cam: "side", held: true, turn: .8, cue: "crackle"}],
      [{for: .85, arms: [[1.9, .35, .6, .9], [.9, .5, 1.1, .8]], body: {headF: .1, spineF: .1}, wave: {rShF: [.24, 2.4], rEl: [.2, 2.4, .3]}, cam: "counter", turn: .8, cue: "crackle", spark: 16, sparkAt: .3, sign: "GARAM GARAM!"},
        {for: .75, arms: [[2.55, .25, 1.05, .2], [1.35, .1, 1.2, 1]], body: {headF: -.05}, cam: "orbit", held: true, turn: .8, cue: "ghee", ring: 1.5},
        {for: .7, arms: [[1.5, .85, .5, 1], [2.05, .9, .4, 1]], body: {spineT: -.35, headF: -.1}, dip: .06, cam: "crane", turn: .55, cue: "roll", cheer: .6, spark: 20, shake: .08}],
      [{for: .8, arms: [[1.25, .05, 1.95, .1], [.8, .6, 1.3, 1]], body: {headF: -.1, headS: .1}, cam: "push", turn: .85, cue: "sting", ring: 1},
        {for: 1.4, arms: [[1.35, .3, .7, 1], [1.35, .3, .7, 1]], body: {spineF: .16, headF: .02, headS: .12}, cam: "pull", held: true, turn: .95, flash: 5, cheer: .8, say: "Aur ek plate?"}]
    ]
  }
});
