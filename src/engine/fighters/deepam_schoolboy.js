/* Deepam: textbook form, every move with the elbow tucked and the back straight. */
defineFighter("deepam_schoolboy", {
  color: 0xffd16b, weight: .94, style: [.27, .13, .034, .12, .12, .23],
  strikes: {jab: "bxflurry", cross: "jabcross_m", kick: "kick", uppercut: "bodypunch", roundhouse: "pushkick", finisher: "m_chapeu", lowJab: "g_jab",
    sweep: "sweep360", special1: "elbowhead", special2: "snapkick2", airPunch: "elbowupper", airKick: "k_snapkick", grab: "g_elbowstep"},
  stance: {clip: "stance", pace: 1.2, lean: 0, dip: .005, sway: [.03, 1.1],
    arms: superArms([1.55, -.05, 1.5, .9], [.6, -.1, 1.9, 0]), guard: superArms([1.7, -.25, 1.4, .9], [1.35, -.25, 1.4, .9]),
    hurt: [.05, .3, .05], ouch: superArms([.7, .35, 1.5, .7], [1.6, .55, 1.6, .7])},
  sound: {
    swing: hiss("highpass", 2200, 3600, .08, .24), hit: hiss("bandpass", 1000, 600, .05, .55).concat(tone("sine", 260, 170, .05, .2)),
    heavy: hiss("lowpass", 1300, 300, .12, .6).concat(tone("sine", 168, 64, .2, .55)), block: hiss("bandpass", 800, 500, .06, .55),
    jump: tone("triangle", 470, 940, .1, .1), land: tone("sine", 152, 76, .08, .24), step: tone("triangle", 260, 170, .025, .1),
    intro: tone("triangle", 1568, 1560, .12, .12).concat(...[1, 2, 3, 4, 5].map(i => tone("triangle", i % 2 ? 1245 : 1568, i % 2 ? 1240 : 1560, .12, .12, i * .08))),
    pages: [0, .09, .17, .26, .34, .45, .55].flatMap((at, i) => hiss("highpass", 1800 + i * 160, 4200, .07, .3, at, i % 2 ? .3 : -.3)),
    chalk: [0, .13, .2, .36, .44].flatMap(at => hiss("bandpass", 3600, 2900, .05, .34, at, 0, 4)), rule: tone("triangle", 180, 640, .3, .14).concat(notes("triangle", [72, 76, 79], .1, .3, .16, .2)),
    boom: hiss("lowpass", 1100, 120, .8, .9).concat(tone("sine", 126, 36, .9, .85), hiss("highpass", 2400, 4600, .8, .28), tone("triangle", 1568, 1560, .5, .08)),
    sting: notes("triangle", [72, 76, 79, 76, 84], .1, .3, .2),
    bed: {every: .33, steps: [tone("triangle", 131, 130, .16, .26), hiss("bandpass", 1500, 1100, .03, .4, 0, 0, 3), tone("triangle", 165, 164, .16, .2), hiss("bandpass", 1300, 1000, .03, .34, 0, 0, 3)]}
  },
  super: {
    core: 5, sky: [0x142418, 0x2f5a3c, 0xe3c479],
    motif: {count: 10, size: .4, colors: [0xffd16b, 0x8fd0ff, 0xff9d8a, 0xffffff],
      glyphs: [g => { g.beginPath(); g.moveTo(32, 16); g.quadraticCurveTo(18, 8, 6, 14); g.lineTo(6, 48); g.quadraticCurveTo(18, 42, 32, 50); g.quadraticCurveTo(46, 42, 58, 48); g.lineTo(58, 14); g.quadraticCurveTo(46, 8, 32, 16); g.fill(); g.clearRect(31, 16, 3, 32); }, g => { g.font = "900 40px system-ui, sans-serif"; g.fillText("A+", 32, 35); }],
      // Books circle the head on a tilted halo, flapping.
      path: (i, n, t) => { const a = i / n * Math.PI * 2 + t * 1.7; return [Math.cos(a) * .95, 2.02 + Math.sin(a) * .22, Math.sin(a) * .8, 1, .12 * Math.sin(t * 8 + i), .5 * Math.sin(t * 8 + i)]; }},
    prop: {make: () => propOf(propPart(new T(.16, .22, .035), 0x2f6fb3, [0, 0, 0], [0, 0, 0], .1), propPart(new T(.15, .205, .03), 0xfff6df, [.006, 0, .005]), propPart(new T(.09, .05, .004), 0xffd16b, [0, .04, .021], [0, 0, 0], .3)), hand: "l", at: [.02, .09, .05]},
    rival: {arms: [[2.7, .2, .5, 1], [.2, .1, .3, .4]], body: {headF: .1}, wave: {rShO: [.14, 1.8]}},
    acts: [
      [{for: 1.05, clip: ["spinflip", .3, 2.35], cam: "side", cut: true, cue: "intro", turn: .25},
        {for: .7, arms: [[.3, .1, 1.7, .3], [.75, .02, 1.45, .4]], body: {headF: .28}, cam: "push", held: true, turn: .9, cue: "pages", ring: .9, say: "Open chapter one."},
        {for: .75, arms: [[.8, -.1, 1.35, .8], [.75, -.05, 1.45, .4]], body: {headF: .3}, wave: {rShO: [.22, 3.2]}, cam: "counter", held: true, turn: .85, cue: "pages"}],
      [{for: .9, arms: [[2.3, .15, .5, .2], [1, .05, 1.7, .4]], body: {spineT: -.3, headT: .2}, wave: {rShO: [.16, 3], rShF: [.12, 4.5]}, cam: "orbit", held: true, turn: .5, cue: "chalk", sign: "POP QUIZ!"},
        {for: .8, arms: [[2.35, .1, 1.15, .1], [.3, .4, 1.8, .1]], body: {headT: -.15, headF: .05}, wave: {rShF: [.14, 2.5]}, cam: "counter", turn: .85, cue: "rule", ring: 1.5, cheer: .5},
        {for: .8, arms: [[2.6, .75, .6, 1], [2.6, .75, .6, 1]], body: {headF: -.3, spineF: -.1}, hop: .16, cam: "rise", turn: .85, cue: "pages", spark: 18, shake: .07}],
      [{for: .85, arms: [[1.35, .1, 1.3, .8], [1.35, .1, 1.3, .8]], body: {headF: .2}, wave: {rShO: [.18, 2.2], lShO: [.18, 2.2]}, cam: "push", turn: .9, cue: "sting", ring: 1},
        {for: 1.45, arms: [[2.2, .55, 2.25, .9], [.1, .06, .1, .5]], body: {headF: -.06, spineF: -.06}, cam: "hero", turn: .95, snap: .18, flash: 6, cheer: .8, say: "Class dismissed."}]
    ]
  }
});
