/* Recovered game source. Shared bindings follow files.json order. */
function nw(e) {
  let t = tw[0];
  for (let n of tw) e >= n.min && (t = n);
  return t;
}
function rw(e, t) {
  let n = nw(e),
    r = n === tw[tw.length - 1],
    i = n === tw[0] ? tw[1].min - 150 : n.min,
    a = Math.max(0, e - i),
    o = r ? 0 : Math.min(2, Math.floor(a / 50)),
    s = r ? `` : [`III`, `II`, `I`][o],
    c = r ? Math.min(1, (e - n.min) / 300) : Math.min(1, Math.max(0, (a - o * 50) / 50));
  return {
    tier: n,
    division: s,
    label: s ? `${n.name} ${s}` : n.name,
    provisional: t > 110,
    progress: c
  };
}
var iw = (e, t) => `${Math.round(e)}`;
function aw(e) {
  return e <= 1 ? 1 : e === 2 ? .5 : e === 3 ? .25 : 0;
}
function ow(e) {
  let t = aw(e);
  if (t === 1) return null;
  let n = e + 1,
    r = n === 3 ? `3rd` : `${n}th`;
  return t === 0 ? `${r} match together today · friendly, no RP` : `${r} match together today · counts ${t === .5 ? `half` : `a quarter`}`;
}
function sw(e) {
  let t = e / 1e3;
  return t >= 40 ? 1 / 0 : Math.min(500, 75 + 12 * t);
}
var cw = {
  replaced: 4409,
  outdated: 4426,
  noProfile: 4401,
  done: 4e3
};
function lw(e) {
  let t = e.downAt ?? e.now,
    n = e.selfGone || e.selfBackAt > 0 && e.selfBackAt >= t - 15e3;
  return e.kind === `left` && !n ? {
    outcome: `win`,
    how: `forfeit`
  } : e.oppAway && (!n || e.oppAwayAt <= e.selfGoneAt) ? {
    outcome: `win`,
    how: `abandon`
  } : e.kind === `left` ? {
    outcome: `void`,
    how: `left`
  } : n ? {
    outcome: `loss`,
    how: `abandon`
  } : e.waited ? {
    outcome: `win`,
    how: `abandon`
  } : {
    outcome: `void`,
    how: `disconnect`
  };
}
var uw = class extends Error {
    constructor(e, t) {
      super(t), k(this, `kind`, void 0), this.kind = e;
    }
  },
  dw = e => new Promise(t => setTimeout(t, e));
async function fw(e, t = {}, n = 15e3) {
  let r = await fetch(e, {
      ...t,
      credentials: `same-origin`,
      signal: AbortSignal.timeout(n)
    }),
    i = await r.json().catch(() => null);
  return {
    status: r.status,
    body: i
  };
}
async function pw() {
  let e;
  try {
    e = await fw(`/api/mm/me`);
  } catch {
    throw new uw(`network`, `No connection. Check your internet and try again.`);
  }
  if (e.status === 401) throw new uw(`no-profile`, `Your player profile is still loading. Try again in a moment.`);
  if (e.status === 503 || e.status === 404) throw new uw(`unavailable`, `Find Match isn't available right now. Play with a friend instead.`);
  if (e.status === 429) throw new uw(`busy`, `Too many tries. Wait a few seconds.`);
  if (e.status !== 200 || !e.body) throw new uw(`network`, `The game server sent a bad answer. Try again.`);
  if (e.body.protocol !== 3) throw new uw(`outdated`, `A new version of the game is out. Refresh the page to play ranked.`);
  if (e.body.signedIn === !1) throw new uw(`sign-in`, `Ranked matches are for signed-in players.`);
  return e.body;
}
async function mw() {
  let e;
  try {
    e = await fw(`/api/mm/leaderboard`);
  } catch {
    throw new uw(`network`, `No connection. Check your internet and try again.`);
  }
  if (e.status !== 200 || !e.body) throw new uw(e.status === 503 ? `unavailable` : `network`, `The leaderboard couldn't load. Try again in a moment.`);
  return e.body;
}
async function hw(e, t) {
  let n = new URLSearchParams({
    name: e
  });
  t && n.set(`match`, t);
  let r;
  try {
    r = await fw(`/api/mm/player?${n}`);
  } catch {
    throw new uw(`network`, `No connection. Check your internet and try again.`);
  }
  if (r.status === 404 || r.status === 400) return null;
  if (r.status !== 200 || !r.body) throw new uw(r.status === 503 ? `unavailable` : `network`, `This profile couldn't load. Try again in a moment.`);
  return r.body;
}
async function gw(e, t, n = {}) {
  if (n.closing) {
    try {
      await fetch(`/api/mm/result`, {
        method: `POST`,
        headers: {
          "Content-Type": `application/json`
        },
        body: JSON.stringify({
          id: e,
          report: t
        }),
        keepalive: !0,
        credentials: `same-origin`
      });
    } catch {}
    return null;
  }
  for (let n = 0; n < 4; n++) {
    try {
      let n = await fw(`/api/mm/result`, {
        method: `POST`,
        headers: {
          "Content-Type": `application/json`
        },
        body: JSON.stringify({
          id: e,
          report: t
        })
      }, 25e3);
      if (n.status === 200 && n.body) return n.body;
      if (n.status === 403 || n.status === 404 || n.status === 400 || n.status === 409) return null;
    } catch {}
    await dw(1500 * (n + 1));
  }
  return null;
}
async function _w(e) {
  try {
    let t = await fw(`/api/mm/rematch`, {
      method: `POST`,
      headers: {
        "Content-Type": `application/json`
      },
      body: JSON.stringify({
        id: e
      })
    }, 3e4);
    return t.status === 200 && t.body ? t.body : t.status === 410 ? `late` : null;
  } catch {
    return null;
  }
}
var vw = () => `${location.protocol === `https:` ? `wss` : `ws`}://${location.host}/api/mm/ws?v=3`,
  yw = class {
    constructor(e) {
      k(this, `h`, void 0), k(this, `ws`, null), k(this, `ended`, !1), k(this, `phase`, `search`), k(this, `retry`, 0), this.h = e;
    }
    start() {
      this.open();
    }
    cancel() {
      this.send({
        t: `cancel`
      }), this.close();
    }
    accept(e) {
      this.send({
        t: `accept`,
        id: e
      });
    }
    decline(e) {
      this.send({
        t: `decline`,
        id: e
      });
    }
    hosted(e, t) {
      this.send({
        t: `room`,
        id: e,
        code: t
      });
    }
    connected(e) {
      this.send({
        t: `connected`,
        id: e
      });
    }
    failed(e) {
      this.send({
        t: `failed`,
        id: e
      });
    }
    searchingAgain() {
      this.phase = `search`;
    }
    close() {
      this.ended = !0;
      let e = this.ws;
      this.ws = null, e && e.readyState <= WebSocket.OPEN && setTimeout(() => e.close(1e3), 150);
    }
    get isOpen() {
      return !this.ended;
    }
    send(e) {
      this.ws?.readyState === WebSocket.OPEN && this.ws.send(JSON.stringify(e));
    }
    open() {
      if (this.ended) return;
      let e;
      try {
        e = new WebSocket(vw());
      } catch {
        this.fail(`No connection. Check your internet and try again.`);
        return;
      }
      this.ws = e;
      let t = !1;
      e.onopen = () => {
        t = !0, this.retry = 0;
      }, e.onmessage = t => {
        if (e !== this.ws) return;
        let n;
        try {
          n = JSON.parse(String(t.data));
        } catch {
          return;
        }
        this.onMessage(n);
      }, e.onclose = n => {
        if (e !== this.ws || this.ended) return;
        if (this.ws = null, n.code === cw.replaced) {
          this.ended = !0, this.h.stopped(`replaced`, `You started searching in another tab.`);
          return;
        }
        if (n.code === cw.done) return;
        if (this.phase === `match` && (this.phase = `search`, this.h.requeued(`opp-left`)), !t && this.retry >= 3) {
          this.fail(`Couldn't reach the matchmaking server. Check your internet and try again.`);
          return;
        }
        this.h.searching({
          searching: null,
          window: null
        });
        let r = Math.min(8e3, 1e3 * 2 ** this.retry++);
        setTimeout(() => this.open(), r);
      };
    }
    fail(e) {
      this.ended = !0, this.h.stopped(`error`, e);
    }
    onMessage(e) {
      switch (e.t) {
        case `hello`:
          this.h.hello({
            ...e.me,
            wins: e.wins,
            losses: e.losses,
            streak: e.streak
          }, typeof e.quits == `number` ? e.quits : 0);
          break;
        case `queued`:
          this.phase = `search`, this.h.searching({
            searching: null,
            window: null
          });
          break;
        case `queue`:
          this.phase === `search` && this.h.searching({
            searching: e.searching,
            window: e.window
          });
          break;
        case `found`:
          this.phase = `match`, this.h.found(e.id, e.opp, e.acceptMs, e.earlier ?? 0);
          break;
        case `opp-accepted`:
          this.h.oppAccepted();
          break;
        case `go`:
          this.h.go(e.id, e.role);
          break;
        case `room`:
          this.h.room(e.id, e.code);
          break;
        case `requeued`:
          this.phase = `search`, this.h.requeued(e.why);
          break;
        case `cooldown`:
          this.ended = !0, this.h.cooldown(e.until, e.why === `quit` ? `quit` : `dodge`);
          break;
        case `cancelled`:
          this.ended = !0, this.h.stopped(e.why);
      }
    }
  },
  bw = 4e4,
  K = (e, t = ``, n = ``) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.textContent = n), r;
  },
  xw = e => {
    let t = Math.max(0, Math.floor(e / 1e3));
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
  };
