/* Recovered game source. Shared bindings follow files.json order. */
function QM(e) {
  let t = q(`#rank-result`);
  t.replaceChildren(), t.classList.toggle(`hidden`, !e);
  let n = Q;
  if (!e || !n) {
    aN();
    return;
  }
  let r = n.match.me,
    i = (e, t) => {
      let n = document.createElement(`div`);
      return n.className = e, n.textContent = t, n;
    };
  t.append(i(`rr-rating`, `Saving the result…`)), e.then(e => {
    if (t.classList.contains(`hidden`) || Q !== n) return;
    if (t.replaceChildren(), !e) {
      t.append(i(`rr-rating`, `The result is being saved: see Profile → Match history.`));
      return;
    }
    let a = e.delta,
      o = e.result !== `void` && e.weight === 0;
    t.append(i(`rr-delta ${a > 0 ? `up` : a < 0 ? `down` : `same`}`, e.result === `void` ? `NO RESULT` : o ? `FRIENDLY · NO RP` : `${a > 0 ? `+` : ``}${a} RP`)), t.append(Sw(e.rating, e.rd));
    let s = rw(e.rating, e.rd),
      c = rw(r.rating, r.rd),
      l = e.weight > 0 && e.weight < 1 ? ` · counted ${e.weight === .5 ? `half` : `a quarter`} (repeat match)` : ``;
    t.append(i(`rr-rating`, `${iw(e.rating, e.rd)} RP${l}`));
    let u = ``;
    s.tier === c.tier ? s.label !== c.label && (u = e.rating > r.rating ? `RANK UP!` : `RANK DOWN`) : u = e.rating > r.rating ? `PROMOTED: ${s.tier.name.toUpperCase()}!` : `DEMOTED`, u && t.append(i(`rr-banner`, u)), n.match.me = {
      ...n.match.me,
      rating: e.rating,
      rd: e.rd,
      matches: e.matches
    }, rN(n, e.result === `void` ? n.match.earlier : n.match.earlier + 1);
  });
}
function $M(e) {
  e ? J.uiConfirm() : J.uiBack(), aN(), Q = null, JM(!0), q(`#rank-result`).classList.add(`hidden`), J.setTrack(`background`), e ? tA.open(!0) : (TA(`select`), WA());
}
var eN = 0;
function tN() {
  let e = document.querySelector(`#rematch-ranked`);
  return e || (e = document.createElement(`button`), e.id = `rematch-ranked`, e.type = `button`, e.innerHTML = `<span class="rk-rm-ring"><span class="rk-rm-secs"></span></span><span class="rk-rm-text"><span class="rk-rm-label"></span><span class="rk-rm-note"></span></span>`, document.querySelector(`#result .result-buttons`).prepend(e), e.addEventListener(`click`, () => void cN())), e;
}
function nN(e, t, n = ``) {
  let r = tN();
  r.dataset.state = e, r.disabled = e === `ended` || e === `asked`, r.querySelector(`.rk-rm-label`).textContent = t, r.querySelector(`.rk-rm-note`).textContent = n, r.setAttribute(`aria-label`, n ? `${t}, ${n}` : t);
}
function rN(e, t) {
  if (!Z || Q !== e) return;
  let n = tN(),
    r = ow(t);
  iN = r ? r.replace(/^.*?· /, ``) : ``, n.hidden = !1, document.querySelector(`#result .result-buttons`).classList.add(`ranked-result`), nN(n.dataset.wanted === e.match.id ? `wanted` : `idle`, n.dataset.wanted === e.match.id ? `REMATCH!` : `REMATCH`, n.dataset.wanted === e.match.id ? `@${e.match.opp.name} wants one` : iN);
  let i = Date.now() + ew,
    a = n.querySelector(`.rk-rm-ring`),
    o = n.querySelector(`.rk-rm-secs`);
  clearInterval(eN);
  let s = () => {
    let e = i - Date.now();
    a.style.setProperty(`--left`, String(Math.max(0, e / ew))), o.textContent = String(Math.max(0, Math.ceil(e / 1e3))), e <= 0 && n.dataset.state !== `asked` && oN(`NO REMATCH`), e <= -6e3 && clearInterval(eN);
  };
  s(), eN = window.setInterval(s, 200);
}
var iN = ``;
function aN() {
  clearInterval(eN);
  let e = document.querySelector(`#rematch-ranked`);
  e && (e.hidden = !0, delete e.dataset.wanted), document.querySelector(`#result .result-buttons`)?.classList.remove(`ranked-result`);
}
function oN(e) {
  clearInterval(eN);
  let t = document.querySelector(`#rematch-ranked`);
  t && !t.hidden && nN(`ended`, e.toUpperCase());
}
function sN() {
  let e = Q;
  if (!e || e.phase !== `done`) return;
  let t = tN();
  t.dataset.wanted = e.match.id, !(t.hidden || t.dataset.state === `ended` || t.dataset.state === `asked`) && nN(`wanted`, `REMATCH!`, `@${e.match.opp.name} wants one`);
}
async function cN() {
  let e = Q,
    t = tN();
  if (!e || e.phase !== `done` || !Z || t.hidden || t.dataset.state === `ended` || t.dataset.state === `asked`) return;
  J.uiConfirm(), nN(`asked`, `WAITING…`, `for @${e.match.opp.name}`), Z.send({
    t: `rematch`
  }), A(`ranked_rematch_ask`, {
    earlier: e.match.earlier
  });
  let n = await _w(e.match.id);
  if (Q !== e || !Z) return;
  if (!n || n === `late`) {
    oN(`No rematch`);
    return;
  }
  aN(), A(`ranked_rematch`, {
    earlier: n.earlier
  }), Q = {
    match: {
      id: n.id,
      role: e.match.role,
      opp: n.opp,
      me: {
        ...e.match.me,
        rating: n.me.rating,
        rd: n.me.rd,
        matches: n.me.matches
      },
      earlier: n.earlier
    },
    pickUntil: Date.now() + 2e4,
    phase: `pick`,
    oppAway: !1,
    oppAwayAt: 0,
    linkDownAt: null,
    selfGone: !1,
    selfGoneAt: 0,
    selfBackAt: 0
  }, q(`#rank-result`).classList.add(`hidden`), e.match.role === `host` && fk.setStage(Vk), LM();
  let r = ow(n.earlier);
  Rm(`Rematch vs @${n.opp.name}${r ? ` (${r})` : ``}. Pick your fighter!`, `info`, 3200, fighterPortraits[n.opp.avatar]);
}
var lN = `sansad-showdown:ranked-quits`;
function uN() {
  try {
    let e = JSON.parse(localStorage.getItem(lN) ?? `null`);
    return e && e.day === fo(Date.now()) && typeof e.n == `number` ? e.n : 0;
  } catch {
    return 0;
  }
}
function dN(e) {
  try {
    localStorage.setItem(lN, JSON.stringify({
      day: fo(Date.now()),
      n: Math.max(0, Math.floor(e))
    }));
  } catch {}
}
var fN = e => e >= 6e4 ? `${Math.round(e / 6e4)} minute${Math.round(e / 6e4) === 1 ? `` : `s`}` : `${Math.round(e / 1e3)} seconds`;
async function pN() {
  let e = Q;
  if (!e) return;
  if (e.phase === `done`) {
    $M(!1);
    return;
  }
  let t = `@${e.match.opp.name}`,
    n = e.phase === `fight`;
  if (yM(e), n && e.oppAway && hN(e, `disconnect`).outcome === `win`) {
    Q = null, rj(`left_room`), JM(!0), J.setTrack(`background`), XM(e, qM(e, `win`, `abandon`), `${t} was away and didn't come back: you win.`, !1);
    return;
  }
  let r = fN($C(uN() + 1)),
    i = n && SN !== null ? Math.max(1, Math.ceil((xN - (Date.now() - SN)) / 1e3)) : 0;
  if (!(await Tw(i ? `Stay ${i} more seconds: if ${t} isn't back by then, you win. Leave now and it counts as a loss, and your next ranked search waits ${r}.` : n ? `Leave this ranked fight? It counts as a loss, and your next ranked search waits ${r}.` : `Leave before the fight? You’ll have to wait a minute before searching again.`, n ? `FORFEIT` : `LEAVE`)) || Q !== e) return;
  J.uiBack();
  let a = nj();
  Q = null, rj(`left_room`), JM(!0), J.setTrack(`background`), n && dN(uN() + 1), XM(e, qM(e, n ? `loss` : `void`, n ? `forfeit` : `dodge`, a.score), n ? `You left the fight: it counts as a loss. Your next ranked search waits ${r}.` : `You left before the fight.`, !1);
}
function mN(e, t, n = !1) {
  let r = Q;
  if (!r) return;
  let i = `@${r.match.opp.name}`;
  if (r.phase === `done` && Rk === `battle`) {
    gN(t === `left` ? `${i} left after the match.` : `The connection to ${i} ended after the match.`);
    return;
  }
  if (r.phase === `done`) {
    Z?.close(), Z = null, xM.classList.add(`hidden`), oN(`@${r.match.opp.name} left`);
    return;
  }
  let a = nj();
  if (Q = null, rj(t === `left` ? `friend_left` : `connection_ended`), JM(!1), J.setTrack(`background`), r.phase === `pick`) {
    let n = t === `left` ? `${i} left before the fight.` : e;
    XM(r, qM(r, `void`, `left`), `${n} Searching again…`, !0);
    return;
  }
  yM(r);
  let o = hN(r, t, n);
  if (o.outcome === `win`) {
    let e = o.how === `forfeit` ? `${i} left the fight. You win by forfeit!` : r.oppAway ? `${i}'s game went to the background and didn't come back. You win!` : `${i} didn't come back within ${xN / 1e3} seconds. You win!`;
    XM(r, qM(r, `win`, o.how, a.score), e, !1);
    return;
  }
  if (o.outcome === `loss`) {
    dN(uN() + 1), XM(r, qM(r, `loss`, o.how, a.score), `Your game went offline or to the background and lost ${i}. It counts as a loss.`, !1);
    return;
  }
  let s = o.how === `left` ? `${i} left while your game was in the background.` : `The connection to ${i} was lost.`;
  XM(r, qM(r, `void`, o.how, a.score), s, !1);
}
function hN(e, t, n = !1) {
  return lw({
    kind: t,
    now: Date.now(),
    downAt: e.linkDownAt,
    selfGone: e.selfGone,
    selfGoneAt: e.selfGoneAt,
    selfBackAt: e.selfBackAt,
    oppAway: e.oppAway,
    oppAwayAt: e.oppAwayAt,
    waited: n
  });
}
function gN(e) {
  let t = Q;
  t && (Q = null, ej = null, JM(!1), xM.classList.add(`hidden`), J.setTrack(`background`), tA.busy(`Saving the result…`), (t.result ?? Promise.resolve(null)).then(t => {
    if (Rk !== `ranked`) return;
    let n = t ? t.result === `win` ? ` You won!` : t.result === `loss` ? ` You lost this one.` : `` : ``,
      r = t ? t.result === `void` ? ` No result, no rating change.` : ` ${t.delta > 0 ? `+` : ``}${t.delta} RP.` : ` The result shows in Match history.`;
    tA.open(!1, e + n + r);
  }));
}
function _N() {
  let e = Q;
  if (!e || e.phase === `done`) return;
  let t = e.phase === `fight`;
  t && dN(uN() + 1), gw(e.match.id, qM(e, t ? `loss` : `void`, t ? `forfeit` : `dodge`, nj().score), {
    closing: !0
  });
}
function vN(e, t, n, r) {
  let i = GM(e, t.wins),
    a = $.friend;
  Mw({
    mode: r,
    result: e ? `win` : `loss`,
    me: Y,
    them: n,
    score: `${i[0]}-${i[1]}`,
    ...(r === `friend` && a ? {
      opp: {
        name: a.tag.replace(/^@/, ``),
        avatar: a.avatar ?? n
      }
    } : {}),
    ...(r === `cpu` ? {
      difficulty: Wk ? `Aaj ka Mudda` : Ta(n) || n === `mbapu` ? `boss` : Bk
    } : {})
  });
}
function bN(e) {
  return `${location.origin}${location.pathname}?room=${e}${n.forceRelay ? `&relay=1` : ``}`;
}
q(`#online-btn`).addEventListener(`click`, e => {
  e.stopPropagation(), J.unlock(), J.uiConfirm(), J.setTrack(`background`), N && !jt() && Pt(), CM(`on-home`);
}), q(`#on-host`).addEventListener(`click`, () => void zM()), q(`#on-join-form`).addEventListener(`submit`, e => {
  e.preventDefault(), q(`#on-code`).blur(), VM(q(`#on-code`).value);
}), q(`#on-back`).addEventListener(`click`, () => {
  J.uiBack();
  let e = !q(`#on-hosting`).classList.contains(`hidden`) || !q(`#on-connecting`).classList.contains(`hidden`);
  Jk?.abort(), Jk = null, e || !q(`#on-error`).classList.contains(`hidden`) ? CM(`on-home`) : (TA(`select`), WA());
}), q(`#on-wa`).addEventListener(`click`, () => {
  let e = q(`#on-room-code`).dataset.code ?? ``,
    t = `Fight me in PCCE Showdown! 🥊 Room code ${e}: ${bN(e)}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(t)}`, `_blank`);
}), q(`#on-copy`).addEventListener(`click`, async () => {
  let e = q(`#on-room-code`).dataset.code ?? ``;
  try {
    await navigator.clipboard.writeText(bN(e)), q(`#on-copy`).textContent = `Copied!`;
  } catch {
    q(`#on-copy`).textContent = bN(e);
  }
  setTimeout(() => q(`#on-copy`).textContent = `Copy link`, 2e3);
});
var xN = 15e3,
  SN = null,
  CN = q(`#net-away-count`),
  wN = q(`#net-away-hint`);
