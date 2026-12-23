/* Recovered game source. Shared bindings follow files.json order. */
function oo() {
  return Da(e => ({
    id: e.id,
    name: e.nameplate,
    fullName: e.fullName,
    party: e.party,
    accent: e.accent,
    look: {
      ...io,
      scale: e.scale
    },
    walkFwd: e.fighter?.walkFwd ?? 2.2,
    walkBack: e.fighter?.walkBack ?? 1.7,
    jumpV: e.fighter?.jumpV ?? 7.6,
    jumpVx: e.fighter?.jumpVx ?? 2.5,
    damageMul: e.fighter?.damageMul ?? 1,
    fightClips: !0,
    moveNames: e.moveNames,
    superName: e.superName,
    superDesc: e.superDesc,
    introLine: e.introLine,
    winLine: e.winLine,
    facePhoto: e.facePhoto ?? `faces/modi.webp?v=20261101_smooth`,
    modelHeight: e.scale,
    dance: e.dance
  }));
}
var so = nextLocalFighter,
  co = {
    name: `Coins`,
    one: `coin`,
    icon: `🪙`
  },
  lo = 198e5,
  uo = 864e5,
  fo = e => Math.floor((e + lo) / uo),
  po = {
    fightWon: 5,
    fightLost: 1,
    daily: 20,
    rankedWon: 10,
    rankedLost: 2,
    rankUp: 50,
    milestone: 50,
    ad: 20
  },
  mo = [5, 5, 10, 10, 15, 15, 40],
  ho = [`match`, `daily`, `story`],
  go = [`kim_jong_un`, `melodi`, `putin`, `hitler`, `queen_elizabeth`];
[...go.map(e => `boss:${e}`)], {
  ...Object.fromEntries(go.map(e => [`boss:${e}`, [`story`]]))
};
var _o = {
    style: 1500,
    bossStyle: 2500
  },
  vo = {
    modi_thali: _o.style,
    rahul_khatakhat: _o.style,
    didi_khela: _o.style,
    trump_visa: _o.style,
    yogi_naam: _o.style,
    nitin_toll: _o.style,
    ravi_dhishoom: _o.style,
    lalu_samosa: _o.style,
    mbapu_bandar: _o.style,
    amit_chronology: _o.style,
    dhruv_bell: _o.style,
    kim_rocket: _o.bossStyle,
    melodi_vesuvio: _o.bossStyle,
    putin_frozen: _o.bossStyle,
    hitler_safe: _o.bossStyle,
    queen_salute: _o.bossStyle
  },
  yo = {
    modi_thali: `modi`,
    rahul_khatakhat: `rahul`,
    didi_khela: `didi`,
    trump_visa: `trump`,
    yogi_naam: `yogi`,
    nitin_toll: `nitin`,
    ravi_dhishoom: `ravi`,
    lalu_samosa: `lalu`,
    mbapu_bandar: `mbapu`,
    amit_chronology: `amit`,
    dhruv_bell: `dhruv`,
    kim_rocket: `kim_jong_un`,
    melodi_vesuvio: `melodi`,
    putin_frozen: `putin`,
    hitler_safe: `hitler`,
    queen_salute: `queen_elizabeth`
  },
  bo = Object.keys(yo),
  xo = [`dhruv_bell`],
  So = e => xo.includes(e);
function Co(e, t, n) {
  if (Object.hasOwn(n, e)) {
    let r = n[e];
    return r && yo[r] === e && t.includes(r) && !So(r) ? r : null;
  }
  return bo.find(n => yo[n] === e && t.includes(n) && !So(n)) ?? null;
}
var wo = [{
    id: `t11`,
    rupees: 11,
    coins: 500,
    topup: !0
  }, {
    id: `p31`,
    rupees: 31,
    coins: 1500
  }, {
    id: `p79`,
    rupees: 79,
    coins: 4200
  }, {
    id: `p159`,
    rupees: 159,
    coins: 9e3
  }],
  To = wo.filter(e => !e.topup),
  Eo = `/api/pay`;
async function Do(e, t, n, r = ``) {
  let i = await fetch(`${Eo}?action=${e}${r}`, {
      method: t,
      credentials: `same-origin`,
      headers: n === void 0 ? void 0 : {
        "Content-Type": `application/json`
      },
      body: n === void 0 ? void 0 : JSON.stringify(n),
      signal: AbortSignal.timeout(1e4)
    }),
    a = await i.json().catch(() => ({}));
  return {
    status: i.status,
    data: a
  };
}
function Oo(e, t) {
  let n = document.createElement(`form`);
  n.method = `POST`, n.action = e, n.style.display = `none`;
  for (let [e, r] of Object.entries(t)) {
    let t = document.createElement(`input`);
    t.type = `hidden`, t.name = e, t.value = r, n.append(t);
  }
  document.body.append(n), n.submit();
}
async function ko(e, t) {
  await Do(`mock-pay`, `POST`, {
    order: e,
    outcome: t
  }).catch(() => null);
}
var Ao = `/assets/modi_thali-DfTeSSXX.mp3`,
  jo = `/assets/rahul_khatakhat-wNoxe_SE.mp3`,
  Mo = `/assets/didi_khela-BsadBjtv.mp3`,
  No = `/assets/trump_visa-CM-4Jkgt.mp3`,
  Po = `/assets/ravi_dhishoom-Co75asEo.mp3`,
  Fo = `/assets/lalu_samosa-Bhep8DLv.mp3`,
  Io = `/assets/mbapu_bandar-BhlK3dpP.mp3`,
  Lo = `/assets/amit_chronology-DM7JyNyC.mp3`,
  Ro = `/assets/yogi_naam-HXsHXatv.mp3`,
  zo = `/assets/nitin_toll-BhnDTLr-.mp3`,
  Bo = `/assets/melodi_vesuvio-k7lWaYbZ.mp3`,
  Vo = `/assets/kim_rocket-BVOClDzV.mp3`,
  Ho = `/assets/putin_frozen-_bIVFKMx.mp3`,
  Uo = `/assets/hitler_safe-BIPghxQd.mp3`,
  Wo = `/assets/queen_salute-C8_xuaYO.mp3`,
  Go = `modulepreload`,
  Ko = function (e) {
    return `/` + e;
  },
  qo = {},
  Jo = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  Yo = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(() => {
      e[t] = void 0;
    }, n => {
      throw e[t] = void 0, n;
    });
    return e[t] = i, i;
  },
  Xo = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
          status: `fulfilled`,
          value: e
        }), e => ({
          status: `rejected`,
          reason: e
        }))));
      }
      function s(e) {
        return import.meta.resolve ? new URL(import.meta.resolve(e)) : new URL(e, import.meta.url);
      }
      r = o(t.map(t => {
        t = Ko(t, n);
        let r = s(t),
          i = Jo(r);
        return Yo(qo, r.href, () => {
          if (e === void 0) {
            e = {
              all: new Set(),
              styles: new Set()
            };
            let t = document.getElementsByTagName(`link`);
            for (let n = t.length - 1; n >= 0; n--) {
              let r = t[n];
              e.all.add(r.href), r.rel === `stylesheet` && e.styles.add(r.href);
            }
          }
          if ((i ? e.styles : e.all).has(r.href)) return;
          let t = document.createElement(`link`);
          if (t.rel = i ? `stylesheet` : Go, i || (t.as = `script`), t.crossOrigin = ``, t.href = r.href, a && t.setAttribute(`nonce`, a), document.head.appendChild(t), i) return new Promise((e, n) => {
            t.addEventListener(`load`, e), t.addEventListener(`error`, () => n(Error(`Unable to preload CSS for ${r}`)));
          });
        });
      }).filter(e => e !== void 0));
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, {
        cancelable: !0
      });
      if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e;
    }
    return r.then(t => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  Zo = [{
    id: `modi_thali`,
    char: `modi`,
    name: `THALI BAJAO`,
    desc: `The whole stadium bangs steel thalis, a giant thali goes TANNNNG, and the hall lights up with diyas at 9.`,
    load: () => Xo(() => import(`./thali-B8snrXV_.js`).then(e => e.ModiThaliSuper), __vite__mapDeps([0, 1, 2])),
    clip: Ao
  }, {
    id: `rahul_khatakhat`,
    char: `rahul`,
    name: `KHATA-KHAT`,
    desc: `He throws his phone, it sucks the opponent into the screen and pays them out of a second phone across the stage, khata-khat.`,
    load: () => Xo(() => import(`./khataKhat-CQ4F-5g6.js`).then(e => e.RahulKhataKhatSuper), __vite__mapDeps([3, 1, 2, 4])),
    clip: jo
  }, {
    id: `didi_khela`,
    char: `didi`,
    name: `KHELA HOBE`,
    desc: `She keeps the ball up, then a flaming shot carries the opponent into the net. It stretches, and snaps them back. GOOOAL!`,
    load: () => Xo(() => import(`./khelaHobe-DuQ4I4H_.js`).then(e => e.DidiKhelaSuper), __vite__mapDeps([5, 1, 2, 4])),
    clip: Mo
  }, {
    id: `trump_visa`,
    char: `trump`,
    name: `VISA REJECTED`,
    desc: `REJECTED. The visa form folds itself round the opponent into a paper plane and flies them out of the country.`,
    load: () => Xo(() => import(`./visaRejected-BMRSNSvq.js`).then(e => e.TrumpVisaSuper), __vite__mapDeps([6, 1, 2, 4])),
    clip: No
  }, {
    id: `yogi_naam`,
    char: `yogi`,
    name: `NAAM BADLO`,
    desc: `A storm rips the opponent's name off the signboard, spins them up inside the letters, and a new board comes up when they land.`,
    load: () => Xo(() => import(`./naamBadlo-7yY1XCkq.js`).then(e => e.YogiNaamSuper), __vite__mapDeps([7, 1, 2, 4])),
    clip: Ro
  }, {
    id: `nitin_toll`,
    char: `nitin`,
    name: `TOLL NAKA`,
    desc: `Low balance? The road opens. The opponent falls past pipes and potholes, bursts a water main and comes back up on the fountain.`,
    load: () => Xo(() => import(`./tollNaka-DyKdptrD.js`).then(e => e.NitinTollSuper), __vite__mapDeps([8, 1, 2, 4])),
    clip: zo
  }, {
    id: `ravi_dhishoom`,
    char: `ravi`,
    name: `LIGHTS CAMERA DHISHOOM`,
    desc: `Lights, clapper, action: one filmi punch sends the opponent once round the Earth and back in from the other side.`,
    load: () => Xo(() => import(`./dhishoom-DUU_mbO7.js`).then(e => e.RaviDhishoomSuper), __vite__mapDeps([9, 1, 2, 4])),
    clip: Po
  }, {
    id: `lalu_samosa`,
    char: `lalu`,
    name: `SAMOSE MEIN AALOO`,
    desc: `He folds the opponent into a samosa, fries it in a kadhai the size of a tempo, and it bursts. Aaloo everywhere.`,
    load: () => Xo(() => import(`./samosa-C0sI-McJ.js`).then(e => e.LaluSamosaSuper), __vite__mapDeps([10, 1, 2, 4])),
    clip: Fo
  }, {
    id: `mbapu_bandar`,
    char: `mbapu`,
    name: `TEEN BANDAR`,
    desc: `Three monkeys cover the opponent's eyes, ears and mouth, then play catch with them and throw them across the stage.`,
    load: () => Xo(() => import(`./teenBandar-BU7-tYEe.js`).then(e => e.MbapuBandarSuper), __vite__mapDeps([11, 1, 2, 4])),
    clip: Io
  }, {
    id: `amit_chronology`,
    char: `amit`,
    name: `CHRONOLOGY SAMJHIYE`,
    desc: `Pehle aap aaye, phir aap bole... time stops. The third card lets go and the opponent is blown back across the stage.`,
    load: () => Xo(() => import(`./chronology-u9NGL-Po.js`).then(e => e.AmitChronologySuper), __vite__mapDeps([12, 1, 2, 4])),
    clip: Lo
  }, {
    id: `dhruv_bell`,
    char: `dhruv`,
    name: `BELL ICON DABAO`,
    desc: `Like, share, subscribe: a golden bell swings like a wrecking ball and sticks the opponent onto a giant video screen.`,
    load: () => Xo(() => import(`./bellIcon-BbfmWvXY.js`).then(e => e.DhruvBellSuper), __vite__mapDeps([13, 1, 2, 4])),
    clip: null
  }, {
    id: `kim_rocket`,
    char: `kim_jong_un`,
    name: `RIDE THE ROCKET`,
    desc: `One more test launch, with the opponent on board. The guidance fails, it loops the whole arena and goes off like a firework.`,
    load: () => Xo(() => import(`./rideRocket-DQsh5TfF.js`).then(e => e.KimRocketSuper), __vite__mapDeps([14, 1, 2, 4])),
    clip: Vo
  }, {
    id: `melodi_vesuvio`,
    char: `melodi`,
    name: `VESUVIO`,
    desc: `A volcano rises under the opponent and erupts. Lava, lightning, a long way down, and one selfie.`,
    load: () => Xo(() => import(`./vesuvio-Ci-_uBA-.js`).then(e => e.MelodiVesuvioSuper), __vite__mapDeps([15, 1, 2, 4])),
    clip: Bo
  }, {
    id: `putin_frozen`,
    char: `putin`,
    name: `FROZEN ASSET`,
    desc: `A snowball swallows the opponent and leaves them in a block of ice. One chop and it is liquidated.`,
    load: () => Xo(() => import(`./frozenAsset-DrV0h4pk.js`).then(e => e.PutinFrozenSuper), __vite__mapDeps([16, 1, 2, 4])),
    clip: Ho
  }, {
    id: `hitler_safe`,
    char: `hitler`,
    name: `SAFE DEPOSIT`,
    desc: `Lasers, a flying vault door, and a time lock. The vault is crushed with the opponent inside, then pays out in gold.`,
    load: () => Xo(() => import(`./safeDeposit-D1slaO21.js`).then(e => e.GuardianSafeSuper), __vite__mapDeps([17, 1, 2, 4])),
    clip: Uo
  }, {
    id: `queen_salute`,
    char: `queen_elizabeth`,
    name: `ROYAL SALUTE`,
    desc: `A golden cannon fires the opponent across the moon and into the face of the great clock. Then tea.`,
    load: () => Xo(() => import(`./royalSalute-BrZ1CS2A.js`).then(e => e.QueenSaluteSuper), __vite__mapDeps([18, 1, 2, 4])),
    clip: Wo
  }],
  Qo = new Map(),
  $o = new Map(),
  es = e => Qo.get(e.id) ?? null;
function ts(e) {
  if (Qo.has(e.id)) return Promise.resolve(!0);
  let t = $o.get(e.id);
  if (!t) {
    let n = () => e.load().then(t => (Qo.set(e.id, t), !0));
    t = n().catch(() => new Promise(e => setTimeout(e, 800)).then(n)).catch(t => (console.warn(`[style] download failed`, e.id, t), $o.delete(e.id), !1)), $o.set(e.id, t);
  }
  return t;
}
var ns = `sansad-showdown:super-styles`;
function rs(e, t) {
  if (!e) return null;
  let n = Zo.find(t => t.id === e);
  return n && n.char === t ? n : null;
}
var is = e => Zo.filter(t => t.char === e);
function as() {
  try {
    let e = JSON.parse(localStorage.getItem(ns) ?? `{}`);
    return e && typeof e == `object` ? e : {};
  } catch {
    return {};
  }
}
function os(e) {
  return rs(as()[e], e)?.id ?? null;
}
function ss(e, t) {
  let n = as();
  t && rs(t, e) ? n[e] = t : delete n[e];
  try {
    localStorage.setItem(ns, JSON.stringify(n));
  } catch {}
}
var cs = `/api/coins`,
  ls = `/api/pay`,
  us = /^ss_[A-Za-z0-9_-]{16,64}$/,
  ds = null,
  fs = !1,
  ps = !1,
  ms = new Set(),
  hs = () => void 0,
  gs = null,
  _s = null,
  vs = 0,
  ys = {
    wallet: () => ds,
    signedIn: () => fs,
    loaded: () => ps,
    owns: e => !!ds?.owned.includes(e),
    onChange(e) {
      ms.add(e);
    },
    onGains(e) {
      hs = e;
    }
  };
function bs() {
  for (let e of ms) e();
}
async function xs(e, t, n) {
  let r = await fetch(e, {
    method: t,
    credentials: `same-origin`,
    headers: n === void 0 ? void 0 : {
      "Content-Type": `application/json`
    },
    body: n === void 0 ? void 0 : JSON.stringify(n),
    signal: AbortSignal.timeout(1e4)
  });
  return {
    status: r.status,
    data: await r.json().catch(() => ({}))
  };
}
function Ss(e) {
  if (e.status === 401) {
    fs = !1, ds = null, ps = !0, bs();
    return;
  }
  let t = e.data.wallet;
  t && typeof t.coins == `number` && Array.isArray(t.owned) && (t.equipped && typeof t.equipped == `object` || (t.equipped = {}), fs = !0, ds = t, ps = !0, bs());
  let n = e.data.gained;
  Array.isArray(n) && n.length && hs(n);
}
function Cs(e = !1) {
  return !globalThis.__enableCloudApi ? (ps = !0, Promise.resolve()) : _s || (!e && Date.now() - vs < 2e4 ? Promise.resolve() : (vs = Date.now(), _s = xs(`${cs}?action=sync`, `POST`, {}).then(Ss).catch(() => void 0).finally(() => {
    _s = null;
  }), _s));
}
async function ws() {
  try {
    let e = await xs(`${cs}?action=adticket`, `POST`, {});
    return e.status === 200 && typeof e.data.ticket == `string` ? e.data.ticket : null;
  } catch {
    return null;
  }
}
function Ts() {
  ds = null, fs = !1, gs = null, vs = 0, bs();
}
function Es(e) {
  gs = null, !(!globalThis.__enableCloudApi || ps && !fs || !ho.includes(e)) && (gs = {
    feats: new Set(),
    ticket: xs(`${cs}?action=start`, `POST`, {
      kind: e
    }).then(e => e.status === 200 && typeof e.data.ticket == `string` ? e.data.ticket : null).catch(() => null)
  });
}
function Ds(e) {
  gs?.feats.add(e);
}
function Os(e) {
  let t = gs;
  gs = null, t && t.ticket.then(async n => {
    if (n) try {
      Ss(await xs(`${cs}?action=finish`, `POST`, {
        ticket: n,
        won: e,
        feats: [...t.feats]
      }));
    } catch {}
  });
}
async function ks(e) {
  try {
    let t = await xs(`${cs}?action=buy`, `POST`, {
      style: e
    });
    return Ss(t), t.status === 200 ? `bought` : t.status === 402 ? `poor` : t.status === 401 ? `sign-in` : `failed`;
  } catch {
    return `failed`;
  }
}
function As(e) {
  return ds ? Co(e, ds.owned, ds.equipped) : null;
}
async function js(e, t) {
  if (t && !rs(t, e) || !ds) return !1;
  let n = ds.equipped;
  ds = {
    ...ds,
    equipped: {
      ...ds.equipped,
      [e]: t
    }
  }, bs();
  try {
    let n = await xs(`${cs}?action=equip`, `POST`, {
      char: e,
      style: t
    });
    if (Ss(n), n.status === 200) return !0;
  } catch {}
  return ds && (ds = {
    ...ds,
    equipped: n
  }), bs(), !1;
}
async function Ms(e, t, n) {
  if (!fs) return null;
  try {
    let r = await xs(`${cs}?action=pass`, `POST`, {
        char: e,
        room: t,
        role: n
      }),
      i = r.data.style,
      a = r.data.pass;
    return r.status === 200 && typeof i == `string` && typeof a == `string` && rs(i, e) ? {
      style: i,
      pass: a
    } : null;
  } catch {
    return null;
  }
}
async function Ns(e, t, n, r) {
  try {
    let i = await xs(`${cs}?action=check`, `POST`, {
        pass: e.slice(0, 600),
        char: t,
        room: n,
        role: r
      }),
      a = i.data.style;
    return i.status === 200 && typeof a == `string` && rs(a, t) ? a : null;
  } catch {
    return null;
  }
}
async function Ps(e, t = `any`) {
  let n;
  try {
    n = await xs(`${ls}?action=buy`, `POST`, {
      pack: e,
      method: t
    });
  } catch {
    return {
      ok: !1,
      error: `Couldn't reach the game's server. Check your connection and try again.`
    };
  }
  if (n.status === 401) return {
    ok: !1,
    error: `Sign in first.`,
    signIn: !0
  };
  if (n.status !== 200) return {
    ok: !1,
    error: typeof n.data.error == `string` && n.data.error !== `Not found` ? n.data.error : `Buying coins isn't available right now.`
  };
  let r = n.data;
  return r.checkout ? r.checkout.provider === `payu` ? (zs(r.orderId, r.checkout.action, r.checkout.fields), {
    ok: !0,
    orderId: r.orderId,
    mock: !1
  }) : {
    ok: !0,
    orderId: r.orderId,
    mock: !0
  } : {
    ok: !1,
    error: `Buying coins isn't available right now.`
  };
}
var Fs = ko;
async function Is(e, t = 45e3) {
  for (let n = Date.now() + t; Date.now() < n;) {
    try {
      let t = await xs(`${ls}?action=status&order=${encodeURIComponent(e)}`, `GET`),
        n = t.status === 200 ? t.data.status : t.status === 404 ? `failed` : `created`;
      if (n !== `created`) return n === `paid` && (await Cs(!0)), n;
    } catch {}
    await new Promise(e => setTimeout(e, 2e3));
  }
  return `pending`;
}
var Ls = `sansad-showdown:pay-go-v1`,
  Rs = 36e5;
function zs(e, t, n) {
  try {
    sessionStorage.setItem(Ls, JSON.stringify({
      order: e,
      action: t,
      fields: n,
      sent: !1,
      at: Date.now()
    }));
  } catch {
    Oo(t, n);
    return;
  }
  location.assign(`/pay.html`);
}
function Bs() {
  let e = new URLSearchParams(location.search),
    t = e.get(`coins`);
  if (t === null) return null;
  let n = e.get(`back`) === `1`;
  e.delete(`coins`), e.delete(`back`);
  let r = e.toString();
  return history.replaceState(null, ``, `${location.pathname}${r ? `?${r}` : ``}${location.hash}`), Vs(), us.test(t) ? {
    id: t,
    unfinished: n
  } : null;
}
function Vs() {
  try {
    sessionStorage.removeItem(Ls);
  } catch {}
}
function Hs() {
  let e;
  try {
    e = JSON.parse(sessionStorage.getItem(Ls) ?? `null`);
  } catch {
    return null;
  }
  return !e || !e.sent ? null : (Vs(), typeof e.at == `number` && Date.now() - e.at < Rs && typeof e.order == `string` && us.test(e.order) ? e.order : null);
}
var Us = `We couldn't confirm this payment, so no coins were added yet. If money left your account, write to us from the Contact page and we'll sort it out.`,
  Ws = e => e.toLocaleString(`en-IN`);
function Gs(e, t) {
  let n = e.reduce((e, t) => e + t.coins, 0),
    r = e => {
      switch (e.kind) {
        case `login`:
          return `Day ${e.detail ?? 1} login`;
        case `fight`:
          return `Fight`;
        case `daily`:
          return `Aaj ka Mudda`;
        case `ranked`:
          return `Ranked`;
        case `rank_up`:
          return `New rank`;
        case `milestone`:
          return t(String(e.detail ?? ``));
        case `pack`:
          return `Coin pack`;
        case `ad`:
          return `Ad watched`;
      }
    },
    i = e.map(t => e.length > 1 ? `${r(t)} +${Ws(t.coins)}` : r(t));
  return `+${Ws(n)} ${co.icon}  ${i.join(` · `)}`;
}
var P = (e, t = ``, n = ``) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.textContent = n), r;
  },
  Ks = new Set(),
  qs = () => Ks.size > 0;
