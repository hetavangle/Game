/* Dwayne: arcade reflexes. Low stance, hands hovering like they are on a cabinet. */
defineFighter("dwayne", {
  color: 0x70fb8e, weight: 1.06, style: [.25, .20, .048, .22, .11, .20],
  strikes: {jab: "g_fourpunch", cross: "hook", kick: "highkick2", uppercut: "bxbody", roundhouse: "m_alt2", finisher: "k_flipupper", lowJab: "lowjab_m",
    sweep: "q_backsweep", special1: "quadpunch", special2: "k_flyknee", airPunch: "sbcombo", airKick: "thrustkick", grab: "palm"},
  stance: {clip: "bxguard", pace: .95, lean: .1, dip: .045, sway: [.06, 1],
    arms: superArms([1.2, .22, 1.2, .3], [1.2, .22, 1.2, .3]), guard: superArms([1.3, -.15, 2.2, 0], [1.6, .2, 1.6, 0]),
    hurt: [-.06, -.24, -.12], ouch: superArms([.6, .7, 1.7, .2], [1.4, .7, 1.7, .2])},
  sound: {
    swing: tone("square", 330, 660, .07, .07).concat(hiss("bandpass", 1500, 900, .1, .24)), hit: tone("square", 880, 220, .08, .13).concat(hiss("bandpass", 1900, 1200, .03, .3)),
    heavy: tone("square", 440, 55, .2, .16).concat(tone("sine", 150, 50, .22, .6)), block: tone("square", 196, 196, .05, .1).concat(hiss("bandpass", 1100, 800, .04, .34)),
    jump: tone("square", 220, 880, .14, .08), land: tone("square", 160, 60, .08, .1).concat(tone("sine", 118, 50, .1, .28)), step: tone("square", 140, 100, .025, .06),
    intro: notes("square", [60, 64, 67, 72, 76, 79], .055, .06, .11).concat(notes("square", [84], .1, .22, .1, .36)),
    mash: notes("square", [72, 74, 72, 74, 77, 74, 77, 79], .06, .04, .08).concat(hiss("highpass", 3500, 3000, .5, .1)), coin: notes("square", [83, 88], .08, .3, .11),
    alarm: tone("square", 740, 740, .12, .09).concat(tone("square", 587, 587, .12, .09, .14), tone("square", 740, 740, .12, .09, .28), tone("square", 587, 587, .12, .09, .42)),
    boom: tone("square", 220, 27, .9, .2).concat(tone("sine", 118, 30, 1.1, .95), hiss("lowpass", 3400, 180, .6, .5), notes("square", [84, 77, 72, 65, 60], .06, .1, .07, .08)),
    sting: notes("square", [67, 67, 67, 72, 79], .1, .2, .1),
    bed: {every: .14, steps: [tone("square", 65.4, 65.4, .1, .13), notes("square", [72], .1, .05, .05), tone("square", 65.4, 65.4, .06, .08), notes("square", [79], .1, .05, .05), tone("square", 77.8, 77.8, .1, .13), notes("square", [75], .1, .05, .05)]}
  },
  super: {
    core: 5, sky: [0x020c08, 0x07331c, 0x1f7a45],
    motif: {count: 22, size: .17, colors: [0x70fb8e, 0xd7ffe0, 0x2ba052],
      glyphs: [g => g.fillRect(8, 8, 48, 48), g => { for (const [px, py] of [[8, 8], [40, 8], [24, 24], [8, 40], [40, 40]]) g.fillRect(px, py, 16, 16); }, g => { g.fillRect(24, 6, 16, 52); g.fillRect(6, 24, 52, 16); }],
      // Pixels drop down fixed columns, snapped to a grid.
      path: (i, n, t) => { const col = i % 11, u = (t * (.42 + (i * .37) % .3) + i * .27) % 1; return [(col - 5) * .3, Math.round((2.8 - u * 2.6) * 6) / 6, -.75, .75 + .5 * ((i * .7) % 1)]; }},
    prop: {make: () => propOf(propPart(new T(.2, .11, .035), 0x1d2b24), propPart(new D(.02, .02, .03, 12), 0xff5a5a, [.06, .015, .025], [Math.PI / 2, 0, 0], .6), propPart(new D(.012, .012, .06, 10), 0x70fb8e, [-.05, .01, .035], [Math.PI / 2, 0, 0], .5)), hand: "l", at: [.09, .04, .05]},
    rival: {arms: [[.2, .1, .4, .3], [1.45, .1, 1.5, .4]], body: {headF: .28}, wave: {headS: [.05, 1.6]}},
    acts: [
      [{for: 1, clip: ["quadpunch", .05, 1.25], cam: "push", cut: true, cue: "intro", turn: .55},
        {for: .7, arms: [[1.6, .3, 1.8, .1], [1.6, .3, 1.8, .1]], body: {headS: .25, spineF: .1}, wave: {headS: [.12, 2.5]}, cam: "hero", turn: .9, cue: "coin", ring: .9, say: "Insert coin."},
        {for: .75, arms: [[.7, -.2, 1.4, .3], [.7, -.2, 1.4, .3]], body: {headF: .2, spineF: .16}, wave: {rEl: [.1, 8], lEl: [.1, 8, .5], headT: [.08, 1.4]}, dip: .08, cam: "side", held: true, turn: .7, cue: "mash"}],
      [{for: .95, arms: [[.55, .3, 1, .5], [.55, .3, 1, .5]], body: {headF: .12, spineF: .24}, wave: {rShF: [.16, 6], lShF: [.16, 6, .5]}, dip: .1, cam: "counter", turn: .75, cue: "mash", cues: [[.45, "mash"]], sign: "HACKING… 99%"},
        {for: .8, arms: [[2.15, 1.05, 1.95, .1], [2.15, 1.05, 1.95, .1]], body: {headF: .1}, wave: {rootY: [.02, 4]}, cam: "orbit", turn: .95, cue: "alarm", ring: 1.5},
        {for: .8, arms: [[1.65, .05, .08, .1], [.2, .95, 1.9, 0]], body: {spineT: .36, headF: .05}, dip: .06, cam: "crane", turn: .35, cue: "coin", spark: 18, cheer: .6, shake: .08}],
      [{for: .85, arms: [[2.9, .05, .1, .1], [.3, .5, 1.7, .1]], body: {headF: -.2}, hop: .14, cam: "rise", turn: .85, cue: "sting", ring: 1.3},
        {for: 1.45, arms: [[1.1, -.1, 2.2, 0], [1.1, -.1, 2.2, 0]], body: {spineF: .05, headF: .14, headT: .25, hipsS: -.05}, wave: {headF: [.03, 1.5]}, dip: .03, cam: "hero", turn: .8, flash: 5, cheer: .8, say: "Game over. Continue?"}]
    ]
  }
});