window.setInterval(() => {
  let e = X;
  if (e && Z && !e.paused && !xM.classList.contains(`hidden`) && e.phase !== `ko` && (e.paused = !0, J.setClipPaused(!0)), !Z || !e || Rk !== `battle` || e.phase === `matchOver` || e.phase === `done` || xM.classList.contains(`hidden`) || Q && Q.phase !== `fight`) {
    SN = null, CN.classList.add(`hidden`), wN.classList.add(`hidden`);
    return;
  }
  SN ?? (SN = Date.now());
  let t = xN - (Date.now() - SN),
    n = Math.max(0, Math.ceil(t / 1e3)),
    r = Yk(Q ? `your opponent` : `your friend`),
    i = Q ? Q.oppAway : !!Z?.friendIsAway,
    a = xM.querySelector(`.net-away-msg span`),
    o = `Waiting for ${r}…`;
  a.textContent !== o && (a.textContent = o), CN.textContent = String(n), CN.classList.toggle(`urgent`, n <= 5), wN.textContent = i || Q ? `If ${r} isn't back in ${n} s, you win.` : `If the connection doesn't come back in ${n} s, the fight ends.`, CN.classList.remove(`hidden`), wN.classList.remove(`hidden`), t <= 0 && TN(i, r);
}, 200);
function TN(e, t) {
  SN = null, DM(`away timer ran out (${e ? `friend away` : `link down`})`), A(`away_timeout`, {
    mode: Q ? `ranked` : `online`,
    friend_away: e
  }), Q ? mN(e ? `${t} didn't come back in time.` : `The connection to ${t} was lost.`, `disconnect`, !0) : e ? (Z?.leave(`away`), Z = null, UM(`${t.charAt(0).toUpperCase()}${t.slice(1)} didn't come back within ${xN / 1e3} seconds. You win! 🏆`, `YOU WIN`)) : Z?.end(`The connection to your friend was lost.`);
}
q(`#net-away-leave`).addEventListener(`click`, () => {
  J.uiBack(), HM();
}), q(`#online-leave`).addEventListener(`click`, () => {
  J.uiBack(), HM();
}), n.forceRelay = new URLSearchParams(location.search).get(`relay`) === `1`;
var EN = null;
EN = Qu({
  send: e => Z?.send(e),
  active: () => !!Z && (Rk === `select` || Rk === `battle` || Rk === `result`),
  canType: () => !!Z && Rk !== `battle`,
  ranked: () => !!Q,
  inFight: () => Rk === `battle`,
  mySide: () => (Z?.role, `left`),
  friendTag: () => Yk(Q ? `Opponent` : `Friend`),
  tap: () => J.uiTap(),
  track: (e, t) => A(e, t)
}), (() => {
  let accBtn = null,
    chatBtn = null,
    wasActive = !1;
  setInterval(() => {
    if (!EN) return;
    const isActive = !!Z && (Rk === `select` || Rk === `battle` || Rk === `result`);
    if (!isActive && !wasActive) return;
    wasActive = isActive;
    EN.refresh();
    if (!accBtn || !accBtn.isConnected) accBtn = document.querySelector(`#account-btn`);
    if (!chatBtn || !chatBtn.isConnected) chatBtn = document.querySelector(`#chat-btn`);
    const t = isActive && Rk !== `battle` && accBtn && !accBtn.hidden ? accBtn.getBoundingClientRect() : null;
    t && t.width && chatBtn ? EN.placeButton(Math.round(innerWidth - t.left + 8), Math.round(t.top + (t.height - chatBtn.offsetHeight) / 2)) : EN.placeButton(null, null);
  }, 300);
})();
var DN = {
    lan: `same Wi-Fi`,
    direct: `direct`,
    relay: `relay`,
    unknown: `…`
  },
  ON = null;
