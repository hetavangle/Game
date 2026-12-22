/* Recovered game source. Shared bindings follow files.json order. */
function sA(e, t) {
  nA && nA.classList.remove(`hidden`);
  let n = fighterProfiles[e]?.name?.toUpperCase() ?? e.toUpperCase();
  rA && (rA.textContent = `DOWNLOADING ${n}…`);
  let r = Math.min(100, Math.max(0, Math.round(t)));
  iA && (iA.textContent = `${r}%`), aA && (aA.style.width = `${r}%`);
}
function cA(e) {
  nA && nA.classList.remove(`hidden`), rA && (rA.textContent = `${fighterProfiles[e].name} DOWNLOAD FAILED · CHECK YOUR INTERNET`), iA && (iA.textContent = `RETRY`), aA && (aA.style.width = `0%`), window.setTimeout(() => {
    oA || lA();
  }, 3500);
}
function lA() {
  nA && nA.classList.add(`hidden`), aA && (aA.style.width = `0%`), iA && (iA.textContent = `0%`);
}
var uA = {
  melodi: Zn,
  hitler: Qn,
  queen_elizabeth: $n,
  vijay: er
};
function dA(e) {
  let t = uA[e];
  t && J.preloadClips([t]);
}
async function fA(e, t = 4e3) {
  await pA(uA[e], t);
}
async function pA(e, t = 4e3) {
  if (e) {
    J.preloadClips([e]);
    for (let n = performance.now() + t; !J.clipReady(e) && performance.now() < n;) await new Promise(e => window.setTimeout(e, 100));
  }
}
async function mA(e) {
  if (e === `mbapu` && (yu(), J.preloadClips([Xn, Jn])), dA(e), qp(e)) return oA === e && (oA = null, lA()), await _A(e), WA(), Z && cj([e]), Z && Oj(), !0;
  oA = e, sA(e, 0), WA(), Z && Oj();
  let t = await Xp(e, ok, t => {
    oA === e && sA(e, t);
  });
  return t && (await _A(e)), oA === e && (oA = null, lA(), t ? cj([e]) : cA(e)), WA(), Z && Oj(), t;
}
var hA = {};
function gA() {
  for (let e of r) {
    if (!qp(e)) continue;
    let t = $p(fighterProfiles[e]);
    hA[e] = t, uk.add(t.root), $k[e] && t.setFacePhoto($k[e]);
  }
  CA();
}
async function _A(e) {
  if (!(await Zp(e, ok)) || hA[e]) return;
  let t = $p(fighterProfiles[e]);
  hA[e] = t, uk.add(t.root), $k[e] ? t.setFacePhoto($k[e]) : void loadPreviewPortrait(e);
  CA();
}
function vA() {
  return Z ? $.friendPick : zk;
}
var bA = new de(),
  xA = new O();
function SA(e) {
  let t = document.querySelector(`#select .cs-panel`)?.getBoundingClientRect(),
    n = window.innerWidth;
  if (!t || !t.width || !n) return e;
  let r = dk.camera.aspect || n / Math.max(1, window.innerHeight);
  bA.fov = dk.camera.fov, bA.aspect = r, bA.updateProjectionMatrix(), bA.position.set(0, 1.45, 4.1 * Math.max(1, 1.5 / r)), bA.lookAt(0, 1.15, 0), bA.updateMatrixWorld();
  let i = xA.set(1, 1.1, 0).project(bA).x;
  if (!(i > 0) || (e => (e + 1) / 2 * n)(i * e) > t.right + 12) return e;
  let a = n - t.right;
  if (a < 70) return e;
  let o = t.right + a * .5;
  return Math.max(e, (o / n * 2 - 1) / i);
}
window.addEventListener(`resize`, () => {
  Rk === `select` && requestAnimationFrame(() => CA());
});
function CA() {
  // The title has a fixed left/right cast, independent of loaded assets and match picks.
  const onTitle = Rk === `title`;
  const onSelect = Rk === `select`;
  const ids = onTitle ? r.slice(0, 2) : onSelect ? [Y, vA()] : [];
  for (const preview of Object.values(hA)) preview.root.visible = false;
  const spread = onTitle ? 1.6 : onSelect ? SA(N ? 1.4 : 1.2) : 0;
  ids.forEach((id, index) => {
    if (!id || (index === 1 && id === ids[0]) || !qp(id)) return;
    if (!hA[id]) {
      const preview = $p(fighterProfiles[id]);
      hA[id] = preview;
      uk.add(preview.root);
      if ($k[id]) preview.setFacePhoto($k[id]);
    }
    const side = index === 0 ? -1 : 1;
    const preview = hA[id];
    preview.setTransform(side * spread, 0, -side, 0, onTitle ? .7 : .5);
    preview.root.visible = true;
  });
}
var wA = !1;
function TA(e) {
  e !== Rk && at(e), (e === `select` || e === `title` || e === `online` || e === `ranked`) && (Gj(), endChapterRun()), e !== `result` && document.querySelector(`#daily-result`)?.classList.add(`hidden`), e === `select` && Gk?.paintButton(), wA || e !== `select` && e !== `online` && e !== `ranked` && e !== `battle` || (wA = !0, J.preloadVoices(), A(`game_enter`, {
    via: new URLSearchParams(location.search).has(`room`) ? `invite` : `title`
  })), Rk = e, $O(e === `result`), e === `title` && AA(kA.get().kohinoor_claimed), eA.title.classList.toggle(`hidden`, e !== `title`), eA.online.classList.toggle(`hidden`, e !== `online`), tA.root.classList.toggle(`hidden`, e !== `ranked`), document.body.classList.toggle(`ranked-screen`, e === `ranked`), eA.select.classList.toggle(`hidden`, e !== `select`), eA.result.classList.toggle(`hidden`, e !== `result`), document.body.classList.toggle(`in-battle`, e === `battle`), CA(), e !== `battle` && hk.show(!1);
}
pr(location.hash) && history.replaceState(null, ``, location.pathname + location.search);
var EA = ur();
EA.unlocked = !0;
function DA() {
  fr(EA), vf();
}
ku(() => Rk !== `battle` && !document.body.classList.contains(`in-story`));
var OA = !1,
  kA = new rp();
Pf({
  progress: () => ({
    ...EA,
    story: {
      ...kA.get()
    }
  }),
  apply: e => {
    let {
      story: t,
      ...n
    } = e;
    Object.assign(EA, n), EA.unlocked = !0, fr(EA), t && kA.applyRemote(t);
  },
  saveGuest: () => JSON.stringify({
    bapu: {
      ...EA
    },
    story: kA.snapshot()
  }),
  restoreGuest: e => {
    let t = {};
    try {
      t = e ? JSON.parse(e) : {};
    } catch {}
    Object.assign(EA, ur({
      getItem: () => JSON.stringify(t.bapu ?? {}),
      setItem: () => void 0
    })), EA.unlocked = !0, fr(EA), kA.restoreSnapshot(t.story ?? null);
  }
}), kA.remote = {
  push: async () => vf(),
  pull: async () => (await yf())?.story ?? null
};
var AA = ip(eA.title, Td);
AA(kA.get().kohinoor_claimed), kA.onChange = () => {
  AA(kA.get().kohinoor_claimed), Rk === `select` && WA();
}, window.addEventListener(`storage`, () => {
  Object.assign(EA, ur()), EA.unlocked = !0, kA.reload();
});
var jA = isLocalFighter,
  MA = () => r.filter(jA);
function NA(e, t, n, i = r) {
  let a = i.length,
    o = i.indexOf(e);
  o < 0 && (o = 0);
  do o = (o + t + a) % a; while (i[o] === n && a > 1);
  return i[o];
}
var PA = (e, t = !0) => {
  let n = MA(),
    r = n.filter(n => n !== e && (t || n !== `mbapu`));
  return (r.length ? r : n)[Math.floor(Math.random() * (r.length || n.length))];
};
function FA(e) {
  if (!isLocalFighter(e)) return;
  if (Z) {
    if ($.ready || e === $.friendPick) return;
    Y = e, jM();
  } else {
    if (e === zk) {
      let t = Y === e ? so(e) : Y;
      zk = jA(t) ? t : so(e);
    }
    Y = e;
  }
  mA(e);
}
var IA = `p1`,
  LA = q(`#cs-roster`),
  RA = (e, t, n) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.textContent = n), r;
  };