function Js(e) {
  let t = P(`div`, `st-panel hidden`);
  t.id = e.id, t.setAttribute(`role`, `dialog`), t.setAttribute(`aria-modal`, `true`), t.setAttribute(`aria-label`, e.title);
  let n = P(`div`, `st-card`),
    r = P(`header`, `st-head`),
    i = P(`button`, `st-close`, `✕`);
  i.type = `button`, i.setAttribute(`aria-label`, `Close ${e.title.toLowerCase()}`), r.append(P(`h2`, ``, e.title.toUpperCase()), i);
  let a = P(`nav`, `st-tabs`);
  a.setAttribute(`role`, `tablist`);
  let o = P(`section`, `st-body`);
  n.append(r, a, o), t.append(n), document.body.append(t);
  let s = ``,
    c = () => !t.classList.contains(`hidden`);
  function l() {
    let t = e.tabs();
    t.some(e => e.id === s) || (s = t[0]?.id ?? ``), a.replaceChildren(), a.hidden = t.length < 2;
    for (let n of t) {
      let t = P(`button`, `st-tab${n.id === s ? ` on` : ``}`, n.label);
      t.type = `button`, t.dataset.tab = n.id, t.setAttribute(`role`, `tab`), t.setAttribute(`aria-selected`, String(n.id === s)), t.addEventListener(`click`, () => {
        s === n.id ? n.reselected?.() : (s = n.id, e.tap(), o.scrollTop = 0, n.opened?.(), l());
      }), a.append(t);
    }
    let n = o.scrollTop;
    o.replaceChildren(), t.find(e => e.id === s)?.render(o), o.scrollTop = n;
  }
  let u = {
    open(n) {
      let r = e.tabs();
      n && r.some(e => e.id === n) ? s = n : r.some(e => e.id === s) || (s = r[0]?.id ?? ``);
      let a = c();
      t.classList.remove(`hidden`), Ks.add(e.id), e.opener?.setAttribute(`aria-expanded`, `true`), e.track(`${e.id.replace(/-/g, `_`)}_open`, {
        tab: s
      }), o.scrollTop = 0, r.find(e => e.id === s)?.opened?.(), l(), a || e.onToggle?.(!0), i.focus();
    },
    close() {
      c() && (t.classList.add(`hidden`), Ks.delete(e.id), e.opener?.setAttribute(`aria-expanded`, `false`), e.onToggle?.(!1), e.opener?.offsetParent && e.opener.focus());
    },
    isOpen: c,
    current: () => s,
    redraw(e) {
      c() && (!e || e === s) && l();
    }
  };
  return i.addEventListener(`click`, () => {
    e.tap(), u.close();
  }), t.addEventListener(`click`, e => {
    e.target === t && u.close();
  }), t.addEventListener(`pointerdown`, e => e.stopPropagation()), document.addEventListener(`keydown`, e => {
    e.key === `Escape` && c() && !document.querySelector(`.support-overlay, .rk-confirm, .pay-step:not([hidden])`) && (e.stopPropagation(), u.close());
  }, !0), u;
}
function Ys(e) {
  let t = P(`div`);
  t.id = `style-preview-bar`, t.hidden = !0;
  let n = P(`span`),
    r = P(`button`, ``, `✕ BACK`);
  return r.type = `button`, r.addEventListener(`click`, e), t.append(n, r), document.body.append(t), {
    show(e) {
      n.textContent = `PREVIEW · ${e}`, t.hidden = !1;
    },
    hide() {
      t.hidden = !0;
    }
  };
}
var Xs = `/assets/amit_chronology-DdzFPr3v.mp4`,
  Zs = `/assets/dhruv_bell-DXKHWf5L.mp4`,
  Qs = `/assets/didi_khela-2V4UTSan.mp4`,
  $s = `/assets/hitler_safe-BhxzLFFN.mp4`,
  ec = `/assets/kim_rocket-B5A9Mh-8.mp4`,
  tc = `/assets/lalu_samosa-DONM0oK1.mp4`,
  nc = `/assets/mbapu_bandar-DlgLkr_n.mp4`,
  rc = `/assets/melodi_vesuvio-Bio1WxKn.mp4`,
  ic = `/assets/modi_thali-CMlszbiy.mp4`,
  ac = `/assets/nitin_toll-Ce3EQ5Wz.mp4`,
  oc = `/assets/putin_frozen-CJBK5cyz.mp4`,
  sc = `/assets/queen_salute-DKoh59Zk.mp4`,
  cc = `/assets/rahul_khatakhat-Cpavd-L-.mp4`,
  lc = `/assets/ravi_dhishoom-CdV2m4WU.mp4`,
  uc = `/assets/trump_visa-fHlHuoFx.mp4`,
  dc = `/assets/yogi_naam-BGaVyX4j.mp4`,
  fc = `/assets/amit_chronology-De3f43BG.jpg`,
  pc = `/assets/dhruv_bell-BrvgnUtF.jpg`,
  mc = `/assets/didi_khela-C2p9gf2O.jpg`,
  hc = `/assets/hitler_safe-7Rzz7Wss.jpg`,
  gc = `/assets/kim_rocket-Ba42h-gK.jpg`,
  _c = `/assets/lalu_samosa-Bv1aYJOy.jpg`,
  vc = `/assets/mbapu_bandar-CRIRcXSD.jpg`,
  yc = `/assets/melodi_vesuvio-o0GsI6MP.jpg`,
  bc = `/assets/modi_thali-CWB_JWe0.jpg`,
  xc = `/assets/nitin_toll-2ie7EL5Q.jpg`,
  Sc = `/assets/putin_frozen-Dx6IJpYM.jpg`,
  Cc = `/assets/queen_salute-1cOUxTIv.jpg`,
  wc = `/assets/rahul_khatakhat-By7AOmNL.jpg`,
  Tc = `/assets/ravi_dhishoom-Cf-M-Fgh.jpg`,
  Ec = `/assets/trump_visa-CLqvbLdA.jpg`,
  Dc = `/assets/yogi_naam-CFduXagL.jpg`,
  Oc = `/flags.json`,
  kc = `sansad-showdown:app-ads`,
  Ac = {
    rewarded: !1,
    banner: !1,
    interstitial: !1
  },
  jc = e => t && Ac[e];
function Mc() {
  try {
    return new Set((localStorage.getItem(kc) ?? ``).split(`,`).map(e => e.trim()));
  } catch {
    return new Set();
  }
}
async function Nc() {
  if (!t) return;
  let e = Mc(),
    n = {};
  try {
    let e = await fetch(Oc, {
      signal: AbortSignal.timeout(4e3),
      cache: `no-store`
    });
    e.ok && (n = await e.json());
  } catch {}
  if (Ac.rewarded = n.appRewarded === !0 || e.has(`rewarded`), Ac.banner = n.appBanner === !0 || e.has(`banner`), Ac.interstitial = n.appInterstitial === !0 || e.has(`interstitial`), Ac.rewarded || Ac.banner || Ac.interstitial) {
    let t = window.FightKaroAds,
      r = e => typeof e == `string` ? e : ``;
    try {
      t?.init?.({
        rewarded: r(n.appRewardedUnit),
        banner: r(n.appBannerUnit),
        interstitial: Ac.interstitial ? r(n.appInterstitialUnit) || (e.has(`interstitial`) ? `test` : ``) : ``,
        bannerPosition: n.appBannerPosition === `top` ? `top` : `bottom`
      });
    } catch {}
  }
}
var Pc = `coin-ico`,
  Fc = RegExp(`( ?)${co.icon}( ?)`, `gu`);
function Ic(e) {
  let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
    n = [];
  for (let e = t.nextNode(); e; e = t.nextNode()) e.nodeValue?.includes(co.icon) && !e.parentElement?.classList.contains(Pc) && n.push(e);
  for (let e of n) {
    let t = e.nodeValue ?? ``,
      n = document.createDocumentFragment(),
      r = 0;
    for (let e of t.matchAll(Fc)) {
      let i = e.index ?? 0;
      i > r && n.append(t.slice(r, i));
      let a = document.createElement(`span`);
      a.className = `${Pc}${e[1] ? ` sl` : ``}${e[2] ? ` sr` : ``}`, a.textContent = e[0], n.append(a), r = i + e[0].length;
    }
    r < t.length && n.append(t.slice(r)), e.replaceWith(n);
  }
}
function Lc(...e) {
  if (typeof MutationObserver < `u`) for (let t of e) t && (Ic(t), new MutationObserver(() => Ic(t)).observe(t, {
    childList: !0,
    subtree: !0,
    characterData: !0
  }));
}
var Rc = (e, t = ``, n = ``) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.textContent = n), r;
  },
  zc = (e, t) => {
    let n = Rc(`button`, e, t);
    return n.type = `button`, n;
  },
  Bc = null,
  Vc = null,
  Hc = typeof window < `u` ? window.matchMedia(`(orientation: portrait)`) : null,
  Uc = () => N && !jt();
function Wc(e) {
  Bc && Vc && (e && Vc.o.track(`pay_step_cancel`, {
    pack: Vc.o.pack.id,
    at: e
  }), Vc = null, Bc.hidden = !0, Bc.replaceChildren(), document.body.classList.remove(`pay-step-on`));
}
async function Gc() {
  if (!Vc) return;
  let e = Vc;
  e.view === `turn` && e.o.track(`pay_step_turn`, {
    pack: e.o.pack.id,
    turned: jt(),
    wait_ms: Math.round(performance.now() - e.turnAt)
  }), e.view = `opening`, qc();
  let t = await e.o.start(e.method);
  Vc === e && (t.ok ? t.mock && (Wc(null), e.o.onMock(t.orderId)) : (e.view = `error`, e.error = t.error, e.signIn = !!t.signIn, qc()));
}
function Kc(e) {
  Vc && (Vc.o.tap(), Vc.method = e, Vc.o.track(`pay_step_method`, {
    pack: Vc.o.pack.id,
    method: e,
    sideways: Uc()
  }), Uc() ? (Ft(), Vc.view = `turn`, Vc.turnAt = performance.now(), qc()) : Gc());
}
function qc() {
  if (!Bc || !Vc) return;
  let {
      o: e,
      view: t
    } = Vc,
    n = e.pack,
    r = Rc(`div`, `pay-card pay-${t}`),
    i = zc(`pay-x`, `✕`);
  if (i.setAttribute(`aria-label`, `Cancel`), i.addEventListener(`click`, () => {
    e.tap(), Wc(t);
  }), r.append(i), t === `confirm`) {
    let t = Rc(`div`, `pay-deal`);
    t.append(Rc(`span`, `pay-price`, `₹${n.rupees}`), Rc(`span`, `pay-arrow`, `→`), Rc(`span`, `pay-coins`, `${co.icon} ${Ws(n.coins)}`)), r.append(Rc(`h2`, `pay-title`, n.topup ? `TOP-UP` : `GET ${co.name.toUpperCase()}`), t, Rc(`p`, `pay-what`, e.forStyle ? `Enough for ${e.forStyle}` : n.topup ? `Tops up a style you are a little short of` : e.unlocks));
    let i = zc(`pay-go`, `PAY ₹${n.rupees} WITH UPI`);
    i.append(Rc(`small`, ``, `Opens your UPI app`)), i.addEventListener(`click`, () => Kc(`upi`));
    let a = zc(`pay-other`, `Cards, netbanking & more ▸`);
    a.addEventListener(`click`, () => Kc(`any`)), r.append(i, a, Rc(`p`, `pay-small`, `You'll pay on PayU's secure page, then come straight back here.`)), Uc() && r.append(Rc(`p`, `pay-small pay-tip`, `📱 You will turn your phone upright to pay.`)), Bc.replaceChildren(r), i.focus({
      preventScroll: !0
    });
    return;
  }
  if (t === `turn`) {
    let t = Rc(`div`, `pay-phone`);
    t.setAttribute(`aria-hidden`, `true`);
    let n = zc(`pay-other`, `Continue sideways ▸`);
    n.addEventListener(`click`, () => {
      e.tap(), Gc();
    }), r.append(t, Rc(`h2`, `pay-title`, `TURN YOUR PHONE UPRIGHT`), Rc(`p`, `pay-what`, `PayU's payment page fits a phone held upright. It opens as soon as you turn.`), n), Bc.replaceChildren(r);
    return;
  }
  if (t === `opening`) {
    r.append(Rc(`div`, `pay-spin`), Rc(`h2`, `pay-title`, `OPENING PAYU…`), Rc(`p`, `pay-what`, `₹${n.rupees} → ${co.icon} ${Ws(n.coins)}`)), Bc.replaceChildren(r);
    return;
  }
  let a = zc(`pay-go`, Vc.signIn ? `SIGN IN` : `TRY AGAIN`);
  a.addEventListener(`click`, () => {
    e.tap(), Vc?.signIn ? (Wc(`error`), e.signIn()) : Gc();
  }), r.append(Rc(`h2`, `pay-title`, `COULDN'T OPEN PAYU`), Rc(`p`, `pay-what pay-msg`, Vc.error), a), Bc.replaceChildren(r);
}
function Jc() {
  let e = Rc(`div`, `pay-step`);
  e.id = `pay-step`, e.hidden = !0, e.setAttribute(`role`, `dialog`), e.setAttribute(`aria-modal`, `true`), e.setAttribute(`aria-label`, `Buy coins`);
  for (let t of [`pointerdown`, `touchstart`, `click`]) e.addEventListener(t, e => e.stopPropagation(), {
    passive: !0
  });
  return document.body.append(e), Hc?.addEventListener(`change`, () => {
    Vc?.view === `turn` && jt() ? Gc() : Vc?.view === `confirm` && qc();
  }), document.addEventListener(`keydown`, e => {
    Vc && e.key === `Escape` && (e.stopImmediatePropagation(), e.preventDefault(), Wc(Vc.view));
  }, !0), window.addEventListener(`pageshow`, e => {
    e.persisted && Vc?.view === `opening` && Wc(null);
  }), e;
}
function Yc(e) {
  Bc ?? (Bc = Jc()), Vc = {
    o: e,
    view: `confirm`,
    method: `upi`,
    turnAt: 0,
    error: ``,
    signIn: !1
  }, Bc.hidden = !1, document.body.classList.add(`pay-step-on`), e.track(`pay_step_open`, {
    pack: e.pack.id,
    sideways: Uc(),
    for_style: !!e.forStyle
  }), qc();
}
var Xc = Object.assign({
    "../../assets/style-clips/amit_chronology.mp4": Xs,
    "../../assets/style-clips/dhruv_bell.mp4": Zs,
    "../../assets/style-clips/didi_khela.mp4": Qs,
    "../../assets/style-clips/hitler_safe.mp4": $s,
    "../../assets/style-clips/kim_rocket.mp4": ec,
    "../../assets/style-clips/lalu_samosa.mp4": tc,
    "../../assets/style-clips/mbapu_bandar.mp4": nc,
    "../../assets/style-clips/melodi_vesuvio.mp4": rc,
    "../../assets/style-clips/modi_thali.mp4": ic,
    "../../assets/style-clips/nitin_toll.mp4": ac,
    "../../assets/style-clips/putin_frozen.mp4": oc,
    "../../assets/style-clips/queen_salute.mp4": sc,
    "../../assets/style-clips/rahul_khatakhat.mp4": cc,
    "../../assets/style-clips/ravi_dhishoom.mp4": lc,
    "../../assets/style-clips/trump_visa.mp4": uc,
    "../../assets/style-clips/yogi_naam.mp4": dc
  }),
  Zc = Object.assign({
    "../../assets/style-clips/amit_chronology.jpg": fc,
    "../../assets/style-clips/dhruv_bell.jpg": pc,
    "../../assets/style-clips/didi_khela.jpg": mc,
    "../../assets/style-clips/hitler_safe.jpg": hc,
    "../../assets/style-clips/kim_rocket.jpg": gc,
    "../../assets/style-clips/lalu_samosa.jpg": _c,
    "../../assets/style-clips/mbapu_bandar.jpg": vc,
    "../../assets/style-clips/melodi_vesuvio.jpg": yc,
    "../../assets/style-clips/modi_thali.jpg": bc,
    "../../assets/style-clips/nitin_toll.jpg": xc,
    "../../assets/style-clips/putin_frozen.jpg": Sc,
    "../../assets/style-clips/queen_salute.jpg": Cc,
    "../../assets/style-clips/rahul_khatakhat.jpg": wc,
    "../../assets/style-clips/ravi_dhishoom.jpg": Tc,
    "../../assets/style-clips/trump_visa.jpg": Ec,
    "../../assets/style-clips/yogi_naam.jpg": Dc
  }),
  Qc = e => Xc[`../../assets/style-clips/${e}.mp4`] ?? ``,
  $c = e => Zc[`../../assets/style-clips/${e}.jpg`] ?? ``,
  el = [`modi_thali`, `mbapu_bandar`, `yogi_naam`, `rahul_khatakhat`, `dhruv_bell`],
  tl = e => {
    let t = el.indexOf(e.id);
    return go.includes(e.char) && t < 0 ? 200 : t < 0 ? 100 : t;
  },
  nl = Zo.filter(e => !So(e.id)).map((e, t) => ({
    s: e,
    i: t
  })).sort((e, t) => tl(e.s) - tl(t.s) || e.i - t.i).map(e => e.s),
  rl = `sansad-showdown:style-wanted`,
  il = 36e5;
