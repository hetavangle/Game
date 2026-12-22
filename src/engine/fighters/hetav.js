/* Hetav: newsroom pace. Types a story, checks it, publishes it. */
defineFighter("hetav", {
  color: 0x54fcdf, weight: .97, style: [.19, .13, .024, .11, .07, .15],
  strikes: {jab: "q_midjab", cross: "k_jabcross", kick: "g_sidekick", uppercut: "k_kneekick", roundhouse: "crescent", finisher: "flyingfist", lowJab: "m_bodyjab",
    sweep: "q_backsweep", special1: "sbcombo", special2: "sidekick", airPunch: "cross", airKick: "snapkick2", grab: "g_elbow"},
  stance: {clip: "guardbounce", pace: 1.15, lean: .05, dip: .01, sway: [.05, 1.3],
    arms: superArms([1.25, .05, 1.6, .5], [1.5, .1, 1.35, .3]), guard: superArms([1.7, -.12, 1.8, .2], [1.55, .05, 1.95, .2]),
    hurt: [.14, -.2, -.05], ouch: superArms([1.5, .4, 1.2, .8], [.5, .5, 1.4, .5])},
  sound: {
    swing: hiss("bandpass", 2600, 1200, .09, .28), hit: tone("sine", 1320, 1320, .06, .16).concat(tone("square", 520, 300, .04, .1)),
    heavy: tone("sine", 190, 70, .18, .55).concat(notes("sine", [83, 90], .05, .14, .15)), block: tone("sine", 880, 660, .07, .16).concat(hiss("bandpass", 1900, 1500, .04, .3)),
    jump: tone("sine", 420, 900, .1, .12), land: tone("sine", 150, 72, .09, .26), step: hiss("bandpass", 640, 320, .035, .1),
    intro: notes("sine", [84, 88, 84, 88], .09, .1, .2).concat(hiss("bandpass", 700, 2800, .35, .22, .1)),
    type: notes("square", [96, 93, 96, 91, 95, 96, 92, 96], .075, .02, .07).concat(hiss("highpass", 4200, 3600, .6, .1)),
    alert: notes("triangle", [79, 79, 86], .14, .2, .28), rise: tone("sawtooth", 130, 520, .8, .07).concat(hiss("bandpass", 500, 3400, .8, .24)),
    boom: tone("sine", 120, 34, 1, .9).concat(notes("sawtooth", [55, 62, 67], .02, .7, .1), hiss("lowpass", 2200, 140, .6, .5)),
    sting: notes("triangle", [72, 72, 79, 84], .11, .5, .24).concat(notes("sine", [96], 0.1, .5, .1, .42)),
    bed: {every: .22, steps: [tone("sine", 98, 60, .12, .4), notes("sine", [88], .1, .05, .08), tone("triangle", 147, 147, .1, .12), notes("sine", [91], .1, .05, .08)]}
  },
  super: {
    core: 5, sky: [0x062832, 0x0e4a55, 0x2f7f80],
    motif: {count: 12, size: .34, colors: [0x54fcdf, 0xeafffb, 0x23b8c9],
      glyphs: [g => { g.strokeRect(8, 16, 48, 32); g.fillRect(14, 22, 16, 12); g.fillRect(34, 23, 16, 4); g.fillRect(34, 31, 16, 4); g.fillRect(14, 39, 36, 4); }],
      // Three rows of headlines ticking past in opposite directions.
      path: (i, n, t, p) => { const row = i % 3, u = ((i / n * 3 + t * (row === 1 ? -.32 : .32)) % 1 + 1) % 1; return [(u - .5) * 3.4, .75 + row * .62, -.7, Math.sin(u * Math.PI), 0, (u - .5) * -.8]; }},
    prop: {make: () => HetavPhone(), hand: "l", at: [.03, .04, .04]},
    rival: {arms: [[.7, .2, 2, .6], [.2, .15, .3, .5]], body: {headF: .16, headS: .1}, wave: {headT: [.08, .8]}},
    acts: [
      [{for: .85, clip: ["spinback", .3, 1.5], cam: "side", cut: true, cue: "intro", turn: .3},
        {for: .8, arms: [[.25, .15, .5, .4], [2.1, .35, .9, .2]], body: {headF: -.18, headT: .2}, cam: "push", held: true, turn: .8, ring: 1, cue: "alert", say: "Did you get the notification?"},
        {for: .75, arms: [[.62, -.1, 1.5, .9], [.75, .05, 1.45, .3]], body: {headF: .3, spineF: .1}, wave: {rShF: [.05, 6], rEl: [.08, 6, .3]}, cam: "hero", held: true, turn: .6, cue: "type"}],
      [{for: .95, arms: [[.75, .1, 1.05, .9], [.75, .1, 1.05, .9]], body: {headF: .1, headT: -.1}, wave: {rEl: [.2, 7], lEl: [.2, 7, .5]}, dip: .05, cam: "orbit", turn: .8, cue: "type", sign: "BREAKING"},
        {for: .85, arms: [[1.55, -.5, .7, 1], [.4, .3, 1.6, .2]], body: {spineT: .4, headT: -.2}, wave: {rShO: [.16, 1.6]}, cam: "counter", turn: .5, cue: "rise", spark: 10},
        {for: .85, arms: [[2.6, .15, .12, .1], [1, .7, 1.9, 0]], body: {headF: -.2, spineT: -.2}, wave: {rootY: [.012, 5]}, cam: "rise", turn: .7, cue: "alert", ring: 1.9, spark: 16, cheer: .6, shake: .06}],
      [{for: .9, arms: [[.5, .35, 1.9, .6], [1.5, -.1, 1.55, .3]], body: {headF: .22, spineF: .05}, cam: "push", held: true, turn: .7, cue: "sting", ring: 1.2},
        {for: 1.4, arms: [[.35, .5, 1.7, 0], [1.75, .55, .35, .3]], body: {headT: .22, headS: -.1, hipsS: .06}, wave: {spineS: [.02, 1]}, cam: "hero", held: true, turn: .9, flash: 6, cheer: .7, say: "You read it here first."}]
    ]
  }
});
