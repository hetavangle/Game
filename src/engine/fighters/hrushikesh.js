/* Hrushikesh: procedure first. Pointing hand, folded hand, then a formal stomp. */
defineFighter("hrushikesh", {
  color: 0xbb8066, weight: 1.01, style: [.21, .26, .037, .21, .23, .20],
  strikes: {jab: "q_hook", cross: "q_solar", kick: "kick_m", uppercut: "sbupper", roundhouse: "roundhouse", finisher: "spinback", lowJab: "q_midjab",
    sweep: "stomp", special1: "jabelbow", special2: "frontkick", airPunch: "q_midhook", airKick: "flyingkick", grab: "palm_m"},
  stance: {clip: "stance", pace: .88, lean: .02, dip: .01, sway: [.025, .6],
    arms: superArms([1.45, .25, 1.05, 0], [.55, -.35, 1.65, .5]), guard: superArms([1.5, -.45, 1.6, .7], [1.1, -.45, 1.7, .7]),
    hurt: [.1, .24, -.08], ouch: superArms([1.35, .2, 2.3, .9], [.4, .2, 1.2, .6])},
  sound: {
    swing: hiss("bandpass", 1900, 1100, .1, .28), hit: tone("sine", 280, 130, .06, .32).concat(hiss("highpass", 2600, 2000, .03, .26)),
    heavy: tone("sine", 200, 52, .22, .64).concat(hiss("lowpass", 1500, 350, .08, .5)), block: hiss("highpass", 1800, 1300, .06, .34).concat(tone("sine", 240, 200, .05, .18)),
    jump: tone("triangle", 270, 460, .12, .11), land: tone("sine", 134, 60, .1, .3), step: tone("triangle", 160, 95, .04, .12),
    intro: hiss("bandpass", 2600, 1500, .18, .34).concat(tone("sine", 190, 58, .16, .7, .24), notes("sawtooth", [50, 49], .2, .3, .1, .36)),
    stamp: tone("sine", 205, 58, .13, .7).concat(hiss("lowpass", 1700, 420, .05, .5), hiss("highpass", 2800, 4200, .1, .18, .14)), type: [0, .08, .15, .24, .3, .4, .47].flatMap(at => hiss("bandpass", 2000, 1300, .02, .5, at, 0, 3)).concat(tone("triangle", 1480, 1470, .22, .09, .56)),
    knock: tone("sine", 260, 140, .06, .55).concat(tone("sine", 260, 140, .06, .55, .18), tone("sine", 260, 140, .06, .55, .36)), organ: notes("sawtooth", [50, 53, 56], .02, .9, .07).concat(tone("sine", 73, 73, .9, .3)),
    boom: tone("sine", 215, 26, 1.2, 1).concat(hiss("lowpass", 2000, 110, .8, .8), notes("sawtooth", [38, 50, 53, 56], .01, .9, .08)),
    sting: tone("sine", 205, 58, .13, .6).concat(notes("triangle", [62, 65, 69, 74], .12, .4, .16, .2), hiss("bandpass", 2600, 1500, .16, .26, .7)),
    bed: {every: .4, steps: [tone("sine", 73, 71, .3, .4), hiss("bandpass", 2000, 1400, .02, .34, 0, .2, 3), tone("sine", 78, 76, .3, .32), hiss("bandpass", 2000, 1400, .02, .3, 0, -.2, 3)]}
  },
  super: {
    core: 8, sky: [0x1a1420, 0x4a3535, 0xb58a6a],
    motif: {count: 11, size: .4, colors: [0xfff6e4, 0xffe2c4, 0xffffff],
      glyphs: [g => { g.strokeRect(13, 6, 38, 52); for (const py of [17, 26, 35]) g.fillRect(20, py, 24, 3); g.beginPath(); g.arc(39, 47, 6, 0, 7); g.fill(); }],
      // Complaint copies open like a hand of cards behind the shoulders.
      path: (i, n, t, p) => { const a = (i / (n - 1) - .5) * 2.7 * p; return [Math.sin(a) * 1.35, .75 + Math.cos(a) * 1.35, -.6 - i * .012, 1, -a + .03 * Math.sin(t * 6 + i)]; }},
    prop: {make: () => propOf(propPart(new T(.18, .25, .012), 0x7a4a34), propPart(new T(.16, .21, .004), 0xfff8ea, [0, -.01, .009], [0, 0, 0], .2), propPart(new T(.06, .025, .02), 0xc9ced6, [0, .115, .01]), propPart(new T(.09, .012, .002), 0xc23b2e, [0, .05, .012], [0, 0, 0], .3)), hand: "l", at: [.05, .06, .06]},
    rival: {arms: [[1.6, .5, 1, 1], [.4, .2, 1.7, .3]], body: {headT: .15, headF: .04}, wave: {rShO: [.16, 1.2]}},
    acts: [
      [{for: .75, clip: ["stomp", .05, 1.15], cam: "pull", cut: true, cue: "intro", turn: .3},
        {for: .9, arms: [[.75, 0, 1.35, .1], [.65, .05, 1.4, .6]], body: {headF: .28}, wave: {rShO: [.1, 4]}, cam: "push", held: true, turn: .85, cue: "type", ring: .9, say: "I'd like to file a complaint."}],
      [{for: .95, arms: [[1.1, .05, 1.25, 0], [.5, 0, 1.4, 1]], body: {headF: .2}, wave: {rEl: [.5, 2.2]}, cam: "orbit", turn: .75, cue: "stamp", cues: [[.32, "stamp"], [.66, "stamp"]], sign: "CC: HOD, DEAN, PRINCIPAL"},
        {for: 1, arms: [[2.55, .08, .15, 0], [.3, -.2, 1.95, .7]], body: {headF: -.14, spineF: -.08}, wave: {rShF: [.06, 3]}, cam: "crane", turn: .75, cue: "organ", cues: [[.35, "knock"]], ring: 1.7, spark: 14, cheer: .5}],
      [{for: .75, arms: [[1.05, -.3, 1.4, .9], [1.05, -.3, 1.4, .9]], body: {headF: .12}, cam: "side", turn: .85, cue: "sting", ring: 1},
        {for: 1.15, arms: [[-.35, .15, .75, .8], [-.35, .15, .75, .8]], body: {headF: -.05, headS: .06, spineF: -.05}, wave: {rootY: [.01, 1.2]}, cam: "push", turn: .95, flash: 5, cheer: .7, say: "Noted and forwarded."}]
    ]
  }
});
