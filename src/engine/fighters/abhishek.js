/* Abhishek: a host first. Open palms, a rolling guard and gifts for everybody. */
defineFighter("abhishek", {
  color: 0xffab59, weight: 1.04, style: [.20, .28, .043, .22, .10, .17],
  strikes: {jab: "g_jab", cross: "bxcross", kick: "m_martelo3", uppercut: "k_flipupper", roundhouse: "roundhouse", finisher: "spinback2", lowJab: "m_bodyjablong",
    sweep: "sweep360", special1: "longhook", special2: "bigfront", airPunch: "hook", airKick: "m_pontera", grab: "palm_m"},
  stance: {clip: "stance", pace: .92, lean: -.05, dip: .012, sway: [.09, .6],
    arms: superArms([.95, .4, 1.35, 1], [1.3, .3, 1.25, 1]), guard: superArms([1.55, -.2, 1.7, 1], [1.55, -.2, 1.7, 1]),
    hurt: [-.2, -.14, .04], ouch: superArms([1.9, .8, .9, 1], [1.2, .9, 1.2, 1])},
  sound: {
    swing: hiss("bandpass", 1200, 600, .13, .34), hit: tone("sine", 240, 120, .07, .36).concat(tone("triangle", 660, 500, .05, .1)),
    heavy: tone("sine", 165, 58, .24, .6).concat(tone("sine", 330, 140, .16, .22)), block: tone("sine", 300, 210, .07, .26).concat(hiss("bandpass", 1000, 700, .05, .3)),
    jump: tone("sine", 220, 440, .15, .14), land: tone("sine", 118, 54, .12, .34), step: hiss("lowpass", 560, 240, .05, .13),
    intro: tone("sine", 210, 88, .22, .6).concat(tone("sine", 260, 120, .14, .4, .2), tone("sine", 200, 84, .24, .6, .36), hiss("highpass", 6500, 4500, .1, .2, .36)),
    dhol: tone("sine", 190, 80, .2, .6).concat(tone("triangle", 520, 420, .06, .22, .14), tone("triangle", 560, 430, .06, .22, .28), tone("sine", 200, 84, .2, .6, .42), tone("triangle", 540, 420, .06, .22, .56)),
    shehnai: notes("sawtooth", [67, 70, 72, 74], .15, .26, .06).concat(notes("sawtooth", [79, 82, 84, 86], .15, .24, .025)), crowd: hiss("bandpass", 700, 1300, 1.1, .42, 0, 0, .8, .5),
    boom: tone("sine", 140, 36, 1, 1).concat(tone("sine", 210, 70, .3, .5, .16), hiss("lowpass", 1800, 160, .7, .5), hiss("highpass", 5200, 3000, .5, .25)),
    sting: notes("sawtooth", [74, 72, 70, 74, 79], .1, .3, .06).concat(tone("sine", 200, 80, .26, .5, .42)),
    bed: {every: .19, steps: [tone("sine", 180, 78, .16, .5), tone("triangle", 540, 430, .05, .14, 0, .2), tone("triangle", 500, 420, .05, .1, 0, -.2), tone("sine", 170, 80, .14, .34), tone("triangle", 560, 440, .05, .14, 0, .2)]}
  },
  super: {
    core: 6, sky: [0x3a1430, 0x8a3b2e, 0xf0a350],
    motif: {count: 16, size: .2, colors: [0xffab59, 0xffd257, 0xff6d3a],
      glyphs: [g => { for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.beginPath(); g.arc(32 + Math.cos(a) * 15, 32 + Math.sin(a) * 15, 9, 0, 7); g.fill(); } }],
      // Marigolds showering from above.
      path: (i, n, t) => { const fall = (t * .34 + i * .618) % 1; return [((i * .382) % 1 - .5) * 3.2 + .18 * Math.sin(t * 2 + i), 2.9 - fall * 2.7, ((i * .271) % 1 - .6) * 1.4, .7 + .6 * Math.sin(fall * Math.PI), t * 1.5 + i]; }},
    prop: {make: () => AbhishekGift(0xd8433d, 0xffd257, 0), hand: "r", at: [.06, .1, .06]},
    rival: {arms: [[1.3, .2, 1, 1], [1.3, .2, 1, 1]], body: {headS: .22}, wave: {spineF: [.05, 1.1]}},
    acts: [
      [{for: .9, clip: ["palm_m", .8, 2.05], cam: "hero", cut: true, cue: "intro", turn: .35, open: 1},
        {for: .75, arms: [[1.35, -.42, 1.75, 1], [1.35, -.42, 1.75, 1]], body: {spineF: .3, headF: .15}, cam: "push", turn: .95, cue: "dhol", ring: 1.1, say: "Sabko goodies milenge."},
        {for: .65, arms: [[1.7, .35, .8, 1], [.3, .5, 1.5, .4]], body: {headT: .1}, cam: "side", held: true, toss: .55, spins: 1, turn: .75, cue: "shehnai"}],
      [{for: .9, arms: [[2.5, .9, .3, 1], [2.5, .9, .3, 1]], body: {headF: -.15}, wave: {rShO: [.2, 2], lShO: [.2, 2], spineS: [.06, 1]}, cam: "orbit", turn: .95, cue: "crowd", cues: [[.05, "dhol"]], cheer: .7},
        {for: .7, arms: [[1.8, .2, 1.95, 1], [.6, .85, 1.4, .2]], body: {headT: -.35, headS: .15}, cam: "push", turn: .75, cue: "dhol", sign: "AMBASSADOR KE SAMNE"},
        {for: .7, arms: [[2.75, .1, .1, 1], [.35, .75, 1.75, .1]], body: {spineT: .3, headF: -.1}, cam: "rise", turn: .55, cue: "shehnai", ring: 1.8, spark: 20, shake: .06}],
      [{for: .8, arms: [[.7, .8, .9, 1], [2, .35, .55, 1]], body: {spineS: .12, headS: .1}, wave: {spineS: [.06, 1.5]}, cam: "counter", turn: .8, cue: "sting", ring: 1.3},
        {for: 1.4, arms: [[1.15, 1.05, .35, 1], [1.15, 1.05, .35, 1]], body: {spineF: -.1, headF: -.15, chestF: -.08}, wave: {rShF: [.06, .8], lShF: [.06, .8]}, cam: "pull", turn: 1, cue: "crowd", flash: 7, cheer: 1, say: "Phir aana, haan?"}]
    ]
  }
});
