/* Recovered game source. Shared bindings follow files.json order. */
function dE(e) {
  return e.attack ? e.attack.def.air ? `mid` : e.attack.def.height : null;
}
function fE(e) {
  return lt * (e.char.modelHeight ?? 1) * (e.crouching ? ut : 1);
}
function pE(e, t) {
  let n = fE(e);
  if (t < -.1 || t > n + .1) return null;
  let r = t / n;
  return r < .48 ? dt.legs : r < .8 ? dt.torso : dt.head;
}
function mE(e, t) {
  let n = e.attack,
    r = (t.x - e.x) * e.facing;
  if (r < -.15) return null;
  if (n.def.grab) return r <= 1.05 ? {
    x: t.x - e.facing * dt.torso,
    y: 1.2
  } : null;
  let i = Qm[e.char.id][n.def.id];
  if (!i) return null;
  let a = i[1],
    o = !!n.def.air || t.y > .25,
    s = n.def.air ? e.y + a - t.y : o ? a - t.y : Math.min(a, fE(t) * .6),
    c = pE(t, s);
  return c === null || r - c > mh(e, n.def.id) + .1 ? null : {
    x: t.x - e.facing * Math.max(0, c - .05),
    y: t.y + Math.min(Math.max(s, .2), fE(t) - .1)
  };
}
function hE(e, t) {
  let n = e.attack;
  if (!n || n.hasHit || !e.isAttackActive || t.invulnerable || t.superWindup > 0 || n.def.grab && (t.state === `hitstun` || !e.classic && t.throwProtect > 0 || t.airborne || t.y > .01)) return !1;
  let r = dE(e);
  return t.y > .25 && r === `low` || t.isLow && r === `high` ? !1 : mE(e, t) !== null;
}
function gE(e, t) {
  return !e.canBlock || !e.holdingBack || e.airborne ? !1 : e.crouching ? t === `low` : t === `high` || t === `mid`;
}
function _E(e) {
  return e.canBlock && e.holdingBack && !e.airborne;
}
function vE(e) {
  return !e.invulnerable && !e.airborne;
}
var yE = [1, .9, .78, .66, .54, .44],
  bE = .35;
function xE(e) {
  return yE[e] ?? bE;
}
function SE(e, t, n) {
  let r = t.isBoss ? .8 : 1;
  return Math.max(1, Math.round(n * e.damageMul * e.power * xE(t.comboHits) * r));
}
function CE(e, t) {
  if (!hE(e, t)) return null;
  let n = e.attack;
  n.hasHit = !0;
  let r = dE(e),
    i = e.facing,
    a = gE(t, r),
    {
      x: o,
      y: s
    } = mE(e, t);
  if (n.def.grab) {
    let n = !!t.attack?.def.grab && t.attackPhase !== `recovery`;
    if (t.buffer?.button === `grab` || n) {
      for (let [n, r] of [[e, -i], [t, i]]) n.attack = null, n.buffer = null, n.forceState(`blockstun`), n.stun = 14, n.vx = r * 2.6;
      return {
        attacker: e,
        defender: t,
        moveId: `grab`,
        blocked: !0,
        grab: `break`,
        damage: 0,
        knockdown: !1,
        ko: !1,
        x: (e.x + t.x) / 2,
        y: 1.2
      };
    }
    return {
      attacker: e,
      defender: t,
      moveId: `grab`,
      blocked: !1,
      grab: `connect`,
      damage: 0,
      knockdown: !1,
      ko: !1,
      x: o,
      y: 1.2
    };
  }
  if (a) {
    n.blocked = !0;
    let r = Math.min(Math.round(n.def.damage * e.damageMul * pt), Math.ceil(t.hp) - 1);
    return r > 0 && (t.hp -= r), t.applyBlock(n.def, i), e.addMeter(2), t.addMeter(3), TE(e, t, n.def.push * .6), {
      attacker: e,
      defender: t,
      moveId: n.def.id,
      blocked: !0,
      damage: Math.max(0, r),
      knockdown: !1,
      ko: !1,
      x: o,
      y: s
    };
  }
  let c = t.attackPhase === `startup`,
    l = SE(e, t, n.def.damage * (c ? mt : 1));
  return t.applyHit(n.def, l, i), e.addMeter(l * .9 + 2), t.addMeter(l * .6), TE(e, t, n.def.push * .8), {
    attacker: e,
    defender: t,
    moveId: n.def.id,
    blocked: !1,
    damage: l,
    knockdown: t.state === `knockdown`,
    ko: t.state === `ko`,
    counter: c,
    x: o,
    y: s
  };
}
function wE(e, t) {
  if (!hE(e, t) || !hE(t, e)) return [CE(e, t), CE(t, e)];
  let n = !!e.attack?.def.grab;
  if (n !== !!t.attack?.def.grab) {
    let [r, i] = n ? [t, e] : [e, t],
      a = CE(r, i);
    return n ? [null, a] : [a, null];
  }
  if (n) return [CE(e, t), null];
  let r = t.attack,
    i = CE(e, t);
  t.attack = r;
  let a = CE(t, e);
  return t.attack = null, [i, a];
}
function TE(e, t, n) {
  Math.abs(t.x) >= 6.45 && (e.vx = -e.facing * n);
}
function EE(e, t) {
  separateFighters(e,t,ct,j);
}
var DE = {
    easy: {
      breakChance: .08,
      reaction: .42,
      blockChance: .18,
      punishChance: .2,
      aggression: .45,
      superChance: .35,
      bossRead: .2
    },
    normal: {
      breakChance: .3,
      reaction: .26,
      blockChance: .45,
      punishChance: .5,
      aggression: .65,
      superChance: .7,
      bossRead: .35
    },
    hard: {
      breakChance: .6,
      reaction: .14,
      blockChance: .75,
      punishChance: .85,
      aggression: .8,
      superChance: 1,
      bossRead: .8,
      bossReaction: .06
    }
  },
  OE = class {
    constructor(e, t = Math.random, n = {}) {
      k(this, `rng`, void 0), k(this, `plan`, {
        kind: `wait`,
        time: 0,
        buttons: []
      }), k(this, `elapsed`, 0), k(this, `sinceDecision`, 99), k(this, `profile`, void 0), k(this, `read`, null), k(this, `readIt`, !1), k(this, `windupRead`, !1), this.rng = t, this.profile = {
        ...DE[e],
        ...n
      };
    }
    think(e, t, n) {
      if (this.elapsed += n, this.sinceDecision += n, e.isBoss && this.readAttack(e, t)) return this.execute(e, t);
      let r = e.isBoss ? this.profile.bossReaction ?? this.profile.reaction : this.profile.reaction;
      return (this.sinceDecision >= r || this.elapsed >= this.plan.time) && this.decide(e, t), this.execute(e, t);
    }
    readAttack(e, t) {
      let n = Math.abs(t.x - e.x),
        r = t.attack,
        i = !r && t.state === `jump` && t.y > .1;
      if (i ? n > 2.3 : !r || t.attackPhase === `recovery` || n > 1.9) return !r && !i && (this.read = null), !1;
      let a = r ?? t;
      if (this.read !== a && (this.read = a, this.readIt = this.rng() < this.profile.bossRead), !this.readIt) return !1;
      let o = e.state === `attack` && e.attackPhase !== `active`;
      if (!e.canBlock && !o) return !1;
      if (r?.def.grab) return this.plan.buttons.length === 0 && this.setPlan(`attack`, .2, [{
        at: 0,
        button: `grab`
      }]), !0;
      if (i && n > .8 && n < 1.8 && e.actionable && this.rng() < .02) return this.setPlan(`attack`, .4, [{
        at: 0,
        button: `punch`,
        forward: !0
      }]), !0;
      let s = !i && dE(t) === `low`;
      return this.setPlan(s ? `lowBlock` : `block`, .12), !0;
    }
    setPlan(e, t, n = []) {
      this.plan = {
        kind: e,
        time: t,
        buttons: n
      }, this.elapsed = 0;
    }
    decide(e, t) {
      this.sinceDecision = 0;
      let n = this.rng,
        r = e.char.id === `mbapu` ? {
          ...this.profile,
          aggression: .9,
          blockChance: .72,
          punishChance: .95,
          breakChance: .9,
          superChance: .9
        } : this.profile,
        i = Math.abs(t.x - e.x);
      if (this.plan.kind === `attack` && this.elapsed < this.plan.time && e.state === `attack`) return;
      if (t.superWindup === 0) this.windupRead = !1;
      if (t.superWindup > 0) {
        if (!this.windupRead) {
          this.windupRead = !0;
          if (e.canBlock && n() < Math.max(0, (r.blockChance - .18) * .5)) {
            this.setPlan(`block`, .45);
            return;
          }
        }
        if (this.plan.kind !== `block` && this.plan.kind !== `lowBlock`) this.setPlan(`wait`, .25);
        return;
      }
      if (e.meter >= 100 && e.actionable && e.superWindup === 0 && vE(t) && t.state !== `knockdown` && t.state !== `getup` && !_E(t) && n() < r.superChance) {
        this.setPlan(`super`, .1);
        return;
      }
      if (e.char.id === `mbapu` && i < 1.9 && n() < .75) {
        this.planMbapuAttack(i);
        return;
      }
      let a = t.attackPhase;
      if (t.attack?.def.grab && a === `startup` && i < 1.4 && n() < r.breakChance) {
        this.setPlan(`attack`, .2, [{
          at: 0,
          button: `grab`
        }]);
        return;
      }
      if (i < 1.05 && (t.state === `blockstun` || t.holdingBack && t.actionable && !t.crouching) && n() < .3 * r.aggression) {
        this.setPlan(`attack`, .6, [{
          at: 0,
          button: `grab`
        }]);
        return;
      }
      if (!e.isBoss && (a === `startup` || a === `active`) && i < 2.2 && n() < r.blockChance) {
        let e = dE(t) === `low`;
        this.setPlan(e ? `lowBlock` : `block`, .45);
        return;
      }
      if (!e.isBoss && t.state === `jump` && t.y > .1 && i < 2.4 && e.canBlock) {
        if (n() < r.blockChance) {
          this.setPlan(`block`, .45);
          return;
        }
        if (i < 1.5 && n() < r.punishChance) {
          this.setPlan(`attack`, .35, [{
            at: 0,
            button: `punch`
          }]);
          return;
        }
      }
      if (i < 1.7 && (a === `recovery` || t.state === `getup`) && n() < r.punishChance) {
        e.isBoss ? this.planMbapuAttack(i) : this.planAttack(i);
        return;
      }
      if (i > 1.4) {
        i < 3.4 && n() < .12 * r.aggression ? this.setPlan(`jumpIn`, .9, [{
          at: .28,
          button: `kick`
        }]) : n() < .12 && this.plan.kind !== `retreat` ? this.setPlan(`wait`, .25 + n() * .3) : this.setPlan(`approach`, .3 + n() * .4);
        return;
      }
      let o = n();
      o < r.aggression ? this.planAttack(i) : o < r.aggression + .15 ? this.setPlan(`retreat`, .25 + n() * .3) : o < r.aggression + .25 ? this.setPlan(`block`, .3) : this.setPlan(`wait`, .2);
    }
    planMbapuAttack(e) {
      let t = this.rng();
      e > 1.15 ? t < .4 ? this.setPlan(`attack`, .65, [{
        at: 0,
        button: `punch`,
        forward: !0
      }]) : t < .75 ? this.setPlan(`attack`, .65, [{
        at: 0,
        button: `kick`,
        forward: !0
      }]) : this.setPlan(`jumpIn`, .85, [{
        at: .25,
        button: `kick`
      }]) : t < .3 ? this.setPlan(`attack`, .8, [{
        at: 0,
        button: `punch`
      }, {
        at: .18,
        button: `punch`
      }, {
        at: .38,
        button: `punch`
      }]) : t < .55 ? this.setPlan(`attack`, .8, [{
        at: 0,
        button: `kick`
      }, {
        at: .28,
        button: `kick`
      }]) : t < .75 ? this.setPlan(`attack`, .65, [{
        at: 0,
        button: `kick`,
        down: !0
      }]) : t < .9 ? this.setPlan(`attack`, .75, [{
        at: 0,
        button: `punch`,
        forward: !0
      }, {
        at: .32,
        button: `kick`
      }]) : this.setPlan(`attack`, .6, [{
        at: 0,
        button: `grab`
      }]);
    }
    planAttack(e) {
      let t = this.rng();
      e > 1.05 ? t < .5 ? this.setPlan(`attack`, .5, [{
        at: 0,
        button: `kick`,
        forward: !0
      }]) : t < .75 ? this.setPlan(`attack`, .5, [{
        at: 0,
        button: `kick`,
        down: !0
      }]) : this.setPlan(`approach`, .25) : t < .18 ? this.setPlan(`attack`, .75, [{
        at: 0,
        button: `punch`
      }, {
        at: .2,
        button: `punch`
      }, {
        at: .42,
        button: `kick`
      }]) : t < .32 ? this.setPlan(`attack`, .75, [{
        at: 0,
        button: `punch`
      }, {
        at: .2,
        button: `punch`
      }, {
        at: .42,
        button: `punch`
      }]) : t < .44 ? this.setPlan(`attack`, .8, [{
        at: 0,
        button: `punch`
      }, {
        at: .2,
        button: `kick`
      }, {
        at: .5,
        button: `kick`
      }]) : t < .56 ? this.setPlan(`attack`, .7, [{
        at: 0,
        button: `kick`
      }, {
        at: .3,
        button: `kick`
      }]) : t < .64 ? this.setPlan(`attack`, .45, [{
        at: 0,
        button: `kick`
      }]) : t < .74 ? this.setPlan(`attack`, .7, [{
        at: 0,
        button: `punch`,
        forward: !0
      }, {
        at: .32,
        button: `kick`
      }]) : t < .84 ? this.setPlan(`attack`, .5, [{
        at: 0,
        button: `kick`,
        down: !0
      }]) : t < .88 ? this.setPlan(`attack`, .6, [{
        at: 0,
        button: `punch`,
        down: !0
      }, {
        at: .22,
        button: `punch`
      }]) : t < .94 ? this.setPlan(`attack`, .6, [{
        at: 0,
        button: `grab`
      }]) : this.setPlan(`attack`, .55, [{
        at: 0,
        button: `kick`,
        forward: !0
      }]);
    }
    execute(e, t) {
      let n = et(),
        r = t.x >= e.x ? 1 : -1,
        i = this.plan;
      switch (i.kind) {
        case `approach`:
          n.moveX = r;
          break;
        case `retreat`:
          n.moveX = -r;
          break;
        case `block`:
          n.moveX = -r;
          break;
        case `lowBlock`:
          n.moveX = -r, n.down = !0;
          break;
        case `jumpIn`:
          this.elapsed < .05 && (n.up = !0, n.moveX = r);
          break;
        case `super`:
          e.meter >= 100 && e.superWindup === 0 && t.superWindup === 0 && vE(t) && (n.super = !0);
          break;
      }
      for (let e = 0; e < i.buttons.length; e++) {
        let t = i.buttons[e];
        if (this.elapsed >= t.at) {
          n[t.button] = !0, t.forward && (n.moveX = r), t.down && (n.down = !0), i.buttons.splice(e, 1);
          break;
        }
      }
      return i.kind === `jumpIn` && i.buttons.length === 0 && e.state === `jump` && (n.moveX = r), n;
    }
  };
