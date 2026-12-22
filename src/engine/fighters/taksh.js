/* Taksh: court feet. Springy, wide and always ready to go up. */
const takshHoopBall = () => propOf(propPart(new w(.12, 22, 16), 0xe07a35, [0, 0, 0], [0, 0, 0], .08), ...[[0, 0, 0], [0, Math.PI / 2, 0], [Math.PI / 2, 0, 0]].map(turn => propPart(new pe(.1205, .003, 6, 34), 0x2a1a14, [0, 0, 0], turn)));
defineFighter("taksh", {
  color: 0x479c83, weight: 1.03, style: [.18, .24, .030, .19, .20, .20],
  strikes: {jab: "longhook", cross: "g_cross", kick: "sidekick", uppercut: "elbowupper", roundhouse: "crescent_m", finisher: "flyingkick", lowJab: "m_bodyjab",
    sweep: "q_lowkick", special1: "hook", special2: "highkick2", airPunch: "cross_m", airKick: "hurricane", grab: "g_elbow"},
  stance: {clip: "guardbounce", pace: 1.1, lean: .09, dip: .05, sway: [.09, 1.15],
    arms: superArms([.85, .5, 1.1, 1], [1.45, .65, .7, 1]), guard: superArms([1.8, .4, 1.3, 1], [1.8, .4, 1.3, 1]),
    hurt: [-.18, .22, .14], ouch: superArms([1.1, 1, .8, 1], [.6, 1, 1.1, 1])},
  sound: {
    swing: hiss("bandpass", 1400, 2100, .1, .28), hit: tone("sine", 185, 110, .08, .42).concat(hiss("bandpass", 1400, 900, .03, .3)),
    heavy: tone("sine", 128, 50, .24, .7).concat(tone("triangle", 370, 330, .1, .12)), block: tone("sine", 210, 160, .07, .34).concat(hiss("bandpass", 1600, 1200, .03, .26)),
    jump: tone("triangle", 2100, 2700, .06, .06).concat(tone("sine", 260, 560, .13, .13)), land: tone("sine", 112, 50, .13, .36), step: tone("triangle", 2300, 2600, .035, .04).concat(hiss("lowpass", 520, 240, .04, .1)),
    intro: tone("triangle", 2300, 2700, .08, .1).concat(tone("sine", 170, 88, .12, .5, .1), tone("sine", 170, 88, .12, .5, .4), tone("sine", 170, 88, .12, .5, .62)),
    dribble: [0, .22, .44, .62].flatMap(at => tone("sine", 168, 86, .11, .55, at).concat(hiss("lowpass", 900, 300, .04, .3, at))), squeak: tone("triangle", 2200, 2800, .07, .1).concat(tone("triangle", 2500, 2000, .06, .1, .16), tone("triangle", 2300, 2900, .07, .1, .34)),
    chant: notes("sawtooth", [50, 50, 57], .2, .16, .1).concat(hiss("bandpass", 800, 1100, .8, .34, 0, 0, .8, .2)), buzzer: tone("square", 185, 185, .5, .09).concat(tone("square", 233, 233, .5, .07)),
    boom: tone("sine", 120, 28, 1.1, 1).concat(tone("triangle", 196, 190, 1, .2), tone("triangle", 523, 510, .7, .1), hiss("bandpass", 900, 1700, 1.1, .5, .1, 0, .8, .3)),
    sting: tone("square", 185, 185, .6, .08).concat(tone("square", 233, 233, .6, .06), notes("sawtooth", [62, 69, 74], .12, .3, .1, .3)),
    bed: {every: .26, steps: [tone("sine", 164, 84, .1, .44), hiss("highpass", 6800, 5600, .03, .13), hiss("bandpass", 1700, 1100, .06, .26), tone("sine", 158, 82, .09, .28)]}
  },
  super: {
    core: 6.3, sky: [0x0c1a1c, 0x24564c, 0xe08a45],
    motif: {count: 9, size: .32, colors: [0xe07a35, 0xffffff, 0x479c83],
      glyphs: [g => { g.beginPath(); g.arc(32, 32, 25, 0, 7); g.moveTo(32, 7); g.lineTo(32, 57); g.moveTo(7, 32); g.lineTo(57, 32); g.moveTo(14, 14); g.quadraticCurveTo(28, 32, 14, 50); g.moveTo(50, 14); g.quadraticCurveTo(36, 32, 50, 50); g.stroke(); }],
      // Balls bounce in place around the court, each on its own count.
      path: (i, n, t) => { const u = (t * (1.1 + (i % 3) * .22) + i * .41) % 1; return [(i / (n - 1) - .5) * 3, .18 + (1 + (i % 4) * .32) * 4 * u * (1 - u), -.75 + (i % 2) * .3, 1 - .12 * (u < .08 ? 1 : 0), t * 4]; }},
    prop: {make: takshHoopBall, hand: "r", at: [.06, -.1, .08]},
    rival: {arms: [[1.55, 1, .35, 1], [1.55, 1, .35, 1]], body: {spineF: .1}, wave: {hipsS: [.08, 1.4], rShO: [.12, 1.4]}},
    acts: [
      [{for: .85, clip: ["k_flyknee", .2, 1.6], cam: "rise", cut: true, cue: "intro", turn: .2},
        {for: .8, arms: [[.85, .3, .85, 1], [1.05, .55, 1.2, 1]], body: {spineF: .2, headF: -.12}, wave: {rEl: [.3, 2.4], rShF: [.12, 2.4]}, dip: .1, cam: "push", held: true, turn: .7, cue: "dribble", ring: .9, say: "You guarding me?"},
        {for: .55, arms: [[.75, -.35, .8, 1], [.9, .7, .8, 1]], body: {spineF: .24, spineT: .3}, wave: {rShO: [.35, 2.2]}, dip: .12, cam: "side", held: true, turn: .55, cue: "squeak"}],
      [{for: .85, arms: [[2.45, .25, .95, .1], [1.25, .4, 1.1, 1]], body: {headF: -.2}, cam: "orbit", held: true, toss: .22, spins: 4, tilt: [0, 0, 0], turn: .85, cue: "chant", sign: "GAME POINT"},
        {for: .7, arms: [[1.55, -.25, 1.5, 1], [1.55, -.25, 1.5, 1]], body: {spineT: -.32, headT: .3}, wave: {spineT: [.12, 1.8]}, dip: .1, cam: "counter", held: true, turn: .5, cue: "squeak", ring: 1.5},
        {for: .7, arms: [[2.75, .15, .7, 1], [2, .8, .9, 1]], body: {headF: -.32}, dip: .13, cam: "crane", held: true, turn: .4, cue: "dribble", spark: 18, cheer: .9, shake: .07}],
      [{for: .75, arms: [[1.1, .45, 2, .1], [1.1, .45, 2, .1]], body: {spineF: -.12, headF: -.18}, cam: "hero", turn: .95, cue: "sting", ring: 1.4, shake: .05},
        {for: 1.35, arms: [[1.9, .35, 2.3, .6], [.75, .85, .35, 1]], body: {spineS: .12, headT: -.2, headF: -.05}, wave: {rEl: [.06, 1.6]}, cam: "pull", turn: .9, flash: 7, cheer: 1, say: "Count it."}]
    ]
  }
});