setInterval(async () => {
  if (!Z) return;
  let e = Z,
    t = e.latency(),
    n = t ? Math.round(t.now) : null;
  if (!ON || ON.session !== e || performance.now() - ON.at > 5e3 || ON.text === `…`) {
    let t = await e.linkInfo().catch(() => null);
    ON = {
      session: e,
      text: t ? DN[t.kind] : `…`,
      at: performance.now()
    };
  }
  if (Z !== e) return;
  let r = ON.text;
  q(`#online-status`).textContent = Q ? `RANKED vs @${Q.match.opp.name} · ${r}${n === null ? `` : ` · ${n} ms`}` : `Room ${Z.code} · ${Z.role === `host` ? `you host` : `you joined`} · ${r}${n === null ? `` : ` · ${n} ms`}`, bM.textContent = n === null ? `…` : `${n} ms`, bM.classList.toggle(`bad`, n !== null && n > 150);
}, 1e3);
var kN = document.querySelector(`#load-fill`),
  AN = 0,
  jN = .05,
  MN = .6;
function NN(e, t) {
  jN = Math.max(jN, e), MN = t;
}
var PN = window.setInterval(() => {
  AN = Math.max(jN, AN + (MN - AN) * .03), kN && (kN.style.transform = `scaleX(${AN})`);
}, 100);
oe.onProgress = (e, t, n) => NN(.05 + t / Math.max(1, n) * .55, .6);
var FN = !1;
Nc();
var IN = YO().then(() => {
  FN = !0, J.unlock();
});
const pendingPreviewPortraits = new Map();
function loadPreviewPortrait(id) {
  if ($k[id]) return Promise.resolve($k[id]);
  if (pendingPreviewPortraits.has(id)) return pendingPreviewPortraits.get(id);
  const url = fighterProfiles[id]?.facePhoto;
  if (!url) return Promise.resolve(null);
  const pending = pp(url).then(texture => {
    if (texture) { $k[id] = texture; hA[id]?.setFacePhoto(texture); }
    return texture;
  }).finally(() => pendingPreviewPortraits.delete(id));
  pendingPreviewPortraits.set(id,pending);
  return pending;
}
async function LN() {
  let e = [Y, zk].filter(e => r.includes(e));
  // Portrait and body geometry are independent requests; start them together.
  void Promise.all(e.map(loadPreviewPortrait));
  // The stage and menus don't require fully downloaded fighters.
  // Previews populate as each shared model request finishes.
  for (const id of e) void Xp(id,ok).then(ready => {
    if (!ready) return;
    CA();
    if (Rk === `select`) WA();
  }).catch(error => console.warn(`[models] startup preview failed`, error));
  J.preloadCommon(); J.setTrack(`intro`); J.unlock(); NN(.62, .72);
  for (let e of r) fighterPortraits[e] || (fighterPortraits[e] = `${Xk}faces/${e}.webp${Zk}`);
  NN(.72, .97);
  const warmInitialMatch = () => cj(e).catch(error => console.warn(`[perf] prewarm failed`, error));
  let n = new URLSearchParams(location.search).get(`room`);
  for (let e of xa) if (!Ea[e].facePhoto && qp(e)) try {
    fighterPortraits[e] = Lk(e, void 0);
  } catch (t) {
    console.warn(`[portrait]`, e, t);
  }
  NN(1, 1), AN = 1, kN && (kN.style.transform = `scaleX(1)`), window.clearInterval(PN), eA.loading.classList.add(`hidden`);
  document.querySelectorAll(`[data-portrait]`).forEach(e => {
    let t = e.dataset.portrait;
    fighterPortraits[t] && (e.src = fighterPortraits[t], e.alt = fighterProfiles[t]?.name ?? t);
  }), A(`game_loaded`, {
    load_sec: Math.round(performance.now() / 100) / 10,
    device: N ? `mobile` : `desktop`
  });
  n || (await IN), window.addEventListener(`profile-change`, () => {
    Z && jM(), Rk === `select` && WA(), AA(kA.get().kohinoor_claimed);
  }), zd(e => fighterPortraits[e] ?? ``, () => {
    let e = af();
    return e && e !== `Player` ? e : null;
  });
  TA(`title`);
  if (n) {
    await IN;
    q(`#on-code`).value = n.toUpperCase();
    void VM(n);
  } else {
    // Shader warm-up is shared with the fight preflight but should not block the menu.
    const onIdle = () => { if (!document.hidden && (Rk === `title` || Rk === `select`)) void warmInitialMatch(); };
    if (typeof requestIdleCallback === `function`) requestIdleCallback(onIdle,{timeout:1500});
    else setTimeout(onIdle,600);
  }
}
IN.then(() => LN());
if (`serviceWorker` in navigator) {
  const register = () => { navigator.serviceWorker.register(`${Xk}sw.js?b=20261217a-deepam-1-books-shade-1-eclipse2-hair1-hetav-v1413-kenneth-v1424-tx2-supers5-pose1-abhishek-v1435-creamko-fit2-aryan-v1443-tushar-v1454-pcce-fefe174528-softglow1-dwayne-v1520-fit2-dhruv_singer-v1524-mic2-source-__ENGINE_REV__`).catch(e => console.warn(`[sw]`, e)); };
  // The React entry imports the engine dynamically; load may already have fired.
  if (document.readyState === `complete`) register();
  else window.addEventListener(`load`, register, {once:true});
}
var RN = new Te();
RN.connect(document);
var zN = 0,
  BN = new O(),
  VN = new O();