function kE(e, t, n, r = null, i = 100, a = 100) {
  let o;
  if (r !== null) {
    let o = r === 0 ? e : t,
      s = r === 0 ? t : e;
    if (o <= 0) return {
      outcome: +(r === 0),
      perfect: s >= (r === 0 ? a : i),
      timeUp: n
    };
    if (n || s <= 0) return {
      outcome: r,
      perfect: !1,
      timeUp: n
    };
  }
  let s = e / i,
    c = t / a;
  return o = e <= 0 && t <= 0 ? `draw` : t <= 0 ? 0 : e <= 0 ? 1 : s > c ? 0 : c > s ? 1 : `draw`, {
    outcome: o,
    perfect: o === 0 ? e >= i : o === 1 && t >= a,
    timeUp: n
  };
}
var AE = class {
    constructor(e = 2, t = 60) {
      k(this, `roundsToWin`, void 0), k(this, `roundTime`, void 0), k(this, `wins`, [0, 0]), k(this, `round`, 1), k(this, `timer`, 60), k(this, `history`, []), this.roundsToWin = e, this.roundTime = t, this.timer = t;
    }
    tick(e) {
      return this.timer = Math.max(0, this.timer - e), this.timer <= 0;
    }
    record(e) {
      this.history.push(e), e.outcome === `draw` ? (this.wins[0]++, this.wins[1]++) : this.wins[e.outcome]++;
    }
    get winner() {
      let [e, t] = this.wins;
      return e >= this.roundsToWin && e > t ? 0 : t >= this.roundsToWin && t > e ? 1 : null;
    }
    get isFinalRound() {
      return this.wins[0] === this.roundsToWin - 1 && this.wins[1] === this.roundsToWin - 1 || this.wins[0] >= this.roundsToWin && this.wins[0] === this.wins[1];
    }
    nextRound() {
      this.round++, this.timer = this.roundTime;
    }
  },
  jE,
  ME = 2.7,
  NE = -2.2,
  PE = 1.7,
  FE = .8,
  IE = class e {
    constructor(e) {
      k(this, `d`, void 0), k(this, `t`, 0), k(this, `done`, !1), k(this, `rig`, void 0), k(this, `glow`, M(16765024, 3.2, 0)), k(this, `dir`, void 0), k(this, `startX`, void 0), k(this, `stopX`, void 0), k(this, `beatenFromX`, void 0), k(this, `beatenExitX`, void 0), k(this, `beatenSteps`, 0), k(this, `beats`, new Set()), k(this, `v1`, new O()), k(this, `v2`, new O()), this.d = e;
      let t = j - e.winner.x >= e.winner.x + j;
      this.dir = t ? -1 : 1, this.startX = t ? j : -j, this.stopX = e.winner.x - this.dir * ME, this.beatenFromX = e.beaten.x, this.beatenExitX = this.dir * (j + 5), this.rig = $p(fighterProfiles.mbapu), this.rig.root.visible = !1, e.scene.add(this.rig.root, this.glow), e.winner.attack = null, e.winner.vx = 0, e.winner.y = 0, e.winner.forceState(`idle`), e.winner.holdingBack = !1, e.winner.facing = -this.dir, e.beaten.attack = null, e.beaten.vx = 0, e.beaten.vy = 0, e.beaten.y = 0, e.hud.clearSay(), e.hud.clearPopups(), e.hud.show(!1), e.hud.cinema(!0, !0), e.hud.setVignette(!0), e.arena.setMood(FE), e.arena.setLeader(null, 0), e.arena.setBoredom(0), e.audio.silenceMusic(!0), e.audio.playClip(Xn);
    }
    get bossX() {
      return this.stopX;
    }
    get x() {
      return this.startX + (this.stopX - this.startX) * L((this.t - e.REVEAL) / 7.8);
    }
    once(e, t, n) {
      this.t >= t && !this.beats.has(e) && (this.beats.add(e), n());
    }
    beatenPose(e) {
      if (this.t < 1 || this.t >= 3.8) return null;
      let t = this.d.beaten.char.id;
      return F(V(e, t), {
        hipsT: 0,
        spineT: 0,
        spineF: .12,
        headF: .2,
        ...$l
      });
    }
    skip() {
      this.t = this.t < e.BOW ? e.BOW : e.END;
    }
    placeBeaten() {
      let e = this.d,
        t = e.beaten.facing > 0 ? 1 : -1,
        n = z(L((this.t - 1) / 2.6));
      if (this.t < 3.8) {
        e.beatenRig.setFree(this.beatenFromX, 0, NE * n, t * (Math.PI / 2 + (.55 - Math.PI / 2) * n));
        return;
      }
      let r = Math.sign(this.beatenExitX - this.beatenFromX),
        i = Math.min(Math.abs(this.beatenExitX - this.beatenFromX), (this.t - 3.8) * PE);
      e.beatenRig.setFree(this.beatenFromX + r * i, 0, NE, r * Math.PI / 2), this.beatenSteps = i;
    }
    step(t, n) {
      let {
          REVEAL: r,
          BOW: i,
          TITLE: a,
          STANCE: o,
          END: s,
          MUSIC_FADE: c,
          SETTLE: l
        } = e,
        u = this.d;
      this.t += t;
      let d = this.t,
        f = this.x;
      if (this.once(`hush`, .6, () => u.hud.cinemaCaption(`Sansad mein sannata…`)), this.once(`up`, 1, () => {
        u.beaten.hp = Math.max(1, u.beaten.hp), u.beaten.forceState(`idle`);
      }), this.once(`reveal`, r, () => {
        this.rig.root.visible = !0, u.hud.cinemaCaption(``);
      }), this.once(`leave`, 3.8, () => {
        u.beaten.forceState(`walk`), u.beaten.moveRel = 1;
      }), this.once(`title`, a, () => {
        u.audio.boom(), u.cam.shake(.14, .4), u.hud.cinemaTitle(`AB ASLI PARIKSHA`, `MBAPU · ANTIM YODDHA`);
      }), this.once(`fade`, s - c, () => u.audio.stopClip(c * 1e3)), this.once(`open`, s - l + .5, () => {
        u.hud.cinema(!1), u.hud.setVignette(!1);
      }), u.beaten.walkDistance = this.beatenSteps, d >= r) {
        this.rig.setMirror?.(this.dir < 0), this.rig.setTransform(f, 0, this.dir, 0, eh);
        let e = {
          name: `hiphop`,
          time: d - r,
          fade: .2,
          loop: !1
        };
        d >= o ? e = {
          name: `stance`,
          time: n,
          fade: .45,
          loop: !0
        } : d >= i && (e = {
          name: `bow`,
          time: .2 + (d - i),
          fade: .35,
          loop: !1
        }), this.rig.playClip?.(e, t), this.glow.position.set(f, 1, -.1), this.glow.material.opacity = .42 * L((d - r) / 1.2) * (1 - L((d - o) / .8));
      }
      let p = L((d - (s - l)) / l);
      if (u.arena.setMood(FE * (1 - p)), d < r) this.v1.set(u.winner.x, 1.05, 0), this.v2.set(u.winner.x - this.dir * 2.2, .8, 3.7);else {
        let e = z(L((d - (i - .8)) / (s - i))),
          t = (u.winner.x + f) / 2,
          n = Math.abs(u.winner.x - f);
        this.v1.set(f + (t - f) * e, 1.05 - .05 * e, 0), this.v2.set(f + this.dir * 2.4 * (1 - e) + (t - f) * e, .7 + (.85 + n * .06) * e, 4.1 + (Math.min(8.5, Math.max(4.4, 3.4 + n * .85)) - 4.1) * e);
      }
      u.cam.set(this.v2, this.v1, 2.6, 42), d >= s && (this.done = !0);
    }
    afterVisuals() {
      this.t >= 1 && this.placeBeaten();
    }
    dispose() {
      let e = this.d;
      e.audio.stopLoop(.3), e.scene.remove(this.rig.root, this.glow), this.rig.dispose?.(), this.glow.material.dispose(), e.hud.cinema(!1), e.hud.setVignette(!1), e.arena.setMood(0);
    }
  };