function al() {
  try {
    let e = JSON.parse(localStorage.getItem(rl) ?? `null`);
    if (e && typeof e.id == `string` && typeof e.at == `number` && Date.now() - e.at < il && Zo.some(t => t.id === e.id)) return e.id;
  } catch {}
  return null;
}
function ol(e) {
  try {
    e ? localStorage.setItem(rl, JSON.stringify({
      id: e,
      at: Date.now()
    })) : localStorage.removeItem(rl);
  } catch {}
}
function sl(e) {
  if (e.topup) return `A top-up, for when you are a little short`;
  let t = Math.floor(e.coins / _o.style),
    n = e.coins - t * _o.style;
  return `${t} Super Style${t === 1 ? `` : `s`}${n ? ` + ${co.icon} ${Ws(n)} left over` : ``}`;
}
function cl(e) {
  if (e.topup) return 0;
  let t = To[0];
  return Math.floor((e.coins / e.rupees / (t.coins / t.rupees) - 1) * 100);
}
function ll(e) {
  let n = document.querySelector(`#select`),
    r = P(`div`, `coin-chip`);
  r.id = `coin-chip`;
  let i = P(`button`, `coin-btn`);
  i.id = `coin-btn`, i.type = `button`;
  let a = P(`button`, `coin-plus`, `+`);
  a.id = `coin-plus`, a.type = `button`, a.setAttribute(`aria-label`, `Get ${co.name.toLowerCase()}`), r.append(i, a);
  let s = P(`button`, `style-chip`);
  s.id = `style-chip`, s.type = `button`, n?.append(r, s);
  let c = P(`button`, `hidden`);
  c.id = `coin-result`, c.type = `button`, document.querySelector(`#result .result-buttons`)?.before(c);
  let l = nl[0].id,
    u = null,
    d = !1,
    f = null,
    p = ``,
    m = `Opening the payment page…`;
  window.addEventListener(`pageshow`, e => {
    e.persisted && p === m && (d = !1, p = `Payment page closed. If you paid, your ${y} show up here in a moment.`, Cs(!0), Oe.isOpen() && Oe.redraw());
  });
  let h = null,
    g = 0,
    _ = e => Zo.find(t => t.id === e) ?? null,
    v = e => `${co.icon} ${Ws(e)}`,
    y = co.name.toLowerCase(),
    b = e => As(e.char) === e.id,
    ee = t => {
      e.prepared(t) || e.prepare(t).then(() => {
        l === t && Oe.isOpen() && Oe.redraw();
      });
    },
    x = t => !ys.owns(t.id) && e.locked(t.char),
    te = e => wo.find(t => t.coins >= e) ?? wo[wo.length - 1];
  function ne() {
    if (!n) return;
    let e = n.getBoundingClientRect();
    if (!e.width) return;
    let t = document.querySelector(`#account-btn`)?.getBoundingClientRect();
    if (t && t.width) {
      let i = r.offsetWidth,
        a = n.querySelector(`.cs-head h1`),
        o = null;
      if (a && a.firstChild) {
        let e = document.createRange();
        e.selectNodeContents(a);
        let n = e.getBoundingClientRect();
        n.width > 0 && n.bottom > t.top && n.top < t.bottom && (o = n);
      }
      let s = !o || t.left - 8 - i >= o.right + 6,
        c = n.querySelector(`#ig-link`)?.getBoundingClientRect(),
        l = !document.documentElement.classList.contains(`touch`) && !!o && o.left - 12 - i >= (c && c.width ? c.right + 6 : e.left + 6),
        u = `${Math.round(t.top - e.top + (t.height - r.offsetHeight) / 2)}px`;
      s ? (r.style.right = `${Math.round(e.right - t.left + 8)}px`, r.style.top = u) : o && l ? (r.style.right = `${Math.round(e.right - o.left + 12)}px`, r.style.top = u) : (r.style.right = `${Math.round(e.right - t.right)}px`, r.style.top = `${Math.round(t.bottom - e.top + 6)}px`);
    } else r.style.right = ``, r.style.top = ``;
    let i = document.querySelector(`#plate-p1`)?.getBoundingClientRect();
    i && i.width && (s.style.left = `${Math.round(i.left - e.left + 8)}px`, s.style.bottom = `${Math.round(e.bottom - i.top + 5)}px`);
  }
  function S() {
    let t = ys.wallet();
    i.textContent = t ? v(t.coins) : `✨ STYLES`, Ic(i), i.setAttribute(`aria-label`, t ? `Super Styles shop. You have ${Ws(t.coins)} ${y}` : `Super Styles shop`), a.hidden = !t || !o;
    let n = is(e.selected())[0];
    if (s.hidden = !n || e.locked(n.char) || So(n.id), n) {
      let t = b(n),
        r = ys.owns(n.id);
      s.className = `style-chip${t ? ` on` : r ? ` own` : ``}`, s.dataset.style = n.id, s.textContent = t ? `✓ ${n.name} ▸` : r ? `USE ${n.name} ▸` : `✨ NEW LOOK · ${n.name} ▸`, s.setAttribute(`aria-label`, `${n.name}, a Super Style for ${e.fighterName(n.char)}. ${t ? `In use.` : r ? `Owned.` : `See it.`}`);
    }
    e.styleChanged?.(), ne(), Ce && we() && Te();
  }
  if (window.addEventListener(`resize`, ne), window.addEventListener(`account-change`, () => requestAnimationFrame(ne)), typeof ResizeObserver < `u`) {
    let e = new ResizeObserver(ne);
    for (let t of [`#account-btn`, `#plate-p1`, `#select`]) {
      let n = document.querySelector(t);
      n && e.observe(n);
    }
  }
  let re = P(`div`, `cn-stage paused`),
    ie = P(`video`);
  ie.muted = !0, ie.loop = !0, ie.playsInline = !0, ie.preload = `metadata`, ie.setAttribute(`muted`, ``), ie.setAttribute(`playsinline`, ``), ie.disablePictureInPicture = !0;
  let ae = P(`button`, `cn-play`, `▶`);
  ae.type = `button`, ae.setAttribute(`aria-label`, `Play the preview`);
  let oe = P(`span`, `cn-flag`);
  re.append(ie, ae, oe);
  let se = !1,
    ce = !1,
    C = !1,
    le = new Set(),
    ue = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches || !!navigator.connection?.saveData,
    de = () => {
      C = !0, re.classList.remove(`paused`), ie.play().catch(e => {
        e?.name !== `AbortError` && (C = !1, re.classList.add(`paused`));
      });
    },
    fe = () => {
      C = !1, ie.pause(), re.classList.add(`paused`);
    };
  ie.addEventListener(`playing`, () => {
    re.classList.remove(`paused`);
    let t = ie.dataset.style ?? ``;
    t && !le.has(t) && (le.add(t), e.track(`preview_play`, {
      style: t
    }));
  }), ie.addEventListener(`pause`, () => {
    C || re.classList.add(`paused`);
  }), ae.addEventListener(`click`, () => {
    se = !0, ce = !1, de();
  }), ie.addEventListener(`click`, () => {
    ie.paused ? (se = !0, ce = !1, de()) : (ce = !0, fe());
  });
  function pe(e) {
    return ie.dataset.style !== e.id && (ie.dataset.style = e.id, ie.poster = $c(e.id), ie.src = Qc(e.id), ce = !1), ie.setAttribute(`aria-label`, `A preview of ${e.name}`), oe.textContent = b(e) ? `✓ IN USE` : ys.owns(e.id) ? `OWNED` : ``, oe.hidden = !oe.textContent, (!ue() || se) && !ce ? (C = !0, re.classList.remove(`paused`), requestAnimationFrame(() => re.isConnected && C && de())) : re.classList.add(`paused`), re;
  }
  let me = t => {
      let n = P(`div`, `cn-signin`);
      n.append(P(`p`, ``, t));
      let r = P(`button`, `cn-buy`, `SIGN IN`);
      return r.type = `button`, r.addEventListener(`click`, () => {
        e.tap(), Oe.close(), e.signIn();
      }), n.append(r), n;
    },
    he = t => {
      let n = P(`div`, `cn-balance`),
        r = ys.wallet();
      if (n.append(P(`span`, ``, `YOUR ${co.name.toUpperCase()}`), P(`b`, ``, v(r?.coins ?? 0))), t && o) {
        let t = P(`button`, `cn-more`, `+ GET ${co.name.toUpperCase()}`);
        t.type = `button`, t.addEventListener(`click`, () => {
          e.tap(), Oe.open(`packs`);
        }), n.append(t);
      }
      return n;
    };
  function ge(t, n) {
    if (So(t)) return;
    l !== t && e.track(`style_view`, {
      style: t,
      from: n
    }), l = t, ee(t), u = null;
    let r = document.querySelector(`#coin-panel .st-body`);
    r && (r.scrollTop = 0), Oe.redraw();
  }
  function _e(t) {
    d = !0, u = null, Oe.redraw(), ks(t.id).then(n => {
      d = !1, n === `bought` ? (As(t.char) !== t.id && js(t.char, t.id).then(() => S()), e.prepare(t.id), al() === t.id && ol(null), e.track(`style_bought`, {
        style: t.id
      }), e.toast(`${t.name} is yours! It's on its own super button now.`)) : n === `poor` ? e.toast(`Not enough ${y} for that yet.`) : n === `sign-in` ? e.toast(`Sign in to unlock Super Styles.`) : e.toast(`That didn't go through. Nothing was spent. Try again.`), S(), Oe.redraw();
    });
  }
  function ve(t) {
    let n = ys.wallet(),
      r = vo[t.id],
      i = ys.owns(t.id),
      a = b(t),
      s = P(`div`, `cn-hero${i ? ` owned` : ``}`);
    s.dataset.style = t.id;
    let c = P(`div`, `cn-info`),
      l = P(`div`, `cn-who`),
      f = P(`img`);
    f.alt = ``, f.src = e.portrait(t.char), l.append(f, P(`span`, ``, `${e.fighterName(t.char)}'s super`)), c.append(l, P(`h3`, `cn-name`, t.name), P(`p`, `cn-desc`, t.desc));
    let p = e.superName(t.char);
    c.append(P(`p`, `cn-swap`, `A second super button, next to ${p || `the usual super`}. Use either one: a new look and sound, same damage.`));
    let m = P(`div`, `cn-acts`),
      h = P(`button`, `cn-buy cn-main`);
    h.type = `button`;
    let g = null;
    if (i) h.textContent = a ? `✓ IN USE` : `USE`, h.classList.add(a ? `on` : `use`), h.setAttribute(`aria-pressed`, String(a)), h.addEventListener(`click`, () => {
      e.tap(), e.track(`style_equip`, {
        style: t.id,
        on: !a
      }), js(t.char, a ? null : t.id).then(t => {
        t || e.toast(`Couldn't save that. Check your connection and try again.`), S(), Oe.redraw();
      }), S(), Oe.redraw();
    });else if (x(t)) h.textContent = `🔒 ${v(r)}`, h.disabled = !0, g = P(`p`, `cn-need`, `Beat ${e.fighterName(t.char)} in Operation Kohinoor to play as them. Their style opens then.`);else if (!n) h.textContent = `SIGN IN · ${v(r)}`, h.addEventListener(`click`, () => {
      e.tap(), ol(t.id), Oe.close(), e.signIn();
    });else if (n.coins < r) {
      let i = r - n.coins;
      if (h.textContent = v(r), h.disabled = !0, g = P(`div`, `cn-short`), g.append(P(`span`, `cn-need`, `${v(i)} more to go`)), o) {
        let n = te(i),
          r = P(`button`, `cn-buy cn-get`, `GET ${v(n.coins)} · ₹${n.rupees}`);
        r.type = `button`, r.addEventListener(`click`, () => {
          e.tap(), ol(t.id), e.track(`pack_shortcut`, {
            style: t.id,
            pack: n.id
          }), Oe.open(`packs`);
        }), g.append(r);
      }
      let a = P(`button`, `cn-link`, `or earn them free ▸`);
      a.type = `button`, a.addEventListener(`click`, () => {
        e.tap(), Oe.open(`earn`);
      }), g.append(a);
    } else {
      let n = u === t.id;
      h.textContent = n ? `CONFIRM ${v(r)}` : `UNLOCK · ${v(r)}`, n && h.classList.add(`sure`), h.disabled = d, h.addEventListener(`click`, () => {
        e.tap(), n ? _e(t) : (u = t.id, Oe.redraw());
      });
    }
    if (m.append(h), e.canWatch()) {
      let n = e.prepared(t.id),
        r = P(`button`, `cn-buy use cn-live`, n ? `▶ TRY IT LIVE` : `⬇ DOWNLOADING…`);
      r.type = `button`, n || (r.classList.add(`loading`), ee(t.id)), r.addEventListener(`click`, () => {
        e.prepared(t.id) ? (e.tap(), e.track(`style_watch_live`, {
          style: t.id,
          owned: i
        }), Oe.close(), e.watch(t.id)) : ee(t.id);
      }), m.append(r);
    }
    return c.append(m), g && c.append(g), s.append(pe(t), c), s;
  }
  function ye(t) {
    let n = ys.owns(t.id),
      r = b(t),
      i = P(`button`, `cn-card${t.id === l ? ` sel` : ``}${n ? ` owned` : ``}`);
    i.type = `button`, i.dataset.style = t.id, i.setAttribute(`aria-pressed`, String(t.id === l));
    let a = P(`img`);
    a.alt = ``, a.loading = `lazy`, a.decoding = `async`, a.src = $c(t.id);
    let o = r ? `✓ IN USE` : n ? `OWNED` : `${x(t) ? `🔒 ` : ``}${v(vo[t.id])}`;
    return i.append(a, P(`span`, `cn-card-name`, t.name), P(`span`, `cn-card-who`, e.fighterName(t.char)), P(`span`, `cn-card-tag${r ? ` on` : n ? ` own` : ``}`, o)), i.addEventListener(`click`, () => {
      e.tap(), ge(t.id, `grid`);
    }), i;
  }
  function be(n) {
    let r = window.FightKaroAds;
    if (!t || !jc(`rewarded`) || !r || !n) return null;
    let i = Math.max(0, 5 - n.today.ads),
      a = e.adsAllowed?.() ?? !0,
      o = a ? i ? `${n.today.ads} of 5 today` : `All done today. Come back tomorrow.` : `Not during a match or in a room.`,
      s = w(`📺`, `Watch an ad`, v(po.ad), o, !i);
    if (!i || !a) return s;
    let c = P(`button`, `cn-buy use cn-ad`, `▶ WATCH`);
    return c.type = `button`, c.addEventListener(`click`, async () => {
      e.tap(), c.disabled = !0, c.textContent = `LOADING…`;
      let t = () => {
        c.disabled = !1, c.textContent = `▶ WATCH`;
      };
      if (!(await r.ready(`rewarded`))) {
        t(), e.toast(`No ad is ready right now. Try again in a minute.`);
        return;
      }
      let n = await ws();
      if (!n) {
        t(), e.toast(`Couldn't start the ad. Check your connection.`);
        return;
      }
      e.track(`ad_rewarded_start`);
      let i = ys.wallet()?.today.ads ?? 0,
        a = await r.show(`rewarded`, n);
      if (t(), !a.rewarded) a.shown ? e.toast(`Watch the ad to the end to get the coins.`) : e.toast(`No ad is ready right now. Try again in a minute.`);else {
        e.track(`ad_rewarded_done`), e.toast(`Thanks! ${v(po.ad)} on the way…`);
        for (let e = 0; e < 6 && (ys.wallet()?.today.ads ?? 0) <= i; e++) await new Promise(e => setTimeout(e, 2500)), await Cs(!0);
      }
    }), s.append(c), s;
  }
  function w(e, t, n, r = ``, i = !1) {
    let a = P(`div`, `cn-earn${i ? ` done` : ``}`),
      o = P(`div`, `cn-earn-txt`);
    return o.append(P(`div`, `cn-earn-title`, t)), r && o.append(P(`div`, `cn-earn-state`, r)), a.append(P(`span`, `cn-earn-icon`, e), o, P(`b`, `cn-earn-pay`, n)), a;
  }
  function xe(t, n) {
    let r = P(`div`, `cn-pack${n ? ` want` : ``}${t.topup ? ` topup` : ``}`);
    r.dataset.pack = t.id;
    let i = P(`div`, `cn-pack-txt`),
      a = P(`div`, `cn-pack-coins`, v(t.coins));
    t.topup && a.append(P(`span`, `cn-badge topup`, `TOP-UP`));
    let o = cl(t),
      s = t === [...wo].sort((e, t) => t.coins / t.rupees - e.coins / e.rupees)[0] && o > 0;
    o > 0 && a.append(P(`span`, `cn-badge${s ? ` best` : ``}`, `${s ? `BEST VALUE · ` : ``}${o}% EXTRA`)), i.append(a, P(`div`, `cn-pack-what`, t.topup ? sl(t) : `= ${sl(t)}`)), n && i.append(P(`div`, `cn-pack-covers`, `Covers ${n.name}`));
    let c = P(`button`, `cn-buy`, `₹${t.rupees}`);
    return c.type = `button`, c.disabled = d || !!f, c.addEventListener(`click`, () => {
      e.tap(), p = ``, Yc({
        pack: t,
        forStyle: n?.name ?? null,
        unlocks: sl(t),
        tap: e.tap,
        track: e.track,
        signIn: () => {
          Oe.close(), e.signIn();
        },
        start: async n => {
          d = !0, p = m, Oe.redraw(), e.track(`coin_pack_start`, {
            pack: t.id,
            method: n
          });
          let r = await Ps(t.id, n);
          return d = !1, r.ok || (p = ``), Oe.redraw(), r;
        },
        onMock: e => {
          f = e, p = `Local test payment (no real money):`, Oe.redraw();
        }
      });
    }), r.append(i, c), r;
  }
  function Se() {
    let e = ys.wallet(),
      t = _(al());
    if (!e || !t || ys.owns(t.id)) return null;
    let n = vo[t.id] - e.coins;
    return n > 0 ? {
      style: t,
      need: n
    } : null;
  }
  let Ce = !1,
    we = () => !!n && !n.classList.contains(`hidden`) && !document.body.classList.contains(`online`);
  function Te() {
    Ce = !1;
    let t = ys.wallet(),
      n = _(al());
    !t || !n || ys.owns(n.id) || e.locked(n.char) || t.coins < vo[n.id] || (l = n.id, Oe.open(`styles`), u = n.id, Oe.redraw());
  }
  function Ee() {
    e.track(`pack_paid`, {
      wanted: al() ?? ``
    }), Oe.isOpen() || we() ? Te() : Ce = !0;
  }
  async function De(e) {
    let t = f;
    if (!t) return;
    f = null, d = !0, p = `Checking the payment…`, Oe.redraw(), await Fs(t, e);
    let n = await Is(t, 15e3);
    d = !1, p = n === `paid` ? `Payment confirmed. Your ${y} are in.` : n === `pending` ? `Still waiting for the payment.` : n === `mismatch` ? Us : `The payment didn't go through. Nothing was charged.`, Oe.redraw(), n === `paid` && Ee();
  }
  let Oe = Js({
    id: `coin-panel`,
    title: `Super Styles`,
    tap: e.tap,
    track: e.track,
    opener: i,
    onToggle: t => {
      u = null, t ? Cs(!0) : (fe(), S()), e.onToggle?.(t);
    },
    tabs: () => [{
      id: `styles`,
      label: `STYLES`,
      render(e) {
        let t = _(l) ?? nl[0];
        ys.wallet() ? e.append(he(!0)) : e.append(me(`Sign in to earn ${y} and unlock Super Styles.`)), e.append(ve(t), P(`h3`, `cn-h`, `ALL SUPER STYLES · TAP ONE TO WATCH IT`));
        let n = P(`div`, `cn-grid`);
        for (let e of nl) n.append(ye(e));
        e.append(n);
      }
    }, ...(o ? [{
      id: `packs`,
      label: `GET ${co.name.toUpperCase()}`,
      render(e) {
        if (!ys.wallet()) {
          e.append(me(`Sign in first, so the ${y} you buy go to your account.`));
          return;
        }
        e.append(he(!1));
        let t = Se(),
          n = t ? te(t.need) : null;
        t && n && e.append(P(`p`, `st-note cn-why`, `You're ${v(t.need)} short for ${t.style.name}. The ₹${n.rupees} pack covers it.`));
        let r = P(`div`, `cn-list`);
        for (let e of wo) r.append(xe(e, e === n && t ? t.style : null));
        if (e.append(r), p && e.append(P(`p`, `st-note cn-note`, p)), f) {
          let t = P(`div`, `cn-mock`),
            n = P(`button`, `cn-buy`, `PAY (TEST)`),
            r = P(`button`, `cn-buy use`, `FAIL (TEST)`);
          n.type = r.type = `button`, n.addEventListener(`click`, () => void De(`paid`)), r.addEventListener(`click`, () => void De(`failed`)), t.append(n, r), e.append(t);
        }
        e.append(P(`p`, `st-note cn-small`, `A Super Style costs ${v(_o.style)}. A Chapter 2 boss's style costs ${v(_o.bossStyle)}.`), P(`p`, `st-note cn-small`, `Payments are handled by PayU. ${co.name} can only be spent on Super Styles in this game and can't be exchanged for money.`));
      }
    }] : []), {
      id: `earn`,
      label: `EARN ${co.name.toUpperCase()}`,
      render(t) {
        let n = ys.wallet();
        n ? t.append(he(!0)) : t.append(me(`${co.name} are saved with your account. Sign in to start earning.`));
        let r = P(`div`, `cn-list`),
          i = n?.streak.day ?? 0,
          a = n?.streak.today ? i : i >= mo.length ? 1 : i + 1;
        r.append(w(`📅`, `Open the game every day`, `${v(mo[0])}–${Ws(mo[mo.length - 1])}`, n ? n.streak.today ? `Day ${i} of ${mo.length} collected. Come back tomorrow.` : `Day ${a} of ${mo.length} is next.` : `More each day for ${mo.length} days in a row, then it starts again.`, !!n?.streak.today), w(`🥊`, `Finish a fight`, `${v(po.fightWon)} win · ${Ws(po.fightLost)} loss`, n ? `${Math.min(n.today.fights, 5)} of 5 paid fights today` : `The first 5 fights each day pay.`, !!n && n.today.fights >= 5), w(`📰`, `Win Aaj ka Mudda`, v(po.daily), n?.today.daily ? `Collected today.` : `Once a day.`, !!n?.today.daily), w(`⚔️`, `Ranked Find Match`, `${v(po.rankedWon)} win · ${Ws(po.rankedLost)} loss`, `A loss pays when the match is played to the end.`), w(`🏅`, `Reach a new rank`, v(po.rankUp), `Each rank pays once.`));
        let o = be(n);
        o && r.prepend(o), t.append(r, P(`h3`, `cn-h`, `FIRST-TIME BONUSES · ${v(po.milestone)} EACH`));
        let s = P(`div`, `cn-list`),
          c = e => !!n?.milestones.includes(e);
        s.append(w(`🛡️`, `Parry a super`, c(`parry`) ? `✓` : v(po.milestone), ``, c(`parry`)), w(`🌐`, `Win a ranked match`, c(`online_win`) ? `✓` : v(po.milestone), ``, c(`online_win`)), ...go.map(t => w(`👑`, `Beat ${e.fighterName(t)}`, c(`boss:${t}`) ? `✓` : v(po.milestone), ``, c(`boss:${t}`)))), t.append(s);
      }
    }]
  });
  function ke(t, n = `chip`) {
    let r = e => e && !So(e.id) ? e : null,
      i = r(_(t)) ?? r(_(al())) ?? r(is(e.selected())[0]) ?? nl[0];
    l = i.id, ee(i.id), Oe.open(`styles`), e.track(`coin_shop_open`, {
      signed_in: !!ys.wallet(),
      style: i.id,
      from: n
    });
  }
  i.addEventListener(`click`, () => {
    e.tap(), ke(null, `balance`);
  }), a.addEventListener(`click`, () => {
    e.tap(), Oe.open(`packs`), e.track(`coin_shop_open`, {
      signed_in: !!ys.wallet(),
      style: ``,
      from: `plus`
    });
  }), s.addEventListener(`click`, () => {
    e.tap(), ke(s.dataset.style, `plate`);
  });
  function Ae(t) {
    let n = t => !ys.owns(t.id) && !e.locked(t.char) && !So(t.id);
    return is(t).find(n) ?? [...Zo].filter(n).sort((e, t) => vo[e.id] - vo[t.id])[0] ?? null;
  }
  function je() {
    const t = ys.wallet();
    const visible = h !== null && !!t;
    c.classList.toggle(`hidden`, !visible);
    document.querySelector(`#result`)?.classList.toggle(`coins`, visible);
    c.replaceChildren();
    c.dataset.style = ``;
    if (!visible) return;
    g > 0 && c.append(P(`b`, `cr-gain`, `+${Ws(g)} ${co.icon}`));
    let n = Ae(h);
    if (!n) {
      c.append(P(`span`, `cr-txt`, `You have ${v(t.coins)}`), P(`span`, `cr-go`, `▸`));
      return;
    }
    let r = vo[n.id];
    c.dataset.style = n.id;
    let i = P(`span`, `cr-mid`);
    i.append(P(`span`, `cr-txt`, t.coins >= r ? `${n.name} is ready to unlock` : `${n.name} · ${Ws(t.coins)} / ${Ws(r)}`));
    let a = P(`span`, `cr-bar`),
      o = P(`i`);
    o.style.width = `${Math.min(100, Math.round(t.coins / r * 100))}%`, a.append(o), i.append(a), c.append(i, P(`span`, `cr-go`, `SEE IT ▸`));
  }
  return c.addEventListener(`click`, () => {
    e.tap(), ke(c.dataset.style || null, `result`);
  }), ys.onChange(() => {
    S(), je(), Oe.redraw();
  }), S(), Lc(document.getElementById(`coin-panel`), c), {
    panel: Oe,
    paintSelect: S,
    open: ke,
    packPaid: Ee,
    showResult(e) {
      h = e, g = 0, je();
    },
    gained(e) {
      if (h === null || !ys.wallet() || document.querySelector(`#result`)?.classList.contains(`hidden`) !== !1) return !1;
      let t = e.reduce((e, t) => e + (t.kind === `pack` || t.kind === `login` ? 0 : t.coins), 0);
      return t ? (g += t, je(), c.classList.remove(`pop`), c.offsetWidth, c.classList.add(`pop`), !0) : !1;
    }
  };
}
var ul = `sansad-showdown:style-howto-v1`;
function dl() {
  try {
    return localStorage.getItem(ul) === `1`;
  } catch {
    return !1;
  }
}
function fl() {
  try {
    localStorage.setItem(ul, `1`);
  } catch {}
}
var pl = (e, t = ``, n = ``) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.textContent = n), r;
  },
  ml = null;