function zA(e) {
  let t = RA(`button`, e === `random` ? `cs-tile random` : Ta(e) ? `cs-tile boss` : `cs-tile`);
  if (t.type = `button`, t.dataset.tile = e, e === `random`) t.style.setProperty(`--accent`, `#ffe3a0`), t.append(RA(`span`, `cs-tile-q`, `?`), RA(`span`, `cs-tile-name`, `RANDOM`));else {
    let n = fighterProfiles[e];
    t.style.setProperty(`--accent`, n.accent);
    const i = RA(`span`, `cs-face`);
    const index = ROSTER_THUMB_INDEX[e] ?? -1;
    if (index >= 0) {
      const thumb = RA(`span`, `cs-roster-thumb`);
      thumb.style.backgroundPosition = `${index % 6 * 20}% ${index >= 6 ? 100 : 0}%`;
      thumb.setAttribute(`aria-hidden`, `true`);
      i.append(thumb);
    } else {
      const img = RA(`img`);
      img.dataset.portrait = e;
      img.src = fighterPortraits[e];
      img.alt = n.name;
      img.draggable = false;
      i.append(img);
    }
     t.append(i, RA(`span`, `cs-tile-name`, n.name)), Ta(e) && t.append(RA(`span`, `cs-lock`, `🔒`), RA(`span`, `cs-badge`)), e === `mbapu` && t.append(RA(`span`, `cs-badge on`, `BOSS`));
  }
  return t.append(RA(`i`, `cs-cur p1`, `1P`), RA(`i`, `cs-cur p2`, `CPU`)), t.addEventListener(`click`, () => ZA(e, t)), t.addEventListener(`dblclick`, () => {
    t.classList.contains(`locked`) || ij();
  }), t;
}
function BA() {
  const row = RA("div", "cs-row ch1");
  const grid = RA("div", "cs-grid");
  for (const id of r) grid.append(zA(id));
  row.append(RA("span", "cs-row-label", "FIGHTERS"), grid);
  LA.replaceChildren(row);
}
BA();
function VA() {
  return Z || !Ta(zk) ? `fight` : zk === kA.nextTarget() || zk === kA.journeyEntry() ? `journey` : !kA.nextTarget() && zk === xa[0] ? `replay` : `fight`;
}
function HA(e, t, n, r) {
  let i = t ? fighterProfiles[t] : null;
  e.style.setProperty(`--accent`, i?.accent ?? `#888`), e.classList.toggle(`active`, r), e.querySelector(`.plate-tag`).textContent = n, e.querySelector(`.plate-name`).textContent = i ? i.name : `CHOOSING…`, e.querySelector(`.plate-party`).textContent = i?.party ?? ``, UA(e, t), e.querySelector(`.plate-desc`).textContent = i?.superDesc ?? ``;
}
function UA(e, t) {
  let n = t ? fighterProfiles[t] : null,
    r = t && e.id === `plate-p1` ? rs(As(t), t) : null;
  e.querySelector(`.plate-super`).textContent = r ? `SUPER · ${n?.superName ?? ``} + ✨ ${r.name}` : n?.superName ? `SUPER · ${n.superName}` : ``, r && dj(r.id);
}
function WA() {
  if (!isLocalFighter(Y)) Y = r[0];
  if (!isLocalFighter(zk) || zk === Y) zk = so(Y);
  let e = vA();
  Z && (IA = `p1`), document.body.classList.toggle(`online`, !!Z), document.body.classList.toggle(`guest`, Z?.role === `guest`), eA.select.classList.toggle(`picking-p2`, !Z && IA === `p2`), document.querySelectorAll(`[data-side]`).forEach(e => {
    let t = e.dataset.side === IA;
    e.classList.toggle(`on`, t), e.setAttribute(`aria-selected`, String(t));
  }), q(`#cs-side-tag`).textContent = Z ? `2P` : `CPU`;
  let t = kA.journeyEntry();
  LA.querySelectorAll(`[data-tile]`).forEach(n => {
    let r = n.dataset.tile;
    if (n.classList.toggle(`p1`, r === Y), n.classList.toggle(`p2`, r === e), n.classList.toggle(`taken`, Z ? r === e : IA === `p2` && r === Y), n.querySelector(`.cs-cur.p2`).textContent = Z ? `2P` : `CPU`, r === `random` || !Ta(r)) return;
    let i = kA.isDefeated(r),
      a = Z ? !kA.canPlayAs(r).ok && r !== e : !kA.canFight(r).ok;
    n.classList.toggle(`locked`, a), n.classList.toggle(`next`, !Z && r === t), n.classList.toggle(`beaten`, !Z && i && r !== t);
    let o = n.querySelector(`.cs-badge`);
    o.textContent = Z ? `` : r === t ? `NEXT` : i ? `✓` : ``, o.classList.toggle(`on`, i || r === t);
  }), GA();
  let n = e && Ta(e) ? Ea[e] : null,
    r = Z ? `2P · ${Yk(`FRIEND`)}${Q ? ` · ${WM(Q.match.opp)}` : ``}${$.friendReady ? ` · READY ✓` : ``}` : e === `mbapu` ? `FINAL BOSS · OPPONENT` : n ? `STAGE ${n.stage} BOSS${n.key ? ` · HOLDS KEY #${n.stage}` : ` · HOLDS THE KOHINOOR`}` : `CPU`;
  HA(q(`#plate-p1`), Y, `1P · ${Td() ?? `YOU`}${Z && $.ready ? ` · READY ✓` : ``}`, IA === `p1`), HA(q(`#plate-p2`), e, r, !Z && IA === `p2`);
  let i = q(`#pick-prompt`);
  i.textContent = Z ? $.ready ? Q ? `WAITING FOR YOUR OPPONENT…` : `WAITING FOR YOUR FRIEND…` : `PICK YOUR FIGHTER` : IA === `p1` ? `PICK YOUR FIGHTER` : `PICK YOUR OPPONENT`;
  let a = q(`#fight-btn`),
    o = VA();
  if (a.classList.toggle(`journey`, o === `journey` || o === `replay`), oA) a.disabled = !0, a.textContent = `DOWNLOADING…`, a.classList.remove(`pulse`), a.classList.remove(`waiting`);else {
    a.disabled = !1;
    let e = t ? Ea[t].stage : 5,
      n = t === xa[0] && kA.keyCount() === 0;
    a.textContent = Z ? $.ready ? $.friendReady ? `STARTING…` : `WAITING…` : `READY` : o === `journey` ? n ? `▶ START JOURNEY` : `▶ CONTINUE · STAGE ${e}` : o === `replay` ? `↺ REPLAY JOURNEY` : `FIGHT!`, a.classList.toggle(`waiting`, !!Z && $.ready), a.classList.toggle(`pulse`, !Z || !$.ready);
  }
  KA(a), YA(), CA(), document.querySelectorAll(`[data-diff]`).forEach(e => {
    e.classList.toggle(`selected`, e.dataset.diff === Bk);
  }), document.querySelectorAll(`[data-stage]`).forEach(e => {
    e.classList.toggle(`selected`, e.dataset.stage === activeStage()), e.setAttribute(`aria-pressed`, String(e.dataset.stage === activeStage()));
  }), fk.stage !== activeStage() && fk.setStage(activeStage()), q(`#stage-sub`).textContent = arenaLabels[activeStage()].subtitle, q(`#vs-line`).textContent = `${fighterProfiles[Y].name} (${Td() ?? `YOU`}) vs ${e ? fighterProfiles[e].name : `…`} (${Z ? Yk(`FRIEND`) : e === `mbapu` || n ? `BOSS` : `CPU`})`, jj?.paintSelect();
}
function GA() {
  q(`#bapu-quest`).classList.add(`hidden`);
}
function KA(e, t = 10) {
  if (e.style.removeProperty(`font-size`), !e.offsetParent) return;
  let n = parseFloat(getComputedStyle(e).fontSize);
  for (; e.scrollWidth > e.clientWidth + 1 && n > t;) --n, e.style.setProperty(`font-size`, `${n}px`, `important`);
}
function qA() {
  let e = navigator.connection;
  return e ? !e.saveData && e.type !== `cellular` && !/2g|3g/.test(e.effectiveType ?? ``) : !N;
}
var JA = 0;
function YA() {
  window.clearTimeout(JA), JA = window.setTimeout(() => {
    if (Rk !== `select` || !qA()) return;
    let e = [Y, zk];
    !Z && mr(EA) && e.push(`mbapu`);
    for (let t of e) Yp(t);
  }, 1500);
}
function XA(e, t) {
  zm(e), J.uiBack(), Rm(t, `lock`, 3e3);
}
function ZA(e, t) {
  if (J.unlock(), Z) {
    if (e !== `random` && Ta(e)) {
      let n = kA.canPlayAs(e);
      if (!n.ok) {
        XA(t, n.message);
        return;
      }
    }
    let n = e === `random` ? PA($.friendPick, !1) : e;
    if (n === $.friendPick) return;
    FA(n), J.uiSelect(), WA();
  } else {
    if (e !== `random` && Ta(e)) {
      let n = kA.canFight(e);
      if (!n.ok) {
        XA(t, n.message);
        return;
      }
      IA === `p1` && !kA.canPlayAs(e).ok && (IA = `p2`);
    }
    if (IA === `p1`) {
      let n = e === `random` ? PA(null, !1) : e;
      if (zk === `melodi` && n !== `modi` && n !== `melodi`) {
        XA(t, ka);
        return;
      }
      FA(n), IA = `p2`;
    } else {
      let t = e === `random` ? PA(Y, !1) : e;
      if (t === Y) return;
      t === `melodi` && Y !== `modi` && (FA(Oa), Rm(Aa, `info`, 3600)), zk = t, IA = `p1`, mA(t);
    }
    J.uiSelect(), WA();
  }
}
document.querySelectorAll(`[data-side]`).forEach(e => e.addEventListener(`click`, () => {
  Z && e.dataset.side === `p2` || (IA = e.dataset.side, J.uiTap(), WA());
}));
var QA = q(`#cs-help`),
  $A = e => {
    QA.classList.toggle(`hidden`, !e), e && q(`#cs-help-close`).focus();
  };