function Sw(e, t, n = !1) {
  let r = rw(e, t),
    i = K(`span`, `rk-badge${n ? ` small` : ``}`);
  return i.style.setProperty(`--tier`, r.tier.color), i.title = `${Math.round(e)} RP`, i.append(K(`span`, `rk-badge-icon`, r.tier.icon), K(`span`, `rk-badge-label`, r.label.toUpperCase())), i;
}
var Cw = class {
    constructor(e, t) {
      k(this, `hooks`, void 0), k(this, `root`, void 0), k(this, `card`, void 0), k(this, `stage`, void 0), k(this, `me`, null), k(this, `queue`, null), k(this, `ticker`, 0), k(this, `abort`, null), k(this, `matchId`, null), k(this, `opp`, null), k(this, `searchingSince`, 0), k(this, `searchInfo`, {
        searching: null,
        window: null
      }), k(this, `titleBlink`, 0), k(this, `note`, ``), k(this, `waitingForSignIn`, !1), k(this, `baseTitle`, document.title), k(this, `earlier`, 0), k(this, `roomWaiter`, null), k(this, `pendingRoom`, null), this.hooks = t, this.root = K(`div`, `screen hidden`), this.root.id = `ranked`;
      let n = K(`header`, `rk-head`),
        r = K(`button`, `rk-board-btn`, `🏆 LEADERBOARD`);
      r.type = `button`, r.id = `rk-board`, r.addEventListener(`click`, () => {
        this.hooks.confirm(), this.hooks.leaderboard();
      }), n.append(K(`h1`, ``, `FIND MATCH`), K(`span`, `rk-tag`, `RANKED`)), this.card = K(`div`, `rk-card`), this.stage = K(`div`, `rk-stage`);
      let i = K(`button`, `on-back`, `BACK`);
      i.type = `button`, i.id = `rk-back`, i.addEventListener(`click`, () => this.back()), this.root.append(n, r, this.card, this.stage, i), e.append(this.root), document.addEventListener(`visibilitychange`, () => {
        document.hidden || this.stopTitleBlink();
      }), window.addEventListener(`account-change`, () => {
        this.waitingForSignIn && !this.root.classList.contains(`hidden`) && (this.waitingForSignIn = !1, this.renderMessage(`Signed in! Loading your rank…`, null, !0), setTimeout(() => void this.open(), 1500));
      });
    }
    async open(e = !1, t) {
      this.hooks.show(), this.renderCard(), this.renderMessage(`Loading your rank…`, null, !0);
      let n;
      try {
        n = await pw();
      } catch (t) {
        let n = t instanceof uw ? t : new uw(`network`, `No connection. Check your internet and try again.`);
        if (n.kind === `sign-in`) {
          this.me = null, this.renderCard(), this.renderSignIn();
          return;
        }
        if (this.hooks.track(`ranked_error`, {
          kind: n.kind,
          where: `me`
        }), n.kind === `no-profile`) {
          this.renderMessage(`Your username didn't load, and ranked needs one.`, {
            label: `TRY AGAIN`,
            run: () => void Pd().then(() => this.open(e))
          });
          return;
        }
        this.renderMessage(n.message, n.kind === `outdated` ? {
          label: `REFRESH`,
          run: () => location.reload()
        } : {
          label: `TRY AGAIN`,
          run: () => void this.open(e)
        });
        return;
      }
      this.me = n.me, this.renderCard(), e ? this.search(t) : this.renderIdle(t);
    }
    updateRank(e, t, n, r) {
      this.me && (this.me = {
        ...this.me,
        rating: e,
        rd: t,
        matches: n,
        wins: this.me.wins + +(r === !0),
        losses: this.me.losses + +(r === !1),
        streak: r === null ? this.me.streak : r ? Math.max(0, this.me.streak) + 1 : Math.min(0, this.me.streak) - 1
      });
    }
    busy(e) {
      this.stop(), this.hooks.show(), this.renderCard(), this.renderMessage(e, null, !0);
    }
    get searching() {
      return !!this.queue?.isOpen;
    }
    stop() {
      clearInterval(this.ticker), this.ticker = 0, this.stopTitleBlink(), this.abort?.abort(), this.abort = null, this.queue?.cancel(), this.queue = null, this.matchId = null;
    }
    back() {
      this.hooks.back(), this.queue && this.hooks.track(`ranked_cancel`, {
        waited_sec: Math.round((Date.now() - this.searchingSince) / 1e3)
      }), this.stop(), this.hooks.leave();
    }
    search(e) {
      this.stop(), this.hooks.confirm(), this.searchingSince = Date.now(), this.searchInfo = {
        searching: null,
        window: null
      }, this.note = e ?? ``, this.hooks.track(`ranked_search`, {
        rating: this.me?.rating ?? 0
      });
      let t = new yw({
        hello: (e, t) => {
          this.hooks.quits?.(t), this.me && (this.me = {
            ...this.me,
            ...e
          }), this.renderCard();
        },
        searching: e => {
          e.searching !== null && (this.searchInfo = e), this.matchId || this.renderSearching();
        },
        found: (e, t, n, r) => this.onFound(e, t, n, r),
        oppAccepted: () => this.stage.querySelector(`.rk-opp`)?.classList.add(`accepted`),
        go: (e, t) => void this.onGo(e, t),
        room: (e, t) => void this.onRoom(e, t),
        requeued: e => this.onRequeued(e),
        cooldown: (e, t) => this.onCooldown(e, t),
        stopped: (e, t) => this.onStopped(e, t)
      });
      this.queue = t, t.start(), this.renderSearching(e), this.ticker = window.setInterval(() => this.tick(), 250);
    }
    tick() {
      let e = this.stage.querySelector(`.rk-timer`);
      e && !this.matchId && (e.textContent = xw(Date.now() - this.searchingSince));
      let t = this.stage.querySelector(`.rk-detail`);
      if (t && !this.matchId) {
        let e = this.detailText();
        t.textContent !== e && (t.textContent = e);
      }
      let n = this.stage.querySelector(`.rk-accept-ring`);
      if (n) {
        let e = Math.max(0, Number(n.dataset.until) - Date.now());
        n.style.setProperty(`--left`, String(e / Number(n.dataset.total))), n.querySelector(`.rk-accept-secs`).textContent = String(Math.ceil(e / 1e3));
      }
    }
    detailText() {
      let e = this.searchInfo.searching;
      if (e === null) return `Looking for players near your rank…`;
      let t = sw(Date.now() - this.searchingSince);
      return `${e} ${e === 1 ? `player` : `players`} searching · ${Number.isFinite(t) ? `±${Math.round(t)} RP` : `any rank`}`;
    }
    onFound(e, t, n, r) {
      this.matchId = e, this.opp = t, this.earlier = r, this.note = ``, this.hooks.found(), this.hooks.track(`ranked_found`, {
        waited_sec: Math.round((Date.now() - this.searchingSince) / 1e3),
        gap: Math.abs((this.me?.rating ?? 0) - t.rating)
      }), this.startTitleBlink(), this.renderFound(e, t, n);
    }
    async onGo(e, t) {
      let n = this.opp,
        r = this.me;
      if (!n || !r || this.matchId !== e) return;
      this.renderConnecting(n), this.abort?.abort();
      let i = new AbortController();
      this.abort = i;
      let a = setTimeout(() => i.abort(), bw);
      try {
        let o;
        if (t === `host`) {
          let {
            code: t,
            connected: n
          } = await this.hooks.host(i.signal);
          this.queue?.hosted(e, t), o = await n;
        } else o = await this.waitForRoom(e, i.signal);
        if (clearTimeout(a), i.signal.aborted || this.matchId !== e) {
          o.close();
          return;
        }
        this.queue?.connected(e), this.hooks.track(`ranked_connected`, {
          role: t,
          waited_sec: Math.round((Date.now() - this.searchingSince) / 1e3)
        });
        let s = {
          id: e,
          role: t,
          opp: n,
          me: r,
          earlier: this.earlier
        };
        clearInterval(this.ticker), this.ticker = 0, this.stopTitleBlink(), this.queue?.close(), this.queue = null, this.abort = null, this.matchId = null, this.hooks.connected(o, s);
      } catch (n) {
        if (clearTimeout(a), this.matchId !== e || !this.queue) return;
        this.hooks.track(`ranked_connect_failed`, {
          role: t,
          why: n instanceof Error ? n.message.slice(0, 60) : `unknown`
        }), this.queue.failed(e);
      }
    }
    waitForRoom(e, t) {
      return new Promise((n, r) => {
        this.pendingRoom?.id === e ? n(this.pendingRoom.code) : (this.roomWaiter = {
          id: e,
          resolve: n
        }, t.addEventListener(`abort`, () => r(Error(`Timed out waiting for the room`)), {
          once: !0
        }));
      }).then(e => this.hooks.join(e, t));
    }
    onRoom(e, t) {
      this.roomWaiter?.id === e ? (this.roomWaiter.resolve(t), this.roomWaiter = null) : this.pendingRoom = {
        id: e,
        code: t
      };
    }
    onRequeued(e) {
      this.abort?.abort(), this.abort = null, this.matchId = null, this.roomWaiter = null, this.pendingRoom = null, this.stopTitleBlink(), this.queue?.searchingAgain();
      let t = this.opp ? `@${this.opp.name}` : `Your opponent`,
        n = e === `opp-declined` ? `${t} didn't accept. You keep your place in the queue.` : e === `opp-left` ? `${t} left. You keep your place in the queue.` : `Couldn't connect to ${t}. Finding someone else…`;
      this.opp = null, this.renderSearching(n);
    }
    onCooldown(e, t) {
      this.stop(), this.hooks.track(`ranked_cooldown`, {
        why: t
      });
      let n = () => {
        let r = e - Date.now();
        r <= 0 ? this.renderIdle() : (this.renderMessage(t === `quit` ? `You left a ranked fight. You can search again in ${xw(r)}. Each fight left today makes the wait longer.` : `You declined or left a match. You can search again in ${xw(r)}.`, null), this.ticker = window.setTimeout(n, 500));
      };
      n();
    }
    onStopped(e, t) {
      this.stop(), e === `declined` ? this.renderIdle(`Match declined. You can search again in a minute.`) : e === `timeout` ? this.renderIdle(`You didn't accept in time. Search again when you're ready.`) : this.renderMessage(t ?? `Matchmaking stopped.`, {
        label: `TRY AGAIN`,
        run: () => void this.open(!0)
      });
    }
    startTitleBlink() {
      if (!document.hidden) return;
      this.stopTitleBlink();
      let e = !1;
      this.titleBlink = window.setInterval(() => {
        e = !e, document.title = e ? `⚔️ MATCH FOUND!` : this.baseTitle;
      }, 700);
    }
    stopTitleBlink() {
      this.titleBlink && clearInterval(this.titleBlink), this.titleBlink = 0, document.title = this.baseTitle;
    }
    renderCard() {
      let e = this.me;
      if (this.card.replaceChildren(), !e) {
        this.card.classList.add(`loading`);
        return;
      }
      this.card.classList.remove(`loading`);
      let t = rw(e.rating, e.rd);
      this.card.style.setProperty(`--tier`, t.tier.color);
      let n = K(`img`, `rk-avatar`);
      n.src = this.hooks.portrait(e.avatar), n.alt = ``;
      let r = K(`div`, `rk-info`);
      r.append(K(`div`, `rk-name`, `@${e.name}`), Sw(e.rating, e.rd));
      let i = K(`div`, `rk-bar`),
        a = K(`span`);
      a.style.width = `${Math.round(t.progress * 100)}%`, i.append(a);
      let o = K(`div`, `rk-stats`),
        s = e.streak >= 2 ? ` · 🔥 ${e.streak} WIN STREAK` : ``,
        c = `${e.wins} ${e.wins === 1 ? `WIN` : `WINS`} · ${e.losses} ${e.losses === 1 ? `LOSS` : `LOSSES`}`;
      o.textContent = `${iw(e.rating, e.rd)} RP · ${c}${s}`, r.append(i, o), this.card.append(n, r);
    }
    renderSignIn() {
      this.hooks.track(`ranked_signin_needed`);
      let e = K(`div`, `rk-signin`);
      e.append(K(`div`, `rk-signin-title`, `🔒 RANKED IS FOR SIGNED-IN PLAYERS`), K(`p`, `rk-note`, `Sign in with Google to play ranked: your rank, wins and place on the leaderboard are kept with your account. Friend rooms and fights against the computer stay open to everyone.`));
      let t = K(`button`, `big rk-signin-go`, `SIGN IN WITH GOOGLE`);
      t.type = `button`, t.id = `rk-signin`, t.addEventListener(`click`, () => {
        this.hooks.confirm(), this.waitingForSignIn = !0, this.hooks.track(`ranked_signin_click`), this.hooks.signIn();
      }), e.append(t), this.stage.replaceChildren(e);
    }
    renderIdle(e) {
      let t = K(`div`, `rk-idle`);
      e && t.append(K(`p`, `rk-note`, e));
      let n = K(`button`, `big rk-go`, `⚔️ FIND MATCH`);
      n.type = `button`, n.id = `rk-find`, n.addEventListener(`click`, () => this.search()), t.append(n, K(`p`, `rk-hint`, `Matched by rank and region · best of 3 rounds · wins raise your rank, losses lower it`)), this.stage.replaceChildren(t);
    }
    renderSearching(e) {
      e !== void 0 && (this.note = e), e = this.note;
      let t = K(`div`, `rk-search`),
        n = K(`div`, `rk-radar`),
        r = K(`img`);
      r.src = this.me ? this.hooks.portrait(this.me.avatar) : ``, r.alt = ``, n.append(K(`span`, `ring r1`), K(`span`, `ring r2`), K(`span`, `ring r3`), r);
      let i = K(`div`, `rk-search-text`);
      i.append(K(`div`, `rk-searching`, `SEARCHING FOR AN OPPONENT`), K(`div`, `rk-timer`, xw(Date.now() - this.searchingSince))), i.append(K(`div`, `rk-detail`, this.detailText())), e && i.append(K(`div`, `rk-note`, e));
      let a = K(`button`, ``, `CANCEL`);
      a.type = `button`, a.id = `rk-cancel`, a.addEventListener(`click`, () => {
        this.hooks.back(), this.hooks.track(`ranked_cancel`, {
          waited_sec: Math.round((Date.now() - this.searchingSince) / 1e3)
        }), this.stop(), this.renderIdle();
      }), t.append(n, i, a), this.stage.replaceChildren(t);
    }
    player(e, t, n) {
      let r = K(`div`, `rk-player ${t}`),
        i = K(`img`);
      return i.src = this.hooks.portrait(e.avatar), i.alt = ``, r.append(K(`div`, `rk-player-label`, n), i, K(`div`, `rk-player-name`, `@${e.name}`), Sw(e.rating, e.rd, !0)), r;
    }
    renderFound(e, t, n) {
      let r = this.me,
        i = K(`div`, `rk-found`);
      i.append(K(`div`, `rk-found-title`, `MATCH FOUND!`));
      let a = K(`div`, `rk-vs`);
      a.append(this.player(r, `rk-me`, `YOU`), K(`div`, `rk-vs-word`, `VS`), this.player(t, `rk-opp`, `OPPONENT`));
      let o = K(`div`, `rk-accept`),
        s = K(`div`, `rk-accept-ring`);
      s.dataset.until = String(Date.now() + n), s.dataset.total = String(n), s.style.setProperty(`--left`, `1`), s.append(K(`span`, `rk-accept-secs`, String(Math.ceil(n / 1e3))));
      let c = K(`button`, `big`, `ACCEPT`);
      c.type = `button`, c.id = `rk-accept`;
      let l = K(`button`, `rk-decline`, `DECLINE`);
      l.type = `button`, l.id = `rk-decline`, c.addEventListener(`click`, () => {
        this.hooks.confirm(), this.queue?.accept(e), this.hooks.track(`ranked_accept`), c.disabled = !0, l.disabled = !0, c.textContent = `ACCEPTED ✓`, i.classList.add(`accepted`), this.stopTitleBlink();
      }), l.addEventListener(`click`, () => {
        this.hooks.back(), this.hooks.track(`ranked_decline`), this.queue?.decline(e);
      }), o.append(s, c, l);
      let u = ow(this.earlier);
      i.append(a, o, K(`div`, `rk-found-hint${u ? ` rk-repeat` : ``}`, u ? `${u} · both players must accept` : `Both players must accept`)), this.stage.replaceChildren(i);
    }
    renderConnecting(e) {
      let t = K(`div`, `rk-found connecting`);
      t.append(K(`div`, `rk-found-title`, `GET READY!`));
      let n = K(`div`, `rk-vs`);
      n.append(this.player(this.me, `rk-me`, `YOU`), K(`div`, `rk-vs-word`, `VS`), this.player(e, `rk-opp accepted`, `OPPONENT`));
      let r = K(`div`, `on-wait`);
      r.append(K(`span`, `dot`), K(`span`, ``, `Connecting to @${e.name}…`)), t.append(n, r), this.stage.replaceChildren(t);
    }
    renderMessage(e, t, n = !1) {
      let r = K(`div`, `rk-message`);
      if (n) {
        let t = K(`div`, `on-wait`);
        t.append(K(`span`, `dot`), K(`span`, ``, e)), r.append(t);
      } else r.append(K(`p`, ``, e));
      if (t) {
        let e = K(`button`, `big`, t.label);
        e.type = `button`, e.addEventListener(`click`, t.run), r.append(e);
      }
      this.stage.replaceChildren(r);
    }
  },
  ww = null;
