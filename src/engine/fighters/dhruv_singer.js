/* Dhruv: moves on the beat. Long lines, a mic hand and a free hand. */
defineFighter("dhruv_singer", {
  color: 0xdca1ff, weight: .96, style: [.23, .28, .038, .18, .12, .18],
  strikes: {jab: "k_jab", cross: "cross_m", kick: "m_martelo", uppercut: "m_bodyjab", roundhouse: "m_alt2", finisher: "m_martelochau", lowJab: "m_bodyjab2",
    sweep: "k_sweep", special1: "palm_m", special2: "butterfly", airPunch: "bxcross", airKick: "m_pontera", grab: "q_solar"},
  stance: {clip: "rhguard", pace: 1, lean: -.06, dip: .008, sway: [.1, .95], tilt: -.05,
    arms: superArms([1.35, .15, 1.95, .2], [.85, .75, .9, 1]), guard: superArms([1.6, 0, 2.1, .3], [1.25, .3, 1.75, 1]),
    hurt: [-.22, .02, -.14], ouch: superArms([1.2, .6, 1.9, .4], [2, .8, .8, 1])},
  sound: {
    swing: tone("sine", 660, 990, .1, .1).concat(hiss("bandpass", 1600, 800, .11, .26)), hit: notes("triangle", [71], .1, .1, .2).concat(hiss("bandpass", 1700, 900, .04, .34)),
    heavy: notes("triangle", [59, 66, 71], .01, .26, .16).concat(tone("sine", 160, 60, .2, .56)), block: notes("triangle", [54], .1, .09, .2).concat(hiss("bandpass", 1200, 800, .05, .3)),
    jump: notes("sine", [71, 76], .06, .12, .12), land: tone("sine", 124, 62, .11, .28), step: hiss("bandpass", 700, 400, .04, .11),
    intro: notes("sine", [59, 62, 66, 69, 74], .11, .5, .18).concat(hiss("bandpass", 1000, 2400, .5, .16)),
    scale: notes("sine", [71, 73, 74, 78, 81, 83], .12, .22, .16).concat(notes("triangle", [59, 62, 66], .24, .3, .1)),
    hum: tone("sine", 247, 252, .8, .14, 0, 0, .15).concat(tone("sine", 371, 366, .8, .1, 0, .4, .15)), high: tone("sine", 494, 988, .75, .2, 0, 0, .12).concat(tone("sine", 740, 1480, .75, .1, 0, .4, .12)),
    boom: tone("sine", 988, 986, 1, .16).concat(tone("sine", 123, 31, 1.1, .95), notes("triangle", [47, 59, 66, 71, 74], .02, 1.1, .16), hiss("bandpass", 2600, 500, .7, .4)),
    sting: notes("sine", [83, 81, 78, 74, 71], .13, .7, .16).concat(notes("triangle", [59, 66, 71, 74], .02, 1, .12, .62)),
    bed: {every: .27, steps: [notes("triangle", [47, 59], .02, .24, .2), hiss("highpass", 6000, 5000, .04, .1), notes("triangle", [54, 66], .02, .22, .14), hiss("bandpass", 1900, 1300, .06, .2)]}
  },
  super: {
    core: 5, sky: [0x160a33, 0x4a2370, 0xb35fae],
    motif: {count: 13, size: .3, colors: [0xdca1ff, 0xfff0ff, 0xff9ad5],
      glyphs: [g => { g.beginPath(); g.ellipse(23, 47, 11, 8, -.35, 0, 7); g.fill(); g.beginPath(); g.moveTo(33, 45); g.lineTo(33, 9); g.quadraticCurveTo(38, 22, 49, 25); g.stroke(); },
        g => { for (const px of [16, 44]) { g.beginPath(); g.ellipse(px, 49, 9, 7, -.3, 0, 7); g.fill(); } g.beginPath(); g.moveTo(24, 47); g.lineTo(24, 14); g.lineTo(52, 10); g.lineTo(52, 47); g.stroke(); }],
      // Notes ride a rolling staff from the mic towards the rival.
      path: (i, n, t) => { const u = (i / n + t * .2) % 1; return [-1 + u * 3.1, 1.35 + .42 * Math.sin(u * 9 - t * 2.4) + (i % 3) * .2, -.45, Math.sin(u * Math.PI), .25 * Math.sin(u * 9)]; }},
    prop: {make: () => DhruvMic(), hand: "r", at: [0, .03, .03]},
    rival: {arms: [[2.6, .4, 2.35, 1], [2.6, .4, 2.35, 1]], body: {headF: .15}, wave: {spineS: [.06, .9]}},
    acts: [
      [{for: 1, clip: ["twirl", .2, 1.75], cam: "counter", cut: true, cue: "intro", turn: .5},
        {for: .75, arms: [[1.5, .1, 2.05, .2], [.5, .3, .9, 1]], body: {headF: .2, headS: .08}, cam: "push", held: true, turn: .9, cue: "hum", ring: .9, snap: .45},
        {for: .75, arms: [[1.55, .12, 2, .2], [1.45, .8, .35, 1]], body: {headF: -.12, headS: -.08}, wave: {spineS: [.06, 1.2]}, cam: "hero", held: true, turn: .85, cue: "scale", say: "One more verse."}],
      [{for: 1, arms: [[2, .8, 1, .1], [1.6, .75, .9, 1]], body: {headF: -.05}, wave: {rShO: [.3, 1.8], lShO: [.3, 1.8, .5], rShF: [.24, 1.8, .25], lShF: [.24, 1.8, .75]}, cam: "orbit", turn: .95, cue: "scale", ring: 1.4},
        {for: .75, arms: [[1.6, .1, 2.05, .2], [1.75, .4, 2.2, .8]], body: {headS: .22, headF: .1, spineF: .1}, wave: {headF: [.05, 2.2]}, cam: "side", held: true, turn: .8, cue: "hum", sign: "SING IT BACK!", cheer: .8},
        {for: .75, arms: [[1.75, .15, 1.95, .2], [2.85, .8, .15, 1]], body: {headF: -.4, spineF: -.22}, legs: {}, cam: "rise", held: true, turn: .8, cue: "high", ring: 2, spark: 18, shake: .05, snap: .5}],
      [{for: .8, arms: [[1.62, .05, .15, .1], [.25, .6, .5, 1]], body: {headT: .2, headF: -.05}, cam: "pull", held: true, turn: .85, cue: "sting", ring: 1.2},
        {for: 1.5, arms: [[.45, .95, .4, .2], [1.5, -.25, 2.1, 1]], body: {spineF: .28, headF: .3, headS: .1}, cam: "crane", held: true, turn: 1, flash: 8, cheer: 1.2, snap: .6, say: "Encore!"}]
    ]
  }
});
