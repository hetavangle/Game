/* Kenneth: a pilot on the ground. Wide, level arms and long wheeling kicks. */
defineFighter("kenneth", {
  color: 0x6affcc, weight: 1.03, style: [.29, .23, .050, .19, .16, .21],
  strikes: {jab: "q_midhook", cross: "sbcombo", kick: "thrustkick", uppercut: "q_bodyhook", roundhouse: "m_martelo3", finisher: "dropkick", lowJab: "q_bodyjab",
    sweep: "q_sweep360", special1: "bxflurry", special2: "flyingkick", airPunch: "bxcross", airKick: "hurricane", grab: "elbowhead"},
  stance: {clip: "k_stance", pace: .95, lean: -.04, dip: .03, sway: [.04, .55],
    arms: superArms([1.1, .55, 1.1, .8], [1.1, .55, 1.1, .8]), guard: superArms([1.35, .35, 1.75, .9], [1.35, .35, 1.75, .9]),
    hurt: [-.16, .1, .16], ouch: superArms([.8, 1.2, .7, 1], [.8, 1.2, .7, 1])},
  sound: {
    swing: hiss("bandpass", 900, 1900, .12, .32, 0, 0, 2), hit: hiss("bandpass", 1500, 900, .04, .4).concat(tone("sawtooth", 260, 150, .05, .1)),
    heavy: tone("sine", 150, 55, .22, .6).concat(tone("sawtooth", 320, 110, .14, .1)), block: tone("sawtooth", 240, 230, .05, .1).concat(hiss("bandpass", 1200, 800, .05, .36)),
    jump: tone("sawtooth", 160, 420, .16, .08), land: tone("sine", 120, 52, .12, .32), step: hiss("lowpass", 700, 220, .05, .14),
    intro: tone("sawtooth", 70, 240, .7, .12).concat(tone("sawtooth", 74, 251, .7, .1), hiss("bandpass", 800, 2400, .6, .2)),
    beep: notes("square", [84, null, 84, null, 91], .1, .07, .08), rotor: tone("sawtooth", 180, 380, .9, .07, 0, -.5).concat(tone("sawtooth", 187, 391, .9, .07, 0, .5), hiss("bandpass", 1400, 2600, .9, .2, 0, 0, 3)),
    lock: notes("square", [88, 88, 88, 88], .16, .05, .1),
    boom: tone("sine", 95, 30, 1.2, 1).concat(tone("sawtooth", 210, 48, .9, .15), hiss("bandpass", 2600, 240, .9, .55)),
    sting: notes("sawtooth", [67, 74, 71, 79], .1, .22, .09).concat(tone("sawtooth", 390, 120, 1, .07, .4)),
    bed: {every: .16, steps: [tone("sawtooth", 92, 88, .14, .11), tone("sawtooth", 110, 104, .14, .08), hiss("bandpass", 1700, 1500, .08, .13, 0, .4, 3), tone("sawtooth", 98, 92, .14, .09)]}
  },
  super: {
    core: 5, sky: [0x0a2230, 0x14514a, 0x74a99a],
    motif: {count: 10, size: .36, colors: [0x6affcc, 0xffffff],
      glyphs: [g => { g.fillRect(25, 26, 14, 12); for (const [px, py] of [[13, 16], [51, 16], [13, 48], [51, 48]]) { g.beginPath(); g.moveTo(32, 32); g.lineTo(px, py); g.stroke(); g.beginPath(); g.ellipse(px, py, 10, 4, 0, 0, 7); g.stroke(); } }],
      // A squadron on a lying figure of eight.
      path: (i, n, t) => { const a = i / n * Math.PI * 2 + t * 1.5; return [Math.sin(a) * 1.5, 1.7 + Math.sin(a * 2) * .5, -.2 - .55 * Math.cos(a), .85, -Math.cos(a) * .4]; }},
    prop: {make: () => { const drone = KennethToyDrone(0x6affcc, 0).g; drone.scale.setScalar(.7); return drone; }, hand: "l", at: [.02, .14, .05]},
    rival: {arms: [[2.5, .3, 1.6, 1], [.3, .3, .6, .6]], body: {headF: -.34}, wave: {headT: [.3, .6]}},
    acts: [
      [{for: 1, clip: ["crescent", .6, 2], cam: "pull", cut: true, cue: "intro", turn: .1},
        {for: .75, arms: [[.7, .3, 1.7, .4], [1.75, .25, .35, 1]], body: {headT: .15}, cam: "push", held: true, turn: .75, ring: .9, cue: "beep", say: "Clear for takeoff."},
        {for: .75, arms: [[.45, .55, 1.4, .3], [2.75, .2, .15, 1]], body: {headF: -.35, spineF: -.08}, cam: "rise", held: true, toss: .5, turn: .7, cue: "rotor", spark: 8}],
      [{for: .95, arms: [[.62, -.12, 1.35, .2], [.62, -.12, 1.35, .2]], body: {headF: .15}, wave: {spineS: [.1, 1.1], rEl: [.06, 5], lEl: [.06, 5, .5]}, cam: "orbit", turn: .8, cue: "beep", cues: [[.5, "beep"]]},
        {for: .8, arms: [[1.6, 1.25, .1, 1], [1.6, 1.25, .1, 1]], body: {spineF: .12}, wave: {spineS: [.2, 1.2], hipsS: [.05, 1.2]}, cam: "counter", turn: .95, cue: "rotor", sign: "SWARM ONLINE", ring: 1.5},
        {for: .8, arms: [[2.9, .3, .1, .9], [.2, .9, .2, .8]], body: {spineT: -.25, headF: -.2}, cam: "crane", turn: .6, cue: "lock", cheer: .6, spark: 18, shake: .06}],
      [{for: .85, arms: [[.6, .4, 1.3, .4], [1.6, .3, .7, 1]], body: {headF: .05, headT: .3}, cam: "side", held: true, turn: .6, cue: "sting", ring: 1.1},
        {for: 1.45, arms: [[2.35, .55, 2.05, 1], [-.35, .15, .9, .8]], body: {spineF: -.08, headF: -.08}, cam: "hero", turn: .9, snap: .2, flash: 6, cheer: .8, say: "All units, home."}]
    ]
  }
});