jE = IE, k(IE, `REVEAL`, 2.5), k(IE, `BOW`, jE.REVEAL + 7.8), k(IE, `TITLE`, jE.BOW + .3), k(IE, `STANCE`, jE.BOW + 1.5), k(IE, `END`, jE.STANCE + 1.1), k(IE, `MUSIC_FADE`, 2.4), k(IE, `SETTLE`, 1.6);
var LE = (e, t = .85) => new E({
  color: e,
  roughness: t
});
function RE() {
  let e = new x(),
    t = LE(9067058),
    n = LE(2829099, .7),
    r = (t, n, r, i, a, o, s) => {
      let c = new C(new T(t, n, r), i);
      return c.position.set(a, o, s), c.castShadow = !0, e.add(c), c;
    };
  r(1, .1, 1.7, t, 0, .72, 0);
  for (let e of [-.48, .48]) r(.05, .16, 1.7, t, e, .84, 0);
  for (let e of [-.83, .83]) r(1, .16, .05, t, 0, .84, e);
  for (let e of [-.35, .35]) r(.05, .05, .75, t, e, .86, -1.15);
  r(.75, .05, .05, t, 0, .86, -1.5);
  let i = [];
  for (let t of [-.56, .56]) {
    let r = new C(new pe(.33, .035, 6, 20), n);
    r.rotation.y = Math.PI / 2, r.position.set(t, .35, -.2);
    let a = new C(new D(.01, .01, .64, 4), n);
    r.add(a);
    let o = a.clone();
    o.rotation.z = Math.PI / 2, r.add(o), e.add(r), i.push(r);
  }
  let a = new C(new D(.14, .14, .08, 12), n);
  a.rotation.z = Math.PI / 2, a.position.set(0, .14, .7), e.add(a), i.push(a), r(.04, .5, .04, t, 0, .45, .7);
  let o = new _(new w(.075, 8, 6), LE(14267258, .9), 70),
    s = new _(new w(.07, 8, 6), LE(10106192, .55), 55),
    c = new se(),
    l = new Ve(),
    u = new O(),
    d = new O(),
    f = (t, n, r, i, a, o) => {
      for (let e = 0; e < n; e++) {
        let n = Math.random(),
          s = Math.random(),
          f = (n - .5) * .85,
          p = r * (.08 + s * .7),
          m = 1 - Math.min(1, f * f / .2 + (Math.abs(p) - .4) ** 2 / .25);
        d.set(f, .84 + Math.max(0, m) * .22 + Math.random() * .05, p), l.setFromEuler(new je(Math.random() * 3, Math.random() * 3, 0)), u.set(i, a, o), t.setMatrixAt(e, c.compose(d, l, u));
      }
      t.castShadow = !0, e.add(t);
    };
  return f(o, 70, 1, 1.25, .85, .9), f(s, 55, -1, 1, .92, 1), r(.02, .4, .02, n, .3, 1.1, -.6), r(.22, .02, .22, LE(11908533, .4), .3, .9, -.6), {
    root: e,
    wheels: i
  };
}
function zE() {
  let e = new x(),
    t = LE(10118466, .7),
    n = LE(15921126),
    r = LE(3829416, .9),
    i = LE(2760988),
    a = (t, n, r, i, a, o = e) => {
      let s = new C(t, n);
      return s.position.set(r, i, a), s.castShadow = !0, o.add(s), s;
    },
    o = new x();
  o.position.set(0, .95, 0), o.rotation.x = .35, e.add(o), a(new Je(.17, .42, 4, 10), n, 0, .3, 0, o);
  let s = new x();
  s.position.set(0, .8, 0), o.add(s), a(new w(.13, 14, 10), t, 0, 0, 0, s), a(new w(.135, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), i, 0, .02, -.01, s), a(new T(.12, .02, .02), i, 0, -.04, .12, s), a(new T(.36, .06, .08), LE(12728874), 0, .58, .02, o).rotation.z = .5;
  for (let e of [-.2, .2]) {
    let n = a(new Je(.05, .5, 4, 8), t, e, .5, .25, o);
    n.rotation.x = 1.2;
  }
  return a(new D(.2, .24, .45, 12), r, 0, .72, 0), {
    root: e,
    legs: [-.09, .09].map(n => {
      let r = new x();
      return r.position.set(n, .55, 0), e.add(r), a(new Je(.055, .42, 4, 8), t, 0, -.27, 0, r), a(new T(.1, .05, .22), i, 0, -.53, .05, r), r;
    }),
    head: s
  };
}
var BE = class e {
  constructor(e, t, n, r = 1.25) {
    k(this, `scene`, void 0), k(this, `root`, new x()), k(this, `cart`, void 0), k(this, `vendor`, void 0), k(this, `t`, 0), k(this, `walked`, 0), k(this, `x`, void 0), k(this, `dir`, void 0), k(this, `total`, void 0), k(this, `paused`, !1), k(this, `pauseLeft`, 0), k(this, `shoutedMid`, !1), k(this, `done`, !1), this.scene = e, this.cart = RE(), this.vendor = zE(), this.vendor.root.position.z = -1.75, this.root.add(this.cart.root, this.vendor.root), this.x = t, this.dir = n >= t ? 1 : -1, this.total = Math.abs(n - t), this.root.position.set(t, 0, r), this.root.rotation.y = this.dir > 0 ? Math.PI / 2 : -Math.PI / 2, e.add(this.root);
  }
  get posX() {
    return this.x;
  }
  get duration() {
    return this.total / e.SPEED + e.SHOUT_PAUSE;
  }
  update(t) {
    let n = {};
    if (this.done) return n;
    this.t += t;
    let r = this.vendor;
    if (this.paused) {
      this.pauseLeft -= t, r.head.rotation.y += (1.1 - r.head.rotation.y) * Math.min(1, t * 5);
      for (let e of r.legs) e.rotation.x *= .85;
      this.pauseLeft <= 0 && (this.paused = !1);
    } else {
      let i = e.SPEED * t;
      this.walked += i, this.x += this.dir * i;
      let a = this.walked * 4.6;
      r.legs[0].rotation.x = Math.sin(a) * .5, r.legs[1].rotation.x = -Math.sin(a) * .5, r.root.position.y = Math.abs(Math.cos(a)) * .03, r.head.rotation.y *= .9;
      for (let e of this.cart.wheels) e.rotation.x += i / .33 * (e === this.cart.wheels[2] ? 2.3 : 1);
      this.cart.root.position.y = Math.abs(Math.sin(a * 1.5)) * .012, !this.shoutedMid && this.walked >= this.total / 2 && (this.shoutedMid = !0, this.paused = !0, this.pauseLeft = e.SHOUT_PAUSE, n.moo = !0);
    }
    return this.root.position.x = this.x, this.walked >= this.total && (this.done = !0), n;
  }
  dispose() {
    this.scene.remove(this.root), this.root.traverse(e => {
      let t = e;
      t.geometry && t.geometry.dispose();
    });
  }
};
k(BE, `SPEED`, 2.4), k(BE, `SHOUT_PAUSE`, 1.4);
var VE = 30;
function HE(e, t, n) {
  if (e.update(n, t.x), e.wantsSuper = !1, e.y > 1 || t.y > 1) return;
  let r = e.x - t.x;
  if (Math.abs(r) >= .72) return;
  let i = r === 0 ? -e.facing : Math.sign(r);
  e.x = Math.max(-j, Math.min(j, t.x + i * ct));
}
var UE = class {
    constructor() {
      k(this, `frames`, []);
    }
    record(e, t, n) {
      this.frames.push({
        seq: e,
        bits: t,
        paused: n
      }), this.frames.length > VE && this.frames.shift();
    }
    confirm(e) {
      for (; this.frames.length && this.frames[0].seq <= e;) this.frames.shift();
    }
    replay(e, t) {
      let n = 0;
      for (let r of this.frames) r.paused ? n |= r.bits & 240 : (HE(e, t, zC(r.bits | n)), n = 0);
    }
    clear() {
      this.frames = [];
    }
    get size() {
      return this.frames.length;
    }
  },
  WE = .3,
  GE = 1.5,
  KE = {
    easy: .3,
    normal: .5,
    hard: .75
  },
  qE = new Set([`mbapu`]),
  JE = class {
    constructor(e = GE) {
      k(this, `window`, void 0), k(this, `ready`, !0), k(this, `result`, null), k(this, `watching`, !1), k(this, `t`, 0), k(this, `cpuAt`, null), this.window = e;
    }
    newRound() {
      this.ready = !0, this.watching = !1, this.result = null, this.cpuAt = null;
    }
    incoming(e) {
      return this.watching = !1, this.result = null, this.cpuAt = null, !this.ready || qE.has(e) ? !1 : (this.watching = !0, this.t = 0, !0);
    }
    planCpu(e, t = Math.random) {
      return !this.watching || t() >= KE[e] ? !1 : (this.cpuAt = WE + this.window * (.15 + .6 * t()), !0);
    }
    get phase() {
      return this.watching ? this.result ? `closed` : this.t < .3 ? `tracking` : this.t <= .3 + this.window ? `window` : `closed` : `off`;
    }
    get time() {
      return this.t;
    }
    step(e) {
      return this.watching ? (this.t += e, this.cpuAt !== null && !this.result && this.t >= this.cpuAt ? (this.cpuAt = null, this.press()) : null) : null;
    }
    press() {
      return !this.watching || this.result ? null : (this.ready = !1, this.result = this.t <= .3 + this.window ? `intercept` : `late`, this.result);
    }
    end() {
      this.watching = !1, this.cpuAt = null;
    }
  },
  YE = 1.8,
  XE = .549,
  ZE = [new O(.3, .52, .09), new O(.36, .5, -.09)],
  QE = 4,
  $E = .95,
  eD = 2,
  tD = 7334143,
  nD = 16726831;
