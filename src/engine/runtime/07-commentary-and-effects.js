/* Recovered game source. Shared bindings follow files.json order. */
for (let [e, t] of Object.entries(th)) for (let [n, r] of Object.entries(t.strikes)) {
  let i = Qm[e][n];
  i && (t.strikes[n] = {
    ...r,
    hit: i[2]
  });
}
function nh(e, t, n) {
  let r = th[e]?.chains?.[t.id];
  return r && (n === `punch` || n === `kick`) && r[n] ? r[n] : t.chains?.[n];
}
function rh(e) {
  return th[e] ?? th.mbapu;
}
function ih(e, t, n) {
  // Fallback for the authored Shade clips. Other local fighters use localStrikeCue.
  const special = t.id === "special1" || t.id === "special2";
  if (n < t.startup) {
    const u = n / t.startup;
    return e.start + (e.hit - e.start) * (special ? u * (.68 + .32 * u) : u);
  }
  let r = n - t.startup - t.active;
  if (r < 0) return e.hit;
  let i = qm(t) - t.startup - t.active;
  const recovery = Math.min(1, r / Math.max(1, i));
  return e.hit + (e.end - e.hit) * (special ? recovery * (1.36 - .36 * recovery) : recovery);
}
function ah(e) {
  if (e < oh) return {
    name: `bow`,
    time: .2 + e
  };
  let t = e - oh;
  return t < sh ? {
    name: `standsit`,
    time: t / sh * 1.15,
    fade: .3
  } : {
    name: `lotus`,
    time: e,
    loop: !0,
    fade: .75
  };
}
var oh = 1.5,
  sh = .8;
function ch(e, t, n, phase) {
  let r = e.stateFrames * st,
    i = rh(e.char.id);
  switch (e.state) {
    case `walk`:
      return e.holdingBack && n ? {
        name: `block`,
        time: .45,
        fade: .08
      } : e.moveRel < 0 ? {
        name: `walk_back`,
        time: t,
        // Feet follow the ground covered, so they stop skating.
        cycle: e.walkDistance,
        loop: !0
      } : {
        name: `walk_fwd`,
        time: t,
        cycle: e.walkDistance / 1.25,
        loop: !0
      };
    case `crouch`:
      return {
        name: `crouch`,
        time: t,
        loop: !0
      };
    case `jump`:
    case `attack`:
      {
        let t = e.attack && i.strikes[e.attack.def.id];
        const motion = t && phase === `fight` ? localStrikeCue(e.char.id,e.attack,t) : null;
        return e.attack && t ? {
          name: t.clip,
          time: motion?.sample ?? ih(t, e.attack.def, e.attack.frame),
          fade: motion?.fade ?? .06,
          open: t.open,
          ...(motion ? {attackMotion:motion} : {})
        } : {
          name: `jump`,
          time: .55 + Math.min(1.1, r * 1.1)
        };
      }
    case `hitstun`:
      return {
        name: `hit`,
        time: Math.min(.42, r * 1.6),
        fade: .04
      };
    case `blockstun`:
      return {
        name: e.crouching ? `crouch` : `block`,
        time: .45,
        fade: .05
      };
    case `knockdown`:
    case `ko`:
      return {
        name: `knockdown`,
        time: Math.min(1.6, .25 + r * 1.6 * 48 / 48),
        fade: .08
      };
    case `getup`:
      return {
        name: `getup`,
        time: i.getup[0] + (i.getup[1] - i.getup[0]) * Math.min(1, e.stateFrames / 24),
        fade: .05
      };
    case `victory`:
      return ah(r);
    case `intro`:
      return {
        name: `intro`,
        time: t,
        loop: !0,
        fade: .3
      };
    case `idle`:
      return e.holdingBack && n ? {
        name: `block`,
        time: .45,
        fade: .08
      } : {
        name: i.stance,
        time: t * (i.pace ?? 1),
        loop: !0
      };
    default:
      return {
        name: i.stance,
        time: t * (i.pace ?? 1),
        loop: !0
      };
  }
}
var lh = [`modi`, `rahul`, `didi`, `trump`, `yogi`, `nitin`, `ravi`, `lalu`, `amit`, `dhruv`],
  uh = [...lh, `akhilesh`, `vijay`, `amitabh`, `samay`, `putin`, `kim_jong_un`, `melodi`, `hitler`, `queen_elizabeth`],
  dh = e => uh.includes(e.char.id) && !e.classic;
function fh(e, t) {
  return Math.max(Qm[e][t]?.[0] ?? 0, ft);
}
var ph = {};
for (let e of Object.keys(Gm)) {
  let t = lh.map(t => fh(t, e));
  ph[e] = Gm[e].air ? Math.min(...t) : t.reduce((e, t) => e + t, 0) / t.length;
}
function mh(e, t) {
  let n = fh(e.char.id, t);
  return Gm[t].air && dh(e) ? Math.min(n, ph[t]) : n;
}
function hh(e, t) {
  let n = Gm[t];
  if (!dh(e) || n.air || n.grab || !Qm[e.char.id][t]) return 0;
  let r = (n.startup + 1) * st;
  return Math.max(-n.lunge, (ph[t] - fh(e.char.id, t)) / r);
}
var superInputFrames = 60,
  _h = {
    sweep: {
      ...Gm.sweep,
      recovery: 20
    },
    special1: {
      ...Gm.special1,
      recovery: 19
    }
  },
  vh = {
    putin: 1.08
  },
  yh = new Set([`super`, `frozen`, `victory`, `intro`]),
  bh = new Set([`knockdown`, `getup`, `ko`, `super`, `frozen`, `victory`, `intro`]),
  xh = class {
    get hp() {
      return this.health;
    }
    set hp(e) {
      e < this.health && (this.hurt = !0), this.health = e;
    }
    get isBoss() {
      return this.boss;
    }
    get damageMul() {
      return (this.classic ? vh[this.char.id] : void 0) ?? this.char.damageMul;
    }
    get maxHp() {
      return 100 * this.hpScale;
    }
    constructor(e, t, n) {
      k(this, `side`, void 0), k(this, `char`, void 0), k(this, `x`, void 0), k(this, `y`, 0), k(this, `vx`, 0), k(this, `vy`, 0), k(this, `facing`, void 0), k(this, `health`, 100), k(this, `hurt`, !1), k(this, `boss`, !1), k(this, `classic`, !1), k(this, `hpScale`, 1), k(this, `power`, 1), k(this, `superShare`, null), k(this, `attackSpeed`, 1), k(this, `meterRate`, 1), k(this, `startHp`, 1), k(this, `attackCarry`, 0), k(this, `meter`, 0), k(this, `state`, `idle`), k(this, `stateFrames`, 0), k(this, `attack`, null), k(this, `crouching`, !1), k(this, `holdingBack`, !1), k(this, `moveRel`, 0), k(this, `stun`, 0), k(this, `buffer`, null), k(this, `superBuffer`, 0), k(this, `comboHits`, 0), k(this, `lastHitHeight`, `mid`), k(this, `walkDistance`, 0), k(this, `wantsSuper`, !1), k(this, `throwProtect`, 0), k(this, `superWindup`, 0), k(this, `superFire`, !1), k(this, `superWait`, 0), k(this, `opponentOnFeet`, !0), k(this, `superStyled`, !1), k(this, `airAttackUsed`, !1), k(this, `downFrames`, 0), k(this, `grounded`, !0), this.side = e, this.char = t, this.x = n, this.facing = e === 0 ? 1 : -1;
    }
    reset(e) {
      this.x = e, this.y = 0, this.vx = 0, this.vy = 0, this.facing = this.side === 0 ? 1 : -1, this.hp = Math.max(1, Math.round(this.maxHp * this.startHp)), this.hurt = !1, this.meter = 0, this.attack = null, this.crouching = !1, this.holdingBack = !1, this.moveRel = 0, this.stun = 0, this.buffer = null, this.clearSuperState(), this.comboHits = 0, this.downFrames = 0, this.grounded = !0, this.enter(`idle`);
    }
    clearSuperState() {
      this.superBuffer = 0, this.superWindup = 0, this.superFire = !1, this.superWait = 0, this.superStyled = !1, this.wantsSuper = !1;
    }
    get airborne() {
      return this.y > .001 || this.vy > 0;
    }
    get actionable() {
      return this.state === `idle` || this.state === `walk` || this.state === `crouch`;
    }
    get invulnerable() {
      return bh.has(this.state);
    }
    get isLow() {
      return this.state === `crouch` || this.state === `blockstun` && this.crouching ? !0 : !!(this.attack && this.attack.def.crouching);
    }
    get isAttackActive() {
      let e = this.attack;
      return e ? e.frame > e.def.startup && e.frame <= e.def.startup + e.def.active : !1;
    }
    get attackPhase() {
      let e = this.attack;
      return e ? e.frame <= e.def.startup ? `startup` : e.frame <= e.def.startup + e.def.active ? `active` : `recovery` : null;
    }
    get canBlock() {
      return this.state === `idle` || this.state === `walk` || this.state === `crouch` || this.state === `blockstun`;
    }
    enter(e) {
      this.state !== e && (this.state = e, this.stateFrames = 0);
    }
    forceState(e) {
      this.state = e, this.stateFrames = 0, e !== `super` && (this.superWindup = 0, this.superFire = !1, this.superWait = 0), (e === `super` || e === `frozen` || e === `ko`) && (this.superBuffer = 0, this.wantsSuper = !1);
    }
    backOnFeet(e, t) {
      this.facing = t, this.moveRel = e.moveX * this.facing, this.holdingBack = this.moveRel < 0, this.crouching = e.down, this.enter(this.crouching ? `crouch` : `idle`);
    }
    beginSuperWindup(e) {
      this.superBuffer = 0, this.superWindup = e, this.superFire = !1, this.superWait = 0, this.attack = null, this.vx = 0, this.holdingBack = !1;
    }
    addMeter(e) {
      this.meter = Math.min(100, Math.max(0, this.meter + (e > 0 ? e * this.meterRate : e)));
    }
    consumeBuffer() {
      if (!this.buffer) return null;
      let e = this.buffer.button;
      return this.buffer = null, e;
    }
    startAttack(e) {
      this.attack = {
        def: (this.classic ? _h[e] : void 0) ?? Gm[e],
        frame: 0,
        hasHit: !1
      }, this.enter(`attack`), this.stateFrames = 0;
    }
    startJump(e) {
      this.vy = this.char.jumpV, this.vx = e * this.char.jumpVx * this.facing, this.crouching = !1, this.airAttackUsed = !1, this.attack = null, this.grounded = !1, this.enter(`jump`);
    }
    update(e, t) {
      this.wantsSuper = false;
      this.superFire = false;
      this.stateFrames++;
      if (this.throwProtect > 0) this.throwProtect--;
      if (e.grab || e.punch || e.kick) {
        this.buffer = {button: e.grab ? "grab" : e.kick ? "kick" : "punch", frames: 9};
      } else if (this.buffer && --this.buffer.frames <= 0) this.buffer = null;

      // Keep a charged tap through a jump or recovery. Eligibility is checked
      // when consuming the input, and the selected style locks at windup.
      if (yh.has(this.state) || this.state === `knockdown` || this.state === `getup` || this.state === "ko" || this.meter < 100 || this.superWindup > 0) {
        this.superBuffer = 0;
      } else if (e.super) {
        this.superBuffer = superInputFrames;
        this.superStyled = !!e.styleSuper;
      } else if (this.superBuffer > 0) this.superBuffer--;
      if (yh.has(this.state)) return;
      if (this.superWindup > 0) {
        this.superWindup--, this.superWindup === 0 && (this.superFire = !0), this.vx = 0, this.holdingBack = !1, this.integrate();
        return;
      }
      let n = t >= this.x ? 1 : -1;
      switch (this.state) {
        case `idle`:
        case `walk`:
        case `crouch`:
          this.comboHits = 0, this.updateActionable(e, n);
          break;
        case `attack`:
          if (this.isBoss && this.attackPhase !== `active` && e.moveX * this.facing < 0) {
            this.attack = null, this.enter(`idle`);
            break;
          }
          this.updateAttack();
          break;
        case `jump`:
          if (e.moveX && !this.attack) {
            this.vx = approachFightSpeed(this.vx, e.moveX * this.char.jumpVx, 3.6, st);
          }
          if (!this.airAttackUsed && this.buffer && this.buffer.button !== `grab`) {
            let e = this.consumeBuffer();
            this.attack = {
              def: Gm[e === `kick` ? `airKick` : `airPunch`],
              frame: 0,
              hasHit: !1
            }, this.airAttackUsed = !0;
          }
          this.attack && this.attack.frame++;
          break;
        case `hitstun`:
          this.stun--, this.vx *= .86, this.stun <= 0 && this.backOnFeet(e, n);
          break;
        case `blockstun`:
          this.holdingBack = e.moveX * this.facing < 0, this.crouching = e.down, this.stun--, this.vx *= .82, this.stun <= 0 && this.enter(this.crouching ? `crouch` : `idle`);
          break;
        case `knockdown`:
          this.grounded && (this.vx *= .8, this.downFrames++, this.downFrames >= 48 && this.enter(`getup`));
          break;
        case `getup`:
          this.vx = 0, this.stateFrames >= 24 && (this.backOnFeet(e, n), this.throwProtect = 8);
          break;
        case `ko`:
          this.grounded && (this.vx *= .85, this.downFrames++);
      }
      this.integrate();
    }
    updateActionable(e, t) {
      this.facing = t;
      let n = e.moveX * this.facing;
      if (this.moveRel = n, this.holdingBack = n < 0, this.superBuffer > 0 && this.meter >= 100 && this.opponentOnFeet) {
        this.wantsSuper = !0, this.vx = 0;
        return;
      }
      if (e.up && !e.down) {
        this.startJump(n);
        return;
      }
      this.crouching = e.down;
      let r = this.consumeBuffer();
      if (r) {
        this.startAttack(Km(r, this.crouching, n > 0));
      } else if (this.crouching) {
        this.enter(`crouch`);
        this.vx = 0;
      } else {
        const desired = e.moveX * (n > 0 ? this.char.walkFwd : this.char.walkBack);
        this.enter(n === 0 ? `idle` : `walk`);
        this.vx = approachFightSpeed(this.vx, desired, !n ? 55 : this.vx * desired < 0 ? 78 : 46, st);
      }
    }
    updateAttack() {
      let e = this.attack;
      if (!e) {
        this.enter(`idle`);
        return;
      }
      e.frame++;
      let t = e.def;
      if (this.attackSpeed !== 1) for (this.attackCarry += this.attackSpeed - 1; this.attackCarry >= 1 && e.frame !== t.startup + 1;) e.frame++, --this.attackCarry;
      if (e.frame <= t.startup + t.active) {
        const drive = t.lunge + (e.frame <= t.startup + 1 ? hh(this,t.id) : 0);
        this.vx = drive * this.facing * strikeDrive(e.frame,t.startup);
      } else this.vx *= .75;
      if (t.chains && e.hasHit && this.buffer && e.frame >= t.startup + t.active) {
        let e = nh(this.char.id, t, this.buffer.button);
        if (e) {
          this.buffer = null, this.startAttack(e);
          return;
        }
      }
      e.frame >= qm(t) && (this.attack = null, this.crouching = !!t.crouching, this.enter(t.crouching ? `crouch` : `idle`));
    }
    integrate() {
      integrateFightBody(this, st, j);
    }
    onLand() {
      if (this.grounded = !0, this.state === `jump`) {
        let e = this.attack;
        this.attack = null, this.vx = 0, e && (!e.hasHit || e.blocked) ? this.startAttack(`landing`) : this.enter(`idle`);
      } else this.state === `hitstun` && (this.vx *= .5);
    }
    applyBlock(e, t) {
      this.attack = null, this.forceState(`blockstun`), this.stun = e.blockstun, this.vx = t * e.push * .75;
    }
    applyHit(e, t, n) {
      this.hp = Math.max(0, this.hp - t), this.attack = null, this.comboHits++, this.lastHitHeight = e.height, this.crouching = !1, this.hp <= 0 ? this.knockOut(n, 3.4, 6.5) : e.knockdown || this.airborne ? (this.forceState(`knockdown`), this.vx = n * (e.push + .8), this.vy = Math.max(e.launch, 4.2), this.downFrames = 0, this.grounded = !1) : (this.forceState(`hitstun`), this.stun = this.isBoss ? Math.max(2, Math.round(e.hitstun * .6)) : e.hitstun, this.vx = n * e.push * (this.isBoss ? .7 : 1));
    }
    knockOut(e, t, n) {
      this.hp = 0, this.attack = null, this.forceState(`ko`), this.vx = e * t, this.vy = n, this.grounded = !1, this.downFrames = 0;
    }
    stepPhysics() {
      this.integrate();
    }
  },
  Sh = {
    godi: {
      name: `COURTSIDE CREW`,
      channel: `PCCE RADIO`
    },
    troll: {
      name: `STUDENT DESK`,
      channel: `CAMPUS PRESS`
    }
  };
