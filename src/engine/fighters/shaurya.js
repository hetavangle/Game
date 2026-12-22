/* Shaurya: two calm fingers and one hard Enter. */
defineFighter("shaurya", {
  color: 0xe0a971, weight: 1, style: [.22, .24, .035, .24, .21, .23],
  strikes: {jab: "m_bodyjab2", cross: "palm", kick: "m_pontera", uppercut: "q_bodyhook", roundhouse: "k_alt2", finisher: "roundhouse_m", lowJab: "lowjab",
    sweep: "sweep360_m", special1: "g_elbowstep", special2: "spartankick", airPunch: "q_midhook", airKick: "k_kneekick", grab: "hook"},
  stance: {clip: "rhguard", pace: 1.02, lean: -.03, dip: .02, sway: [.045, .9],
    arms: superArms([1.15, 0, 1.15, .6], [1.3, .35, 1.9, .1]), guard: superArms([1.55, .3, 1.45, .8], [1.35, -.35, 2.05, .3]),
    hurt: [-.14, .28, -.04], ouch: superArms([.6, .2, .6, .8], [1.8, .5, 1.6, .6])},
  sound: {
    swing: hiss("bandpass", 1500, 700, .12, .3).concat(tone("sine", 520, 780, .06, .06)), hit: hiss("bandpass", 2300, 1500, .03, .44, 0, 0, 2).concat(tone("sine", 330, 165, .06, .24)),
    heavy: hiss("bandpass", 1500, 800, .05, .6, 0, 0, 2).concat(tone("sine", 155, 54, .23, .62)), block: hiss("bandpass", 1800, 1500, .03, .5, 0, 0, 4).concat(tone("triangle", 390, 370, .06, .14)),
    jump: tone("sine", 330, 660, .13, .12), land: tone("sine", 126, 56, .11, .3), step: hiss("bandpass", 760, 420, .035, .1),
    intro: notes("sine", [57, 64, 69, 73], .1, .6, .16).concat(hiss("bandpass", 1500, 900, .04, .5, .1, 0, 3)),
    click: hiss("bandpass", 2400, 1600, .022, .5, 0, -.2, 4).concat(hiss("bandpass", 2100, 1500, .022, .5, .14, .2, 4), hiss("bandpass", 2600, 1700, .022, .5, .22, -.1, 4), hiss("bandpass", 1200, 700, .05, .7, .5, 0, 3)),
    think: notes("sine", [69, 73, 76, 73, 81, 76], .13, .3, .1), warm: tone("sawtooth", 110, 220, .8, .08, 0, -.4, .2).concat(tone("sawtooth", 111, 222, .8, .08, 0, .4, .2), hiss("bandpass", 400, 2200, .8, .22, 0, 0, 1, .3)),
    boom: tone("sine", 110, 27, 1.3, 1).concat(notes("sine", [45, 57, 64, 69, 73, 76], .015, 1.2, .14), hiss("lowpass", 1700, 120, .8, .6)),
    sting: notes("sine", [73, 76, 81, 85], .12, .7, .16).concat(hiss("bandpass", 1200, 700, .05, .5, .6, 0, 3)),
    bed: {every: .31, steps: [notes("sine", [45, 57], .01, .28, .24), hiss("bandpass", 2300, 1600, .02, .24, 0, .2, 4), notes("sine", [52, 61], .01, .26, .18), hiss("bandpass", 2000, 1500, .02, .24, 0, -.2, 4)]}
  },
  super: {
    core: 5, sky: [0x1f1410, 0x6d4027, 0xe7a36f],
    motif: {count: 18, size: .17, colors: [0xe0a971, 0xfff0dc, 0xd97757],
      glyphs: [g => { g.beginPath(); g.roundRect(6, 18, 52, 28, 13); g.fill(); }, g => { for (const px of [14, 32, 50]) { g.beginPath(); g.arc(px, 32, 6, 0, 7); g.fill(); } }],
      // Tokens spiral inwards and vanish into one point at the chest.
      path: (i, n, t) => { const u = (i / n + t * .42) % 1, a = i * 2.4 + u * 5, r = 1.75 * (1 - u); return [Math.cos(a) * r + .1, 1.3 + Math.sin(a) * r * .8, .1 - r * .4, Math.min(1, u * 5) * (1.4 - u), a * .3]; }},
    prop: {make: () => propOf(propPart(new T(.17, .105, .006), 0xd97757, [0, 0, 0], [0, 0, 0], .25), propPart(new T(.035, .028, .008), 0xf3d9a0, [-.045, .012, .001], [0, 0, 0], .3), propPart(new T(.1, .008, .008), 0xfff0dc, [.01, -.03, .001], [0, 0, 0], .3)), hand: "r", at: [.03, .07, .03]},
    rival: {arms: [[1.2, .25, 1.95, .3], [.8, -.4, 1.75, .4]], body: {headS: -.12, headT: .2}, wave: {headS: [.05, .7]}},
    acts: [
      [{for: 1, clip: ["bxflurry", .02, 1.05], cam: "counter", cut: true, cue: "intro", turn: .45},
        {for: .8, arms: [[1.7, .3, 1.2, .3], [.3, .2, 1.4, .4]], body: {headF: -.06, headS: .1}, cam: "push", held: true, turn: .9, cue: "think", ring: .9, say: "Mere paas Claude Pro Max hai."},
        {for: .65, arms: [[1.35, -.1, .5, .2], [.4, .3, 1.2, .5]], body: {spineT: .3}, wave: {rShO: [.4, 1.5]}, cam: "side", held: true, turn: .5, cue: "click"}],
      [{for: .95, arms: [[.6, .15, 1.2, .7], [.6, .15, 1.2, .7]], body: {headF: .26, spineF: .08}, wave: {rShF: [.05, 5], lShF: [.05, 5, .5], rEl: [.07, 10]}, cam: "orbit", turn: .75, cue: "click", cues: [[.5, "click"]], sign: "THINKING…"},
        {for: .75, arms: [[1.35, .15, 2.35, .3], [.6, -.45, 1.75, .4]], body: {headS: .14, headF: .1, headT: -.2}, cam: "hero", turn: .85, cue: "think", ring: 1.4},
        {for: .8, arms: [[2.75, .5, .75, .1], [.9, .55, 1, 1]], body: {spineT: -.35, headF: -.2, spineF: -.1}, cam: "crane", turn: .55, cue: "warm", spark: 18, cheer: .6, shake: .07}],
      [{for: .85, arms: [[.9, -.2, 1.2, 1], [.7, .1, 1.2, 1]], body: {headF: .2}, cam: "counter", turn: .75, cue: "sting", ring: 1.1},
        {for: 1.45, arms: [[1.55, .75, 1.55, .1], [.3, .4, 1.85, .1]], body: {headS: -.14, headF: -.1, spineS: .1}, wave: {rEl: [.05, 1.4]}, cam: "pull", held: true, turn: .9, flash: 6, cheer: .8, say: "Next prompt?"}]
    ]
  }
});