function HN(e) {
  zN += e, Object.keys(hA).forEach((t, n) => {
    let r = hA[t];
    if (!r || !r.root.visible) return;
    let i = Rk === `select` && t === Y;
    r.blendTo(i ? ql(zN, t) : nu(zN + n * 1.9, t), 6, e), r.wear?.update(e);
    if (t === "kenneth") KennethFinishRig(r);
  });
  let t = Math.sin(zN * .25) * (Rk === `select` ? .12 : .3),
    n = 4.1 * Math.max(1, 1.5 / dk.camera.aspect);
  BN.set(0, 1.15, 0), VN.set(0 + Math.sin(t) * n, 1.45, Math.cos(t) * n), dk.set(VN, BN, 2.5, 40), fk.update(zN, e), pk.update(e, dk.camera), dk.update(e);
}
function UN(e) {
  zN += e, fk.update(zN, e), pk.update(e, dk.camera), dk.update(e);
}
var WN = 0,
  GN = 0,
  KN = performance.now();
for (let e of [`pointerdown`, `keydown`, `touchstart`, `wheel`]) window.addEventListener(e, () => KN = performance.now(), {
  capture: !0,
  passive: !0
});
var qN = 1e4,
  JN = `#legal, .support-overlay, .cs-help:not(.hidden), .st-modal, .st-banner`,
  YN = !1,
  XN = 0;