function Tw(e, t, n = `STAY`) {
  return ww?.remove(), new Promise(r => {
    let i = document.createElement(`div`);
    i.className = `rk-confirm`, i.setAttribute(`role`, `alertdialog`), i.setAttribute(`aria-modal`, `true`);
    let a = document.createElement(`div`);
    a.className = `rk-confirm-card`;
    let o = document.createElement(`p`);
    o.textContent = e;
    let s = document.createElement(`div`);
    s.className = `rk-confirm-row`;
    let c = document.createElement(`button`);
    c.type = `button`, c.className = `rk-confirm-no`, c.textContent = n;
    let l = document.createElement(`button`);
    l.type = `button`, l.className = `rk-confirm-yes`, l.textContent = t, s.append(c, l), a.append(o, s), i.append(a);
    let u = e => {
        i.remove(), ww === i && (ww = null), document.removeEventListener(`keydown`, d, !0), r(e);
      },
      d = e => {
        e.key === `Escape` && (e.stopPropagation(), u(!1));
      };
    c.addEventListener(`click`, e => {
      e.stopPropagation(), u(!1);
    }), l.addEventListener(`click`, e => {
      e.stopPropagation(), u(!0);
    }), i.addEventListener(`pointerdown`, e => e.stopPropagation()), document.addEventListener(`keydown`, d, !0), document.body.append(i), ww = i, c.focus();
  });
}
var Ew = `ss_history_v1`,
  Dw = 60,
  Ow = new Set();
function kw() {
  try {
    let e = JSON.parse(localStorage.getItem(Ew) ?? `[]`);
    return Array.isArray(e) ? e.filter(e => e && typeof e.id == `string` && typeof e.at == `number`) : [];
  } catch {
    return [];
  }
}
function Aw(e) {
  try {
    localStorage.setItem(Ew, JSON.stringify(e.sort((e, t) => t.at - e.at).slice(0, Dw)));
  } catch {}
  for (let e of Ow) e();
}
function jw() {
  return kw().sort((e, t) => t.at - e.at);
}
function Mw(e) {
  let t = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  return Aw([{
    ...e,
    id: t,
    at: e.at ?? Date.now()
  }, ...kw()]), t;
}
function Nw(e, t) {
  let n = kw(),
    r = n.findIndex(t => t.id === e);
  r < 0 || (n[r] = {
    ...n[r],
    ...t,
    id: e
  }, Aw(n));
}
function Pw(e) {
  if (!e.length) return;
  let t = kw(),
    n = !1;
  for (let r of e) {
    let e = t.find(e => e.matchId === r.id),
      i = {
        result: r.result,
        delta: r.delta,
        rating: r.rating,
        weight: r.weight,
        how: r.how === `ko` ? void 0 : r.how,
        ...(r.me ? {
          me: r.me,
          them: r.them
        } : {}),
        score: r.score,
        opp: {
          name: r.oppName,
          avatar: r.oppAvatar
        }
      };
    e ? (e.delta !== r.delta || e.rating !== r.rating || e.result !== r.result) && (Object.assign(e, i), n = !0) : (t.push({
      id: `srv_${r.id}`,
      at: r.at,
      mode: `ranked`,
      matchId: r.id,
      me: r.me,
      them: r.them,
      score: r.score,
      result: r.result,
      ...i
    }), n = !0);
  }
  n && Aw(t);
}
function Fw() {
  Aw([]);
}
function Iw(e) {
  return Ow.add(e), () => Ow.delete(e);
}
var Lw = [`stick`, `punch`, `kick`, `grab`, `super`, `super2`, `budget`],
  Rw = new Set([`super2`]),
  zw = 6,
  Bw = `ss_controls_v1`,
  Vw = .6,
  Hw = 1.6,
  Uw = .1,
  Ww = [1, .85, .7, .55, .4],
  Gw = e => Math.max(80, Math.round(e * .22)),
  Kw = 4,
  qw = {
    stick: `JOYSTICK`,
    punch: `PUNCH`,
    kick: `KICK`,
    grab: `GRAB`,
    super: `SUPER`,
    super2: `SUPER 2`,
    budget: `BUDGET`
  },
  Jw = {
    v: 1,
    opacity: 1,
    items: null
  },
  Yw = (e, t, n) => Math.min(n, Math.max(t, e)),
  Xw = (e, t = .001) => Math.round(e / t) * t;
function Zw(e) {
  if (!e) return {
    ...Jw
  };
  try {
    let t = JSON.parse(e),
      n = typeof t.opacity == `number` && t.opacity >= .3 && t.opacity <= 1 ? t.opacity : 1,
      r = null;
    if (t.items && typeof t.items == `object`) {
      let e = {},
        n = !0;
      for (let r of Lw) {
        let i = t.items[r];
        if (i || !Rw.has(r)) {
          if (!i || ![i.x, i.y, i.s].every(e => typeof e == `number` && Number.isFinite(e))) {
            n = !1;
            break;
          }
          e[r] = {
            x: Yw(i.x, 0, 1),
            y: Yw(i.y, 0, 1),
            s: Yw(i.s, Vw, Hw)
          };
        }
      }
      r = n ? e : null;
    }
    return {
      v: 1,
      opacity: n,
      items: r
    };
  } catch {
    return {
      ...Jw
    };
  }
}
function Qw() {
  try {
    return Zw(localStorage.getItem(Bw));
  } catch {
    return {
      ...Jw
    };
  }
}
function $w(e) {
  try {
    !e.items && e.opacity === 1 ? localStorage.removeItem(Bw) : localStorage.setItem(Bw, JSON.stringify(e));
  } catch {}
  nT = e;
}
function eT(e, t) {
  return Math.hypot(e.x - t.x, e.y - t.y) < e.r + t.r - 2;
}
function tT(e, t, n, r, i) {
  let a = n / 2;
  return {
    x: Yw(e, a + Kw, Math.max(a + Kw, r - a - Kw)),
    y: Yw(t, Gw(i) + a, Math.max(Gw(i) + a, i - a - Kw))
  };
}
var nT = Qw(),
  rT = null,
  iT = () => void 0,
  aT = e => rT ? e === `stick` ? rT.querySelector(`.stick`) : e === `budget` ? rT.querySelector(`#touch-budget`) : rT.querySelector(`[data-touch="${e}"]`) : null;
