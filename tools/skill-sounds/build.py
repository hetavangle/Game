"""Builds public/assets/skills/*.mp3: a separate set of sounds for every skill.

Everything here is synthesised, so there are no recordings to license.
Needs numpy and ffmpeg:  python3 tools/skill-sounds/build.py [fighter ...]
The timings that place these sounds are in src/engine/runtime/skill-sounds.js.
"""
import subprocess, sys
from pathlib import Path
import numpy as np

SR = 44100
OUT = Path(__file__).resolve().parents[2] / "public/assets/skills"
rng = np.random.default_rng(7)

# ---- building blocks -------------------------------------------------------
def T(d): return np.arange(round(d * SR)) / SR
def fit(*xs):
    out = np.zeros(max(len(x) for x in xs))
    for x in xs: out[:len(x)] += x
    return out
def at(x, t): return np.concatenate([np.zeros(int(t * SR)), x])
def env(d, attack=.004, decay=6, hold=0):
    t = T(d); e = np.minimum(1, t / max(attack, 1e-4)) * np.exp(-decay * np.maximum(0, t - attack - hold))
    return e * np.minimum(1, (d - t) / .012)
def swell(d, peak=.7, up=2.0, down=1.2):
    u = T(d) / d; return np.where(u < peak, (u / peak) ** up, np.maximum(0, (1 - u) / (1 - peak)) ** down)
def line(d, *pts):
    """Exponential glide through (time, frequency) points."""
    return np.exp(np.interp(T(d), [p[0] for p in pts], np.log([p[1] for p in pts])))
def osc(f, shape="sine", d=None):
    if np.isscalar(f): f = np.full(round(d * SR), float(f))
    ph = 2 * np.pi * np.cumsum(f) / SR
    if shape == "sine": return np.sin(ph)
    n = np.arange(1, 24); top = f.max(); out = np.zeros(len(f))
    for k in n:
        if k * top > SR * .45: break
        if shape == "square" and k % 2 == 0: continue
        out += np.sin(k * ph) / k
    return out * .6
def white(d): return rng.standard_normal(round(d * SR))
def band(x, lo, hi, soft=.35):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-6
    g = 1 / (1 + (lo / f) ** (2 / soft)) / (1 + (f / hi) ** (2 / soft)); return np.fft.irfft(X * g, len(x))
def hiss(d, lo, hi): x = band(white(d), lo, hi); return x / (x.std() * 3 + 1e-9)
def sweep(f, width):
    """Noise whose centre follows the frequency curve f."""
    d = len(f) / SR; return hiss(d, 1, width) * osc(f) * 1.4
def modes(d, base, table, hit=.0015):
    t = T(d); out = np.zeros(len(t))
    for ratio, amp, decay in table: out += amp * np.sin(2 * np.pi * base * ratio * t + ratio) * np.exp(-decay * t)
    return out * np.minimum(1, t / hit)
def room(x, d=.5, wet=.2, bright=5000):
    ir = band(white(d), 150, bright) * np.exp(-6.5 * T(d) / d); ir /= np.sqrt((ir ** 2).sum())
    n = len(x) + len(ir); y = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n); y[:len(x)] += x / wet; return y * wet
def drive(x, k): return np.tanh(x * k) / np.tanh(k)
def grains(d, rate, make, shape=lambda u: 1):
    out = np.zeros(round((d + .6) * SR)); t = 0
    while t < d:
        g = make() * shape(t / d); i = int(t * SR); out[i:i + len(g)] += g[:len(out) - i]; t += rng.exponential(1 / rate)
    return out