function ZN(e, t) {
  return e > XN && (XN = e + 250, YN = !eA.loading.classList.contains(`hidden`) || !!document.querySelector(JN)), X?.paused || YN ? 100 : t ? 1e3 / dM.fightFps(!!Z) : 1e3 / ((Rk === `title` || Rk === `select`) && e - KN > qN ? 20 : 30);
}
function QN() {
  vk ? vk.render() : ok.render(uk, dk.camera);
}
function $N(e) {
  requestAnimationFrame($N);
  let t = ZN(e, Rk === `battle` || Rk === `result` && !!X);
  if (e < WN - 1) return;
  WN = Math.max(WN + t, e - t);
  let n = document.hidden || (N && jt());
  if (!n && Ak && (Mk || !N || e - jk > 200) && Pk(), ck.isContextLost()) return;
  RN.update();
  const elapsed = RN.getDelta();
  let r = Math.min(.05, elapsed);
  Rk === `battle` || Rk === `result` && X ? (X ? X.update(r) : UN(r), Mj && Lj(r)) : HN(r), rM.update(r), pP?.update(r);
  let i = Rk === `battle` && !!X && !X.paused && X.phase === `fight`;
  dM.tick(r, i, !i, !!Z), eM.update(aM(), dk.camera), mk.balance(), bk?.update(r), !n && (bk?.busy ? bk.render(dk.camera, QN) : QN(), ak && ((rk.width !== ik.width || rk.height !== ik.height) && (rk.width = ik.width, rk.height = ik.height), ak.drawImage(ik, 0, 0)), e > GN && (GN = e + 700, Dk()), dP(elapsed));
}
var eP = Math.min(window.devicePixelRatio, N ? sk : 2),
  tP = Math.min(N ? .85 : .75, eP),
  nP = eP,
  rP = 0,
  iP = 0,
  aP = 0,
  oP = 0,
  sP = 0,
  cP = 0,
  lP = !1;