function oT() {
  let e = document.documentElement,
    t = e.classList.contains(`custom-controls`);
  e.classList.remove(`custom-controls`), rT.classList.add(`ctl-measure`);
  let n = aT(`budget`),
    r = n?.hidden ?? !1;
  n && (n.hidden = !1);
  let i = {};
  for (let e of Lw) {
    if (e === `super2`) continue;
    let t = aT(e)?.getBoundingClientRect();
    i[e] = t && t.width ? {
      x: t.left + t.width / 2,
      y: t.top + t.height / 2,
      size: Math.max(t.width, t.height)
    } : {
      x: 0,
      y: 0,
      size: 60
    };
  }
  return i.super2 = {
    ...sT(i.super, i.super.size, i.super.size),
    size: i.super.size
  }, n && (n.hidden = r), rT.classList.remove(`ctl-measure`), t && e.classList.add(`custom-controls`), i;
}
function sT(e, t, n) {
  return {
    x: e.x,
    y: e.y - t / 2 - zw - n / 2
  };
}
function cT() {
  if (!rT) return;
  rT.style.setProperty(`--ctl-op`, String(nT.opacity));
  let e = document.documentElement;
  if (!nT.items) {
    e.classList.remove(`custom-controls`), iT();
    return;
  }
  let t = oT(),
    n = window.innerWidth,
    r = window.innerHeight,
    i = nT.items;
  for (let e of Lw) {
    let a = aT(e);
    if (!a) continue;
    let o = i[e];
    if (!o) {
      let e = i.super,
        a = t.super.size * e.s,
        s = sT({
          x: e.x * n,
          y: e.y * r
        }, a, a);
      o = {
        x: s.x / n,
        y: s.y / r,
        s: a / t.super2.size || 1
      };
    }
    let s = Math.round(t[e].size * o.s),
      c = tT(o.x * n, o.y * r, s, n, r);
    a.style.setProperty(`--cx`, `${Math.round(c.x)}px`), a.style.setProperty(`--cy`, `${Math.round(c.y)}px`), a.style.setProperty(`--cs`, `${s}px`), a.style.setProperty(`--cf`, String(o.s));
  }
  e.classList.add(`custom-controls`), iT();
}
function lT(e, t) {
  rT = e, iT = t, cT();
  let n,
    r = () => {
      window.clearTimeout(n), n = window.setTimeout(cT, 150);
    };
  window.addEventListener(`resize`, r), window.addEventListener(`orientationchange`, r), window.addEventListener(`storage`, e => {
    (e.key === Bw || e.key === null) && (nT = Qw(), cT());
  });
}
var uT = !1,
  dT = () => uT,
  fT = () => !1;
function pT(e) {
  fT = e;
}
function mT(e) {
  if (!rT || uT) return;
  uT = !0, e.track(`controls_edit_open`);
  let t = Lw.filter(e => e !== `super2` || fT()),
    n = P(`div`, `ce-root`);
  n.id = `ctl-editor`, n.setAttribute(`role`, `dialog`), n.setAttribute(`aria-label`, `Customise controls`);
  let r = P(`div`, `ce-band`);
  r.append(P(`div`, `ce-hud`, `HEALTH BARS · TIMER · PAUSE`));
  let i = P(`div`, `ce-bar`),
    a = P(`div`, `ce-hint`, `Drag to move · tap one, then − / + to resize`),
    o = P(`div`, `ce-stage`);
  n.append(o, r, i, a);
  let s = (t, n, r, i) => {
      let a = P(`button`, `ce-btn ${t}`, n);
      return a.type = `button`, i && a.setAttribute(`aria-label`, i), a.addEventListener(`click`, () => {
        e.tap(), r();
      }), a;
    },
    c = oT(),
    l = window.innerWidth,
    u = window.innerHeight,
    d = nT.opacity,
    f,
    p = e => {
      let t = {};
      for (let n of Lw) {
        let r = e?.[n];
        if (!r && e && n === `super2`) {
          let e = t.super,
            n = sT(e, c.super.size * e.s, c.super2.size * e.s);
          t.super2 = {
            x: n.x,
            y: n.y,
            s: e.s
          };
        } else t[n] = r ? {
          x: r.x * l,
          y: r.y * u,
          s: r.s
        } : {
          x: c[n].x,
          y: c[n].y,
          s: 1
        };
        let i = tT(t[n].x, t[n].y, c[n].size * t[n].s, l, u);
        t[n].x = i.x, t[n].y = i.y;
      }
      return t;
    };
  f = p(nT.items);
  let m = `stick`,
    h = !1,
    g = {};
  for (let e of t) {
    let t = P(`div`, `ce-ctl ce-${e}`);
    t.dataset.ctl = e, t.setAttribute(`role`, `button`), t.setAttribute(`aria-label`, `${qw[e]}: drag to move`), e === `stick` ? t.append(P(`div`, `ce-ring`), P(`div`, `ce-knob`)) : e === `budget` ? t.append(P(`span`, `ce-ico`, `📕`), P(`small`, ``, `BUDGET`)) : e === `super2` ? t.append(P(`span`, ``, qw[e]), P(`small`, ``, `SUPER STYLE`)) : t.append(P(`span`, ``, qw[e])), t.append(P(`i`, `ce-tag`, qw[e])), o.append(t), g[e] = t;
  }
  let _ = P(`b`, `ce-size`),
    v = s(`ce-sq`, `−`, () => ie(-.1), `Smaller`),
    y = s(`ce-sq`, `+`, () => ie(Uw), `Bigger`),
    b = P(`div`, `ce-group`),
    ee = P(`span`, `ce-which`);
  b.append(ee, v, _, y);
  let x = s(``, ``, () => {
      d = Ww[(Ww.indexOf(d) + 1) % Ww.length] ?? 1, h = !0, oe();
    }),
    te = s(``, `⇄ MIRROR`, () => {
      for (let e of t) f[e].x = l - f[e].x;
      h = !0, oe();
    }),
    ne = s(``, `↺ RESET`, () => {
      c = oT(), f = p(null), d = 1, h = !0, e.track(`controls_reset`), oe();
    }),
    S = s(`ce-ghost`, `CANCEL`, () => void de(!1)),
    re = s(`ce-save`, `SAVE`, () => void de(!0));
  i.append(b, x, te, ne, S, re);
  function ie(e) {
    let t = f[m];
    t.s = Xw(Yw(t.s + e, Vw, Hw), .01);
    let n = tT(t.x, t.y, c[m].size * t.s, l, u);
    t.x = n.x, t.y = n.y, h = !0, oe();
  }
  function ae() {
    let e = new Set();
    for (let n = 0; n < t.length; n++) for (let r = n + 1; r < t.length; r++) {
      let i = t[n],
        a = t[r];
      eT({
        x: f[i].x,
        y: f[i].y,
        r: c[i].size * f[i].s / 2
      }, {
        x: f[a].x,
        y: f[a].y,
        r: c[a].size * f[a].s / 2
      }) && (e.add(i), e.add(a));
    }
    return e;
  }
  function oe() {
    r.style.height = `${Gw(u)}px`;
    let e = ae();
    for (let n of t) {
      let t = g[n],
        r = Math.round(c[n].size * f[n].s);
      t.style.left = `${Math.round(f[n].x)}px`, t.style.top = `${Math.round(f[n].y)}px`, t.style.width = t.style.height = `${r}px`, t.style.setProperty(`--cf`, String(f[n].s)), t.style.opacity = String(d), t.classList.toggle(`sel`, n === m), t.classList.toggle(`clash`, e.has(n));
    }
    ee.textContent = qw[m], _.textContent = `${Math.round(f[m].s * 100)}%`, v.disabled = f[m].s <= .600001, y.disabled = f[m].s >= 1.5999990000000002, x.textContent = `◐ ${Math.round(d * 100)}%`, x.setAttribute(`aria-label`, `Opacity ${Math.round(d * 100)}%`), re.disabled = e.size > 0, re.textContent = e.size ? `OVERLAP` : `SAVE`, a.textContent = e.size ? `Two controls overlap: pull them apart to save` : `Drag to move · tap one, then − / + to resize`, a.classList.toggle(`bad`, e.size > 0);
  }
  let se = null;
  o.addEventListener(`pointerdown`, e => {
    let t = e.target.closest(`.ce-ctl`);
    if (!t || se) return;
    e.preventDefault();
    let r = t.dataset.ctl;
    m = r, se = {
      id: r,
      pointer: e.pointerId,
      dx: f[r].x - e.clientX,
      dy: f[r].y - e.clientY
    };
    try {
      t.setPointerCapture(e.pointerId);
    } catch {}
    t.classList.add(`drag`), n.classList.add(`dragging`), oe();
  }), o.addEventListener(`pointermove`, e => {
    if (!se || e.pointerId !== se.pointer) return;
    let t = f[se.id],
      n = tT(e.clientX + se.dx, e.clientY + se.dy, c[se.id].size * t.s, l, u);
    t.x = n.x, t.y = n.y, h = !0, oe();
  });
  let ce = e => {
    se && e.pointerId === se.pointer && (g[se.id].classList.remove(`drag`), n.classList.remove(`dragging`), se = null);
  };
  o.addEventListener(`pointerup`, ce), o.addEventListener(`pointercancel`, ce), n.addEventListener(`pointerdown`, e => e.stopPropagation()), n.addEventListener(`click`, e => e.stopPropagation());
  let C = () => {
    let e = {};
    for (let t of Lw) e[t] = {
      x: f[t].x / l,
      y: f[t].y / u,
      s: f[t].s
    };
    l = window.innerWidth, u = window.innerHeight, c = oT(), f = p(e), oe();
  };
  window.addEventListener(`resize`, C);
  let le = e => {
    e.key !== `Escape` || document.querySelector(`.rk-confirm`) || (e.stopPropagation(), de(!1));
  };
  document.addEventListener(`keydown`, le, !0);
  let ue = !1;
  async function de(r) {
    if (!ue && !(r && ae().size) && (r || !h || (await Tw(`Leave without saving your new layout?`, `LEAVE`, `KEEP EDITING`)))) {
      if (ue = !0, r) {
        let n = {},
          r = !1;
        for (let e of t) n[e] = {
          x: Xw(f[e].x / l),
          y: Xw(f[e].y / u),
          s: f[e].s
        }, (Math.abs(f[e].x - c[e].x) > 2 || Math.abs(f[e].y - c[e].y) > 2 || f[e].s !== 1) && (r = !0);
        !t.includes(`super2`) && nT.items?.super2 && (n.super2 = nT.items.super2), $w({
          v: 1,
          opacity: d,
          items: r ? n : null
        }), cT(), e.track(`controls_save`, {
          custom: r,
          opacity: Math.round(d * 100)
        });
      }
      window.removeEventListener(`resize`, C), document.removeEventListener(`keydown`, le, !0), n.remove(), uT = !1, e.closed();
    }
  }
  document.body.append(n), oe(), re.focus();
}
var hT = [[`Move · jump · crouch`, `W A S D  or  arrow keys`], [`Punch`, `J  or  Z`], [`Kick`, `K  or  X`], [`Grab`, `I  or  V  (or punch + kick)`], [`Super`, `L  or  Space  or  C`], [`Super 2 (your Super Style)`, `O  or  F`], [`Budget (vs Mbapu)`, `B`], [`Pause`, `Esc`], [`Sound · music`, `N · M`]];
function gT(e) {
  return {
    id: `controls`,
    label: `CONTROLS`,
    render(t) {
      if (!e.touch) {
        t.append(P(`p`, `st-board-sub`, `Keyboard`));
        let e = P(`ul`, `ce-keys`);
        for (let [t, n] of hT) {
          let r = P(`li`);
          r.append(P(`span`, ``, t), P(`kbd`, ``, n)), e.append(r);
        }
        t.append(e, P(`p`, `st-note`, `Playing on a phone or tablet? This tab lets you move and resize the on-screen joystick and buttons.`));
        return;
      }
      let n = (e, n, r) => {
          let i = P(`div`, `st-row`),
            a = P(`div`, `st-row-text`);
          a.append(P(`div`, `st-row-label`, e), P(`div`, `st-row-hint`, n)), i.append(a, r), t.append(i);
        },
        r = P(`button`, `st-toggle on`, `✏️ CUSTOMISE`);
      r.type = `button`, r.addEventListener(`click`, () => {
        e.tap(), e.hideSettings(), mT({
          tap: e.tap,
          track: e.track,
          closed: e.showSettings
        });
      });
      let i = fT();
      n(`Button layout`, nT.items ? `Custom: your own places and sizes` : `Default. Move and resize the joystick, PUNCH, KICK, GRAB, SUPER, ${i ? `SUPER 2 ` : ``}and BUDGET`, r);
      let a = P(`button`, `st-toggle`, `${Math.round(nT.opacity * 100)}%`);
      if (a.type = `button`, a.addEventListener(`click`, () => {
        e.tap();
        let t = Ww[(Ww.indexOf(nT.opacity) + 1) % Ww.length] ?? 1;
        $w({
          ...nT,
          opacity: t
        }), cT(), e.track(`controls_opacity`, {
          opacity: Math.round(t * 100)
        }), e.redraw();
      }), n(`Button opacity`, `Lower it to see more of the fight behind the buttons`, a), nT.items || nT.opacity !== 1) {
        let n = P(`button`, `st-clear`, `Reset controls to default`);
        n.type = `button`, n.addEventListener(`click`, async () => {
          e.tap(), (await Tw(`Put the joystick and buttons back where they started?`, `RESET`, `CANCEL`)) && ($w({
            ...Jw
          }), cT(), e.track(`controls_reset`), e.redraw());
        }), t.append(n);
      }
      t.append(P(`p`, `st-note`, `Your layout is saved on this device.${i ? ` SUPER 2 only shows when your fighter has a Super Style switched on.` : ``} BUDGET only shows in fights against Mbapu.`));
    }
  };
}
var _T = {
    forfeit: `forfeit`,
    abandon: `opponent left`,
    disconnect: `connection lost`,
    dodge: `left before the fight`,
    left: `opponent left before the fight`,
    dispute: `results didn’t match`,
    unreported: `no result`
  },
  vT = [`🥇`, `🥈`, `🥉`];