function hl(e) {
  return fl(), ml?.remove(), new Promise(t => {
    let n = pl(`div`, `sh-root`);
    n.setAttribute(`role`, `dialog`), n.setAttribute(`aria-modal`, `true`), n.setAttribute(`aria-labelledby`, `sh-title`);
    let r = pl(`div`, `sh-card`),
      i = pl(`h2`, `sh-title`, `YOUR SUPER STYLE IS READY`);
    i.id = `sh-title`;
    let a = pl(`p`, `sh-lead`);
    a.append(`${e.fighter} brings `, pl(`b`, ``, e.style), ` to this fight.`);
    let o = (e, t) => {
        let n = pl(`div`, `sh-row`),
          r = pl(`p`);
        return r.append(...t), n.append(e, r), n;
      },
      s = (e, t, n = ``) => {
        let r = pl(`span`, `sh-key ${t}`, e);
        return n && r.append(pl(`small`, ``, n)), r;
      },
      c = e => {
        let t = pl(`span`, `sh-kbds`);
        for (let n of e) t.append(pl(`kbd`, ``, n));
        return t;
      },
      l = pl(`b`, ``, e.style),
      u = e.touch ? [o(s(`SUPER 2`, `two`, e.style), [`When SUPER CHARGE is full, press `, pl(`b`, ``, `SUPER 2`), ` for `, l, `.`]), o(s(`SUPER`, `one`), [pl(`b`, ``, `SUPER`), ` still does the usual super. Both use the same SUPER CHARGE meter.`])] : [o(c([`O`, `F`]), [`When SUPER CHARGE is full, press `, pl(`b`, ``, `O`), ` (or `, pl(`b`, ``, `F`), `) for `, l, `.`]), o(c([`L`, `C`]), [pl(`b`, ``, `L`), `, `, pl(`b`, ``, `Space`), ` or `, pl(`b`, ``, `C`), ` still does the usual super. Both use the same SUPER CHARGE meter.`])],
      d = pl(`p`, `sh-tip`, e.touch ? `SUPER 2 sits above SUPER on the right. Move or resize it in ⚙️ Settings → Controls.` : `Switch your style on or off any time in the 🪙 shop.`),
      f = pl(`button`, `sh-go`, `GOT IT, LET'S FIGHT`);
    f.type = `button`, r.append(i, a, ...u, d, f), n.append(r);
    let p = () => {
        document.removeEventListener(`keydown`, m, !0), n.remove(), ml === n && (ml = null), t();
      },
      m = e => {
        e.stopPropagation(), e.key !== `Tab` && (e.preventDefault(), (e.key === `Enter` || e.key === `Escape`) && p());
      };
    f.addEventListener(`click`, t => {
      t.stopPropagation(), e.tap?.(), p();
    }), n.addEventListener(`pointerdown`, e => e.stopPropagation()), n.addEventListener(`click`, e => e.stopPropagation()), document.addEventListener(`keydown`, m, !0), document.body.append(n), ml = n, f.focus();
  });
}
function gl(e, t, n) {
  return !t || e < .05 ? `ink` : !n || e < .1 ? `flip` : null;
}
function _l(e, t, n, r, i) {
  return e < t ? Math.min(t, e + r * n) : Math.max(t, e - i * n);
}
function vl(e, t, n) {
  return t === `saver` ? 0 : e ? t === `auto` && n ? 0 : 4 : 2;
}
var yl = `sansad-showdown:cine-glow-broken`,
  bl = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,
  xl = `
  uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tex, vUv) * 0.2270270270;
    c += texture2D(tex, vUv + dir * 1.3846153846) * 0.3162162162;
    c += texture2D(tex, vUv - dir * 1.3846153846) * 0.3162162162;
    c += texture2D(tex, vUv + dir * 3.2307692308) * 0.0702702703;
    c += texture2D(tex, vUv - dir * 3.2307692308) * 0.0702702703;
    gl_FragColor = c;
  }
`,
  Sl = `
  uniform sampler2D tex; uniform float strength; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tex, vUv).rgb * strength;
    gl_FragColor = vec4(pow(c, vec3(0.6)), 1.0);
  }
`,
  Cl = `
  uniform vec3 tint; uniform float amount; uniform float vig; uniform float aspect; varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5; p.x *= aspect;
    float v = smoothstep(0.32, 0.95, length(p)) * vig;
    gl_FragColor = vec4(mix(vec3(1.0), tint, amount) * (1.0 - v), 1.0);
  }
`,
  wl = `
  uniform vec2 center; uniform float aspect; uniform vec3 color; uniform float seed; varying vec2 vUv;
  float h(float n) { return fract(sin(n) * 43758.5453); }
  void main() {
    vec2 p = vUv - center; p.x *= aspect;
    float a = atan(p.y, p.x);
    float k = floor((a + 3.14159265) / 6.2831853 * 90.0);
    float on = step(0.5, h(k + seed));
    float inner = 0.07 + 0.3 * h(k * 1.7 + seed);
    float line = on * smoothstep(inner, inner + 0.12, length(p));
    gl_FragColor = vec4(color, line);
  }
`,
  Tl = class {
    constructor(e) {
      k(this, `material`, void 0), k(this, `mesh`, void 0), this.material = e, this.mesh = new C(new S(2, 2), e), this.mesh.frustumCulled = !1;
    }
  };