METAL = [(1, 1, 5), (2.76, .7, 7), (5.4, .5, 10), (8.93, .3, 15), (13.3, .15, 24)]
BELL = [(.5, .5, 1.6), (1, 1, 2.4), (1.19, .5, 3), (1.5, .4, 3.4), (2, .55, 3.8), (2.74, .3, 6), (4.07, .16, 9)]
WOOD = [(1, 1, 26), (2.4, .6, 38), (4.2, .4, 55), (6.6, .2, 80)]
def bell(d, f, k=1.0): return modes(d, f, [(r, a, q * k) for r, a, q in BELL])
def metal(d, f, k=1.0): return modes(d, f, [(r, a, q * k) for r, a, q in METAL])
def wood(d, f, k=1.0): return modes(d, f, [(r, a, q * k) for r, a, q in WOOD])
def body(d=.45, f=95, k=9): return osc(line(d, (0, f * 2.4), (.05, f), (d, f * .5))) * env(d, .001, k)
def smack(d=.12, lo=900, hi=6500, k=38): return hiss(d, lo, hi) * env(d, .0008, k)
def tone(d, f, k=8, shape="sine", a=.004): return osc(f, shape, d) * env(d, a, k)
def page(d=.22): return hiss(d, 1800, 9000) * swell(d, .35, 1, 1.6) * (.6 + .4 * np.sin(2 * np.pi * line(d, (0, 40), (d, 16)) * T(d)))
def crowd(d=1.4, peak=.25):
    voices = sum(osc(line(d, (0, f), (d * .3, f * 1.25), (d, f * .95)) * (1 + .02 * np.sin(2 * np.pi * v * T(d) + f)), "saw") for f, v in zip(rng.uniform(170, 420, 16), rng.uniform(4, 7, 16)))
    return (band(voices, 450, 1900) * .12 + hiss(d, 500, 2600) * .5) * swell(d, peak, .7, 1.5)
def claps(d=1.2): return grains(d, 60, lambda: hiss(.03, 900, 3800) * env(.03, .0006, 120) * rng.uniform(.3, 1), lambda u: (1 - u) ** .8)

# ---- the skills ------------------------------------------------------------
S = {}
def skill(who):
    def add(fn): S[who] = fn; return fn
    return add

@skill("hetav")          # Latest Tech News: phone alerts, flying papers, dead Wi-Fi
def _():
    ping = fit(tone(.35, 1318, 12), at(tone(.5, 1976, 9), .085)) + 0
    throw = fit(page(.3), sweep(line(.34, (0, 700), (.14, 2600), (.34, 900)), 500) * swell(.34, .4) * .9)
    hit = fit(smack(.16, 700, 7000, 30) * 1.2, body(.35, 120, 12) * .8, at(page(.35) * .7, .05), *[at(tone(.16, f, 9, "square") * .35, .16 + i * .15) for i, f in enumerate([880, 660, 440])])
    return dict(ping=ping, throw=throw, hit=room(hit, .35, .3))

@skill("kenneth")        # Drone Swarm: rotors, lock-on, dive, electric burst
def _():
    d = 3.5; wob = 1 + .015 * np.sin(2 * np.pi * 5 * T(d))
    rotors = sum(osc(line(d, (0, f * .6), (.6, f), (2.6, f * 1.05), (d, f * 1.7)) * wob, "saw") for f in (118, 124.5, 187, 241)) * .3
    rotors = (band(rotors, 160, 3200) + hiss(d, 900, 4000) * .25 * (1 + np.sin(2 * np.pi * 31 * T(d)))) * swell(d, .85, .6, 1.4)
    lock = fit(*[at(tone(.07, 2093, 14, "square") * .5, i * .1) for i in range(3)], at(tone(.3, 2794, 9, "square") * .5, .32))
    dive = osc(line(.75, (0, 420), (.55, 1500), (.75, 700)), "saw") * swell(.75, .75, 1.3) * .5
    zap = drive(grains(.35, 190, lambda: hiss(.012, 1800, 11000) * env(.012, .0004, 260), lambda u: 1 - u), 2)
    hit = fit(zap, body(.5, 80, 8), metal(.5, 620, 1.6) * .35)
    return dict(rotors=rotors, lock=lock, dive=dive, hit=room(hit, .4, .3))

@skill("shade")          # Eclipse Break: the light drains, three cuts, then black
def _():
    rise = (osc(line(1.1, (0, 55), (1.1, 110)), "saw") * .5 + hiss(1.1, 200, 1400) * .6 + sum(osc(f, d=1.1) for f in (220, 233, 311)) * .12) * swell(1.1, .93, 2.4)
    cut = fit(sweep(line(.3, (0, 5200), (.3, 900)), 900) * env(.3, .012, 9), metal(.45, 2350, 2.2) * .3)
    hit = fit(osc(line(1.3, (0, 170), (.12, 58), (1.3, 32))) * env(1.3, .001, 3), smack(.2, 300, 5000, 22), at(sum(osc(f, d=1.2) for f in (311, 466, 622, 932)) * env(1.2, .08, 3) * .16, .05), sweep(line(.9, (0, 3000), (.9, 200)), 600) * env(.9, .002, 4) * .5)
    return dict(rise=rise, cut=cut, hit=room(hit, 1.2, .35))