function rD() {
  return Xg(256, 256, e => {
    e.strokeStyle = `#ffffff`, e.lineWidth = 14, e.lineCap = `square`;
    for (let [t, n, r, i] of [[30, 30, 1, 1], [226, 30, -1, 1], [30, 226, 1, -1], [226, 226, -1, -1]]) e.beginPath(), e.moveTo(t, n + i * 62), e.lineTo(t, n), e.lineTo(t + r * 62, n), e.stroke();
    e.lineWidth = 6, e.beginPath(), e.arc(128, 128, 22, 0, Math.PI * 2), e.stroke(), e.fillStyle = `#ffffff`, e.fillRect(124, 40, 8, 40), e.fillRect(124, 176, 8, 40), e.fillRect(40, 124, 40, 8), e.fillRect(176, 124, 40, 8);
  });
}
function iD() {
  return Xg(512, 512, e => {
    e.strokeStyle = `rgba(120,240,255,0.55)`;
    for (let t of [80, 150, 220, 250]) e.lineWidth = t === 250 ? 6 : 3, e.beginPath(), e.arc(256, 256, t, 0, Math.PI * 2), e.stroke();
    for (let t = 0; t < 90; t++) {
      let n = -(t / 90) * 1.4;
      e.fillStyle = `rgba(120,240,255,${.5 * (1 - t / 90)})`, e.beginPath(), e.moveTo(256, 256), e.arc(256, 256, 250, n - .02, n), e.closePath(), e.fill();
    }
  });
}
function aD() {
  return new ye({
    transparent: !0,
    depthWrite: !1,
    blending: 2,
    side: 2,
    uniforms: {
      color: {
        value: new Xe(tD)
      },
      opacity: {
        value: 0
      },
      flare: {
        value: 0
      },
      time: {
        value: 0
      }
    },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec2 vUv;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 color; uniform float opacity; uniform float flare; uniform float time;
      varying vec3 vN; varying vec3 vV; varying vec2 vUv;
      float hexEdge(vec2 p){ p.x *= 1.1547; p.y += mod(floor(p.x), 2.0) * 0.5; p = abs(fract(p) - 0.5);
        return abs(max(p.x * 1.5 + p.y, p.y * 2.0) - 1.0); }
      void main(){
        float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
        float hex = 1.0 - smoothstep(0.0, 0.08, hexEdge(vUv * vec2(28.0, 14.0) + vec2(0.0, time * 0.25)));
        float a = (fres * 0.85 + hex * 0.32 * (0.6 + fres)) * (1.0 + flare * 2.5) + flare * 0.25;
        gl_FragColor = vec4(mix(color, vec3(1.0), flare * 0.6), a * opacity);
      }`
  });
}
var oD = class {
    constructor(e) {
      k(this, `d`, void 0), k(this, `root`, new x()), k(this, `truck`, new x()), k(this, `sweep`, void 0), k(this, `reticle`, void 0), k(this, `shield`, void 0), k(this, `shieldMat`, aD()), k(this, `missiles`, []), k(this, `blasts`, []), k(this, `bodyGeo`, new D(.045, .05, .62, 10)), k(this, `noseGeo`, new ie(.045, .16, 10)), k(this, `finGeo`, new T(.16, .12, .01)), k(this, `white`, new E({
        color: 15265e3,
        metalness: .3,
        roughness: .4
      })), k(this, `red`, new E({
        color: 12592669,
        metalness: .3,
        roughness: .4
      })), k(this, `dir`, void 0), k(this, `parkX`, void 0), k(this, `tmp`, new O()), k(this, `tmp2`, new O()), k(this, `t`, 0), k(this, `result`, null), k(this, `resultAt`, 0), k(this, `leaving`, 0), k(this, `shieldUp`, 0), k(this, `flare`, 0), k(this, `reticleColor`, new Xe(tD)), k(this, `filming`, !1), k(this, `done`, !1), this.d = e;
      let t = e.defender;
      this.dir = Math.sign(e.attacker.x - t.x) || t.facing, this.parkX = t.x - this.dir * 2.3, e.scene.add(this.root);
      let n = kp(`s400`) ?? cD();
      n.position.y = XE, this.truck.add(n), this.truck.scale.setScalar(YE), this.truck.rotation.y = this.dir > 0 ? Math.PI : 0, this.truck.position.set(this.parkX - this.dir * 7, 0, -1.9), this.root.add(this.truck), this.sweep = new C(new ge(1.6, 48), new h({
        map: iD(),
        color: tD,
        transparent: !0,
        opacity: 0,
        blending: 2,
        depthWrite: !1
      })), this.sweep.rotation.x = -Math.PI / 2, this.sweep.position.set(t.x, .02, 0), this.root.add(this.sweep);
      let r = rD();
      this.reticle = new Ce(new ze({
        map: r,
        color: tD,
        transparent: !0,
        opacity: 0,
        depthTest: !1,
        depthWrite: !1
      })), this.reticle.renderOrder = 20, this.root.add(this.reticle), this.shield = new C(new w(1.25, N ? 32 : 48, N ? 16 : 24), this.shieldMat), this.shield.position.set(t.x, 1.05, 0), this.shield.scale.set(1, 1.15, 1), this.shield.visible = !1, this.root.add(this.shield), e.audio.reverseBeeps(3), e.audio.startEngine(), e.audio.setEngine(.6, 1.2);
    }
    resolve(e) {
      if (this.result) return;
      this.result = e, this.resultAt = this.t;
      let t = this.d,
        n = this.tmp.set(t.defender.x, 2.9, .4);
      if (e === `intercept`) {
        t.popup(`S-400 INTERCEPT!`, n, `#6fe8ff`), t.audio.horn(.4);
        for (let e = 0; e < QE; e++) this.queueMissile(e);
        let e = Math.min(this.parkX - 1.4, t.attacker.x),
          r = Math.max(this.parkX + 1.4, t.attacker.x),
          i = (e + r) / 2,
          a = Math.max(8.5, (r - e) * 1.35 + 3);
        t.cam.hold(this.tmp.set(i, 2.4, a), this.tmp2.set(i, 1.7, -.6), 5, 50), this.filming = !0;
      } else {
        t.popup(e === `early` ? `S-400: TOO EARLY!` : `S-400: TOO LATE!`, n, `#ff8a70`), t.audio.metalCrunch(), this.leaving = this.t + .7;
        for (let e of ZE) this.tubeWorld(e, this.tmp2), t.fx.particles.emit(this.tmp2, {
          count: 18,
          speed: 1.4,
          color: 5921370,
          life: 1.4,
          size: .5,
          gravity: -.6,
          drag: 1.2
        });
      }
    }
    absorb() {
      let e = this.d;
      this.flare = 1, this.shieldUp = Math.max(this.shieldUp, 1), this.tmp.set(e.defender.x + this.dir * .9, 1.2, .2), e.fx.particles.emit(this.tmp, {
        count: Math.round(60 * W),
        speed: 6,
        color: tD,
        life: .6,
        size: .12,
        drag: 2.5
      }), e.fx.particles.emit(this.tmp, {
        count: Math.round(20 * W),
        speed: 2,
        color: 16777215,
        life: .3,
        size: .4,
        drag: 4
      }), e.fx.shockwave(this.tmp, tD, .45, 1.2, !0), e.flash(`rgba(140,240,255,0.55)`, 220), e.cam.shake(.35, .35), e.audio.block(), e.audio.eyeZing(), e.popup(`BLOCKED!`, this.tmp2.set(e.defender.x, 2.6, .4), `#bff6ff`);
    }
    step(e, t) {
      let n = this.d;
      this.t += e;
      let r = this.t,
        i = n.defender,
        a = n.attacker;
      this.filming && r > this.resultAt + eD && this.releaseCamera();
      let o = R(G(r, 0, .75)),
        s = this.leaving > 0 ? z(G(r, this.leaving, this.leaving + .9)) : 0,
        c = this.parkX - this.dir * 7 * (1 - o) - this.dir * 7 * s;
      this.truck.position.x = c, this.truck.rotation.z = Math.sin(G(r, .72, 1.1) * Math.PI) * .03 * this.dir, o > 0 && o < 1 && Math.random() < e * 30 * W && n.fx.dust(this.tmp.set(c, .05, -1.9), .4), Math.abs(r - .75) < e && n.audio.setEngine(.25, .8);
      let l = this.result === `intercept` ? 1 - G(r, this.resultAt + 1.5, this.resultAt + 2.2) : this.result ? 1 - G(r, this.resultAt, this.resultAt + .4) : 1;
      this.sweep.position.x = i.x, this.sweep.rotation.z = -r * 4, Qg(this.sweep, .55 * R(G(r, 0, .4)) * l);
      let u = t === `window` && !this.result;
      this.reticleColor.set(u ? nD : tD), this.result && this.result !== `intercept` && this.reticleColor.set(9079434), this.reticle.material.color.copy(this.reticleColor);
      let d = G(r, 0, 1.6),
        f = (u ? .9 + .12 * Math.sin(r * 30) : 2.2 - 1.2 * R(d)) * (this.result === `intercept` ? 1 - G(r, this.resultAt, this.resultAt + .3) * .4 : 1);
      this.reticle.position.set(a.x, 1.45 + a.y, .3), this.reticle.scale.setScalar(Math.max(.01, f)), this.reticle.material.rotation = u ? 0 : (1 - d) * 1.6;
      let p = this.result === `intercept` && r < this.resultAt + .6;
      Qg(this.reticle, p ? u ? 1 : .85 : 0), u && Math.random() < e * 6 && n.audio.reverseBeeps(1);
      for (let t of this.missiles) this.stepMissile(t, r, e);
      for (let t = this.blasts.length - 1; t >= 0; t--) {
        let n = this.blasts[t];
        n.t += e;
        let r = n.t / .6;
        r >= 1 ? (this.root.remove(n.s), this.blasts.splice(t, 1)) : (n.s.scale.setScalar(.6 + R(r) * 3.2), Qg(n.s, 1 - r));
      }
      this.result === `intercept` && r > this.resultAt + .75 && (this.shieldUp = Math.min(1, this.shieldUp + e * 3)), this.flare = Math.max(0, this.flare - e * 2.2), this.shield.visible = this.shieldUp > .01, this.shield.position.set(i.x, 1.05 + i.y, 0), this.shield.scale.set(this.shieldUp, this.shieldUp * 1.15, this.shieldUp);
      let m = this.shieldMat.uniforms;
      m.opacity.value = R(this.shieldUp) * (.9 + .1 * Math.sin(r * 9)), m.flare.value = this.flare, m.time.value = r;
    }
    finish() {
      this.releaseCamera(), this.d.audio.stopEngine(.4), this.dispose();
    }
    releaseCamera() {
      this.filming && (this.filming = !1, this.d.cam.release());
    }
    get shielded() {
      return this.result === `intercept`;
    }
    tubeWorld(e, t) {
      this.truck.updateMatrixWorld(!0);
      let n = this.truck.children[0];
      return t.copy(e).applyMatrix4(n.matrixWorld);
    }
    queueMissile(e) {
      let t = new x(),
        n = new C(this.bodyGeo, this.white),
        r = new C(this.noseGeo, this.red);
      r.position.y = .39, t.add(n, r);
      for (let e = 0; e < 4; e++) {
        let n = new C(this.finGeo, this.red);
        n.position.y = -.26, n.rotation.y = e * Math.PI / 2, t.add(n);
      }
      t.visible = !1, this.root.add(t);
      let i = M(16761963, .5, 0);
      this.root.add(i);
      let a = this.d.attacker,
        o = this.d.defender,
        s = new O(o.x + (a.x - o.x) * (.5 + .12 * e) + (Math.random() - .5) * .4, 2.3 + e % 2 * .6 + Math.random() * .4, .3 + (Math.random() - .5) * .8);
      this.missiles.push({
        g: t,
        trail: i,
        from: new O(),
        mid: new O(),
        to: s,
        at: Math.max(this.t, .8) + .12 + e * .2,
        boomed: !1
      });
    }
    stepMissile(e, t, n) {
      let r = this.d;
      if (t < e.at) return;
      let i = (t - e.at) / $E;
      if (!e.g.visible && !e.boomed && (this.tubeWorld(ZE[this.missiles.indexOf(e) % 2], e.from), e.mid.set(e.from.x + (e.to.x - e.from.x) * .25, Math.max(e.from.y, e.to.y) + 3, e.from.z * .5 + e.to.z * .5), e.g.visible = !0, r.audio.whoosh(), r.fx.particles.emit(e.from, {
        count: Math.round(26 * W),
        speed: 2.5,
        color: 14209736,
        life: 1.2,
        size: .45,
        gravity: -.4,
        drag: 1.4
      }), r.fx.particles.emit(e.from, {
        count: 10,
        speed: 3,
        color: 16761963,
        life: .3,
        size: .2,
        drag: 3
      }), r.cam.shake(.12, .15)), e.boomed) return;
      if (i >= 1) {
        e.boomed = !0, e.g.visible = !1, Qg(e.trail, 0), this.burst(e.to);
        return;
      }
      let a = z(i) * .4 + i * .6,
        o = this.tmp.copy(e.from).lerp(e.mid, a),
        s = this.tmp2.copy(e.mid).lerp(e.to, a),
        c = e.g.position.clone();
      e.g.position.copy(o.lerp(s, a));
      let l = c.sub(e.g.position).multiplyScalar(-1);
      l.lengthSq() > 1e-6 && e.g.quaternion.setFromUnitVectors(sD, l.normalize()), e.trail.position.copy(e.g.position).addScaledVector(l, -.35), Qg(e.trail, .9), e.trail.scale.setScalar(.4 + .15 * Math.sin(t * 50)), Math.random() < .8 && r.fx.particles.emit(e.trail.position, {
        count: 1,
        speed: .2,
        color: 13617858,
        life: .9,
        size: .3,
        gravity: -.3,
        drag: 1
      });
    }
    burst(e) {
      let t = this.d,
        n = M(16765562, 1, 1);
      n.position.copy(e), this.root.add(n), this.blasts.push({
        s: n,
        t: 0
      }), t.fx.particles.emit(e, {
        count: Math.round(70 * W),
        speed: 6.5,
        color: 16751150,
        life: .7,
        size: .16,
        gravity: 2,
        drag: 1.8
      }), t.fx.particles.emit(e, {
        count: Math.round(16 * W),
        speed: 1.4,
        color: 3814446,
        life: 1.6,
        size: .9,
        gravity: -.4,
        drag: .9
      }), t.fx.shockwave(e, 16769696, .35, .9, !0), t.cam.shake(.3, .3), t.audio.boom();
    }
    dispose() {
      this.done || (this.done = !0, this.d.scene.remove(this.root), t_(this.root), this.shield.geometry.dispose(), this.shieldMat.dispose(), this.bodyGeo.dispose(), this.noseGeo.dispose(), this.finGeo.dispose());
    }
  },
  sD = new O(0, 1, 0);
function cD() {
  let e = new x(),
    t = new E({
      color: 4147756,
      roughness: .7
    }),
    n = new C(new T(1.8, .28, .45), t);
  n.position.y = -.3;
  let r = new C(new T(.4, .38, .45), t);
  r.position.set(-.7, -.05, 0), e.add(n, r);
  for (let n of [.09, -.09]) {
    let r = new C(new D(.08, .08, 1.05, 12), t);
    r.position.set(.55, .05, n), r.rotation.z = .55, e.add(r);
  }
  return e;
}
var lD = class {
    constructor(e, t, n) {
      k(this, `playerSide`, void 0), k(this, `badges`, [null, null]), k(this, `prompt`, document.createElement(`div`)), k(this, `fill`, document.createElement(`div`)), k(this, `label`, document.createElement(`div`)), k(this, `button`, document.createElement(`button`)), k(this, `shown`, !1), this.playerSide = t;
      let r = document.querySelectorAll(`#hud .top .side .bar-wrap`);
      e.forEach((e, t) => {
        if (!e) return;
        let n = document.createElement(`div`);
        n.className = `s400-badge`, n.innerHTML = `<span class="ico">📡</span> S-400 <b>READY</b>`, r[t]?.append(n), this.badges[t] = n;
      }), this.prompt.className = `s400-prompt hidden`, this.label.className = `s400-label`;
      let i = document.createElement(`div`);
      i.className = `s400-bar`, this.fill.className = `s400-fill`, i.append(this.fill), this.prompt.append(this.label, i), this.button.className = `s400-btn hidden`, this.button.type = `button`, this.button.innerHTML = `<span>📡</span>S-400`, this.button.setAttribute(`aria-label`, `Fire the S-400`), this.button.addEventListener(`pointerdown`, e => {
        e.preventDefault(), e.stopPropagation(), n();
      }), document.body.append(this.prompt, this.button);
    }
    setCharged(e, t) {
      let n = this.badges[e];
      n && (n.classList.toggle(`spent`, !t), n.querySelector(`b`).textContent = t ? `READY` : `RECHARGING`);
    }
    update(e, t, n, r, i) {
      let a = e === this.playerSide,
        o = t === `tracking` || t === `window`;
      if (this.badges[e]?.classList.toggle(`locking`, o), !a || (o !== this.shown && (this.shown = o, this.prompt.classList.toggle(`hidden`, !o), this.button.classList.toggle(`hidden`, !o || !N)), !o)) return;
      let s = t === `window`;
      this.prompt.classList.toggle(`fire`, s), this.button.classList.toggle(`fire`, s), this.label.textContent = s ? N ? `SUPER INCOMING! TAP S-400 TO BLOCK IT` : `SUPER INCOMING! PRESS L / SPACE TO FIRE S-400` : `S-400 LOCKING ON…`;
      let c = s ? 1 - (n - r) / i : Math.min(1, n / r);
      this.fill.style.transform = `scaleX(${Math.max(0, Math.min(1, c))})`;
    }
    resolved(e, t) {
      this.setCharged(e, !1), this.badges[e]?.classList.toggle(`hit`, t === `intercept`), e === this.playerSide && this.hidePrompt();
    }
    hidePrompt() {
      this.shown = !1, this.prompt.classList.add(`hidden`), this.button.classList.add(`hidden`);
      for (let e of this.badges) e?.classList.remove(`locking`);
    }
    dispose() {
      for (let e of this.badges) e?.remove();
      this.prompt.remove(), this.button.remove();
    }
  },
  uD = {
    putin: {
      color: 16747034,
      css: `#ff8a1a`,
      symbols: [`💰`, `🛢️`, `🔥`],
      word: `DISCOUNT KHATAM!`
    },
    kim_jong_un: {
      color: 16726570,
      css: `#ff4a3d`,
      symbols: [`🚀`, `💥`, `⭐`],
      word: `TEST SUCCESSFUL!`
    },
    melodi: {
      color: 16740277,
      css: `#ff6fb5`,
      symbols: [`💖`, `👍`, `📸`],
      word: `GONE VIRAL!`
    },
    hitler: {
      color: 16760878,
      css: `#ffc02e`,
      symbols: [`🔐`, `🔑`, `🚨`],
      word: `LOCKED OUT!`
    },
    queen_elizabeth: {
      color: 12160255,
      css: `#c9a0ff`,
      symbols: [`💎`, `👑`, `✨`],
      word: `ROYAL FINISH!`
    }
  },
  dD = .8,
  fD = .22;