if (dM.mode === `saver`) { nP = tP; ok.setPixelRatio(nP); vk?.setPixelRatio(nP); }
function uP(e) {
  if (Math.abs(nP-e)<.01) return;
  nP = e, cP++, sP = performance.now(), ok.setPixelRatio(e), vk?.setPixelRatio(e);
}
function dP(e) {
  if (Rk !== `battle` || X?.paused || X?.phase !== `fight` || !Number.isFinite(e) || e <= 0) {
    rP = 0, iP = 0;
    return;
  }
  if (rP += Math.min(e,.25), iP++, rP < 4) return;
  let t = iP / rP;
  rP = 0, iP = 0;
  let n = performance.now() - sP;
  if (!lP && dM.wantsLowerRes()) {
    lP = !0, nP > tP && uP(Math.max(tP, nP - .25));
    return;
  }
  let r = dM.fightFps(!!Z);
  if (t < r * .75) {
    if (oP = 0, ++aP < 2 || n < 1e4) return;
    aP = 0, nP > tP ? uP(Math.max(tP, nP - .25)) : yk && yk.enabled && t < 32 && dM.mode !== `smooth` && (yk.enabled = !1);
  } else aP = 0, oP = t >= r - 2 ? oP + 4 : 0, oP >= 60 && nP < eP && n > 6e4 && !lP && dM.mode !== `saver` && (oP = 0, yk && !yk.enabled ? (yk.enabled = !0, sP = performance.now()) : uP(Math.min(eP, nP + .25)));
}
function fP(e) {
  if (!N) return;
  let t = new Set(e.flatMap(e => [...Qp(e)]));
  for (let n of r) if (!e.includes(n)) for (let e of Qp(n)) t.has(e) || e.dispose();
}
if (new URLSearchParams(location.search).has(`debug`)) {
  let e = document.createElement(`div`);
  e.style.cssText = `position:fixed;left:4px;top:4px;z-index:99999;font:11px monospace;color:#0f0;background:rgba(0,0,0,.6);padding:3px 6px;pointer-events:none;white-space:pre`, document.body.appendChild(e);
  let t = 0,
    n = performance.now(),
    r = () => {
      t++, requestAnimationFrame(r);
    };
  requestAnimationFrame(r), window.setInterval(() => {
    let r = performance.now(),
      i = t * 1e3 / (r - n);
    t = 0, n = r;
    let a = ok.info.memory,
      o = performance.memory?.usedJSHeapSize;
    e.textContent = `raf ${i.toFixed(0)} | draws ${ok.info.render.calls}\nratio ${nP} | changes ${cP} | bloom ${yk?.enabled ? `on` : `off`}\ngfx ${dM.mode}${dM.cooled ? ` (cool)` : ``} | ${dM.fightFps(!!Z)} fps cap | fight ${Math.round(dM.fightTime)}s\ntex ${a.textures} | geo ${a.geometries}${o ? ` | heap ${(o / 1048576).toFixed(0)}MB` : ``}\nsize ${Ok}x${kk} | ctx lost ${lk}`;
  }, 500);
}
requestAnimationFrame($N), [`localhost`, `127.0.0.1`].includes(location.hostname) && (window.__game = {
  signIn: Tf,
  signOut: Ef,
  storyNow: () => kA.get(),
  get battle() {
    return X;
  },
  get bapu() {
    return EA;
  },
  get audio() {
    return J;
  },
  get renderer() {
    return ok;
  },
  get cine() {
    return bk;
  },
  get online() {
    return Z;
  },
  get lobby() {
    return {
      friendPick: $.friendPick,
      friendStyle: $.friendStyle,
      start: OM.start,
      mine: OM.mine?.style ?? null
    };
  },
  stylesReady: () => [...lj],
  get ranked() {
    return Q;
  },
  rankedScreen: tA,
  get netLog() {
    return EM;
  },
  get story() {
    return rM;
  },
  get storyProgress() {
    return kA;
  },
  daily: Uk,
  get dailyRun() {
    return Wk;
  },
  menuPreviews: () => Object.entries(hA)
    .filter(([, preview]) => preview.root.visible)
    .map(([id, preview]) => ({id, x: preview.root.position.x})),
  get picks() {
    return {
      selected: Y,
      opponent: zk,
      difficulty: Bk
    };
  },
  get launch() {
    return {
      screen: Rk,
      launching: mj,
      download: oA,
      stage: Vk,
      load: hj
    };
  },
  renderPortrait(e, t = 1) {
    return Lk(e, $k[e], t);
  },
  ensureCharacterModel(e) {
    return Zp(e, ok);
  },
  start(e, t = `normal`, n = Vk, r) {
    pickStage(n), FA(e), r && r !== e && (zk = r), Bk = t, fk.setStage(Vk), ij();
  }
});
var pP = null;
function mP(e = location.hostname) {
  return e === `localhost` || e === `127.0.0.1` || e === `[::1]` || e.endsWith(`.local`) || /^192\.168\./.test(e) || /^10\./.test(e) || /^172\.(1[6-9]|2\d|3[01])\./.test(e);
}
var hP = e => new Promise(t => window.setTimeout(t, e));
async function gP(e, t, n) {
  for (let e = 0; e < 300 && (mj || oA); e++) await hP(100);
  rM.active && rM.quit(), eA.pause.classList.add(`hidden`), Y = e, zk = t, Bk = `easy`, fk.setStage(Vk), await Bj();
}
function _P(e) {
  Z || (rM.active && rM.quit(), X?.dispose(), X = null, eA.pause.classList.add(`hidden`), Y = `modi`, rM.start({
    replay: e
  }));
}
mP() && Xo(async () => {
  let {
    TestLab: e
  } = await import(`./testLab-wbL9jzzc.js`);
  return {
    TestLab: e
  };
}, __vite__mapDeps([19, 20, 2])).then(({
  TestLab: e
}) => {
  pP = new e({
    battle: () => X,
    story: rM,
    progress: kA,
    online: () => !!Z,
    versus: gP,
    clipReady: pA,
    styleReady: e => dj(e).then(() => void 0),
    startStory: _P,
    exit: Zj
  });
});
export { xa as C, j as D, Ct as E, fighterProfiles as S, Ta as T, F as _, Rm as a, ss as b, L as c, Xl as d, B as f, Kl as g, V as h, Xg as i, z as l, Ul as m, Xv as n, Up as o, I as p, W as r, ou as s, Gv as t, R as u, Al as v, Ea as w, os as x, Zo as y };