q(`#cs-help-btn`).addEventListener(`click`, () => $A(!0)), q(`#cs-help-close`).addEventListener(`click`, () => $A(!1)), QA.addEventListener(`click`, e => {
  e.target === QA && $A(!1);
}), it();
var ej = null,
  tj = null;
function nj() {
  let e = X;
  if (!e) return {
    score: [0, 0],
    round: 0,
    hpGap: 0
  };
  let t = e.playerSide,
    n = +(t === 0),
    r = t => e.fighters[t].maxHp > 0 ? 100 * Math.max(0, e.fighters[t].hp) / e.fighters[t].maxHp : 0,
    i = e => Math.max(0, Math.min(3, Math.floor(e)));
  return {
    score: [i(e.match.wins[t]), i(e.match.wins[n])],
    round: e.match.round,
    hpGap: Math.round(r(t) - r(n))
  };
}
function rj(e) {
  if (ej === null) return;
  let t = nj();
  A(`match_quit`, {
    how: e,
    duration_sec: ot(ej),
    mode: Q ? `ranked` : Z ? `online` : `cpu`,
    round: t.round,
    rounds_mine: t.score[0],
    rounds_theirs: t.score[1],
    hp_gap: t.hpGap
  }), ej = null;
}
function ij() {
  if (oA) return;
  if (chapterRun) {
    continueChapter();
    return;
  }
  if (Z && !Z.battle && Rk !== `battle`) {
    $.ready = !$.ready, J.uiSelect(), jM(), WA(), IM();
    return;
  }
  if (Wk && !Z) {
    let e = Uk.today();
    if (!e || e.day !== Wk.challenge.day) {
      Zj(), Rm(`📰 A new Aaj ka Mudda is out!`, `info`, 2600), Gk?.panel.open();
      return;
    }
    Bj();
    return;
  }
  let e = VA();
  e === `journey` || e === `replay` ? (J.unlock(), J.uiConfirm(), rM.start({
    replay: e === `replay`
  })) : (!Z && zk === Sa[1] && Y !== Sa[0] && Y !== Sa[1] && (zk = Sa[0], Rm(`Round 1 of 2: beat the Vault Guardian, then the Rani, back to back!`, `info`, 3200)), Bj());
}
var aj = new Map(),
  oj = Promise.resolve();
function sj(e) {
  let t = oj.then(e, e);
  return oj = t.catch(() => void 0), t;
}
function cj(e) {
  let t = DC(e).catch(e => console.warn(`[super] download failed`, e)),
    n = e.filter(e => !aj.has(e));
  if (n.length > 0) {
    let e = t.then(() => sj(() => NC(ok, dk.camera, uk, mk, n))).catch(e => {
      console.warn(`[perf] on-demand prewarm failed`, e);
      for (let e of n) aj.delete(e);
    });
    for (let t of n) aj.set(t, e);
  }
  return Promise.all([t, ...e.map(e => aj.get(e))]).then(() => void 0);
}
var lj = new Set(),
  uj = new Map();
function dj(e) {
  let t = Zo.find(t => t.id === e);
  if (!t) return Promise.resolve(!1);
  if (lj.has(t.id)) return Promise.resolve(!0);
  let n = uj.get(t.id);
  if (!n) {
    let e = Ba[t.char] ?? [];
    J.preloadSfx(e), n = _j(Promise.all([ts(t), pA(t.clip, 6e3), J.sfxDownloaded(e)]), 15e3, [!1, void 0, void 0]).then(async ([e]) => e ? (await sj(() => NC(ok, dk.camera, uk, mk, [t.char], [t])).catch(e => console.warn(`[style] warm-up failed`, e)), lj.add(t.id), !0) : (uj.delete(t.id), !1)), uj.set(t.id, n);
  }
  return n;
}
async function fj(e) {
  return e && (await dj(e)) ? e : null;
}
async function pj(e) {
  let t = e ? rs(e, Y) : null;
  t && !dl() && (A(`style_howto`, {
    style: t.id
  }), await hl({
    style: t.name,
    fighter: fighterProfiles[Y].name,
    touch: N,
    tap: () => J.uiTap()
  }));
}
var mj = !1,
  hj = {
    models: 0,
    warm: 0
  },
  gj = 0;
function _j(e, t, n) {
  return new Promise(r => {
    let i = window.setTimeout(() => r(n), t);
    e.then(e => {
      clearTimeout(i), r(e);
    }, () => {
      clearTimeout(i), r(n);
    });
  });
}
var vj = 45e3,
  yj = 25e3,
  bj = {
    friendCan: !1,
    friendLoaded: !1,
    at: 0,
    until: 0
  },
  xj = 2e4,
  Sj = () => !!$.friendPick && qp(Y) && qp($.friendPick) && !oA,
  Cj = () => !bj.friendCan || $.friendHas === `${$.friendPick}|${Y}`,
  wj = 6e4,
  Tj = {
    since: null,
    timedOut: !1
  },
  Ej = ``,
  Dj = () => `${Sj() ? `${Y}|${$.friendPick}` : ``}/${+!!oA}`;
function Oj() {
  Z && Rk === `select` && Dj() !== Ej && jM(), IM();
}
var kj = q(`#match-wait`);
window.setInterval(() => {
  Aj();
  let e = ``,
    t = !!Z && Rk === `select` && $.ready && $.friendReady;
  t && IM(), t && !Sj() ? e = `Downloading the fighters…` : t && !Cj() ? e = `Waiting for ${Yk(Q ? `your opponent` : `your friend`)} to download the fighters…` : Rk === `battle` && !X && mj && performance.now() - gj > 400 ? e = `Getting ready…` : Rk === `battle` && X?.holdStart && (e = `Waiting for ${Yk(Q ? `your opponent` : `your friend`)}…`), kj.classList.toggle(`hidden`, !e);
  let n = kj.querySelector(`span`);
  n.textContent !== e && (n.textContent = e);
}, 200);
function Aj() {
  let e = X;
  e && Z && e.holdStart && (bj.friendLoaded || e.phase !== `intro` || performance.now() >= bj.until) && (e.holdStart = !1, A(`match_sync`, {
    wait_ms: Math.round(performance.now() - bj.at),
    timed_out: !bj.friendLoaded,
    mode: Q ? `ranked` : `online`
  }));
}
var jj = null,
  Mj = null,
  Nj = Ys(() => Rj()),
  Pj = {
    lalu: `road`,
    nitin: `road`,
    yogi: `road`
  },
  Fj = () => Rk === `select` && !Z && !Q && !rM.active && !Wk && !oA && !mj && !Mj;