function pD(e) {
  return Xg(512, 512, t => {
    let n = t.createRadialGradient(256, 256, 0, 256, 256, 256);
    n.addColorStop(0, `rgba(10,8,6,0.95)`), n.addColorStop(.55, `rgba(20,14,10,0.7)`), n.addColorStop(1, `rgba(20,14,10,0)`), t.fillStyle = n, t.fillRect(0, 0, 512, 512), t.strokeStyle = e, t.shadowColor = e, t.shadowBlur = 12, t.lineCap = `round`;
    let r = (e, n, i, a, o, s) => {
      let c = e + Math.cos(i) * a,
        l = n + Math.sin(i) * a;
      t.lineWidth = o, t.beginPath(), t.moveTo(e, n), t.lineTo(c, l), t.stroke(), !(s <= 0) && (r(c, l, i + (Math.random() - .5) * .9, a * .7, o * .7, s - 1), Math.random() < .55 && r(c, l, i + (Math.random() < .5 ? .7 : -.7), a * .5, o * .6, s - 1));
    };
    for (let e = 0; e < 11; e++) r(256, 256, e / 11 * Math.PI * 2 + Math.random() * .3, 55 + Math.random() * 35, 6, 3);
  });
}
function mD() {
  return Xg(64, 256, e => {
    let t = e.createLinearGradient(0, 256, 0, 0);
    t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.4, `rgba(255,255,255,0.5)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 64, 256);
  });
}
var hD = class {
    constructor(e, t) {
      k(this, `d`, void 0), k(this, `style`, void 0), k(this, `root`, new x()), k(this, `overlay`, document.createElement(`div`)), k(this, `title`, document.createElement(`div`)), k(this, `stamp`, document.createElement(`div`)), k(this, `flashEl`, document.createElement(`div`)), k(this, `canvas`, document.querySelector(`#game`)), k(this, `crater`, void 0), k(this, `pillar`, void 0), k(this, `core`, void 0), k(this, `flyers`, []), k(this, `debris`, new e_(this.root)), k(this, `shardGeo`, new ue(1, 0)), k(this, `shardMat`, void 0), k(this, `tmp`, new O()), k(this, `dir`, void 0), k(this, `t`, 0), k(this, `hitAt`, -1), k(this, `holding`, !1), k(this, `stamped`, !1), k(this, `gone`, !1), this.d = e, this.style = uD[t];
      let n = Ea[t];
      this.dir = Math.sign(e.target.x - e.caster.x) || e.caster.facing, e.scene.add(this.root), this.overlay.className = `fin-overlay`, this.overlay.style.setProperty(`--fin`, this.style.css), this.overlay.innerHTML = `<div class="fin-bar top"></div><div class="fin-bar bottom"></div><div class="fin-lines"></div>`, this.title.className = `fin-title`, this.title.innerHTML = `<span class="ico">${n.icon}</span><div><small>${n.nameplate} · FINISHER</small><b>${n.superName}</b></div>`, this.stamp.className = `fin-stamp`, this.stamp.textContent = this.style.word, this.flashEl.className = `fin-flash`, this.overlay.append(this.title, this.stamp, this.flashEl), document.body.append(this.overlay), requestAnimationFrame(() => {
        this.gone || this.overlay.classList.add(`on`);
      });
      let r = pD(this.style.css);
      this.crater = new C(new ge(1.6, 40), new h({
        map: r,
        color: r ? 16777215 : 2234900,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -3
      })), this.crater.rotation.x = -Math.PI / 2, this.crater.visible = !1, this.root.add(this.crater);
      let i = mD(),
        a = new D(.55, .9, 9, 24, 1, !0);
      a.translate(0, 4.5, 0), this.pillar = new C(a, new h({
        map: i,
        color: this.style.color,
        transparent: !0,
        opacity: 0,
        blending: 2,
        depthWrite: !1,
        side: 2,
        fog: !1
      })), this.pillar.visible = !1, this.root.add(this.pillar), this.core = M(this.style.color, 1, 0), this.root.add(this.core), this.shardMat = new E({
        color: this.style.color,
        emissive: this.style.color,
        emissiveIntensity: .8,
        metalness: .6,
        roughness: .25,
        flatShading: !0
      });
    }
    impact() {
      if (this.hitAt >= 0 || this.gone) return;
      let e = this.d,
        t = e.target;
      this.hitAt = this.t;
      let n = this.tmp.set(t.x, 1.15 + t.y, 0);
      this.overlay.classList.add(`impact`), window.setTimeout(() => this.overlay.classList.remove(`impact`), 90), this.overlay.classList.add(`slowmo`), this.canvas && !N && this.canvas.classList.add(`fin-xray`), e.cam.hold(new O(t.x - this.dir * 2.3, 1.15, 3.6), new O(t.x, 1.2, 0), 14, 34), this.holding = !0, e.cam.shake(.9, .9), this.crater.position.set(t.x, .015, 0), this.crater.visible = !0, this.pillar.position.set(t.x, 0, 0), this.pillar.visible = !0, this.core.position.copy(n);
      let r = this.style.color;
      e.fx.shockwave(n, 16777215, .35, 1, !0), e.fx.shockwave(this.tmp.set(t.x, .05, 0), r, .9, 3.2), e.fx.shockwave(this.tmp.set(t.x, .05, 0), 16777215, .6, 1.8), e.fx.particles.emit(this.tmp.set(t.x, 1.1, 0), {
        count: Math.round(110 * W),
        speed: 9,
        color: r,
        life: .9,
        size: .14,
        gravity: 3,
        drag: 1.4
      }), e.fx.particles.emit(this.tmp.set(t.x, .2, 0), {
        count: Math.round(40 * W),
        speed: 3,
        color: 6969930,
        life: 1.4,
        size: .7,
        gravity: -.3,
        drag: 1.1
      });
      let i = Math.round((N ? 10 : 18) * Math.max(.6, W));
      for (let e = 0; e < i; e++) {
        let e = new C(this.shardGeo, this.shardMat),
          n = .05 + Math.random() * .1;
        e.scale.set(n, n * (1.5 + Math.random() * 2), n), e.position.set(t.x + (Math.random() - .5) * .4, .15, (Math.random() - .5) * .4);
        let r = new O((Math.random() - .5) * 2 + this.dir * .6, 1.5 + Math.random() * 2, (Math.random() - .5) * 2).normalize().multiplyScalar(4 + Math.random() * 5);
        this.debris.add(e, r, new O(Math.random() * 12, Math.random() * 12, Math.random() * 12), 1.6 + Math.random() * .6);
      }
      let a = Math.round((N ? 10 : 18) * Math.max(.6, W));
      for (let e = 0; e < a; e++) {
        let n = this.style.symbols[e % this.style.symbols.length],
          r = new Ce(new ze({
            map: yp(n),
            transparent: !0,
            depthWrite: !1
          })),
          i = .35 + Math.random() * .35;
        r.scale.setScalar(i), r.position.set(t.x, 1.2, .2), this.root.add(r);
        let a = Math.random() * Math.PI * 2,
          o = new O(Math.cos(a) * (2 + Math.random() * 3), 3 + Math.random() * 4, Math.sin(a) * 1.5 + .8);
        this.flyers.push({
          s: r,
          vel: o,
          spin: (Math.random() - .5) * 8,
          life: 1.8 + Math.random() * .6,
          max: 2.4,
          size: i
        });
      }
      e.audio.boom(), e.audio.stampSlam(), e.audio.thunder();
    }
    update(e) {
      if (this.gone) return;
      this.t += e;
      let t = this.t;
      if (this.hitAt < 0) return;
      let n = t - this.hitAt;
      this.holding && n > .8 && (this.holding = !1, this.d.cam.release(), this.overlay.classList.remove(`slowmo`), this.canvas?.classList.remove(`fin-xray`)), !this.stamped && n > 1.05 && (this.stamped = !0, this.stamp.classList.toggle(`ko`, this.d.target.hp <= 0), this.stamp.classList.add(`show`), this.d.audio.boom(), this.d.cam.shake(.4, .4));
      let r = G(n, 0, .25),
        i = 1 - G(n, .7, 2.6);
      this.pillar.scale.set(.3 + r * 1.2, .2 + R(r) * .8, .3 + r * 1.2), this.pillar.material.opacity = .7 * (1 - G(n, .15, 1)), this.pillar.visible = n < 1, Qg(this.crater, Math.min(1, n * 6) * i), this.core.scale.setScalar(.4 + R(G(n, 0, .3)) * 2.6), Qg(this.core, (1 - G(n, .05, .45)) * .7);
      for (let t = this.flyers.length - 1; t >= 0; t--) {
        let n = this.flyers[t];
        n.life -= e, n.life <= 0 ? (this.root.remove(n.s), n.s.material.dispose(), this.flyers.splice(t, 1)) : (n.vel.y -= 6 * e, n.s.position.addScaledVector(n.vel, e), n.s.material.rotation += n.spin * e, n.s.material.opacity = Math.min(1, n.life / .4));
      }
      this.debris.update(e);
    }
    finish() {
      if (!this.gone) {
        this.gone = !0, this.holding && this.d.cam.release(), this.canvas?.classList.remove(`fin-xray`), this.overlay.classList.remove(`on`, `slowmo`), this.stamp.classList.remove(`show`), window.setTimeout(() => this.overlay.remove(), 450), this.debris.clear();
        for (let e of this.flyers) e.s.material.dispose();
        this.d.scene.remove(this.root), t_(this.root), this.shardGeo.dispose(), this.shardMat.dispose();
      }
    }
  },
  gD = 5.2,
  _D = 3.5,
  vD = e => e === `melodi` || e === `queen_elizabeth` || e === `hitler` || e === `vijay`;
function yD(e) {
  return e.fighter.char.id === `melodi` ? new CD(e) : e.fighter.char.id === `queen_elizabeth` ? new OD(e) : e.fighter.char.id === `hitler` ? new TD(e) : e.fighter.char.id === `vijay` ? new PD(e) : null;
}
var bD = class {
  constructor(e, t, n) {
    k(this, `d`, void 0), k(this, `pose`, null), k(this, `clip`, null), k(this, `tf`, null), k(this, `done`, !1), k(this, `length`, gD), k(this, `lineAt`, _D), k(this, `music`, null), k(this, `t`, 0), k(this, `root`, new x()), k(this, `sky`, void 0), k(this, `homeX`, void 0), k(this, `dir`, void 0), k(this, `v1`, new O()), k(this, `v2`, new O()), this.d = e, this.homeX = e.fighter.x, this.dir = Math.sign(e.other.x - e.fighter.x) || e.fighter.facing, e.scene.add(this.root), this.sky = new $g(this.root, e.scene, e.arena, t, n), e.hud.show(!1), e.hud.cinema(!0, !0);
  }
  step(e, t) {
    if (this.done) return;
    let n = this.t;
    this.t = t;
    let r = this.d,
      i = z(G(t, 0, .6)) * (1 - z(G(t, this.handback - .5, this.length - .2)));
    this.sky.set(i, .9 * i), Zg(t, n, this.handback - .2) && (r.hud.cinema(!1), r.hud.show(!0)), this.beat(e, t, n), t >= this.length && this.finish();
  }
  get handback() {
    return this.length - .9000000000000004;
  }
  get directing() {
    return !this.done && this.t < this.handback;
  }
  yawToward(e, t) {
    let n = Mg(this.dir);
    return n + (t - n) * e;
  }
  finish() {
    if (this.done) return;
    let e = this.d;
    this.done = !0, this.pose = null, this.clip = null, this.tf = null, e.hud.cinema(!1), e.hud.show(!0), this.sky.dispose(), e.arena.setMood(0), e.scene.remove(this.root), t_(this.root);
  }
};
function xD() {
  let e = Xg(256, 128, e => {
    e.fillStyle = `#b3122e`, e.fillRect(0, 0, 256, 128);
    for (let t = 0; t < 400; t++) e.fillStyle = `rgba(0,0,0,${Math.random() * .12})`, e.fillRect(Math.random() * 256, Math.random() * 128, 2, 2);
    e.fillStyle = `#f2c14e`, e.fillRect(0, 6, 256, 7), e.fillRect(0, 115, 256, 7);
  });
  return e && (e.wrapS = ke), e;
}
var SD = [`💖`, `🍬`, `📸`, `✨`, `👍`],
  CD = class e extends bD {
    constructor(e) {
      super(e, 459279, 2755389), k(this, `length`, 10), k(this, `lineAt`, 8.4), k(this, `music`, Zn), k(this, `startX`, void 0), k(this, `carpet`, void 0), k(this, `carpetMat`, void 0), k(this, `roll`, void 0), k(this, `from`, void 0), k(this, `to`, void 0), k(this, `beams`, []), k(this, `flashes`, []), k(this, `floaters`, []), k(this, `glow`, void 0), k(this, `floatAcc`, 0);
      let t = this.dir;
      this.startX = -t * (j - .6), this.from = this.startX - t * .3, this.to = this.homeX + t * .8;
      let n = xD();
      n && n.repeat.set(Math.abs(this.to - this.from) / 1.6, 1), this.carpetMat = new E({
        map: n,
        color: n ? 16777215 : 11735598,
        roughness: .85,
        transparent: !0,
        opacity: 1,
        polygonOffset: !0,
        polygonOffsetFactor: -2
      }), this.carpet = new C(new S(1, 1.25), this.carpetMat), this.carpet.rotation.x = -Math.PI / 2, this.carpet.visible = !1, this.root.add(this.carpet), this.roll = new C(new D(1, 1, 1.25, 20), new E({
        color: 10358568,
        roughness: .8
      })), this.roll.rotation.x = Math.PI / 2, this.roll.visible = !1, this.root.add(this.roll);
      let r = new ie(.9, 1, 24, 1, !0);
      r.translate(0, -.5, 0);
      for (let e = 0; e < 2; e++) {
        let t = new C(r, new h({
          color: e ? 16766700 : 16777215,
          transparent: !0,
          opacity: 0,
          blending: 2,
          depthWrite: !1,
          side: 2,
          fog: !1
        }));
        this.root.add(t), this.beams.push(t);
      }
      for (let e = 0; e < (N ? 6 : 10); e++) {
        let e = M(16777215, .9, 0);
        e.userData.life = 0, this.root.add(e), this.flashes.push(e);
      }
      this.glow = M(16740277, 5, 0), this.root.add(this.glow), this.tf = {
        x: this.startX,
        y: 0,
        z: 0,
        yaw: Mg(t),
        roll: 0
      }, this.pose = V(0, e.fighter.char.id);
    }
    strutPose(e, t) {
      let n = this.d.fighter.char.id,
        r = t / .55 * Math.PI;
      return F(Pl(e, t, 1, n), {
        hipsS: Math.sin(r) * .09,
        headT: .25,
        headS: .08,
        rShF: 1.4,
        rShO: .2,
        rShT: .2,
        rEl: .9,
        rHand: 1,
        rWf: -.3,
        lShF: .15,
        lShO: .65,
        lShT: .5,
        lEl: 1.7,
        lHand: 0
      });
    }
    namastePose(t) {
      let n = this.d.fighter.char.id,
        r = e,
        i = Math.sin(Math.PI * G(t, r.NAMASTE + .35, r.WALK - .25)) ** 2,
        a = R(G(t, r.NAMASTE, r.NAMASTE + .35));
      return I(V(t, n), F(eu(t, n), {
        spineF: .8 * i,
        chestF: .3 * i,
        headF: .4 * i,
        rootY: -.04 * i
      }), a);
    }
    selfiePose(e) {
      return F(V(e, this.d.fighter.char.id), {
        rootY: -.03,
        hipsT: -.2,
        hipsS: .08,
        spineT: .15,
        spineS: -.08,
        headS: .25,
        headT: .55,
        headF: .05,
        rShF: 2.3,
        rShO: .7,
        rShT: .4,
        rEl: .5,
        rHand: 1,
        rWf: -.5,
        lShF: 1.4,
        lShO: .25,
        lShT: -.6,
        lEl: 2.2,
        lHand: 0
      });
    }
    beat(t, n, r) {
      let i = this.d,
        a = e,
        o = this.dir,
        s = e => Zg(n, r, e);
      s(a.SELFIE + .15) && i.hud.cinemaTitle(`MELODI`, `TEAM SELFIE · ROME`), s(a.UNROLL) && i.audio.whoosh();
      let c = R(G(n, a.UNROLL, a.UNROLL + 1.1)),
        l = this.from + (this.to - this.from) * c,
        u = Math.max(.001, Math.abs(l - this.from));
      this.carpet.visible = c > 0, this.carpet.position.set((this.from + l) / 2, .012, 0), this.carpet.scale.set(u, 1, 1), this.carpetMat.opacity = 1 - G(n, this.handback - .3, this.length);
      let d = .16 * (1 - c) + .02;
      this.roll.visible = c > 0 && c < 1, this.roll.position.set(l + o * d, d, 0), this.roll.scale.set(d, 1, d);
      let f = G(n, a.WALK, a.ARRIVE),
        p = this.startX + (this.homeX - this.startX) * (f < 1 ? f * (1.15 - .15 * f) : 1),
        m = Math.abs(p - this.startX),
        h = z(G(n, a.ARRIVE, a.SELFIE)) * (1 - z(G(n, this.handback - .3, this.length - .3))),
        g = z(G(n, a.NAMASTE - .1, a.NAMASTE + .3)) * (1 - z(G(n, a.WALK - .3, a.WALK + .1)));
      this.tf = {
        x: p,
        y: 0,
        z: 0,
        yaw: this.yawToward(Math.max(h, g), g > h ? 0 : o * .35),
        roll: 0
      }, this.pose = n < a.WALK ? this.namastePose(n) : n < a.ARRIVE ? this.strutPose(n, m) : I(this.strutPose(n, m), this.selfiePose(n), R(G(n, a.ARRIVE, a.SELFIE))), this.clip = n >= a.WALK && n < a.ARRIVE ? {
        name: `m_cart`,
        time: n - a.WALK,
        fade: .3
      } : null;
      let _ = n > a.WALK - .2 && n < a.SELFIE + .4;
      if (_ && Math.floor(n * 8) !== Math.floor(r * 8)) {
        i.arena.paparazzi(2);
        for (let e of this.flashes) {
          if (e.userData.life > 0 || Math.random() < .5) continue;
          let t = Math.random() < .5 ? -1 : 1;
          e.position.set(p + (Math.random() - .3) * 2.5 * o, .8 + Math.random() * 1.4, t * (1.3 + Math.random() * .8)), e.userData.life = .08;
          break;
        }
      }
      for (let e of this.flashes) e.userData.life = Math.max(0, e.userData.life - t), Qg(e, +(e.userData.life > 0));
      let v = R(G(n, .4, .8)) * (1 - G(n, this.handback - .4, this.handback + .2));
      for (let [e, t] of this.beams.entries()) {
        this.v1.set(p + (e ? 2.5 : -2.5), 9, -3 + e * .6), this.v2.set(p, 0, 0).sub(this.v1);
        let n = this.v2.length();
        t.position.copy(this.v1), t.quaternion.setFromUnitVectors(new O(0, -1, 0), this.v2.multiplyScalar(1 / n)), t.scale.set(.55, n, .55), Qg(t, v * .16);
      }
      for (this.floatAcc += _ ? t * 7 * W : 0; this.floatAcc > 1;) {
        --this.floatAcc;
        let e = new Ce(new ze({
            map: yp(SD[Math.floor(Math.random() * SD.length)]),
            transparent: !0,
            depthWrite: !1
          })),
          t = .32 + Math.random() * .2;
        e.scale.set(t * 2, t, 1), e.position.set(p - o * (.4 + Math.random() * .6), .6 + Math.random() * .8, (Math.random() - .5) * 1.2), this.root.add(e), this.floaters.push({
          s: e,
          vel: new O((Math.random() - .5) * .5, 1.2 + Math.random(), (Math.random() - .5) * .4),
          life: 1.4
        });
      }
      for (let e = this.floaters.length - 1; e >= 0; e--) {
        let n = this.floaters[e];
        n.life -= t, n.life <= 0 ? (this.root.remove(n.s), n.s.material.dispose(), this.floaters.splice(e, 1)) : (n.s.position.addScaledVector(n.vel, t), n.s.material.opacity = Math.min(1, n.life / .4));
      }
      let y = G(n, a.SELFIE + .15, a.SELFIE + .9);
      if (this.glow.position.set(this.homeX, 1.4, .3), this.glow.scale.setScalar(2 + 4 * R(y)), Qg(this.glow, y > 0 && y < 1 ? .45 * (1 - y) : 0), s(a.SELFIE + .15)) {
        i.hud.flash(`rgba(255,255,255,0.85)`, 120), i.audio.shimmer(1), i.audio.heartbeat(.8), i.fx.shockwave(this.v1.set(this.homeX, .05, 0), 16740277, .7, 2.6), i.fx.shockwave(this.v1.set(this.homeX, 1.4, .2), 16765286, .35, 1.2, !0);
        for (let e of [16727439, 16765286, 16777215]) i.fx.particles.emit(this.v1.set(this.homeX, 1.4, .2), {
          count: Math.round(40 * W),
          speed: 5,
          color: e,
          life: .9,
          size: .12,
          gravity: 3,
          drag: 1.5
        });
        i.popup(`#MELODI 💖 LIVE`, this.v1.set(this.homeX - this.dir * .9, 2, .4), `#ff6fb5`), i.arena.cheer(1.2);
      }
      this.directing && (n < a.WALK ? i.cam.set(this.v1.set(this.startX + o * 1.1, 1.35, 3.4), this.v2.set(this.startX, 1.25, 0), n < .1 ? 10 : 3, 42) : n < a.ARRIVE ? i.cam.set(this.v1.set(p + o * 1.9, .85, 3.3), this.v2.set(p, 1.3, 0), 4, 44) : i.cam.set(this.v1.set(this.homeX + o * .9, 1.4, 4), this.v2.set(this.homeX, 1.3, 0), 3.5, 42));
    }
    finish() {
      for (let e of this.floaters) e.s.material.dispose();
      this.floaters.length = 0, super.finish();
    }
  };
k(CD, `UNROLL`, .25), k(CD, `NAMASTE`, .2), k(CD, `WALK`, 1.9), k(CD, `ARRIVE`, 7.6), k(CD, `SELFIE`, 7.9);
var wD = 1.235,
  TD = class e extends bD {
    constructor(t) {
      super(t, 655360, 4195852), k(this, `length`, 10), k(this, `lineAt`, 8.6), k(this, `music`, Qn), k(this, `startX`, void 0), k(this, `glow`, void 0);
      let n = wD * yt * (t.fighter.char.modelHeight ?? 1);
      this.startX = this.homeX - this.dir * n * (e.ARRIVE - e.WALK), this.glow = M(16722492, 4, 0), this.root.add(this.glow), this.tf = {
        x: this.startX,
        y: 0,
        z: 0,
        yaw: this.yawToward(.6, 0),
        roll: 0
      }, this.clip = {
        name: `g_stance`,
        time: 0,
        loop: !0
      };
    }
    beat(t, n, r) {
      let i = this.d,
        a = e,
        o = this.dir,
        s = e => Zg(n, r, e),
        c = G(n, a.WALK, a.ARRIVE),
        l = this.startX + (this.homeX - this.startX) * c,
        u = .6 * (1 - z(G(n, a.WALK - .3, a.WALK + .1)));
      this.tf = {
        x: l,
        y: 0,
        z: 0,
        yaw: this.yawToward(u, 0),
        roll: 0
      }, this.clip = n < a.SALUTE ? {
        name: `g_stance`,
        time: n,
        loop: !0
      } : n < a.SALUTE + a.SALUTE_LENGTH ? {
        name: `g_salute`,
        time: n - a.SALUTE,
        fade: .25
      } : n < a.WALK ? {
        name: `g_stance`,
        time: n,
        loop: !0,
        fade: .35
      } : n < a.ARRIVE ? {
        name: `g_brutalwalk`,
        time: n - a.WALK,
        loop: !0,
        fade: .3
      } : {
        name: `g_stance`,
        time: n,
        loop: !0,
        fade: .35
      }, n > a.WALK && n < a.ARRIVE && Math.floor(n * 2.9) !== Math.floor(r * 2.9) && (i.audio.thud(), i.fx.dust(this.v1.set(l, .05, 0), .6)), s(a.ARRIVE) && (i.audio.boom(), i.cam.shake(.2, .45), i.hud.flash(`rgba(255,40,60,0.45)`, 160), i.fx.shockwave(this.v1.set(this.homeX, .05, 0), 16722492, .8, 2.8), i.hud.cinemaTitle(`VAULT GUARDIAN`, `IRON VAULT · DEADLY FORCE`));
      let d = G(n, a.ARRIVE, a.ARRIVE + .9);
      this.glow.position.set(this.homeX, 1.3, .3), this.glow.scale.setScalar(2 + 3 * R(d)), Qg(this.glow, d > 0 && d < 1 ? .5 * (1 - d) : 0), this.directing && (n < a.WALK ? i.cam.set(this.v1.set(this.startX + o * .8, 1.2, 3), this.v2.set(this.startX, 1.45, 0), n < .1 ? 10 : 3, 42) : n < a.ARRIVE ? i.cam.set(this.v1.set(l + o * 2.2, 1, 3.6), this.v2.set(l, 1.2, 0), 4, 44) : i.cam.set(this.v1.set(this.homeX + o * 1, .7, 3.4), this.v2.set(this.homeX, 1.45, 0), 3.5, 44));
    }
  };
k(TD, `SALUTE`, .4), k(TD, `SALUTE_LENGTH`, 2.6), k(TD, `WALK`, 4.5), k(TD, `ARRIVE`, 8);
function ED() {
  return Xg(128, 320, e => {
    e.fillStyle = `#4a1580`, e.fillRect(0, 0, 128, 320), e.fillStyle = `#ffcf4a`, e.fillRect(0, 0, 128, 10), e.fillRect(0, 0, 10, 320), e.fillRect(118, 0, 10, 320), e.fillStyle = `#000000`, e.globalCompositeOperation = `destination-out`, e.beginPath(), e.moveTo(0, 320), e.lineTo(64, 270), e.lineTo(128, 320), e.fill(), e.globalCompositeOperation = `source-over`, e.textAlign = `center`, e.textBaseline = `middle`, e.font = `70px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`, e.fillText(`👑`, 64, 110), e.fillStyle = `#ffcf4a`, e.font = `bold 30px Georgia, serif`, e.fillText(`E II R`, 64, 195);
  });
}
function DD() {
  return Xg(16, 256, e => {
    let t = e.createLinearGradient(0, 0, 0, 256);
    t.addColorStop(0, `rgba(255,255,255,0)`), t.addColorStop(.5, `rgba(255,240,200,0.6)`), t.addColorStop(1, `rgba(255,255,255,0.95)`), e.fillStyle = t, e.fillRect(0, 0, 16, 256);
  });
}
var OD = class e extends bD {
  constructor(e) {
    super(e, 393754, 3940206), k(this, `length`, 12), k(this, `lineAt`, 9.6), k(this, `music`, $n), k(this, `stars`, a_(220, 16770976)), k(this, `pillar`, void 0), k(this, `rings`, []), k(this, `banners`, []), k(this, `landGlow`, void 0), k(this, `petalAcc`, 0), this.root.add(this.stars);
    let t = new D(.75, 1, 14, 28, 1, !0);
    t.translate(0, 7, 0), this.pillar = new C(t, new h({
      map: DD(),
      color: 16765802,
      transparent: !0,
      opacity: 0,
      blending: 2,
      depthWrite: !1,
      side: 2,
      fog: !1
    })), this.pillar.position.set(this.homeX, 0, 0), this.root.add(this.pillar);
    for (let [e, [t, n]] of [[.95, 1.15], [1.35, 1.42], [.55, .62]].entries()) {
      let r = new C(new he(t, n, 64, 1), new h({
        color: e === 1 ? 12160255 : 16764746,
        transparent: !0,
        opacity: 0,
        blending: 2,
        depthWrite: !1,
        side: 2
      }));
      r.rotation.x = -Math.PI / 2, r.position.set(this.homeX, .02 + e * .002, 0), this.root.add(r), this.rings.push(r);
    }
    let n = ED(),
      r = new E({
        map: n,
        color: n ? 16777215 : 4855168,
        side: 2,
        transparent: !0,
        alphaTest: .5,
        roughness: .9,
        emissive: 1705264,
        emissiveIntensity: .6
      }),
      i = new E({
        color: 16764746,
        metalness: .9,
        roughness: .25,
        emissive: 4861952,
        emissiveIntensity: .5
      });
    for (let e of [-1, 1]) {
      let t = new x(),
        n = new C(new D(.03, .03, 2.9, 8), i);
      n.position.y = 1.45, t.add(n);
      let a = new C(new w(.07, 12, 8), i);
      a.position.y = 2.95, t.add(a);
      let o = new C(new D(.02, .02, .75, 6), i);
      o.rotation.z = Math.PI / 2, o.position.y = 2.75, t.add(o);
      let s = new C(new S(.7, 1.75), r);
      s.position.y = 1.87, t.add(s), t.position.set(this.homeX + e * 1.35, -3.2, -.7), this.root.add(t), this.banners.push(t);
    }
    this.landGlow = M(16769162, 4, 0), this.root.add(this.landGlow), this.tf = {
      x: this.homeX,
      y: 7,
      z: 0,
      yaw: Mg(this.dir),
      roll: 0
    }, this.pose = this.floatPose(0);
  }
  floatPose(e) {
    let t = Math.sin(e * 2.2) * .06;
    return F(V(e, this.d.fighter.char.id), {
      rootY: 0,
      hipsT: 0,
      spineT: 0,
      spineF: -.05,
      headF: -.15,
      headT: 0,
      lShF: .35 + t,
      lShO: .75,
      lEl: .25,
      lHand: 1,
      lWf: .3,
      rShF: .35 - t,
      rShO: .75,
      rEl: .25,
      rHand: 1,
      rWf: .3,
      lThF: .05,
      rThF: -.02,
      lKn: .12,
      rKn: .05,
      lAnk: .5,
      rAnk: .5
    });
  }
  wavePose(e) {
    return F(V(e, this.d.fighter.char.id), {
      rootY: -.02,
      hipsT: 0,
      spineT: .05,
      spineF: -.04,
      headF: -.05,
      headT: .35,
      headS: .05,
      rShF: .95,
      rShO: .55,
      rShT: -.2,
      rEl: 1.75,
      rHand: 1,
      rWr: .45 * Math.sin(e * 5.5),
      lShF: .35,
      lShO: .15,
      lShT: -.6,
      lEl: 1.6,
      lHand: 0
    });
  }
  beat(t, n, r) {
    let i = this.d,
      a = e,
      o = this.dir,
      s = e => Zg(n, r, e);
    s(.1) && i.audio.bell(.9), s(a.LAND + .1) && i.hud.cinemaTitle(`ANGREZI RANI`, `ROYAL VAULT · LONDON`), s(.6) && i.audio.sfx(`magic_chimes`, .9), s(1.6) && i.audio.shimmer(.9);
    let c = z(G(n, 0, .6)) * (1 - z(G(n, this.handback - .5, this.length - .2)));
    this.stars.material.opacity = c * (.75 + .25 * Math.sin(n * 3)), this.stars.visible = c > .01;
    let l = R(G(n, .2, .7)) * (1 - z(G(n, a.LAND + .2, a.LAND + 1.2)));
    Qg(this.pillar, .55 * l * (.9 + .1 * Math.sin(n * 9))), this.pillar.scale.set(1 + .3 * G(n, a.LAND - .1, a.LAND + .3) * l, 1, 1 + .3 * G(n, a.LAND - .1, a.LAND + .3) * l);
    let u = R(G(n, .3, .9)) * (1 - G(n, this.handback - .3, this.length));
    for (let [e, r] of this.rings.entries()) {
      r.rotation.z += t * (e % 2 ? -1.4 : 2.1);
      let i = 1 + .5 * Math.max(0, 1 - Math.abs(n - a.LAND) * 4);
      r.scale.setScalar(u * i), Qg(r, .8 * u);
    }
    let d = G(n, a.DESCEND, a.LAND),
      f = n < a.LAND ? 7 * (1 - z(d)) : 0,
      p = (1 - R(d)) * Math.PI * 2.5,
      m = z(G(n, a.WAVE - .2, a.WAVE + .3)) * (1 - z(G(n, this.handback - .3, this.length - .3)));
    for (this.tf = {
      x: this.homeX,
      y: f,
      z: 0,
      yaw: n < a.LAND ? Mg(o) + p : this.yawToward(m, o * .3),
      roll: 0
    }, this.pose = n < a.LAND ? this.floatPose(n) : I(this.floatPose(n), this.wavePose(n), R(G(n, a.LAND, a.WAVE))), this.petalAcc += n < a.LAND + .6 ? t * 40 * W : 0; this.petalAcc > 1;) --this.petalAcc, this.v1.set(this.homeX + (Math.random() - .5) * 3, f + 1 + Math.random() * 3, (Math.random() - .5) * 2), i.fx.particles.emit(this.v1, {
      count: 1,
      speed: .3,
      color: Math.random() < .6 ? 16765802 : 14257407,
      life: 1.4,
      size: .07,
      gravity: 1.2,
      drag: 1.2
    });
    s(a.LAND) && (i.audio.sfx(`crown_clang`, 1), i.audio.thunder(), i.audio.bell(1), i.hud.flash(`rgba(255,225,140,0.7)`, 200), i.cam.shake(.4, .4), i.fx.shockwave(this.v1.set(this.homeX, .05, 0), 16764746, 1, 3.6), i.fx.shockwave(this.v1.set(this.homeX, .05, 0), 12160255, .7, 2.2), i.fx.dust(this.v1.set(this.homeX, .05, 0), 1.6), i.fx.particles.emit(this.v1.set(this.homeX, .4, 0), {
      count: Math.round(80 * W),
      speed: 6,
      color: 16765802,
      life: .9,
      size: .1,
      gravity: 4,
      drag: 1.4
    }), i.popup(`👑 ALL HAIL THE RANI 👑`, this.v1.set(this.homeX, 2.7, .4), `#ffcf4a`), i.arena.cheer(1.4));
    let h = G(n, a.LAND, a.LAND + .8);
    this.landGlow.position.set(this.homeX, .6, .2), this.landGlow.scale.setScalar(2 + 5 * R(h)), Qg(this.landGlow, h > 0 && h < 1 ? .75 * (1 - h) : 0);
    for (let [e, t] of this.banners.entries()) {
      let r = R(G(n, a.BANNERS + e * .12, a.BANNERS + .5 + e * .12)) * (1 - z(G(n, this.handback - .2, this.length)));
      t.position.y = -3.2 * (1 - r), t.visible = r > .001, t.rotation.y = Math.sin(n * 1.8 + e * 2) * .12, s(a.BANNERS + e * .12) && i.audio.whoosh();
    }
    this.directing && (n < a.LAND ? i.cam.set(this.v1.set(this.homeX + o * 2.3, .45, 4.6), this.v2.set(this.homeX, f + 1.3, 0), n < .1 ? 10 : 3, 50) : i.cam.set(this.v1.set(this.homeX + o * .6, 1.5, 3.8), this.v2.set(this.homeX, 1.45, 0), 3, 44));
  }
};
k(OD, `DESCEND`, 2.2), k(OD, `LAND`, 7.2), k(OD, `BANNERS`, 8.8), k(OD, `WAVE`, 9.2);
function kD() {
  return Xg(64, 64, e => {
    let t = e.createRadialGradient(32, 32, 1, 32, 32, 32);
    t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.5, `rgba(255,255,255,0.45)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 64, 64);
  });
}
function AD() {
  return Xg(32, 128, e => {
    let t = e.createLinearGradient(0, 128, 0, 0);
    t.addColorStop(0, `rgba(255,255,255,1)`), t.addColorStop(.5, `rgba(255,255,255,0.4)`), t.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = t, e.fillRect(0, 0, 32, 128), e.globalCompositeOperation = `destination-in`;
    let n = e.createLinearGradient(0, 0, 32, 0);
    n.addColorStop(0, `rgba(255,255,255,0)`), n.addColorStop(.5, `rgba(255,255,255,1)`), n.addColorStop(1, `rgba(255,255,255,0)`), e.fillStyle = n, e.fillRect(0, 0, 32, 128);
  });
}
var jD = 16763196,
  MD = 16770728,
  ND = .943,
  PD = class e extends bD {
    constructor(t) {
      super(t, 459778, 3808262), k(this, `length`, 10.5), k(this, `lineAt`, 9), k(this, `music`, er), k(this, `startZ`, void 0), k(this, `backlight`, void 0), k(this, `rays`, void 0), k(this, `halo`, void 0), k(this, `spark`, void 0), k(this, `flames`, []), k(this, `beams`, []), k(this, `smoke`, []), k(this, `lamps`, []), k(this, `z`, 0), k(this, `steps`, 0);
      let n = e;
      this.startZ = -.943 * n.SLOW * (n.STOP - n.WALK), this.z = this.startZ;
      let r = kD(),
        i = AD(),
        a = e => new h({
          map: i,
          color: e,
          transparent: !0,
          opacity: 0,
          blending: 2,
          depthWrite: !1,
          side: 2
        });
      this.backlight = M(MD, 4.5, 0), this.backlight.position.set(this.homeX, 1.6, this.startZ - 2.2);
      let o = [],
        s = N ? 8 : 14;
      for (let e = 0; e < s; e++) {
        let t = new S(.4 + e % 3 * .3, 6 + e % 4 * 1.5);
        t.translate(0, t.parameters.height / 2, 0), t.rotateZ(e / s * Math.PI * 2 + e % 2 * .13), o.push(t);
      }
      this.rays = new C(FD(o), a(16768922)), o.forEach(e => e.dispose()), this.rays.position.set(this.homeX, 1.6, this.startZ - 2.3), this.root.add(this.backlight, this.rays);
      let c = new we();
      c.setAttribute(`position`, new Ee(new Float32Array([-.1, 0, 0, .1, 0, 0, 1.4, -12, 0, -1.4, -12, 0]), 3)), c.setAttribute(`uv`, new Ee(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)), c.setIndex([0, 2, 1, 0, 3, 2]);
      let l = N ? 2 : 4;
      for (let e = 0; e < l; e++) {
        let t = new C(c, a(e % 2 ? MD : 16765088));
        t.position.set(this.homeX + (e - (l - 1) / 2) * 2.6, 7.5, this.startZ - 1.6), this.root.add(t), this.beams.push(t);
      }
      let u = new ze({
        map: r,
        color: 9208696,
        transparent: !0,
        opacity: 0,
        depthWrite: !1
      });
      for (let e = 0; e < (N ? 4 : 8); e++) {
        let t = new Ce(e ? u.clone() : u),
          n = 2.2 + Math.random() * 1.4;
        t.scale.setScalar(n), t.position.set(this.homeX + (Math.random() - .5) * 3.4, .3 + Math.random() * .3, this.startZ - .8 + e / 8 * (1.2 - this.startZ)), this.root.add(t), this.smoke.push({
          s: t,
          drift: (Math.random() - .5) * .3,
          size: n
        });
      }
      this.halo = M(jD, 2.6, 0), this.spark = M(16777215, .5, 0), this.spark.renderOrder = 6, this.spark.material.depthTest = !1, this.root.add(this.halo, this.spark);
      for (let e of [-1, 1]) {
        let t = M(16752704, 1.6, 0);
        t.position.set(this.homeX + e * 1.7, .4, -.9), this.root.add(t), this.flames.push(t);
      }
      let d = t.arena.sun;
      t.scene.traverse(e => {
        let n = e;
        n.isLight && n !== d && n.parent !== t.scene && !n.isHemisphereLight && this.lamps.push({
          l: n,
          base: n.intensity,
          cut: n.isPointLight ? .9 : .75
        });
      }), this.pose = this.heroPose(0, 0), this.tf = {
        x: this.homeX,
        y: 0,
        z: this.z,
        yaw: this.yawToward(1, 0),
        roll: 0
      };
    }
    finish() {
      for (let e of this.lamps) e.l.intensity = e.base;
      super.finish();
    }
    heroPose(e, t) {
      return F(V(e, `vijay`), {
        rootY: -.01,
        hipsT: 0,
        hipsF: 0,
        spineT: 0,
        spineF: .02,
        chestF: -.05 * t,
        headF: .45 * (1 - t) - .1 * t,
        headT: 0,
        headS: 0,
        lShF: .06,
        lShO: .14,
        lShT: 0,
        lEl: .22,
        lHand: .3,
        rShF: -.04,
        rShO: .14,
        rShT: 0,
        rEl: .22,
        rHand: .3,
        ...B(-.01, .1, -.12)
      });
    }
    flickPose(e, t) {
      let n = this.heroPose(e, 1),
        r = F(n, {
          rShF: 1.2,
          rShO: .5,
          rShT: .3,
          rEl: 2.4,
          rHand: 0,
          headS: -.08,
          headF: -.14
        }),
        i = F(n, {
          rShF: 1.55,
          rShO: 1,
          rShT: 0,
          rEl: 1.1,
          rHand: 1,
          rWf: -.4,
          headS: .12,
          headF: -.22,
          chestF: -.1
        });
      return t < .5 ? I(n, r, R(t / .4)) : I(r, i, R(Math.min(1, (t - .5) / .22)));
    }
    coolPose(e) {
      return F(this.heroPose(e, 1), {
        hipsT: -.3,
        headF: -.12,
        lShF: .55,
        lShO: .1,
        lShT: .5,
        lEl: 1.5,
        lHand: 0,
        rShF: .45,
        rShO: .15,
        rShT: .6,
        rEl: 1.7,
        rHand: 1
      });
    }
    dancePose(t) {
      let n = e,
        r = (t - n.BEAT0) / n.BEAT,
        i = Math.floor(r),
        a = r - i,
        o = (i % 2 + 2) % 2 == 0 ? 1 : -1,
        s = Math.max(0, 1 - a / .55),
        c = -.07 - .09 * s,
        l = o > 0 ? s : 0,
        u = o < 0 ? s : 0,
        d = F(V(t, `vijay`), {
          rootY: c,
          hipsF: 0,
          hipsT: -o * .14 * s,
          hipsS: o * .06 * s,
          spineF: .1,
          spineT: 0,
          spineS: o * .16 * s,
          chestF: .04,
          chestT: o * .32 * s,
          headF: -.1,
          headT: o * .16 * s,
          headS: -o * .16 * s,
          lShF: .3 + .5 * l,
          lShO: .2 + .7 * l,
          lShT: 0,
          lEl: 1.6 - .35 * l,
          lHand: .2,
          lWf: 0,
          lWr: 0,
          rShF: .3 + .5 * u,
          rShO: .2 + .7 * u,
          rShT: 0,
          rEl: 1.6 - .35 * u,
          rHand: .2,
          rWf: 0,
          rWr: 0,
          ...B(c, .12, -.12),
          lThO: .12,
          rThO: .12
        }),
        f = Math.sin(Math.PI * G(t, n.FLOURISH - .15, n.FLOURISH + .4));
      return f <= 0 ? d : I(d, F(d, {
        rShF: 1.5,
        rShO: 1,
        rShT: 0,
        rEl: 1,
        rHand: 1,
        rWf: -.4,
        headS: .14,
        headF: -.18
      }), f);
    }
    beat(t, n, r) {
      let i = this.d,
        a = e,
        o = this.dir,
        s = e => Zg(n, r, e),
        c = this.homeX,
        l = Math.max(0, Math.min(n, a.STOP) - a.WALK) * a.SLOW;
      this.z = this.startZ + ND * l;
      let u = 1 - z(G(n, a.TURN, a.TURN + .5)),
        d = z(G(n, 0, .6)) * (1 - z(G(n, this.handback - .5, this.length - .2))) * (n < a.DROP ? 1 : 1 - .4 * R(G(n, a.DROP, a.DROP + .4)));
      i.arena.setMood(d);
      for (let e of this.lamps) e.l.intensity = e.base * (1 - e.cut * d);
      if (this.tf = {
        x: c,
        y: 0,
        z: this.z,
        yaw: this.yawToward(u, 0),
        roll: 0
      }, n < a.WALK) this.clip = null, this.pose = this.heroPose(n, 0);else if (n < a.STOP) {
        this.pose = null, this.clip = {
          name: `g_brutalwalk`,
          time: l,
          loop: !0,
          fade: .3
        };
        let e = Math.floor(l / a.STEP + .5);
        e > this.steps && (this.steps = e, i.audio.thud(), i.cam.shake(.06, .18), i.fx.dust(this.v1.set(c, .05, this.z + .1), .7), i.fx.shockwave(this.v1, jD, .7, 1.8));
      } else n < a.DROP - .2 ? (this.clip = null, this.pose = this.heroPose(n, z(G(n, a.LIFT, a.DROP - .2)))) : n < a.DROP + .55 ? (this.clip = null, this.pose = this.flickPose(n, G(n, a.DROP - .2, a.DROP + .55))) : n < a.DANCE ? (this.clip = null, this.pose = I(this.flickPose(n, 1), this.coolPose(n), R(G(n, a.DROP + .55, a.DROP + .9)))) : n < a.TURN ? (this.clip = null, this.pose = I(this.coolPose(n), this.dancePose(n), R(G(n, a.DANCE, a.DANCE + .2))), s(a.DANCE + .05) && i.popup(`KUTHU STEP!`, this.v1.set(c, 2.45, this.z + .3), `#ffd23f`), (s(a.BEAT0) || s(a.FLOURISH)) && i.arena.cheer(.9)) : (this.pose = null, this.clip = {
        name: `stance`,
        time: n,
        loop: !0,
        fade: .4
      });
      let f = n < a.DIP ? R(G(n, .1, .9)) : n < a.BUILD ? .3 + .12 * Math.sin(n * 40) : n < a.DROP ? .7 : .55 + .45 * Math.max(0, 1 - (n - a.DROP) / .6),
        p = 1 - z(G(n, this.handback - .6, this.handback + .2));
      Qg(this.backlight, .75 * f * p), this.backlight.scale.setScalar(4.5 + 2.5 * Math.max(0, 1 - Math.abs(n - a.DROP) / .5)), Qg(this.rays, .26 * f * p * (.85 + .15 * Math.sin(n * 23))), this.rays.rotation.z += t * .25, this.beams.forEach((e, t) => {
        let r = G(n, a.BUILD + t * .7, a.BUILD + t * .7 + .12) * p;
        s(a.BUILD + t * .7) && i.audio.thud();
        let o = Math.sin(n * (1.1 + t * .27) + t * 1.9) * .5,
          l = Math.atan2(c - e.position.x, e.position.y - 1.2);
        e.rotation.z = o + (l - o) * R(G(n, a.DROP, a.DROP + .35)), e.rotation.x = .2, Qg(e, r * (.16 + .05 * Math.sin(n * 9 + t)) * (n > a.DROP ? 1.4 : 1));
      });
      let m = R(G(n, 0, 1)) * (1 - z(G(n, a.DROP + .5, a.DROP + 2.2)));
      for (let e of this.smoke) e.s.position.x += e.drift * t, e.s.scale.setScalar(e.size * (1 + .04 * Math.sin(n * .7 + e.drift * 20))), Qg(e.s, .14 * m);
      this.halo.position.set(c, 1.65, this.z - .7);
      let h = G(n, a.LIFT, a.DROP);
      Qg(this.halo, p * (.25 * h + .35 * Math.max(0, 1 - Math.abs(n - a.DROP) / .5)));
      let g = G(n, a.DROP - .2, a.DROP + .55),
        _ = g > .5 && g < .9 ? Math.sin((g - .5) / .4 * Math.PI) : 0;
      Qg(this.spark, _), _ > 0 && (this.spark.position.set(c - .3, 1.5, this.z + .18), this.spark.scale.setScalar(.18 + .32 * _)), s(a.DROP) && (i.audio.boom(), i.audio.shimmer(1), i.hud.flash(`rgba(255,214,120,0.55)`, 200), i.cam.shake(.35, .5), i.fx.shockwave(this.v1.set(c, .05, this.z), jD, .8, 3.8), i.fx.shockwave(this.v1.set(c, 1.3, this.z + .2), jD, .35, 1.3, !0), i.fx.particles.emit(this.v1.set(c, 1.4, this.z), {
        count: Math.round(60 * W),
        speed: 6,
        color: jD,
        life: .9,
        size: .08,
        gravity: 3,
        drag: 1.4
      }), i.hud.cinemaTitle(`MASS ANNA`, `TEAM WHISTLE · ENTRY TIME`), i.arena.cheer(2));
      let v = n >= a.DROP && n < a.DROP + 1.7;
      for (let [e, t] of this.flames.entries()) {
        if (Qg(t, v ? .55 + .25 * Math.sin(n * 37 + e * 2) : 0), !v) continue;
        let r = Math.max(2, Math.round(5 * W));
        i.fx.particles.emit(t.position, {
          count: r,
          speed: 8,
          color: Math.random() < .7 ? jD : 16777215,
          life: .95,
          size: .07,
          gravity: 7,
          drag: .6,
          dir: this.v1.set(0, 1, 0),
          spread: .16
        });
      }
      for (let [e, t] of [.25, .65, 1.05, 1.5].entries()) s(a.DROP + t) && (this.v2.set(c + (e % 2 ? 1 : -1) * (1.2 + e * .4), 3.3 + e % 3 * .3, this.startZ - 2.6), i.fx.particles.emit(this.v2, {
        count: Math.round(55 * W),
        speed: 3.6,
        color: [jD, 16734810, 16777215, 8377599][e],
        life: 1.3,
        size: .08,
        gravity: 1.6,
        drag: 1
      }), i.audio.thud());
      if (n > a.DROP && n < this.length - .4) for (let e = 0; e < (N ? 1 : 2); e++) {
        this.v2.set(c + (Math.random() - .5) * 6, 5.2, (Math.random() - .5) * 3);
        let e = Math.random();
        i.fx.particles.emit(this.v2, {
          count: 1,
          speed: .4,
          color: e < .45 ? 16753183 : e < .8 ? 15218255 : 16774112,
          life: 4,
          size: .08,
          gravity: .9,
          drag: .8
        });
      }
      if (!this.directing) return;
      let y = this.z,
        b = N ? .85 : 1.45;
      if (n < a.WALK) i.cam.set(this.v1.set(c, 1, 5.4 - .5 * G(n, 0, a.WALK)), this.v2.set(c, 1.3, this.startZ), n < .1 ? 10 : 2.5, 46);else if (n < a.CLIMB) i.cam.set(this.v1.set(c + o * .55, .28, y + 1.7), this.v2.set(c, .22, y), 6, 50), s(a.WALK) && i.cam.snap(!0);else if (n < a.STOP) {
        let e = z(G(n, a.CLIMB, a.STOP));
        i.cam.set(this.v1.set(c + o * .9, .8 + .6 * e, y + 1.8), this.v2.set(c, .8 + .6 * e, y), 4, 46), s(a.CLIMB) && i.cam.snap(!0);
      } else if (n < a.DROP) i.cam.set(this.v1.set(c + o * .3, 1.42, y + 1.25), this.v2.set(c, 1.6, y), 5, 40), s(a.STOP) && i.cam.snap(!0);else if (n < a.DANCE) i.cam.set(this.v1.set(c + o * .7, .45, y + 3.8), this.v2.set(c, b, y), 4, 52), s(a.DROP) && i.cam.snap(!0);else if (n < a.TURN) {
        let e = z(G(n, a.DANCE, a.TURN));
        i.cam.set(this.v1.set(c + o * (.25 + .2 * e), .9, y + 3.3 + .2 * e), this.v2.set(c, N ? .98 : 1.05, y), 4, 46);
      } else {
        let e = z(G(n, a.TURN, this.handback));
        i.cam.set(this.v1.set(c + o * (.6 + 1 * e), 1, y + 4.3), this.v2.set(c + o * .4 * e, b - .1, y), 3, 48);
      }
    }
  };