@skill("abhishek")       # Ambassador Ke Samne: fanfare, gifts, a pile of boxes
def _():
    def brass(d, f): return band(osc(f * (1 + .006 * np.sin(2 * np.pi * 5.5 * T(d))), "saw"), 200, 2600) * env(d, .035, 4, d * .45)
    fanfare = fit(*[at(brass(.17, f) * .7, t) for f, t in ((392, 0), (392, .17), (523, .34))], *[at(brass(.75, f) * .5, .52) for f in (523, 659, 784)])
    gift = fit(sweep(line(.38, (0, 500), (.2, 1500), (.38, 700)), 420) * swell(.38, .45), at(sum(tone(.4, f, 12) for f in (2637, 3136, 3951)) * .16, .04))
    boxes = fit(*[at(fit(wood(.2, f, .7), hiss(.1, 200, 1800) * env(.1, .001, 40)), t) for f, t in ((190, 0), (240, .07), (165, .15), (290, .24))])
    hit = fit(boxes * 1.2, body(.4, 100, 10), *[at(tone(.5, f, 8) * .22, .1 + i * .05) for i, f in enumerate((1047, 1319, 1568, 2093))])
    return dict(fanfare=room(fanfare, .7, .3), gift=gift, hit=room(hit, .5, .3))

@skill("aryan")          # Placement Day: exam papers, a pass stamp, coins, a briefcase
def _():
    turn = fit(page(.3), at(page(.16) * .5, .16))
    passed = fit(wood(.2, 210, .8), smack(.06, 400, 3000, 60), *[at(bell(.8, f, 2) * .35, .1 + i * .09) for i, f in enumerate((784, 988, 1175))])
    def coin(): f = rng.uniform(3400, 5200); return modes(.22, f, [(1, 1, 20), (1.51, .7, 26), (2.3, .4, 40)]) * rng.uniform(.25, .7)
    coins = grains(.8, 24, coin, lambda u: 1 - .6 * u)
    swing = fit(sweep(line(.42, (0, 220), (.26, 900), (.42, 340)), 260) * swell(.42, .55) * 1.2, metal(.12, 1500, 5) * .2)
    hit = fit(body(.4, 88, 9) * 1.1, wood(.25, 150, .6), smack(.07, 1500, 7000, 55) * .6, metal(.12, 2200, 6) * .5, at(coins * .8, .09))
    return dict(turn=turn, passed=room(passed, .4, .3), coins=coins, swing=swing, hit=room(hit, .35, .3))

@skill("tushar")         # Joshua Attack: a ringing call and two walls of sound
def _():
    ring = fit(*[at((osc(440, d=.34) + osc(480, d=.34)) * .5 * (1 + .6 * np.sin(2 * np.pi * 20 * T(.34))) * env(.34, .01, 1), i * .46) for i in range(2)])
    def shout(d, f):
        src = osc(line(d, (0, f * .85), (.09, f), (d, f * .7)), "saw") + hiss(d, 200, 3000) * .12
        return (band(src, 420, 780) * 1.4 + band(src, 1000, 1500) + band(src, 2400, 3000) * .5) * env(d, .03, 3, d * .35)
    wave = fit(shout(.75, 165), sweep(line(.75, (0, 200), (.75, 900)), 300) * swell(.75, .3) * .6)
    wave = fit(wave, at(wave * .4, .16), at(wave * .18, .32))
    hit = fit(osc(line(.8, (0, 240), (.8, 45))) * env(.8, .001, 5) * 1.2, shout(.4, 220) * .7, hiss(.5, 200, 2500) * env(.5, .001, 9))
    hit = fit(hit, at(hit * .45, .17), at(hit * .2, .34))
    return dict(ring=ring, wave=wave, hit=hit)