async function Ij(e) {
  let t = Zo.find(t => t.id === e && isLocalFighter(t.char) && !So(t.id));
  !t || !Fj() ? t && Rm(`That can't be tried right now. Head back to the fighter select screen first.`, `info`, 3e3) : (Mj = {
    style: t,
    prev: {
      selected: Y,
      opponent: zk,
      difficulty: Bk,
      stage: Vk
    },
    step: `arm`,
    t: 0,
    saw: !1
  }, Y = t.char, zk = so(t.char), Bk = `easy`, fk.setStage(Vk), document.body.classList.add(`style-preview`), Nj.show(t.name), await Bj(), Mj && !X && Rj());
}
function Lj(e) {
  let t = Mj,
    n = X;
  if (t && n) {
    if (n.labHold = !0, t.t += e, t.step === `arm`) {
      if (n.phase !== `fight` || t.t < .6) return;
      n.styles[n.playerSide] = t.style.id, n.triggerSuper(n.playerSide), t.step = `play`, t.t = 0, t.saw = !1;
    } else n.phase === `super` ? (t.saw = !0, t.t = 0) : t.saw ? t.t > .9 && Rj() : t.t > 2 && (t.step = `arm`, t.t = 0);
  }
}
function Rj(e = !0) {
  let t = Mj;
  t && (Mj = null, document.body.classList.remove(`style-preview`), Nj.hide(), {
    selected: Y,
    opponent: zk,
    difficulty: Bk,
    stage: Vk
  } = t.prev, J.setClipPaused(!1), J.setTrack(`background`), X?.dispose(), X = null, eA.pause.classList.add(`hidden`), hk.clearSay(), TA(`select`), WA(), e && jj?.open(t.style.id, `preview`));
}
var zj = !1;
async function Bj(e) {
  if (!(oA || mj)) {
    mj = !0;
    try {
      await Hj(e);
    } finally {
      mj = !1;
    }
  }
}
async function Vj() {
  for (let e = 0; e < 600 && (oA || mj) && Z; e++) await hP(100);
  Z && Rk === `select` && (await Bj());
}
async function Hj(e) {
  if (!isLocalFighter(Y)) Y = r[0];
  if (!isLocalFighter(zk) || zk === Y) zk = so(Y);
  J.unlock(), N && !jt() && Pt(), e || J.uiConfirm(), J.setTrack(`battle`), X?.dispose(), X = null, TA(`battle`), gj = performance.now();
  let t = Z && isLocalFighter($.friendPick) ? $.friendPick : zk,
    n = t === Y ? so(Y) : t,
    r = zj && n === Sa[1];
  zj = !1;
  let i = !Z && !Q ? Wk : null,
    a = i ? AT(i.challenge.twist) : null,
    o = false;
  o && J.preloadClips([Xn]), J.preloadClips([Y, n].flatMap(e => qn[e] ?? [])), !Z && n === `mbapu` && J.preloadClips([Xn, nr, Jn]);
  let s = performance.now(),
    [c, l] = await Promise.all([_j(Zp(Y, ok), vj, !1), _j(Zp(n, ok), vj, !1), ...(o ? [Zp(`mbapu`, ok)] : []), dj(Mj?.style.id)]);
  if (!c || !l) {
    if (X = null, Q) {
      let e = Q;
      Q = null, gw(e.match.id, qM(e, `void`, `left`)), JM(!0);
    } else Z && HM();
    J.setTrack(`background`), TA(`select`), WA(), cA(c ? n : Y);
    return;
  }
  let u = performance.now() - s,
    d = o && qp(`mbapu`),
    f = Mj ? Promise.resolve(Mj.style.id) : Z ? NM(`mine`) : Promise.resolve(As(Y)),
    p = await _j(Promise.all([cj(d ? [Y, n, `mbapu`] : [Y, n]), f.then(fj), Z ? NM(`theirs`).then(fj) : Promise.resolve(null)]), yj, null);
  p || A(`match_load_timeout`, {
    mode: Q ? `ranked` : Z ? `online` : `cpu`
  });
  let [, m, h] = p ?? [void 0, null, null];
  if (hj = {
    models: Math.round(u),
    warm: Math.round(performance.now() - s - u)
  }, Rk !== `battle` || !Z && !Q && !Mj && (await pj(m), Rk !== `battle`)) return;
  if (X = new XD({
    scene: uk,
    cam: dk,
    fx: pk,
    audio: J,
    hud: hk,
    arena: fk,
    input: gk,
    portraits: fighterPortraits,
    faceTextures: $k,
    toScreen: Fk,
    news: _k,
    cine: bk ?? void 0
  }, {
    player: Y,
    opponent: n,
    difficulty: Bk,
    net: Z?.battleNet(),
    bossEntrance: d,
    handover: e,
    twist: a?.fight,
    playerStyle: m,
    opponentStyle: h,
    noIntro: !!Mj,
    noEntry: !!Q
  }), Mj) {
    X.labHold = !0, X.onMatchEnd = () => Rj(), q(`#daily-tag`).hidden = !0, fP(X.fighters.map(e => e.char.id)), bM.classList.add(`hidden`);
    return;
  }
  i && a && (i.tries = Uk.startTry(i.challenge.day), i.result = null, A(`daily_start`, {
    twist: a.id,
    try: i.tries
  }), Rm(`📰 ${a.title}: ${a.rule}`, `info`, 4e3));
  let g = q(`#daily-tag`);
  g.hidden = !a, g.textContent = a ? `📰 ${a.title.toUpperCase()}` : ``, g.title = a?.rule ?? ``, chapterRun && (g.hidden = !1, g.textContent = chapterTag()), Z && (Z.battle = X, Z.send({
    t: `loaded`
  }), bj.at = performance.now(), bj.until = bj.at + xj, X.holdStart = bj.friendCan && !bj.friendLoaded, A(`match_load`, {
    models_ms: hj.models,
    warm_ms: hj.warm,
    mode: Q ? `ranked` : `online`
  })), Q && (Q.phase = `fight`), fP(X.fighters.map(e => e.char.id)), bM.classList.toggle(`hidden`, !Z), rj(`rematch`), ej = performance.now(), A(`match_start`, {
    player: Y,
    opponent: n,
    stage: activeStage(),
    difficulty: Z ? `online` : Bk,
    mode: Q ? `ranked` : Z ? `online` : `cpu`
  }), X.onMatchDecided = e => {
    decideChapterFight(e);
    if (Q && Q.phase === `fight` && X) {
      Q.result = ZM(e, X.match.wins, n), q(`#quit-btn`).textContent = `LEAVE MATCH`;
      let t = Q;
      xM.classList.contains(`hidden`) || window.setTimeout(() => {
        Q === t && Rk === `battle` && gN(`@${t.match.opp.name} left after the match.`);
      }, 0);
      return;
    }
    if (i) {
      i.result = {
        won: e,
        ...Uk.finish(i.challenge.day, e)
      };
      return;
    }
    if (Z || n === `mbapu`) return;
    let t = hr(EA, e);
    DA(), navigator.storage?.persist?.().catch(() => void 0), t && A(`bapu_unlocked`, {
      player: Y
    });
  }, !Z && !Q && Es(Wk ? `daily` : `match`), X.onPlayerParry = () => Ds(`parry`), X.onMatchEnd = (e, t) => {
    t.entrance || Z || Q || Os(e), A(`match_end`, {
      player: t.player,
      winner: t.winner,
      result: e ? `win` : `lose`,
      score: `${t.wins[0]}-${t.wins[1]}`,
      stage: activeStage(),
      difficulty: Z ? `online` : Bk,
      mode: Q ? `ranked` : Z ? `online` : `cpu`,
      duration_sec: ej === null ? 0 : ot(ej)
    }), ej = null;
    let a = Q && !t.entrance ? Q.result ?? ZM(e, t.wins, n) : null;
    if (!t.entrance && !a && vN(e, t, n, Z ? `friend` : `cpu`), Z || (t.boss && (gr(EA, t.boss.seconds, t.boss.damage), DA()), t.boss && A(`bapu_fought`, {
      result: e ? `win` : `lose`,
      seconds: Math.round(t.boss.seconds)
    })), t.entrance) {
      zk = `mbapu`, Bj(t.entrance);
      return;
    }
    if (!Z && e && n === Sa[0] && Y !== Sa[1]) {
      zj = !0, zk = Sa[1], hk.clearSay(), Rm(`Round 2 of 2: the Rani steps in, no rest!`, `info`, 3e3), Bj();
      return;
    }
    let o = !Z && e ? Kj(n) : null;
    if (o) {
      qj(o);
      return;
    }
    r && (zk = Sa[0]), Z && (Z.battle = null), $.ready = !1, $.friendReady = !1, $.rematchNote = ``, bM.classList.add(`hidden`), hk.clearSay(), J.matchJingle(e), J.setTrack(`background`, 3);
    let s = t.winner === Y ? n : Y,
      c = Hh(t.winner, s, t.wins),
      l = e => document.querySelector(e);
    l(`#result-title`).textContent = e ? `YOU WIN!` : `YOU LOSE`, l(`#result-title`).className = e ? `stamp win` : `stamp lose`, Yj(t.boss), l(`#paper-masthead`).textContent = c.masthead, l(`#paper-date`).textContent = `${new Date().toLocaleDateString(`en-IN`, {
      weekday: `long`,
      day: `numeric`,
      month: `long`,
      year: `numeric`
    })} · Price ₹5 · Satire Edition`, l(`#paper-headline`).textContent = c.headline, l(`#paper-sub`).textContent = c.sub, l(`#paper-excuse`).textContent = c.excuse, l(`#paper-photo`).setAttribute(`src`, fighterPortraits[t.winner]), l(`#paper-caption`).textContent = `${fighterProfiles[t.winner].fullName} celebrates outside the Sansad. (Cartoon, not a real photo)`;
    let u = Td(),
      d = Z ? $.friend?.tag ?? null : null;
    l(`#result-sub`).textContent = `${(e ? u : d) ?? fighterProfiles[t.winner].name} WINS! ` + (e ? `${fighterProfiles[Y].name} rules the Sansad!` : `Better luck next election, ${u ?? fighterProfiles[Y].name}.`), Jj(u, d), l(`#select-btn`).textContent = a ? `MAIN MENU` : Z ? `LEAVE ROOM` : `CHARACTER SELECT`, l(`#rematch-btn`).textContent = a ? `⚔️ NEXT MATCH` : Z ? `REMATCH (LOBBY)` : r && !e ? `↻ BACK TO ROUND 1` : `REMATCH`, QM(a), Uj(i, e), chapterRun && paintChapterResult(e), Du(e && !Z), jj?.showResult(Z ? null : Y), TA(`result`);
  };
}
function Uj(e, t) {
  let n = q(`#daily-result`);
  if (n.classList.toggle(`hidden`, !e), !e) return;
  let r = AT(e.challenge.twist),
    i = e.result ?? {
      won: t,
      ...Uk.finish(e.challenge.day, t)
    };
  e.result = i;
  let a = NT(Date.now()) !== e.challenge.day;
  QT(n, {
    won: t,
    firstWin: i.firstWin,
    streak: i.streak,
    best: Uk.best(),
    tries: e.tries,
    title: r.title,
    newDay: a
  }), q(`#rematch-btn`).textContent = a ? `📰 NEW MUDDA` : t ? `▶ PLAY AGAIN` : `↻ TRY AGAIN`, A(`daily_result`, {
    twist: r.id,
    result: t ? `win` : `lose`,
    try: e.tries,
    first_win: i.firstWin,
    streak: i.streak
  });
}
function Wj(e) {
  Z || Q || oA || mj || (Wk = {
    challenge: e,
    prev: Wk?.prev ?? {
      selected: Y,
      opponent: zk,
      difficulty: Bk
    },
    tries: 0,
    result: null
  }, Y = e.player, zk = e.cpu, Bk = AT(e.twist).difficulty, zj = !1, Bj());
}
function Gj() {
  Wk && ({
    selected: Y,
    opponent: zk,
    difficulty: Bk
  } = Wk.prev, Wk = null);
}
function Kj(e) {
  if (!Ta(e)) return null;
  for (let t = xa.indexOf(e) + 1; t < xa.length; t++) {
    let e = xa[t];
    if (e !== Sa[1] && e !== Y) return kA.canFight(e).ok || e === kA.journeyEntry() ? e : null;
  }
  return null;
}
async function qj(e) {
  hk.clearSay(), e === kA.journeyEntry() ? rM.start() : (zk = e, Rm(`Next up: ${fighterProfiles[e].name}!`, `info`, 2600), Bj());
}
function Jj(e, t) {
  let n = q(`#paper-byline`);
  if (n.classList.toggle(`hidden`, !e), !e) return;
  let r = wd()?.avatar,
    i = n.querySelector(`img`);
  i.hidden = !r, r && (i.src = fighterPortraits[r]), n.querySelector(`span`).textContent = t ? `Ringside: ${e} vs ${t}` : `Reported by ${e}`;
}
function Yj(e) {
  let t = q(`#bapu-stats`);
  if (t.classList.toggle(`hidden`, !e), !e) return;
  let n = (e, t) => `<div><b>${e}</b><span>${t}</span></div>`;
  t.innerHTML = n(`${Math.round(e.seconds)}s`, `TIKE RAHE`) + n(`${Math.round(e.damage)}%`, `DAMAGE`) + n(`${EA.bestSeconds}s`, `BEST`);
}
function Xj() {
  Mj ? Rj() : X && Rk === `battle` && (Z ? (q(`#quit-btn`).textContent = Q ? Q.phase === `fight` ? `FORFEIT MATCH` : `LEAVE MATCH` : `LEAVE ROOM`, eA.pause.classList.toggle(`hidden`), J.uiTap()) : (q(`#quit-btn`).textContent = rM.active ? `CHARACTER SELECT / HUB` : `QUIT TO SELECT`, X.paused = !X.paused, J.setClipPaused(X.paused), J.uiTap(), eA.pause.classList.toggle(`hidden`, !X.paused), sM()));
}
function Zj() {
  Mj ? Rj() : Q ? pN() : Z ? HM() : rM.active ? (eA.pause.classList.add(`hidden`), J.uiBack(), rj(`quit`), rM.quit()) : (J.setClipPaused(!1), J.uiBack(), J.setTrack(`background`), rj(`quit`), X?.dispose(), X = null, eA.pause.classList.add(`hidden`), TA(`select`), WA());
}
q(`#plate-p1`).addEventListener(`click`, () => {
  IA = `p1`, J.uiTap(), WA();
}), q(`#plate-p2`).addEventListener(`click`, () => {
  Z || (IA = `p2`, J.uiTap(), WA());
}), document.querySelectorAll(`[data-diff]`).forEach(e => {
  e.addEventListener(`click`, () => {
    Bk = e.dataset.diff, J.uiSelect(), WA();
  });
}), document.querySelectorAll(`[data-stage]`).forEach(e => {
  e.addEventListener(`click`, () => {
    Z || Q || (pickStage(e.dataset.stage), J.uiSelect(), WA());
  });
}), document.querySelector(`#fight-btn`).addEventListener(`click`, ij), document.querySelector(`#cine-skip`).addEventListener(`click`, () => X?.skipCinema());
for (let e of [`#budget-meter`, `#touch-budget`]) document.querySelector(e).addEventListener(`click`, e => {
  e.stopPropagation(), X?.callBudget();
});
document.querySelectorAll(`#hud .meter`).forEach(el => {
  let fire = ev => {
    if (!el.classList.contains(`you`) || !X || X.paused || X.phase !== `fight`) return;
    let f = X.fighters?.[X.playerSide];
    if (!f || f.meter < 100) return;
    ev.stopPropagation(), gk.queueSuper(!1);
  };
  el.addEventListener(`click`, fire), el.addEventListener(`keydown`, ev => {
    (ev.code === `Enter` || ev.code === `Space`) && (ev.preventDefault(), fire(ev));
  });
});
document.querySelector(`#rematch-btn`).addEventListener(`click`, () => Q ? $M(!0) : Z ? LM() : ij()), document.querySelector(`#select-btn`).addEventListener(`click`, Zj), document.querySelector(`#resume-btn`).addEventListener(`click`, Xj), document.querySelector(`#quit-btn`).addEventListener(`click`, Zj), document.querySelector(`#pause-btn`).addEventListener(`click`, Xj), eA.title.addEventListener(`click`, e => {
  e.target.closest(`#online-btn, .site-links`) || (J.unlock(), J.uiConfirm(), J.setTrack(`background`), Pt(), TA(`select`), WA());
});
var Qj = new Set([`kim_jong_un`, `melodi`, `putin`]),
  $j = [`drone`, `heartbeat`, `bell`, `shimmer`, `stamp_slam`, `thunder`, `reverse_beeps`, `snap`],
  eM = new Wm();