function yT(e) {
  let t = Math.max(0, (Date.now() - e) / 1e3);
  return t < 60 ? `just now` : t < 3600 ? `${Math.floor(t / 60)} min ago` : t < 86400 ? `${Math.floor(t / 3600)} h ago` : t < 604800 ? `${Math.floor(t / 86400)} d ago` : new Date(e).toLocaleDateString(`en-IN`, {
    day: `numeric`,
    month: `short`
  });
}
function bT(e, t) {
  let n = P(`div`, `st-stat`);
  return n.append(P(`b`, ``, e), P(`span`, ``, t)), n;
}
function xT(e) {
  let t = 0,
    n = 0;
  for (let r of [...e].sort((e, t) => e.at - t.at)) r.result === `win` ? t = Math.max(t, ++n) : r.result === `loss` && (n = 0);
  return t;
}
function ST(e, t) {
  let n = `all`,
    r = null,
    i = `idle`,
    a = `network`,
    o = null,
    s = null,
    c = `idle`,
    l = 0,
    u = null,
    d = null,
    f = `loading`,
    p = new Map(),
    m = () => document.querySelector(`#profile-panel .st-body`),
    h = t => e.profile()?.username.toLowerCase() === t.toLowerCase(),
    g = async () => {
      let t = e.account();
      if (e.ranked && t && i !== `loading`) {
        i = `loading`, o = t, oe.redraw();
        try {
          let e = await pw();
          r = e.me, Pw(e.history), i = `done`;
        } catch (e) {
          i = `error`, a = e instanceof uw ? e.kind : `network`;
        }
        oe.redraw();
      }
    },
    _ = async () => {
      if (!(c === `loading` || c === `done` && Date.now() - l < 3e4)) {
        c = `loading`;
        try {
          s = await mw(), c = `done`, l = Date.now();
        } catch {
          c = `error`;
        }
        oe.redraw(`leaderboard`);
      }
    };
  function v(t, n, r) {
    if (e.tap(), h(t)) {
      u = null, oe.open(`profile`);
      return;
    }
    let i = `${t.toLowerCase()}|${r ?? ``}`;
    u = {
      name: t,
      match: r,
      back: u ? u.back : m()?.scrollTop ?? 0
    }, e.track(`player_profile_open`, {
      from: n
    });
    let a = p.get(i);
    if (a && Date.now() - a.at < 6e4) d = a.view, f = a.view ? `done` : `missing`;else {
      d = null, f = `loading`;
      let e = u;
      hw(t, r).then(t => {
        p.set(i, {
          at: Date.now(),
          view: t
        }), u === e && (d = t, f = t ? `done` : `missing`, oe.redraw());
      }, () => {
        u === e && (f = `error`, oe.redraw());
      });
    }
    oe.redraw();
    let o = m();
    o && (o.scrollTop = 0);
  }
  function y() {
    if (!u) return;
    let e = u.back;
    u = null, oe.redraw();
    let t = m();
    t && (t.scrollTop = e);
  }
  function b(e, t, n) {
    e.classList.add(`pf-tap`), e.tabIndex = 0, e.setAttribute(`role`, `button`), e.setAttribute(`aria-label`, t), e.addEventListener(`click`, n), e.addEventListener(`keydown`, e => {
      (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), n());
    });
  }
  function ee(e) {
    let t = rw(e.rating, e.rd),
      n = P(`div`, `st-rank`);
    n.style.setProperty(`--tier`, t.tier.color);
    let r = P(`div`, `st-rank-left`);
    r.append(P(`div`, `st-rank-title`, `RANKED`), Sw(e.rating, e.rd));
    let i = P(`div`, `st-rank-stats`);
    return i.append(bT(iw(e.rating, e.rd), `RP`), bT(String(e.wins), `WINS`), bT(String(e.losses), `LOSSES`), bT(String(e.best), `BEST`)), n.append(r, i), n;
  }
  function x(e, t) {
    let n = P(`div`, `pf-ladder`),
      r = e === null ? null : rw(e, 70);
    for (let i = tw.length - 1; i >= 0; i--) {
      let a = tw[i],
        o = tw[i + 1],
        s = r?.tier === a,
        c = P(`div`, `pf-tier${s ? ` here` : ``}`);
      c.style.setProperty(`--tier`, a.color);
      let l = P(`div`, `pf-tier-name`);
      l.append(P(`span`, `pf-tier-icon`, a.icon), P(`b`, ``, a.name.toUpperCase()));
      let u = P(`div`, `pf-tier-range`, o ? i === 0 ? `below ${o.min} RP` : `${a.min}–${o.min - 1} RP` : `${a.min}+ RP`);
      c.append(l, u);
      let d = P(`div`, `pf-divs`);
      if (o) for (let e of [`III`, `II`, `I`]) d.append(P(`span`, s && r.division === e ? `on` : ``, e));
      if (c.append(d), s && e !== null) {
        let n = P(`div`, `pf-you`),
          s = P(`div`, `pf-bar`),
          l = P(`i`);
        l.style.width = `${Math.round(r.progress * 100)}%`, s.append(l);
        let u = t ? `YOU START HERE` : `YOU · ${r.label.toUpperCase()}`;
        if (!t && o) {
          let t = i === 0 ? tw[1].min - 150 : a.min,
            n = r.division === `I` ? o.min : t + ([`III`, `II`].indexOf(r.division) + 1) * 50;
          u += ` · ${Math.max(1, n - Math.round(e))} RP to ${rw(n, 70).label.toUpperCase()}`;
        }
        n.append(P(`span`, ``, u)), t || n.append(s), c.append(n);
      }
      n.append(c);
    }
    return n;
  }
  function te(t) {
    let n = P(`li`, `st-match ${t.result}`);
    n.append(P(`div`, `st-result`, t.result === `win` ? `WIN` : t.result === `loss` ? `LOSS` : `NO RESULT`));
    let r = P(`div`, `st-faces`);
    for (let n of [t.me, t.them]) {
      let t = P(`img`);
      t.alt = ``, t.loading = `lazy`, n && (t.src = e.portrait(n)), r.append(t);
    }
    let i = P(`div`, `st-mmid`);
    i.append(P(`div`, `st-mnames`, t.me && t.them ? `${e.fighterName(t.me)} vs ${e.fighterName(t.them)}` : `Ranked match`));
    let a = P(`div`, `st-msub`),
      o = P(`button`, `pf-opp`, `@${t.oppName}`);
    o.type = `button`, o.setAttribute(`aria-label`, `Open @${t.oppName}'s profile`), o.addEventListener(`click`, () => v(t.oppName, `player`));
    let s = [];
    t.score && t.score !== `0-0` && s.push(t.score), t.how && _T[t.how] && s.push(_T[t.how]), t.result !== `void` && t.weight === 0 && s.push(`friendly, no RP`), a.append(`vs `, o, s.length ? ` · ${s.join(` · `)}` : ``), i.append(a);
    let c = P(`div`, `st-mright`),
      l = t.delta;
    return c.append(P(`div`, `st-delta ${l > 0 ? `up` : l < 0 ? `down` : `same`}`, l > 0 ? `+${l}` : l < 0 ? String(l) : `±0`), P(`div`, `st-mwhen`, yT(t.at))), n.append(r, i, c), n;
  }
  function ne(t) {
    let n = u,
      r = P(`button`, `pf-back`, `‹ BACK`);
    if (r.type = `button`, r.addEventListener(`click`, () => {
      e.tap(), y();
    }), t.append(r), f === `loading`) {
      t.append(P(`p`, `st-note`, `Loading @${n.name}…`));
      return;
    }
    if (f === `error`) {
      t.append(P(`p`, `st-note`, `@${n.name}'s profile couldn't load. Check your connection and try again.`));
      return;
    }
    if (f === `missing` || !d) {
      t.append(P(`p`, `st-note`, `@${n.name} has no profile to show. They may play as a guest, or have left the game.`));
      return;
    }
    let i = d,
      a = P(`div`, `pf-id`),
      o = P(`img`, `pf-face`);
    o.alt = ``, o.src = e.portrait(i.avatar);
    let s = P(`div`, `pf-text`);
    s.append(P(`div`, `pf-name`, `@${i.name}`));
    let c = P(`div`, `pf-tags`);
    if (i.matches > 0) {
      let e = i.wins + i.losses;
      c.append(P(`span`, `pf-played`, `${i.matches} played${e ? ` · ${Math.round(i.wins / e * 100)}% won` : ``}`));
    }
    if (i.position && c.append(P(`span`, `pf-place`, i.position <= 3 ? `${vT[i.position - 1]} #${i.position}` : `🏆 #${i.position}`)), i.streak >= 3 && c.append(P(`span`, `pf-streak`, `🔥 ${i.streak} wins in a row`)), c.childElementCount && s.append(c), a.append(o, s), t.append(a), i.matches === 0) {
      t.append(P(`p`, `st-note`, `@${i.name} hasn't played a ranked match yet.`));
      return;
    }
    t.append(ee({
      ...i,
      rd: 70
    }));
    let l = new Map();
    for (let e of i.recent) e.me && l.set(e.me, (l.get(e.me) ?? 0) + 1);
    let p = [...l].sort((e, t) => t[1] - e[1])[0];
    if (p) {
      let n = P(`div`, `pf-fav`),
        r = P(`img`);
      r.alt = ``, r.src = e.portrait(p[0]);
      let i = P(`div`);
      i.append(P(`div`, `pf-sub`, `PLAYS MOST AS`), P(`div`, `st-mnames`, e.fighterName(p[0]))), n.append(r, i), t.append(n);
    }
    if (i.recent.length) {
      t.append(P(`div`, `pf-label`, `RECENT RANKED MATCHES`));
      let e = P(`ul`, `st-history`);
      for (let t of i.recent) e.append(te(t));
      t.append(e);
    }
  }
  let S = {
    id: `profile`,
    label: `PROFILE`,
    opened: () => void g(),
    render(t) {
      let n = e.profile(),
        o = e.account(),
        s = P(`div`, `pf-id`),
        c = P(`img`, `pf-face`);
      c.alt = ``, n ? c.src = e.portrait(n.avatar) : c.classList.add(`empty`);
      let l = P(`div`, `pf-text`);
      if (l.append(P(`div`, `pf-name`, n ? `@${n.username}` : o ? `Player` : `Guest`)), l.append(P(`div`, `pf-sub`, o ? `✓ Signed in · progress saved` : `Guest · progress stays on this device`)), s.append(c, l), !n && e.profileOn && e.retryProfile) {
        let t = e.profileLoading?.() ?? !1,
          n = P(`button`, `pf-edit`, t ? `LOADING…` : `↻ TRY AGAIN`);
        n.type = `button`, n.disabled = t, n.setAttribute(`aria-label`, `Load your username again`), n.addEventListener(`click`, () => {
          e.tap(), e.retryProfile().then(() => oe.redraw()), oe.redraw();
        }), s.append(n);
      }
      if (n) {
        let t = P(`button`, `pf-edit`, `✏️ EDIT`);
        t.type = `button`, t.setAttribute(`aria-label`, `Change your name or avatar`), t.addEventListener(`click`, () => {
          e.tap(), e.editProfile();
        }), s.append(t);
      }
      if (t.append(s), !n && e.profileOn && t.append(P(`p`, `st-note`, e.profileLoading?.() ? `Getting your username…` : `Your username didn't load. Press TRY AGAIN. You need one to play ranked.`)), e.ranked && o && (r && r.matches > 0 ? t.append(ee(r)) : r ? t.append(P(`p`, `st-note`, `No ranked matches yet. Press ⚔️ FIND MATCH on the fighter select screen to get your rank.`)) : i === `loading` ? t.append(P(`p`, `st-note`, `Loading your rank…`)) : i === `error` && a === `no-profile` ? n && t.append(P(`p`, `st-note`, `Your rank couldn't load. Try again in a moment.`)) : i === `error` && a === `outdated` ? t.append(P(`p`, `st-note`, `A new version of the game is out. Refresh the page to see your rank.`)) : i === `error` && t.append(P(`p`, `st-note`, `Your rank couldn't load. Check your connection.`))), e.ranked) {
        t.append(P(`div`, `pf-label`, `RANKS`));
        let e = !!o && !!r && r.matches > 0;
        t.append(x(e ? r.rating : o && r ? ZC : null, !e)), o || t.append(P(`p`, `st-note`, `Sign in and play ⚔️ FIND MATCH to get your rank.`));
      }
      let u = jw(),
        d = u.filter(e => e.result !== `void`),
        f = d.filter(e => e.result === `win`).length;
      t.append(P(`div`, `pf-label`, `YOUR FIGHTS`));
      let p = P(`div`, `st-summary`);
      p.append(bT(String(u.length), `PLAYED`), bT(String(f), `WON`), bT(d.length ? `${Math.round(f / d.length * 100)}%` : `—`, `WIN RATE`), bT(String(xT(u)), `BEST STREAK`)), t.append(p);
      let m = new Map();
      for (let e of u) e.me && m.set(e.me, (m.get(e.me) ?? 0) + 1);
      let h = [...m].sort((e, t) => t[1] - e[1])[0];
      if (h) {
        let n = P(`div`, `pf-fav`),
          r = P(`img`);
        r.alt = ``, r.src = e.portrait(h[0]);
        let i = P(`div`);
        i.append(P(`div`, `pf-sub`, `FAVOURITE FIGHTER`), P(`div`, `st-mnames`, `${e.fighterName(h[0])} · ${h[1]} ${h[1] === 1 ? `fight` : `fights`}`)), n.append(r, i), t.append(n);
      }
      if (e.canSignIn && !o) {
        let n = P(`div`, `pf-signin`);
        n.append(P(`div`, `pf-signin-text`, e.ranked ? `Sign in with Google to play ranked, get on the leaderboard and keep your progress saved.` : `Sign in with Google to keep your progress saved.`));
        let r = P(`button`, `pf-signin-btn`, `SIGN IN WITH GOOGLE`);
        r.type = `button`, r.addEventListener(`click`, () => {
          e.tap(), e.signIn();
        }), n.append(r), t.append(n);
      } else if (o) {
        let n = P(`div`, `pf-account`),
          r = P(`button`, `pf-out`, `SIGN OUT`);
        r.type = `button`, r.addEventListener(`click`, async () => {
          e.tap(), (await Tw(`Sign out? Your progress stays saved to your account.`, `SIGN OUT`, `CANCEL`)) && (r.disabled = !0, await e.signOut());
        }), n.append(r), t.append(n);
      }
    }
  };
  function re(t) {
    let n = P(`li`, `st-match ${t.result}`),
      r = P(`div`, `st-result`, t.result === `win` ? `WIN` : t.result === `loss` ? `LOSS` : `NO RESULT`),
      i = P(`div`, `st-faces`);
    for (let n of [t.me, t.them]) {
      let t = P(`img`);
      t.alt = ``, t.loading = `lazy`, n && (t.src = e.portrait(n)), i.append(t);
    }
    let a = P(`div`, `st-mmid`),
      o = t.me && t.them ? `${e.fighterName(t.me)} vs ${e.fighterName(t.them)}` : `Ranked match`;
    a.append(P(`div`, `st-mnames`, o));
    let s = [];
    s.push(t.mode === `ranked` ? `Ranked` : t.mode === `friend` ? `Friend` : `CPU${t.difficulty ? ` · ${t.difficulty}` : ``}`), t.opp && s.push(`@${t.opp.name}`), t.score && t.score !== `0-0` && s.push(t.score), t.how && _T[t.how] && s.push(_T[t.how]), t.mode === `ranked` && t.result !== `void` && t.weight !== void 0 && t.weight < 1 && s.push(t.weight === 0 ? `friendly, no RP` : t.weight === .5 ? `counted half` : `counted a quarter`), a.append(P(`div`, `st-msub`, s.join(` · `)));
    let c = P(`div`, `st-mright`);
    if (t.mode === `ranked`) {
      let e = t.delta;
      c.append(P(`div`, `st-delta ${e == null ? `wait` : e > 0 ? `up` : e < 0 ? `down` : `same`}`, e == null ? `…` : e > 0 ? `+${e}` : e < 0 ? String(e) : `±0`));
    }
    if (c.append(P(`div`, `st-mwhen`, yT(t.at))), n.append(r, i, a, c), e.ranked && t.opp && t.mode !== `cpu` && !h(t.opp.name)) {
      let e = t.opp;
      b(n, `Open @${e.name}'s profile`, () => v(e.name, `history`, t.mode === `ranked` ? t.matchId : void 0));
    }
    return n;
  }
  let ie = {
      id: `history`,
      label: `MATCH HISTORY`,
      opened: () => void g(),
      render(t) {
        let r = jw(),
          a = P(`div`, `st-filters`),
          o = [[`all`, `ALL`], ...(e.ranked ? [[`ranked`, `RANKED`]] : []), [`friend`, `FRIENDS`], [`cpu`, `VS CPU`]];
        for (let [t, r] of o) {
          let i = P(`button`, `st-pill${n === t ? ` on` : ``}`, r);
          i.type = `button`, i.addEventListener(`click`, () => {
            n = t, e.tap(), oe.redraw();
          }), a.append(i);
        }
        t.append(a);
        let s = r.filter(e => n === `all` || e.mode === n),
          c = s.filter(e => e.result !== `void`),
          l = c.filter(e => e.result === `win`).length,
          u = P(`div`, `st-summary`);
        if (u.append(bT(String(s.length), `PLAYED`), bT(String(l), `WON`), bT(String(c.length - l), `LOST`), bT(c.length ? `${Math.round(l / c.length * 100)}%` : `—`, `WIN RATE`)), t.append(u), !s.length) t.append(P(`p`, `st-empty`, n === `ranked` ? `No ranked matches yet. Press ⚔️ FIND MATCH on the fighter select screen.` : `No matches yet. Your fights will show up here.`));else {
          let e = P(`ul`, `st-history`);
          for (let t of s) e.append(re(t));
          t.append(e);
        }
        if (e.ranked && i === `loading` && t.append(P(`p`, `st-note`, `Checking your ranked matches…`)), r.length) {
          let n = P(`button`, `st-clear`, `Clear this device’s history`);
          n.type = `button`, n.addEventListener(`click`, async () => {
            e.tap(), (await Tw(`Clear the match history on this device? Your ranked rating stays as it is.`, `CLEAR`, `CANCEL`)) && (Fw(), e.track(`history_clear`));
          }), t.append(n);
        }
      }
    },
    ae = {
      id: `leaderboard`,
      label: `🏆 LEADERBOARD`,
      opened: () => void _(),
      render(t) {
        if (t.append(P(`p`, `st-board-sub`, `Top 50 ranked players · signed in, a few ranked matches played, active in the last 30 days · tap a player to see their profile`)), c === `loading` && !s) {
          t.append(P(`p`, `st-note`, `Loading the leaderboard…`));
          return;
        }
        if (c === `error` && !s) {
          t.append(P(`p`, `st-note`, `The leaderboard couldn't load. Check your connection and open it again.`));
          return;
        }
        if (!s) return;
        let n = s.you;
        if (!s.rows.length) t.append(P(`p`, `st-empty`, `Nobody on the board yet. Play ⚔️ FIND MATCH and be the first!`));else {
          let r = P(`ol`, `st-board`);
          for (let t of s.rows) {
            let i = P(`li`, `st-board-row${t.position <= 3 ? ` top top${t.position}` : ``}${n && n.position === t.position && n.name === t.name ? ` me` : ``}`);
            i.append(P(`div`, `st-board-pos`, t.position <= 3 ? vT[t.position - 1] : `#${t.position}`));
            let a = P(`img`);
            a.alt = ``, a.loading = `lazy`, a.src = e.portrait(t.avatar);
            let o = P(`div`, `st-board-who`);
            o.append(P(`div`, `st-mnames`, `@${t.name}`), Sw(t.rating, 70, !0));
            let s = P(`div`, `st-board-right`);
            s.append(P(`div`, `st-board-rp`, `${t.rating}`), P(`div`, `st-mwhen`, `${t.wins}W · ${t.losses}L`)), i.append(a, o, s), b(i, `Open @${t.name}'s profile`, () => v(t.name, `leaderboard`)), r.append(i);
          }
          t.append(r);
        }
        let r = P(`div`, `st-board-you`);
        n ? n.position ? r.append(P(`b`, ``, `YOU: #${n.position}`), P(`span`, ``, ` · @${n.name} · ${n.rating} RP · ${n.wins}W ${n.losses}L`)) : r.append(P(`b`, ``, `YOU: `), P(`span`, ``, n.reason === `provisional` ? `${iw(n.rating)} RP · a few more ranked matches and you're on the board.` : n.reason === `inactive` ? `Play a ranked match to get back on the board (only players from the last 30 days show).` : `Play ⚔️ FIND MATCH to get on the board.`)) : r.append(P(`span`, ``, `Sign in and play ⚔️ FIND MATCH to get on the leaderboard.`)), t.append(r);
      }
    },
    oe = Js({
      id: `profile-panel`,
      title: `Profile`,
      tabs: () => (e.ranked ? [S, ie, ae] : [S, ie]).map(e => ({
        ...e,
        render: t => u ? ne(t) : e.render(t),
        opened: () => {
          u = null, e.opened?.();
        },
        reselected: y
      })),
      tap: e.tap,
      track: e.track,
      opener: t,
      onToggle: t => {
        t || (u = null), e.onToggle?.(t);
      }
    });
  return Iw(() => oe.redraw()), window.addEventListener(`account-change`, () => {
    e.account() !== o && (r = null, i = `idle`, l = 0, oe.isOpen() && oe.current() !== `leaderboard` && g()), oe.redraw();
  }), window.addEventListener(`profile-change`, () => {
    e.profile() && i === `error` && a === `no-profile` && (i = `idle`, oe.isOpen() && oe.current() !== `leaderboard` && g()), oe.redraw();
  }), oe;
}
function CT(e) {
  let t = document.querySelector(`#settings-btn`),
    n = {
      id: `general`,
      label: `GENERAL`,
      render(t) {
        for (let n of e.general) {
          let e = P(`div`, `st-row`),
            r = P(`div`, `st-row-text`);
          r.append(P(`div`, `st-row-label`, n.label)), n.hint && r.append(P(`div`, `st-row-hint`, n.hint));
          let i = P(`button`, `st-toggle${n.on() ? ` on` : ``}`, n.value());
          i.type = `button`, i.setAttribute(`aria-pressed`, String(n.on())), i.addEventListener(`click`, () => {
            n.change(), i.textContent = n.value(), i.classList.toggle(`on`, n.on()), i.setAttribute(`aria-pressed`, String(n.on()));
          }), e.append(r, i), t.append(e);
        }
        if (e.account?.signedIn()) {
          let n = e.account,
            r = P(`div`, `st-row st-row-danger`),
            i = P(`div`, `st-row-text`);
          i.append(P(`div`, `st-row-label`, `Delete account`), P(`div`, `st-row-hint`, `Removes your name, rank, match history and coins for good`));
          let a = P(`button`, `st-clear`, `DELETE`);
          a.type = `button`, a.addEventListener(`click`, () => {
            e.tap(), e.track(`settings_delete_account`), n.deleteAccount();
          }), r.append(i, a), t.append(r);
        }
      }
    },
    r = gT({
      touch: e.touch,
      tap: e.tap,
      track: e.track,
      hideSettings: () => a.close(),
      showSettings: () => a.open(`controls`),
      redraw: () => a.redraw(`controls`)
    }),
    a = Js({
      id: `settings`,
      title: `Settings`,
      tabs: () => [n, r],
      tap: e.tap,
      track: (t, n) => e.track(t, n),
      opener: t,
      onToggle: e.onToggle
    });
  return window.addEventListener(`account-change`, () => a.redraw(`general`)), t.addEventListener(`click`, t => {
    t.stopPropagation(), e.tap(), a.isOpen() ? a.close() : a.open();
  }), a;
}
var wT = 864e5,
  TT = 198e5,
  ET = 60,
  DT = `ss_daily_v1`,
  OT = [{
    id: `half_hp`,
    title: `Aadha Dum`,
    rule: `You start every round on half health. The CPU gets full.`,
    difficulty: `normal`,
    fight: {
      playerStartHp: .5
    }
  }, {
    id: `tank_cpu`,
    title: `Bhaari Bahumat`,
    rule: `The CPU has 60% more health. Wear them down.`,
    difficulty: `normal`,
    fight: {
      cpuHp: 1.6
    }
  }, {
    id: `glass`,
    title: `Kaanch ki Kursi`,
    rule: `Every hit does double damage, for both of you.`,
    difficulty: `normal`,
    fight: {
      power: [2, 2]
    }
  }, {
    id: `one_round`,
    title: `Ek Hi Mauka`,
    rule: `One round decides it. The CPU is on hard.`,
    difficulty: `hard`,
    fight: {
      roundsToWin: 1
    }
  }, {
    id: `fast`,
    title: `Fast Track`,
    rule: `Both fighters attack 35% faster.`,
    difficulty: `normal`,
    fight: {
      attackSpeed: 1.35
    }
  }, {
    id: `super_rush`,
    title: `Shakti Overload`,
    rule: `SUPER CHARGE fills three times as fast. Supers everywhere.`,
    difficulty: `normal`,
    fight: {
      meterRate: 3
    }
  }, {
    id: `no_super`,
    title: `Super Ban`,
    rule: `No supers today. SUPER CHARGE never fills, for anyone.`,
    difficulty: `normal`,
    fight: {
      meterRate: 0
    }
  }, {
    id: `hard_cpu`,
    title: `Vipaksh ka Gussa`,
    rule: `The CPU is on hard and hits 25% harder.`,
    difficulty: `hard`,
    fight: {
      power: [1, 1.25]
    }
  }, {
    id: `short_timer`,
    title: `Jaldi Chunav`,
    rule: `30-second rounds. Whoever has more health left when time runs out wins.`,
    difficulty: `normal`,
    fight: {
      roundTime: 30
    }
  }],
  kT = new Map(OT.map(e => [e.id, e])),
  AT = e => kT.get(e),
  jT = e => Math.floor((e + TT) / wT),
  MT = e => new Date(e * wT).toISOString().slice(0, 10),
  NT = e => MT(jT(e)),
  PT = e => Math.round(Date.parse(`${e}T00:00:00Z`) / wT),
  FT = e => (jT(e) + 1) * wT - TT;