function El(e, t, n, r = {}) {
  return new ye({
    vertexShader: bl,
    fragmentShader: e,
    uniforms: t,
    blending: n,
    depthTest: !1,
    depthWrite: !1,
    transparent: n !== 0,
    ...r
  });
}
var Dl = class {
  constructor(e, t, n = {}) {
    k(this, `renderer`, void 0), k(this, `scene`, void 0), k(this, `opts`, void 0), k(this, `glowDivisor`, 0), k(this, `glowBroken`, void 0), k(this, `glowChecks`, 0), k(this, `active`, !1), k(this, `level`, 0), k(this, `flare`, 0), k(this, `tint`, new Xe(1, 1, 1)), k(this, `accent`, new Xe()), k(this, `fighters`, []), k(this, `primed`, !1), k(this, `impactT`, -1), k(this, `drewInk`, !1), k(this, `drewFlip`, !1), k(this, `impactAt`, e => e.set(0, 1, 0)), k(this, `impactUv`, new _e(.5, .5)), k(this, `impactSeed`, 0), k(this, `rtA`, null), k(this, `rtB`, null), k(this, `tagCountdown`, 0), k(this, `quadScene`, new Ue()), k(this, `quadCam`, new le(-1, 1, 1, -1, 0, 1)), k(this, `blur`, void 0), k(this, `add`, void 0), k(this, `grade`, void 0), k(this, `burst`, void 0), k(this, `silhouette`, new h({
      color: 0
    })), k(this, `prevClear`, new Xe()), k(this, `hidden`, []), k(this, `probe`, new Uint8Array(4)), k(this, `size`, new _e()), k(this, `inkBg`, new Xe(16774888)), k(this, `flipBg`, new Xe(460554)), k(this, `inkColor`, new Xe(657930)), k(this, `white`, new Xe(16777215)), k(this, `at`, new O()), this.renderer = e, this.scene = t, this.opts = n, this.glowBroken = Ol(), this.blur = new Tl(El(xl, {
      tex: {
        value: null
      },
      dir: {
        value: new _e()
      }
    }, 0)), this.add = new Tl(El(Sl, {
      tex: {
        value: null
      },
      strength: {
        value: 0
      }
    }, 2)), this.grade = new Tl(El(Cl, {
      tint: {
        value: new Xe()
      },
      amount: {
        value: 0
      },
      vig: {
        value: 0
      },
      aspect: {
        value: 1
      }
    }, 4, {
      premultipliedAlpha: !0
    })), this.burst = new Tl(El(wl, {
      center: {
        value: this.impactUv
      },
      aspect: {
        value: 1
      },
      color: {
        value: new Xe()
      },
      seed: {
        value: 0
      }
    }, 1));
  }
  setFighters(e) {
    this.fighters = e, this.primed = !1, e.length || this.reset();
  }
  superStart(e) {
    this.active = !0, this.flare = 0, this.accent.set(e), this.tint.setRGB(1, 1, 1).lerp(this.accent, .55), this.tagCountdown = 0;
  }
  impact(e) {
    this.impactAt = e, this.impactT = 0, this.drewInk = !1, this.drewFlip = !1, this.impactSeed = Math.random() * 100, this.flare = 1;
  }
  superEnd() {
    this.active = !1;
  }
  reset() {
    this.active = !1, this.level = 0, this.flare = 0, this.impactT = -1;
  }
  update(e) {
    this.level = _l(this.level, +!!this.active, e, 1 / .35, 1 / .3), this.flare = Math.max(0, this.flare - e * 1.6), this.impactT >= 0 && (this.impactT += e);
  }
  get busy() {
    return this.level > .001 || this.impactT >= 0 || !this.primed && this.fighters.length > 0;
  }
  render(e, t) {
    !this.primed && this.fighters.length && this.prime(e);
    let n = this.impactT >= 0 ? gl(this.impactT, this.drewInk, this.drewFlip) : null;
    this.impactT >= 0 && n === null && (this.impactT = -1), n && this.fighters.length ? (this.drawImpact(e, n), n === `ink` ? this.drewInk = !0 : this.drewFlip = !0) : (t(), !(this.level <= .001) && (this.glowDivisor > 0 && !this.glowBroken && this.drawGlow(e), this.drawGrade(e)));
  }
  prime(e) {
    this.primed = !0;
    let t = [];
    for (let e of this.fighters) e.traverse(e => {
      t.push([e, e.frustumCulled]), e.frustumCulled = !1;
    });
    this.drawImpact(e, `ink`), this.renderer.compile(this.quadScene.add(this.blur.mesh, this.add.mesh, this.grade.mesh, this.burst.mesh), this.quadCam), this.quadScene.clear();
    for (let [e, n] of t) e.frustumCulled = n;
  }
  drawQuad(e) {
    this.quadScene.add(e.mesh), this.renderer.render(this.quadScene, this.quadCam), this.quadScene.remove(e.mesh);
  }
  drawImpact(e, t) {
    let n = this.renderer,
      r = this.scene,
      i = new Set(this.fighters);
    this.hidden.length = 0;
    for (let e of r.children) !i.has(e) && e.visible && !e.isLight && (e.visible = !1, this.hidden.push(e));
    for (let e of this.fighters) e.traverse(e => {
      e.visible && (e.isSprite || e.isPoints) && (e.visible = !1, this.hidden.push(e));
    });
    let a = r.background,
      o = r.fog,
      s = t === `ink`;
    r.background = s ? this.inkBg : this.flipBg, r.fog = null, this.silhouette.color.copy(s ? this.inkColor : this.accent), s || this.silhouette.color.multiplyScalar(1.6), r.overrideMaterial = this.silhouette;
    let c = n.shadowMap.autoUpdate;
    n.shadowMap.autoUpdate = !1, n.setRenderTarget(null), n.render(r, e), n.shadowMap.autoUpdate = c, r.overrideMaterial = null, r.background = a, r.fog = o;
    for (let e of this.hidden) e.visible = !0;
    this.hidden.length = 0;
    let l = this.impactAt(this.at).project(e);
    this.impactUv.set(l.x * .5 + .5, l.y * .5 + .5);
    let u = this.burst.material.uniforms;
    u.aspect.value = e.aspect, u.seed.value = this.impactSeed + (s ? 0 : 7), u.color.value.copy(s ? this.inkColor : this.white);
    let d = n.autoClear;
    n.autoClear = !1, this.drawQuad(this.burst), n.autoClear = d;
  }
  tagGlow() {
    this.tagCountdown-- > 0 || (this.tagCountdown = 6, this.scene.traverse(e => {
      if (e.isLight) {
        e.layers.enable(5);
        return;
      }
      let t = e.material;
      t && (Array.isArray(t) ? t : [t]).some(e => e.blending === 2) && e.layers.enable(5);
    }));
  }
  targets() {
    this.renderer.getDrawingBufferSize(this.size);
    let e = Math.max(16, Math.round(this.size.x / this.glowDivisor)),
      t = Math.max(16, Math.round(this.size.y / this.glowDivisor));
    if (!this.rtA || this.rtA.width !== e || this.rtA.height !== t) {
      this.rtA?.dispose(), this.rtB?.dispose();
      let n = {
        type: Qe,
        depthBuffer: !1,
        minFilter: ce,
        magFilter: ce
      };
      this.rtA = new ae(e, t, n), this.rtB = new ae(e, t, n);
    }
    return [this.rtA, this.rtB];
  }
  drawGlow(e) {
    let t = this.renderer,
      n = this.scene;
    this.tagGlow();
    let [r, i] = this.targets(),
      a = n.background,
      o = e.layers.mask,
      s = t.shadowMap.autoUpdate,
      c = t.autoClear;
    t.getClearColor(this.prevClear);
    let l = t.getClearAlpha();
    n.background = null, e.layers.set(5), t.shadowMap.autoUpdate = !1, t.setClearColor(0, 1), t.setRenderTarget(r), t.autoClear = !0, t.render(n, e), e.layers.mask = o, n.background = a, t.shadowMap.autoUpdate = s;
    let u = this.blur.material.uniforms,
      d = u.dir.value;
    for (let e of [1, 2]) u.tex.value = r.texture, d.set(e / r.width, 0), t.setRenderTarget(i), this.drawQuad(this.blur), u.tex.value = i.texture, d.set(0, e / r.height), t.setRenderTarget(r), this.drawQuad(this.blur);
    this.glowChecks < 3 && this.checkGlow(r), t.setRenderTarget(null), t.setClearColor(this.prevClear, l), t.autoClear = !1;
    let f = this.add.material.uniforms;
    f.tex.value = r.texture, f.strength.value = this.level * (.85 + .9 * this.flare) * (this.opts.glowGain ?? 1), this.drawQuad(this.add), t.autoClear = c;
  }
  checkGlow(e) {
    if (this.glowChecks++, [[.5, .5], [.1, .1], [.9, .1], [.1, .9], [.9, .9]].every(([t, n]) => (this.renderer.readRenderTargetPixels(e, Math.floor(e.width * t), Math.floor(e.height * n), 1, 1, this.probe), this.probe[0] > 250 && this.probe[1] > 250 && this.probe[2] > 250))) {
      this.glowBroken = !0;
      try {
        localStorage.setItem(yl, `1`);
      } catch {}
      this.opts.track?.(`cine_glow_broken`, {
        divisor: this.glowDivisor
      });
    }
  }
  drawGrade(e) {
    let t = this.renderer,
      n = this.grade.material.uniforms;
    n.tint.value.copy(this.tint), n.amount.value = this.level * (.28 + .25 * this.flare), n.vig.value = this.level * .42, n.aspect.value = e.aspect;
    let r = t.autoClear;
    t.autoClear = !1, this.drawQuad(this.grade), t.autoClear = r;
  }
  dispose() {
    this.rtA?.dispose(), this.rtB?.dispose();
    for (let e of [this.blur, this.add, this.grade, this.burst]) e.material.dispose(), e.mesh.geometry.dispose();
    this.silhouette.dispose();
  }
};
function Ol() {
  try {
    return localStorage.getItem(yl) === `1`;
  } catch {
    return !1;
  }
}
var kl = `rootY.rootZ.hipsF.hipsT.hipsS.spineF.spineT.spineS.chestF.chestT.headF.headT.headS.lShF.lShO.lShT.lEl.lHand.lWf.lWr.rShF.rShO.rShT.rEl.rHand.rWf.rWr.lThF.lThO.lKn.lAnk.rThF.rThO.rKn.rAnk`.split(`.`);
function Al() {
  let e = {};
  for (let t of kl) e[t] = 0;
  return e;
}
function jl(e) {
  return {
    ...e
  };
}
function F(e, t) {
  return {
    ...e,
    ...t
  };
}
function I(e, t, n, r = Al()) {
  for (let i of kl) r[i] = e[i] + (t[i] - e[i]) * n;
  return r;
}
var L = e => e < 0 ? 0 : e > 1 ? 1 : e,
  R = e => 1 - (1 - L(e)) ** 3,
  z = e => {
    let t = L(e);
    return t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  };