function tM() {
  let e = dk.camera.clone();
  e.aspect = 960 / 600, e.updateProjectionMatrix();
  let t = new ae(960, 600, {
      samples: 4,
      colorSpace: Le
    }),
    n = ok.getRenderTarget();
  ok.setRenderTarget(t), ok.render(uk, e);
  let r = new Uint8Array(2304e3);
  ok.readRenderTargetPixels(t, 0, 0, 960, 600, r), ok.setRenderTarget(n), t.dispose();
  let i = document.createElement(`canvas`);
  i.width = 960, i.height = 600;
  let a = i.getContext(`2d`),
    o = a.createImageData(960, 600);
  for (let e = 0; e < 600; e++) o.data.set(r.subarray((599 - e) * 960 * 4, (600 - e) * 960 * 4), e * 960 * 4);
  return a.putImageData(o, 0, 0), i.toDataURL(`image/jpeg`, .86);
}
async function nM(e, t) {
  X?.dispose(), X = null, zk = e, fk.setStage(Vk), J.setTrack(`battle`), J.preloadClips([Y, e].flatMap(e => qn[e] ?? []));
  let [n, r] = await Promise.all([Zp(Y, ok), Zp(e, ok), fA(e)]);
  if (!n || !r || !rM.active) return !1;
  let [, i] = await Promise.all([cj([Y, e]), fj(As(Y))]);
  return !rM.active || (await pj(i), !rM.active) ? !1 : (X = new XD({
    scene: uk,
    cam: dk,
    fx: pk,
    audio: J,
    hud: hk,
    arena: fk,
    input: gk,
    portraits: fighterPortraits,
    faceTextures: $k,
    toScreen: Fk,
    news: _k,
    cine: bk ?? void 0
  }, {
    player: Y,
    opponent: e,
    difficulty: Bk,
    story: {
      callout: Ea[e].callout,
      bestOfThree: Qj.has(e)
    },
    playerStyle: i
  }), fP([Y, e]), rj(`rematch`), ej = performance.now(), A(`story_fight_start`, {
    player: Y,
    boss: e,
    difficulty: Bk
  }), Es(`story`), X.onPlayerParry = () => Ds(`parry`), X.onMatchDecided = e => t.decided(e), X.onMatchEnd = n => {
    n && Ds(`boss:${e}`), Os(n), A(`story_fight_end`, {
      player: Y,
      boss: e,
      result: n ? `win` : `lose`,
      duration_sec: ej === null ? 0 : ot(ej)
    }), ej = null, t.ended(n);
  }, !0);
}
var rM = new Um({
  scene: uk,
  cam: dk,
  audio: J,
  fx: pk,
  arena: fk,
  faceTextures: $k,
  toScreen: Fk,
  player: () => Y,
  setPlayer: e => {
    Y = e;
  },
  prepare: async e => (e.forEach(dA), (await Promise.all(e.map(e => Zp(e, ok)))).every(Boolean)),
  startFight: nM,
  endFight: () => {
    X?.dispose(), X = null, hk.show(!1), eA.pause.classList.add(`hidden`);
  },
  battle: () => X,
  enterStory: () => {
    OA = kA.get().run_done, eA.pause.classList.add(`hidden`), document.body.classList.add(`in-story`), TA(`battle`), hk.show(!1), J.silenceMusic(!0), J.preloadSfx($j), A(`story_start`, {
      player: Y,
      stage: kA.get().current_stage
    });
  },
  toHub: () => {
    document.body.classList.remove(`in-story`), !OA && kA.get().run_done && window.setTimeout(() => void 0, 1800), J.setClipPaused(!1), J.silenceMusic(!1), J.setTrack(`background`);
    let e = kA.journeyEntry();
    e && (zk = e), IA = `p1`, TA(`select`), WA();
  },
  snapshot: tM
}, kA);
function iM(e) {
  let t = Ea[e],
    n = kA.get();
  return t.key ? n.collected_keys.includes(t.key) ? void 0 : `🔑 HOLDS KEY #${t.stage}` : n.run_done ? void 0 : `💎 HOLDS THE KOHINOOR`;
}
function aM() {
  let e = rM.actorRigs(),
    t = X;
  return t && (Rk === `battle` || Rk === `result`) && t.rigs.forEach((n, r) => {
    let i = t.fighters[r].char.id;
    e.push({
      rig: n,
      id: i,
      badge: t.story && r !== t.playerSide && Ta(i) ? iM(i) : void 0
    });
  }), e;
}
var oM = document.querySelector(`#pause-sound-btn`);
function sM() {
  oM.textContent = J.muted ? `SOUND: OFF` : `SOUND: ON`, lM();
}
var cM = document.querySelector(`#pause-music-btn`);
function lM() {
  cM.textContent = J.musicOn ? `MUSIC: ON` : `MUSIC: OFF`;
}
function uM(e) {
  e?.stopPropagation(), J.unlock(), J.setMusicOn(!J.musicOn), J.uiTap(), lM();
}
cM.addEventListener(`click`, uM);
var dM = new LC(),
  fM = document.querySelector(`#pause-gfx-btn`);
