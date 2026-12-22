/* Aryan: interview posture. Upright, tidy and suddenly very quick. */
defineFighter("aryan", {
  color: 0xff9260, weight: .99, style: [.31, .11, .026, .15, .14, .24],
  strikes: {jab: "m_bodyjablong", cross: "bxbody", kick: "highkick", uppercut: "k_kneekick", roundhouse: "m_meialua", finisher: "spinback_m", lowJab: "bodypunch",
    sweep: "k_sweep", special1: "k_jabcross", special2: "thrustkick", airPunch: "q_solar", airKick: "k_snapkick", grab: "hook"},
  stance: {clip: "stance", pace: 1.05, lean: -.08, dip: 0, sway: [.03, .7],
    arms: superArms([.9, .05, 1.7, .1], [1.55, .02, 1.1, .1]), guard: superArms([1.25, -.3, 1.95, .1], [1.75, -.1, 1.65, .1]),
    hurt: [.2, .05, .1], ouch: superArms([1.1, -.2, 1.9, .3], [.2, .4, .8, .5])},
  sound: {
    swing: hiss("bandpass", 3000, 1700, .07, .26), hit: hiss("bandpass", 3400, 2400, .03, .4).concat(tone("triangle", 440, 220, .05, .2)),
    heavy: tone("sine", 180, 66, .2, .56).concat(tone("square", 110, 90, .1, .12)), block: hiss("bandpass", 2400, 1900, .04, .42).concat(tone("triangle", 350, 330, .05, .14)),
    jump: tone("triangle", 330, 590, .1, .13), land: tone("sine", 140, 66, .09, .28), step: tone("triangle", 190, 110, .03, .1),
    intro: tone("square", 1200, 500, .03, .14).concat(tone("square", 1200, 500, .03, .14, .3), hiss("bandpass", 1800, 3600, .22, .24, .1)),
    paper: hiss("highpass", 2600, 4800, .16, .24).concat(hiss("highpass", 3000, 5200, .16, .22, .2), hiss("highpass", 2800, 5000, .16, .24, .4)),
    clock: notes("square", [91, 86, 91, 86], .2, .03, .09), stamp: tone("sine", 210, 60, .14, .65).concat(hiss("lowpass", 1600, 400, .06, .5)),
    boom: tone("sine", 130, 38, .9, .95).concat(hiss("highpass", 1800, 5000, .8, .32), notes("triangle", [52, 59, 64, 68], .02, .8, .14)),
    sting: notes("triangle", [64, 68, 71, 76], .09, .6, .2).concat(tone("sine", 210, 60, .14, .5, .4)),
    bed: {every: .3, steps: [notes("square", [90], .1, .025, .07), tone("triangle", 110, 104, .14, .24), notes("square", [85], .1, .025, .07), tone("triangle", 131, 124, .14, .18)]}
  },
  super: {
    core: 7.75, sky: [0x1c2036, 0x59413f, 0xd99065],
    motif: {count: 14, size: .3, colors: [0xffffff, 0xffe1cf, 0xff9260],
      glyphs: [g => { g.fillRect(15, 7, 34, 50); g.clearRect(20, 15, 14, 3); g.clearRect(20, 24, 24, 3); g.clearRect(20, 32, 24, 3); g.clearRect(20, 40, 17, 3); }],
      // Application papers caught in an updraught.
      path: (i, n, t) => { const u = (i / n + t * .22) % 1, a = u * Math.PI * 5 + i; return [Math.cos(a) * (.55 + u * .75), .15 + u * 2.7, -.3 + Math.sin(a) * .55, Math.sin(u * Math.PI) * 1.2, Math.sin(a) * .5, a]; }},
    prop: {make: () => { const laptop = AryanLaptop().g; laptop.scale.setScalar(.8); return laptop; }, hand: "l", at: [.04, .02, .06]},
    rival: {arms: [[1.35, -.35, 1.5, .4], [1.35, -.35, 1.5, .4]], body: {headF: .1}, wave: {hipsS: [.03, 2]}},
    acts: [
      [{for: .8, clip: ["uppercut", .05, .85], cam: "rise", cut: true, cue: "intro", turn: .3},
        {for: .85, arms: [[1.5, -.2, 2.05, .2], [.35, -.25, 1.6, .5]], body: {headS: .12, headF: -.08}, wave: {rEl: [.05, 3], headS: [.04, 3]}, cam: "push", turn: .9, ring: .9, cue: "stamp", say: "Tell me about yourself? Gladly."}],
      [{for: .8, arms: [[.5, .1, 1.3, .8], [.55, .05, 1.25, .9]], body: {headF: .28}, wave: {rShF: [.18, 2.4]}, cam: "orbit", held: true, turn: .7, cue: "paper", cues: [[.35, "clock"]]},
        {for: .9, arms: [[2.45, .5, 1.1, .2], [2.45, .5, 1.1, .2]], body: {spineF: -.12, headF: -.18}, wave: {rootY: [.015, 4]}, cam: "crane", turn: .8, cue: "clock", sign: "FINAL ROUND", ring: 1.7, spark: 16, cheer: .6}],
      [{for: .75, arms: [[1.3, -.05, .55, .8], [.2, .12, .4, .3]], body: {spineF: .1}, wave: {rShF: [.12, 3.4]}, cam: "side", turn: .35, cue: "stamp", ring: 1.1},
        {for: 1.15, arms: [[2.75, .35, .4, 0], [.6, .2, 1.3, .9]], body: {headF: -.16, headT: .12}, cam: "hero", held: true, turn: .9, cue: "sting", flash: 6, cheer: .9, say: "Offer accepted."}]
    ]
  }
});