function Ml(e, t, n = 0) {
  let r = Math.max(.05, e - vt - n),
    i = t,
    a = gt + _t - 1e-6,
    o = Math.min(a, Math.max(.05, Math.hypot(r, i))),
    s = (gt * gt + _t * _t - o * o) / (2 * gt * _t),
    c = Math.PI - Math.acos(Math.max(-1, Math.min(1, s))),
    l = Math.atan2(i, r),
    u = (gt * gt + o * o - _t * _t) / (2 * gt * o);
  return {
    thF: l + Math.acos(Math.max(-1, Math.min(1, u))),
    kn: c
  };
}
function B(e, t, n, r = 0, i = 0) {
  let a = yt + e,
    o = Ml(a, t, r),
    s = Ml(a, n, i);
  return {
    lThF: o.thF,
    lKn: o.kn,
    lAnk: o.thF - o.kn,
    rThF: s.thF,
    rKn: s.kn,
    rAnk: s.thF - s.kn
  };
}
var Nl = {
  lShF: 1.05,
  lShO: .18,
  lShT: 0,
  lEl: 1.85,
  lHand: 0,
  rShF: .75,
  rShO: .22,
  rShT: 0,
  rEl: 2.15,
  rHand: 0
};
function V(e, t) {
  let n = Math.sin(e * 4.2) * .012,
    r = Math.sin(e * 1.3),
    i = Math.sin(e * 4.2 + .9),
    a = -.07 + n,
    o = F(Al(), {
      rootY: a,
      hipsT: -.25 + r * .04,
      hipsS: r * .025,
      spineF: .1 + n * 1.5,
      spineT: -.05 - r * .03,
      spineS: -r * .02,
      chestF: .04,
      headF: -.08 - n,
      headT: .3 + Math.sin(e * .7) * .05,
      lThO: .06,
      rThO: .1,
      ...Nl,
      ...B(a, .24 + r * .015, -.26 + r * .015)
    });
  return o.lShF += i * .04, o.rShF -= i * .035, o.lEl += i * .05, t === `modi` ? o.spineF = .05 + n : t === `didi` ? (o.spineF = .02 + n, o.headF = -.14 - n, o.rootY += Math.max(0, Math.sin(e * 6.3)) * .008) : t === `trump` ? (o.spineF = -.02 + n, o.chestF = -.04, o.headF = -.18 - n, o.hipsS = Math.sin(e * 1.3) * .02) : t === `yogi` ? (o.spineF = .03 + n * .6, o.chestF = 0, o.headF = -.05 - n * .5, o.rootY -= n * .4) : o.rootY += Math.max(0, Math.sin(e * 4.2)) * .012, o;
}
function Pl(e, t, n, r) {
  let i = V(e, r),
    a = t / .55 * Math.PI,
    o = n >= 0 ? 1 : -1,
    s = Math.sin(a) * o,
    c = Math.cos(a),
    l = -.07 + Math.abs(c) * .025;
  return F(i, {
    rootY: l,
    ...B(l, .24 + s * .13, -.26 - s * .13, Math.max(0, c) * .06, Math.max(0, -c) * .06),
    hipsT: i.hipsT + s * .08,
    spineT: -.05 - s * .1,
    spineF: i.spineF + o * .05,
    spineS: c * .03,
    lShF: i.lShF - s * .08,
    rShF: i.rShF + s * .08
  });
}
function Fl(e, t, n) {
  let r = -.42 + Math.sin(e * 4) * .008;
  return F(V(e, t), {
    rootY: r,
    spineF: .42,
    headF: -.3,
    lShF: n ? 1.3 : 1,
    lEl: n ? 2.2 : 1.7,
    rShF: n ? 1.1 : .8,
    rEl: 2.2,
    ...B(r, .3, -.18)
  });
}
function Il(e, t) {
  return F(V(e, t), {
    spineF: .18,
    headF: .2,
    lShF: 1.35,
    lShO: -.05,
    lEl: 2.4,
    rShF: 1.25,
    rShO: -.05,
    rEl: 2.45
  });
}
function Ll(e, t) {
  let n = L(1 - Math.abs(e) / 8);
  return F(V(0, t), {
    rootY: 0,
    spineF: .15,
    lThF: .5 + n * .7,
    lKn: .6 + n * 1.2,
    lAnk: .3,
    rThF: .2 + n * .6,
    rKn: .8 + n * 1,
    rAnk: .3,
    lShF: 1.3,
    lEl: 1.6,
    rShF: 1,
    rEl: 1.9
  });
}
function Rl(e, t) {
  switch (e) {
    case `jab`:
      return {
        windup: {
          lShF: 1.2,
          lEl: 2.1,
          spineT: -.1
        },
        strike: {
          lShF: 1.58,
          lShO: -.12,
          lShT: 0,
          lEl: .05,
          spineT: -.38,
          hipsT: -.35,
          rootZ: .06,
          headT: .4
        }
      };
    case `cross`:
      return {
        windup: {
          rShF: .8,
          rEl: 2.3,
          spineT: -.3
        },
        strike: {
          rShF: 1.6,
          rShO: -.3,
          rEl: .05,
          spineT: .45,
          hipsT: .15,
          rootZ: .1,
          lShF: 1,
          lEl: 2.2,
          headT: 0
        }
      };
    case `kick`:
      {
        let e = -.03;
        return {
          windup: {
            rThF: 1.3,
            rKn: 1.9,
            spineF: -.05,
            rootY: e
          },
          strike: {
            rootY: e,
            rThF: 1.45,
            rKn: .15,
            rAnk: .2,
            spineF: -.22,
            hipsT: .1,
            ...zl(e, .06)
          }
        };
      }
    case `finisher`:
    case `special2`:
      {
        let n = -.02,
          r = t === `rahul` && e === `special2` ? .9 : .6;
        return {
          windup: {
            rThF: 1.1,
            rThO: .4,
            rKn: 2,
            hipsT: r * .5,
            spineT: -.3,
            rootY: n
          },
          strike: {
            rootY: n,
            rThF: 1.5,
            rThO: .75,
            rKn: .05,
            rAnk: .2,
            hipsT: r,
            spineF: -.38,
            spineS: .15,
            spineT: -.2,
            lShO: .6,
            lShF: .6,
            lEl: 1,
            rShO: .5,
            rEl: 1.2,
            ...zl(n, -.02)
          }
        };
      }
    case `uppercut`:
      {
        let e = -.3;
        return {
          windup: {
            rootY: e,
            ...B(e, .32, -.3),
            spineF: .4,
            spineT: -.25,
            lShF: .2,
            lShO: .1,
            lEl: 1.7
          },
          strike: {
            rootY: .03,
            ...B(.03, .16, -.3),
            spineF: -.28,
            spineT: -.3,
            hipsT: -.4,
            lShF: 2.85,
            lShO: -.1,
            lEl: .45,
            rShF: .9,
            rEl: 2.2,
            headF: -.35,
            rootZ: .05
          }
        };
      }
    case `roundhouse`:
      return {
        windup: {
          rootY: 0,
          hipsT: -.9,
          spineT: .3,
          rThF: .7,
          rThO: .3,
          rKn: 1.7,
          ...zl(0, .05)
        },
        strike: {
          rootY: 0,
          hipsT: 1.1,
          spineT: -.45,
          spineF: -.5,
          spineS: .25,
          rThF: 1.75,
          rThO: 1,
          rKn: .05,
          rAnk: .2,
          lShF: .5,
          lShO: 1,
          lEl: .5,
          rShF: .3,
          rShO: .9,
          rEl: .6,
          headT: .6,
          ...zl(0, 0)
        }
      };
    case `lowJab`:
      {
        let e = -.42;
        return {
          windup: {
            lShF: .9,
            lEl: 2,
            rootY: e,
            spineF: .42
          },
          strike: {
            rootY: e,
            spineF: .5,
            lShF: 1.2,
            lShO: -.1,
            lEl: .08,
            spineT: -.35,
            ...B(e, .3, -.18)
          }
        };
      }
    case `sweep`:
      {
        let e = -.55,
          t = Ml(yt + e, -.32);
        return {
          windup: {
            rootY: -.45,
            spineF: .5,
            hipsT: -.3,
            ...B(-.45, .3, -.2)
          },
          strike: {
            rootY: e,
            spineF: .6,
            hipsT: .55,
            spineT: -.4,
            lThF: 1.12,
            lThO: .35,
            lKn: .05,
            lAnk: .9,
            rThF: t.thF,
            rKn: t.kn,
            rAnk: t.thF - t.kn,
            lShF: .6,
            lShO: .6,
            lEl: .6,
            rShF: .4,
            rShO: .3,
            rEl: .5
          }
        };
      }
    case `special1`:
      return t === `modi` || t === `didi` || t === `trump` || t === `yogi` ? {
        windup: {
          rShF: .2,
          rEl: 2,
          rHand: 1,
          spineT: -.4,
          rootY: -.12
        },
        strike: {
          rShF: 1.55,
          rShO: -.2,
          rShT: -.4,
          rEl: 0,
          rHand: 1,
          spineT: .5,
          spineF: .2,
          hipsT: .2,
          rootZ: .15,
          rootY: -.12,
          ...B(-.12, .42, -.36),
          headT: .05
        }
      } : {
        windup: {
          rShF: .3,
          rEl: 1.6,
          rootY: -.25,
          spineF: .35,
          spineT: -.3,
          ...B(-.25, .3, -.3)
        },
        strike: {
          rShF: 2.75,
          rShO: -.15,
          rEl: .6,
          spineF: -.25,
          spineT: .35,
          rootY: .02,
          rootZ: .08,
          ...B(.02, .2, -.3),
          headF: -.3
        }
      };
    case `grab`:
      return {
        windup: {
          lShF: .9,
          lEl: 1.4,
          rShF: .9,
          rEl: 1.4,
          spineF: .05,
          lHand: 1,
          rHand: 1
        },
        strike: {
          lShF: 1.5,
          lShO: -.15,
          lEl: .25,
          rShF: 1.5,
          rShO: -.15,
          rEl: .25,
          lHand: 1,
          rHand: 1,
          spineF: .28,
          spineT: 0,
          hipsT: -.1,
          rootZ: .1,
          headT: .2
        }
      };
    case `landing`:
      return {
        windup: {},
        strike: {}
      };
    case `airPunch`:
      return {
        windup: {
          lShF: .9,
          lEl: 2
        },
        strike: {
          lShF: 1.25,
          lShO: -.1,
          lEl: .05,
          spineT: -.3,
          spineF: .2
        }
      };
    case `airKick`:
      return {
        windup: {
          lThF: 1.4,
          lKn: 1.9
        },
        strike: {
          lThF: 1.15,
          lKn: .05,
          lAnk: .3,
          rThF: .6,
          rKn: 1.7,
          spineF: -.2,
          lShF: .4,
          lShO: .5,
          rShF: 1.2,
          rEl: 1.8
        }
      };
  }
}
function zl(e, t) {
  let n = Ml(yt + e, t);
  return {
    lThF: n.thF,
    lKn: n.kn,
    lAnk: n.thF - n.kn
  };
}
function Bl(e, t) {
  let n = e.attack,
    r = n.def,
    i = r.air ? Ll(e.vy, e.char.id) : r.crouching || r.id === `landing` ? Fl(t, e.char.id, !1) : V(t, e.char.id),
    a = Rl(r.id, e.char.id),
    o = F(i, a.windup),
    s = F(i, a.strike);
  if (n.frame <= r.startup) {
    let e = n.frame / Math.max(1, r.startup);
    return e < .6 ? I(i, o, R(e / .6)) : I(o, s, R((e - .6) / .4));
  }
  return n.frame <= r.startup + r.active ? s : I(s, i, z((n.frame - r.startup - r.active) / Math.max(1, r.recovery)));
}
function Vl(e, t) {
  let n = V(t, e.char.id),
    r = L(e.stateFrames / 4),
    i = L((e.stateFrames - 4) / Math.max(1, e.stun + e.stateFrames - 4)),
    a = Math.sin(e.stateFrames * .9) * Math.exp(-e.stateFrames * .18) * .25,
    o = (1 - i * .75) * R(r),
    s = e.lastHitHeight === `low`,
    c = e.lastHitHeight === `high`,
    l = I(n, F(n, {
      spineF: s ? .55 : c ? -.5 : -.3,
      spineT: n.spineT + (c ? .25 : .1),
      chestF: s ? .2 : -.2,
      headF: s ? .45 : c ? -.7 : -.45,
      headT: n.headT + (c ? .35 : .15),
      headS: .25 + a,
      lShF: .45,
      lShO: .55,
      lEl: .75,
      rShF: .25,
      rShO: .7,
      rEl: .55,
      rootY: s ? -.18 : -.1,
      ...B(s ? -.18 : -.1, .16, -.34),
      lHand: 1,
      rHand: 1
    }), o);
  return l.spineS += a * .4, l;
}
function Hl(e) {
  let t = L(e.stateFrames / 20);
  return F(Al(), {
    rootY: -.1,
    hipsF: -.4 - t * 1,
    spineF: -.3,
    headF: -.5,
    lShF: 2.2,
    lShO: .7,
    lEl: .5,
    lHand: 1,
    rShF: 2,
    rShO: .8,
    rEl: .6,
    rHand: 1,
    lThF: .7,
    lKn: .9,
    rThF: .4,
    rKn: .6
  });
}
function Ul(e, t = 0) {
  return F(Al(), {
    rootY: -(yt - .13),
    hipsF: -Math.PI / 2,
    spineF: .04,
    headF: -.15 + Math.sin(e * 30) * t,
    headT: .5,
    lShF: .3,
    lShO: 1.1,
    lEl: .4,
    lHand: 1,
    rShF: .5,
    rShO: 1,
    rEl: .7,
    rHand: 1,
    lThF: .15,
    lThO: .15,
    lKn: .2,
    lAnk: .4,
    rThF: .35,
    rThO: .1,
    rKn: .7,
    rAnk: .4
  });
}
function Wl(e, t) {
  if (!e.grounded) return Hl(e);
  let n = L(e.downFrames / 8);
  return I(Hl(e), Ul(t), R(n));
}
function Gl(e, t) {
  let n = e.stateFrames / 24,
    r = F(Fl(t, e.char.id, !0), {
      rootY: -.6,
      hipsF: -.4,
      spineF: .8
    });
  return n < .5 ? I(Ul(t), r, z(n / .5)) : I(r, V(t, e.char.id), z((n - .5) / .5));
}
function Kl(e, t) {
  return F(V(e, t), {
    rootY: -.1,
    spineF: -.2,
    headF: -.35,
    lShF: .8,
    lShO: .7,
    lEl: 1.3,
    lHand: 1,
    rShF: .9,
    rShO: .6,
    rEl: 1.4,
    rHand: 1
  });
}
function ql(e, t) {
  let n = V(e, t);
  if (t === `modi`) {
    let t = Math.sin(e * 2) * .08;
    return F(n, {
      rootY: 0,
      ...B(0, .1, -.1),
      hipsT: 0,
      spineT: 0,
      spineF: -.05,
      headT: .6,
      headF: -.1,
      lShF: .5 + t,
      lShO: 1,
      lShT: .6,
      lEl: .5,
      lHand: 1,
      rShF: .5 - t,
      rShO: 1,
      rShT: .6,
      rEl: .5,
      rHand: 1
    });
  }
  if (t === `didi`) {
    let t = Math.sin(e * 9) * .22;
    return F(n, {
      rootY: 0,
      ...B(0, .1, -.12),
      hipsT: .1,
      hipsS: .05,
      spineT: .05,
      spineS: -.05,
      headT: .45,
      headF: -.18,
      headS: t * .25,
      rShF: 1.45,
      rShO: .05,
      rShT: t,
      rEl: .55,
      rHand: .35,
      lShF: -.15,
      lShO: .55,
      lShT: -.4,
      lEl: 1.75,
      lHand: 0
    });
  }
  if (t === `trump`) {
    let t = Math.sin(e * 3.2);
    return F(n, {
      rootY: 0,
      ...B(0, .12, -.12),
      hipsT: 0,
      spineT: .05,
      spineF: -.06,
      chestF: -.05,
      headT: .55,
      headF: -.22 + Math.abs(t) * .05,
      headS: t * .06,
      lShF: 1.05,
      lShO: .25 + t * .22,
      lShT: .35,
      lEl: 1.1,
      lHand: 1,
      rShF: 1.05,
      rShO: .25 + t * .22,
      rShT: .35,
      rEl: 1.1,
      rHand: 1
    });
  }
  return t === `yogi` ? eu(e, t) : F(n, {
    rootY: 0,
    ...B(0, .12, -.12),
    hipsT: 0,
    spineT: .1,
    headT: .6,
    rShF: 1.3,
    rShO: .3,
    rShT: 0,
    rEl: 1.4,
    rHand: 1,
    lShF: .1,
    lShO: .15,
    lEl: .2,
    lHand: 1
  });
}
function Jl(e, t) {
  let n = e * 132 / 60,
    r = n % 4,
    i = Math.floor(n) % 2 == 0 ? 1 : -1,
    a = n % 1,
    o = -.08 + Math.abs(Math.sin(n * Math.PI)) * .05,
    s = F(V(e, t), {
      hipsT: 0,
      spineT: 0,
      headT: .6,
      headF: -.05
    });
  if (r < 2) {
    let e = Math.sin(a * Math.PI) ** 2,
      t = i * .14;
    return F(s, {
      rootY: o,
      ...B(o, .12 + t, -.12 + t, i > 0 ? 0 : .08 * e, i > 0 ? .08 * e : 0),
      spineS: -t * .8,
      headS: t * .6,
      spineF: .06,
      lShF: 1.3 + e * 1.35,
      lShO: .9 - e * 1.15,
      lShT: .2,
      lEl: .9 - e * .5,
      lHand: 1,
      rShF: 1.3 + e * 1.35,
      rShO: .9 - e * 1.15,
      rShT: .2,
      rEl: .9 - e * .5,
      rHand: 1
    });
  }
  let c = (r - 2) / 2,
    l = z(c) * Math.PI * 2,
    u = Math.sin(n * Math.PI * 2) * .35;
  return F(s, {
    rootY: o - .03,
    ...B(o - .03, .1, -.1, Math.max(0, Math.sin(c * Math.PI * 4)) * .07, 0),
    hipsT: l,
    spineS: .1,
    headF: -.15,
    lShF: 2.75,
    lShO: .35 + u,
    lEl: .5,
    lHand: 1,
    rShF: 2.75,
    rShO: .35 - u,
    rEl: .5,
    rHand: 1
  });
}
function Yl(e, t) {
  let n = e * 132 / 60,
    r = Math.floor(n) % 2 == 0 ? 1 : -1,
    i = n % 1,
    a = Math.sin(i * Math.PI),
    o = Math.abs(Math.sin(n * Math.PI * 2)) * .12,
    s = -.12 + a * .09,
    c = a * .95,
    l = F(V(e, t), {
      hipsT: r * .18,
      spineT: -r * .12,
      headT: .55
    }),
    u = B(s, .08, -.08),
    d = r > 0 ? {
      lThF: .3 + c,
      lKn: .4 + c * 1.3,
      lAnk: .4
    } : {
      rThF: .3 + c,
      rKn: .4 + c * 1.3,
      rAnk: .4
    };
  return F(l, {
    rootY: s,
    ...u,
    ...d,
    spineF: -.12 + a * .06,
    spineS: r * .08,
    headF: -.25 + o,
    headS: -r * .1,
    lShF: 2.55 + (r > 0 ? a * .3 : 0),
    lShO: .55 + o,
    lShT: .3,
    lEl: .35,
    lHand: 0,
    rShF: 2.55 + (r < 0 ? a * .3 : 0),
    rShO: .55 + o,
    rShT: .3,
    rEl: .35,
    rHand: 0
  });
}
function Xl(e, t) {
  let n = e * 132 / 60,
    r = n % 8,
    i = Math.floor(n) % 2 == 0 ? 1 : -1,
    a = n % 1,
    o = Math.sin(n * Math.PI) * .16,
    s = -.06 - Math.abs(Math.sin(n * Math.PI)) * .05,
    c = Math.sin(a * Math.PI),
    l = r >= 6 ? z((r - 6) / 2) * Math.PI * 2 : 0,
    u = F(V(e, t), {
      hipsT: 0,
      spineT: 0,
      headT: .6,
      headF: -.1
    }),
    d = i > 0 ? `r` : `l`;
  return F(u, {
    rootY: s,
    ...B(s, .1 + o * .5, -.1 + o * .5, i > 0 ? .05 * c : 0, i < 0 ? .05 * c : 0),
    hipsS: o * .6,
    hipsT: l,
    spineS: -o * .7,
    headS: o * .5,
    spineF: .04,
    rShF: d === `r` ? 2.5 + c * .25 : .7,
    rShO: d === `r` ? .25 : .5,
    rShT: c * .4,
    rEl: d === `r` ? .6 : 1.4,
    rHand: 1,
    lShF: d === `l` ? 2.5 + c * .25 : .7,
    lShO: d === `l` ? .25 : .5,
    lShT: c * .4,
    lEl: d === `l` ? .6 : 1.4,
    lHand: 1
  });
}
function Zl(e, t) {
  let n = e * 132 / 60,
    r = n % 8,
    i = Math.sin(n * Math.PI * .5),
    a = -.07 + Math.abs(Math.sin(n * Math.PI)) * .035,
    o = F(V(e, t), {
      hipsT: 0,
      spineT: 0,
      headT: .6,
      headF: -.08
    }),
    s = i * .12,
    c = F(o, {
      rootY: a,
      ...B(a, .12 + s, -.12 + s),
      hipsS: -i * .05,
      spineS: i * .09,
      spineT: i * .12,
      headS: -i * .08,
      spineF: .06,
      lShF: 1.05 + i * .32,
      lShO: .2 - i * .12,
      lShT: .15,
      lEl: 1.25 - i * .2,
      lHand: 0,
      rShF: 1.05 - i * .32,
      rShO: .2 + i * .12,
      rShT: .15,
      rEl: 1.25 + i * .2,
      rHand: 0
    });
  if (r < 6) return c;
  let l = Math.sin((r - 6) / 2 * Math.PI);
  return I(c, F(o, {
    rootY: -.04,
    ...B(-.04, .1, -.1),
    spineF: .42,
    headF: .3,
    ...$l
  }), z(l));
}
function Ql(e, t) {
  let n = e * 132 / 60,
    r = Math.sin(n * Math.PI),
    i = -.05 - Math.abs(r) * .03;
  return F(F(V(e, t), {
    hipsT: 0,
    spineT: 0,
    headT: .6,
    headF: -.2
  }), {
    rootY: i,
    ...B(i, .12, -.12),
    hipsS: r * .06,
    spineT: r * .25,
    spineS: -r * .05,
    headS: r * .08,
    lShF: .9 + r * .3,
    lShO: .35,
    lShT: .2,
    lEl: 1.9,
    lHand: 0,
    rShF: .9 - r * .3,
    rShO: .35,
    rShT: .2,
    rEl: 1.9,
    rHand: 0
  });
}
var $l = {
  lShF: .45,
  lShO: .15,
  lShT: -.85,
  lEl: 1.65,
  lHand: 1,
  lWf: 1.1,
  lWr: 0,
  rShF: .45,
  rShO: .15,
  rShT: -.85,
  rEl: 1.65,
  rHand: 1,
  rWf: 1.1,
  rWr: 0
};
function eu(e, t) {
  let n = Math.max(0, Math.sin(e * 1.6)) ** 2;
  return F(V(e, t), {
    rootY: 0,
    ...B(0, .1, -.1),
    hipsT: 0,
    hipsS: 0,
    spineT: 0,
    spineS: 0,
    spineF: .04 + n * .08,
    chestF: 0,
    headT: .45,
    headS: 0,
    headF: -.04 + n * .22,
    ...$l
  });
}
var tu = 2.6;
function nu(e, t) {
  if (t === `yogi`) return eu(e, t);
  let n = F(V(e, t), {
      rootY: 0,
      ...B(0, .11, -.11),
      hipsT: 0,
      hipsS: 0,
      spineT: 0,
      spineS: 0,
      spineF: .02,
      chestF: 0,
      headF: 0,
      headS: 0,
      headT: .35,
      lShF: .05,
      lShO: .12,
      lShT: 0,
      lEl: .25,
      lHand: 1,
      rShF: .05,
      rShO: .12,
      rShT: 0,
      rEl: .25,
      rHand: 1
    }),
    r = Math.floor(e / (tu * 4)),
    i = [e => {
      let t = .08 * Math.sin(e * 2.4),
        i = r % 2 == 0 ? `r` : `l`,
        a = i === `r` ? `l` : `r`,
        o = {
          headT: .5,
          spineT: i === `r` ? .1 : -.1
        },
        s = (e, t, n) => o[`${e}${t}`] = n;
      return s(i, `ShF`, 1.45), s(i, `ShO`, -.95 - t), s(i, `ShT`, 0), s(i, `El`, .08), s(a, `ShF`, 1.05), s(a, `ShO`, -.45), s(a, `ShT`, -.2), s(a, `El`, 1.75), s(a, `Hand`, .6), F(n, o);
    }, e => {
      let t = Math.sin(e * 1.3);
      return F(n, {
        spineS: t * .22,
        chestF: -.03,
        headS: t * .15,
        headF: -.1,
        lShF: 2.85,
        lShO: .15 - t * .15,
        lEl: .35,
        rShF: 2.85,
        rShO: .15 + t * .15,
        rEl: .35
      });
    }, e => {
      let t = e * 2.2;
      return F(n, {
        headS: Math.sin(t) * .3,
        headF: Math.cos(t) * .25,
        headT: .35 + Math.sin(t) * .1,
        lShF: -.15,
        lShO: .55,
        lShT: -.4,
        lEl: 1.7,
        lHand: .4,
        rShF: -.15,
        rShO: .55,
        rShT: -.4,
        rEl: 1.7,
        rHand: .4
      });
    }, e => {
      let t = -.04 + Math.abs(Math.sin(e * 7)) * .03,
        r = Math.sin(e * 14) * .25;
      return F(n, {
        rootY: t,
        ...B(t, .11, -.11),
        spineF: .06,
        headF: .05,
        hipsS: Math.sin(e * 7) * .03,
        lShF: .15 + r,
        lShO: .3,
        lEl: .3 + Math.abs(r),
        lHand: 1,
        rShF: .15 - r,
        rShO: .3,
        rEl: .3 + Math.abs(r),
        rHand: 1
      });
    }],
    a = e / tu,
    o = Math.floor(a) % i.length,
    s = z(L((a % 1 - .75) / .25)),
    c = i[o](e);
  return s > 0 ? I(c, i[(o + 1) % i.length](e), s) : c;
}
function ru(e, t) {
  return t === `didi` ? Xl(e, t) : t === `trump` ? Ql(e, t) : t === `yogi` ? Zl(e, t) : t === `modi` ? Jl(e, t) : Yl(e, t);
}
function iu(e, t) {
  let n = t.time + e.side * .7,
    r = e.char.id;
  switch (e.state) {
    case `idle`:
      return e.holdingBack && t.threatened ? Il(n, r) : V(n, r);
    case `walk`:
      return e.holdingBack && t.threatened ? Il(n, r) : Pl(n, e.walkDistance, e.moveRel, r);
    case `crouch`:
      return Fl(n, r, e.holdingBack);
    case `jump`:
      return e.attack && e.attackPhase !== `recovery` ? Bl(e, n) : Ll(e.vy, r);
    case `attack`:
      return e.attack ? Bl(e, n) : V(n, r);
    case `hitstun`:
      return Vl(e, n);
    case `blockstun`:
      return e.crouching ? Fl(n, r, !0) : Il(n, r);
    case `knockdown`:
    case `ko`:
      return Wl(e, n);
    case `getup`:
      return Gl(e, n);
    case `victory`:
      return ru(e.stateFrames / 60, r);
    case `intro`:
      return ql(n, r);
    case `frozen`:
      return Kl(n, r);
    case `super`:
      return V(n, r);
  }
}
var au = new O(0, 1, 0),
  ou = class e {
    constructor(e) {
      k(this, `d`, void 0), k(this, `t`, 0), k(this, `casterPose`, null), k(this, `targetPose`, null), k(this, `casterClip`, null), k(this, `targetClip`, null), k(this, `targetTf`, null), k(this, `timeScale`, 1), k(this, `done`, !1), k(this, `interceptShield`, null), k(this, `onImpact`, null), k(this, `parried`, !1), k(this, `parryClock`, 0), k(this, `parryTapAt`, null), k(this, `v1`, new O()), k(this, `v2`, new O()), k(this, `v3`, new O()), this.d = e;
    }
    parryOpen() {
      return !1;
    }
    tryParry() {
      this.parried || this.parryTapAt !== null || (this.parryOpen() ? this.parry() : this.parryTapAt = this.parryClock);
    }
    parry() {
      this.parried = !0;
    }
    parryBurst() {
      let e = this.d,
        t = this.targetChest(this.v1);
      e.fx.particles.emit(t, {
        count: 60,
        speed: 7,
        color: 16765803,
        life: .6,
        size: .12,
        gravity: 5,
        drag: 1.4
      }), e.fx.shockwave(t, 16765803, .35, 1.1, !0), e.audio.block(), e.audio.stampSlam(), e.flash(`rgba(255,236,170,0.85)`, 200), e.cam.shake(.45, .4), e.popup(`PARRIED!`, this.v2.set(e.target.x, 3, .6), `#ffd36b`), e.speech(`target`, `Block!`), e.arena.cheer(1.2);
    }
    advance(e, t) {
      this.t += e * (this.t < t ? bt : 1);
      let n = this.d.clipTime();
      n !== null && this.t < t && Math.abs(n - this.t) < 1 && (this.t += (n - this.t) * .08);
    }
    followClip(e) {
      let t = this.d.clipTime();
      if (t === null) return;
      let n = e(t / bt);
      Math.abs(n - this.t) < .5 && (this.t += (n - this.t) * .15);
    }
    landSuperHit(t, n, r, i, a = xt) {
      if (this.interceptShield?.()) return;
      if (this.parryTapAt !== null && this.parryClock - this.parryTapAt <= e.PARRY_WINDOW) {
        this.parry(), this.parryBurst(), this.done = !0;
        return;
      }
      let o = this.d.target;
      o.hp = Math.max(0, t - 100 * a), this.onImpact?.(), o.hp <= 0 ? o.knockOut(n, r, i) : (o.attack = null, o.forceState(`knockdown`), o.vx = n * r, o.vy = i, o.grounded = !1, o.downFrames = 0);
    }
    layFlat() {
      let e = this.d.target;
      e.vx = 0, e.vy = 0, e.y = 0, e.grounded = !0, e.stateFrames = 120, e.downFrames = 8;
    }
    settleTarget(e) {
      let t = this.d.target;
      t.state === `frozen` && t.y > 0 && (t.y = Math.max(0, t.y - 5 * e));
    }
    targetChest(e) {
      return e.set(this.d.target.x, this.d.target.y + 1.25, 0);
    }
  };