function IT(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function LT(e) {
  let t = e >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let e = t;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
}
function RT(e) {
  let t = LT(IT(`mudda-twists:${e}`)),
    n = OT.map(e => e.id);
  for (let e = n.length - 1; e > 0; e--) {
    let r = Math.floor(t() * (e + 1));
    [n[e], n[r]] = [n[r], n[e]];
  }
  return n;
}
function zT(e) {
  let t = OT.length,
    n = Math.floor(e / t),
    r = RT(n),
    i = RT(n - 1)[t - 1];
  return r[0] === i && ([r[0], r[1]] = [r[1], r[0]]), r[e - n * t];
}
function BT(e, t) {
  let n = [...new Set(t)].sort((t, n) => IT(`mudda:${e}:${n}`) - IT(`mudda:${e}:${t}`) || (t < n ? -1 : 1));
  return n.length >= 2 ? [n[0], n[1]] : null;
}
function VT(e, t) {
  let n = BT(e, t);
  return n ? {
    day: MT(e),
    twist: zT(e),
    player: n[0],
    cpu: n[1]
  } : null;
}
var HT = (e, t, n) => !!e && e.day === t && kT.has(e.twist) && e.player !== e.cpu && n.includes(e.player) && n.includes(e.cpu),
  UT = () => {
    try {
      return typeof localStorage > `u` ? null : localStorage;
    } catch {
      return null;
    }
  },
  WT = () => ({
    v: 1,
    days: {},
    best: 0
  });
function GT(e) {
  let t = WT();
  if (!e || typeof e != `object`) return t;
  let n = e;
  if (typeof n.best == `number` && Number.isFinite(n.best) && n.best > 0 && (t.best = Math.floor(n.best)), n.days && typeof n.days == `object`) for (let [e, r] of Object.entries(n.days)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e) || !r || typeof r != `object`) continue;
    let n = Math.max(0, Math.floor(Number(r.tries) || 0)),
      i = r.won === !0;
    t.days[e] = {
      tries: Math.max(n, +!!i),
      won: i,
      ...(i && Number(r.wonOnTry) > 0 ? {
        wonOnTry: Math.floor(Number(r.wonOnTry))
      } : {})
    };
  }
  let r = n.today;
  return r && typeof r == `object` && typeof r.day == `string` && kT.has(r.twist) && typeof r.player == `string` && typeof r.cpu == `string` && (t.today = {
    day: r.day,
    twist: r.twist,
    player: r.player,
    cpu: r.cpu
  }), t;
}
function KT(e, t) {
  let n = {
    v: 1,
    days: {
      ...t.days
    },
    best: Math.max(e.best, t.best),
    today: e.today ?? t.today
  };
  e.today && t.today && t.today.day > e.today.day && (n.today = t.today);
  for (let [t, r] of Object.entries(e.days)) {
    let e = n.days[t];
    if (!e) n.days[t] = {
      ...r
    };else {
      let i = r.won || e.won,
        a = [r.won ? r.wonOnTry : void 0, e.won ? e.wonOnTry : void 0].filter(e => !!e);
      n.days[t] = {
        tries: Math.max(r.tries, e.tries),
        won: i,
        ...(i && a.length ? {
          wonOnTry: Math.min(...a)
        } : {})
      };
    }
  }
  return n;
}
var qT = class {
    constructor(e, t = UT(), n = Date.now) {
      k(this, `pool`, void 0), k(this, `storage`, void 0), k(this, `clock`, void 0), k(this, `save`, void 0), this.pool = e, this.storage = t, this.clock = n, this.save = this.read();
    }
    read() {
      try {
        return GT(JSON.parse(this.storage?.getItem(DT) ?? `null`));
      } catch {
        return WT();
      }
    }
    write() {
      this.save = KT(this.save, this.read());
      let e = MT(jT(this.clock()) - ET);
      for (let t of Object.keys(this.save.days)) t < e && delete this.save.days[t];
      try {
        this.storage?.setItem(DT, JSON.stringify(this.save));
      } catch {}
    }
    reload() {
      this.save = KT(this.save, this.read());
    }
    today() {
      let e = this.clock(),
        t = NT(e);
      if (HT(this.save.today, t, this.pool())) return this.save.today;
      let n = VT(jT(e), this.pool());
      return n ? (this.save.today = n, this.write(), n) : null;
    }
    record(e) {
      return this.save.days[e] ?? {
        tries: 0,
        won: !1
      };
    }
    startTry(e) {
      this.reload();
      let t = {
        ...this.record(e)
      };
      return t.tries++, this.save.days[e] = t, this.write(), t.tries;
    }
    finish(e, t) {
      this.reload();
      let n = {
        ...this.record(e)
      };
      n.tries < 1 && (n.tries = 1);
      let r = t && !n.won;
      r && (n.won = !0, n.wonOnTry = n.tries), this.save.days[e] = n;
      let i = this.runEndingAt(PT(e));
      return r && (this.save.best = Math.max(this.save.best, i)), this.write(), {
        firstWin: r,
        streak: this.streak().count
      };
    }
    runEndingAt(e) {
      let t = 0;
      for (; this.save.days[MT(e - t)]?.won;) t++;
      return t;
    }
    streak() {
      let e = jT(this.clock()),
        t = !!this.save.days[MT(e)]?.won,
        n = t ? this.runEndingAt(e) : this.runEndingAt(e - 1);
      return {
        count: n,
        done: t,
        atRisk: !t && n > 0
      };
    }
    best() {
      return Math.max(this.save.best, this.streak().count);
    }
    week() {
      let e = jT(this.clock());
      return Array.from({
        length: 7
      }, (t, n) => {
        let r = MT(e - 6 + n);
        return {
          day: r,
          won: !!this.save.days[r]?.won,
          today: n === 6
        };
      });
    }
  },
  JT = [`S`, `M`, `T`, `W`, `T`, `F`, `S`];