@skill("dwayne")         # Hack Attack: a keyboard, access granted, money gone
def _():
    key = fit(smack(.03, 2500, 9000, 160), at(wood(.05, 420, 2.4) * .6, .004))
    access = fit(*[at(tone(.12, f, 10, "square") * .45, i * .1) for i, f in enumerate((523, 784, 1047, 1568))])
    hit = fit(body(.35, 100, 11), *[at(tone(.17, f, 5, "square") * .5, .02 + i * .17) for i, f in enumerate((311, 233))], at(metal(.5, 2900, 1.4) * .35, .36), at(smack(.05, 2000, 8000, 80) * .7, .36), at(osc(line(.5, (0, 1400), (.5, 180))) * env(.5, .01, 4) * .35, .44))
    return dict(key=key, access=access, hit=room(hit, .3, .35))

@skill("dhruv_singer")   # High Note Encore: a held note that breaks glass
def _():
    d = 1.35; f = line(d, (0, 440), (.5, 659), (.95, 880), (d, 1175)) * (1 + .012 * np.sin(2 * np.pi * 6 * T(d)))
    src = osc(f, "saw"); note = (band(src, 700, 1200) + band(src, 2500, 3400) * .7 + osc(f) * .3) * swell(d, .9, 1.6)
    glass = grains(.55, 70, lambda: modes(.16, rng.uniform(2800, 8200), [(1, 1, 28), (1.7, .6, 40)]) * rng.uniform(.2, .8), lambda u: (1 - u) ** 1.4)
    hit = fit(smack(.09, 3000, 12000, 45), glass * .9, body(.35, 110, 11) * .8, tone(.9, 1175, 4) * .25)
    return dict(note=room(note, .8, .3), hit=room(hit, .7, .3))

@skill("sarthak")        # Gaddi Se Udha Dunga: an old car at full throttle
def _():
    d = 1.75; f = line(d, (0, 34), (.35, 62), (.5, 48), (1.4, 98), (d, 70))
    engine = drive(band(osc(f, "saw") + osc(f * 2.01, "saw") * .7 + osc(f * .5) * .7, 45, 1300) * (1 + .35 * hiss(d, 1, 60)), 1.8) * swell(d, .88, .7, 1.2)
    horn = sum(osc(f, "saw", .55) for f in (415, 523)) * .4; horn = band(horn, 350, 3200) * env(.55, .012, 1.5, .4)
    horn = fit(horn[:len(T(.16))] * np.minimum(1, (.16 - T(.16)) / .01), at(horn, .22))
    crash = fit(metal(.6, 210, 1.2) * .7, metal(.4, 530, 1.6) * .5, hiss(.35, 300, 6000) * env(.35, .001, 13), body(.6, 62, 6) * 1.3, at(grains(.4, 40, lambda: modes(.1, rng.uniform(2500, 7000), [(1, 1, 45)]) * .35, lambda u: 1 - u), .06))
    skid = sweep(line(.55, (0, 1900), (.55, 1250)), 160) * env(.55, .01, 4); land = fit(body(.35, 70, 11), skid * .55, metal(.25, 320, 3) * .4)
    return dict(engine=engine, horn=horn, hit=room(crash, .5, .3), land=land)

@skill("nikhil")         # Canteen Chaos: chai first, then the furniture
def _():
    cup = fit(modes(.4, 2450, [(1, 1, 14), (2.3, .5, 22), (3.9, .3, 34)]), at(modes(.3, 2700, [(1, .6, 18), (2.3, .3, 26)]), .11))
    heave = fit(sweep(line(.5, (0, 130), (.3, 480), (.5, 220)), 160) * swell(.5, .6) * 1.3, osc(line(.35, (0, 260), (.35, 420)), "saw") * hiss(.35, 1, 40) * env(.35, .05, 5) * .5)
    def plank(f, t): return at(fit(wood(.25, f, .7), hiss(.08, 300, 4000) * env(.08, .0008, 50) * .8), t)
    table = fit(plank(140, 0), plank(205, .05), plank(170, .13), body(.35, 75, 10), at(cup[:len(T(.3))] * .3, .06))
    hit = fit(plank(230, 0), plank(330, .035), plank(280, .1), plank(410, .19), smack(.09, 1200, 7000, 42), body(.4, 96, 10))
    return dict(cup=cup, heave=heave, table=room(table, .35, .3), hit=room(hit, .35, .3))