function Ch(e, t) {
  return e === `modi` || t === `rahul` ? {
    godi: e,
    troll: t
  } : t === `modi` || e === `rahul` ? {
    godi: t,
    troll: e
  } : {
    godi: e,
    troll: t
  };
}
var wh = {
  godi: `modi`,
  troll: `rahul`
};
function Th(e, t) {
  return wh = Ch(e, t), wh;
}
var fighterDisplayNames = {
    dhiraj: `DHIRAJ`,
    siddhant: `SIDDHANT`,
    shaurya: `SHAURYA`,
    hrushikesh: `HRUSHIKESH`,
    shishir: `SHISHIR`,
    taksh: `TAKSH`,
    akash: `AKASH`,
    rishi: `RISHI`,
    ayush: `AYUSH`,
    nikhil: `NIKHIL`,
    sarthak: `SARTHAK`,
    dhruv_singer: `DHRUV`,
    dwayne: `DWAYNE`,
    tushar: `TUSHAR`,
    aryan: `ARYAN`,
    abhishek: `ABHISHEK`,
    kenneth: `KENNETH`,
    hetav: `HETAV`,
    shade: `SHREEHARSH`,
    deepam_schoolboy: `Deepam SchoolBoy`,
    modi: `MITRAMAN`,
    rahul: `YATRA BOY`,
    didi: `DEEDEE`,
    trump: `TARIFF TAAU`,
    yogi: `DOZER DADA`,
    nitin: `TOLL MAN`,
    mbapu: `MBAPU`,
    ravi: `SUTTI BABU`,
    lalu: `RAIL RAJA`,
    amit: `GHAR MANTRI`,
    akhilesh: `CYCLE BHAIYA`,
    vijay: `MASS ANNA`,
    amitabh: `CROREPATI CHACHA`,
    samay: `CHECKMATE KID`,
    dhruv: `FACT BHAI`,
    ...Da(e => e.nameplate)
  },
  fighterShortNames = {
    dhiraj: `Dhiraj`,
    siddhant: `Siddhant`,
    shaurya: `Shaurya`,
    hrushikesh: `Hrushikesh`,
    shishir: `Shishir`,
    taksh: `Taksh`,
    akash: `Akash`,
    rishi: `Rishi`,
    ayush: `Ayush`,
    nikhil: `Nikhil`,
    sarthak: `Sarthak`,
    dhruv_singer: `Dhruv`,
    dwayne: `Dwayne`,
    tushar: `Tushar`,
    aryan: `Aryan`,
    abhishek: `Abhishek`,
    kenneth: `Kenneth`,
    hetav: `Hetav`,
    shade: `Shreeharsh`,
    deepam_schoolboy: `Deepam`,
    modi: `MitraMan ji`,
    rahul: `Yatra bhai`,
    didi: `Deedee ji`,
    trump: `Taau ji`,
    yogi: `Dada ji`,
    nitin: `Toll bhau`,
    mbapu: `Mbapu ji`,
    ravi: `Babu ji`,
    lalu: `Raja ji`,
    amit: `Ghar Mantri ji`,
    akhilesh: `Bhaiya ji`,
    vijay: `Anna`,
    amitabh: `Chacha ji`,
    samay: `Kid bhai`,
    dhruv: `Fact bhai`,
    ...Da(e => e.nick)
  },
  Oh = (e, t) => e[Math.min(e.length - 1, Math.floor(t() * e.length))],
  kh = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => t[n] ?? ``),
  Ah = e => wh.godi === e ? `godi` : `troll`,
  jh = e => e === `godi` ? `troll` : `godi`,
  Mh = e => wh.godi === e ? wh.troll : wh.godi;
function Nh(e, t, n, r, i) {
  let a = {
    ticker: r,
    priority: i
  };
  return a[e] = t, a[jh(e)] = n, a;
}
var Ph = {
    godi: [`{AN} lands {M}!`, `That one woke up the whole courtyard!`, `Straight out of the sports-day highlight reel.`],
    troll: [`{AN} put {M} on the syllabus!`, `Camera club, tell me you got that!`, `That replay is going in the fest reel.`]
  },
  Fh = {
    godi: [`{DN} is still on their feet!`, `Plenty of time left on the board.`, `The front row felt that one.`],
    troll: [`{DN} did not revise for that!`, `No extra time on this practical.`, `Save that replay for the group chat.`]
  },
  Ih = [`MATCH UPDATE: {A} lands {M}.`, `HIGHLIGHT REEL: {M} by {A}.`, `The courtyard erupts after {A}'s {M}.`],
  Lh = [`CANTEEN WATCH: Last batch of samosas just dropped.`, `LAB UPDATE: Group project due at midnight. Yes, tonight.`, `CAMPUS FEST: Sound check by the courtyard.`, `LIBRARY DESK: Quiet zone starts indoors, thankfully.`, `SPORTS CLUB: Replay booth open after the match.`, `ATTENDANCE: The front row is present and very loud.`, `CAMPUS RADIO: Taking song requests between rounds.`];
