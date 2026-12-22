/* Nikhil: kitchen speed. Short steps, elbows in, always carrying something. */
defineFighter("nikhil", {
  color: 0xffb669, weight: .95, style: [.17, .12, .023, .12, .16, .16],
  strikes: {jab: "q_bodyjab", cross: "longhook", kick: "frontkick", uppercut: "uppercut", roundhouse: "spinkick", finisher: "k_flyknee", lowJab: "q_bodyhook",
    sweep: "q_lowkick", special1: "palm", special2: "k_snapkick", airPunch: "cross", airKick: "kick", grab: "jabelbow"},
  stance: {clip: "bxguard", pace: 1.25, lean: .03, dip: .01, sway: [.04, 1.5],
    arms: superArms([1.4, .35, 1.75, 1], [.95, .15, 1.6, .5]), guard: superArms([1.75, .1, 1.95, 1], [1.2, -.2, 1.8, .7]),
    hurt: [.16, .12, -.16], ouch: superArms([1.7, .9, 1.4, 1], [.7, .2, 1.8, .6])},
  sound: {
    swing: hiss("bandpass", 2300, 1500, .08, .26).concat(tone("triangle", 1500, 1100, .04, .05)), hit: tone("triangle", 1150, 1120, .14, .16).concat(hiss("bandpass", 1500, 900, .04, .3)),
    heavy: tone("triangle", 520, 505, .32, .22).concat(tone("sine", 160, 60, .2, .5)), block: tone("triangle", 820, 800, .16, .18).concat(hiss("highpass", 3000, 2400, .03, .2)),
    jump: tone("triangle", 620, 1040, .09, .1), land: tone("sine", 145, 70, .08, .24).concat(tone("triangle", 1800, 1780, .06, .05)), step: hiss("bandpass", 900, 500, .03, .11),
    intro: tone("triangle", 1980, 1960, .4, .16).concat(tone("triangle", 1980, 1960, .4, .16, .22), hiss("highpass", 4200, 3000, .5, .12, .1)),
    sizzle: hiss("highpass", 4800, 6400, .8, .24, 0, 0, 1, .1).concat(tone("triangle", 660, 640, .2, .14)), chop: [0, .1, .2, .3, .4, .5].flatMap(at => hiss("bandpass", 1700, 700, .035, .5, at, 0, 2)),
    pour: tone("sine", 420, 1150, .7, .1, 0, 0, .1).concat(hiss("bandpass", 1300, 2700, .7, .22, 0, 0, 2, .1)), whistle: tone("sine", 2100, 2700, .7, .1, 0, 0, .3).concat(hiss("highpass", 5000, 7000, .7, .2, 0, 0, 1, .3)),
    boom: tone("sine", 124, 36, .9, .9).concat(tone("triangle", 430, 415, .8, .2), tone("triangle", 1270, 1240, .6, .1), hiss("highpass", 2500, 4200, .7, .4)),
    sting: tone("triangle", 1980, 1960, .5, .16).concat(notes("triangle", [69, 73, 76, 81], .1, .4, .2, .1)),
    bed: {every: .21, steps: [tone("sine", 116, 66, .12, .34), hiss("bandpass", 2200, 1300, .04, .22, 0, .3), tone("triangle", 980, 970, .08, .07), hiss("bandpass", 2000, 1200, .04, .16, 0, -.3)]}
  },
  super: {
    core: 7.4, sky: [0x2a1a14, 0x7a4a2a, 0xf0b46a],
    motif: {count: 12, size: .33, colors: [0xffffff, 0xffe0b8, 0xffb669],
      glyphs: [g => { for (const px of [18, 32, 46]) { g.beginPath(); g.moveTo(px, 56); g.bezierCurveTo(px - 13, 42, px + 13, 26, px, 9); g.stroke(); } }, g => { g.beginPath(); g.ellipse(32, 40, 26, 9, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(32, 32, 14, 10, 0, 3.14, 0); g.fill(); }],
      // Steam curls up from the counter and carries plates along.
      path: (i, n, t) => { const u = (i / n + t * .26) % 1; return [((i * .37) % 1 - .5) * 2.5 + .25 * Math.sin(u * 7 + i), .7 + u * 1.9, -.5, .6 + u, .3 * Math.sin(t * 2 + i)]; }},
    prop: {make: () => propOf(propPart(new D(.15, .115, .045, 26), 0x2b2b30), propPart(new T(.2, .02, .03), 0x7a4a2a, [-.24, .008, 0]), propPart(new D(.095, .095, .02, 18), 0xffb669, [0, .025, 0], [0, 0, 0], .3)), hand: "r", at: [.22, .03, .04]},
    rival: {arms: [[1.1, -.1, 2.25, .8], [.5, .1, 1.7, .4]], body: {headF: -.1, headS: .1}, wave: {headF: [.05, 1]}},
    acts: [
      [{for: .75, clip: ["jabelbow", .15, 1.35], cam: "side", cut: true, cue: "intro", turn: .4},
        {for: .65, arms: [[.62, .15, 1.05, .1], [.4, .55, 1.7, .3]], body: {headF: .15}, wave: {rEl: [.14, 4]}, cam: "push", held: true, turn: .85, cue: "sizzle", ring: .9},
        {for: .6, arms: [[1.6, .1, .6, .1], [.6, .5, 1.6, .8]], body: {headF: -.28}, cam: "rise", held: true, toss: .6, spins: 1, turn: .85, cue: "sizzle", say: "Order up!"}],
      [{for: .95, arms: [[.8, .1, 1.25, .1], [.55, 0, 1.25, .9]], body: {headF: .3, spineF: .16}, wave: {rEl: [.3, 5]}, cam: "orbit", turn: .8, cue: "chop", sign: "TABLE NO. 4"},
        {for: 1.05, arms: [[2.6, .3, .9, .3], [.75, .25, 1.2, .3]], body: {headF: -.05, spineS: .1}, wave: {rShF: [.16, 1.4]}, cam: "crane", turn: .85, cue: "pour", cues: [[.4, "whistle"]], ring: 1.6, spark: 14, cheer: .6}],
      [{for: .75, arms: [[1.9, .85, 1.85, 1], [.5, .1, 1.7, .5]], body: {headF: .05}, cam: "counter", turn: .8, cue: "sting", ring: 1},
        {for: 1.15, arms: [[1.15, -.15, 1.85, .2], [.2, .45, 1.55, .2]], body: {headF: -.16, spineF: -.06, headS: -.08}, cam: "push", turn: .9, flash: 5, cheer: .7, say: "Now, my chai."}]
    ]
  }
});