fM.textContent = dM.label();
var pM = () => {
  bk && (bk.glowDivisor = vl(N, dM.mode, dM.cooled));
};
pM(), dM.onChange = () => {
  fM.textContent = dM.label(), pM(), dM.mode === `saver` && nP > tP ? uP(tP) : dM.mode === `smooth` && (nP < eP && uP(eP), yk && (yk.enabled = !0));
}, dM.onSample = (e, t) => {
  A(`perf_sustained`, {
    minute: e,
    fps: t,
    cap: dM.fightFps(!!Z),
    mode: dM.mode,
    ratio: nP,
    device: N ? `mobile` : `desktop`,
    gpu: Ek()
  });
}, fM.addEventListener(`click`, e => {
  e.stopPropagation(), dM.cycle(), J.uiTap(), A(`gfx_mode`, {
    mode: dM.mode
  });
});
function mM(e) {
  e.stopPropagation(), J.unlock(), J.toggleMute(), J.uiTap(), sM();
}
oM.addEventListener(`click`, mM), J.onStateChange = sM, sM();
var hM = CT({
  general: [{
    label: `Sound`,
    hint: `Every sound effect and voice`,
    value: () => J.muted ? `OFF` : `ON`,
    on: () => !J.muted,
    change: () => {
      J.unlock(), J.toggleMute(), J.uiTap(), sM();
    }
  }, {
    label: `Music`,
    hint: `Background music only: sound effects stay on`,
    value: () => J.musicOn ? `ON` : `OFF`,
    on: () => J.musicOn,
    change: () => uM()
  }, {
    label: `Chat`,
    hint: `Quick phrases and messages from the other player online`,
    value: () => Ju() ? `ON` : `OFF`,
    on: () => Ju(),
    change: () => {
      Yu(!Ju()), J.uiTap(), EN?.refresh(), A(`chat_setting`, {
        on: Ju()
      });
    }
  }, {
    label: `Graphics`,
    hint: `Battery saver draws 30 frames a second and keeps the phone cool`,
    value: () => dM.label().replace(/^GRAPHICS:\s*/i, ``),
    on: () => !1,
    change: () => {
      dM.cycle(), J.uiTap(), A(`gfx_mode`, {
        mode: dM.mode
      });
    }
  }],
  touch: N,
  tap: () => J.uiTap(),
  track: (e, t) => A(e, t),
  account: {
    signedIn: () => !!af(),
    deleteAccount: () => Mf(`settings`, void 0, `delete`)
  }
});
Gk = ZT(Uk, {
  portrait: e => fighterPortraits[e] ?? ``,
  fighterName: e => fighterProfiles[e]?.name ?? e,
  blocked: () => Z || Q ? `Leave the room first, then play Aaj ka Mudda.` : oA || mj ? `A fighter is still downloading. Try again in a moment.` : null,
  play: e => Wj(e),
  tap: () => J.uiTap(),
  track: (e, t) => A(e, t)
});
{
  let e = e => e === `parry` ? `First parry` : e === `online_win` ? `First ranked win` : e.startsWith(`boss:`) ? `Beat ${fighterProfiles[e.slice(5)]?.name ?? `a boss`}` : `Bonus`;
  ys.onGains(t => {
    (!(jj?.gained(t) ?? !1) || t.some(e => e.kind !== `fight`)) && Rm(Gs(t, e), `gold`, 3800);
  }), jj = ll({
    portrait: e => fighterPortraits[e] ?? ``,
    fighterName: e => fighterProfiles[e]?.name ?? e,
    superName: e => fighterProfiles[e]?.superName ?? ``,
    selected: () => Y,
    locked: e => !kA.isUnlocked(e),
    styleChanged: () => UA(q(`#plate-p1`), Y),
    canWatch: Fj,
    adsAllowed: () => !Z && !Q && Rk !== `battle`,
    watch: e => void Ij(e),
    prepare: dj,
    prepared: e => lj.has(e),
    signIn: () => Mf(`coins`),
    tap: () => J.uiTap(),
    track: (e, t) => A(e, t),
    toast: e => Rm(e, `info`, 3500)
  }), window.addEventListener(`account-change`, () => {
    Ts(), Cs(!0);
  }), ys.onChange(() => {
    Z && Rk === `select` && jM();
  }), document.addEventListener(`visibilitychange`, () => {
    !document.hidden && Rk !== `battle` && Cs();
  });
  let t = Bs() ?? (e => e ? {
    id: e,
    unfinished: !0
  } : null)(Hs());
  Cs(!0).then(() => t ? gM(t.id, t.unfinished) : void 0), window.addEventListener(`pageshow`, e => {
    if (!e.persisted) return;
    let t = Hs();
    t && gM(t, !0);
  });
}
async function gM(e, t) {
  A(`coin_pack_back`, {
    unfinished: t
  });
  let n = await Is(e, t ? 6e3 : 45e3);
  n === `paid` ? (Rm(`Payment confirmed. Your coins are in.`, `gold`, 4500), jj?.packPaid()) : t && (n === `pending` || n === `failed`) ? Rm(`Payment not finished, so no coins were added. If money did leave your account, the coins come in once PayU confirms it.`, `info`, 7e3) : n === `pending` ? Rm(`Your payment is still being confirmed. Your coins will show up here once it is.`, `info`, 6e3) : n === `mismatch` ? Rm(Us, `info`, 9e3) : Rm(`The payment didn't go through, so no coins were added. If money left your account, the bank returns it on its own, usually within a few days.`, `info`, 8e3);
}
uE({
  tap: () => J.uiTap(),
  track: (e, t) => A(e, t),
  toast: e => Rm(e, `info`, 4e3),
  canSignIn: !0
});
var _M = ST({
  portrait: e => fighterPortraits[e] ?? ``,
  fighterName: e => fighterProfiles[e]?.name ?? e,
  ranked: !0,
  profile: () => wd(),
  editProfile: () => Rd(),
  profileOn: !0,
  profileLoading: () => Fd(),
  retryProfile: () => Pd(),
  account: () => af(),
  canSignIn: !0,
  signIn: () => Mf(`profile`),
  signOut: () => Df(),
  tap: () => J.uiTap(),
  track: (e, t) => A(e, t)
}, document.querySelector(`#account-btn`));
of(() => {
  hM.isOpen() && hM.close(), _M.open(`profile`);
}), nf(() => wd() ? `@${wd().username}` : null);
var vM = () => {
  J.unlock();
};
document.addEventListener(`pointerdown`, vM, {
  capture: !0
}), document.addEventListener(`keydown`, vM, {
  capture: !0
}), It(e => {
  e && X && Rk === `battle` && !X.paused && Xj();
}), N && document.addEventListener(`visibilitychange`, () => {
  Z || document.hidden && X && Rk === `battle` && !X.paused && Xj();
}), document.addEventListener(`visibilitychange`, () => Z?.setAway(document.hidden));
function yM(e = Q) {
  e && (document.hidden || navigator.onLine === !1 ? (e.selfGone || (e.selfGoneAt = Date.now()), e.selfGone = !0) : e.selfGone && (e.selfGone = !1, e.selfBackAt = Date.now()));
}
for (let [e, t] of [[document, `visibilitychange`], [window, `offline`], [window, `online`]]) e.addEventListener(t, () => yM());
window.addEventListener(`pagehide`, e => {
  e.persisted || (rj(`closed_tab`), tj !== null && A(`room_leave`, {
    how: `closed_tab`,
    duration_sec: ot(tj)
  })), Q && !e.persisted && _N(), Z && (e.persisted ? Z.setAway(!0) : Z.leave());
}), gk.onKey = e => {
  if (qs() || dT()) return;
  if (chaptersOpen()) {
    e === `Escape` && (J.uiBack(), hideChapters());
    return;
  }
  // Enter on this button opens it; it must not also start a quick match.
  if (e === `Enter` && Rk === `select` && document.activeElement?.id === `chapters-btn`) return;
  e === `KeyN` && (J.toggleMute(), sM()), e === `KeyM` && uM(), e === `KeyB` && X?.callBudget();
  let t = !!document.querySelector(`.support-overlay`) || !!document.activeElement?.closest(`#title-signin, #account-btn`);
  if (Rk === `title` && FN && !t && (e === `Enter` || e === `Space`)) J.unlock(), J.uiConfirm(), J.setTrack(`background`), TA(`select`), WA();else if (Rk === `ranked` && e === `Escape`) q(`#rk-back`).click();else if (Rk === `select` && Z) (e === `ArrowLeft` || e === `KeyA`) && FA(NA(Y, -1, $.friendPick)), (e === `ArrowRight` || e === `KeyD`) && FA(NA(Y, 1, $.friendPick)), WA(), e === `Enter` && ij(), e === `Escape` && HM();else if (Rk === `select` && !QA.classList.contains(`hidden`)) (e === `Escape` || e === `Enter`) && $A(!1);else if (Rk === `select`) {
    let t = `${Y}|${zk}|${Bk}|${Vk}`,
      n = r,
      i = MA();
    (e === `ArrowLeft` || e === `KeyA`) && FA(NA(Y, -1, null, n)), (e === `ArrowRight` || e === `KeyD`) && FA(NA(Y, 1, null, n)), (e === `ArrowUp` || e === `KeyW`) && (zk = NA(zk, -1, Y, i)), (e === `ArrowDown` || e === `KeyS`) && (zk = NA(zk, 1, Y, i)), e === `Digit1` && (Bk = `easy`), e === `Digit2` && (Bk = `normal`), e === `Digit3` && (Bk = `hard`), e === `KeyT` && pickStage(LOCAL_STAGES[(LOCAL_STAGES.indexOf(Vk) + 1) % LOCAL_STAGES.length]), `${Y}|${zk}|${Bk}|${Vk}` !== t && J.uiSelect(), WA(), e === `Enter` && ij();
  } else Rk === `result` ? (e === `Enter` && (Z ? LM() : ij()), e === `Escape` && Zj()) : Rk === `battle` && e === `Escape` && (rM.inCutscene ? rM.skip() : Xj());
};
var bM = q(`#net-badge`),
  xM = q(`#net-away`),
  SM = [`on-home`, `on-hosting`, `on-connecting`, `on-error`];
