/* Sarthak: drives everything, punches included. Heavy shoulders, hands at ten and two. */
defineFighter("sarthak", {
  color: 0x67d9c5, weight: 1.08, style: [.30, .26, .051, .20, .17, .23],
  strikes: {jab: "g_leadhook", cross: "g_elbowstep", kick: "bigfront", uppercut: "g_bodyjab", roundhouse: "mmaround", finisher: "butterfly", lowJab: "g_jab",
    sweep: "stomp", special1: "g_fourpunch", special2: "dropkick", airPunch: "g_cross", airKick: "sidekick", grab: "headbutt"},
  stance: {clip: "guardbounce", pace: .85, lean: .08, dip: .035, sway: [.08, .5],
    arms: superArms([1.45, .2, .95, .1], [1.45, .2, .95, .1]), guard: superArms([1.5, .15, 1.5, 0], [1.5, .15, 1.5, 0]),
    hurt: [.08, .18, .16], ouch: superArms([.3, .55, 1.1, .4], [1, .9, 1.1, .4])},
  sound: {
    swing: hiss("bandpass", 700, 1500, .14, .36), hit: hiss("bandpass", 2800, 2000, .04, .4).concat(tone("square", 170, 90, .06, .16)),
    heavy: tone("sine", 140, 46, .24, .66).concat(tone("triangle", 1250, 900, .16, .08)), block: tone("triangle", 1500, 1400, .09, .1).concat(hiss("bandpass", 2200, 1500, .05, .36)),
    jump: tone("sawtooth", 110, 240, .16, .1), land: tone("sine", 98, 42, .15, .42), step: hiss("lowpass", 460, 160, .06, .17),
    intro: tone("sawtooth", 58, 66, .5, .18).concat(tone("square", 29, 34, .5, .16), hiss("lowpass", 900, 500, .5, .2), tone("sawtooth", 72, 190, .45, .18, .5)),
    rev: tone("sawtooth", 78, 240, .42, .2).concat(tone("square", 39, 120, .42, .12), tone("sawtooth", 100, 330, .4, .2, .42), tone("square", 50, 165, .4, .12, .42)),
    horn: tone("square", 415, 415, .14, .1).concat(tone("square", 523, 523, .14, .1), tone("square", 415, 415, .3, .1, .2), tone("square", 523, 523, .3, .1, .2)),
    gear: hiss("bandpass", 1500, 700, .05, .5).concat(tone("square", 130, 80, .06, .16, .05)),
    boom: tone("sine", 100, 26, 1.1, 1).concat(hiss("bandpass", 3200, 500, .9, .55), tone("sawtooth", 260, 45, .7, .2), tone("triangle", 1900, 1300, .5, .06)),
    sting: tone("sawtooth", 220, 60, .8, .16).concat(hiss("bandpass", 2400, 1700, .4, .3, .1, 0, 6), tone("square", 415, 415, .1, .09, .6), tone("square", 523, 523, .1, .09, .6)),
    bed: {every: .12, steps: [tone("sawtooth", 62, 56, .1, .2), tone("sawtooth", 66, 58, .1, .13), tone("sawtooth", 70, 62, .1, .17), tone("sawtooth", 64, 58, .1, .12)]}
  },
  super: {
    core: 5, sky: [0x16222c, 0x3c4a4f, 0xc78a55],
    motif: {count: 14, size: .36, colors: [0xf7d23b, 0x67d9c5, 0xffffff],
      glyphs: [g => { g.beginPath(); g.moveTo(10, 10); g.lineTo(28, 10); g.lineTo(50, 32); g.lineTo(28, 54); g.lineTo(10, 54); g.lineTo(32, 32); g.fill(); }, g => { g.beginPath(); for (const r of [24, 14]) { g.moveTo(32 + r, 32); g.arc(32, 32, r, 0, 7); } g.stroke(); }],
      // Road chevrons and wheels stream along the floor.
      path: (i, n, t, p) => { const u = (i / n + t * (.35 + .5 * p)) % 1; return [-1.9 + u * 3.8, .16 + (i % 2) * .22, .35 - (i % 3) * .5, Math.sin(u * Math.PI) * 1.1, i % 2 ? -t * 7 : 0]; }},
    prop: {make: () => propOf(propPart(new pe(.17, .016, 8, 32), 0x20262b), propPart(new T(.3, .03, .016), 0x3a4348), propPart(new T(.028, .16, .016), 0x3a4348, [0, -.08, 0]), propPart(new D(.04, .04, .03, 20), 0x67d9c5, [0, 0, .01], [Math.PI / 2, 0, 0], .3)), hand: "r", at: [.03, .02, .1]},
    rival: {arms: [[1.6, .3, .5, 1], [1.6, .3, .5, 1]], body: {spineF: -.14}, wave: {hipsS: [.06, 1.8]}},
    acts: [
      [{for: .95, clip: ["bigfront", .1, 1.35], cam: "hero", cut: true, cue: "intro", turn: .2},
        {for: .75, arms: [[.72, .02, 1.2, .1], [.72, .1, 1.2, .1]], body: {spineF: .06}, wave: {rShF: [.16, 1.6], lShF: [.16, 1.6, .5], spineS: [.05, 1.6]}, dip: .07, cam: "push", held: true, turn: .85, cue: "gear", ring: .9, say: "Seat belt on?"},
        {for: .7, arms: [[.45, .35, .9, .1], [.78, .1, 1.15, .1]], body: {headT: -.2, spineT: -.12}, wave: {rShF: [.18, 2.8]}, dip: .09, cam: "side", turn: .6, cue: "gear", cues: [[.3, "gear"]]}],
      [{for: .9, arms: [[.85, .05, 1, .1], [.85, .12, 1, .1]], body: {spineF: -.12, headF: -.05}, wave: {rootY: [.012, 9], spineS: [.03, 5]}, dip: .1, cam: "orbit", held: true, turn: .8, cue: "rev", spark: 14},
        {for: .8, arms: [[1.1, .02, .6, .9], [.75, .2, 1.2, .1]], body: {headF: .05}, wave: {rEl: [.2, 4]}, dip: .08, cam: "counter", turn: .75, cue: "horn", sign: "GADDI SE UDHA DUNGA", ring: 1.6},
        {for: .9, arms: [[2.7, 1, .3, .1], [.6, .7, 1.4, 0]], body: {spineT: .32, headF: -.12}, wave: {rShT: [.5, 2.6]}, cam: "crane", turn: .5, cue: "rev", cheer: .6, spark: 20, shake: .1}],
      [{for: .85, arms: [[1.7, .05, .9, .2], [.15, .3, .5, .4]], body: {headT: .3}, wave: {rEl: [.14, 3]}, cam: "side", turn: .6, cue: "sting", ring: 1.1},
        {for: 1.45, arms: [[.2, .75, 2.05, .1], [1.25, .9, 1.75, .3]], body: {spineS: -.16, headS: .12, hipsS: -.06}, cam: "pull", turn: .9, flash: 5, cheer: .8, say: "Parked. Next?"}]
    ]
  }
});
