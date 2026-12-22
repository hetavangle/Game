/* Shishir: strong and slow to start. Chest up, arms held off the body. */
defineFighter("shishir", {
  color: 0xb67c64, weight: 1.08, style: [.28, .20, .031, .27, .16, .17],
  strikes: {jab: "jab_m", cross: "jabelbow", kick: "spartankick", uppercut: "g_bigupper", roundhouse: "mmaround", finisher: "spinflip", lowJab: "bodypunch",
    sweep: "m_chapeu", special1: "flyingfist", special2: "crescent", airPunch: "hook", airKick: "kick_m", grab: "headbutt"},
  stance: {clip: "k_stance", pace: .82, lean: -.07, dip: .015, sway: [.05, .4],
    arms: superArms([.5, .5, 1.15, 0], [.5, .5, 1.15, 0]), guard: superArms([1.6, .25, 2, 0], [1.6, .25, 2, 0]),
    hurt: [-.05, .1, .02], ouch: superArms([.5, .7, 1.5, .1], [.5, .7, 1.5, .1])},
  sound: {
    swing: hiss("lowpass", 900, 350, .16, .42), hit: tone("sine", 160, 82, .08, .5).concat(hiss("bandpass", 1200, 700, .04, .3)),
    heavy: tone("sine", 108, 38, .3, .8).concat(tone("triangle", 860, 840, .2, .09)), block: tone("triangle", 610, 600, .14, .14).concat(tone("sine", 170, 120, .06, .3)),
    jump: tone("triangle", 150, 300, .16, .13), land: tone("sine", 86, 36, .18, .5), step: hiss("lowpass", 380, 130, .07, .2),
    intro: tone("triangle", 740, 730, .5, .16).concat(tone("triangle", 1110, 1095, .4, .1), tone("sine", 92, 40, .3, .7), tone("triangle", 760, 750, .4, .12, .32)),
    rep: hiss("bandpass", 700, 1300, .22, .3, 0, 0, 1.2, .08).concat(tone("triangle", 880, 870, .12, .09, .24), hiss("bandpass", 1300, 600, .24, .26, .3, 0, 1.2, .08)),
    chalk: hiss("bandpass", 2500, 1500, .06, .6).concat(hiss("bandpass", 2500, 1500, .06, .6, .16), hiss("highpass", 3000, 5000, .5, .14, .2)), strain: tone("sawtooth", 65, 98, .8, .16, 0, 0, .2).concat(hiss("lowpass", 400, 900, .8, .3, 0, 0, 1, .3)),
    boom: tone("sine", 78, 22, 1.5, 1).concat(tone("triangle", 590, 560, 1, .16), tone("triangle", 885, 860, .8, .1), hiss("lowpass", 1200, 70, .9, .8)),
    sting: tone("triangle", 740, 730, .5, .16).concat(notes("sawtooth", [43, 50, 55], .14, .4, .16, .12)),
    bed: {every: .42, steps: [tone("sine", 74, 40, .28, .6), hiss("bandpass", 900, 1400, .2, .16, 0, 0, 1.2, .08), tone("sine", 82, 44, .26, .48), tone("triangle", 880, 870, .1, .06)]}
  },
  super: {
    core: 6.5, sky: [0x1a1c22, 0x4b3a38, 0xb98a72],
    motif: {count: 10, size: .5, colors: [0xe33124, 0x50555e, 0xffffff],
      glyphs: [g => { g.beginPath(); g.arc(32, 32, 27, 0, 7); g.arc(32, 32, 7, 0, 7, true); g.fill(); g.globalCompositeOperation = "destination-out"; g.font = "900 15px system-ui, sans-serif"; g.fillText("50", 32, 16); }],
      // Plates load onto two bars, one after another, and rattle.
      path: (i, n, t, p) => { const side = i % 2 ? 1 : -1, slot = Math.floor(i / 2), on = skillEase(p * 1.6 - slot * .14); return [side * (.85 + slot * .17 + (1 - on) * 1.4), 1.95 + .02 * Math.sin(t * 22 + i), -.5 - slot * .05, on * (1.1 - slot * .08), t * .8 * side, .75]; }},
    prop: {make: () => { const bell = shishirDumbbell(); bell.scale.setScalar(.5); return bell; }, hand: "r", at: [.02, .02, .03]},
    rival: {arms: [[.9, .1, 2, .1], [.2, .3, .4, .4]], body: {headF: .1, headT: -.12}, wave: {rEl: [.2, 1]}},
    acts: [
      [{for: .85, clip: ["g_bigupper", 0, 1], cam: "rise", cut: true, cue: "intro", turn: .4},
        {for: .7, arms: [[1.2, .12, .75, 1], [1.2, .12, .75, 1]], body: {headF: .2}, wave: {rShO: [.12, 3], lShO: [.12, 3]}, cam: "push", turn: .9, cue: "chalk", spark: 14, sparkAt: 1.2, say: "Just one rep."},
        {for: .7, arms: [[.45, .15, 1.5, 0], [.2, .4, .7, 0]], body: {headT: -.25, headF: .1}, wave: {rEl: [.65, 1.45]}, cam: "side", held: true, turn: .75, cue: "rep", ring: .9}],
      [{for: .8, arms: [[1.9, .85, 1.5, 0], [1.9, .85, 1.5, 0]], body: {headF: -.05, spineF: -.08}, wave: {rShF: [.35, 1.5], lShF: [.35, 1.5]}, cam: "orbit", turn: .9, cue: "rep", sign: "SET 1 OF 1"},
        {for: .65, arms: [[.6, .95, 2.1, 0], [.6, .95, 2.1, 0]], body: {spineF: .14, headF: .16}, wave: {spineS: [.02, 9]}, dip: .05, cam: "counter", turn: .95, cue: "strain", ring: 1.5},
        {for: .6, arms: [[.3, .15, .25, 0], [.3, .15, .25, 0]], body: {spineF: .5, headF: -.25}, dip: .16, cam: "crane", turn: .6, cue: "strain", spark: 16, cheer: .7, shake: .1}],
      [{for: .75, arms: [[.6, 1.15, 2.2, 0], [.3, .3, 1.6, .1]], body: {headS: .15, headT: -.3}, cam: "hero", turn: .95, cue: "sting", ring: 1.2, shake: .05},
        {for: 1.35, arms: [[1.5, 1.15, 1.95, 0], [1.5, 1.15, 1.95, 0]], body: {headF: -.1, spineF: -.1, chestF: -.08}, wave: {spineF: [.02, .8]}, dip: .02, cam: "push", turn: 1, flash: 6, cheer: .9, say: "Personal best."}]
    ]
  }
});