function zh(e, t = Math.random) {
  switch (e.kind) {
    case `roundStart`:
      return {
        godi: e.final ? `FINAL ROUND! The courtyard is on its feet!` : `Round ${e.round}! ${fighterShortNames[wh.godi]} is READY!`,
        troll: e.final ? `Final round. Save me a canteen seat!` : `Round ${e.round}! ${fighterShortNames[wh.troll]} warming up!`,
        ticker: e.final ? `COURTYARD COURT: The deciding round is underway.` : `COURTYARD COURT: Round ${e.round} is underway.`,
        priority: !0
      };
    case `hit`:
      {
        let n = {
            A: fighterDisplayNames[e.attacker],
            D: fighterDisplayNames[Mh(e.attacker)],
            AN: fighterShortNames[e.attacker],
            DN: fighterShortNames[Mh(e.attacker)],
            M: e.move.replace(/!$/, ``),
            DIR: t() < .5 ? `jumps` : `crashes`,
            N: String(100 + Math.floor(t() * 900))
          },
          r = Ah(e.attacker),
          i = e.knockdown || t() < .35 ? kh(Oh(Ih, t), n) : void 0;
        return Nh(r, kh(Oh(Ph[r], t), n), kh(Oh(Fh[jh(r)], t), n), i, e.knockdown);
      }
    case `block`:
      return Nh(Ah(Mh(e.attacker)), Oh([`BLOCKED! Textbook defence!`, `Straight out of the sports club playbook!`, `Not today, bro. BLOCKED.`], t), void 0, void 0, !1);
    case `super`:
      {
        let t = Ah(e.caster),
          n = superCommentary[e.caster] ?? {hype: e.superName, spin: `That lit up the courtyard!`, ticker: ``};
        return Nh(t, n.hype, n.spin, `SUPER SPOTLIGHT: ${e.superName}! ${n.ticker}`, !0);
      }
    case `ko`:
      {
        if (e.timeUp || !e.winner) return {
          godi: `Time up! ${fighterShortNames[wh.godi]} made it to the final bell!`,
          troll: `Final bell! Check the scoreboard.`,
          ticker: `FINAL BELL: Time is up in the courtyard.`,
          priority: !0
        };
        let t = Ah(e.winner);
        return Nh(t, {
          godi: `K.O.! The courtyard goes wild!`,
          troll: `K.O.! Get that in the fest reel!`
        }[t], {
          godi: `That one goes on the highlight reel.`,
          troll: `The back row is calling for a rematch!`
        }[jh(t)], `SCOREBOARD: ${fighterDisplayNames[e.winner]} wins by K.O.`, !0);
      }
    case `roundWin`:
      return {
        ticker: e.perfect ? `PERFECT ROUND for ${fighterDisplayNames[e.winner]}! Not a single hit taken.` : `${fighterDisplayNames[e.winner]} takes the round. The sports club is keeping score.`,
        priority: !0
      };
    case `cow`:
      return {
        godi: `Cow on stage! Fight paused for safety!`,
        troll: `Bro the cow has better timing than both of them`,
        ticker: `COURTYARD NOTICE: Surprise guest on the court.`,
        priority: !0
      };
    case `cowGone`:
      return {
        godi: `Cow has left the stage! Resume!`,
        troll: `Cow left. Fight is back on, chat!`,
        priority: !0
      };
    case `chai`:
      return Nh(Ah(e.kicker), `Canteen timeout! We lost a cup of chai.`, `${fighterDisplayNames[e.kicker]} kicked the chai bhaiya's cup! Shame!`, `CANTEEN WATCH: ${fighterDisplayNames[e.kicker]} owes the stall a chai.`, !0);
    case `bored`:
      return {
        godi: `Even the lab demo had more action!`,
        troll: `The front row has moved on to samosas 💀`,
        ticker: Oh([`CAMPUS LIVE: The media club is between highlights`, `Samosa sales spike as fight stalls`, `Camera club opens the selfie booth`], t),
        priority: !0
      };
    case `comeback`:
      {
        let t = Ah(e.leader);
        return Nh(t, {
          godi: `Comeback! ${fighterDisplayNames[e.leader]} wave is back!`,
          troll: `Comeback arc loading... ${fighterShortNames[e.leader]} era!`
        }[t], void 0, void 0, !1);
      }
  }
}
var superCommentary = {
    dhiraj: { hype: `KNOCKOUT ROUND!`, spin: `Ek, do, teen... good night!`, ticker: `Campus Desk: a boxing ring has appeared at PCCE Goa. Nobody signed for it.` },
    siddhant: { hype: `DEMO DAY KEYNOTE!`, spin: `The live demo worked. First try.`, ticker: `Campus Desk: GDG and the Claude Builder Club booked the same stage.` },
    shaurya: { hype: `MERE PAAS CLAUDE PRO MAX HAI!`, spin: `Prompt sent.`, ticker: `Team Terminal: Shaurya hit Enter before anyone could close the lid.` },
    hrushikesh: { hype: `COMPLAINT ESCALATION!`, spin: `He skipped straight to the principal.`, ticker: `Campus Desk: the complaint has reached the principal’s office.` },
    shishir: { hype: `DUMBBELL THROW!`, spin: `That counts as a rep.`, ticker: `The campus gym is missing a 50 kg dumbbell.` },
    taksh: { hype: `POSTER DUNK!`, spin: `He bit on the fake.`, ticker: `Campus Hoops: Taksh takes it all the way to the rim.` },
    akash: { hype: `BOWLED OVER!`, spin: `There go the bails!`, ticker: `Campus XI: Akash loses his wicket and his temper.` },
    rishi: { hype: `LITTI CHOKHA EXPRESS!`, spin: `He’s still plating it.`, ticker: `Canteen counter: order 001 is ready.` },
    ayush: { hype: `TRUST ME BRO!`, spin: `He snoozed the deadline again.`, ticker: `Campus portal update: the late submissions are coming down fast.` },
    nikhil: { hype: `CANTEEN CHAOS!`, spin: `He actually finished the chai first.`, ticker: `Chai Club turns the courtyard into an express canteen.` },
    sarthak: { hype: `THE 800 IS ON THE COURT!`, spin: `That is one way to catch a ride.`, ticker: `Sarthak brings a Maruti 800 to the campus clash.` },
    dhruv_singer: {
      hype: `HIGH NOTE ENCORE!`,
      spin: `That last note really carried.`,
      ticker: `Dhruv brings a concert to the arena.`
    },
    dwayne: {
      hype: `HACK ATTACK!`,
      spin: `Check your phone!`,
      ticker: `Dwayne hits Enter. Whose arcade wallet just buzzed?`
    },
    tushar: {
      hype: `JOSHUA ATTACK!`,
      spin: `That call really carried.`,
      ticker: `Tushar turns two JOSHUA shouts into comic-book knockback.`
    },
    aryan: { hype: `PLACEMENT DAY!`, spin: `Did he take the whole bundle?`, ticker: `Campus Clash fiction: Aryan’s imaginary ₹12 crore offer is in.` },
    abhishek: {
      hype: `AMBASSADOR KE SAMNE! Goodies sabke liye!`,
      spin: `That is one generous delegation.`,
      ticker: `Abhishek turns the arena into a gift reception.`
    },
    kenneth: {
      hype: `DRONE SWARM! Five quadcopters in formation!`,
      spin: `That is a whole sky full of trouble.`,
      ticker: `Kenneth brings the swarm to the arena.`
    },
    hetav: {
      hype: `LATEST TECH NEWS!`,
      spin: `Who cut the Wi-Fi?`,
      ticker: `PCCE Press reports a campus Wi-Fi outage.`
    },
    shade: {
      hype: `ECLIPSE BREAK!`,
      spin: `Which one is the real Shreeharsh?`,
      ticker: `Shreeharsh leaves a trail of blue and violet across the arena.`
    },
    deepam_schoolboy: {
      hype: `BOOK BARRAGE! Class is in session!`,
      spin: `That is one way to hit the books.`,
      ticker: `Three books fly across the arena.`
    },
    modi: {
      hype: `MITRA CHAKRA! Goosebumps, mitron!`,
      spin: `Bro brought a pizza cutter to a fight 💀`,
      ticker: `Seismologists alarmed`
    },
    rahul: {
      hype: `ALOO SE SONA! The machine actually works!`,
      spin: `Potato in, gold out?! Auditors are investigating!`,
      ticker: `Aloo prices hit all-time high`
    },
    didi: {
      hype: `HUMBA HUMBA! Jadu hobe, full power!`,
      spin: `Jadu?! Call the referee!`,
      ticker: `Frog population of Delhi rises by one`
    },
    trump: {
      hype: `TARIFF TSUNAMI! The best tariff, everybody says so!`,
      spin: `He just taxed a punch at 50%?!`,
      ticker: `Kursi Index crashes as crates rain on Sansad`
    },
    yogi: {
      hype: `DOZER KA DHAMAKA! Laser eyes, full power!`,
      spin: `Bro parked a bulldozer on the opponent 💀`,
      ticker: `Bulldozer seen leaving Sansad, no number plate`
    },
    nitin: {
      hype: `GADDHA BLAST! Ganna to E20, matchstick, cool walk!`,
      spin: `Bro walked away from the fire like a movie hero 💀`,
      ticker: `Pothole on Desi Sadak catches fire, repair tender floated`
    },
    ravi: {
      hype: `TIME IS MONEY! Sikke bhi uske fan hain!`,
      spin: `Bro froze time and got chased by his own coins 💀`,
      ticker: `Clock towers across India run backwards as a coin dragon is spotted`
    },
    lalu: {
      hype: `RAIL RAJA EXPRESS! Superfast, no waiting list!`,
      spin: `Bro got hit by the 3:15 express 💀`,
      ticker: `Railways announce a new non-stop service through Sansad`
    },
    amit: {
      hype: `SHAH-MAAT! "Kya baat kar rahe ho aap" — har shabd ek ghoonsa!`,
      spin: `Bro went full aggressive and the words started hitting harder than fists 💀`,
      ticker: `Opponent's own fans pledge "jaan de denge" — for the other side`
    },
    akhilesh: {
      hype: `CYCLE RALLY! Ghanti baji aur poori rally nikal padi!`,
      spin: `Bro got run over by a rally with no riders 💀`,
      ticker: `Traffic advisory: cycle rally passing through Sansad, opponents advised to move`
    },
    vijay: {
      hype: `MASS ENTRY! Ek entry, ek punch, picture khatam!`,
      spin: `Bro got punched through the title card before the opening credits 💀`,
      ticker: `Housefull at Sansad: opponent exits through the screen`
    },
    amitabh: {
      hype: `CRORE KA SAWAAL! Answer locked, board on fire, jackpot!`,
      spin: `Bro answered one quiz question and got roasted by the scoreboard 💀`,
      ticker: `Quiz board catches fire in Sansad; host seen patting out his own shawl`
    },
    samay: {
      hype: `NANAJI AA GAYE! Patthar fail, ghoda pass!`,
      spin: `Bro threw three stones and then called his grandpa 💀`,
      ticker: `Giant glowing knight lands in Sansad; witnesses report an old man on a cloud`
    },
    dhruv: {
      hype: `DOOMSCROLL! Mood nahi tha, phir bhi scroll kar ke uda diya!`,
      spin: `Bro procrastinated so hard the opponent got scrolled away 💀`,
      ticker: `Fight postponed to "kal"; opponent last seen as the next reel`
    },
    mbapu: {
      hype: `MANCH CHHODO! Shanti wheel spinning at lightspeed!`,
      spin: `Bro got gift-wrapped and thrown off the stage 💀`,
      ticker: `Shanti Index hits a record high across the stage`
    },
    ...Da(e => e.superLines)
  },
  Vh = {
    dhiraj: [`Ghanti baj gayi, bhai.`, `Ek round aur?`],
    siddhant: [`Slides are in the group.`, `Go build something.`],
    shaurya: [`Prompt complete.`, `Should I start a new chat?`],
    hrushikesh: [`I CC’d the principal.`, `No further action needed.`],
    shishir: [`Personal best.`, `Spot me next time?`],
    taksh: [`Count it.`, `That’s going on the highlight reel.`],
    akash: [`How’s that for a return?`, `Same time at nets tomorrow?`],
    rishi: [`Parcel bhi bana doon?`, `Next order, please.`],
    ayush: [`The upload was nearly done.`, `I thought it was due tomorrow.`],
    nikhil: [`We were between tea breaks.`, `Time for another cutting chai.`],
    sarthak: [`I was waiting for the crossing.`, `Rematch after parking.`],
    dhruv_singer: [`The mic still works.`, `One more verse.`],
    dwayne: [`Fake terminal, real scoreboard.`, `Time for another round.`],
    tushar: [`That call went to voicemail.`, `Must be a bad line.`],
    aryan: [`Offer accepted.`, `Does that count as a signing bonus?`],
    abhishek: [`Next time, gift receipt bhi lana.`, `That one was not on the guest list.`],
    kenneth: [`Back to the hangar.`, `We will be back in the air.`],
    hetav: [`Battery saver kicked in.`, `The patch will fix this.`],
    shade: [`Too bright in here.`, `Give me one more round.`],
    deepam_schoolboy: [`Time to hit the books again.`, `I left that chapter at home.`],
    modi: [`"Yeh sab pichhle 70 saal ki galti hai." — MitraMan camp`, `"Opposition ki saazish thi." — MitraMan camp`, `"Hum aatmanirbhar haar se seekhenge." — MitraMan camp`],
    rahul: [`"Scoreboard hack ho gaya tha." — Yatra Boy camp`, `"Introspection committee banayi jayegi." — Yatra Boy camp`, `"Main yatra se aur strong waapas aaunga." — Yatra Boy camp`],
    didi: [`"Sab referee ki chaal hai!" — Deedee camp`, `"Kal se dharna shuru. Ladai abhi baaki hai!" — Deedee camp`, `"Jadu ka recount hoga!" — Deedee camp`],
    trump: [`"The fight was rigged. Very unfair!" — Taau camp`, `"Fake news! We actually won. Hugely." — Taau camp`, `"Tariffs on the referee, effective immediately." — Taau camp`],
    yogi: [`"Bulldozer ka diesel khatam ho gaya tha." — Dozer Dada camp`, `"Yeh haar nahi, lunch break tha." — Dozer Dada camp`, `"Kal subah 5 baje se double shift." — Dozer Dada camp`],
    nitin: [`"Road under construction tha, isliye haare." — Toll Man camp`, `"Agli baar 6-lane expressway pe ladenge." — Toll Man camp`, `"Toll naka pe traffic tha." — Toll Man camp`],
    ravi: [`"Main late nahi, bas thoda jaldi haar gaya." — Babu camp`, `"Shooting chal rahi thi, retake hoga." — Babu camp`, `"Interval hua hai, climax abhi aayega." — Babu camp`],
    lalu: [`"Signal laal tha, isliye ruk gaye." — Raja camp`, `"Gaadi late thi, haar nahi." — Raja camp`, `"Agli baar superfast se aayenge." — Raja camp`],
    amit: [`"Yeh haar nahi, agli chaal ki taiyaari hai." — Ghar Mantri camp`, `"Booth-wise review ke baad baat karenge." — Ghar Mantri camp`, `"Pyaade aage gaye, raja abhi baaki hai." — Ghar Mantri camp`],
    dhruv: [`"Part 2 mein poora sach aayega." — Fact Bhai camp`, `"Algorithm ne reach kam kar di." — Fact Bhai camp`, `"Sources description mein hain, doston." — Fact Bhai camp`],
    akhilesh: [`"Cycle puncture thi, warna jeet pakki thi." — Cycle Bhaiya camp`, `"Chain utar gayi thi, agle round mein dekhna." — Cycle Bhaiya camp`, `"Hawa kam thi, hausla nahi." — Cycle Bhaiya camp`],
    vijay: [`"Yeh sirf interval tha, climax baaki hai." — Mass Anna camp`, `"Sequel mein hisaab barabar hoga." — Mass Anna camp`, `"Stunt double chhutti pe tha." — Mass Anna camp`],
    amitabh: [`"Galat option lock ho gaya tha." — Crorepati Chacha camp`, `"Lifeline bachaa ke rakhi thi, agle round ke liye." — Crorepati Chacha camp`, `"Shawl mein aag lagi thi, dhyaan bhatak gaya." — Crorepati Chacha camp`],
    samay: [`"Engine ne galat move bataya tha." — Checkmate Kid camp`, `"Time pressure tha, blitz tha bhai." — Checkmate Kid camp`, `"Nanaji aaj nahi aaye, warna..." — Checkmate Kid camp`],
    mbapu: [`"Shanti kamzori nahi, strategy hai." — Mbapu camp`, `"Main sirf aapka sabar dekh raha tha." — Mbapu camp`, `"Aaj ka sabak poora hua." — Mbapu camp`],
    ...Da(e => e.excuses)
  };