k(PD, `DIP`, 1.45), k(PD, `WALK`, 1.7), k(PD, `BUILD`, 2.2), k(PD, `CLIMB`, 4), k(PD, `STOP`, 5.4), k(PD, `LIFT`, 5.8), k(PD, `DROP`, 6.3), k(PD, `DANCE`, 7), k(PD, `BEAT0`, 7.42), k(PD, `BEAT`, .415), k(PD, `FLOURISH`, 8.25), k(PD, `TURN`, 8.95), k(PD, `SLOW`, .6), k(PD, `STEP`, .7);
function FD(e) {
  let t = [],
    n = [];
  for (let r of e) {
    let e = r.index ? r.toNonIndexed() : r;
    t.push(...e.attributes.position.array), n.push(...e.attributes.uv.array), e !== r && e.dispose();
  }
  let r = new we();
  return r.setAttribute(`position`, new Ae(t, 3)), r.setAttribute(`uv`, new Ae(n, 2)), r;
}
var ID = 1e3,
  LD = null,
  RD = 0;
function zD(e) {
  if (typeof document > `u`) return;
  BD();
  let t = document.createElement(`div`);
  t.className = `cutin show ${e.side === 0 ? `from-left` : `from-right`}`, t.style.setProperty(`--accent`, e.accent);
  let n = document.createElement(`div`);
  n.className = `cutin-stage`;
  let r = document.createElement(`div`);
  r.className = `cutin-band`;
  let i = document.createElement(`div`);
  i.className = `cutin-lines`;
  let a = document.createElement(`img`);
  a.className = `cutin-face`, a.alt = ``, a.src = e.portrait, r.append(i, a);
  let o = document.createElement(`div`);
  o.className = `cutin-slash`, n.append(r, o);
  let s = document.createElement(`div`);
  s.className = `cutin-words`;
  let c = document.createElement(`small`);
  c.textContent = e.who;
  let l = document.createElement(`span`);
  l.textContent = `${e.name}!`, s.append(c, l), t.append(n, s), (document.getElementById(`super-banner`)?.parentElement ?? document.body).append(t), LD = t, RD = window.setTimeout(BD, ID);
}
function BD() {
  RD && window.clearTimeout(RD), RD = 0, LD?.remove(), LD = null;
}