@skill("ayush")          # Trust Me Bro: a snoozed alarm and a falling deadline
def _():
    alarm = fit(*[at(tone(.055, 1850, 6, "square") * .5, i * .085) for i in range(4)], at(fit(smack(.03, 900, 4000, 120), wood(.06, 300, 2)), .42))
    fall = osc(line(.72, (0, 1500), (.72, 260))) * swell(.72, .8, .8) * .6 + sweep(line(.72, (0, 900), (.72, 260)), 260) * swell(.72, .9) * .7
    hit = fit(*[at(fit(body(.25, 105 - i * 9, 15), hiss(.1, 250, 2600) * env(.1, .001, 36)) * (1 - i * .13), i * .075) for i in range(5)], at(page(.4) * .5, .25), at(tone(.5, 233, 4, "square") * .3, .42))
    return dict(alarm=alarm, fall=fall, hit=room(hit, .35, .3))

@skill("deepam_schoolboy")  # Book Barrage: fluttering pages, then the school bell
def _():
    t = T(.36); flutter = hiss(.36, 1200, 7500) * swell(.36, .3, 1, 1.3) * (.35 + .65 * np.abs(np.sin(2 * np.pi * line(.36, (0, 34), (.36, 19)) * t)))
    hit = fit(hiss(.14, 350, 4200) * env(.14, .0008, 28) * 1.2, body(.3, 130, 14), at(page(.4) * .6, .06), at(wood(.15, 260) * .6, .02))
    d = 1.1; ringer = modes(d, 1080, [(1, 1, 1.5), (2.71, .7, 2), (5.1, .4, 3)]) * (.25 + .75 * np.exp(-28 * (T(d) % .055))) * np.minimum(1, (d - T(d)) / .25)
    return dict(flutter=flutter, hit=hit, bell=ringer)

@skill("rishi")          # Litti Chokha Express: a cart bell, hot ghee, a steel plate
def _():
    cart = fit(*[at(bell(.7, 1480, 2.6) * .7, i * .2) for i in range(3)])
    sizzle = (hiss(1.5, 3200, 12000) * .5 + grains(.95, 110, lambda: hiss(.006, 2500, 12000) * env(.006, .0003, 420) * rng.uniform(.3, 1))[:len(T(1.5))]) * swell(1.5, .25, .8, 1)
    d = .75; spin = metal(d, 900, .7) * (.4 + .6 * np.abs(np.sin(2 * np.pi * line(d, (0, 7), (d, 15)) * T(d)))) * .5 + sweep(line(d, (0, 500), (d, 1300)), 350) * swell(d, .75) * .8
    hit = fit(metal(1.1, 640, .55), metal(.8, 1130, .8) * .5, hiss(.2, 200, 1500) * env(.2, .004, 16), body(.3, 110, 13) * .8)
    return dict(cart=cart, sizzle=sizzle, spin=spin, hit=room(hit, .4, .3))

@skill("akash")          # Bowled Over: bat taps, a delivery, broken stumps, a thrown bat
def _():
    tap = fit(wood(.12, 520, .9), smack(.02, 900, 4000, 180) * .4)
    ball = sweep(line(.6, (0, 700), (.35, 1700), (.6, 900)), 240) * swell(.6, .55)
    pitch = fit(body(.12, 160, 34), hiss(.07, 300, 2200) * env(.07, .001, 55))
    stumps = fit(wood(.3, 690, .5), *[at(wood(.22, f, .7) * .7, t) for f, t in ((860, .05), (760, .12), (1010, .19), (930, .3), (820, .43))], smack(.05, 1500, 7000, 80))
    d = .82; whirl = hiss(d, 250, 1500) * (.12 + .88 * np.abs(np.sin(np.pi * line(d, (0, 6), (d, 11)) * T(d))) ** 3) * swell(d, .85, .7)
    hit = fit(wood(.35, 430, .45) * 1.3, smack(.06, 700, 6000, 60), body(.35, 105, 11), at(crowd(1.5) * .5, .1))
    return dict(tap=tap, ball=ball, pitch=pitch, stumps=room(stumps, .3, .35), whirl=whirl, hit=hit)