function Hh(e, t, n, r = Math.random) {
  let i = Math.max(...n),
    a = Math.min(...n),
    o = i - a >= 2,
    s = {
      modi: `MITRAMAN SWEEPS SANSAD!`,
      rahul: `YATRA BOY WALKS TO VICTORY!`,
      didi: `DEEDEE STORMS DELHI!`,
      trump: `TARIFF TAAU TAXES SANSAD!`,
      yogi: `DOZER DADA FLATTENS SANSAD!`,
      nitin: `TOLL MAN PAVES OVER SANSAD!`,
      mbapu: `MBAPU CALMS THE SANSAD!`,
      dhiraj: `DHIRAJ BY KNOCKOUT!`,
      siddhant: `SIDDHANT SHIPS IT!`,
      shaurya: `SHAURYA HITS ENTER!`,
      hrushikesh: `HRUSHIKESH CLOSES THE CASE!`,
      shishir: `SHISHIR SETS A PERSONAL BEST!`,
      taksh: `TAKSH THROWS IT DOWN!`,
      akash: `AKASH SENDS THE BAT FLYING!`,
      rishi: `RISHI SENDS THE CANTEEN SPECIAL!`,
      ayush: `AYUSH SUBMITS AT THE LAST SECOND!`,
      nikhil: `NIKHIL CLEARS THE CANTEEN!`,
      sarthak: `SARTHAK SHIFTS INTO TOP GEAR!`,
      dhruv_singer: `DHRUV TAKES THE STAGE!`,
      dwayne: `DWAYNE OPENS THE MATCH LEDGER!`,
      tushar: `TUSHAR IS ON THE LINE!`,
      aryan: `ARYAN ACCEPTS THE OFFER!`,
      abhishek: `ABHISHEK DELIVERS IN STYLE!`,
      kenneth: `KENNETH TAKES THE SKY!`,
      hetav: `HETAV MAKES HEADLINES!`,
      shade: `SHREEHARSH RULES THE NIGHT!`,
      deepam_schoolboy: `DEEPAM EARNS TOP MARKS!`,
      ravi: `SUTTI BABU STEALS THE SHOW!`,
      lalu: `RAIL RAJA RUNS OVER SANSAD!`,
      amit: `GHAR MANTRI CHECKMATES SANSAD!`,
      akhilesh: `CYCLE BHAIYA RIDES OVER SANSAD!`,
      vijay: `MASS ANNA GOES HOUSEFULL IN SANSAD!`,
      amitabh: `CROREPATI CHACHA WINS THE JACKPOT!`,
      samay: `CHECKMATE KID CHECKMATES SANSAD!`,
      dhruv: `FACT BHAI EXPLAINS SANSAD AWAY!`,
      ...Da(e => e.headlines.big)
    },
    c = {
      modi: `MITRAMAN SCRAPES THROUGH!`,
      rahul: `YATRA BOY WINS THRILLER!`,
      didi: `DEEDEE SITS ON VICTORY!`,
      trump: `TARIFF TAAU CLOSES THE DEAL!`,
      yogi: `DOZER DADA WINS BY A WHISKER!`,
      nitin: `TOLL MAN WINS IN THE FAST LANE!`,
      mbapu: `MBAPU WINS WITH SABAR & SHANTI!`,
      dhiraj: `DHIRAJ WINS ON POINTS!`,
      siddhant: `SIDDHANT WINS IN THE Q&A!`,
      shaurya: `SHAURYA WINS ON THE LAST PROMPT!`,
      hrushikesh: `HRUSHIKESH FILES THE FINAL APPEAL!`,
      shishir: `SHISHIR CUTS IT CLOSE!`,
      taksh: `TAKSH BEATS THE BUZZER!`,
      akash: `AKASH WINS ON THE LAST BALL!`,
      rishi: `RISHI CLEARS THE COUNTER!`,
      ayush: `AYUSH WINS AFTER THREE EXTENSIONS!`,
      nikhil: `NIKHIL WINS AT LAST ORDERS!`,
      sarthak: `SARTHAK PARKS IT AT THE FINAL BELL!`,
      dhruv_singer: `DHRUV WINS WITH THE ENCORE!`,
      dwayne: `DWAYNE CLOSES THE LAPTOP!`,
      tushar: `TUSHAR ENDS THE CALL!`,
      aryan: `ARYAN WINS THE FINAL ROUND!`,
      abhishek: `ABHISHEK WINS AT THE RECEPTION!`,
      kenneth: `KENNETH CLEARED FOR VICTORY!`,
      hetav: `HETAV WINS THE NEWS CYCLE!`,
      shade: `SHREEHARSH WINS AT MIDNIGHT!`,
      deepam_schoolboy: `DEEPAM WINS AT THE FINAL BELL!`,
      ravi: `SUTTI BABU WINS IN THE LAST REEL!`,
      lalu: `RAIL RAJA ARRIVES JUST IN TIME!`,
      amit: `GHAR MANTRI WINS BY ONE BOOTH!`,
      akhilesh: `CYCLE BHAIYA WINS BY A WHEEL!`,
      vijay: `MASS ANNA WINS IN THE CLIMAX!`,
      amitabh: `CROREPATI CHACHA WINS ON THE LAST QUESTION!`,
      samay: `CHECKMATE KID WINS ON THE CLOCK!`,
      dhruv: `FACT BHAI WINS ON THE LAST SLIDE!`,
      ...Da(e => e.headlines.close)
    };
  return {
    masthead: `THE CAMPUS CHRONICLE`,
    headline: o ? s[e] : c[e],
    sub: o ? `LANDSLIDE ${i}–${a} · Courtyard crowd on its feet` : `NAIL-BITER ${i}–${a} · Decided at the final bell`,
    excuse: Oh(Vh[t], r)
  };
}
var Uh = {
  dhiraj: [`Chal, shuru karein?`, `Ring mein milte hain.`],
  siddhant: [`Badges on, laptops open.`, `Any questions so far?`],
  shaurya: [`Mere paas Claude Pro Max hai.`, `Give me one prompt.`],
  hrushikesh: [`I’d like to file a complaint.`, `Do you have the HOD’s number?`],
  shishir: [`Just one rep.`, `Okay. Ready.`],
  taksh: [`You guarding me?`, `First to eleven?`],
  akash: [`One ball. Your best.`, `Bowl when you’re ready.`],
  rishi: [`Aaj ka special? Litti chokha.`, `Ghee extra?`],
  ayush: [`Trust me bro, I’ll complete the work.`, `Just five more minutes.`],
  nikhil: [`Chai before everything.`, `The kettle is on.`],
  sarthak: [`Seat belt on?`, `Ready to roll.`],
  dhruv_singer: [`Mic ready.`, `Mic check.`],
  dwayne: [`Terminal ready.`, `Poori duniya ko hack kar dunga!`],
  tushar: [`Phone ready.`, `Hello? Joshua?`],
  aryan: [`From mock tests to placement day.`, `The offer letter came in.`],
  abhishek: [`Sabko goodies milenge.`, `Ambassador ke samne, zara tameez se!`],
  kenneth: [`Clear for takeoff.`, `Bring on the swarm.`],
  hetav: [`Did you get the notification?`, `Refresh the page.`],
  shade: [`Lights out.`, `Your time is up.`],
  deepam_schoolboy: [`Ready for a pop quiz?`, `Class is in session!`],
  modi: [`Mitron, main intezaar kar raha hoon!`, `Itna time toh notebandi mein bhi nahi laga!`, `Aao, lamba bhashan sunte hain!`],
  rahul: [`Ruko mat, attack karo!`, `Main toh yatra pe nikal jaaunga!`, `Fatafat, fatafat... kab?`],
  didi: [`Dharna hobe! Kab ladega?`, `Ami tomake chharbo na!`, `Aao, poora maidan dekhega!`],
  trump: [`Very slow. Sad!`, `Deal off! Unless you fight.`, `I have the best punches. Tremendous!`],
  yogi: [`Bulldozer ka engine garam ho raha hai!`, `Hard hat pehen lo, kaam shuru!`, `Aao, site pe milte hain!`],
  nitin: [`Highway khaali hai, aao!`, `Itna slow? Speed breaker ho kya?`, `Toll bharo, phir ladna!`],
  ravi: [`Jaldi aao, late mat karo!`, `Home from work chalo!`, `Step dekho, step!`],
  lalu: [`Gaadi chhoot jayegi, jaldi aao!`, `Kulhad wali chai piyoge?`, `Yatrigan, dhyan dein!`],
  amit: [`Chronology samjho, phir aao!`, `Main chaal sochta hoon, tum bas chalte raho.`, `Har booth pe mera pyaada hai!`],
  dhruv: [`Doston, isko dhyaan se samjhiye!`, `Source kya hai? Batao!`, `Video poora dekhna, skip mat karna!`],
  akhilesh: [`Ghanti baj gayi, raasta do!`, `Pedal maaro, bahaane nahi!`, `Hawa nikal gayi kya?`],
  vijay: [`Entry abhi baaki hai, nanba!`, `Yeh trailer tha, picture baaki hai!`, `Seeti bajao, show shuru!`],
  amitabh: [`Ghadi chal rahi hai... tick, tick, tick!`, `Lifeline chahiye? Mil jaayegi.`, `Hot seat thanda ho raha hai, aaiye!`],
  samay: [`Tera move, bhai. Clock chal rahi hai.`, `Itna sochoge toh flag gir jaayega!`, `Chal, blitz khelte hain!`],
  mbapu: [`Shanti rakho... par defense bhi seekho!`, `Sabar se bada koi hathiyar nahi.`, `Gehri saans lo, phir haaro!`],
  ...Da(e => e.taunts)
};
function Wh(e, t = Math.random) {
  return Oh(Uh[e], t);
}
var Gh = [`Chai! Chai!`, `Garam chai!`, `Cutting chai, ₹10!`, `Chai le lo, chai!`],
  Kh = [`Arre! Mera cup!`, `Oye! Chai gira di!`, `Paise kaun dega?!`];
