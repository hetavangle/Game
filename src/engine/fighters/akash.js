/* Akash: a batter's side-on stance, high backlift, long follow-through. */
defineFighter("akash", {
  color: 0xdb6a75, weight: 1.02, style: [.25, .24, .042, .24, .14, .21],
  strikes: {jab: "k_longjab", cross: "elbowhead", kick: "highkick_m", uppercut: "uppercut", roundhouse: "spinkick", finisher: "hurricane_m", lowJab: "m_bodyjab2",
    sweep: "sweep", special1: "q_solar", special2: "m_alt2", airPunch: "longhook_m", airKick: "thrustkick", grab: "palm"},
  stance: {clip: "rhguard", pace: .95, lean: .07, dip: .025, sway: [.06, .8],
    arms: superArms([.95, -.35, 1.05, 0], [1.05, -.2, 1.25, 0]), guard: superArms([1.2, -.45, .85, 0], [1.3, -.3, 1.05, 0]),
    hurt: [-.12, -.28, .08], ouch: superArms([.5, .3, 1.3, .6], [1.3, .8, .9, .8])},
  sound: {
    swing: hiss("bandpass", 600, 1700, .16, .34, 0, 0, 1.6), hit: hiss("bandpass", 1300, 800, .035, .7, 0, 0, 2).concat(tone("triangle", 380, 260, .05, .28)),
    heavy: hiss("bandpass", 1500, 700, .05, .8, 0, 0, 2).concat(tone("triangle", 300, 170, .1, .36), tone("sine", 150, 56, .18, .5)), block: tone("triangle", 270, 220, .06, .34).concat(hiss("bandpass", 900, 600, .04, .4)),
    jump: tone("triangle", 260, 500, .13, .12), land: tone("sine", 122, 52, .11, .34), step: hiss("bandpass", 560, 300, .05, .15),
    intro: hiss("bandpass", 900, 1300, .9, .3, 0, 0, .7, .3).concat(tone("triangle", 340, 260, .05, .32, .2), tone("triangle", 340, 260, .05, .32, .5)),
    tap: tone("triangle", 330, 250, .05, .36).concat(tone("triangle", 330, 250, .05, .36, .28), tone("triangle", 330, 250, .05, .36, .56)),
    clap: [0, .3, .52, .7, .84, .95].flatMap((at, i) => hiss("bandpass", 1300, 1000, .05, .5, at, i % 2 ? .5 : -.5, 1.4)), spin: hiss("bandpass", 1900, 3200, .6, .2, 0, 0, 5, .1).concat(tone("sine", 310, 620, .6, .1)),
    boom: hiss("bandpass", 1700, 600, .08, 1, 0, 0, 2).concat(tone("triangle", 260, 120, .2, .5), tone("sine", 110, 32, 1, .9, .03), hiss("bandpass", 800, 1500, 1.4, .5, .2, 0, .7, .4)),
    sting: notes("sawtooth", [65, 70, 74, 77, 74, 77], .1, .2, .08).concat(hiss("bandpass", 900, 1400, 1, .3, .2, 0, .8, .4)),
    bed: {every: .36, steps: [hiss("bandpass", 1300, 1000, .05, .34, 0, .5, 1.4).concat(tone("sine", 100, 58, .16, .4)), hiss("bandpass", 1300, 1000, .05, .3, 0, -.5, 1.4), hiss("bandpass", 1300, 1000, .05, .34, 0, .5, 1.4).concat(tone("sine", 112, 62, .16, .32)), tone("triangle", 330, 260, .04, .16)]}
  },
  super: {
    core: 7.4, sky: [0x101d33, 0x39515f, 0xdf9a6c],
    motif: {count: 10, size: .28, colors: [0xdb3f4d, 0xffffff, 0xdb6a75],
      glyphs: [g => { g.beginPath(); g.arc(32, 32, 25, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; g.lineWidth = 4; for (const dx of [-7, 7]) { g.beginPath(); g.moveTo(32 + dx, 8); g.lineTo(32 + dx, 56); g.stroke(); } }, g => { for (const px of [16, 32, 48]) g.fillRect(px - 4, 14, 8, 44); g.fillRect(12, 6, 18, 6); g.fillRect(34, 6, 18, 6); }],
      // Deliveries pitch short, rise and carry on past the bat.
      path: (i, n, t) => { const u = (i / n + t * .5) % 1, y = u < .55 ? 2.2 - 2.05 * (u / .55) ** 1.6 : .15 + 1.5 * Math.sin((u - .55) / .45 * Math.PI * .62); return [2 - u * 3.8, y, -.55 + (i % 3) * .25, .5 + .8 * Math.sin(u * Math.PI), -t * 9]; }},
    prop: {make: () => propOf(propPart(new T(.105, .52, .045), 0xd9b27c, [0, .42, 0]), propPart(new T(.105, .1, .05), 0xdb3f4d, [0, .56, 0]), propPart(new D(.017, .017, .24, 12), 0x22252c, [0, .06, 0])), hand: "r", at: [0, -.02, .03]},
    rival: {arms: [[2.45, .25, 1.4, .1], [1.4, .5, .5, 1]], body: {spineF: .06, headF: .02}, wave: {rShF: [.16, 1.3]}},
    acts: [
      [{for: .75, clip: ["g_cross", .1, 1.15], cam: "hero", cut: true, cue: "intro", turn: .25},
        {for: .75, arms: [[.6, .1, .55, 0], [.35, .3, .8, .4]], body: {headF: .05, headT: .2}, wave: {rShF: [.14, 3.3]}, cam: "push", held: true, tilt: [0, 0, -2.6], turn: .6, cue: "tap", ring: .9},
        {for: .5, arms: [[1.6, .1, .2, 0], [.3, .3, 1, .4]], body: {headT: -.1}, cam: "side", held: true, tilt: [0, 0, -.5], turn: .5, say: "One ball. Your best."}],
      [{for: .95, arms: [[2.2, -.1, 1.5, 0], [1.9, -.45, 1.35, 0]], body: {spineT: -.4, headT: .35}, wave: {rEl: [.1, 2.2]}, dip: .06, cam: "orbit", held: true, tilt: [0, 0, .9], turn: .4, cue: "clap", sign: "LAST BALL · 6 TO WIN"},
        {for: 1.05, arms: [[2.7, .5, .7, 0], [1.5, .75, .6, 1]], body: {spineF: -.08, headF: -.18}, wave: {rShT: [.6, 1.6]}, cam: "crane", held: true, tilt: [0, 0, .2], turn: .8, cue: "spin", cues: [[.5, "tap"]], ring: 1.7, spark: 14, cheer: .9}],
      [{for: .75, arms: [[.9, -.3, .7, 0], [.9, -.1, .9, 0]], body: {headF: .3, spineF: .2}, cam: "counter", turn: .7, cue: "sting", ring: 1.1},
        {for: 1.15, arms: [[2.85, .3, .1, 0], [1.75, .4, 2.15, .5]], body: {headF: -.3, spineF: -.08}, cam: "rise", held: true, tilt: [0, 0, 0], turn: .9, flash: 7, cheer: 1.1, say: "Same time tomorrow?"}]
    ]
  }
});