function YT(e) {
  let t = Math.ceil(e / 6e4);
  if (t <= 1) return `under a minute`;
  let n = Math.floor(t / 60);
  return n ? `${n}h ${t % 60}m` : `${t}m`;
}
var XT = e => new Date(`${e}T12:00:00Z`).toLocaleDateString(`en-IN`, {
  weekday: `long`,
  day: `numeric`,
  month: `long`,
  timeZone: `UTC`
});
function ZT(e, t, n = Date.now) {
  let r = P(`button`, `daily-btn`);
  r.id = `daily-btn`, r.type = `button`;
  let i = P(`span`, `daily-btn-label`, `📰 AAJ KA MUDDA`),
    a = P(`span`, `daily-btn-badge`);
  r.append(i, a), document.querySelector(`#select`)?.append(r);
  let o = ``,
    s = 0;
  function c() {
    e.reload();
    let t = e.streak();
    a.className = `daily-btn-badge${t.done ? ` done` : ` new`}`, a.textContent = t.done ? t.count > 1 ? `✓ 🔥${t.count}` : `✓` : t.count > 0 ? `🔥${t.count}` : `NEW`, r.setAttribute(`aria-label`, `Aaj ka Mudda, today's challenge: ${t.done ? `done` : `not done yet`}${t.count ? `, ${t.count} day streak` : ``}`);
  }
  let l = Js({
    id: `daily-panel`,
    title: `Aaj ka Mudda`,
    tap: t.tap,
    track: t.track,
    opener: r,
    onToggle: r => {
      window.clearInterval(s), r ? s = window.setInterval(() => {
        let t = e.today();
        if (t && t.day !== o) l.redraw();else {
          let e = document.querySelector(`#daily-panel .dl-next b`);
          e && (e.textContent = YT(FT(n()) - n()));
        }
      }, 1e3) : c(), t.onToggle?.(r);
    },
    tabs: () => [{
      id: `today`,
      label: `TODAY`,
      render(r) {
        e.reload();
        let i = e.today();
        if (!i) {
          r.append(P(`p`, `st-note`, `Today's challenge isn't ready. Try again in a moment.`));
          return;
        }
        o = i.day;
        let a = AT(i.twist),
          s = e.record(i.day),
          c = e.streak(),
          u = P(`div`, `dl-paper`);
        u.append(P(`div`, `dl-date`, `${XT(i.day)} · Today's issue`)), u.append(P(`div`, `dl-title`, a.title.toUpperCase())), u.append(P(`div`, `dl-rule`, a.rule)), r.append(u);
        let d = P(`div`, `dl-vs`),
          f = (e, n) => {
            let r = P(`div`, `dl-side`),
              i = P(`img`);
            i.alt = ``, i.src = t.portrait(e);
            let a = P(`div`);
            return a.append(P(`div`, `dl-tag`, n), P(`div`, `dl-name`, t.fighterName(e))), r.append(i, a), r;
          };
        d.append(f(i.player, `YOU PLAY AS`), P(`div`, `dl-vs-mark`, `VS`), f(i.cpu, `CPU · ${a.difficulty.toUpperCase()}`)), r.append(d);
        let p = P(`div`, `dl-status${s.won ? ` won` : ``}`);
        p.textContent = s.won ? `✓ Done for today${s.wonOnTry ? `, won on try ${s.wonOnTry}` : ``}. Come back tomorrow for the next one.` : c.atRisk ? `🔥 Your ${c.count}-day streak ends at midnight. Win today to keep it.` : s.tries ? `${s.tries} ${s.tries === 1 ? `try` : `tries`} so far. Tries are unlimited until midnight.` : `Win it once today to start a streak. Tries are unlimited.`, r.append(p);
        let m = P(`div`, `dl-streak`),
          h = P(`div`, `dl-count`);
        h.append(P(`b`, ``, `🔥 ${c.count}`), P(`span`, ``, c.count === 1 ? `DAY STREAK` : `DAYS STREAK`));
        let g = P(`div`, `dl-week`);
        for (let t of e.week()) {
          let e = P(`div`, `dl-day${t.won ? ` won` : ``}${t.today ? ` today` : ``}`);
          e.title = t.day, e.append(P(`i`, ``, t.won ? `✓` : ``), P(`span`, ``, JT[new Date(`${t.day}T12:00:00Z`).getUTCDay()])), g.append(e);
        }
        m.append(h, g, P(`div`, `dl-best`, `BEST ${e.best()}`)), r.append(m);
        let _ = P(`div`, `dl-foot`),
          v = P(`div`, `dl-next`);
        v.append(`Next mudda in `, P(`b`, ``, YT(FT(n()) - n())));
        let y = P(`button`, `dl-play${s.won ? ` again` : ``}`, s.won ? `▶ PLAY AGAIN (FOR FUN)` : s.tries ? `↻ TRY AGAIN` : `▶ PLAY`);
        y.type = `button`, y.addEventListener(`click`, () => {
          let n = t.blocked();
          if (n) {
            p.textContent = n, p.className = `dl-status warn`;
            return;
          }
          let r = e.today();
          !r || r.day !== i.day ? l.redraw() : (t.tap(), l.close(), t.play(r));
        }), _.append(v, y), r.append(_);
      }
    }]
  });
  return r.addEventListener(`click`, e => {
    e.stopPropagation(), t.tap(), l.open();
  }), window.addEventListener(`storage`, e => {
    e.key === `ss_daily_v1` && (c(), l.redraw());
  }), window.setInterval(() => {
    l.isOpen() || c();
  }, 6e4), c(), {
    panel: l,
    paintButton: c
  };
}
function QT(e, t) {
  e.replaceChildren(), e.className = `daily-result${t.won ? ` won` : ``}`, e.append(P(`div`, `dr-head`, `📰 AAJ KA MUDDA · ${t.title.toUpperCase()}`));
  let n;
  n = t.newDay ? t.firstWin ? `Done just in time! 🔥 ${t.streak}-day streak. A new mudda is out now.` : `That one was yesterday’s. A new mudda is out now.` : t.firstWin ? t.streak > 1 ? `Done for today! 🔥 ${t.streak}-day streak${t.streak >= t.best ? `, your best yet` : ``}.` : `Done for today! 🔥 Streak started. Come back tomorrow to keep it going.` : t.won ? `Won again, just for fun. Today already counted.` : `Not this time (try ${t.tries}). Tries are unlimited until midnight.`, e.append(P(`div`, `dr-line`, n));
}
var $T = /FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|Twitter|LinkedInApp|GSA\//;
function eE(e, t = ``, n = 0) {
  return /iPad|iPhone|iPod/.test(e) || /Macintosh/.test(e) && t === `MacIntel` && n > 1 ? $T.test(e) ? `ios-inapp` : `ios` : /Android/i.test(e) ? $T.test(e) || /; wv\)/.test(e) ? `android-inapp` : `android` : `desktop`;
}
function tE(e) {
  return e.installed ? `hidden` : e.platform === `ios-inapp` || e.platform === `android-inapp` ? `open-browser` : e.canPrompt ? `prompt` : e.platform === `ios` ? `ios-guide` : e.platform === `android` ? `android-guide` : `hidden`;
}
function nE() {
  return typeof window > `u` ? !1 : t || window.matchMedia(`(display-mode: standalone)`).matches || window.matchMedia(`(display-mode: fullscreen)`).matches && !document.fullscreenElement || navigator.standalone === !0;
}
var rE = null,
  iE = !1,
  aE = new Set(),
  oE = () => aE.forEach(e => e());