k(ou, `PARRY_WINDOW`, .15);
function su() {
  let e = new x(),
    t = new x();
  e.add(t);
  let n = new E({
      color: 16765803,
      emissive: 16747024,
      emissiveIntensity: .75,
      metalness: .7,
      roughness: .3,
      side: 2
    }),
    r = new E({
      color: 16773552,
      emissive: 16756784,
      emissiveIntensity: 1.15,
      metalness: .4,
      roughness: .3,
      side: 2
    }),
    i = (e, n, r = 0, i = 0, a = 0) => {
      let o = new C(e, n);
      return o.position.set(r, i, 0), o.rotation.z = a, t.add(o), o;
    };
  i(new pe(1, .07, 10, 64), n), i(new pe(.82, .03, 8, 64), r), i(new pe(.42, .05, 8, 48), n), i(new ge(.2, 32), r);
  for (let e = 0; e < 16; e++) {
    let t = e / 16 * Math.PI * 2;
    i(new T(.04, .6, .03), n, Math.cos(t) * .62, Math.sin(t) * .62, t - Math.PI / 2);
  }
  let a = new ie(.1, .32, 4);
  for (let e = 0; e < 32; e++) {
    let t = e / 32 * Math.PI * 2;
    i(a, r, Math.cos(t) * 1.15, Math.sin(t) * 1.15, t - Math.PI / 2 - .5).scale.set(1, 1, .35);
  }
  let o = new C(new he(.25, 1.3, 64), new h({
    color: 16756800,
    transparent: !0,
    opacity: 0,
    blending: 2,
    depthWrite: !1,
    side: 2
  }));
  e.add(o);
  let s = M(16751136, 3.4, .4);
  e.add(s);
  let l = M(16769162, 1.2, .55);
  e.add(l);
  let u = new c(16752704, 0, 9, 2);
  return e.add(u), {
    root: e,
    spinner: t,
    light: u,
    glow: s,
    halo: l,
    blur: o
  };
}
var cu = class e extends ou {
  constructor(t) {
    super(t), k(this, `GROW_START`, .25), k(this, `WIND`, 7.6), k(this, `IMPACT`, 8.6), k(this, `RETURN_END`, 9.7), k(this, `END`, 10.8), k(this, `FLOAT_H`, 1.9), k(this, `MAX_SCALE`, 1.4), k(this, `chakra`, su()), k(this, `impactDone`, !1), k(this, `released`, !1), k(this, `throwFrom`, new O()), k(this, `impactPoint`, new O()), k(this, `scale`, .001), k(this, `sparkAcc`, 0), k(this, `spinQuat`, new Ve()), t.scene.add(this.chakra.root), this.chakra.root.scale.setScalar(.001), t.audio.charge(e.RELEASE / bt, `chakra`), t.audio.startSuperBed(e.RELEASE / bt, `chakra`);
  }
  floatPose(e, t = 1) {
    let n = this.d.caster.char.id,
      r = Math.sin(e * 2.2) * .05;
    return F(V(e, n), {
      rootY: 0,
      rootZ: 0,
      hipsT: 0,
      spineT: .05,
      spineF: -.05 + r,
      spineS: .04,
      headF: -.35 * t,
      headT: .35,
      rShF: .2 + 2.85 * t,
      rShO: .12,
      rShT: 0,
      rEl: .08,
      rHand: 1,
      lShF: .25,
      lShO: .55,
      lShT: .4,
      lEl: .35,
      lHand: 1,
      lThF: .12,
      lThO: .04,
      lKn: .3,
      lAnk: .7,
      rThF: .22,
      rThO: .04,
      rKn: .45,
      rAnk: .7
    });
  }
  windPose(e) {
    return F(this.floatPose(e), {
      rShF: 2.7,
      rShO: .45,
      rShT: .5,
      rEl: .7,
      spineT: -.45,
      spineF: -.15,
      headT: .6,
      headF: -.1
    });
  }
  throwPose(e) {
    return F(this.floatPose(e, 0), {
      rShF: 1.5,
      rShO: -.25,
      rEl: .05,
      rHand: 1,
      spineF: .35,
      spineT: .45,
      headF: .1,
      headT: .1,
      lShF: -.3,
      lShO: .4
    });
  }
  growScale(t) {
    if (t < this.GROW_START) return .001;
    let n = L((t - this.GROW_START) / (e.RELEASE - this.GROW_START));
    return .02 + (this.MAX_SCALE - .02) * n ** 1.2;
  }
  step(t) {
    let n = this.d,
      {
        RISE: r,
        RELEASE: i
      } = e;
    this.advance(t, i);
    let a = this.t,
      o = n.caster,
      s = o.facing;
    this.settleTarget(t);
    let c = this.IMPACT + .7;
    o.y = a < r ? this.FLOAT_H * z(a / r) : a < c ? this.FLOAT_H + Math.sin((a - r) * 2.4) * .06 : Math.max(0, this.FLOAT_H * (1 - z((a - c) / 1))), this.casterPose = a < this.WIND ? this.floatPose(a) : a < i ? I(this.floatPose(a), this.windPose(a), R((a - this.WIND) / (i - this.WIND))) : a < i + .2 ? I(this.windPose(a), this.throwPose(a), R((a - i) / .2)) : a < this.RETURN_END ? I(this.throwPose(a), this.floatPose(a), z((a - this.IMPACT) / .8)) : I(this.floatPose(a), V(a, o.char.id), z((a - this.RETURN_END) / .9)), this.impactDone ? (this.targetPose = null, n.target.update(et(), o.x)) : this.targetPose = F(Kl(a, n.target.char.id), {
      headF: -.55 - Math.min(.3, a * .05)
    });
    let l = this.chakra,
      u = n.casterRig.handWorld(`r`, this.v1);
    a < i && (this.scale = this.growScale(a) * (1 + Math.sin(a * 9) * .015));
    let d = 3 + Math.min(a, i) * 3.2;
    l.spinner.rotation.z += d * t * s;
    let f = 0;
    if (a < i) l.root.position.set(u.x, u.y + .06 + .1 * this.scale, u.z), this.throwFrom.copy(l.root.position);else if (a < this.IMPACT) {
      this.released || (this.released = !0, n.audio.superRelease(`chakra`), n.audio.whoosh(), n.cam.shake(.12, .3));
      let e = z((a - i) / (this.IMPACT - i));
      this.targetChest(this.v2), l.root.position.lerpVectors(this.throwFrom, this.v2, e), l.root.position.y += Math.sin(e * Math.PI) * .5, l.root.position.z += Math.sin(e * Math.PI) * .9, f = -.18 * s, n.fx.particles.emit(l.root.position, {
        count: 8,
        speed: 1.5,
        color: 16756784,
        life: .45,
        size: .55,
        drag: 2,
        jitter: .6
      });
    } else if (a < this.RETURN_END) {
      let e = z((a - this.IMPACT) / (this.RETURN_END - this.IMPACT));
      this.v3.set(u.x, u.y + .2, u.z), l.root.position.lerpVectors(this.impactPoint, this.v3, e), l.root.position.y += Math.sin(e * Math.PI) * 1.4, l.root.position.z -= Math.sin(e * Math.PI) * 1.2, this.scale = this.MAX_SCALE * (1 - e * .93);
    } else this.scale = Math.max(.001, this.scale - t * .6);
    l.root.rotation.set(-Math.PI / 2 + Math.sin(a * 1.7) * .04, 0, f + Math.cos(a * 1.3) * .04), l.root.scale.setScalar(this.scale);
    let p = Math.max(this.scale, .001);
    if (l.glow.scale.setScalar(Math.max(.45, 3.2 * p) / p), l.halo.scale.setScalar(Math.max(.25, 1.2 * p) / p), l.light.intensity = 1.5 + this.scale * 6 + Math.sin(a * 20) * 1.2, l.glow.material.opacity = .32 + Math.sin(a * 13) * .1, l.blur.material.opacity = L((d - 8) / 30) * .32, a > this.GROW_START && a < this.IMPACT) {
      for (this.sparkAcc += t * (15 + this.scale * 50), l.spinner.getWorldQuaternion(this.spinQuat); this.sparkAcc > 1;) {
        --this.sparkAcc;
        let e = Math.random() * Math.PI * 2;
        this.v2.set(Math.cos(e) * 1.15, Math.sin(e) * 1.15, 0), l.spinner.localToWorld(this.v2), this.v3.set(-Math.sin(e), Math.cos(e), 0).applyQuaternion(this.spinQuat).multiplyScalar(s), n.fx.particles.emit(this.v2, {
          count: 1,
          speed: 3 + this.scale * 3,
          color: 16760896,
          life: .35,
          size: .12 + this.scale * .08,
          drag: 2,
          dir: this.v3,
          spread: .25
        });
      }
      a < this.WIND && Math.random() < .5 && (this.v2.set(o.x + (Math.random() - .5) * .8, o.y + Math.random() * 1.6, (Math.random() - .5) * .6), n.fx.particles.emit(this.v2, {
        count: 1,
        speed: 1.2,
        color: 16747034,
        life: .9,
        size: .3,
        gravity: -2,
        dir: au,
        spread: .2
      }));
    }
    a > .6 && a < r && Math.random() < .3 && n.fx.dust(this.v2.set(o.x, .05, 0), .3), !this.impactDone && a >= this.IMPACT && (this.impactDone = !0, this.impactPoint.copy(l.root.position), this.landSuperHit(n.target.hp, s, 4.6, 8.5), n.fx.hitSpark(this.impactPoint, 2, !1, s), n.fx.particles.emit(this.impactPoint, {
      count: 160,
      speed: 11,
      color: 16756784,
      life: .9,
      size: .3,
      gravity: 4,
      drag: 1.8
    }), n.fx.shockwave(this.impactPoint, 16760912, .6, 1.1, !0), n.fx.shockwave(this.v2.set(n.target.x, .03, 0), 16751136, .8, 1.6), n.flash(`rgba(255,210,120,0.9)`, 260), n.cam.shake(.5, .7), n.audio.boom(), n.arena.cheer(1.5));
    let m = l.root.position,
      h = this.v2,
      g = this.v3;
    if (a < r) h.set(o.x, o.y + 1.7, 0), g.set(o.x + s * 2.4, .7 + o.y * .4, 4.4), n.cam.set(g, h, a < .2 ? 10 : 3, 40);else if (a < 5.2) {
      let e = .5 + (a - r) * .32;
      h.set(m.x, m.y - 1, 0);
      let t = 4.6 + this.scale * 1.2;
      g.set(m.x + s * Math.sin(e) * t, m.y + 1.3 + this.scale * .6, Math.cos(e) * t), n.cam.set(g, h, 2.2, 42);
    } else if (a < this.WIND) h.set(o.x + s * .8, m.y - 1.5, 0), g.set(o.x + s * 2, m.y + 2.6, 9), n.cam.set(g, h, 1.8, 44);else if (a < this.IMPACT + .4) {
      let e = (o.x + n.target.x) / 2;
      h.set(e, 2.3, 0), g.set(e, 3.6, 10.5), n.cam.set(g, h, 3.5, 46);
    } else h.set(n.target.x, 1, 0), g.set((n.target.x + o.x) / 2, 2.2, 7.5), n.cam.set(g, h, 2.5, 42);
    a >= this.END && (o.y = 0, this.done = !0);
  }
  dispose() {
    this.d.audio.stopSuperBed(.3), this.d.scene.remove(this.chakra.root), this.chakra.root.traverse(e => {
      let t = e;
      t.geometry && t.geometry.dispose();
    });
  }
};
k(cu, `RISE`, 2), k(cu, `RELEASE`, 8);
var lu = .4,
  uu = 11735594,
  du = .38,
  fu = 2.13,
  pu = `/art/${N ? `mobile/` : ``}nirmala.webp?v=20261104`,
  mu = 1.76,
  hu = 576 / 1600,
  gu = .66,
  _u = null,
  vu = !1;
function yu() {
  _u || (_u = new De().load(pu, () => {
    vu = !0;
  }, void 0, () => {
    _u = null;
  }), _u.colorSpace = Le, _u.userData.shared = !0);
}
function bu() {
  yu();
  let e = new x(),
    t = new C(new S(mu * hu, mu), new h({
      map: _u,
      transparent: !0,
      alphaTest: .08,
      toneMapped: !1
    }));
  t.position.y = mu / 2, e.add(t);
  let n = new C(new ge(.3, 24), new h({
    color: 0,
    transparent: !0,
    opacity: .3,
    depthWrite: !1
  }));
  n.rotation.x = -Math.PI / 2, n.scale.y = .45, n.position.y = .01, e.add(n);
  let r = wu();
  return r.book.position.set(0, gu, .1), e.add(r.book), {
    root: e,
    card: t,
    book: r
  };
}
function xu(e, t, n) {
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t, n(r.getContext(`2d`));
  let i = new fe(r);
  return i.colorSpace = Le, i;
}
var Su = () => xu(192, 256, e => {
    e.fillStyle = `#d3122a`, e.fillRect(0, 0, 192, 256);
    for (let t = 0; t < 400; t++) e.fillStyle = `rgba(0,0,0,${Math.random() * .08})`, e.fillRect(Math.random() * 192, Math.random() * 256, 2, 2);
    e.strokeStyle = `#ffc94a`, e.lineWidth = 6, e.strokeRect(12, 12, 168, 232), e.fillStyle = `#ffd76e`, e.font = `bold 46px Impact, sans-serif`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`BUDGET`, 96, 110), e.font = `bold 34px Impact, sans-serif`, e.fillText(`2026`, 96, 160);
  }),
  Cu = e => xu(256, 128, t => {
    t.fillStyle = `#e4e0d6`, t.fillRect(0, 0, 256, 128);
    for (let e = 0; e < 300; e++) t.fillStyle = `rgba(${Math.random() < .5 ? `0,0,0` : `255,255,255`},${Math.random() * .08})`, t.fillRect(Math.random() * 256, Math.random() * 128, 3, 3);
    t.fillStyle = `#b00020`, t.font = `bold 84px Impact, sans-serif`, t.textAlign = `center`, t.textBaseline = `middle`, t.fillText(e, 128, 68), t.fillStyle = `#2a2a2a`, t.font = `bold 20px Impact, sans-serif`, t.fillText(`GST`, 128, 16);
  });
