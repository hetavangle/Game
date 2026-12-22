/* Tushar: always half on a call. Loose hips, one hand near the ear. */
defineFighter("tushar", {
  color: 0xffdb73, weight: .98, style: [.16, .25, .039, .20, .09, .14],
  strikes: {jab: "bxjab", cross: "jabcross", kick: "m_bencao", uppercut: "m_bodyjab", roundhouse: "m_meialua", finisher: "m_alt2", lowJab: "m_bodyjablong",
    sweep: "m_chapeu", special1: "q_midhook", special2: "crescent_m", airPunch: "sbcombo", airKick: "kick_m", grab: "q_solar"},
  stance: {clip: "m_ginga", pace: .9, lean: .02, dip: .02, sway: [.12, .75], tilt: .04,
    arms: superArms([1.15, .3, 1.5, .6], [1.6, .4, 2.15, .3]), guard: superArms([1.5, .1, 1.9, .4], [1.9, .15, 2.05, .4]),
    hurt: [-.08, .26, -.1], ouch: superArms([.4, .9, .9, .8], [1.9, .3, 2, .5])},
  sound: {
    swing: hiss("bandpass", 1700, 2600, .1, .26), hit: tone("sine", 697, 697, .05, .14).concat(tone("sine", 1209, 1209, .05, .1), hiss("bandpass", 1600, 900, .04, .32)),
    heavy: tone("sine", 175, 60, .2, .6).concat(tone("sine", 770, 770, .1, .1), tone("sine", 1336, 1336, .1, .08)), block: tone("square", 480, 480, .05, .07).concat(tone("square", 620, 620, .05, .07), hiss("bandpass", 1300, 900, .04, .3)),
    jump: tone("sine", 500, 780, .1, .13), land: tone("sine", 135, 60, .1, .28), step: hiss("bandpass", 480, 260, .045, .12),
    intro: tone("sine", 440, 440, .32, .12).concat(tone("sine", 480, 480, .32, .12), tone("sine", 440, 440, .32, .12, .46), tone("sine", 480, 480, .32, .12, .46)),
    dial: [[697, 1209], [852, 1336], [770, 1477], [941, 1336], [697, 1477]].flatMap(([a, b], i) => tone("sine", a, a, .08, .12, i * .12).concat(tone("sine", b, b, .08, .1, i * .12))),
    static: hiss("bandpass", 2200, 1800, .5, .24, 0, 0, 1.4, .1), ring: tone("square", 1050, 1050, .04, .06).concat(...[1, 2, 3, 4, 5, 6].map(i => tone("square", i % 2 ? 1320 : 1050, i % 2 ? 1320 : 1050, .04, .06, i * .05))),
    boom: tone("sine", 112, 34, 1, .95).concat(tone("sine", 480, 90, .7, .2), hiss("bandpass", 3200, 400, .7, .5)),
    sting: tone("square", 480, 480, .18, .06).concat(tone("square", 620, 620, .18, .06), tone("square", 480, 480, .18, .06, .34), tone("square", 620, 620, .18, .06, .34), tone("sine", 300, 150, .12, .3, .72)),
    bed: {every: .28, steps: [tone("sine", 104, 58, .15, .42), tone("sine", 440, 440, .05, .05), hiss("bandpass", 2600, 2400, .05, .12), tone("sine", 480, 480, .05, .05)]}
  },
  super: {
    core: 5, sky: [0x1b1c34, 0x5b4b2c, 0xe2b64f],
    motif: {count: 10, size: .32, colors: [0xffdb73, 0xffffff],
      glyphs: [..."JOSHUA".split("").map(letter => g => { g.font = "900 54px system-ui, sans-serif"; g.fillText(letter, 32, 35); }), g => { g.beginPath(); g.arc(32, 32, 12, -.8, .8); g.moveTo(47, 14); g.arc(32, 32, 24, -.85, .85); g.stroke(); }],
      // Letters hop along on a line, like a caller's name on hold.
      path: (i, n, t) => [(i / (n - 1) - .5) * 2.9, .5 + 1.55 * Math.abs(Math.sin(t * 2.3 + i * .5)), -.65, 1, .25 * Math.sin(t * 4 + i)]},
    prop: {make: () => TusharCallPhone().g, hand: "r", at: [0, .05, .02]},
    rival: {arms: [[1.3, .35, 2.2, .4], [.3, .7, 1.7, .2]], body: {headS: -.2, headT: .1}, wave: {headS: [.06, .9]}},
    acts: [
      [{for: 1.05, clip: ["m_ginga", .2, 1.7], cam: "orbit", cut: true, cue: "intro", turn: .5},
        {for: .7, arms: [[.8, .05, 1.5, .3], [.4, .5, 1.6, .5]], body: {headF: .25}, wave: {rEl: [.06, 7]}, cam: "push", held: true, turn: .8, cue: "dial", ring: .9},
        {for: .75, arms: [[1.75, .65, 2.35, .3], [.5, .3, .9, .9]], body: {headS: -.18, headT: -.12}, wave: {headF: [.05, 2]}, cam: "hero", held: true, turn: .85, cue: "static", say: "Hello? Joshua?"}],
      [{for: .85, arms: [[1.8, .65, 2.3, .3], [1.9, .8, 1, 1]], body: {spineT: .2, headS: -.15}, wave: {lShO: [.22, 2.2], lEl: [.2, 2.2, .3]}, cam: "counter", held: true, turn: .7, cue: "static", reply: "Who is Joshua?"},
        {for: .8, arms: [[1.8, .6, 2.3, .3], [1.5, .1, .08, .1]], body: {spineT: -.3, headS: -.1}, cam: "side", held: true, turn: .3, cue: "ring", cues: [[.4, "ring"]], sign: "CALL CONNECTED"},
        {for: .85, arms: [[2.85, .45, .3, .3], [2.2, .9, .8, 1]], body: {headF: -.25}, wave: {rShO: [.14, 3.2]}, cam: "rise", held: true, turn: .8, cue: "dial", ring: 1.8, spark: 16, cheer: .6, hop: .12, shake: .06}],
      [{for: .9, arms: [[1.3, .1, 1.7, .3], [1.25, -.1, 1.6, .9]], body: {headF: .24}, cam: "push", held: true, turn: .8, cue: "sting", ring: 1},
        {for: 1.4, arms: [[1.1, .5, 1.75, .3], [2.2, .75, 2.2, 1]], body: {headS: .22, headF: -.06, spineS: -.08}, wave: {headS: [.03, 1.3]}, cam: "pull", held: true, turn: .95, flash: 5, cheer: .7, say: "Wrong number. My bad."}]
    ]
  }
});
