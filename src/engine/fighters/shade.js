/* Shreeharsh keeps an own model and an own move library, so there is no strike list here. */
defineFighter("shade", {
  color: 0x60ddff, weight: 1,
  sound: {
    swing: hiss("bandpass", 1300, 500, .16, .3, 0, 0, 2.2), hit: tone("triangle", 300, 120, .09, .26).concat(hiss("bandpass", 2000, 700, .06, .3)),
    heavy: tone("sine", 130, 42, .3, .7).concat(tone("triangle", 620, 210, .2, .1)), block: tone("triangle", 310, 300, .1, .16).concat(hiss("bandpass", 900, 600, .07, .3)),
    jump: tone("triangle", 240, 430, .2, .1), land: tone("sine", 105, 46, .13, .32), step: hiss("lowpass", 420, 160, .06, .12),
    intro: tone("sine", 880, 220, .9, .14, 0, 0, .2).concat(tone("sine", 890, 218, .9, .12, 0, .5, .2), hiss("bandpass", 3000, 300, .9, .24)),
    dim: tone("sine", 65, 49, 1, .4, 0, 0, .3).concat(notes("sine", [63, 66, 70], .02, .9, .08)), chant: notes("sine", [51, 58, 63], .18, .6, .16),
    close: tone("triangle", 1400, 140, .8, .14, 0, 0, .1).concat(hiss("bandpass", 200, 1800, .8, .3, 0, 0, 2, .5)),
    boom: tone("sine", 72, 22, 1.7, 1).concat(hiss("lowpass", 700, 60, 1.2, .7), notes("sine", [39, 46, 51, 54], .03, 1.4, .16)),
    sting: notes("triangle", [75, 70, 66, 63], .18, .7, .18).concat(tone("sine", 78, 39, 1.2, .4, .4)),
    bed: {every: .5, steps: [tone("sine", 52, 46, .46, .5, 0, 0, .08), tone("sine", 78, 74, .4, .2, 0, 0, .1).concat(notes("sine", [75], .1, .3, .04))]}
  },
  super: {
    core: 5, sky: [0x010208, 0x0c1430, 0x1d3258], mirrored: true,
    motif: {count: 12, size: .42, colors: [0x60ddff, 0xc9f4ff, 0x2f6fd0],
      glyphs: [g => { g.beginPath(); g.arc(32, 32, 22, .9, 5.4); g.arc(41, 32, 17, 5.1, 1.18, true); g.fill(); }],
      // Crescents close from far out until the ring is shut.
      path: (i, n, t, p) => { const a = i / n * Math.PI * 2 - t * .7, r = 2.5 - 1.55 * p; return [Math.cos(a) * r, 1.35 + Math.sin(a) * r * .72, -.6, 1, a]; }},
    rival: {arms: [[2.15, .1, 2, 1], [1.5, .5, 1, 1]], body: {headF: .1, headT: -.35, spineF: -.12}, wave: {spineS: [.03, 1.4]}},
    acts: [
      [{for: 1, clip: ["halo_kick", 0, .95], cam: "back", cut: true, cue: "intro", turn: .15},
        {for: 1.35, arms: [[.1, .22, .15, .9], [.1, .22, .15, .9]], body: {headF: .38, spineF: .1}, cam: "push", turn: .9, cue: "dim", ring: 1.4, snap: .6, say: "Lights out."}],
      [{for: 1.05, arms: [[1.5, .9, .3, 1], [1.5, .9, .3, 1]], body: {headF: -.05}, wave: {rShF: [.1, .7], lShF: [.1, .7, .5]}, cam: "orbit", turn: .9, cue: "chant", snap: .8},
        {for: .85, arms: [[2.95, .5, .5, 1], [2.95, .5, .5, 1]], body: {headF: -.35, spineF: -.14}, cam: "rise", turn: .9, cue: "chant", ring: 1.8, spark: 14, hop: .1, snap: .55},
        {for: .85, arms: [[1.5, -.42, .5, 1], [1.5, -.42, .5, 1]], body: {headF: .2, spineF: .16}, wave: {rShO: [.05, 2.4], lShO: [.05, 2.4]}, dip: .08, cam: "crane", turn: .7, cue: "close", spark: 18, cheer: .5, shake: .08}],
      [{for: .9, arms: [[1.9, .65, .25, 1], [.2, .3, .3, .7]], body: {headF: .1, spineT: .3}, cam: "counter", turn: .5, cue: "sting", ring: 1.5, snap: .5},
        {for: 1.45, arms: [[.15, .16, .2, .4], [.95, -.5, 2, .8]], body: {headF: .3, headT: .45, spineT: -.5}, cam: "side", turn: .65, flash: 5, cheer: .7, snap: .6, say: "Your time is up."}]
    ]
  }
});