function wu(e = .2, t = .28) {
  let n = e * .075,
    r = e * .1,
    i = r + n / 2,
    a = new x(),
    o = new x();
  a.add(o);
  let s = new E({
      map: Su(),
      roughness: .6,
      emissive: 7995408,
      emissiveIntensity: .55
    }),
    c = new E({
      color: 13832746,
      roughness: .6,
      emissive: 7995408,
      emissiveIntensity: .55
    }),
    l = new E({
      color: 16051416,
      roughness: .9
    }),
    u = a => {
      let c = new x();
      c.position.x = a * i;
      let u = new C(new T(e, t, n), s);
      u.position.x = a * e / 2;
      let d = new C(new T(e * .95, t * .94, r), l);
      return d.position.set(a * e * .49, 0, n / 2 + r / 2), c.add(u, d), o.add(c), c;
    },
    d = [u(-1), u(1)];
  return o.add(new C(new T(2 * i, t, n), c)), {
    book: a,
    body: o,
    covers: d,
    w: e
  };
}
function Tu(e, t, n = .35) {
  let r = n + (Math.PI / 2 - n) * t;
  e.covers[0].rotation.y = r, e.covers[1].rotation.y = -r, e.body.rotation.y = Math.PI / 2 * t, e.body.position.x = -e.w / 2 * t;
}
var Eu = class e extends ou {
  constructor(t, n = lu) {
    super(t), k(this, `share`, void 0), k(this, `root`, new x()), k(this, `nirmala`, bu()), k(this, `aura`, void 0), k(this, `bookGlow`, void 0), k(this, `bookPos`, new O()), k(this, `pages`, []), k(this, `slabs`, []), k(this, `coins`, []), k(this, `coinT`, []), k(this, `giant`, wu(1.4, 2)), k(this, `dir`, void 0), k(this, `nx`, void 0), k(this, `slammed`, !1), k(this, `wide`, !1), k(this, `key`, void 0), k(this, `look`, new O()), k(this, `pos`, new O()), this.share = n, t.scene.add(this.root), this.dir = t.target.x >= t.caster.x ? 1 : -1, this.nx = t.caster.x - this.dir * 1.05;
    let r = this.nirmala;
    r.root.position.set(this.nx, -2, .55), this.root.add(r.root);
    let i = new c(16769720, 0, 6, 1.5);
    i.position.set(.5 * this.dir, 1.8, 1.4), r.root.add(i), this.key = i, this.aura = M(16760906, 3.2, 0), this.aura.position.set(this.nx, 1.1, .4), this.root.add(this.aura), this.bookGlow = M(16769162, 1, 0), this.root.add(this.bookGlow);
    let a = new h({
      color: 16774876,
      side: 2
    });
    for (let e = 0; e < (N ? 14 : 26); e++) {
      let e = new C(new S(.16, .22), a);
      e.visible = !1, this.root.add(e), this.pages.push(e);
    }
    [`5%`, `12%`, `18%`, `28%`].forEach((t, n) => {
      let r = Cu(t),
        i = new E({
          map: r,
          roughness: .9,
          emissive: 16777215,
          emissiveMap: r,
          emissiveIntensity: .35
        }),
        a = new E({
          color: 13815234,
          roughness: .95,
          emissive: 13815234,
          emissiveIntensity: .2
        }),
        o = new C(new T(.95, du, .3), [a, a, a, a, i, a]);
      o.visible = !1, this.root.add(o), this.slabs.push({
        m: o,
        at: e.SLABS + n * .38,
        rate: t,
        landed: !1
      });
    });
    let o = new E({
        color: 16765514,
        emissive: 9067008,
        emissiveIntensity: .6,
        metalness: .8,
        roughness: .25
      }),
      s = new D(.07, .07, .015, 16);
    for (let t = 0; t < (N ? 16 : 30); t++) {
      let n = new C(s, o);
      n.visible = !1, this.root.add(n), this.coins.push(n), this.coinT.push(e.COLLECT + t / 30 * 1);
    }
    this.giant.book.visible = !1, this.root.add(this.giant.book);
  }
  step(t) {
    let n = this.d,
      {
        ARRIVE: r,
        OPEN: i,
        COLLECT: a,
        SLAM: o,
        END: s
      } = e,
      c = this.t;
    this.advance(t, 0);
    let l = this.t,
      u = n.caster,
      d = n.target,
      f = this.nirmala,
      p = e => l >= e && c < e,
      m = L(l / .5) * (1 - L((l - s + .7) / .7));
    n.arena.setMood(m * .5), this.key.intensity = 7 * L(l / .6);
    let h = R(L(l / r));
    f.root.position.y = -2 + 2 * h, this.aura.material.opacity = .6 * Math.max(h * (1 - L((l - 1.4) / .6)), m * .25), p(.1) && (n.audio.whoosh(), n.flash(`rgba(255,210,120,0.4)`, 160)), p(r) && n.audio.stampSlam();
    let g = n.cam.camera.position;
    f.root.rotation.y = Math.atan2(g.x - f.root.position.x, g.z - f.root.position.z), f.card.visible = vu;
    let _ = z(L((l - r + .2) / .5)),
      v = z(L((l - (e.SLABS + .2)) / .5)),
      y = f.book.book;
    y.position.set(this.dir * (.45 * _ - .2 * v), gu + .72 * _ + .8 * v, .1 + .25 * _), y.scale.setScalar(1 + .35 * _ + .25 * v);
    let b = R(L((l - i) / .35));
    Tu(f.book, 1 - b), y.rotation.set(-.95 * b, Math.sin(l * 2) * .15 * _, 0), y.visible = l < o - .55, y.getWorldPosition(this.bookPos), this.bookGlow.position.copy(this.bookPos), this.bookGlow.position.y += .3, this.bookGlow.material.opacity = b * (.22 + .08 * Math.sin(l * 12)) * (l < o - .55), p(i) && (n.audio.boom(), n.cam.shake(.15, .3)), this.pages.forEach((e, t) => {
      let n = (l * .9 + t / this.pages.length) % 1,
        r = l < o;
      if (e.visible = r, r) {
        if (l < i) {
          let r = n * Math.PI * 2 + t;
          e.position.set(this.nx + Math.cos(r) * .7, .2 + n * 2.2, .55 + Math.sin(r) * .7), e.scale.setScalar(1);
        } else this.v1.copy(this.bookPos).lerp(this.v3.set(d.x, 1.3, .2), n), this.v1.y += Math.sin(n * Math.PI) * 1.2 + Math.sin(t) * .3 * n, e.position.copy(this.v1), e.scale.setScalar(.3 + .7 * L(n * 5));
        e.rotation.set(l * 5 + t, l * 3 + t * 2, 0);
      }
    });
    let ee = Math.atan2(g.x - d.x, g.z - .3);
    this.slabs.forEach((e, t) => {
      let r = L((l - e.at) / .3);
      if (e.m.visible = l >= e.at - .25 && l < a + .6, !e.m.visible) return;
      let i = fu + t * .39;
      e.m.position.set(d.x + [0, .05, -.04, .03][t], i + (1 - r * r) * 4, .3), e.m.rotation.set(0, ee, [.03, -.04, .05, -.02][t] + (1 - r) * .3), r >= 1 && !e.landed && (e.landed = !0, this.v1.set(d.x, 2, .4), n.fx.hitSpark(this.v1, 1, !1, this.dir), n.fx.dust(this.v3.set(d.x, .1, .3), 1.2), n.cam.shake(.22, .25), n.audio.hit(1.1), n.audio.stampSlam(), n.popup(`GST ${e.rate}!`, this.v2.set(d.x + (t % 2 ? 1 : -1) * this.dir * 1.05, i, .4), `#ff5a5a`));
    }), y.getWorldPosition(this.v2), this.coins.forEach((e, t) => {
      let n = L((l - this.coinT[t]) / .55);
      e.visible = n > 0 && n < 1, e.visible && (this.v1.set(d.x, 1.2 + Math.sin(t) * .3, .3).lerp(this.v2, z(n)), this.v1.y += Math.sin(n * Math.PI) * .8, e.position.copy(this.v1), e.rotation.set(l * 10 + t, 0, l * 6));
    }), p(a) && n.popup(`TAX COLLECTED!`, this.v1.set(this.nx, 2.9, .6), `#ffd76e`), l > a && l < o && Math.random() < .3 && n.audio.coins(4);
    let x = z(L((l - (o - .55)) / .4)),
      te = this.giant.book;
    if (te.visible = l >= o - .55 && l < o + .9, te.visible) {
      te.position.set(d.x, 1.3 + (1 - x) * 1.5, .25), te.scale.setScalar(.3 + .7 * x);
      let e = R(L((l - (o - .12)) / .12));
      Tu(this.giant, e, .6), te.rotation.y = this.dir > 0 ? -.2 : .2;
    }
    !this.slammed && l >= o && this.slam(), this.slammed ? (this.targetClip = null, this.targetPose = null, d.update(et(), u.x)) : (this.targetClip = {
      name: `hit`,
      time: l * 1.6 % .4,
      fade: .08
    }, this.settleTarget(t));
    let ne = +(l > o + .2);
    this.casterPose = F(V(l, u.char.id), ne ? {
      rShF: 2.8,
      rShO: .2,
      rEl: .2,
      rHand: 0
    } : {}), p(o + .6) && n.popup(`"Sabka hissa banta hai, Bapu!"`, this.v1.set(this.nx, 2.3, .6), `#fff2d6`);
    let S = z(L((l - (s - .6)) / .6));
    S > 0 && (f.root.position.y = -2.2 * S), this.stepCamera(l), l >= s && (n.arena.setMood(0), this.done = !0);
  }
  slam() {
    let e = this.d,
      t = e.target;
    this.slammed = !0, e.audio.superRelease(`bulldozer`), e.audio.boom(), e.flash(`rgba(255,60,60,0.55)`, 240), e.cam.shake(.6, .6), this.v1.set(t.x, 1.2, .3), e.fx.shockwave(this.v1, 16763210, .7, 4, !0), e.fx.shockwave(this.v2.set(t.x, .06, .2), uu, .7, 3.5), e.fx.particles.emit(this.v1, {
      count: N ? 40 : 90,
      speed: 6,
      color: 16774876,
      life: 1,
      size: .1,
      gravity: 4,
      drag: 1.2
    }), e.popup(`BUDGET PASSED!`, this.v2.set(t.x, 2.9, .4), `#ffd23f`), e.arena.cheer(1.8);
    let n = Math.min(this.share * (t.maxHp / 100), Math.max(0, (t.hp - 1) / 100));
    this.landSuperHit(t.hp, this.dir, 3.2, 5.5, n);
  }
  stepCamera(t) {
    let n = this.d,
      r = n.caster,
      i = n.target,
      {
        look: a,
        pos: o
      } = this,
      {
        OPEN: s,
        SLABS: c,
        SLAM: l
      } = e;
    if (t < s + .2) a.set(this.nx, 1.45, .5), o.set(this.nx + this.dir * 1.4, 1.35, 3), n.cam.set(o, a, 3, 40);else if (t < c + .2) a.set(this.nx, 1.9, .5), o.set(this.nx + this.dir * .8, 1, 2.4), n.cam.set(o, a, 4, 46);else if (t < l + .4) {
      let e = (r.x + i.x) / 2;
      a.set(e + this.dir * .5, 2.05, 0), o.set(e, 2.1, 6.6), n.cam.set(o, a, 3, 48), this.wide || (this.wide = !0, n.cam.snap(!0));
    } else {
      let e = (r.x + i.x) / 2;
      a.set(e, 1.1, 0), o.set(e, 1.7, 7), n.cam.set(o, a, 2.5, 44);
    }
  }
  dispose() {
    let e = this.d;
    e.arena.setMood(0), e.scene.remove(this.root);
    let t = new Set();
    this.root.traverse(e => {
      let n = e;
      n.geometry?.dispose();
      let r = n.material;
      r && (Array.isArray(r) ? r : [r]).forEach(e => t.add(e));
    });
    for (let e of t) {
      let t = e.map;
      t && !t.userData.shared && !e.isSpriteMaterial && t.dispose(), e.dispose();
    }
  }
};
k(Eu, `ARRIVE`, .8), k(Eu, `OPEN`, 1.3), k(Eu, `SLABS`, 1.8), k(Eu, `COLLECT`, 3.4), k(Eu, `SLAM`, 4.6), k(Eu, `END`, 6.2);
function Du(e) {
  e && Ou++;
}
var Ou = 0;
function ku(e = () => !1) {
  let t = document.querySelector(`#support-btn`);
  t && (t.hidden = !0);
}
var Au = `✱✱✱`,
  ju = `fuck.fuk.fck.motherf.mthrf.bitch.biatch.bastard.asshole.dickhead.nigger.nigga.faggot.retard.whore.pussy.porn.madarch.madarc.maderch.maadarch.mdrch.bhench.bhenach.behench.bhanch.benchod.banchod.betich.chutiy.chutya.chootiy.bhosd.bhosad.bosdik.bsdk.lavda.lawda.lavde.lawde.haramz.haramkh.haraamz.randwa.randibaz.jhaatu.chodu.hijda.hijra.katua.katwa`.split(`.`),
  Mu = `fu.fk.wtf.stfu.kys.shit.shitty.bullshit.dick.dik.cock.cunt.slut.fag.rape.raped.rapist.boobs.tits.penis.vagina.sex.sexy.nude.nudes.mc.bc.bkl.mkc.bkc.tmkc.gand.gaand.gandu.gaandu.lauda.laude.lund.loda.lode.lodu.chut.choot.randi.harami.haramkhor.jhaat.jhant.tatti.kutta.kutte.kamina.kamine.chakka.chhakka.mulle.chamar.bhangi.kanjar.suar.suwar`.split(`.`),
  Nu = `मादरचोद.मादरचो.बहनचोद.बहनचो.बहेनचोद.भेनचोद.भेनचो.बेटीचोद.चूतिय.चुतिय.चूत.गांडू.गांड.गाँड.लंड.लौडा.लौडे.लवडा.रंडी.रण्डी.हरामी.हरामजाद.हरामखोर.भोसडी.भोसडा.झाट.चोद.कुतिया.कमीना.कमीने.हिजडा.छक्का.कटुआ.मुल्ले.चमार.भंगी.सुअर`.split(`.`),
  Pu = {
    0: `o`,
    1: `i`,
    "!": `i`,
    3: `e`,
    4: `a`,
    "@": `a`,
    5: `s`,
    $: `s`,
    7: `t`,
    8: `b`,
    9: `g`
  };
function Fu(e) {
  let t = ``;
  for (let n of e.toLowerCase()) {
    let e = Pu[n] ?? n;
    e >= `a` && e <= `z` && (t += e);
  }
  return t.replace(/(.)\1+/g, `$1`);
}
var Iu = e => [...new Set(e.map(Fu).filter(Boolean))],
  Lu = Iu(ju),
  Ru = new Set(Iu(Mu)),
  zu = Nu.map(e => e.replace(/़/g, ``));
function Bu(e) {
  let t = Fu(e);
  return t ? Ru.has(t) || Lu.some(e => t.includes(e)) : !1;
}
function Vu(e) {
  let t = e.replace(/[़​-‍﻿]/g, ``);
  return zu.some(e => t.includes(e));
}
var Hu = e => /[ऀ-ॿ]/.test(e),
  Uu = [/\b(?:https?:\/\/|www\.)\S+/gi, /\b[\w.+-]+@[\w-]+\.[\w.]+\b/g, /\b[a-z0-9-]{2,}\s?(?:\.|\(dot\)|\[dot\])\s?(?:com|in|net|org|xyz|io|me|co|app|gg|link|ly|tk|info|site|online|live)\b(?:\/\S*)?/gi, /@[\w.]{3,}/g, /\+?\d(?:[\s-]?\d){5,}/g];
function Wu(e) {
  let t = typeof e == `string` ? e : ``;
  if (t = t.replace(/[\u0000-\u001F\u007F​-‏‪-‮⁠-⁤﻿]/g, ``).replace(/\s+/g, ` `).trim(), t = Array.from(t).slice(0, 80).join(``), !t) return {
    text: ``,
    blocked: !0,
    masked: !1
  };
  let n = !1;
  for (let e of Uu) t = t.replace(e, () => (n = !0, Au));
  let r = t.split(/(\s+)/),
    i = 0,
    a = 0;
  for (let e = 0; e < r.length; e++) {
    let t = r[e];
    t && !/^\s+$/.test(t) && t !== Au && (i++, (Hu(t) ? Vu(t) : Bu(t)) && (r[e] = Au, a++));
  }
  let o = [],
    s = () => {
      if (o.length >= 3 && Bu(o.map(e => r[e]).join(``))) {
        for (let e of o) r[e] = ``;
        r[o[0]] = Au, a++;
      }
      o = [];
    };
  for (let e = 0; e < r.length; e++) {
    let t = r[e];
    /^\s+$/.test(t ?? ``) || (t && Fu(t).length === 1 && t.length <= 2 ? o.push(e) : s());
  }
  s(), a && (n = !0), t = r.join(``).replace(/\s+/g, ` `).trim();
  let c = !t.replaceAll(Au, ``).replace(/[\s.,!?'"-]/g, ``) || a >= 3 || i > 0 && a / i > .5;
  return {
    text: c ? `` : t,
    blocked: c,
    masked: n
  };
}
var Gu = [[`hi`, `Namaste 🙏`], [`gg`, `GG 🤝`], [`wp`, `Well played!`], [`nice`, `Nice super! 🔥`], [`lol`, `😂😂😂`], [`rematch`, `Rematch? ⚔️`], [`nahi`, `Nahi hora kya?`], [`ghee`, `Ghee khatam?`], [`noob`, `Chl be nooob`], [`allbest`, `All the best! 👊`], [`spam`, `Spam mat kar 😤`], [`bach`, `Bach gaya! 😅`], [`ok`, `Okay`], [`net`, `Net slow hai 📶`]],
  Ku = new Map(Gu),
  qu = `sansad-showdown:chat-off`;
function Ju() {
  try {
    return localStorage.getItem(qu) !== `1`;
  } catch {
    return !0;
  }
}
function Yu(e) {
  try {
    e ? localStorage.removeItem(qu) : localStorage.setItem(qu, `1`);
  } catch {}
}
var Xu = (e, t = ``, n = ``) => {
  let r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
};
function Zu(e, t) {
  let n = e,
    r = performance.now();
  return () => {
    let i = performance.now();
    return n = Math.min(e, n + (i - r) / t), r = i, n < 1 ? !1 : (--n, !0);
  };
}
function Qu(e) {
  let t = !1,
    n = !1,
    r = Zu(3, 1500),
    i = Zu(5, 2e3),
    a = Xu(`button`, `chat-btn`, `💬`);
  a.id = `chat-btn`, a.type = `button`, a.hidden = !0, a.setAttribute(`aria-label`, `Chat`), a.setAttribute(`aria-expanded`, `false`);
  let o = Xu(`div`, `chat-panel`);
  o.id = `chat-panel`, o.hidden = !0, o.setAttribute(`role`, `dialog`), o.setAttribute(`aria-label`, `Chat`);
  let s = Xu(`div`, `chat-head`),
    c = Xu(`span`, `chat-title`, `CHAT`),
    l = Xu(`button`, `chat-mute`, `🔇 MUTE`);
  l.type = `button`;
  let u = Xu(`button`, `chat-close`, `✕`);
  u.type = `button`, u.setAttribute(`aria-label`, `Close chat`), s.append(c, l, u);
  let d = Xu(`div`, `chat-grid`);
  for (let [e, t] of Gu) {
    let n = Xu(`button`, `chat-phrase`, t);
    n.type = `button`, n.dataset.q = e, d.append(n);
  }
  let f = Xu(`form`, `chat-form`),
    p = Xu(`input`, `chat-input`);
  p.type = `text`, p.maxLength = 80, p.placeholder = `Type a message…`, p.autocomplete = `off`, p.enterKeyHint = `send`, p.setAttribute(`aria-label`, `Message`);
  let m = Xu(`button`, `chat-send`, `SEND`);
  m.type = `submit`, f.append(p, m);
  let h = Xu(`p`, `chat-note`);
  o.append(s, d, f, h);
  let g = {
    left: Xu(`div`, `chat-bubbles left`),
    right: Xu(`div`, `chat-bubbles right`)
  };
  for (let e of Object.values(g)) e.setAttribute(`aria-live`, `polite`);
  document.body.append(a, o, g.left, g.right);
  let _ = e => {
    h.textContent = e;
  };
  function v(e, t, n) {
    let r = g[e],
      i = Xu(`div`, `chat-bubble`);
    for (i.append(Xu(`small`, ``, n), Xu(`span`, ``, t)), r.append(i); r.children.length > 3;) r.firstElementChild?.remove();
    window.setTimeout(() => i.classList.add(`out`), 4200), window.setTimeout(() => i.remove(), 4700);
  }
  let y = null;
  function b(r) {
    let i = n;
    if (n = r && e.active() && Ju(), o.hidden = !n, a.setAttribute(`aria-expanded`, String(n)), a.classList.toggle(`on`, n), n || (y = null), n) {
      c.textContent = `CHAT · ${e.friendTag()}`;
      let n = e.canType();
      f.hidden = !n, i && n === y || _(n ? `` : `Typing works before and after the fight.`), y = n, l.textContent = t ? `🔈 UNMUTE` : `🔇 MUTE`, l.setAttribute(`aria-pressed`, String(t)), x();
    }
  }
  function ee(t, n) {
    e.active() && (r() ? (e.send(t), v(e.mySide(), n, `YOU`), e.track?.(`chat_send`, {
      kind: t.q ? `phrase` : `text`,
      ranked: e.ranked()
    })) : _(`Slow down a little.`));
  }
  a.addEventListener(`click`, t => {
    t.stopPropagation(), e.tap?.(), b(!n);
  }), u.addEventListener(`click`, e => {
    e.stopPropagation(), b(!1);
  }), l.addEventListener(`click`, n => {
    n.stopPropagation(), t = !t, t && g[e.mySide() === `left` ? `right` : `left`].replaceChildren(), e.tap?.(), b(!0), e.track?.(`chat_mute`, {
      on: t
    });
  }), d.addEventListener(`click`, t => {
    let n = t.target.closest(`.chat-phrase`);
    if (!n) return;
    t.stopPropagation();
    let r = Ku.get(n.dataset.q ?? ``);
    r && (e.tap?.(), ee({
      t: `chat`,
      q: n.dataset.q
    }, r), e.inFight() && b(!1));
  }), f.addEventListener(`submit`, t => {
    if (t.preventDefault(), t.stopPropagation(), !e.canType()) return;
    let n = Wu(p.value);
    n.blocked ? _(p.value.trim() ? `That message wasn't sent: it breaks the chat rules.` : ``) : (ee({
      t: `chat`,
      x: n.text
    }, n.text), p.value = ``, n.masked ? _(`Some words or contact details were hidden.`) : _(``));
  });
  for (let e of [`keydown`, `keyup`, `keypress`]) p.addEventListener(e, t => {
    t.stopPropagation(), e === `keydown` && t.key === `Escape` && b(!1);
  });
  for (let e of [`pointerdown`, `touchstart`, `click`]) o.addEventListener(e, e => e.stopPropagation(), {
    passive: !0
  });
  document.addEventListener(`keydown`, e => {
    n && e.key === `Escape` && (e.stopPropagation(), e.preventDefault(), b(!1));
  }, !0), document.addEventListener(`pointerdown`, e => {
    n && !o.contains(e.target) && e.target !== a && b(!1);
  });
  function x() {
    let e = a.getBoundingClientRect();
    if (!e.width) return;
    let t = o.offsetWidth,
      n = o.offsetHeight,
      r = Math.max(8, Math.min(innerWidth - t - 8, e.left + e.width / 2 - t / 2)),
      i = e.bottom + 6,
      s = i + n <= innerHeight - 6 ? i : Math.max(6, e.top - 6 - n);
    o.style.left = `${Math.round(r)}px`, o.style.top = `${Math.round(s)}px`;
  }
  return {
    receive(n) {
      if (!e.active() || t || !Ju() || !i()) return;
      let r = e.mySide() === `left` ? `right` : `left`;
      if (typeof n.q == `string`) {
        let t = Ku.get(n.q);
        t && v(r, t, e.friendTag());
      } else if (typeof n.x == `string`) {
        let t = Wu(n.x);
        t.blocked || v(r, t.text, e.friendTag());
      }
    },
    refresh() {
      let t = e.active() && Ju();
      a.hidden = !t, document.body.classList.toggle(`chat-on`, t), t ? n && b(!0) : (b(!1), g.left.replaceChildren(), g.right.replaceChildren());
    },
    reset() {
      t = !1, i = Zu(5, 2e3), b(!1), g.left.replaceChildren(), g.right.replaceChildren();
    },
    placeButton(e, t) {
      a.style.right = e === null ? `` : `${e}px`, a.style.top = t === null ? `` : `${t}px`;
    },
    get open() {
      return n;
    }
  };
}