@skill("taksh")          # Poster Dunk: dribble, squeak, rim, buzzer
def _():
    dribble = fit(osc(line(.2, (0, 210), (.02, 118), (.2, 96))) * env(.2, .001, 19), modes(.14, 410, [(1, .3, 34), (2.1, .2, 48)]), smack(.02, 500, 2600, 150) * .5)
    squeak = (osc(line(.17, (0, 1700), (.08, 2500), (.17, 2100)) * (1 + .03 * hiss(.17, 1, 200)), "saw")) * swell(.17, .4) * .4
    jump = fit(sweep(line(.8, (0, 260), (.8, 1250)), 260) * swell(.8, .8), squeak * .7)
    net = hiss(.3, 1500, 7000) * swell(.3, .25, 1, 1.5); slam = fit(metal(.9, 178, .8), metal(.5, 415, 1.3) * .6, body(.3, 90, 13), at(net * .7, .06))
    buzz = band(sum(osc(f, "saw", .7) for f in (233, 311, 466)), 200, 2600) * env(.7, .01, .8, .5) * .3
    hit = fit(body(.4, 92, 9) * 1.2, smack(.1, 500, 4000, 34), at(buzz, .16), at(crowd(1.3) * .45, .1))
    return dict(dribble=dribble, squeak=squeak, jump=jump, slam=room(slam, .5, .3), hit=hit)

@skill("shishir")        # Dumbbell Throw: iron, effort, iron
def _():
    def iron(d, f, k=1): return fit(metal(d, f, k), metal(d * .7, f * 1.47, k * 1.3) * .6)
    grab = fit(iron(.35, 860, 2.4) * .6, at(iron(.3, 910, 2.8) * .4, .09))
    drop = fit(iron(.6, 300, 1.4), body(.45, 58, 9) * 1.4, hiss(.12, 150, 1400) * env(.12, .001, 30))
    d = 1.15; strain = osc(line(d, (0, 88), (.5, 104), (d, 132)) * (1 + .03 * hiss(d, 1, 30)), "saw"); strain = band(strain, 180, 950) * np.maximum(0, .5 + .5 * np.sign(np.sin(2 * np.pi * line(d, (0, 22), (d, 38)) * T(d)))) * swell(d, .8, .8) * .8
    throw = sweep(line(.7, (0, 120), (.4, 420), (.7, 230)), 130) * swell(.7, .5) * 1.4
    hit = fit(iron(.7, 235, 1.1), body(.6, 52, 6.5) * 1.6, smack(.12, 300, 3000, 28))
    roll = fit(*[at(iron(.3, 330 + 9 * i, 2.2) * .8 ** i, t) for i, t in enumerate((0, .2, .34, .44, .51, .56))])
    return dict(grab=grab, drop=room(drop, .4, .3), strain=strain, throw=throw, hit=room(hit, .5, .3), roll=roll)

@skill("hrushikesh")     # Complaint Escalation: form, form, form, STAMP
def _():
    def typew(t): return at(fit(smack(.025, 1500, 8000, 170), wood(.05, 700, 2) * .6), t)
    form = fit(*[typew(i * .062 + rng.uniform(0, .015)) for i in range(5)], at(bell(.6, 2217, 3.2) * .45, .36))
    hand = fit(page(.24), at(wood(.1, 380, 1.4) * .6, .17))
    swing = sweep(line(.26, (0, 500), (.26, 1900)), 380) * swell(.26, .75)
    hit = fit(wood(.4, 118, .5) * 1.4, body(.45, 72, 8) * 1.2, smack(.06, 500, 4500, 60), at(wood(.3, 540, .8) * .8, .2), at(wood(.3, 540, .8) * .8, .37))
    close = fit(hiss(.09, 250, 3000) * env(.09, .001, 42), body(.18, 140, 22), at(metal(.12, 2600, 6) * .25, .05))
    return dict(form=form, hand=hand, swing=swing, hit=room(hit, .5, .35), close=close)

@skill("shaurya")        # Mere Paas Claude Pro Max Hai: prompt, think, answer
def _():
    keys = fit(*[at(fit(smack(.022, 2000, 7000, 190), wood(.04, 560, 2.6) * .5) * rng.uniform(.6, 1), t) for t in np.cumsum(rng.uniform(.05, .13, 17))])
    think = fit(*[at(tone(.5, f, 7) * .4, i * .105) for i, f in enumerate((392, 494, 587, 740, 880, 1109))])
    send = fit(sweep(line(1.15, (0, 500), (1.15, 3800)), 500) * swell(1.15, .8) * .7, *[at(tone(.35, 1568 * 2 ** (i / 6), 10) * .22, i * .09) for i in range(10)])
    hit = fit(body(.45, 110, 9), smack(.1, 1200, 8000, 36) * .7, *[at(bell(1.1, f, 1.5) * .28, i * .03) for i, f in enumerate((587, 740, 880, 1175))])
    return dict(keys=keys, think=room(think, .6, .35), send=send, hit=room(hit, .8, .3))