function CM(e) {
  for (let t of SM) q(`#${t}`).classList.toggle(`hidden`, t !== e);
  TA(`online`);
}
function wM(e, t = `COULDN'T CONNECT`) {
  q(`#on-error-label`).textContent = t, q(`#on-error-text`).textContent = e, CM(`on-error`);
}
var TM = {
    onLobby: e => {
      if (Q && e.mm !== Q.match.id) {
        if (Q.phase === `done`) return;
        DM(`ranked: the other side is not our matched opponent`), mN(`That wasn’t your matched opponent.`, `disconnect`);
      } else $.friendPick = e.pick, bj.friendCan = e.ld === 1, $.friendHas = typeof e.has == `string` ? e.has.slice(0, 80) : null, $.friendBusy = e.dl === 1, MM(e.pick, e.style, e.pass), $.friendReady = e.ready, PM(e.name, e.avatar), Rk === `result` && FM(e.ready), Y === e.pick && (Z?.role === `guest` || e.ready) && (Y = NA(Y, 1, e.pick), $.ready = !1, jM()), mA(e.pick), Rk === `select` && WA(), Oj();
    },
    onStart: e => {
      if (!Z || Z.role !== `guest`) return;
      let t = Array.isArray(e.styles) ? e.styles : [];
      OM.start = [typeof t[0] == `string` ? t[0] : null, typeof t[1] == `string` ? t[1] : null], Y = e.guest, $.friendPick = e.host, fk.setStage(activeStage()), bj.friendLoaded = !1, Vj();
    },
    onLoaded: () => {
      bj.friendLoaded = !0, Aj();
    },
    onAway: e => {
      if (e && Q?.phase === `done` && Rk === `battle`) gN(`@${Q.match.opp.name} left after the match.`);else {
        if (Q) {
          var t;
          let n = Z?.friendIsAway ?? !1;
          n && !Q.oppAway && (Q.oppAwayAt = Date.now()), Q.oppAway = n, e ? Q.oppAway || ((t = Q).linkDownAt ?? (t.linkDownAt = Date.now())) : Q.linkDownAt = null;
        }
        xM.classList.toggle(`hidden`, !e), e || (CN.classList.add(`hidden`), wN.classList.add(`hidden`)), X && Z && (X.paused = e && X.phase !== `ko`, J.setClipPaused(X.paused));
      }
    },
    onChat: e => EN?.receive(e),
    onRematch: () => {
      Q && Q.phase === `done` && (sN(), Rm(`@${Q.match.opp.name} wants a rematch!`, `info`, 3e3, fighterPortraits[Q.match.opp.avatar]));
    },
    onEnd: e => UM($.friend ? e.replace(/your friend/i, $.friend.tag) : e)
  },
  EM = [];
function DM(e) {
  EM.push(`${(performance.now() / 1e3).toFixed(1)}s ${e}`), EM.length > 150 && EM.shift();
}
var OM = {
    mine: null,
    mineKey: ``,
    minePending: !1,
    friendKey: ``,
    friendCheck: null,
    start: null
  },
  kM = () => Z?.role === `guest` ? `guest` : `host`;
function AM() {
  if (!Z) return null;
  let e = As(Y);
  if (!e) return null;
  let t = `${Z.code}|${kM()}|${Y}|${e}`;
  return OM.mineKey === t ? OM.mine : (OM.mineKey = t, OM.mine = null, OM.minePending = !0, Ms(Y, Z.code, kM()).then(e => {
    OM.mineKey === t && (OM.mine = e, OM.minePending = !1, e && dj(e.style), jM(), IM());
  }), null);
}
function jM() {
  if (!Z) return;
  let e = null,
    t = null;
  {
    let n = AM();
    n && ({
      style: e,
      pass: t
    } = n);
  }
  Ej = Dj(), Z.send({
    t: `lobby`,
    pick: Y,
    ready: $.ready,
    stage: Z.role === `host` ? activeStage() : void 0,
    ...Ed(),
    ...(Q ? {
      mm: Q.match.id
    } : {}),
    ...(e ? {
      style: e
    } : {}),
    ...(t ? {
      pass: t
    } : {}),
    ld: 1,
    ...(Sj() ? {
      has: `${Y}|${$.friendPick}`
    } : {}),
    ...(oA ? {
      dl: 1
    } : {})
  });
}
function MM(e, t, n) {
  if (!Z) {
    $.friendStyle = null;
    return;
  }
  let r = typeof n == `string` ? n : ``,
    i = `${r}|${e}`;
  if (i === OM.friendKey) return;
  if (OM.friendKey = i, $.friendStyle = null, !r) {
    OM.friendCheck = null;
    return;
  }
  let a = Ns(r, e, Z.code, kM() === `host` ? `guest` : `host`).then(e => {
    OM.friendKey === i && ($.friendStyle = e, e && dj(e));
  });
  OM.friendCheck = a, a.finally(() => {
    OM.friendCheck === a && (OM.friendCheck = null, IM());
  });
}
async function NM(e) {
  if (!Z) return null;
  let t = OM.start ?? [null, null],
    n = +(Z.role === `guest`);
  if (e === `mine`) {
    let e = OM.mine && OM.mineKey.startsWith(`${Z.code}|${kM()}|${Y}|`) ? OM.mine.style : null;
    return e && t[n] === e ? e : null;
  }
  OM.friendCheck && (await Promise.race([OM.friendCheck, new Promise(e => setTimeout(e, 4e3))]));
  let r = $.friendStyle;
  return r && t[1 - n] === r ? r : null;
}
function PM(e, t) {
  let n = Dd(e, t);
  if (!n) return;
  let r = !$.friend;
  $.friend = n, r && Rm(`${n.tag} joined the room`, `info`, 2600, n.avatar ? fighterPortraits[n.avatar] : void 0);
}
function FM(e) {
  let t = e ? `ready` : `back`;
  if ($.rematchNote === t) return;
  $.rematchNote = t;
  let n = Yk(`Your friend`);
  Rm(e ? `${n} is ready for a rematch!` : `${n} wants a rematch`, `info`, 3200, $.friend?.avatar ? fighterPortraits[$.friend.avatar] : void 0);
}
function IM() {
  if (!Z || Z.role !== `host` || Rk !== `select` || !$.ready || !$.friendReady || !$.friendPick || $.friendPick === Y) return;
  let e = AM()?.style ?? null;
  if (!(OM.friendCheck || OM.minePending)) {
    if (!Sj() || !Cj()) {
      if (Tj.since ?? (Tj.since = performance.now()), performance.now() - Tj.since < wj || oA) return;
      Tj.timedOut || A(`match_files_timeout`, {
        mode: Q ? `ranked` : `online`,
        mine: Sj()
      }), Tj.timedOut = !0;
    }
    Tj.since !== null && A(`match_files_wait`, {
      wait_ms: Math.round(performance.now() - Tj.since),
      mode: Q ? `ranked` : `online`
    }), Tj.since = null, Tj.timedOut = !1, OM.start = [e, $.friendStyle], bj.friendLoaded = !1, Z.send({
      t: `start`,
      host: Y,
      guest: $.friendPick,
      stage: activeStage(),
      styles: OM.start
    }), Bj();
  }
}
function LM() {
  X?.dispose(), X = null, Z && (Z.battle = null), $.ready = !1, xM.classList.add(`hidden`), bM.classList.add(`hidden`), eA.pause.classList.add(`hidden`), J.setTrack(`background`), TA(`select`), jM(), WA();
}
function RM(e) {
  
  Z = e, EN?.reset(), $.ready = !1, $.friendPick = null, $.friendStyle = null, Object.assign(OM, {
    mine: null,
    mineKey: ``,
    minePending: !1,
    friendKey: ``,
    friendCheck: null,
    start: null
  }), $.friendReady = !1, $.friend = null, $.friendHas = null, $.friendBusy = !1, Tj.since = null, J.uiConfirm(), A(`online_connected`, {
    role: e.role
  }), tj = performance.now(), e.linkInfo().then(t => A(`online_link`, {
    kind: t.kind,
    role: e.role
  })), location.search && history.replaceState(null, ``, location.pathname), LM();
}
async function zM() {
  Jk?.abort(), Jk = new AbortController(), CM(`on-connecting`), q(`#on-connecting-text`).textContent = `Creating room…`;
  try {
    let {
      code: e,
      connected: t
    } = await XC.host(TM, Jk.signal, DM);
    q(`#on-room-code`).textContent = e, q(`#on-room-code`).dataset.code = e, CM(`on-hosting`), A(`room_create`), RM(await t);
  } catch (e) {
    if (Jk?.signal.aborted) return;
    wM(e instanceof Error ? e.message : String(e));
  }
}
function BM(e) {
  let t = e?.status;
  if (t === 404) return `not_found`;
  if (t === 409) return `room_full`;
  if (t === 400) return `bad_code`;
  if (t === 429) return `rate_limited`;
  if (t && t >= 500) return `server_error`;
  let n = e instanceof Error ? e.message : String(e);
  return /relay|TURN|connect/i.test(n) ? `webrtc_failed` : /fetch|network|load failed/i.test(n) ? `network` : /timed? ?out/i.test(n) ? `timeout` : `other`;
}
async function VM(e) {
  let t = s(e);
  if (!t) wM(`That room code looks wrong: it should be 4 letters/numbers.`);else {
    CM(`on-connecting`), q(`#on-connecting-text`).textContent = `Joining room ${t}…`, A(`room_join_attempt`, {
      via: new URLSearchParams(location.search).has(`room`) ? `link` : `code`
    });
    try {
      RM(await XC.join(t, TM, DM));
    } catch (e) {
      A(`room_join_failed`, {
        reason: BM(e)
      }), wM(e instanceof Error ? e.message : String(e));
    }
  }
}
function HM() {
  Q ? pN() : (Z?.leave(), UM(null));
}
function UM(e, t) {
  Q && e !== null ? mN(e, /left/i.test(e) ? `left` : `disconnect`) : (Z && DM(`session ended: ${e ?? `left`}`), rj(e ? `connection_ended` : `left_room`), tj !== null && (A(`room_leave`, {
    how: e ? /left/i.test(e) ? `friend_left` : `connection_lost` : `left`,
    duration_sec: ot(tj)
  }), tj = null), Jk?.abort(), Jk = null, Z?.close(), Z = null, X?.dispose(), X = null, xM.classList.add(`hidden`), bM.classList.add(`hidden`), eA.pause.classList.add(`hidden`), J.setClipPaused(!1), J.setTrack(`background`), document.body.classList.remove(`online`, `guest`), e ? wM(e, t ?? (e.startsWith(`Your game was away for too long, so your friend won the fight.`.split(`,`)[0]) ? `YOU LOST` : void 0)) : (TA(`select`), WA()));
}
var WM = e => rw(e.rating, e.rd).label.toUpperCase(),
  GM = (e, t) => {
    let n = Math.max(...t),
      r = Math.min(...t);
    return e ? [n, r] : [r, n];
  };