function qh(e, t = .7, n = 0) {
  return new E({
    color: e,
    roughness: t,
    metalness: n
  });
}
function Jh(e, t, n, r = 0, i = 0, a = 0) {
  let o = new C(e, t);
  return o.position.set(r, i, a), o.castShadow = !0, n.add(o), o;
}
var Yh = null;
function Xh() {
  if (Yh) return Yh;
  if (typeof document > `u`) return null;
  let e = document.createElement(`canvas`);
  e.width = 128, e.height = 128;
  let t = e.getContext(`2d`);
  if (!t) return null;
  t.fillStyle = `#18181a`, t.fillRect(0, 0, 128, 128), t.strokeStyle = `#e8e6e0`, t.lineWidth = 2;
  for (let [e, n] of [[20, 22], [84, 20], [52, 60], [18, 98], [90, 92]]) t.beginPath(), t.ellipse(e - 5, n, 5, 3, -.5, 0, Math.PI * 2), t.ellipse(e + 5, n, 5, 3, .5, 0, Math.PI * 2), t.moveTo(e, n + 1), t.lineTo(e - 3, n + 9), t.moveTo(e, n + 1), t.lineTo(e + 3, n + 9), t.stroke();
  let n = new fe(e);
  return n.colorSpace = Le, n.wrapS = n.wrapT = ke, n.repeat.set(3, 3), n.userData.shared = !0, Yh = n, n;
}
function Zh(e) {
  e.traverse(e => e.geometry?.dispose());
}
function Qh(e, t, n, r) {
  let i = new x();
  return i.position.set(t, n, r), e.add(i), i;
}
function $h() {
  let e = new x(),
    t = new E({
      color: 15267071,
      transparent: !0,
      opacity: .55,
      roughness: .1
    });
  return Jh(new D(.035, .026, .075, 14, 1, !0), t, e, 0, .037, 0), Jh(new ge(.032, 14), qh(10510634, .4), e, 0, .06, 0).rotation.x = -Math.PI / 2, Jh(new D(.03, .026, .05, 14), qh(12088115, .5), e, 0, .03, 0), e;
}
function eg(e) {
  let t = Math.abs(e);
  return t <= 7.75 ? 0 : t < 8.05 ? -.075 : Math.min(4, Math.floor((t - 8.05) / .9)) * .45 - .075;
}
var tg = class {
  constructor(e, t = Math.random) {
    k(this, `scene`, void 0), k(this, `rng`, void 0), k(this, `root`, new x()), k(this, `body`, void 0), k(this, `head`, void 0), k(this, `legs`, void 0), k(this, `arms`, void 0), k(this, `elbows`, void 0), k(this, `cupHand`, void 0), k(this, `cup`, void 0), k(this, `steam`, []), k(this, `flying`, []), k(this, `x`, -9), k(this, `dir`, 1), k(this, `stopAt`, void 0), k(this, `stopTimer`, 0), k(this, `upsetTimer`, 0), k(this, `newCupTimer`, 0), k(this, `walkPhase`, 0), k(this, `yaw`, Math.PI / 2), k(this, `z`, -2.9), k(this, `tmp`, new O()), this.scene = e, this.rng = t, e.add(this.root);
    let n = qh(10709829, .55),
      r = Xh(),
      i = new E({
        color: r ? 16777215 : 1710620,
        map: r,
        roughness: .75
      }),
      a = qh(2764602, .85),
      o = qh(920330, .55),
      s = qh(11735594, .6);
    this.body = Qh(this.root, 0, .82, 0);
    let c = e => {
      let t = Qh(this.body, e * .09, 0, 0);
      return Jh(new Je(.075, .6, 4, 10), a, t, 0, -.38, 0), Jh(new T(.09, .05, .2), qh(4860952, .6), t, 0, -.79, .04), t;
    };
    this.legs = [c(1), c(-1)], Jh(new Je(.17, .42, 6, 14), i, this.body, 0, .32, 0);
    for (let e of [1, -1]) Jh(new T(.09, .03, .12), i, this.body, e * .07, .66, .06).rotation.set(.5, 0, e * .5);
    Jh(new pe(.075, .006, 4, 20, Math.PI), qh(14212580, .2, .9), this.body, 0, .62, .12).rotation.set(-.4, 0, Math.PI), Jh(new ue(.018), qh(14212580, .2, .9), this.body, 0, .535, .16), this.head = Qh(this.body, 0, .78, 0), Jh(new w(.12, 18, 14), n, this.head, 0, 0, 0), Jh(new w(.14, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2.6), o, this.head, 0, .04, -.025).scale.set(1.1, 1.25, 1.05);
    let l = Jh(new T(.17, .05, .04), o, this.head, .03, .085, .1);
    l.rotation.z = -.3;
    for (let e of [1, -1]) {
      let t = Jh(new T(.04, .2, .12), o, this.head, e * .125, -.05, -.04);
      t.rotation.z = e * .12;
      let n = Jh(new T(.04, .07, .08), s, this.head, e * .13, -.18, -.03);
      n.rotation.z = e * .15;
    }
    Jh(new T(.22, .18, .05), o, this.head, 0, -.06, -.12);
    let u = Jh(new Je(.016, .085, 4, 8), o, this.head, 0, -.04, .115);
    u.rotation.z = Math.PI / 2, Jh(new w(.018, 8, 6), o, this.head, 0, -.095, .1).scale.set(1, 1.4, .7);
    let d = qh(13222576, .3, .8),
      f = new E({
        color: 15913274,
        roughness: .1,
        metalness: .1,
        transparent: !0,
        opacity: .75
      });
    for (let e of [1, -1]) {
      Jh(new ge(.048, 16), f, this.head, e * .047, .012, .118).scale.set(1.15, .85, 1), Jh(new pe(.049, .005, 4, 18), d, this.head, e * .047, .012, .118).scale.set(1.15, .85, 1);
      let t = Jh(new T(.006, .006, .12), d, this.head, e * .11, .02, .06);
      t.rotation.y = e * .15;
    }
    Jh(new T(.03, .006, .006), d, this.head, 0, .03, .12);
    let p = e => {
        let t = Qh(this.body, e * .21, .58, 0);
        Jh(new Je(.05, .22, 4, 8), i, t, 0, -.13, 0), Jh(new D(.058, .058, .05, 12), i, t, 0, -.25, 0);
        let r = Qh(t, 0, -.28, 0);
        return Jh(new Je(.042, .2, 4, 8), n, r, 0, -.12, 0), Jh(new w(.045, 10, 8), n, r, 0, -.26, 0), [t, r];
      },
      [m, h] = p(1),
      [g, _] = p(-1);
    this.arms = [m, g], this.elbows = [h, _];
    let v = Qh(h, 0, -.38, 0),
      y = qh(13159634, .25, .85);
    Jh(new D(.075, .09, .16, 18), y, v, 0, 0, 0), Jh(new w(.06, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), y, v, 0, .08, 0);
    let b = Jh(new D(.012, .02, .14, 8), y, v, 0, .03, .1);
    b.rotation.x = .9;
    let ee = Jh(new pe(.06, .008, 6, 16, Math.PI), y, v, 0, .12, 0);
    ee.rotation.y = Math.PI / 2;
    for (let e = 0; e < 3; e++) {
      let e = new Ce(new ze({
        color: 16777215,
        transparent: !0,
        opacity: .25,
        depthWrite: !1
      }));
      e.scale.setScalar(.08), v.add(e), this.steam.push(e);
    }
    this.cupHand = Qh(_, 0, -.3, .02), this.cup = $h(), this.cupHand.add(this.cup), this.stopAt = this.pickStop(), this.root.position.set(this.x, eg(this.x), this.z);
  }
  pickStop() {
    return -7 + this.rng() * 14;
  }
  get hasCup() {
    return this.cup !== null && this.upsetTimer <= 0;
  }
  get posX() {
    return this.x;
  }
  headWorld(e) {
    return this.head.getWorldPosition(e);
  }
  tryKnock(e, t) {
    if (!this.hasCup || Math.abs(e - this.x) > 1.25) return !1;
    let n = this.cup;
    return n.getWorldPosition(this.tmp), this.cupHand.remove(n), this.scene.add(n), n.position.copy(this.tmp), this.flying.push({
      obj: n,
      vel: new O(t * (2.5 + this.rng() * 1.5), 3.2 + this.rng(), 1.2 + this.rng()),
      spin: new O(8 + this.rng() * 6, this.rng() * 4, 6 + this.rng() * 6),
      life: 4,
      bounced: !1
    }), this.cup = null, this.upsetTimer = 2.2, this.newCupTimer = 3.5, this.stopTimer = 0, !0;
  }
  flyingCupPos(e) {
    let t = this.flying[0];
    return !t || t.bounced ? null : e.copy(t.obj.position);
  }
  upsetLine() {
    return Kh[Math.floor(this.rng() * Kh.length)];
  }
  update(e, t) {
    let n = {},
      r = !1;
    this.upsetTimer > 0 ? this.upsetTimer -= e : this.stopTimer > 0 ? this.stopTimer -= e : (r = !0, this.x += this.dir * .85 * e, (this.dir > 0 && this.x >= this.stopAt && this.x - .85 * e < this.stopAt || this.dir < 0 && this.x <= this.stopAt && this.x + .85 * e > this.stopAt) && (this.stopTimer = 2.4, n.shout = Gh[Math.floor(this.rng() * Gh.length)], this.stopAt = this.pickStop()), Math.abs(this.x) > 9.2 && (this.dir = this.x > 0 ? -1 : 1, this.x = Math.sign(this.x) * 9.2)), this.newCupTimer > 0 && (this.newCupTimer -= e, this.newCupTimer <= 0 && !this.cup && (this.cup = $h(), this.cupHand.add(this.cup)));
    let i = eg(this.x);
    this.root.position.x = this.x, this.root.position.y += (i - this.root.position.y) * Math.min(1, e * 10), this.root.position.z = this.z;
    let a = r ? this.dir > 0 ? Math.PI / 2 : -Math.PI / 2 : 0;
    this.yaw += (a - this.yaw) * Math.min(1, e * 6), this.root.rotation.y = this.yaw, r && (this.walkPhase += e * 7);
    let o = r ? Math.sin(this.walkPhase) : 0;
    this.legs[0].rotation.x = o * .5, this.legs[1].rotation.x = -o * .5, this.body.position.y = .82 + (r ? Math.abs(Math.cos(this.walkPhase)) * .025 : 0);
    let [s, c] = this.arms,
      [l, u] = this.elbows;
    if (this.upsetTimer > 0) {
      let e = Math.sin(t * 18) * .15;
      s.rotation.set(-2.6 + e, 0, .3), c.rotation.set(-2.6 - e, 0, -.3), l.rotation.x = -.4, u.rotation.x = -.4, this.head.rotation.set(-.3, Math.sin(t * 10) * .3, 0);
    } else {
      s.rotation.set(-o * .25, 0, .12), l.rotation.x = -.15;
      let e = this.stopTimer > 0;
      c.rotation.set(e ? -1.3 : -.7, 0, -.1), u.rotation.x = e ? -.2 : -.9, this.head.rotation.set(e ? -.15 + Math.sin(t * 8) * .06 : 0, 0, 0);
    }
    this.steam.forEach((e, n) => {
      let r = (t * .8 + n / 3) % 1;
      e.position.set(Math.sin(t * 2 + n) * .02, .1 + r * .25, .12 + r * .05), e.scale.setScalar(.05 + r * .1), e.material.opacity = .3 * (1 - r);
    });
    for (let t = this.flying.length - 1; t >= 0; t--) {
      let n = this.flying[t];
      n.life -= e, (!n.bounced || n.obj.position.y > .02) && (n.vel.y -= 14 * e, n.obj.position.addScaledVector(n.vel, e), n.obj.rotation.x += n.spin.x * e, n.obj.rotation.y += n.spin.y * e, n.obj.rotation.z += n.spin.z * e, n.obj.position.y <= .02 && n.vel.y < 0 && (n.obj.position.y = .02, n.bounced = !0, n.vel.set(n.vel.x * .3, Math.abs(n.vel.y) * .25, n.vel.z * .3), n.spin.multiplyScalar(.3), Math.abs(n.vel.y) < .4 && n.vel.set(0, 0, 0))), n.life < 1 && n.obj.scale.setScalar(Math.max(.001, n.life)), n.life <= 0 && (this.scene.remove(n.obj), Zh(n.obj), this.flying.splice(t, 1));
    }
    return n;
  }
  dispose() {
    this.scene.remove(this.root), Zh(this.root);
    for (let e of this.flying) this.scene.remove(e.obj), Zh(e.obj);
    this.flying.length = 0;
  }
};
function ng(e, t = .8, n = 0) {
  return new E({
    color: e,
    roughness: t,
    metalness: n
  });
}
function rg(e, t, n, r, i, a = 0, o = 0, s = 0) {
  let c = new C(new w(1, 20, 14), r);
  return c.scale.set(e, t, n), c.position.set(a, o, s), c.castShadow = !0, i.add(c), c;
}
function ig(e, t, n, r) {
  let i = new x();
  return i.position.set(t, n, r), e.add(i), i;
}
function ag() {
  let e = new x(),
    t = ng(15854818, .85),
    n = ng(12169638, .85),
    r = ng(13212306, .6),
    i = ng(2762018, .6),
    a = ig(e, 0, 0, 0);
  rg(.33, .36, .78, t, a, 0, 1, 0), rg(.2, .2, .22, t, a, 0, 1.33, .42), rg(.12, .22, .2, t, a, 0, .82, .68), rg(.2, .18, .22, n, a, .18, 1.08, -.25), rg(.16, .14, .18, n, a, -.17, .98, .18);
  let o = [];
  for (let [e, n] of [[.17, .5], [-.17, .5], [.17, -.52], [-.17, -.52]]) {
    let r = ig(a, e, .82, n),
      s = new C(new Je(.065, .62, 4, 10), t);
    s.position.y = -.38, s.castShadow = !0, r.add(s);
    let c = new C(new D(.07, .075, .08, 10), i);
    c.position.y = -.76, r.add(c), o.push(r);
  }
  let s = ig(a, 0, 1.22, .78),
    c = rg(.14, .15, .24, t, s, 0, 0, .12);
  c.rotation.x = .5;
  let l = rg(.11, .09, .1, r, s, 0, -.14, .3);
  l.rotation.x = .4;
  for (let e of [1, -1]) rg(.018, .012, .01, ng(3809312), s, e * .04, -.15, .39);
  let u = rg(.08, .035, .08, r, s, 0, -.2, .25);
  for (let e of [1, -1]) {
    rg(.025, .03, .02, ng(1118481, .3), s, e * .1, .05, .18);
    let n = rg(.1, .035, .05, t, s, e * .17, 0, .05);
    n.rotation.z = e * -.6;
    let r = new C(new ie(.035, .22, 10), ng(16747546, .5));
    r.position.set(e * .1, .17, .02), r.rotation.z = e * -.55, s.add(r);
    let i = new C(new ie(.018, .08, 8), ng(1280008, .5));
    i.position.set(e * .165, .27, .02), i.rotation.z = e * -.55, s.add(i);
  }
  rg(.012, .03, .005, ng(14032671, .5), s, 0, .06, .25);
  let d = new C(new pe(.22, .04, 8, 24), ng(16751130, .9));
  d.position.set(0, 1.05, .66), d.rotation.x = 1.2, a.add(d);
  let f = new C(new w(.055, 12, 10), ng(13936192, .3, .8));
  f.position.set(0, .8, .8), a.add(f);
  let p = ig(a, 0, 1.15, -.75),
    m = new C(new D(.012, .018, .6, 6), t);
  m.position.y = -.3, p.add(m);
  let h = rg(.04, .08, .04, ng(2762018), p, 0, -.62, 0);
  return h.castShadow = !1, p.rotation.x = .25, {
    root: e,
    legs: o,
    head: s,
    tail: p,
    jaw: u
  };
}
var og = class e {
  constructor(e, t, n, r = 1.25) {
    k(this, `scene`, void 0), k(this, `z`, void 0), k(this, `root`, void 0), k(this, `parts`, void 0), k(this, `t`, 0), k(this, `walked`, 0), k(this, `x`, void 0), k(this, `dir`, void 0), k(this, `total`, void 0), k(this, `paused`, !1), k(this, `pauseLeft`, 0), k(this, `mooedMid`, !1), k(this, `stepAcc`, 0), k(this, `done`, !1), this.scene = e, this.z = r, this.parts = ag(), this.root = this.parts.root, this.x = t, this.dir = n >= t ? 1 : -1, this.total = Math.abs(n - t), this.root.position.set(t, 0, r), this.root.rotation.y = this.dir > 0 ? Math.PI / 2 : -Math.PI / 2, e.add(this.root);
  }
  get posX() {
    return this.x;
  }
  get duration() {
    return this.total / e.SPEED + e.MOO_PAUSE;
  }
  update(t) {
    let n = {};
    if (this.done) return n;
    this.t += t;
    let r = this.parts;
    if (this.paused) {
      this.pauseLeft -= t, r.head.rotation.y += ((this.dir > 0 ? -1.1 : 1.1) - r.head.rotation.y) * Math.min(1, t * 4), r.jaw.position.y = -.2 - Math.abs(Math.sin(this.t * 5)) * .03;
      for (let e of r.legs) e.rotation.x *= .85;
      this.pauseLeft <= 0 && (this.paused = !1);
    } else {
      let i = e.SPEED * t;
      this.walked += i, this.x += this.dir * i;
      let a = this.walked * 4.2,
        o = Math.sin(a);
      r.legs[0].rotation.x = o * .35, r.legs[3].rotation.x = o * .35, r.legs[1].rotation.x = -o * .35, r.legs[2].rotation.x = -o * .35, r.head.rotation.y *= .92, r.head.rotation.x = Math.sin(a * 2) * .05, this.root.position.y = Math.abs(Math.cos(a)) * .02, this.stepAcc += i, this.stepAcc > .75 && (this.stepAcc = 0, n.step = !0), !this.mooedMid && this.walked >= this.total / 2 && (this.mooedMid = !0, this.paused = !0, this.pauseLeft = e.MOO_PAUSE, n.moo = !0), this.walked >= this.total && (this.done = !0);
    }
    return r.tail.rotation.z = Math.sin(this.t * 3.2) * .45, this.root.position.x = this.x, this.root.position.z = this.z, n;
  }
  dispose() {
    this.scene.remove(this.root), this.root.traverse(e => {
      let t = e;
      t.geometry && t.geometry.dispose();
    });
  }
};
k(og, `SPEED`, 3), k(og, `MOO_PAUSE`, 1);
var sg = .1,
  cg = {
    shackle: {
      from: .9,
      rows: [[0, .396, 1.173, -.519, -.027, .129, -.826, 2.55, 1.047, .223, -.153, -.167, .336, .601], [-.081, .493, 1.105, -.312, .084, .107, .265, 1.476, .652, .399, -.198, -.614, .293, 1.246], [-.13, .571, 1.102, -.198, .228, .14, .872, 1.133, .475, .517, -.369, -.757, .28, 1.279], [-.172, .615, 1.11, -.106, .243, .17, 1.002, 1.2, .44, .563, -.327, -.707, .247, 1.236], [-.231, .665, 1.121, -.042, .19, .177, -2.074, 1.343, .441, .539, -.322, -.625, .392, 1.246], [-.298, .737, 1.145, -.052, .215, .23, -2.032, 1.401, .599, .596, -.44, -.662, .777, 1.004], [-.301, .795, 1.154, -.037, .352, .245, -1.982, 1.231, .614, .686, -.342, -.459, .475, .873], [-.295, .841, 1.074, .07, .503, .136, -1.148, 1.112, .545, .81, -.423, -.259, .423, 1.2], [-.305, .87, .921, .09, .566, .115, -.689, 1.2, .419, .766, -.409, .02, 1.059, .515], [-.309, .851, .714, .139, .836, .181, -.936, 1.269, .28, .697, -.398, .071, 1.491, .474], [-.327, .828, .602, .233, -2.082, .254, 1.704, -1.932, .989, .905, 2.726, 2.922, 1.702, .476], [-.338, .801, .572, .285, -1.572, .264, 1.035, -2.311, 1.114, 1.127, 2.186, 1.803, 1.882, .334], [-.315, .769, .578, .239, -1.168, .272, .622, -2.716, 1.092, 1.055, 1.799, 1.208, 1.896, .427], [-.299, .751, .58, .166, -1.38, .25, .849, -2.35, 1.023, .961, 1.981, 1.65, 1.805, .512], [-.32, .793, .616, .125, -.894, .197, .503, -2.905, .781, .714, 1.437, 1.35, 1.897, .618], [-.328, .837, .658, .05, -.029, .223, -.208, 2.34, .546, .456, .491, .386, 2.032, .703], [-.256, .796, .719, -.069, .473, .158, -.462, 1.469, .289, .601, -.111, .085, 2.167, 1.017], [-.139, .715, .769, -.177, .643, .107, -.451, 1.367, .485, 1.051, -.395, -.172, 2.034, .833], [-.089, .705, .759, -.23, .747, .139, -.809, 1.284, 1.464, 1.011, -.746, -.214, 1.939, .555], [-.066, .709, .683, -.196, .949, .193, -1.302, 1.212, .773, 1.096, -1.596, -.271, 1.784, .522], [-.045, .743, .518, -.187, 1.171, .229, -1.516, 1.167, .68, .995, -2.24, -.251, 1.539, .413], [-.026, .751, .31, -.167, 1.186, .255, -1.332, -1.628, 1.621, .484, 3.141, .241, 1.265, .063], [.006, .764, .188, -.157, 1.385, .23, -1.356, -1.258, 1.783, 1.34, 3.134, .342, 1.781, .327], [.031, .742, .189, -.222, 1.406, .201, -1.125, -1.373, 1.946, 1.416, 3.126, .308, 2.418, .501], [.061, .729, .165, -.312, 1.472, .178, -1.038, -1.332, 2.153, 1.539, -3.049, .128, 2.465, .444], [.06, .738, .159, -.4, 1.487, .174, -1.005, -1.383, 2.198, 1.503, -2.819, .075, 1.974, .263], [.069, .736, .162, -.503, 1.495, .133, -.909, -1.364, 2.269, 1.505, -2.636, .011, 1.47, .184], [.097, .709, .165, -.65, 1.483, .106, -.876, -1.413, 2.268, 1.44, -2.617, -.006, 1.592, .217]]
    },
    slammer: {
      from: 3.6,
      rows: [[0, .494, 1.183, .094, -.121, .02, .475, -.519, .823, .416, .478, -.195, .991, .69], [.051, .421, 1.152, .142, -.078, .041, .613, -.706, 1.436, .858, .349, -.392, 1.009, .957], [.091, .372, 1.118, .173, -.048, .058, .714, -.627, 1.512, 1.353, .27, -.556, .962, 1.074], [.092, .381, 1.104, .151, .001, .057, .684, -.474, 1.881, 1.867, .234, -.621, .973, 1.207], [.069, .438, 1.084, .111, .074, .048, .823, -.612, 1.971, 1.834, .192, -.557, .966, .982], [.022, .529, 1.068, .075, .184, .043, .872, -.743, 1.978, 1.723, .119, -.565, .958, .876], [-.02, .594, 1.076, .076, .265, .057, .696, -.604, 2.113, 1.682, .039, -.648, .896, .832], [-.048, .643, 1.096, .099, .311, .056, .638, -.272, 2.071, 1.554, -.008, -.676, .87, .835], [-.101, .712, 1.132, .106, .299, .085, .563, -.316, 1.467, 1.443, .041, -.645, .903, .865], [-.139, .748, 1.173, .077, .197, .151, .408, -.379, .725, 1.434, .202, -.534, 1.01, 1.06], [-.128, .721, 1.184, -.006, .06, .242, .552, -.38, .443, 1.512, .41, -.368, 1.129, 1.201], [-.088, .688, 1.174, -.137, .038, .275, 1.942, -.577, 1.105, 1.422, .455, -.309, 1.114, 1.161], [-.081, .698, 1.166, -.23, .065, .257, 2.374, -.685, .574, 1.182, .491, -.31, 1.09, 1.21], [-.088, .71, 1.209, -.321, .058, .209, 2.659, -.493, .963, 1.14, .436, -.263, .851, 1.062], [-.116, .733, 1.263, -.432, .016, .165, 2.78, -.249, 1.323, 1.159, .353, -.225, .425, .732], [-.124, .717, 1.274, -.536, -.068, .169, 2.313, -.054, 1.063, 1.248, .434, -.138, .436, .603], [-.16, .707, 1.228, -.611, -.242, .228, 1.66, .135, .572, 1.419, .669, .094, .712, .989], [-.208, .685, 1.066, -.61, -.57, .342, 1.855, -.063, 1.098, 1.819, 1.048, .48, 1.06, 1.256], [-.223, .617, .87, -.648, -1.202, .562, 2.237, -.242, .744, 1.509, 1.731, 1.073, 1.295, 1.35], [-.182, .442, .734, -.725, -2.257, .54, -.425, .699, 0, .848, 2.444, 2.026, .272, .611], [-.126, .292, .615, -.699, -2.52, .258, -.169, .958, 0, 1.003, 2.549, 2.15, .725, .642], [-.104, .204, .472, -.693, -2.408, .352, -.593, 1.112, 0, 1.323, -.368, 1.389, 1.289, 1.292], [-.109, .191, .351, -.632, -1.749, .464, -2.726, .895, .291, 1.35, -1.442, -.945, 1.423, 1.793], [-.135, .222, .274, -.646, -.976, .423, 1.796, .154, .382, 1.235, -2.496, -1.961, 1.545, 2.129], [-.153, .221, .18, -.753, -1.049, .403, 2.031, .032, .923, .698, -2.934, -1.731, 1.653, 2.283], [-.136, .204, .119, -.928, -1.785, .494, 3.1, .929, .795, .936, -2.312, -1.188, 1.901, 2.186], [-.117, .164, .093, -1.042, -1.899, .601, -3.04, .8, .699, .986, -2.065, -.974, 1.3, 1.85], [-.109, .16, .115, -1.107, -.853, .697, 2.129, -.358, .647, 1.004, -3.125, -1.924, 1.186, 1.913]]
    },
    takedown: {
      from: .5,
      rows: [[0, .959, 1.213, .244, -.149, .106, .652, .84, 1.859, 1.902, .779, .33, .868, .845], [.221, .743, 1.191, .339, -.16, .11, .919, .846, 1.81, 1.884, .858, .395, .954, .963], [.458, .509, 1.168, .405, -.37, .156, 1.352, .929, 1.488, 1.845, 1.087, .786, .764, 1.166], [.619, .415, 1.141, .426, -.551, .236, 1.289, .925, 1.213, 1.415, 1.211, 1.08, .54, 1.18], [.719, .441, 1.108, .362, -.505, .34, 1.056, .702, 1.396, .734, 1.238, 1.354, 1.223, 1.49], [.852, .449, 1.077, .267, -.382, .338, .911, .488, 1.333, .289, 1.189, 1.571, 1.551, 1.575], [.968, .5, .991, .203, -.208, .274, 1.396, .21, 1.222, .393, 1.07, 1.728, 1.575, 1.082], [1.056, .612, .817, .157, .055, .242, 2.936, -.044, 1.003, .397, 1.442, 1.669, 1.711, .485], [1.139, .703, .546, .101, .338, .2, -2.945, -.466, .63, .45, 1.894, 1.669, 1.876, .41], [1.234, .782, .26, .032, .798, .268, -3.016, -1.042, .417, 1.829, 1.696, 1.364, 1.801, .451], [1.323, .827, .166, -.015, 1.425, .178, -2.947, -.566, .536, .718, 1.246, .788, 1.108, .427], [1.364, .862, .097, .005, 1.713, .182, -3.117, -.423, .264, .856, .874, .555, .417, .377], [1.399, .845, .112, .058, 1.716, .112, -3.138, -.359, .746, 1.158, .88, .727, .052, .391], [1.424, .806, .114, .082, 1.747, .033, 3.135, -.352, 1.453, 1.609, .99, .87, .065, .577], [1.414, .809, .108, .081, 1.771, .083, -3.077, -.33, 1.872, 1.982, .951, .952, .14, .738], [1.362, .857, .105, .068, 1.783, .131, -2.654, -.278, 2.019, 2.129, .93, .903, .523, .771], [1.312, .894, .109, .035, 1.755, .133, -2.981, -.243, 2.055, 2.174, 1.023, .92, .822, .8], [1.272, .925, .109, -.013, 1.726, .078, 2.744, -.213, 2.032, 2.207, 1.146, .958, .984, .967], [1.207, .994, .103, -.093, 1.712, .04, 2.154, -.173, 1.976, 2.197, 1.262, 1, 1.024, 1.258], [1.103, 1.107, .088, -.201, 1.74, .057, 1.552, -.066, 1.79, 2.078, 1.25, .98, 1.208, 1.446], [.999, 1.215, .081, -.304, 1.761, .076, 1.26, -.045, 1.645, 1.961, 1.272, .975, 1.409, 1.559], [.913, 1.302, .085, -.366, 1.752, .089, 1.067, -.057, 1.594, 1.945, 1.321, 1.007, 1.497, 1.589]]
    },
    upper: {
      from: .9,
      rows: [[0, .837, 1.224, .078, .025, .294, -.159, .991, 1.023, 1.208, -.003, .545, .74, 1.102], [.064, .747, 1.228, .113, -.021, .222, -.397, .963, 1.177, 1.175, -.038, .566, .685, 1.093], [.111, .679, 1.231, .15, -.077, .149, -.591, 1.007, 1.205, 1.204, -.082, .6, .639, 1.091], [.153, .667, 1.469, .072, -.022, .099, -.71, .587, .861, .87, -.187, .36, .485, .582], [.234, .64, 1.743, -.035, .101, .11, -.486, .314, .28, .355, -.381, .344, .594, .532], [.294, .655, 1.842, -.232, .249, .093, 2.218, 2.063, .3, .337, -.625, .891, .974, 1.05], [.298, .707, 1.829, -.445, .308, .19, 2.017, 2.493, .471, .158, -1.517, 1.498, 1.126, 1.154], [.266, .775, 1.644, -.611, .444, .244, 2.524, 2.492, .763, .278, -3, 1.76, .427, .58], [.193, .874, 1.328, -.74, 1.123, .259, 2.386, 1.923, .664, .297, 2.361, 1.387, .239, .484], [.132, .968, .917, -.849, 2.084, .428, 2.478, -.165, 1.19, 1.145, 1.413, .659, .242, .394], [.105, 1.035, .32, -.976, 2.48, .65, 2.719, -1.337, 1.499, 1.566, 1.074, .399, .242, .335], [.091, 1.059, .064, -1.119, 1.64, .629, -3.046, -.423, 1.652, 1.56, 2.238, 1.2, .378, .598], [.057, 1.077, .088, -1.197, 2.182, .673, 2.471, -.7, 1.849, 1.861, 2.249, .193, .993, .852], [.047, 1.096, .11, -1.27, 2.561, .643, 2.299, -1.077, 1.937, 2.029, 1.843, .056, .896, .521], [.052, 1.107, .118, -1.284, 2.748, .535, 2.139, -1.547, 1.866, 1.756, 1.559, -.126, .91, .326], [.054, 1.117, .107, -1.307, 2.811, .406, 2.081, -1.719, 1.715, 1.455, 1.371, -.23, .851, .288]]
    },
    gnp: {
      from: .5,
      rows: [[0, .873, 1.244, .051, -.139, .101, .746, .858, 1.909, 1.964, .649, .248, .659, .734], [.028, .844, 1.225, .091, -.145, .106, .74, .84, 1.909, 1.938, .723, .296, .78, .833], [.151, .723, 1.214, .142, -.153, .115, .764, .813, 1.919, 1.935, .771, .343, .84, .904], [.364, .514, 1.209, .185, -.178, .12, .924, .82, 1.926, 1.934, .808, .409, .829, .951], [.548, .327, 1.203, .228, -.279, .134, 1.094, .84, 1.884, 1.966, .902, .604, .71, 1.045], [.725, .192, 1.174, .279, -.488, .234, 1.35, 1.028, 1.635, 1.822, 1.134, 1.017, .531, 1.176], [.871, .163, 1.137, .241, -.505, .27, 1.373, 1.07, 1.29, 1.34, 1.241, 1.214, .609, 1.314], [.987, .21, 1.058, .182, -.425, .329, 1.597, 1.156, 1.073, .807, 1.394, 1.445, .693, 1.566], [1.099, .293, .966, .108, -.217, .307, 1.687, .71, .75, .619, 1.491, 1.608, .906, 1.738], [1.259, .348, .823, .024, .078, .254, 2.038, -.186, .715, .698, 1.506, 1.697, .94, 1.587], [1.432, .399, .614, -.045, .386, .19, 2.409, -.673, .561, .401, 1.401, 1.562, .86, .872], [1.622, .443, .351, -.049, .767, .16, 2.537, -.779, .854, 1.44, 1.167, .993, .747, .118], [1.803, .449, .16, .023, 1.399, .254, 1.916, -.034, 1.286, 1.18, .613, .293, .772, .345], [1.992, .383, .092, .091, 1.647, .217, 2.135, .038, 1.58, 1.484, .478, .042, .833, .161], [2.199, .247, .089, .13, 1.725, .141, 2.8, -.016, 1.914, 2.076, .231, -.106, .685, .214], [2.328, .166, .092, .168, 1.683, .126, 2.748, .192, 1.772, 2.325, -.021, -.125, .228, .065], [2.415, .081, .091, .218, 1.685, .128, 2.527, .203, 1.883, 2.329, -.024, -.117, .233, .105], [2.476, .003, .09, .279, 1.687, .103, 2.39, .522, 1.859, 2.164, .128, -.095, .507, .152], [2.513, -.048, .091, .358, 1.667, .102, 2.274, .908, 1.705, 2.129, .163, .104, .525, .357], [2.522, -.047, .089, .448, 1.662, .113, 2.14, 1.079, 1.628, 2.119, .206, .569, .602, 1.224], [2.538, -.046, .081, .481, 1.673, .158, 1.88, 1.071, 1.765, 2.078, .443, .874, 1.057, 1.804], [2.565, -.058, .073, .477, 1.675, .202, 1.623, 1.021, 1.789, 1.936, .683, .978, 1.607, 2.132], [2.586, -.065, .064, .482, 1.69, .232, 1.629, 1.058, 1.728, 1.865, .756, .893, 1.936, 2.152], [2.575, -.046, .066, .485, 1.692, .201, 1.694, .904, 1.71, 2.161, .751, .882, 2.025, 2.092], [2.568, -.044, .072, .475, 1.674, .175, 1.671, .632, 1.99, 2.228, .74, .94, 2.001, 2.12], [2.566, -.052, .075, .455, 1.654, .213, 1.711, .4, 2.234, 2.103, .777, .954, 2.011, 2.127], [2.571, -.053, .068, .441, 1.684, .193, 1.826, .202, 1.5, 2.004, .758, .914, 2.004, 2.111], [2.565, -.045, .061, .44, 1.704, .202, 1.993, .168, .629, 2.01, .745, .883, 2.02, 2.101], [2.564, -.042, .059, .447, 1.71, .223, 2.565, .541, .414, 1.953, .743, .863, 2.036, 2.099], [2.561, -.031, .065, .479, 1.686, .219, -3.038, .568, .786, 1.639, .804, .87, 2.044, 2.089], [2.548, -.017, .065, .486, 1.684, .212, 3.078, .502, 1.015, 1.357, .811, .875, 2.047, 2.087], [2.533, -.006, .068, .467, 1.681, .168, -3.109, .44, 1.195, 1.002, .806, .908, 2.04, 2.098], [2.533, -.01, .066, .456, 1.681, .195, -3.068, .356, 1.65, .693, .778, .926, 2.027, 2.11], [2.539, -.02, .071, .443, 1.655, .242, 2.887, .388, 1.923, .729, .767, .991, 2.014, 2.137], [2.545, -.027, .075, .429, 1.641, .258, 2.474, .45, 1.55, 1.056, .769, .987, 2.016, 2.113], [2.534, -.016, .067, .441, 1.667, .23, 1.943, .821, .698, 1.316, .791, .944, 2.057, 2.103], [2.53, -.005, .062, .459, 1.688, .188, 1.778, 1.23, .304, 1.332, .819, .913, 2.082, 2.101], [2.531, .001, .068, .48, 1.677, .173, 1.856, 1.664, .449, 1.142, .889, .908, 2.126, 2.088], [2.532, -.001, .068, .458, 1.678, .156, 1.834, 2.019, .575, .893, .901, .908, 2.141, 2.086], [2.532, -.005, .069, .428, 1.668, .165, 1.738, 2.118, .742, .832, .897, .921, 2.135, 2.088], [2.538, -.015, .07, .42, 1.657, .195, 1.849, 2.063, 1.182, .877, .875, .947, 2.134, 2.097], [2.548, -.029, .069, .416, 1.653, .23, 2.286, 1.692, 1.5, .863, .831, .961, 2.113, 2.107], [2.545, -.024, .066, .429, 1.664, .219, 2.791, 1.504, 1.592, .813, .807, .96, 2.102, 2.106], [2.524, -.003, .065, .443, 1.669, .222, 3.043, 1.206, 1.476, 1.038, .826, .942, 2.106, 2.104]]
    }
  },
  lg = 1.7,
  ug = .1,
  dg = [[-1.005, .179, .551, -.989, 1.234, .212, .342, .177, -.391, .483, .005, 1.047, -.087, .878, .261, .96], [-.557, .243, .564, -.839, 1.223, .231, .392, .166, -.553, .733, .001, .82, -.147, 1.017, .342, .994], [-.05, .35, .485, -.698, 1.201, .252, .406, .166, -.693, 1.392, .002, .372, -.131, 1.16, .444, 1.028], [.052, .658, .068, -.611, 1.162, .279, .381, .163, -.849, 1.922, .004, .513, -.094, 1.297, .635, 1.085], [-.123, .705, -.028, -.568, 1.128, .313, .342, .196, -.83, 1.865, .105, .232, -.057, 1.36, 1.056, 1.155], [-.113, .658, -.067, -.496, 1.075, .333, .383, .217, -.888, 1.795, 1.014, .427, .008, 1.408, 1.279, 1.489], [.012, .59, -.056, -.404, 1.014, .337, .471, .223, -.911, 1.871, 1.679, .16, .055, 1.463, 1.391, 1.662], [.118, .564, -.077, -.316, 1.018, .335, .569, .231, -.926, 1.652, 1.776, .064, .159, 1.493, 1.187, 1.647], [.266, .515, -.062, -.175, 1.085, .355, .834, .217, -2.952, 1.639, 1.503, .197, .228, 1.457, .264, 1.349], [.433, .368, -.074, .01, 1.144, .383, 1.188, .235, -1.775, 1.626, 1.233, .893, .284, 1.471, .396, .838], [.508, .262, -.085, .214, 1.212, .403, 1.447, .241, -.542, 1.399, .608, 1.057, -.016, 1.471, 1.305, .829], [.568, .066, -.101, .425, 1.236, .435, 1.712, .24, -.877, 1.411, .886, 1.209, -.381, 1.368, 1.444, 1.127], [.58, -.142, -.141, .603, 1.155, .456, 2.019, .263, -.977, 1.411, 1.266, 1.751, -.611, .889, 1.398, 1.002], [.599, -.383, -.256, .7, 1.005, .457, 2.351, .222, -1.411, 1.361, 1.423, 2.224, -.762, .549, 1.5, .863], [.381, -.589, -.143, .772, .824, .479, 2.812, .248, -2.081, 1.177, 1.043, 2.596, -.604, .595, 1.72, .582], [.724, -.756, .01, .852, .626, .568, 3.565, .267, -1.513, 2.013, .092, 2.512, -.326, 1.037, 1.778, .515], [1.305, -.869, .136, .92, .382, .685, 4.507, .232, -1.254, 2.782, .778, 2.109, .313, 1.529, 2.012, .526], [1.383, -1.119, .666, .981, .167, .728, 5.022, .262, -.276, 2.793, 1.025, 1.482, .911, 1.661, 2.147, 1.019], [1.281, -1.154, .7, .975, .092, .756, 4.647, .141, .108, 2.418, .407, 1.218, .294, .603, 1.955, 1.18], [1.324, -1.153, .619, .951, .055, .742, 4.603, .135, .351, 2.603, .136, .79, .511, .261, 1.58, .295]],
  fg,
  pg = 10112511,
  mg = 4063098,
  hg = (e, t = .6, n = {}) => new E({
    color: e,
    roughness: t,
    ...n
  });
