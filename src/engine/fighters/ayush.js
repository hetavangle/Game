/* Ayush: starts late, arrives suddenly. Slack arms, then everything at once. */
defineFighter("ayush", {
  color: 0xff7270, weight: .97, style: [.30, .17, .036, .15, .10, .26],
  strikes: {jab: "jab", cross: "q_midhook", kick: "k_alt1", uppercut: "g_bigupper", roundhouse: "crescent_m", finisher: "flipkick", lowJab: "lowjab_m",
    sweep: "q_sweep360", special1: "eightpunch", special2: "pushkick", airPunch: "cross_m", airKick: "k_kneekick", grab: "g_elbowstep"},
  stance: {clip: "stance", pace: 1.1, lean: -.1, dip: .02, sway: [.11, .45], tilt: .07,
    arms: superArms([.55, .15, .95, .6], [.8, .1, 1.5, .5]), guard: superArms([1.35, -.35, 1.65, .8], [1.9, .3, 1.55, .9]),
    hurt: [-.24, -.1, .12], ouch: superArms([2.1, .5, .7, 1], [.3, .9, .5, 1])},
  sound: {
    swing: hiss("bandpass", 1000, 2300, .12, .28), hit: tone("sine", 580, 290, .06, .2).concat(hiss("bandpass", 2100, 1300, .04, .3)),
    heavy: tone("sine", 172, 50, .22, .58).concat(tone("square", 311, 233, .12, .08)), block: tone("sine", 350, 260, .06, .2).concat(hiss("bandpass", 1700, 1100, .04, .28)),
    jump: tone("sine", 290, 720, .12, .13), land: tone("sine", 128, 58, .1, .3), step: hiss("bandpass", 430, 190, .06, .13),
    intro: tone("square", 988, 988, .07, .08).concat(tone("square", 988, 988, .07, .08, .12), tone("square", 988, 988, .07, .08, .24), tone("sine", 520, 130, .3, .16, .4)),
    tick: hiss("bandpass", 3200, 2800, .02, .5, 0, .2, 5).concat(hiss("bandpass", 2300, 2000, .02, .5, .2, -.2, 5), hiss("bandpass", 3200, 2800, .02, .5, .4, .2, 5), hiss("bandpass", 2300, 2000, .02, .5, .6, -.2, 5)),
    panic: notes("square", [71, 72, 73, 74, 75, 76, 77, 78], .07, .06, .07), snooze: tone("sine", 620, 310, .4, .14).concat(tone("sine", 466, 233, .4, .1, .2)),
    boom: tone("sine", 108, 29, 1.1, .95).concat(notes("square", [83, 83, 83], .1, .06, .07), hiss("bandpass", 1500, 260, .9, .6)),
    sting: notes("sine", [70, 69, 68], .16, .26, .22).concat(notes("sine", [75], .1, .6, .22, .56)),
    bed: {every: .2, steps: [hiss("bandpass", 3000, 2600, .02, .3, 0, .3, 5), tone("sine", 92, 60, .12, .36), hiss("bandpass", 2200, 1900, .02, .3, 0, -.3, 5), tone("sine", 87, 58, .12, .26)]}
  },
  super: {
    core: 5, sky: [0x250a16, 0x6b2030, 0xe06a55],
    motif: {count: 11, size: .4, colors: [0xff7270, 0xffffff, 0xffc14d],
      glyphs: [g => { g.font = "900 58px system-ui, sans-serif"; g.fillText("?", 32, 35); }, g => { g.beginPath(); g.arc(32, 32, 24, 0, 7); g.moveTo(32, 16); g.lineTo(32, 33); g.lineTo(44, 40); g.stroke(); }],
      // Doubts blink in and out at scattered spots.
      path: (i, n, t) => { const beat = t * 1.25 + i * .37, k = Math.floor(beat), u = beat - k; return [Math.sin(k * 12.9 + i * 4.1) * 1.45, 1.5 + Math.sin(k * 7.7 + i * 2.3) * .95, -.55, Math.sin(u * Math.PI) ** .5, .3 * Math.sin(k * 5 + i)]; }},
    prop: {make: () => propOf(propPart(new D(.085, .085, .035, 24), 0xff7270, [0, 0, 0], [Math.PI / 2, 0, 0], .25), propPart(new D(.07, .07, .04, 24), 0xfff6ee, [0, 0, .003], [Math.PI / 2, 0, 0], .3), propPart(new T(.008, .055, .01), 0x26262c, [0, .02, .025]), propPart(new T(.04, .008, .01), 0x26262c, [.015, 0, .025]), propPart(new w(.028, 10, 8), 0xd9dde4, [-.05, .085, 0]), propPart(new w(.028, 10, 8), 0xd9dde4, [.05, .085, 0])), hand: "l", at: [.02, .08, .05]},
    rival: {arms: [[1.35, .1, 2.15, .1], [1.25, -.45, 1.7, .4]], body: {headT: .2, headF: .05}, wave: {hipsS: [.03, 3]}},
    acts: [
      [{for: 1, clip: ["flipkick", .2, 1.8], cam: "pull", cut: true, cue: "intro", turn: .2},
        {for: .75, arms: [[1.35, -.32, 1.8, 1], [.2, .15, .3, .8]], body: {headS: .16, headF: -.06}, cam: "push", turn: .95, cue: "snooze", ring: .9, say: "Trust me bro."},
        {for: .7, arms: [[.3, .2, .6, .5], [.75, .1, 1.6, .2]], body: {headF: .28, headT: -.1}, cam: "side", held: true, turn: .8, cue: "tick"}],
      [{for: .9, arms: [[1.35, .3, 1.75, 1], [1.45, .1, 1.7, .2]], body: {headT: .25}, wave: {rShF: [.2, 2.8], rHand: [.4, 2.8]}, cam: "orbit", held: true, turn: .85, cue: "tick", sign: "DUE: 11:59 PM"},
        {for: .8, arms: [[2.45, .55, 2.3, 1], [2.45, .55, 2.3, 1]], body: {headF: .12}, wave: {headT: [.35, 2.2], spineS: [.06, 4]}, dip: .05, cam: "counter", turn: .9, cue: "panic", ring: 1.5},
        {for: .85, arms: [[1.55, .1, .1, 1], [1.55, .1, .1, 1]], body: {spineF: -.16, headF: -.1}, wave: {rShO: [.1, 6], lShO: [.1, 6, .5]}, cam: "crane", turn: .7, cue: "panic", spark: 18, cheer: .5, shake: .08}],
      [{for: .85, arms: [[2.05, .7, 1.95, .9], [.4, .4, .7, .7]], body: {headF: .14, spineF: .16}, cam: "hero", turn: .85, cue: "sting", ring: 1},
        {for: 1.45, arms: [[1.05, .75, 1.35, 1], [1.05, .75, 1.35, 1]], body: {headS: -.24, spineF: -.04}, wave: {rShF: [.05, 1.2], lShF: [.05, 1.2]}, cam: "pull", turn: 1, flash: 5, cheer: .7, say: "See? Submitted."}]
    ]
  }
});