typeof window < `u` && (window.addEventListener(`beforeinstallprompt`, e => {
  e.preventDefault(), rE = e, oE();
}), window.addEventListener(`appinstalled`, () => {
  rE = null, iE = !0, oE();
}));
var sE = `<svg viewBox="0 0 24 24" aria-hidden="true" class="in-share"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
function cE(e, t) {
  let n = P(`ol`, `in-steps`);
  for (let e of t) {
    let t = P(`li`);
    typeof e == `string` ? t.textContent = e : t.append(...e), n.append(t);
  }
  e.append(n);
}
var lE = e => P(`b`, ``, e);
function uE(e, t = navigator) {
  let n = eE(t.userAgent, t.platform, t.maxTouchPoints ?? 0),
    r = () => tE({
      platform: n,
      installed: iE || nE(),
      canPrompt: !!rE
    }),
    i = P(`button`, `select-install`, `📲 INSTALL APP`);
  i.id = `select-install`, i.type = `button`, i.hidden = !0, document.querySelector(`#select`)?.append(i);
  let a = [i],
    o = Js({
      id: `install-panel`,
      title: `Install the app`,
      tap: e.tap,
      track: e.track,
      opener: i,
      tabs: () => [{
        id: `how`,
        label: `HOW`,
        render(t) {
          let i = r();
          if (t.append(P(`p`, `in-lead`, `Free. Opens full screen from your home screen, with no browser bar, and updates by itself.`)), i === `open-browser`) {
            let e = n === `ios-inapp`;
            t.append(P(`p`, `in-warn`, `This app's built-in browser can't install games. Open the page in ${e ? `Safari` : `Chrome`} first:`)), cE(t, [[document.createTextNode(`Tap `), lE(`⋯`), document.createTextNode(` or `), lE(`⋮`), document.createTextNode(` in the corner.`)], [document.createTextNode(`Choose `), lE(e ? `Open in Safari` : `Open in Chrome`), document.createTextNode(` (or "Open in browser").`)], `Then tap 📲 INSTALL APP again.`]);
          } else if (i === `ios-guide`) {
            let n = P(`span`, `in-icon`);
            n.innerHTML = sE, cE(t, [[document.createTextNode(`Tap the `), lE(`Share`), document.createTextNode(` button `), n, document.createTextNode(` (at the bottom in Safari, next to the address bar in Chrome).`)], [document.createTextNode(`Scroll down and tap `), lE(`Add to Home Screen`), document.createTextNode(`.`)], [document.createTextNode(`Tap `), lE(`Add`), document.createTextNode(`. PCCE Showdown is now on your home screen.`)]]);
            let r = P(`p`, `in-note`);
            r.textContent = e.canSignIn ? `On iPhone the app starts with its own fresh save. Sign in with Google inside the app to get back the progress saved to your account. Your Aaj ka Mudda streak starts fresh there.` : `On iPhone the app starts with its own fresh save.`, t.append(r);
          } else if (i === `android-guide`) cE(t, [[document.createTextNode(`Open the browser menu: `), lE(`⋮`), document.createTextNode(` at the top right (or `), lE(`≡`), document.createTextNode(` at the bottom).`)], [document.createTextNode(`Tap `), lE(`Install app`), document.createTextNode(` or `), lE(`Add to Home screen`), document.createTextNode(`.`)], [document.createTextNode(`Tap `), lE(`Install`), document.createTextNode(`.`)]]), t.append(P(`p`, `in-note`, `Already installed? Open PCCE Showdown from your home screen.`));else if (i === `prompt`) {
            let e = P(`button`, `in-go`, `📲 INSTALL NOW`);
            e.type = `button`, e.addEventListener(`click`, () => void s()), t.append(e);
          } else t.append(P(`p`, `in-note`, `The game is already installed. Open it from your home screen.`));
        }
      }]
    });
  async function s() {
    let t = rE;
    if (t) {
      rE = null, o.close();
      try {
        await t.prompt();
        let {
          outcome: n
        } = await t.userChoice;
        e.track(`install_prompt`, {
          outcome: n
        });
      } catch {
        e.track(`install_prompt`, {
          outcome: `error`
        });
      }
      c();
    }
  }
  function c() {
    let e = r();
    for (let t of a) t.hidden = e === `hidden`, t.dataset.mode = e, t.setAttribute(`aria-label`, e === `prompt` ? `Install the game as an app` : `How to install the game as an app`);
    o.isOpen() && o.redraw();
  }
  for (let t of a) t.addEventListener(`click`, t => {
    t.stopPropagation(), e.tap();
    let i = r();
    e.track(`install_open`, {
      mode: i,
      platform: n
    }), i === `prompt` ? s() : o.open();
  });
  let l = !1;
  return aE.add(() => {
    c(), iE && !l && (l = !0, e.track(`app_installed`, {
      platform: n
    }), e.toast(`Installed! Open PCCE Showdown from your home screen.`));
  }), nE() && e.track(`app_launch`, {
    mode: `installed`,
    platform: n
  }), c(), {
    panel: o,
    mode: r
  };
}