function KM(e, t) {
  Q = {
    match: t,
    pickUntil: Date.now() + 2e4,
    phase: `pick`,
    oppAway: !1,
    oppAwayAt: 0,
    linkDownAt: null,
    selfGone: !1,
    selfGoneAt: 0,
    selfBackAt: 0
  }, document.body.classList.add(`ranked`), q(`#online-leave`).textContent = `LEAVE`, t.role === `host` && fk.setStage(Vk), RM(e), $.friend = Dd(t.opp.name, t.opp.avatar), jM(), WA();
  let n = ow(t.earlier);
  Rm(`Ranked match vs @${t.opp.name}${n ? ` (${n})` : ``}. Pick your fighter!`, `info`, 3200, fighterPortraits[t.opp.avatar]);
}
setInterval(() => {
  let e = Q,
    t = q(`#rk-pick`);
  if (!e || e.phase !== `pick` || !Z || Rk !== `select`) {
    t.textContent && (t.textContent = ``);
    return;
  }
  let n = e.pickUntil - Date.now(),
    r = Math.max(0, Math.ceil(n / 1e3));
  t.textContent = $.ready ? $.friendReady ? `STARTING…` : `READY · ${r}` : `PICK · ${r}`, t.classList.toggle(`urgent`, r <= 5 && !$.ready), n <= 0 && !$.ready && !oA && ($.friendPick === Y && (Y = NA(Y, 1, $.friendPick)), $.ready = !0, J.uiSelect(), jM(), WA(), IM()), n < -($.friendBusy ? 6e4 : 2e4) && !$.friendReady && mN(`Your opponent didn’t pick in time.`, `left`);
}, 250);
function qM(e, t, n, r = [0, 0]) {
  let i = $.friendPick && $.friendPick !== Y ? $.friendPick : so(Y);
  return {
    outcome: t,
    how: n,
    score: r,
    picks: [Y, i]
  };
}
function JM(e) {
  tj = null, Jk?.abort(), Jk = null, e ? Z?.leave() : Z?.close(), Z = null, X?.dispose(), X = null, xM.classList.add(`hidden`), bM.classList.add(`hidden`), eA.pause.classList.add(`hidden`), J.setClipPaused(!1), document.body.classList.remove(`online`, `guest`, `ranked`), q(`#online-leave`).textContent = `LEAVE ROOM`, q(`#rk-pick`).textContent = ``;
}
function YM(e, t, n) {
  return e.result === `win` ? e.how === `ko` ? `You won by KO against ${t}.` : e.how === `forfeit` ? `${t} left the fight. You win by forfeit!` : `${t}'s game dropped out of the fight. You win!` : e.result === `loss` ? e.how === `ko` ? `${t} won by KO.` : n.how === `disconnect` ? `Your connection dropped and ${t}'s didn't. It counts as a loss.` : n.how === `left` || n.outcome === `win` ? `Your game went to the background first, so ${t} wins. It counts as a loss.` : `${t} won: your game left the fight.` : `The connection to ${t} was lost, and the two games disagree about the result.`;
}
async function XM(e, t, n, r) {
  let i = Mw({
    mode: `ranked`,
    result: t.outcome,
    me: t.picks[0],
    them: t.picks[1],
    score: `${t.score[0]}-${t.score[1]}`,
    opp: {
      name: e.match.opp.name,
      avatar: e.match.opp.avatar
    },
    matchId: e.match.id,
    delta: null,
    rating: null,
    how: t.how
  });
  if (t.outcome === `void` && e.phase === `pick`) {
    gw(e.match.id, t).then(e => e && Nw(i, {
      delta: e.delta,
      rating: e.rating
    })), tA.open(r, n);
    return;
  }
  tA.busy(`Saving the result…`);
  let a = await gw(e.match.id, t);
  if (a && (Nw(i, {
    result: a.result,
    delta: a.delta,
    rating: a.rating,
    how: a.how === `ko` ? void 0 : a.how
  }), A(`ranked_result`, {
    result: a.result,
    how: a.how,
    delta: a.delta
  })), Rk !== `ranked`) return;
  let o = a && a.result !== t.outcome ? YM(a, `@${e.match.opp.name}`, t) : n,
    s = a ? a.result === `void` ? ` No result, no rating change.` : ` ${a.delta > 0 ? `+` : ``}${a.delta} RP.` : t.outcome === `void` ? ` The result shows in Match history.` : ``;
  tA.open(r, o + s);
}
function ZM(e, t, n) {
  let r = Q;
  r.phase = `done`;
  let i = GM(e, t),
    a = {
      outcome: e ? `win` : `loss`,
      how: `ko`,
      score: i,
      picks: [Y, n]
    },
    o = Mw({
      mode: `ranked`,
      result: a.outcome,
      me: Y,
      them: n,
      score: `${i[0]}-${i[1]}`,
      opp: {
        name: r.match.opp.name,
        avatar: r.match.opp.avatar
      },
      matchId: r.match.id,
      delta: null,
      rating: null
    }),
    s = gw(r.match.id, a);
  return s.then(e => {
    e && (Nw(o, {
      result: e.result,
      delta: e.delta,
      rating: e.rating,
      weight: e.weight,
      how: e.how === `ko` ? void 0 : e.how
    }), e.weight > 0 && tA.updateRank(e.rating, e.rd, e.matches, e.result === `win` || e.result !== `loss` && null), A(`ranked_result`, {
      result: e.result,
      how: e.how,
      delta: e.delta
    }));
  }), s;
}
