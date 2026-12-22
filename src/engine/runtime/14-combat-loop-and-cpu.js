import {setHudText,setHudAttribute,setHudPercent} from './hud-writes.js';
/* Recovered game source. Shared bindings follow files.json order. */
var VD = [`easy`, `normal`, `hard`],
  HD = 7.8,
  UD = 10.4,
  WD = new Set([`kick`, `finisher`, `special2`, `sweep`, `roundhouse`, `airKick`]),
  GD = {
    jab: `JAB`,
    cross: `CROSS`,
    kick: `KICK`,
    finisher: `FINISHER`,
    uppercut: `UPPERCUT`,
    roundhouse: `ROUNDHOUSE`,
    lowJab: `LOW JAB`,
    sweep: `SWEEP`,
    special1: `PALM STRIKE`,
    special2: `FLYING KICK`,
    airPunch: `AIR PUNCH`,
    airKick: `AIR KICK`,
    grab: `GRAB`,
    landing: ``
  },
  KD = .55,
  qD = 12,
  JD = 3,
  YD = 150,
  XD = class {
    constructor(e, t) {
      k(this, `ctx`, void 0), k(this, `fighters`, void 0), k(this, `rigs`, void 0), k(this, `match`, void 0), k(this, `story`, void 0), k(this, `playerSide`, void 0), k(this, `phase`, `intro`), k(this, `phaseTime`, 0), k(this, `bot`, void 0), k(this, `superMove`, null), k(this, `superCaster`, 0), k(this, `radars`, void 0), k(this, `s400Hud`, void 0), k(this, `s400`, null), k(this, `s400Side`, 0), k(this, `s400Press`, !1), k(this, `parryHeld`, !0), k(this, `finisher`, null), k(this, `entry`, null), k(this, `entrySide`, 0), k(this, `cpuLevel`, void 0), k(this, `hitStop`, 0), k(this, `timeScale`, 1), k(this, `slowMoTime`, 0), k(this, `acc`, 0), k(this, `time`, 0), k(this, `cues`, new Set()), k(this, `wasGrounded`, [!0, !0]), k(this, `timeUp`, !1), k(this, `tmp`, new O()), k(this, `tmp2`, new O()), k(this, `chaiwala`, void 0), k(this, `grapple`, null), k(this, `grappleSide`, 0), k(this, `dancer`, null), k(this, `danceCalled`, !1), k(this, `cow`, null), k(this, `budget`, 0), k(this, `budgetUsed`, !1), k(this, `cowAt`, -1), k(this, `calm`, 0), k(this, `boredFired`, !1), k(this, `tauntFired`, !1), k(this, `lastLeader`, null), k(this, `rng`, Math.random), k(this, `entrance`, null), k(this, `handover`, null), k(this, `chaiwalaLeft`, !1), k(this, `finale`, void 0), k(this, `hardBoss`, void 0), k(this, `bossCalm`, 0), k(this, `bossIntro`, void 0), k(this, `noIntro`, void 0), k(this, `noEntry`, void 0), k(this, `bossSeconds`, 0), k(this, `bossHpSeen`, 0), k(this, `roundDamage`, 0), k(this, `bestDamage`, 0), k(this, `paused`, !1), k(this, `labHold`, !1), k(this, `holdStart`, !1), k(this, `styles`, [null, null]), k(this, `net`, void 0), k(this, `isGuest`, void 0), k(this, `flip`, void 0), k(this, `remoteInput`, new HC()), k(this, `snapSeq`, 0), k(this, `lastSnapIn`, -1), k(this, `inputSeq`, 0), k(this, `recentInputs`, []), k(this, `hostDelay`, new WC()), k(this, `ownMoves`, new UE()), k(this, `whooshFrom`, 0), k(this, `predicting`, !0), k(this, `smooth`, [{
        x: 0,
        y: 0
      }, {
        x: 0,
        y: 0
      }]), k(this, `onMatchEnd`, null), k(this, `onPlayerParry`, null), k(this, `onMatchDecided`, null), this.ctx = e, this.net = t.net ?? null, this.isGuest = this.net?.role === `guest`, this.flip = this.isGuest && !0, this.playerSide = +!!this.isGuest, this.styles[this.playerSide] = t.playerStyle ?? null, this.styles[+(this.playerSide === 0)] = t.opponentStyle ?? null;
      {
        let n = [t.player, t.opponent && t.opponent !== t.player ? t.opponent : so(t.player)].flatMap((e, t) => rs(this.styles[t === 0 ? this.playerSide : 1 - this.playerSide], e)?.clip ?? []);
        n.length && e.audio.preloadClips(n);
      }
      let n = rs(this.styles[this.playerSide], t.player);
      e.input.styleSuperOn = !!n, e.hud.setStyleSuper(n?.name ?? null);
      let r = fighterProfiles[t.player],
        i = fighterProfiles[t.opponent && t.opponent !== t.player ? t.opponent : so(t.player)],
        a = this.isGuest ? [i, r] : [r, i];
      Th(a[0].id, a[1].id), this.finale = !!t.bossEntrance, e.audio.preloadFighters([a[0].id, a[1].id]);
      let o = this.flip ? 1 : -1;
      this.fighters = [new xh(0, a[0], o * ht / 2), new xh(1, a[1], -o * ht / 2)], this.hardBoss = t.difficulty === `hard`, this.story = t.story ?? null;
      let s = this.net ? null : t.twist ?? null;
      this.match = new AE(this.story && !this.story.bestOfThree ? 1 : s?.roundsToWin, s?.roundTime);
      let c = t.difficulty,
        l = {};
      for (let e of this.fighters) {
        if (e.boss = e.char.id === `mbapu` && !this.net && e.side !== this.playerSide, e.classic = !this.net && e.side !== this.playerSide && (e.char.id === `mbapu` || Ta(e.char.id)), e.boss && this.hardBoss && (e.hpScale = $m.hp, e.power = $m.power, e.superShare = $m.super), Ta(e.char.id) && !this.net && e.side !== this.playerSide) {
          let t = Ea[e.char.id].ai;
          e.hpScale = t.hp, e.power = t.power, e.attackSpeed = t.attackSpeed, VD.indexOf(t.minDifficulty) > VD.indexOf(c) && (c = t.minDifficulty), l = {
            ...(t.aggression === void 0 ? {} : {
              aggression: t.aggression
            }),
            ...(t.reaction === void 0 ? {} : {
              reaction: t.reaction
            }),
            ...(t.blockChance === void 0 ? {} : {
              blockChance: t.blockChance
            }),
            ...(t.punishChance === void 0 ? {} : {
              punishChance: t.punishChance
            })
          };
        }
        if (s) {
          let t = e.side === this.playerSide;
          t && s.playerStartHp && (e.startHp = s.playerStartHp), !t && s.cpuHp && (e.hpScale *= s.cpuHp), s.power && (e.power *= s.power[+!t]), s.attackSpeed && (e.attackSpeed *= s.attackSpeed), s.meterRate !== void 0 && (e.meterRate = s.meterRate);
        }
        e.hp = e.maxHp;
      }
      this.rigs = [$p(a[0]), $p(a[1])], this.rigs.forEach((t, n) => {
        let r = e.faceTextures[this.fighters[n].char.id];
        r && t.setFacePhoto(r), e.scene.add(t.root);
      }), e.cine?.setFighters(this.rigs.map(e => e.root)), this.bot = new OE(c, t.rng, l), e.hud.setup(a, [e.portraits[a[0].id], e.portraits[a[1].id]], this.playerSide, this.net ? `FRIEND` : `CPU`, this.bossSide, this.flip), e.hud.show(!0), this.cpuLevel = c, this.radars = [0, 1].map(e => this.fighters[e].char.id === `putin` && !this.net ? new JE() : null), this.s400Hud = this.radars.some(Boolean) ? new lD([!!this.radars[0], !!this.radars[1]], this.playerSide, () => this.s400Press = !0) : null, e.news.reset(), this.chaiwala = t.handover?.chaiwala ?? new tg(e.scene, this.rng), this.time = t.handover?.time ?? 0, this.handover = t.handover ?? null, this.noIntro = !!t.noIntro, this.noEntry = !!t.noEntry, this.bossIntro = !!this.boss && !t.handover && !this.noIntro, this.startRound(!t.handover);
    }
    dispose() {
      this.ctx.input.styleSuperOn = !1, this.ctx.input.clearTouchButtons?.(), this.ctx.hud.setStyleSuper(null), this.ctx.hud.setSuperView(!1), this.ctx.hud.setBudget(0, !1);
      for (const rig of this.rigs) {
        disposeSpecialTrails(rig);
        this.ctx.scene.remove(rig.root);
        rig.dispose?.();
      }
      this.chaiwalaLeft || this.chaiwala.dispose(), this.grapple?.dispose(), this.grapple = null, this.cow?.dispose(), this.cow = null, this.ctx.audio.stopLoop(.4), this.ctx.arena.setLeader(null, 0), this.ctx.arena.setBoredom(0), this.ctx.audio.stopClip(400), this.ctx.audio.silenceMusic(!1), this.ctx.hud.cinema(!1), this.entrance?.dispose(), this.entrance = null, this.endEntry(), this.superMove?.dispose(), this.superMove = null, this.endS400(), this.s400Hud?.dispose(), this.endFinisher(), this.ctx.cine?.setFighters([]), this.ctx.hud.setVignette(!1), this.ctx.arena.setMood(0), this.ctx.arena.setLook(null), BD(), this.ctx.hud.clearSay();
    }
    setPhase(e) {
      if (this.phase === "fight" && e !== "fight") {
        for (const fighter of this.fighters) fighter.superBuffer = 0, fighter.superFire = !1, fighter.superWait = 0, fighter.wantsSuper = !1;
      }
      this.emit({
        t: `ev`,
        e: `phase`,
        p: e
      }), this.phase = e, this.phaseTime = 0, this.cues.clear();
    }
    cue(e, t, n) {
      this.phaseTime >= t && !this.cues.has(e) && (this.cues.add(e), n());
    }
    startRound(e) {
      e || this.emit({
        t: `ev`,
        e: `round`
      });
      let [t, n] = this.fighters;
      this.smooth.forEach(e => (e.x = 0, e.y = 0)), this.ownMoves.clear(), this.tuneHostDelay();
      let r = this.flip ? 1 : -1;
      t.reset(this.handover?.x[0] ?? r * 2.6 / 2), n.reset(this.handover?.x[1] ?? -r * 2.6 / 2), this.radars.forEach((e, t) => {
        e && (e.newRound(), this.s400Hud?.setCharged(t, !0));
      }), t.x > n.x && (t.facing = -1, n.facing = 1), this.timeUp = !1, this.timeScale = 1, this.hitStop = 0, this.calm = 0, this.boredFired = !1, this.tauntFired = !1, this.lastLeader = null, this.dancer = null, this.cow?.dispose(), this.cow = null, this.ctx.audio.stopLoop(.4), this.cowAt = this.rng() < KD ? this.match.roundTime * (1 - (12 + this.rng() * 22) / 60) : -1, this.budget = 0, this.budgetUsed = !1, this.boss && !this.net && yu(), this.ctx.audio.stopClip(1200), this.roundDamage = 0, this.bossHpSeen = this.boss?.hp ?? 0, this.bossCalm = 0, this.ctx.input.clearEdges(), this.ctx.hud.setSuperView(!1), this.rigs.forEach((e, t) => {
        let n = this.fighters[t];
        e.setTransform(n.x, 0, n.facing, 0), e.snapTo(V(this.handover ? this.time : 0, n.char.id));
      }), this.handover = null, e && this.noIntro ? this.setPhase(`fight`) : e ? (t.forceState(`intro`), n.forceState(`intro`), this.setPhase(`intro`), this.bossIntro ? this.beginBossIntro() : this.noEntry || this.startEntry()) : this.setPhase(`roundCall`);
    }
    update(e) {
      if (this.paused) return;
      this.time += e, this.phaseTime += e, this.holdStart && this.phase === `intro` && (this.phaseTime = 0), this.slowMoTime > 0 && (this.slowMoTime -= e, this.slowMoTime <= 0 && (this.timeScale = 1)), this.runPhase(), this.finisher && this.phase !== `super` && this.endFinisher(), this.phase !== `super` && this.ctx.cine?.superEnd(), this.finisher?.update(e), this.entry && (this.phase === `intro` ? this.entry.step(e, this.phaseTime) : this.endEntry()), this.phase === `entrance` && this.entrance?.step(e, this.time), this.boss && !this.net ? this.ctx.hud.setBudget(this.budgetUsed ? 0 : this.budget, this.phase === `fight` && !this.budgetUsed) : this.ctx.hud.setBudget(0, !1), this.ctx.hud.setSuperView(this.phase === `super`);
      let t = e * this.timeScale;
      this.acc += t;
      let n = 0;
      for (; this.acc >= .016666666666666666 && n < 5;) this.acc -= st, recordFighterStep(this), this.step(), n++;
      this.drawAmount = n >= 5 ? 1 : this.acc / st, n >= 5 && (this.acc = 0), this.net?.role === `host` && n > 0 && this.sendSnapshot(), this.updateVisuals(e, t * (this.phase === `super` && this.superMove ? this.superMove.timeScale : 1));
    }
    runPhase() {
      let {
          hud: e,
          audio: t
        } = this.ctx,
        [n, r] = this.fighters;
      switch (this.phase) {
        case `intro`:
          if (this.bossIntro) {
            this.stepBossIntro(), this.phaseTime > this.introLength && (n.forceState(`idle`), r.forceState(`idle`), this.setPhase(`roundCall`));
            break;
          }
          if (this.entry) {
            let e = +(this.entrySide === 0),
              {
                lineAt: t,
                length: n
              } = this.entry,
              r = this.fighters[this.entrySide].char,
              i = this.fighters[e].char,
              a = r.id === `melodi` && i.id === `modi`;
            this.cue(`a`, t, () => this.speech(this.entrySide, a ? `Ciao MitraMan! Pehle ek selfie?` : r.introLine)), this.cue(`b`, n - .6, () => this.speech(e, a ? `Namaste Melodi ji 🙏` : i.introLine));
          } else this.cue(`a`, .5, () => this.speech(0, n.char.introLine)), this.cue(`b`, this.introLength / 2 + .1, () => this.speech(1, r.char.introLine));
          this.cue(`paparazzi`, .3, () => {
            (n.char.danceIntro || r.char.danceIntro) && this.ctx.arena.paparazzi(10);
          }), !this.isGuest && this.phaseTime > this.introLength && (n.forceState(`idle`), r.forceState(`idle`), this.setPhase(`roundCall`));
          break;
        case `roundCall`:
          {
            let n = this.match.isFinalRound,
              r = this.story,
              i = r ? 2.1 : 1.35;
            this.cue(`round`, .1, () => {
              if (r) {
                let i = this.match.round === 1 ? r.callout : r.bestOfThree ? n ? `FINAL ROUND` : `ROUND ${this.match.round}` : `SUDDEN DEATH`;
                e.say(i, `round story-call`, 1900), t.announce(this.match.round === 1 ? `round_1` : r.bestOfThree && !n ? `round_${this.match.round}` : `final_round`);
              } else {
                let r = n ? `FINAL ROUND` : `ROUND ${this.match.round}`;
                e.say(r, `round`, 1100), t.announce(n ? `final_round` : `round_${this.match.round}`);
              }
              this.ctx.news.event({
                kind: `roundStart`,
                round: this.match.round,
                final: n
              });
            }), this.cue(`fight`, i, () => {
              e.say(`FIGHT!`, `fight`, 700), t.announce(`fight`);
            }), !this.isGuest && this.phaseTime > i + .55 && this.setPhase(`fight`);
            break;
          }
        case `ko`:
          this.cue(`news`, .05, () => {
            let e = n.hp <= 0 && r.hp > 0 ? r.char.id : r.hp <= 0 && n.hp > 0 ? n.char.id : null;
            this.ctx.news.event({
              kind: `ko`,
              winner: e,
              timeUp: this.timeUp
            }), this.timeUp || this.ctx.arena.paparazzi(6);
          }), this.cue(`call`, .05, () => {
            this.timeUp ? (e.say(`TIME UP!`, `ko`, 1500), t.announce(`time_up`)) : n.hp <= 0 && r.hp <= 0 ? (e.say(`DOUBLE GHEE KHATAM!`, `ko`, 1600), t.announce(`double_ko`)) : (e.say(`GHEE KHATAM!`, `ko`, 1600), t.announce(`ko`), e.flash(`rgba(245,238,223,0.24)`, 190));
          }), !this.isGuest && this.phaseTime > (this.story ? 2.3 : 2.6) && this.finishRound();
          break;
        case `roundOver`:
          if (this.story && this.match.winner !== null && this.phaseTime > 1.4) {
            this.setPhase(`done`), this.endMatch();
            break;
          }
          if (this.bossWonMatch) this.cue(`bossWin`, 2.7, () => t.playClip(nr, rr));else if (this.match.winner !== null) {
            let e = Yn[this.fighters[this.match.winner].char.id];
            e && this.cue(`winLine`, 1.2, () => t.playClip(e, rr));
          }
          !this.isGuest && this.phaseTime > 3.6 && (this.match.winner === null ? (this.match.nextRound(), this.startRound(!1)) : this.setPhase(`matchOver`));
          break;
        case `matchOver`:
          {
            let n = this.match.winner === this.playerSide,
              [r, i] = this.playerSide === 0 ? this.fighters : [this.fighters[1], this.fighters[0]],
              a = n && !this.net && i.char.id === Sa[0] && r.char.id !== Sa[1];
            if (this.cue(`call`, .1, () => {
              a ? e.say(`ROUND 1 CLEAR!`, `round`, 0) : (e.say(n ? `YOU WIN!` : `YOU LOSE`, n ? `win` : `lose`, 0), this.bossWonMatch || t.announce(n ? `you_win` : `you_lose`));
            }), n && this.finale && this.phaseTime > 1.7) {
              this.startEntrance();
              break;
            }
            !this.isGuest && this.phaseTime > 5.5 && (this.setPhase(`done`), this.endMatch());
            break;
          }
        case `entrance`:
          this.entrance?.done && (this.setPhase(`done`), this.endMatch());
      }
    }
    endMatch() {
      this.ctx.audio.stopClip(1500);
      let e = this.match.winner === this.playerSide,
        t = this.match.winner ?? this.playerSide,
        n = this.boss;
      this.entrance && (this.chaiwalaLeft = !0), this.onMatchEnd?.(e, {
        entrance: this.entrance ? {
          x: [this.fighters[this.playerSide].x, this.entrance.bossX],
          time: this.time,
          chaiwala: this.chaiwala
        } : void 0,
        boss: n ? {
          seconds: this.bossSeconds,
          damage: n.hp <= 0 ? 100 : Math.min(100, this.bestDamage / n.maxHp * 100)
        } : void 0,
        winner: this.fighters[t].char.id,
        wins: [...this.match.wins],
        player: this.fighters[this.playerSide].char.id
      });
    }
    finishRound(e) {
      let [t, n] = this.fighters,
        r = e ?? kE(t.hp, n.hp, this.timeUp, this.bossSide, t.maxHp, n.maxHp);
      if (!e && r.perfect && r.outcome !== `draw` && this.fighters[r.outcome].hurt && (r = {
        ...r,
        perfect: !1
      }), this.emit({
        t: `ev`,
        e: `roundEnd`,
        outcome: r.outcome,
        perfect: r.perfect,
        timeUp: r.timeUp
      }), this.match.record(r), this.match.winner !== null && this.onMatchDecided?.(this.match.winner === this.playerSide), this.ctx.hud.setWins(this.match.wins), r.outcome === `draw`) this.ctx.hud.say(`DRAW`, `round`, 2200);else {
        let e = this.fighters[r.outcome];
        e.state !== `ko` && e.forceState(`victory`), e.y = 0;
        let t = r.perfect ? `PERFECT!` : `${e.char.name} WINS`;
        this.ctx.hud.say(t, r.perfect ? `perfect` : `round`, 2400), this.ctx.audio.announce(r.perfect ? `perfect` : `wins_${e.char.id}`), this.speech(r.outcome, e.char.winLine), e.state === `victory` && (this.dancer = r.outcome, this.danceCalled = !1), this.ctx.news.event({
          kind: `roundWin`,
          winner: e.char.id,
          perfect: r.perfect
        });
      }
      this.ctx.arena.cheer(1.2), this.setPhase(`roundOver`);
    }
    speech(e, t) {
      this.rigs[e].headWorld(this.tmp), this.tmp.y += .45;
      let n = this.ctx.toScreen(this.tmp);
      this.ctx.hud.speech(t, n.x, n.y, ``, `fighter${e}`);
    }
    step() {
      if (this.isGuest) {
        this.guestStep();
        return;
      }
      let [e, t] = this.fighters,
        n = this.net ? this.remoteInput.take() : null;
      if (this.phase === `super`) {
        let e = this.superMove;
        this.stepS400(), this.stepParry(e), e.step(st * e.timeScale), e.done && this.finishSuper();
        return;
      }
      if (this.phase === `grapple`) {
        let e = this.grapple;
        e.step(st), e.done && this.finishGrapple();
        return;
      }
      if (this.phase === `cow`) {
        e.update(et(), t.x), t.update(et(), e.x), EE(e, t);
        let [n, r] = e.x <= t.x ? [e, t] : [t, e],
          i = j - JD / 2,
          a = Math.max(-i, Math.min(i, (n.x + r.x) / 2)),
          o = 1 - Math.exp(-6 * st);
        n.x += (a - JD / 2 - n.x) * o, r.x += (a + JD / 2 - r.x) * o;
        return;
      }
      if (this.phase !== `fight`) {
        e.update(et(), t.x), t.update(et(), e.x), EE(e, t);
        return;
      }
      if (this.hitStop > 0) {
        n && this.remoteInput.defer(n), this.hitStop--;
        return;
      }
      let r = this.ctx.input.poll(),
        i = this.net ? this.hostDelay.pass(r) : r,
        a = +(this.playerSide === 0),
        o = this.labHold,
        s = n ?? (o ? et() : this.bot.think(this.fighters[a], this.fighters[this.playerSide], .016666666666666666)),
        c = this.playerSide === 0 ? [i, s] : [s, i];
      e.opponentOnFeet = e.classic || t.classic || vE(t) && t.superWindup === 0, t.opponentOnFeet = e.classic || t.classic || vE(e) && e.superWindup === 0, e.update(c[0], t.x), t.update(c[1], e.x), this.calm += st;
      for (let e of this.fighters) {
        let t = e.attack;
        t && (t.frame === 1 && t.def.id !== `landing` && (e.state === `attack` && (this.ctx.audio.whoosh(), this.emit({
          t: `ev`,
          e: `whoosh`,
          side: e.side
        })), this.calm = 0), t.frame === t.def.startup + 1 && WD.has(t.def.id) && this.checkChai(e));
      }
      this.calm === 0 && (this.boredFired = !1, this.tauntFired = !1);
      let superOrder = this.net ? this.fighters : [this.fighters[this.playerSide], this.fighters[+(this.playerSide === 0)]];
      for (let e of superOrder) {
        let t = this.fighters[+(e.side === 0)];
        if (e.wantsSuper && (e.classic || t.classic)) {
          let styled = e.superStyled;
          e.clearSuperState();
          _E(t) ? this.blockSuper(e.side) : this.startSuper(e.side, styled);
          return;
        }
      }
      for (let e of superOrder) {
        if (!e.superFire) continue;
        let t = this.fighters[+(e.side === 0)];
        if (!vE(t)) {
          t.airborne && e.superWait < 60 ? (e.superWait++, e.superWindup = 1) : (e.superWait = 0, e.superFire = !1, e.superWindup = 0, e.superBuffer = 0);
        } else {
          let styled = e.superStyled;
          _E(t) ? this.blockSuper(e.side) : this.startSuper(e.side, styled);
          return;
        }
      }
      // A same-frame jump defers the request until landing. Only
      // beginSuperWindup consumes a non-classic tap, and an active opponent
      // windup blocks starting a second competing windup.
      if (!this.fighters.some(f => f.superWindup > 0 || f.superFire)) {
        for (let e of superOrder) if (e.wantsSuper && vE(this.fighters[+(e.side === 0)]) && !e.classic && !this.fighters[+(e.side === 0)].classic) {
          e.beginSuperWindup(15), this.emit({
            t: `ev`,
            e: `superWindup`,
            side: e.side
          }), this.showSuperWindup(e.side);
          break;
        }
      }
      let [l, u] = wE(e, t);
      l && this.onHit(l), u && this.phase === `fight` && this.onHit(u), this.phase === `fight` && (EE(e, t), e.hp <= 0 || t.hp <= 0 ? this.enterKo(!0) : (this.boss && !this.budgetUsed && !this.net && (this.budget = Math.min(1, this.budget + st / (this.hardBoss ? $m.budgetSeconds : 10))), this.boss && this.trackBoss(this.boss), !this.labHold && this.match.tick(.016666666666666666) ? (this.timeUp = !0, this.enterKo(!1)) : (this.checkBoredom(), this.cowAt > 0 && this.match.timer <= this.cowAt && this.canCowCross() && this.startCow())));
    }
    emit(e) {
      this.net?.role === `host` && this.net.send(e);
    }
    pushRemoteInputs(e, t) {
      this.remoteInput.push(e, t);
    }
    tuneHostDelay() {
      this.net?.role === `host` && this.hostDelay.reset(UC(this.net.roundTrip()));
    }
    sendSnapshot() {
      let e = {
        t: `s`,
        n: ++this.snapSeq,
        m: [this.match.round, this.match.wins[0], this.match.wins[1], KC(this.match.timer)],
        f: [this.fighterSnap(this.fighters[0]), this.fighterSnap(this.fighters[1])],
        a: this.remoteInput.ack
      };
      this.net.sendSnapshot(JSON.stringify(e));
    }
    fighterSnap(e) {
      let t = (e.crouching ? qC.crouching : 0) | (e.holdingBack ? qC.holdingBack : 0) | (e.grounded ? qC.grounded : 0) | (e.attack?.hasHit ? qC.attackHasHit : 0) | (e.airAttackUsed ? qC.airAttackUsed : 0);
      return [KC(e.x), KC(e.y), KC(e.vx), KC(e.vy), e.facing, KC(e.hp), KC(e.meter), GC.indexOf(e.state), e.stateFrames, e.attack ? e.attack.def.id : ``, e.attack ? e.attack.frame : 0, t, e.moveRel, e.comboHits, KC(e.walkDistance), e.downFrames, e.stun, e.buffer ? JC.indexOf(e.buffer.button) + 1 : 0, e.buffer?.frames ?? 0, e.superWindup, e.throwProtect];
    }
    applySnapshot(e) {
      if (!this.isGuest || e.n <= this.lastSnapIn || (this.lastSnapIn = e.n, this.match.timer = e.m[3], this.predicting = e.a !== void 0, e.a === void 0 ? this.ownMoves.clear() : this.ownMoves.confirm(e.a), this.phase === `super` || this.phase === `grapple`)) return;
      let t = this.fighters.map((e, t) => [e.x + this.smooth[t].x, e.y + this.smooth[t].y]);
      if (e.f.forEach((e, t) => {
        let n = this.fighters[t],
          r = this.flip ? -1 : 1;
        n.x = r * e[0], n.y = e[1], n.vx = r * e[2], n.vy = e[3], n.facing = r * e[4], n.hp = e[5], n.meter = e[6], n.state = GC[e[7]] ?? `idle`, n.stateFrames = e[8];
        let i = e[9] ? Gm[e[9]] : void 0;
        n.attack = i ? {
          def: i,
          frame: e[10],
          hasHit: !!(e[11] & qC.attackHasHit)
        } : null, n.crouching = !!(e[11] & qC.crouching), n.holdingBack = !!(e[11] & qC.holdingBack), n.grounded = !!(e[11] & qC.grounded), n.moveRel = e[12], n.comboHits = e[13], n.walkDistance = e[14], n.downFrames = e[15], n.stun = e[16] ?? 0, n.buffer = e[17] ? {
          button: JC[e[17] - 1],
          frames: e[18] ?? 0
        } : null, n.airAttackUsed = !!(e[11] & qC.airAttackUsed), n.superWindup = e[19] ?? 0, n.throwProtect = e[20] ?? 0;
      }), this.phase === `fight` && this.predicting) {
        let e = this.playerSide;
        this.ownMoves.replay(this.fighters[e], this.fighters[+(e === 0)]);
      }
      this.fighters.forEach((e, n) => {
        let r = this.smooth[n],
          i = t[n][0] - e.x,
          a = t[n][1] - e.y;
        r.x = Math.abs(i) < 1.2 ? i : 0, r.y = Math.abs(a) < 1.2 ? a : 0;
      });
    }
    guestStep() {
      let e = this.ctx.input.poll(),
        t = RC(e),
        n = this.inputSeq++;
      if (this.recentInputs.push(this.flip ? RC({
        ...e,
        moveX: -e.moveX || 0
      }) : t), this.recentInputs.length > 8 && this.recentInputs.shift(), this.net.sendInputs(BC(n, this.recentInputs)), this.phase === `super` && this.superMove) {
        this.superMove.done || this.superMove.step(st * this.superMove.timeScale);
        return;
      }
      if (this.phase === `grapple` && this.grapple) {
        this.grapple.done || this.grapple.step(st);
        return;
      }
      let r = this.phase === `fight` && this.predicting;
      if (r && this.ownMoves.record(n, t, this.hitStop > 0), this.hitStop > 0) {
        this.hitStop--;
        return;
      }
      let i = this.fighters[this.playerSide];
      for (let e of this.fighters) r && e === i || (e.stateFrames++, e.attack && e.attack.frame++, (!e.grounded || e.y > 0) && (e.vy -= 24 * st, e.y += e.vy * st, e.y <= 0 && (e.y = 0, e.vy = 0)), e.x = Math.max(-j, Math.min(j, e.x + e.vx * st)));
      r && (HE(i, this.fighters[+(this.playerSide === 0)], e), i.state === `attack` && i.attack?.frame === 1 && n >= this.whooshFrom && (this.ctx.audio.whoosh(), this.whooshFrom = n + qD));
    }
    screenSide(e) {
      return this.flip ? +(e === 0) : e;
    }
    applyNetEvent(e) {
      if (this.isGuest) switch ((e.e === `ko` || e.e === `roundEnd` || e.e === `round` || e.e === `cow`) && this.leaveCinematic(`fight`), e.e) {
        case `phase`:
          this.phaseFromHost(e.p);
          break;
        case `round`:
          this.match.nextRound(), this.startRound(!1);
          break;
        case `whoosh`:
          e.side !== this.playerSide && this.ctx.audio.whoosh();
          break;
        case `chai`:
          this.chaiFx(this.fighters[e.side]);
          break;
        case `speech`:
          this.speech(e.side, e.text);
          break;
        case `bored`:
          this.ctx.news.event({
            kind: `bored`
          }), this.ctx.audio.newsSting();
          break;
        case `super`:
          this.phase !== `super` && this.startSuper(e.side, !!e.styled);
          break;
        case `superBlocked`:
          {
            let f = this.fighters[e.side];
            f.meter = 0, f.clearSuperState(), this.showSuperBlocked(e.side);
            break;
          }
        case `superWindup`:
          this.showSuperWindup(e.side);
          break;
        case `hit`:
          {
            let t = e.hit,
              n = this.fighters[t.a],
              r = this.fighters[+(t.a === 0)];
            r.comboHits = t.combo, this.onHit({
              attacker: n,
              defender: r,
              moveId: t.moveId,
              blocked: t.blocked,
              grab: t.grab,
              damage: t.damage,
              knockdown: t.knockdown,
              ko: t.ko,
              counter: t.counter,
              x: this.flip ? -t.x : t.x,
              y: t.y
            });
            break;
          }
        case `ko`:
          this.timeUp = e.timeUp, this.phase !== `ko` && this.enterKo(e.slowMo);
          break;
        case `cow`:
          this.phase !== `cow` && this.startCow(this.flip ? !e.fromLeft : e.fromLeft);
          break;
        case `roundEnd`:
          this.finishRound({
            outcome: e.outcome,
            perfect: e.perfect,
            timeUp: e.timeUp
          });
      }
    }
    phaseFromHost(e) {
      e !== this.phase && (this.leaveCinematic(e), (e === `intro` || e === `roundCall`) && this.ctx.input.clearEdges(), this.setPhase(e), e === `done` && this.endMatch());
    }
    leaveCinematic(e) {
      if (this.phase === `super` && this.endFinisher(), this.phase === `super` && this.superMove) {
        let e = this.fighters[this.superCaster];
        this.superMove.dispose(), this.superMove = null, e.y = 0, this.ctx.hud.setSuperView(!1), this.ctx.hud.setVignette(!1), this.ctx.arena.setMood(0), this.ctx.arena.setLook(null), BD();
      }
      for (let f of this.fighters) f.clearSuperState();
      this.phase === `grapple` && this.grapple && (this.grapple.dispose(), this.grapple = null, this.fighters[this.grappleSide].y = 0), this.phase === `cow` && this.cow && (this.cow.dispose(), this.cow = null, this.ctx.audio.stopLoop(.4), e === `fight` && (this.ctx.hud.say(`FIGHT!`, `fight`, 700), this.ctx.audio.announce(`fight`)));
    }
    checkChai(e) {
      let t = e.x + e.facing * mh(e, e.attack.def.id) * .8;
      this.chaiwala.tryKnock(t, e.facing) && (this.emit({
        t: `ev`,
        e: `chai`,
        side: e.side
      }), this.chaiFx(e));
    }
    chaiFx(e) {
      let {
        audio: t,
        news: n,
        arena: r,
        hud: i
      } = this.ctx;
      t.cupBreak(), t.newsSting(), n.event({
        kind: `chai`,
        kicker: e.char.id
      }), r.cheer(.8), this.chaiwala.headWorld(this.tmp), this.tmp.y += .35;
      let a = this.ctx.toScreen(this.tmp);
      i.speech(this.chaiwala.upsetLine(), a.x, a.y, `small`);
    }
    checkBoredom() {
      if (this.calm > 3.2 && !this.tauntFired) {
        this.tauntFired = !0;
        let e = +(this.playerSide === 0);
        if (this.fighters[e].actionable) {
          let t = Wh(this.fighters[e].char.id, this.rng);
          this.emit({
            t: `ev`,
            e: `speech`,
            side: e,
            text: t
          }), this.speech(e, t);
        }
      }
      this.calm > 4.5 && !this.boredFired && (this.boredFired = !0, this.emit({
        t: `ev`,
        e: `bored`
      }), this.ctx.news.event({
        kind: `bored`
      }), this.ctx.audio.newsSting());
    }
    canCowCross() {
      return this.hitStop === 0 && this.fighters.every(e => e.actionable && e.y === 0 && e.hp > 0);
    }
    triggerCow() {
      return this.phase !== `fight` || !this.canCowCross() ? !1 : (this.startCow(), !0);
    }
    startCow(e) {
      this.cowAt = -1;
      let [t, n] = this.fighters;
      for (let e of this.fighters) e.attack = null, e.buffer = null, e.vx = 0, e.forceState(`idle`);
      let r = (t.x + n.x) / 2,
        i = e ?? this.rng() < .5;
      this.emit({
        t: `ev`,
        e: `cow`,
        fromLeft: i
      });
      let a = 7.5,
        {
          hud: o,
          audio: s,
          news: c,
          arena: l
        } = this.ctx,
        u = r + (i ? -7.5 : a),
        d = r + (i ? a : -7.5);
      l.stage === `road` ? (this.cow = new BE(this.ctx.scene, u, d), o.say(`⚠ SABZI WALA<small>Aloo le lo, pyaaz le lo!</small>`, `cow`, 2600), s.startLoop(`aloolelo`)) : (this.cow = new og(this.ctx.scene, u, d), o.say(`⚠ COW CROSSING<small>Sab ruk jao!</small>`, `cow`, 2600), s.moo()), s.newsSting(), c.event({
        kind: `cow`
      }), this.setPhase(`cow`);
    }
    updateCow(e) {
      let t = this.cow;
      if (!t) return;
      let n = t.update(e),
        r = t instanceof BE;
      if (n.moo) {
        r || this.ctx.audio.moo(), this.tmp.set(t.posX, r ? 2.2 : 1.9, 1.25);
        let e = this.ctx.toScreen(this.tmp);
        this.ctx.hud.speech(r ? `ALOO LE LO! PYAAZ LE LO!` : `MOOOOO!`, e.x, e.y, `small`);
      }
      n.step && !r && this.ctx.audio.cowBell(), t.done && (t.dispose(), this.cow = null, this.ctx.audio.stopLoop(.4), this.ctx.news.event({
        kind: `cowGone`
      }), this.ctx.hud.say(`FIGHT!`, `fight`, 700), this.ctx.audio.announce(`fight`), this.calm = 0, this.ctx.input.clearEdges(), this.setPhase(`fight`));
    }
    updateChaiwala(e) {
      let t = this.chaiwala.update(e, this.time);
      if (t.shout && this.phase !== `super` && this.phase !== `entrance`) {
        this.ctx.audio.chaiTing(), this.chaiwala.headWorld(this.tmp), this.tmp.y += .35;
        let e = this.ctx.toScreen(this.tmp);
        e.x > 40 && e.x < window.innerWidth - 40 && e.y > 60 && e.y < window.innerHeight - 60 && this.ctx.hud.speech(t.shout, e.x, e.y, `small`);
      }
      let n = this.chaiwala.flyingCupPos(this.tmp2);
      n && this.ctx.fx.particles.emit(n, {
        count: 2,
        speed: .8,
        color: 10510634,
        life: .5,
        size: .08,
        gravity: 6,
        drag: 1
      });
    }
    updateCrowdMood() {
      let [e, t] = this.fighters,
        n = e.hp - t.hp,
        r = Math.abs(n) < 8 ? null : n > 0 ? e.char.id : t.char.id;
      this.ctx.arena.setLeader(r, Math.abs(n) / 55, r === e.char.id ? t.char.id : e.char.id), r && this.lastLeader && r !== this.lastLeader && this.phase === `fight` && this.ctx.news.event({
        kind: `comeback`,
        leader: r
      }), r && (this.lastLeader = r);
      let i = this.phase === `fight` ? Math.max(0, Math.min(1, (this.calm - 4) / 1.5)) : 0;
      this.ctx.arena.setBoredom(i);
    }
    enterKo(e) {
      this.emit({
        t: `ev`,
        e: `ko`,
        slowMo: e,
        timeUp: this.timeUp
      }), this.story && !this.timeUp ? (this.timeScale = .3, this.slowMoTime = 2, this.ctx.cam.shake(.18, .5)) : e && (this.timeScale = .3, this.slowMoTime = 1.1);
      for (let e of this.fighters) e.hp > 0 && e.actionable && e.enter(`idle`), e.vx = e.state === `ko` ? e.vx : 0;
      this.setPhase(`ko`);
    }
    onHit(e) {
      e.defender === this.boss && e.attacker.side === this.playerSide && !e.blocked && !this.budgetUsed && (this.budget = Math.min(1, this.budget + e.damage / 40)), this.emit({
        t: `ev`,
        e: `hit`,
        hit: {
          a: e.attacker.side,
          moveId: e.moveId,
          blocked: e.blocked,
          grab: e.grab,
          damage: e.damage,
          knockdown: e.knockdown,
          ko: e.ko,
          counter: e.counter,
          x: KC(e.x),
          y: KC(e.y),
          combo: e.defender.comboHits
        }
      });
      let {
          fx: t,
          audio: n,
          cam: r,
          arena: i,
          hud: a
        } = this.ctx,
        o = e.blocked ? .3 : Math.min(1.4, e.damage / 11 + (e.knockdown ? .4 : 0));
      if (this.tmp.set(e.x, e.y, .25), t.hitSpark(this.tmp, o, e.blocked, e.attacker.facing), e.attacker.char.id === `mbapu` && (t.particles.emit(this.tmp, {
        count: 25,
        speed: 4.2,
        color: 16766720,
        life: .5,
        size: .22
      }), (e.knockdown || o > .6) && t.shockwave(this.tmp, 16766720, .35, 2.8)), this.calm = 0, e.grab === `connect`) {
        this.startGrapple(e.attacker.side);
        return;
      }
      if (e.grab === `break`) {
        this.tmp.set(e.x, 1.9, .3);
        let t = this.ctx.toScreen(this.tmp);
        a.popup(`THROW BREAK!`, t.x, t.y, `#7fd6ff`), n.block(), this.hitStop = hitStopFrames(e);
        return;
      }
      if (e.blocked) {
        this.ctx.news.event({
          kind: `block`,
          attacker: e.attacker.char.id
        }), n.block(), this.hitStop = hitStopFrames(e), feelHit(this, e), r.shake(.03, .12);
        return;
      }
      e.attacker.char.id === `mbapu` && t.particles.emit(this.tmp, {
        count: 22,
        speed: 5.5,
        color: 16766720,
        life: .45,
        size: .22,
        drag: 2
      }), n.hit(o), e.defender.side === this.playerSide && Lt(e.knockdown ? 70 : 28), this.hitStop = hitStopFrames(e), feelHit(this, e), r.shake(.05 + o * .09, .18), i.cheer(.25 + o * .3);
      let s = e.attacker.char.moveNames[e.moveId];
      if (this.ctx.news.event({
        kind: `hit`,
        attacker: e.attacker.char.id,
        move: s ?? GD[e.moveId],
        damage: e.damage,
        knockdown: e.knockdown
      }), e.knockdown && i.paparazzi(6), s || e.counter) {
        this.tmp.y += .5;
        let t = this.ctx.toScreen(this.tmp);
        a.popup(e.counter ? `COUNTER!` : s, t.x, t.y, e.counter ? `#ffe14d` : e.attacker.char.accent);
      }
      a.combo(e.attacker.side, e.defender.comboHits);
    }
    get bossWonMatch() {
      let e = this.match.winner;
      return e !== null && e !== this.playerSide && this.fighters[e].isBoss;
    }
    get bossSide() {
      return this.boss?.side ?? null;
    }
    get boss() {
      return this.fighters.find(e => e.isBoss) ?? null;
    }
    trackBoss(e) {
      this.bossSeconds += st, e.hp < this.bossHpSeen ? (this.roundDamage += this.bossHpSeen - e.hp, this.bossCalm = 0) : this.bossCalm += st, this.hardBoss && this.bossCalm >= $m.regenDelay && e.hp > 0 && (e.hp = Math.min(e.maxHp, e.hp + $m.regen * st)), this.bossHpSeen = e.hp, this.bestDamage = Math.max(this.bestDamage, this.roundDamage);
    }
    beginBossIntro() {
      let {
        audio: e,
        hud: t,
        arena: n
      } = this.ctx;
      t.show(!1), t.cinema(!0, !0), t.setVignette(!0), n.setMood(.8), e.silenceMusic(!0), e.playClip(Xn);
    }
    stepBossIntro() {
      let {
        audio: e,
        hud: t,
        cam: n,
        arena: r
      } = this.ctx;
      this.cue(`bossTitle`, 8.1, () => {
        e.boom(), n.shake(.14, .4), t.cinemaTitle(`AB ASLI PARIKSHA`, `MBAPU · ANTIM YODDHA`);
      }), this.cue(`bossFade`, 8, () => e.stopClip(2400)), this.cue(`bossOpen`, 9.3, () => {
        t.cinema(!1), t.setVignette(!1), t.show(!0), e.silenceMusic(!1);
      }), r.setMood(.8 * (1 - L((this.phaseTime - 8.8) / 1.6)));
    }
    startEntry() {
      let {
          scene: e,
          cam: t,
          fx: n,
          audio: r,
          hud: i,
          arena: a
        } = this.ctx,
        o = (this.net || this.playerSide === 0 ? [1, 0] : [0, 1]).find(e => vD(this.fighters[e].char.id));
      o !== void 0 && (this.entrySide = o, this.entry = yD({
        scene: e,
        cam: t,
        fx: n,
        audio: r,
        hud: i,
        arena: a,
        fighter: this.fighters[o],
        other: this.fighters[+(o === 0)],
        popup: (e, t, n) => {
          let r = this.ctx.toScreen(t);
          i.popup(e, r.x, r.y, n);
        }
      }), this.entry?.music && (r.silenceMusic(!0), r.playClip(this.entry.music)));
    }
    endEntry() {
      this.entry?.music && (this.ctx.audio.stopClip(400), this.ctx.audio.silenceMusic(!1)), this.entry?.finish(), this.entry = null;
    }
    startEntrance() {
      let {
          scene: e,
          cam: t,
          fx: n,
          audio: r,
          hud: i,
          arena: a
        } = this.ctx,
        o = this.fighters[this.playerSide],
        s = +(this.playerSide === 0);
      this.dancer = null, this.entrance = new IE({
        scene: e,
        cam: t,
        fx: n,
        audio: r,
        hud: i,
        arena: a,
        winner: o,
        beaten: this.fighters[s],
        winnerRig: this.rigs[this.playerSide],
        beatenRig: this.rigs[s]
      }), this.setPhase(`entrance`);
    }
    get budgetReady() {
      let e = this.fighters[this.playerSide];
      return !!this.boss && !this.net && !this.budgetUsed && this.budget >= 1 && this.phase === `fight` && this.hitStop === 0 && e.actionable && e.hp > 0 && this.boss.hp > 1;
    }
    callBudget() {
      if (!this.budgetReady) return !1;
      let e = this.playerSide,
        t = this.fighters[e],
        n = this.boss,
        {
          hud: r,
          audio: i,
          arena: a,
          cam: o,
          fx: s,
          scene: c
        } = this.ctx;
      this.budgetUsed = !0, this.budget = 0, A(`budget_called`, {
        player: t.char.id
      });
      for (let e of [t, n]) e.attack = null, e.vx = 0, e.vy = 0;
      return t.forceState(`super`), n.forceState(`frozen`), this.superCaster = e, this.superMove = new Eu({
        scene: c,
        cam: o,
        fx: s,
        audio: i,
        arena: a,
        caster: t,
        target: n,
        casterRig: this.rigs[e],
        targetRig: this.rigs[n.side],
        flash: (e, t) => r.flash(e, t),
        clipTime: () => null,
        popup: (e, t, n) => {
          let i = this.ctx.toScreen(t);
          r.popup(e, i.x, i.y, n);
        },
        speech: (t, r) => this.speech(t === `caster` ? e : n.side, r)
      }, this.hardBoss ? $m.budgetShare : void 0), r.say(`📕 BUDGET PESH HAI!<small>Ab lagega tax</small>`, `cow`, 1800), i.playClip(Jn), r.setVignette(!0), a.setMood(.6), i.newsSting(), this.setPhase(`super`), !0;
    }
    skipCinema() {
      if (this.phase === `intro` && this.bossIntro && (this.phaseTime = this.phaseTime < HD ? HD : UD), this.phase === `intro` && this.entry) {
        for (let e of [`a`, `b`, `paparazzi`]) this.cues.add(e);
        this.phaseTime = Math.max(this.phaseTime, this.entry.length);
      }
      this.entrance?.skip();
    }
    blockSuper(e) {
      let t = this.fighters[e];
      t.meter = 0, t.clearSuperState(), this.emit({
        t: `ev`,
        e: `superBlocked`,
        side: e
      }), this.isGuest || A(`super_blocked`, {
        character: t.char.id,
        by: e === this.playerSide ? `player` : this.net ? `friend` : `cpu`
      }), this.showSuperBlocked(e);
    }
    showSuperWindup(e) {
      let {
          fx: t,
          audio: n
        } = this.ctx,
        r = this.fighters[e];
      this.tmp.set(r.x, 1.1, .25), t.particles.emit(this.tmp, {
        count: 18,
        speed: 2.2,
        color: 16765803,
        life: .3,
        size: .07,
        drag: 2
      }), n.eyeZing(), this.calm = 0;
    }
    showSuperBlocked(e) {
      let {
          fx: t,
          audio: n,
          cam: r,
          hud: i
        } = this.ctx,
        a = this.fighters[e],
        o = this.fighters[+(e === 0)];
      this.tmp.set(o.x, 1.2, .25), t.hitSpark(this.tmp, .9, !0, a.facing), t.shockwave(this.tmp, 16765803, .35, 1.8), this.tmp.set(o.x, 2.1, .3);
      let s = this.ctx.toScreen(this.tmp);
      i.popup(`SUPER BLOCKED!`, s.x, s.y, `#ffd36b`), n.block(), r.shake(.06, .2), this.hitStop = 8, this.calm = 0;
    }
    startSuper(e, t = !1) {
      let n = this.fighters[e],
        r = t ? rs(this.styles[e], n.char.id) : null;
      this.emit({
        t: `ev`,
        e: `super`,
        side: e,
        ...(r ? {
          styled: !0
        } : {})
      }), this.isGuest || A(`super_used`, {
        character: n.char.id,
        by: e === this.playerSide ? `player` : this.net ? `friend` : `cpu`
      });
      let i = this.fighters[+(e === 0)],
        {
          hud: a,
          audio: o,
          arena: s,
          cam: c,
          fx: l,
          scene: u
        } = this.ctx;
      n.meter = 0, n.clearSuperState(), n.attack = null, n.vx = 0, n.holdingBack = !1, n.forceState(`super`), this.parryHeld = !0, i.clearSuperState(), i.attack = null, i.vx = 0, i.vy = 0, i.holdingBack = !1, i.forceState(`frozen`), this.ctx.input.clearTouchButtons?.(), this.superCaster = e, this.superMove = (r ? OC : startDirectedSuper)({
        scene: u,
        cam: c,
        fx: l,
        audio: o,
        arena: s,
        caster: n,
        target: i,
        casterRig: this.rigs[e],
        targetRig: this.rigs[i.side],
        flash: (e, t) => a.flash(e, t),
        clipTime: () => o.clipTime(),
        popup: (e, t, n) => {
          let r = this.ctx.toScreen(t);
          a.popup(e, r.x, r.y, n);
        },
        speech: (t, n) => this.speech(t === `caster` ? e : i.side, n)
      }, r), this.startS400(e, i), this.endFinisher();
      let d = this.ctx.cine;
      d?.superStart(n.char.accent);
      let f = () => {
        if (!d) return;
        let t = this.rigs[i.side];
        d.impact(e => t.chestWorld(e)), c.punch(7, (this.screenSide(e) === 0 ? 1 : -1) * .07);
      };
      if (this.superMove.onImpact = f, Ta(n.char.id) && !r) {
        let e = new hD({
          scene: u,
          fx: l,
          audio: o,
          cam: c,
          caster: n,
          target: i
        }, n.char.id);
        this.finisher = e, this.superMove.onImpact = () => {
          f(), e.impact(), this.timeScale = fD, this.slowMoTime = dD;
        };
      } else r ? (zD({
        who: n.char.name,
        name: r.name,
        portrait: this.ctx.portraits[n.char.id],
        accent: n.char.accent,
        side: this.screenSide(e)
      }), o.sfx(`cutin_slash`, .9)) : a.superBanner(n.char, this.ctx.portraits[n.char.id], this.screenSide(e), fighterKits[n.char.id] ? 910 : n.char.id === `nitin` ? 1e3 : 1700);
      a.setVignette(!0), s.setMood(.65);
      let p = r ? r.clip : qn[n.char.id];
      p && o.playClip(p, r ? 1 : ir[n.char.id] ?? 1, !!r), this.ctx.news.event({
        kind: `super`,
        caster: n.char.id,
        superName: r?.name ?? n.char.superName
      }), this.setPhase(`super`);
    }
    startGrapple(e) {
      let t = this.fighters[e];
      this.isGuest || A(`grapple`, {
        character: t.char.id,
        by: e === this.playerSide ? `player` : this.net ? `friend` : `cpu`
      });
      let n = this.fighters[+(e === 0)],
        {
          hud: r,
          audio: i,
          arena: a,
          cam: o,
          fx: s,
          news: c,
          scene: l
        } = this.ctx;
      this.grappleSide = e, this.grapple = Yg({
        scene: l,
        attacker: t,
        defender: n,
        fx: s,
        audio: i,
        arena: a,
        cam: o,
        attRig: this.rigs[e],
        defRig: this.rigs[n.side],
        popup: (e, t, n) => {
          let i = this.ctx.toScreen(t);
          r.popup(e, i.x, i.y, n);
        },
        speech: (t, r) => this.speech(t === `attacker` ? e : n.side, r),
        onImpact: (i, a) => {
          c.event({
            kind: `hit`,
            attacker: t.char.id,
            move: t.char.moveNames.grab ?? `GRAB`,
            damage: i,
            knockdown: a
          }), r.combo(e, n.comboHits);
        }
      }), this.setPhase(`grapple`);
    }
    finishGrapple() {
      let e = this.fighters[this.grappleSide],
        t = this.fighters[+(this.grappleSide === 0)];
      this.grapple?.dispose(), this.grapple = null, e.y = 0, e.forceState(`idle`), t.state === `frozen` && t.forceState(`idle`), this.ctx.input.clearEdges(), t.hp <= 0 ? this.enterKo(!1) : this.setPhase(`fight`);
    }
    endFinisher() {
      this.finisher?.finish(), this.finisher = null;
    }
    finishSuper() {
      let e = this.fighters[this.superCaster],
        t = this.fighters[+(this.superCaster === 0)];
      this.endS400(), this.endFinisher();
      let n = !!this.superMove?.parried,
        r = n && e.char.id === Sa[0];
      this.superMove?.dispose(), this.superMove = null, e.clearSuperState(), t.clearSuperState(), e.y = 0, e.vx = 0, e.vy = 0, e.grounded = !0, e.forceState(`idle`), n && (this.onPlayerParry?.(), e.forceState(`hitstun`), e.stun = YD, t.y = 0, t.vx = 0, t.vy = 0, t.grounded = !0, this.ctx.audio.stopClip(300), this.ctx.hud.say(r ? `LOCKDOWN PARRY!` : `SUPER PARRIED!`, `perfect`, 1600), A(`super_parry`, {
        player: t.char.id,
        vs: e.char.id
      })), this.ctx.input.clearEdges(), this.ctx.input.clearTouchButtons?.(), this.ctx.hud.setSuperView(!1), this.ctx.hud.setVignette(!1), this.ctx.arena.setMood(0), this.ctx.arena.setLook(null), BD(), t.hp <= 0 ? this.setPhase(`ko`) : (t.state === `frozen` && t.forceState(`idle`), this.setPhase(`fight`));
    }
    startS400(e, t) {
      let n = this.radars[t.side],
        r = this.superMove;
      if (!n || !r) return;
      let i = this.fighters[e],
        a = (e, t, n) => {
          let r = this.ctx.toScreen(t);
          this.ctx.hud.popup(e, r.x, r.y, n);
        };
      if (!n.incoming(i.char.id)) {
        n.ready && a(`S-400: NO LOCK!`, this.tmp.set(t.x, 2.6, .4), `#ff8a70`);
        return;
      }
      let {
        scene: o,
        fx: s,
        audio: c,
        cam: l,
        hud: u
      } = this.ctx;
      this.s400Side = t.side, this.s400Press = !1;
      let d = new oD({
        scene: o,
        fx: s,
        audio: c,
        cam: l,
        defender: t,
        attacker: i,
        popup: a,
        flash: (e, t) => u.flash(e, t)
      });
      this.s400 = d, t.side !== this.playerSide && n.planCpu(this.cpuLevel, this.rng), r.interceptShield = () => d.shielded ? (d.absorb(), !0) : !1;
    }
    stepS400() {
      let e = this.s400,
        t = this.radars[this.s400Side];
      if (!e || !t) return;
      let n = t.step(st);
      if (!n && this.s400Side === this.playerSide && t.phase !== `off`) {
        let e = this.ctx.input.poll().super || this.s400Press;
        this.s400Press = !1, e && (n = t.press());
      }
      if (n && (e.resolve(n), this.s400Hud?.resolved(this.s400Side, n), A(`s400`, {
        result: n,
        by: this.s400Side === this.playerSide ? `player` : `cpu`,
        vs: this.fighters[this.superCaster].char.id
      })), this.s400Hud?.update(this.s400Side, t.phase, t.time, WE, t.window), e.step(st, t.phase), e.shielded) {
        let e = this.fighters[this.s400Side],
          t = this.fighters[this.superCaster];
        e.y = 0, e.facing = Math.sign(t.x - e.x) || e.facing;
      }
    }
    stepParry(e) {
      e.parryClock += st;
      let t = this.fighters[+(this.superCaster === 0)];
      if (e.parried || this.s400 || this.net || t.side !== this.playerSide) return;
      let n = this.fighters[this.superCaster];
      if (n.char.id === Sa[1]) return;
      let r = Math.sign(t.x - n.x) || -n.facing,
        i = this.ctx.input.poll().moveX === r;
      i && !this.parryHeld && e.tryParry(), this.parryHeld = i;
    }
    endS400() {
      this.s400 && (this.radars[this.s400Side]?.end(), this.s400.finish(), this.s400 = null, this.s400Hud?.hidePrompt());
    }
    shieldedDefender(e) {
      return this.phase === `super` && !!this.s400?.shielded && e === this.s400Side;
    }
    danceCamera(e) {
      let {
        cam: t,
        hud: n,
        arena: r,
        fx: i
      } = this.ctx;
      if (!this.danceCalled) {
        this.danceCalled = !0;
        let t = e.char.dance.label;
        this.tmp.set(e.x, 2.6, .3);
        let r = this.ctx.toScreen(this.tmp);
        n.popup(t, r.x, r.y + 60, e.char.accent);
      }
      let a = Math.sin(this.time * .45) * .75 + (e.facing > 0 ? .25 : -.25);
      if (this.tmp.set(e.x, 1.05, 0), this.tmp2.set(e.x + Math.sin(a) * 4, 1.45, Math.cos(a) * 4), t.set(this.tmp2, this.tmp, 2.2, 40), r.cheer(.02), Math.random() < .6) {
        let t = e.char.dance.colors;
        this.tmp.set(e.x + (Math.random() - .5) * 3, 3.2, (Math.random() - .5) * 2), i.particles.emit(this.tmp, {
          count: 2,
          speed: .6,
          color: t[Math.floor(Math.random() * 3)],
          life: 1.8,
          size: .14,
          gravity: 1.2,
          drag: 1.5
        });
      }
    }
    get introLength() {
      return this.bossIntro ? UD : this.entry ? this.entry.length : this.fighters.some(e => e.char.danceIntro) ? 4.4 : 3.2;
    }
    showsClip(e) {
      let t = this.fighters[e];
      if (t.char.id === "kenneth" && this.phase === "fight" && ["idle", "walk", "crouch", "blockstun"].includes(t.state)) return false;
      if (t.char.id === "shade" && this.phase === "fight" && (t.state === "crouch" || t.state === "blockstun" && t.crouching)) return true;
      return t.state === `crouch` || t.state === `blockstun` && t.crouching ? !1 : t.char.id === `mbapu` ? !0 : t.char.fightClips ? this.phase === `intro` && this.entry?.clip && e === this.entrySide ? !0 : this.phase === `grapple` ? e === this.grappleSide && !!this.grapple?.attClip : this.shieldedDefender(e) ? !0 : this.phase === `super` ? e === this.superCaster && !!this.superMove?.casterClip : [`super`, `frozen`, `victory`, `intro`].includes(t.state) || this.phase === `entrance` ? !1 : t.state !== `idle` || this.phase !== `cow` && (this.phase !== `roundCall` || this.match.round !== 1) : !1;
    }
    clipFor(e) {
      let t = this.fighters[e],
        n = this.fighters[+(e === 0)];
      if (this.phase === `intro` && this.entry?.clip && e === this.entrySide) return this.entry.clip;
      if (this.phase === `intro` && this.bossIntro && t.isBoss) {
        let e = this.phaseTime;
        return e < HD ? {
          name: `hiphop`,
          time: e,
          fade: .2
        } : e < 9.3 ? {
          name: `bow`,
          time: .2 + (e - HD),
          fade: .35
        } : {
          name: `stance`,
          time: this.time,
          loop: !0,
          fade: .45
        };
      }
      if (this.phase === `super` && this.superMove) {
        if (this.shieldedDefender(e)) return {
          name: `block`,
          time: .45,
          fade: .12
        };
        let t = e === this.superCaster ? this.superMove.casterClip : this.superMove.targetClip;
        if (t) return t;
      }
      if (this.phase === `grapple` && this.grapple && e === this.grappleSide && this.grapple.attClip) return this.grapple.attClip;
      let r = n.attackPhase,
        i = (r === `startup` || r === `active`) && Math.abs(n.x - t.x) < 2.4;
      return ch(t, this.time, i, this.phase);
    }
    poseFor(e) {
      let t = this.fighters[e],
        n = this.fighters[+(e === 0)];
      if (this.phase === `entrance` && this.entrance && !t.isBoss && e !== this.playerSide) {
        let e = this.entrance.beatenPose(this.time);
        if (e) return {
          pose: e,
          rate: 6
        };
      }
      if (this.phase === `intro` && this.entry?.pose && e === this.entrySide) return {
        pose: this.entry.pose,
        rate: 12
      };
      if (this.phase === `super` && this.superMove) {
        let t = e === this.superCaster ? this.superMove.casterPose : this.superMove.targetPose;
        if (t) {
          // Let short throws and flinches register before their release
          // frames. Ease into a cinematic from the previous fighting pose.
          const move = this.superMove;
          const local = skillColors[this.fighters[this.superCaster].char.id];
          const rate = e === this.superCaster ? 24 : 32;
          return {pose:t, rate:e === this.superCaster && move.poseRate ? move.poseRate : local ? 12+(rate-12)*skillEase((move.t ?? 0)/.32) : 12};
        }
      }
      if (this.phase === `grapple` && this.grapple) {
        let t = e === this.grappleSide ? this.grapple.attPose : this.grapple.defPose;
        if (t) return {
          pose: t,
          rate: this.grapple.poseRate
        };
      }
      if (this.phase === `cow` && t.state === `idle`) return {
        pose: F(V(this.time, t.char.id), {
          rootY: -.03,
          spineF: .12,
          headF: .15,
          headT: .6,
          hipsT: 0,
          spineT: 0,
          ...$l
        }),
        rate: 6
      };
      if (this.phase === `roundCall` && this.match.round === 1 && t.state === `idle`) return {
        pose: nu(this.time + e * 1.9, t.char.id),
        rate: 6
      };
      let r = n.attackPhase,
        i = (r === `startup` || r === `active`) && Math.abs(n.x - t.x) < 2.4,
        a = kitStatePose(t, iu(t, {
          time: this.time,
          threatened: i
        }), this.time),
        o = 14;
      return t.state === `attack` || t.state === `jump` && t.attack ? o = 30 : t.state === `hitstun` || t.state === `blockstun` ? o = 32 : t.state === `knockdown` || t.state === `ko` ? o = 10 : t.state === `victory` && (o = 22), {
        pose: a,
        rate: o
      };
    }
    updateVisuals(e, t) {
      let {
        cam: n,
        fx: r,
        arena: i,
        hud: a
      } = this.ctx;
      const showReal = showFighterStep(this, this.drawAmount ?? 1);
      const room = hitRoom(this, e);
      const ownsPose = this.phase === `super` || this.phase === `grapple` || this.phase === `entrance`;
      for (let i of [0, 1]) {
        let a = this.fighters[i],
          {
            pose: o,
            rate: s
          } = this.poseFor(i),
          c = this.rigs[i],
          l = a.state === `victory` && (!fighterKits[a.char.id] || a.stateFrames > kitVictoryFrames) || a.state === `intro` && !!a.char.danceIntro,
          u = this.phase === `intro` && !!this.entry && i === this.entrySide,
          d = l && !u && this.phase !== `super` && this.phase !== `grapple` && !!c.playDance?.(t),
          clip = !d && this.showsClip(i) ? this.clipFor(i) : null,
          f = !!clip && !!c.playClip?.(clip, t);
        // Computed poses keep the lead foot that the recorded clips use.
        const long = this.phase === `super` && i === this.superCaster ? this.superMove?.longPlay : null;
        const mirror = long ? a.facing < 0 && long.mirrored : a.facing < 0 && (f || !d && !u && !ownsPose && !!a.char.fightClips),
          next = {kind: d ? `dance` : f ? `clip` : `pose`, name: clip?.name, time: clip?.time, loop: clip?.loop, mirror},
          last = c.motionBlend?.last;
        if (!d && !f) {
          c.stopDance?.(), c.stopClip?.();
          (!ownsPose || long) && last && last.kind !== `pose` && last.mirror === mirror && c.snapTo(o);
          c.blendTo(o, s, t);
        }
        f && !long || c.setMirror?.(mirror);
        blendRigPose(c, next, [`attack`, `hitstun`, `blockstun`].includes(a.state) || a.attack ? .06 : .13, t, !ownsPose || !!long);
        let p = this.phase === `grapple` ? this.grapple : null,
          m = this.phase === `super` && i !== this.superCaster && !this.shieldedDefender(i) ? this.superMove : null,
          h = p ? i === this.grappleSide ? p.attTf : p.defTf : (this.phase === `super` && i === this.superCaster ? this.superMove?.casterTf : m?.targetTf) ?? (u ? this.entry?.tf ?? null : null);
        if (h) c.setFree(h.x, h.y, h.z, h.yaw, h.roll);else {
          let n = this.smooth[i],
            r = Math.exp(-e * 14);
          n.x *= r, n.y *= r;
          let o = a.x + n.x + room[i],
            s = Math.max(0, a.y + n.y);
          d ? c.setTransform(o, s, a.facing, t, Math.PI / 2 - .3) : f ? (c.setMirror?.(a.facing < 0), c.setTransform(o, s, a.facing, t, a.state === `victory` ? Math.PI / 2 - .08 : a.char.id === "shade" ? .14 : eh)) : c.setTransform(o, s, a.facing, t);
        }
        (a.state === `knockdown` || a.state === `ko`) && a.grounded && !this.wasGrounded[i] && (r.dust(this.tmp2.set(a.x, .05, 0), 1.2), this.ctx.audio.thud(), n.shake(.12, .2)), this.wasGrounded[i] = a.grounded;
      }
      feelFight(this, t);
      let [o, s] = this.fighters;
      if (this.phase === `intro` && this.bossIntro && this.boss) {
        let e = this.boss,
          t = this.fighters[this.playerSide],
          r = t.x >= e.x ? 1 : -1,
          i = z(L((this.phaseTime - 7) / 3.4000000000000004)),
          a = (t.x + e.x) / 2,
          o = Math.abs(t.x - e.x);
        this.tmp.set(e.x + (a - e.x) * i, 1.05 - .05 * i, 0), this.tmp2.set(e.x + r * 2.4 * (1 - i) + (a - e.x) * i, .7 + (.85 + o * .06) * i, 4.1 + (Math.min(8.5, Math.max(4.4, 3.4 + o * .85)) - 4.1) * i), n.set(this.tmp2, this.tmp, 2.6, 42);
      } else if (this.phase === `intro` && this.entry) this.entry.directing || n.frameFight(o.x, s.x, o.y, s.y);else if (this.phase === `intro`) {
        let e = Math.min(1, this.phaseTime / this.introLength),
          t = -1.1 + e * 1.1,
          r = this.phaseTime < this.introLength / 2 ? o : s;
        this.tmp.set(r.x * .6, 1.3, 0), this.tmp2.set(Math.sin(t) * (3.5 + e * 2) + r.x * .4, 1.4, Math.cos(t) * (3.5 + e * 2)), n.set(this.tmp2, this.tmp, 2.5, 40);
      } else if (this.phase === `cow` && this.cow) {
        let e = (o.x + s.x) / 2;
        this.tmp.set((this.cow.posX + e) / 2, 1.1, .6), this.tmp2.set((this.cow.posX + e) / 2, 2, 7.6), n.set(this.tmp2, this.tmp, 2.5, 44);
      } else this.dancer !== null && this.fighters[this.dancer].state === `victory` && (this.phase !== `roundOver` || this.phaseTime > .6) ? this.danceCamera(this.fighters[this.dancer]) : this.phase !== `super` && this.phase !== `grapple` && this.phase !== `entrance` && n.frameFight(o.x, s.x, o.y, s.y);
      showReal();
      this.entrance?.afterVisuals(), this.phase === `super` && this.superMove?.afterVisuals?.(), this.phase === `grapple` && this.grapple?.afterVisuals(), this.phase === `cow` && this.updateCow(t), this.updateChaiwala(t), this.phase !== `entrance` && this.updateCrowdMood(), this.ctx.news.update(e), i.update(this.time, e), r.update(t, n.camera), n.update(e), this.fighters.forEach((f, j) => {
        const rig = this.rigs[j];
        trackSpecial(this, f, rig);
        HetavTrackAttack(f, rig, this.phase);
        if (f.char.id === "kenneth") KennethFinishRig(rig);
        rig.wear?.update(t);
      }), a.update(this.fighters, this.match.timer, e, [this.superAllowed(0), this.superAllowed(1)]);
    }
    superAllowed(e) {
      let t = this.fighters[e],
        n = this.fighters[+(e === 0)];
      return this.phase !== `fight` || t.meter < 100 || t.invulnerable || t.superWindup > 0 ? !1 : t.classic || n.classic || vE(n) && n.superWindup === 0 && !n.superFire;
    }
    triggerSuper(e, t = !0) {
      this.startSuper(e, t);
    }
    fireSuper(e, t = !0) {
      return _E(this.fighters[+(e === 0)]) ? (this.blockSuper(e), `blocked`) : (this.startSuper(e, t), `started`);
    }
    triggerGrapple(e) {
      this.startGrapple(e);
    }
    triggerAttack(e, t) {
      this.fighters[e].startAttack(t);
    }
  },
  ZD = (e, t = document) => t.querySelector(e),
  QD = class {
    constructor() {
      k(this, `el`, ZD(`#hud`)), k(this, `timer`, ZD(`#timer`)), k(this, `announce`, ZD(`#announce`)), k(this, `flashEl`, ZD(`#flash`)), k(this, `flashTimer`, 0), k(this, `banner`, ZD(`#super-banner`)), k(this, `bannerTimer`, null), k(this, `popups`, ZD(`#popups`)), k(this, `vignette`, ZD(`#vignette`)), k(this, `cinemaEl`, ZD(`#cinema`)), k(this, `cineCaption`, ZD(`#cine-caption`)), k(this, `cineTitle`, ZD(`#cine-title`)), k(this, `cineFade`, ZD(`#cine-fade`)), k(this, `cineStamps`, ZD(`#cine-stamps`)), k(this, `budgetEl`, ZD(`#budget-meter`)), k(this, `budgetFill`, ZD(`#budget-meter i`)), k(this, `budgetBtn`, document.querySelector(`#touch-budget`)), k(this, `sides`, void 0), k(this, `trail`, [100, 100]), k(this, `announceTimer`, null), k(this, `comboTimers`, [0, 0]), k(this, `youSide`, 0), k(this, `flip`, !1), k(this, `names`, () => ({
        you: null,
        other: null
      })), k(this, `touchSuper`, document.querySelector(`#touch [data-touch="super"]`)), k(this, `touchSuperSub`, document.querySelector(`#touch [data-touch="super"] .super-sub`)), k(this, `touchStyle`, document.querySelector(`#touch [data-touch="super2"]`)), k(this, `styleName`, null), k(this, `stylePlaced`, !1), k(this, `placeTick`, 0), k(this, `superView`, !1), k(this, `saying`, new Map());
      let e = e => {
        let t = ZD(`.side.${e}`, this.el);
        return {
          root: t,
          fill: ZD(`.hp-fill`, t),
          trail: ZD(`.hp-trail`, t),
          meterBox: ZD(`.meter.${e}`, this.el),
          meter: ZD(`.meter.${e} .meter-fill`, this.el),
          meterLabel: ZD(`.meter.${e} .meter-label`, this.el),
          wins: Array.from(t.querySelectorAll(`.win`)),
          combo: ZD(`.combo.${e}`, this.el),
          portrait: ZD(`.portrait`, t),
          name: ZD(`.name`, t)
        };
      };
      this.sides = [e(`left`), e(`right`)], window.addEventListener(`resize`, () => {
        this.stylePlaced = !1;
      });
    }
    panel(e) {
      return this.flip ? +(e === 0) : e;
    }
    setStyleSuper(e) {
      this.styleName = e;
      let t = this.touchStyle;
      if (!t) return;
      t.hidden = !e, t.classList.remove(`ready`, `active`), e || (t.style.left = t.style.top = t.style.width = t.style.height = ``);
      let n = t.querySelector(`small`);
      n && (n.textContent = e ?? ``), t.setAttribute(`aria-label`, e ? `Super 2: ${e}` : `Super 2`), document.documentElement.classList.toggle(`has-style-super`, !!e), this.stylePlaced = !1;
    }
    placeStyleButton() {
      let e = this.touchStyle,
        t = this.touchSuper;
      if (!e || !t || e.hidden || !t.offsetWidth || !e.offsetWidth) return;
      if (document.documentElement.classList.contains(`custom-controls`)) {
        this.stylePlaced = !0;
        return;
      }
      if (t.classList.contains(`active`) || e.classList.contains(`active`)) return;
      this.stylePlaced = !0;
      let n = `${t.offsetWidth}px`;
      e.style.width !== n && (e.style.width = e.style.height = n);
      let r = t.getBoundingClientRect(),
        i = document.querySelector(`#touch-budget`),
        a,
        o;
      if (i && !i.hidden && i.offsetWidth) {
        let t = i.getBoundingClientRect();
        a = t.left - 6 - e.offsetWidth / 2, o = t.top + t.height / 2;
      } else a = r.left + r.width / 2, o = r.top - 6 - e.offsetHeight / 2;
      let hw = e.offsetWidth / 2,
        hh = e.offsetHeight / 2;
      a = Math.min(window.innerWidth - hw - 8, Math.max(hw + 8, a)), o = Math.min(window.innerHeight - hh - 8, Math.max(hh + 64, o));
      let s = e.getBoundingClientRect(),
        cs = getComputedStyle(e),
        dx = a - (s.left + s.width / 2),
        dy = o - (s.top + s.height / 2),
        m = getComputedStyle(e.parentElement).transform,
        lx = dx,
        ly = dy;
      if (m && m !== `none`) {
        let mat = new DOMMatrixReadOnly(m),
          det = mat.a * mat.d - mat.b * mat.c;
        Math.abs(det) > 1e-4 && (lx = (mat.d * dx - mat.c * dy) / det, ly = (-mat.b * dx + mat.a * dy) / det);
      }
      e.style.left = `${Math.round((parseFloat(cs.left) || 0) + lx)}px`, e.style.top = `${Math.round((parseFloat(cs.top) || 0) + ly)}px`;
    }
    setup(e, t, n, r = `CPU`, i = null, a = !1) {
      this.youSide = n, this.flip = a;
      for (let a of [0, 1]) {
        let o = this.sides[this.panel(a)],
          s = this.names(),
          c = document.createElement(`span`);
        c.className = `who`, c.textContent = a === i ? `FINAL BOSS` : a === n ? s.you ?? `YOU` : s.other ?? r, o.name.textContent = `${e[a].name} `, o.name.append(c), o.portrait.src = t[a], o.root.style.setProperty(`--accent`, e[a].accent), this.trail[a] = 100;
        let isYou = a === n;
        o.meterBox && (o.meterBox.classList.toggle(`you`, isYou), o.meterBox.dataset.side = String(a), isYou ? (o.meterBox.setAttribute(`role`, `button`), o.meterBox.setAttribute(`tabindex`, `0`)) : (o.meterBox.removeAttribute(`role`), o.meterBox.removeAttribute(`tabindex`), o.meterBox.removeAttribute(`aria-disabled`)));
      }
      this.setWins([0, 0]);
    }
    show(e) {
      this.el.classList.toggle(`hidden`, !e);
    }
    setWins(e) {
      for (let t of [0, 1]) this.sides[this.panel(t)].wins.forEach((n, r) => n.classList.toggle(`on`, r < e[t]));
    }
    update(e, t, n, r = [!0, !0]) {
      setHudText(this.timer, String(Math.ceil(t))), this.timer.classList.toggle(`low`, t <= 10);
      for (let t of [0, 1]) {
        let i = e[t],
          a = this.sides[this.panel(t)],
          o = i.maxHp ?? 100,
          s = Math.max(0, i.hp);
        this.trail[t] > s ? this.trail[t] = Math.max(s, this.trail[t] - n * 30) : this.trail[t] = s, setHudPercent(a.fill, s / o * 100), a.fill.classList.toggle(`danger`, s < o * .3), setHudPercent(a.trail, this.trail[t] / o * 100);
        let c = i.meter / 100;
        setHudPercent(a.meter, c * 100);
        let pct = Math.max(0, Math.min(100, Math.round(c * 100))),
          l = i.meter >= 100,
          u = l && r[t],
          q = l && (i.superBuffer > 0 || i.superWindup > 0 || i.superFire),
          sState = q ? `queued` : u ? `ready` : l ? `wait` : `charging`,
          isTouch = document.documentElement.classList.contains(`touch`);
        a.meterBox?.classList.toggle(`ready`, l), a.meterBox?.classList.toggle(`wait`, l && !u && !q), a.meterBox?.classList.toggle(`queued`, q);
        let d = u && t === this.youSide && this.styleName && !isTouch;
        if (setHudText(a.meterLabel, q ? `SUPER FIRING…` : d ? `READY! Click / L super · O ✨ style` : u && t === this.youSide && !isTouch ? `READY! Click or press L` : u ? `SUPER CHARGE READY!` : l ? `SUPER CHARGE FULL · WAIT` : `SUPER CHARGE`), t === this.youSide) {
          this.styleName && (!this.stylePlaced || ++this.placeTick % 30 == 0) && this.placeStyleButton();
          let chargeVal = `${pct}%`;
          if (a.meterBox && (setHudAttribute(a.meterBox, `aria-disabled`, String(!u && !q)), setHudAttribute(a.meterBox, `aria-label`, q ? `Super queued` : u ? `Use Super` : l ? `Super full, waiting` : `Super charge ${pct}%`)), this.touchSuper) {
            this.touchSuper.style.getPropertyValue(`--charge`) !== chargeVal && this.touchSuper.style.setProperty(`--charge`, chargeVal);
            setHudAttribute(this.touchSuper, `data-super-state`, sState), this.touchSuper.classList.toggle(`ready`, u), this.touchSuper.classList.toggle(`wait`, l && !u && !q), this.touchSuper.classList.toggle(`queued`, q), setHudAttribute(this.touchSuper, `aria-disabled`, String(!u && !q));
            this.touchSuperSub && setHudText(this.touchSuperSub, q ? `GO!` : u ? `` : l ? `WAIT` : chargeVal);
          }
          if (this.touchStyle) {
            this.touchStyle.style.getPropertyValue(`--charge`) !== chargeVal && this.touchStyle.style.setProperty(`--charge`, chargeVal);
            setHudAttribute(this.touchStyle, `data-super-state`, this.styleName ? sState : `charging`), this.touchStyle.classList.toggle(`ready`, u && !!this.styleName), this.touchStyle.classList.toggle(`wait`, l && !u && !q && !!this.styleName), this.touchStyle.classList.toggle(`queued`, q && !!this.styleName), setHudAttribute(this.touchStyle, `aria-disabled`, String(!(u || q) || !this.styleName));
          }
        }
        let f = this.panel(t);
        this.comboTimers[f] -= n, this.comboTimers[f] <= 0 && a.combo.classList.remove(`show`);
      }
    }
    combo(e, t) {
      if (t < 2) return;
      let n = this.panel(e),
        r = this.sides[n];
      r.combo.innerHTML = `<b>${t}</b> HITS`, r.combo.classList.remove(`show`), r.combo.offsetWidth, r.combo.classList.add(`show`), this.comboTimers[n] = 1.4;
    }
    say(e, t = ``, n = 1200) {
      this.announce.className = ``, this.announce.offsetWidth, this.announce.innerHTML = e, this.announce.className = `show ${t}`, this.announceTimer !== null && window.clearTimeout(this.announceTimer), n > 0 && (this.announceTimer = window.setTimeout(() => {
        this.announce.className = ``;
      }, n));
    }
    clearSay() {
      this.announce.className = ``;
    }
    flash(e, t) {
      this.flashEl.style.transition = `none`, this.flashEl.style.background = e, this.flashEl.style.opacity = `1`, this.flashEl.offsetWidth, this.flashEl.style.transition = `opacity ${t}ms ease-out`, this.flashEl.style.opacity = `0`, window.clearTimeout(this.flashTimer), this.flashTimer = window.setTimeout(() => {
        this.flashEl.style.transition = `none`, this.flashEl.style.opacity = `0`;
      }, t + 200);
    }
    superBanner(e, t, n, r = 1700) {
      this.banner.innerHTML = `<img src="${t}" alt=""><div><small>${e.name}</small><span>${e.superName}!</span></div>`, this.banner.style.setProperty(`--accent`, e.accent), this.banner.className = `show ${n === 0 ? `from-left` : `from-right`}`, this.bannerTimer !== null && window.clearTimeout(this.bannerTimer), this.bannerTimer = window.setTimeout(() => {
        this.banner.className = ``, this.bannerTimer = null;
      }, r);
    }
    clearPopups() {
      this.popups.replaceChildren();
    }
    cinema(e, t = !1) {
      this.cinemaEl.classList.toggle(`on`, e), this.cinemaEl.classList.toggle(`skippable`, e && t), e || (this.cineTitle.className = ``, this.cineCaption.className = ``);
    }
    cinemaCaption(e) {
      this.cineCaption.textContent = e, this.cineCaption.className = e ? `show` : ``;
    }
    cinemaFade(e, t = 0) {
      this.cineFade.style.transition = t ? `opacity ${t}ms ease` : `none`, this.cineFade.style.opacity = String(e);
    }
    cinemaStamps(e) {
      this.cineStamps.className = e ? `show` : ``, this.cineStamps.innerHTML = (e ?? []).map((e, t) => `<div class="stamp-card" style="--i:${t}">${e}<b>🔒</b></div>`).join(``);
    }
    cinemaTitle(e, t) {
      this.cineTitle.querySelector(`h1`).textContent = e, this.cineTitle.querySelector(`small`).textContent = t, this.cineTitle.className = `show`;
    }
    setBudget(e, t) {
      let nextHidden = !t;
      this.budgetEl.classList.toggle(`show`, t), this.budgetEl.classList.toggle(`ready`, t && e >= 1), this.budgetBtn && (this.budgetBtn.hidden !== nextHidden && (this.budgetBtn.hidden = nextHidden, this.stylePlaced = !1), this.budgetBtn.classList.toggle(`ready`, t && e >= 1), this.budgetBtn.style.setProperty(`--k`, String(Math.min(1, e)))), this.budgetFill.style.transform = `scaleX(${Math.min(1, e)})`;
    }
    setSuperView(e) {
      e !== this.superView && (this.superView = e, document.documentElement.classList.toggle(`super-view`, e), e && (this.touchSuper?.classList.remove(`active`), this.touchStyle?.classList.remove(`active`)));
    }
    setVignette(e) {
      this.vignette.classList.toggle(`on`, e);
    }
    popup(e, t, n, r) {
      let i = document.createElement(`div`);
      i.className = `popup`, i.textContent = e, i.style.left = `${t}px`, i.style.top = `${n}px`, i.style.color = popupColor(r), this.popups.appendChild(i);
      let a = i.offsetWidth / 2 + 8,
        o = i.offsetHeight / 2 + 8,
        // The text drifts up by .4 of its height, so leave that much below the HUD.
        ceiling = Math.max(window.innerHeight * .12, document.querySelector(`#pause-btn`)?.getBoundingClientRect().bottom ?? 0) + i.offsetHeight * .4 - 8;
      i.style.left = `${Math.min(Math.max(t, a), window.innerWidth - a)}px`, i.style.top = `${Math.min(Math.max(n, o + ceiling), window.innerHeight - o)}px`, window.setTimeout(() => i.remove(), 1100);
    }
    speech(e, t, n, r = ``, i = ``) {
      i && this.saying.get(i)?.remove();
      let a = document.createElement(`div`);
      i && this.saying.set(i, a), a.className = r ? `speech ${r}` : `speech`, a.textContent = e, a.style.left = `${t}px`, a.style.top = `${n}px`, this.popups.appendChild(a);
      let o = a.offsetWidth,
        s = a.offsetHeight,
        c = window.innerWidth,
        l = window.innerHeight;
      o > c - 16 && (a.style.whiteSpace = `normal`, a.style.width = `${c - 16}px`);
      let u = Math.min(a.offsetWidth, c - 16) / 2;
      a.style.left = `${Math.min(c - 8 - u, Math.max(8 + u, t))}px`, a.style.top = `${Math.min(l * .62, Math.max(8 + s + 50, n))}px`, window.setTimeout(() => {
        a.remove(), i && this.saying.get(i) === a && this.saying.delete(i);
      }, 2e3);
    }
  };