@skill("siddhant")       # Demo Day Keynote: mic tap, brackets, cards, a live demo
def _():
    mic = fit(*[at(body(.13, 120, 30), i * .17) for i in range(2)], at(osc(line(.4, (0, 1900), (.4, 2350))) * swell(.4, .5) * .16, .3))
    brackets = osc(line(.62, (0, 130), (.62, 1040)), "saw") * swell(.62, .92, 1.4); brackets = fit(band(brackets, 200, 4000) * .6, at(metal(.3, 1400, 2.4) * .5, .6))
    cards = fit(*[at(fit(tone(.16, f, 16), smack(.03, 1800, 7000, 110) * .4), i * .15) for i, f in enumerate((659, 784, 988, 1319))])
    d = .9; beam = (osc(line(d, (0, 330), (d, 660)) * (1 + .02 * np.sin(2 * np.pi * 38 * T(d))), "saw") * .4 + hiss(d, 2500, 9000) * .25) * swell(d, .9, .9)
    hit = fit(body(.5, 85, 8) * 1.2, osc(line(.35, (0, 2600), (.35, 200)), "saw") * env(.35, .001, 9) * .5, at(claps(1.5) * .7, .12), at(crowd(1.4) * .35, .1))
    return dict(mic=mic, brackets=brackets, cards=cards, beam=beam, hit=hit)

@skill("dhiraj")         # Knockout Round: laces, ring bell, leather, the uppercut
def _():
    strap = grains(.32, 260, lambda: hiss(.005, 1500, 9000) * env(.005, .0003, 420), lambda u: .5 + u)
    ding = bell(1.6, 830, .8); gong = fit(*[at(ding * .8, i * .23) for i in range(3)])
    jab = fit(sweep(line(.11, (0, 700), (.11, 1900)), 380) * swell(.11, .8) * .5, at(fit(hiss(.09, 180, 1900) * env(.09, .001, 38) * 1.2, body(.16, 128, 24)), .09))
    hook = fit(sweep(line(.12, (0, 380), (.12, 1100)), 280) * swell(.12, .8) * .6, at(fit(hiss(.13, 120, 1200) * env(.13, .001, 27) * 1.2, body(.26, 88, 15) * 1.3), .1))
    d = .72; wind = (hiss(d, 150, 900) * .6 + osc(line(d, (0, 70), (d, 190)), "saw") * .3) * swell(d, .95, 2)
    hit = fit(body(.7, 60, 6) * 1.6, hiss(.2, 150, 2600) * env(.2, .0008, 18) * 1.3, smack(.06, 2000, 8000, 70) * .6, at(crowd(1.7) * .6, .12))
    return dict(strap=strap, gong=gong, jab=jab, hook=hook, wind=wind, hit=hit)

# ---- write -----------------------------------------------------------------
LOUD = {"hit": -13.5}
def save(name, x, cue):
    x = np.asarray(x, float); x = band(x, 32, 15500, .25)
    keep = np.nonzero(np.abs(x) > np.abs(x).max() * .003)[0]; x = x[max(0, keep[0] - 40):keep[-1] + 1]
    n = min(len(x), int(.012 * SR)); x[-n:] *= np.linspace(1, 0, n)
    # Even loudness: match the loudest 60 ms, then keep peaks under -1 dB.
    win = min(len(x), int(.06 * SR)); power = np.convolve(x ** 2, np.ones(win) / win, "valid").max()
    x = x * 10 ** (LOUD.get(cue, -18.5) / 20) / np.sqrt(power + 1e-12)
    top = np.abs(x).max()
    if top > .85: x = np.where(np.abs(x) > .6, np.sign(x) * (.6 + .29 * np.tanh((np.abs(x) - .6) / .29)), x)
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-map_metadata", "-1", "-b:a", "64k", str(OUT / f"{name}.mp3")], input=pcm, check=True)
    return len(x) / SR

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for who in sys.argv[1:] or S:
        rng = np.random.default_rng(sum(map(ord, who)))
        print(who, " ".join(f"{cue}:{save(f'{who}_{cue}', x, cue):.2f}s" for cue, x in S[who]().items()))
