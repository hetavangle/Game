/* Recovered game source. Shared bindings follow files.json order. */
var $u = /^[A-Za-z][A-Za-z0-9_]{4,15}$/,
  ed = [`modi`, `rahul`, `didi`, `trump`, `yogi`, `nitin`, `ravi`, `lalu`, `amit`, `dhruv`, `akhilesh`, `vijay`, `amitabh`, `samay`, `mbapu`, `putin`, `kim_jong_un`, `melodi`, `hitler`, `queen_elizabeth`],
  td = e => e.toLowerCase();
function nd(e) {
  if (typeof e != `string`) return `Enter a name`;
  if (e.length < 5 || e.length > 16) return `The name must be 5-16 characters`;
  if (!$u.test(e)) return `Only English letters, numbers and _, starting with a letter`;
  let t = td(e),
    n = t.replace(/_/g, ``);
  if (id.has(t) || id.has(n) || ad.some(e => n.startsWith(e))) return `This name is reserved`;
  let r = cd(n);
  return od.some(e => n.includes(e) || r.includes(e)) || pd(e) ? `This name isn't allowed` : null;
}
var rd = e => typeof e == `string` && ed.includes(e),
  id = new Set(`admin.administrator.mod.moderator.support.help.staff.official.system.root.null.undefined.guest.player.fightkaro.sansad.showdown.cpu.bot.modi.rahul.didi.trump.yogi.nitin.ravi.lalu.mbapu.amit.dhruv.gharmantri.factbhai.akhilesh.vijay.cyclebhaiya.massanna.thalapathy.amitabh.bachchan.crorepatichacha.samay.samayraina.checkmatekid.putin.kim.kimjongun.melodi.meloni.hitler.queen.angrezirani`.split(`.`)),
  ad = [`admin`, `moderator`, `official`, `fightkaro`, `support`],
  od = [`fuck`, `shit`, `bitch`, `cunt`, `nigg`, `rapist`, `porn`, `whore`, `slut`, `pussy`],
  sd = {
    0: `o`,
    1: `i`,
    3: `e`,
    4: `a`,
    5: `s`,
    7: `t`,
    8: `b`
  },
  cd = e => [...e].map(e => sd[e] ?? e).join(``),
  ld = e => cd(e.toLowerCase()).replace(/[^a-z]/g, ``).replace(/w/g, `v`).replace(/z/g, `j`).replace(/q/g, `k`).replace(/ee/g, `i`).replace(/oo/g, `u`).replace(/(.)\1+/g, `$1`),
  ud = e => ld(e).replace(/y/g, `i`).replace(/h/g, ``).replace(/(.)\1+/g, `$1`),
  dd = `madarchod.maderchod.madarchut.madarjat.behenchod.bahenchod.betichod.bhosdi.bhosda.bhosad.bhosdk.bakchod.chutiya.chutmar.chuttad.chudai.chudwa.chudne.chodu.gandu.gandfat.gandmar.haramzada.haramjada.haramkhor.bhadwa.bhadua.jhatu.kutiya.lavda.randva.randibaj.gadhalund.lundfakir`.split(`.`).map(ud),
  fd = new Set(`gand.gaand.rand.raand.randi.lund.loda.lode.lodu.lauda.laude.lavde.lulli.chut.choot.chutiye.tatti.tatte.jhaat.jhat.kutta.kutte.kutti.hijra.hijda.chinal.chhinal.bhadve.bhadwe.kamina.kamine.kameena.harami.haraami.bsdk.bkl.mkc.bkc`.split(`.`).map(ld));
function pd(e) {
  let t = ud(e);
  return dd.some(e => t.includes(e)) ? !0 : [...e.replace(/([a-z0-9])([A-Z])/g, `$1_$2`).split(`_`).map(e => ld(e.replace(/\d+$/, ``))), ld(e)].some(e => fd.has(e));
}
var md = `/api/profile`,
  hd = `sansad-showdown:profile-v1`,
  gd = 350,
  _d = [`modi`, `rahul`, `didi`, `trump`, `yogi`, `nitin`, `ravi`, `lalu`, `amit`, `dhruv`, `akhilesh`, `vijay`, `amitabh`, `samay`, `mbapu`, `putin`, `kim_jong_un`, `melodi`, `hitler`, `queen_elizabeth`],
  vd = /^[A-Za-z][A-Za-z0-9_]{4,15}$/,
  yd = Sd(),
  bd = () => ``,
  xd = null;
function Sd() {
  try {
    let e = localStorage.getItem(hd);
    return e ? JSON.parse(e) : null;
  } catch {
    return null;
  }
}
function Cd(e) {
  yd = e;
  try {
    e ? localStorage.setItem(hd, JSON.stringify(e)) : localStorage.removeItem(hd);
  } catch {}
  window.dispatchEvent(new Event(`profile-change`));
}
var wd = () => yd,
  Td = () => yd ? `@${yd.username}` : null,
  Ed = () => yd ? {
    name: yd.username,
    avatar: yd.avatar
  } : {};
function Dd(e, t) {
  return nd(e) === null ? {
    tag: `@${e}`,
    avatar: rd(t) ? t : null
  } : null;
}
async function Od(e, t, n) {
  let r = await fetch(`${md}?action=${e}`, {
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
var kd = e => typeof e.username == `string` && typeof e.avatar == `string` ? {
    username: e.username,
    avatar: e.avatar,
    guest: e.guest === !0,
    renameAt: Number(e.renameAt) || 0
  } : null,
  Ad = [3e3, 1e4, 3e4],
  jd,
  Md = () => null;
function Nd(e = 0) {
  return !globalThis.__enableCloudApi ? Promise.resolve() : (window.clearTimeout(jd), jd = void 0, xd ?? (xd = Od(`start`, `POST`, {
    avatar: yd?.avatar,
    first: Md() ?? void 0
  }).then(({
    status: e,
    data: t
  }) => (e === 200 && Cd(kd(t)), e === 200)).catch(() => !1).then(t => {
    xd = null, !t && e < Ad.length ? jd = window.setTimeout(() => void Nd(e + 1), Ad[e]) : t || window.dispatchEvent(new Event(`profile-change`));
  })), xd);
}
function Pd() {
  return Nd();
}
var Fd = () => xd !== null || jd !== void 0;
async function Id() {
  await Od(`profile`, `DELETE`).catch(() => void 0), Cd(null);
}
var Ld = (e, t, n) => {
  let r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
};
function Rd() {
  if (!yd) return;
  A(`profile_open`);
  let e = yd,
    t = Ld(`div`, `support-overlay`),
    n = Ld(`div`, `support-card profile-card`),
    r = () => {
      t.remove(), document.removeEventListener(`keydown`, i);
    },
    i = e => {
      e.key === `Escape` && r();
    };
  document.addEventListener(`keydown`, i), t.addEventListener(`click`, e => {
    e.target === t && r();
  });
  let a = Ld(`button`, `support-x`, `✕`);
  a.type = `button`, a.setAttribute(`aria-label`, `Close`), a.addEventListener(`click`, r);
  let o = e.avatar,
    s = Ld(`img`, `profile-preview`);
  s.src = bd(o), s.alt = ``;
  let c = Ld(`input`, `profile-name`);
  c.value = e.username, c.maxLength = 16, c.autocomplete = `off`, c.spellcheck = !1, c.setAttribute(`aria-label`, `Username`);
  let l = Ld(`p`, `profile-status`),
    u = Ld(`p`, `support-err`),
    d = Ld(`button`, `support-pay`, `Save`);
  d.type = `button`;
  let f = e.renameAt > Date.now();
  f && (c.disabled = !0, l.textContent = `You can pick a new name after ${new Date(e.renameAt).toLocaleDateString()}`);
  let p = !0,
    m,
    h = 0,
    g = () => c.value !== e.username || o !== e.avatar,
    _ = () => d.disabled = !g() || !p;
  c.addEventListener(`input`, () => {
    window.clearTimeout(m), u.textContent = ``;
    let t = c.value.trim();
    if (t.toLowerCase() === e.username.toLowerCase()) {
      p = vd.test(t), l.textContent = ``, l.className = `profile-status`, _();
      return;
    }
    if (p = !1, _(), !vd.test(t)) {
      l.textContent = `5-16 characters: English letters, numbers and _, starting with a letter`, l.className = `profile-status bad`;
      return;
    }
    l.textContent = `Checking…`, l.className = `profile-status`;
    let n = ++h;
    m = window.setTimeout(async () => {
      try {
        let {
          data: e
        } = await Od(`check&name=${encodeURIComponent(t)}`, `GET`);
        if (n !== h) return;
        p = e.ok === !0, l.textContent = p ? `✓ This name is available` : `✗ ${typeof e.reason == `string` ? e.reason : `This name can't be used`}`, l.className = `profile-status ${p ? `good` : `bad`}`;
      } catch {
        n === h && (l.textContent = `No connection`);
      }
      _();
    }, gd);
  });
  let v = Ld(`div`, `profile-avatars`);
  for (let e of _d) {
    let t = Ld(`button`, `profile-avatar`);
    t.type = `button`, t.classList.toggle(`on`, e === o);
    let n = Ld(`img`);
    n.src = bd(e), n.alt = e, t.append(n), t.addEventListener(`click`, () => {
      o = e, s.src = bd(e), v.querySelectorAll(`.on`).forEach(e => e.classList.remove(`on`)), t.classList.add(`on`), _();
    }), v.append(t);
  }
  d.addEventListener(`click`, async () => {
    d.disabled = !0, u.textContent = ``;
    let t = {};
    c.value.trim() !== e.username && (t.username = c.value.trim()), o !== e.avatar && (t.avatar = o);
    try {
      let {
          status: e,
          data: n
        } = await Od(`update`, `POST`, t),
        i = e === 200 ? kd(n) : null;
      if (i) {
        A(`profile_save`, {
          renamed: t.username ? `yes` : `no`
        }), Cd(i), r();
        return;
      }
      u.textContent = typeof n.error == `string` ? n.error : `Couldn't save, try again`;
    } catch {
      u.textContent = `No connection, try again`;
    }
    d.disabled = !1;
  });
  let y = Ld(`div`, `support-body`);
  y.append(s, Ld(`h2`, ``, `Your profile`), c, l, Ld(`p`, `support-fine`, `Every name is unique. You start with a random name and can replace it right away; after that, you can change it once every 30 days.`), Ld(`p`, `profile-label`, `Pick an avatar`), v, u, d), e.guest && y.append(Ld(`p`, `support-fine`, `You are a guest: if you sign in, this name moves to your account.`)), _(), n.append(a, y), t.append(n), document.body.append(t), f || c.focus();
}
function zd(e, t = () => null) {
  bd = e, Md = t, Nd(), window.addEventListener(`account-change`, () => void Nd());
}
var Bd = `sansad-showdown:account-v1`,
  Vd = `sansad-showdown:guest-progress-v1`,
  Hd = `sansad-showdown:guest-v1`,
  Ud = `/api/auth`,
  Wd = `https://accounts.google.com/gsi/client`,
  Gd = 1500,
  Kd = 48e4,
  qd = null,
  Jd = sf(),
  Yd = [],
  Xd = null,
  Zd = null,
  Qd,
  $d = null,
  ef = null,
  tf = () => null;
function nf(e) {
  tf = e, rf();
}
function rf() {
  let e = tf() ?? `Profile`;
  for (let t of Yd) t.querySelector(`.label`).textContent = Jd ? `${e}${t.dataset.in ?? ``}` : t.dataset.out ?? `Sign in`, t.classList.toggle(`in`, !!Jd), t.setAttribute(`aria-label`, Jd ? `Your profile: ${e}` : `Sign in to save your progress`);
}
var af = () => Jd;
function of(e) {
  ef = e;
}
function sf() {
  try {
    let e = localStorage.getItem(Bd);
    return e ? JSON.parse(e).name || `Player` : null;
  } catch {
    return null;
  }
}
var cf = e => {
  try {
    return localStorage.getItem(e);
  } catch {
    return null;
  }
};
function lf() {
  if (qd && cf(Vd) === null) try {
    localStorage.setItem(Vd, qd.saveGuest());
  } catch {}
}
function uf() {
  if (qd && cf(Bd) !== null) {
    window.clearTimeout(Qd), Qd = void 0, qd.restoreGuest(cf(Vd));
    try {
      localStorage.removeItem(Vd);
    } catch {}
  }
}
function df(e) {
  let t = !!Jd != !!e;
  Jd && !e && uf(), Jd = e;
  try {
    e ? localStorage.setItem(Bd, JSON.stringify({
      name: e
    })) : localStorage.removeItem(Bd);
  } catch {}
  rf(), Zd?.(), t && window.dispatchEvent(new Event(`account-change`));
}
var ff = e => ({
    streak: e.streak,
    unlocked: e.unlocked,
    bestSeconds: e.bestSeconds,
    bestDamage: e.bestDamage,
    peaceWins: e.peaceWins,
    portalSeen: e.portalSeen,
    story: e.story
  }),
  pf = (e, t) => JSON.stringify(ff(e)) !== JSON.stringify(ff(t));
async function mf(e, t, n, r = !1) {
  let i = await fetch(`${Ud}?action=${e}`, {
      method: t,
      credentials: `same-origin`,
      headers: n === void 0 ? void 0 : {
        "Content-Type": `application/json`
      },
      body: n === void 0 ? void 0 : JSON.stringify(n),
      keepalive: r,
      signal: r ? void 0 : AbortSignal.timeout(1e4)
    }),
    a = await i.json().catch(() => ({}));
  return {
    status: i.status,
    data: a
  };
}
var hf = (e, t) => typeof e.error == `string` ? e.error : t;
function gf(e) {
  if (!qd || !e || typeof e != `object`) return;
  let t = e;
  qd.apply(t), pf(qd.progress(), t) && vf();
}
async function _f(e = !1) {
  if (qd && Jd) try {
    let {
      status: t,
      data: n
    } = await mf(`sync`, `POST`, {
      progress: ff(qd.progress())
    }, e);
    t === 401 ? df(null) : t === 200 && !e && qd && pf(qd.progress(), n.progress) && qd.apply(n.progress);
  } catch {}
}
function vf() {
  Jd && (window.clearTimeout(Qd), Qd = window.setTimeout(() => {
    Qd = void 0, _f();
  }, Gd));
}
async function yf() {
  if (!Jd) return null;
  try {
    let {
      status: e,
      data: t
    } = await mf(`me`, `GET`);
    return e === 401 && df(null), e === 200 ? t.progress : null;
  } catch {
    return null;
  }
}
var bf = null;
function xf() {
  return bf ?? (bf = new Promise((e, t) => {
    let n = document.createElement(`script`);
    n.src = Wd, n.async = !0, n.onload = () => window.google?.accounts?.id ? e(window.google.accounts.id) : t(Error(`gsi`)), n.onerror = () => t(Error(`gsi`)), document.head.append(n);
  }).catch(e => {
    throw bf = null, e;
  })), bf;
}
var Sf = () => !t && /FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|LinkedInApp|; wv\)/i.test(navigator.userAgent);
async function Cf() {
  if ($d && Date.now() - $d.at < Kd) return $d;
  let {
    status: e,
    data: t
  } = await mf(`nonce`, `GET`);
  if (e !== 200 || typeof t.nonce != `string` || typeof t.clientId != `string`) throw Error(hf(t, `Sign-in isn't available right now`));
  return $d = {
    value: t.nonce,
    clientId: t.clientId,
    at: Date.now()
  }, $d;
}
async function wf(e, t) {
  if (qd) try {
    let {
      status: n,
      data: r
    } = await mf(`google`, `POST`, {
      credential: e,
      progress: ff(qd.progress())
    });
    if ($d = null, n !== 200) {
      Zd?.(), t(hf(r, `Sign-in failed, try again`));
      return;
    }
    A(`account_signin`), lf(), df(typeof r.name == `string` ? r.name : `Player`), gf(r.progress);
  } catch {
    $d = null, t(`No connection, try again`);
  }
}
var Tf = e => wf(e, () => void 0);
async function Ef() {
  await mf(`logout`, `POST`).catch(() => void 0), df(null);
}
async function Df() {
  window.clearTimeout(Qd), Qd !== void 0 && (await _f()), Qd = void 0, await mf(`logout`, `POST`).catch(() => void 0), window.google?.accounts?.id?.disableAutoSelect(), A(`account_signout`), df(null);
}
var Of = (e, t, n) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.textContent = n), r;
  },
  kf = (e, t, n) => {
    let r = Of(`button`, e, t);
    return r.type = `button`, r.addEventListener(`click`, n), r;
  };
function Af() {
  try {
    localStorage.setItem(Hd, `1`);
  } catch {}
}
function jf() {
  try {
    return localStorage.getItem(Hd) === `1`;
  } catch {
    return !1;
  }
}
function Mf(e = `button`, t, n) {
  A(`account_open`, {
    from: e
  }), Xd?.remove();
  let r = Of(`div`, t ? `support-overlay account-gate` : `support-overlay`),
    i = Of(`div`, `support-card account-card`),
    a = Of(`div`, `support-body`);
  if (t) {
    let e = Of(`div`, `logo`, `SANSAD `);
    e.append(Of(`span`, ``, `SHOWDOWN`)), r.append(e);
  }
  r.append(i);
  let o = () => {
      r.remove(), Xd = null, Zd = null, document.removeEventListener(`keydown`, s), t?.();
    },
    s = e => {
      e.key === `Escape` && !t && o();
    };
  if (document.addEventListener(`keydown`, s), r.addEventListener(`click`, e => {
    e.target === r && !t && o();
  }), !t) {
    let e = kf(`support-x`, `✕`, o);
    e.setAttribute(`aria-label`, `Close`), i.append(e);
  }
  i.append(a);
  let c = n === `delete`,
    l = Of(`p`, `support-err`),
    u = e => l.textContent = e,
    d = () => {
      let e = Of(`p`, `support-fine`, `We only keep a random account ID, your first name and your game progress, encrypted. No email or photo. Delete it whenever you like. `),
        t = Of(`a`, ``, `Privacy policy`);
      return t.href = `/privacy.html`, t.target = `_blank`, t.rel = `noopener`, e.append(t), e;
    },
    f = () => {
      a.replaceChildren(Of(`div`, `support-cup`, `💾`), Of(`h2`, ``, `Save your progress`)), a.append(Of(`p`, `support-sub`, `Sign in with Google to keep your Mbapu win and best scores saved to your account. You can play the whole game without signing in too.`)), Sf() && a.append(Of(`p`, `support-warn`, `Google sign-in doesn't work in this app's browser. Use the ⋮ menu to 'Open in Chrome / Safari'.`));
      let n = Of(`div`, `account-gsi`, `Loading…`);
      if (a.append(n, l, kf(`support-pay ghost`, `Play as a guest`, () => {
        Af(), A(`account_guest`, {
          from: e
        }), o();
      })), !t && ef) {
        let e = ef;
        a.append(kf(`support-link small account-profile`, `👤 Your profile & match history`, () => {
          o(), e();
        }));
      }
      a.append(d()), (async () => {
        try {
          let [e, t] = await Promise.all([Cf(), xf()]);
          if (!n.isConnected) return;
          t.initialize({
            client_id: e.clientId,
            nonce: e.value,
            callback: e => void wf(e.credential, u),
            auto_select: !1,
            cancel_on_tap_outside: !0,
            context: `signin`,
            ux_mode: `popup`,
            itp_support: !0,
            use_fedcm_for_button: !0
          }), n.textContent = ``, t.renderButton(n, {
            type: `standard`,
            theme: `filled_black`,
            size: `large`,
            text: `continue_with`,
            shape: `pill`,
            logo_alignment: `left`,
            width: 260
          });
        } catch (e) {
          n.textContent = ``, u(e instanceof Error && e.message !== `gsi` ? e.message : `Google sign-in didn't load. Check your connection and try again.`);
        }
      })();
    },
    p = () => {
      a.replaceChildren(Of(`div`, `support-cup`, `🗑️`), Of(`h2`, ``, `Delete your account?`)), a.append(Of(`p`, `support-sub`, `Your name, ranked rating, match history, coins and styles will be deleted from the server for good. This can't be undone. Unlocks on this device stay here.`), l);
      let e = kf(`support-pay danger`, `Yes, delete it`, async () => {
        e.disabled = !0;
        try {
          await Id();
          let {
            status: e,
            data: t
          } = await mf(`account`, `DELETE`);
          if (e === 200 || e === 401) {
            A(`account_delete`), df(null);
            return;
          }
          u(hf(t, `Couldn't delete it, try again`));
        } catch {
          u(`No connection, try again`);
        }
        e.disabled = !1;
      });
      a.append(e, kf(`support-pay ghost`, `Cancel`, () => c ? o() : Zd?.()));
    },
    m = () => {
      a.replaceChildren(Of(`div`, `support-cup`, `✅`), Of(`h2`, ``, `You're signed in${tf() ? `, ${tf()}` : ``}`)), a.append(Of(`p`, `support-sub`, `Your progress is saved to this account.`), l), a.append(kf(`support-pay`, `Back to the fight 🥊`, o));
      let e = Of(`div`, `account-links`);
      e.append(kf(`support-link small`, `Sign out`, () => void Df())), a.append(e, d());
    };
  Zd = () => {
    l.textContent = ``, Jd && t ? o() : Jd && n === `delete` ? p() : Jd ? m() : f(), n = void 0;
  }, Zd(), document.body.append(r), Xd = r;
}
function Nf() {
  return Jd || jf() ? Promise.resolve() : new Promise(e => Mf(`gate`, e));
}
function Pf(e) {
  qd = e, Yd = [...document.querySelectorAll(`#account-btn, #title-signin`)];
  for (let e of Yd) e.hidden = !0, e.addEventListener(`click`, t => {
    t.stopPropagation(), e.id === `account-btn` && Jd && ef ? ef() : Mf(e.id === `title-signin` ? `title` : `button`);
  });
  df(Jd), window.addEventListener(`profile-change`, rf), window.addEventListener(`storage`, e => {
    (e.key === Bd || e.key === null) && df(sf());
  }), window.addEventListener(`pagehide`, () => {
    Qd !== void 0 && (window.clearTimeout(Qd), Qd = void 0, _f(!0));
  }), Jd && mf(`me`, `GET`).then(({
    status: e,
    data: t
  }) => {
    e === 401 && df(null), e === 200 && (typeof t.name == `string` && df(t.name), gf(t.progress));
  }).catch(() => void 0);
}
var Ff = /^[A-Za-z0-9_]{1,40}$/,
  If = /^[a-z0-9_]{1,40}$/,
  Lf = 32,
  Rf = 4096,
  zf = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
function Bf(e, t, n = [], r = Rf) {
  if (!e || typeof e != `object` || Array.isArray(e)) return t;
  let i = t,
    a = r;
  for (let [t, r] of Object.entries(e)) {
    if (t === `__proto__` || !Ff.test(t) || zf(i, t) || n.includes(t)) continue;
    let e;
    try {
      e = JSON.stringify(r);
    } catch {
      continue;
    }
    e === void 0 || t.length + e.length > a || (a -= t.length + e.length, i[t] = JSON.parse(e));
  }
  return t;
}
var Vf = (e, t, n, r = [], i = Rf) => Bf({
  ...n,
  ...t
}, e, r, i);
function Hf(e, t) {
  let n = Array.isArray(e) ? e : [],
    r = [];
  for (let e of n) typeof e == `string` && If.test(e) && !t.includes(e) && !r.includes(e) && r.length < Lf && r.push(e);
  return {
    known: t.filter(e => n.includes(e)),
    unknown: r
  };
}
var Uf = (e, t) => [...new Set([...e, ...t])].slice(0, Lf);
function Wf(e) {
  return JSON.stringify(e, (e, t) => t && typeof t == `object` && !Array.isArray(t) ? Object.fromEntries(Object.keys(t).sort().map(e => [e, t[e]])) : t);
}
var Gf = `modi`,
  Kf = [`kim_jong_un`, `melodi`, `putin`, `hitler`, `queen_elizabeth`],
  qf = [`kim_key`, `melodi_key`, `putin_key`, `guardian_key`],
  Jf = [`unknown_ids`],
  Yf = () => ({
    unlocked_fighters: [Gf],
    collected_keys: [],
    current_stage: 1,
    intro_seen: !1,
    kohinoor_claimed: !1,
    run: 0,
    run_done: !1
  }),
  Xf = [Gf, ...Kf];
function Zf(e) {
  let t = e && typeof e == `object` ? e : {},
    n = t.unknown_ids && typeof t.unknown_ids == `object` ? t.unknown_ids : {},
    r = e => [...(Array.isArray(t[e]) ? t[e] : []), ...(Array.isArray(n[e]) ? n[e] : [])],
    i = Hf(r(`unlocked_fighters`), Xf),
    a = Hf(r(`collected_keys`), qf),
    o = i.known;
  o.includes(`modi`) || o.unshift(Gf);
  let s = Math.floor(Number(t.current_stage)),
    c = Math.floor(Number(t.run)),
    l = {
      unlocked_fighters: o,
      collected_keys: a.known,
      current_stage: Number.isFinite(s) ? Math.min(5, Math.max(1, s)) : 1,
      intro_seen: t.intro_seen === !0,
      kohinoor_claimed: t.kohinoor_claimed === !0,
      run: Number.isFinite(c) ? Math.min(1e6, Math.max(0, c)) : 0,
      run_done: t.run_done === !0
    };
  return Qf(l, i.unknown, a.unknown), Bf(t, l, Jf);
}
function Qf(e, t, n) {
  (t.length || n.length) && (e.unknown_ids = {}, t.length && (e.unknown_ids.unlocked_fighters = t), n.length && (e.unknown_ids.collected_keys = n));
}
function $f(e, t) {
  let n = {
    unlocked_fighters: Xf.filter(n => e.unlocked_fighters.includes(n) || t.unlocked_fighters.includes(n)),
    collected_keys: e.collected_keys,
    current_stage: e.current_stage,
    intro_seen: e.intro_seen || t.intro_seen,
    kohinoor_claimed: e.kohinoor_claimed || t.kohinoor_claimed,
    run: Math.max(e.run, t.run),
    run_done: e.run_done
  };
  t.run > e.run ? (n.collected_keys = t.collected_keys, n.current_stage = t.current_stage, n.run_done = t.run_done) : t.run === e.run && (n.collected_keys = qf.filter(n => e.collected_keys.includes(n) || t.collected_keys.includes(n)), n.current_stage = Math.max(e.current_stage, t.current_stage), n.run_done = e.run_done || t.run_done);
  let r = (e, t) => e.unknown_ids?.[t] ?? [],
    i = t.run > e.run ? r(t, `collected_keys`) : t.run < e.run ? r(e, `collected_keys`) : Uf(r(e, `collected_keys`), r(t, `collected_keys`));
  return Qf(n, Uf(r(e, `unlocked_fighters`), r(t, `unlocked_fighters`)), i), Vf(n, e, t, Jf);
}
var ep = (e, t) => Wf(e) === Wf(t),
  tp = `sansad-showdown:kohinoor-v1`,
  np = () => {
    try {
      return typeof localStorage > `u` ? null : localStorage;
    } catch {
      return null;
    }
  },
  rp = class {
    constructor(e = np()) {
      k(this, `storage`, void 0), k(this, `p`, void 0), k(this, `remote`, null), k(this, `onChange`, null), this.storage = e, this.p = this.read();
    }
    read() {
      try {
        return Zf(JSON.parse(this.storage?.getItem(`sansad-showdown:kohinoor-v1`) ?? `null`));
      } catch {
        return Yf();
      }
    }
    write() {
      try {
        this.storage?.setItem(tp, JSON.stringify(this.p));
      } catch {}
      this.onChange?.();
    }
    get() {
      return this.p;
    }
    save() {
      this.p = $f(this.p, this.read()), this.write(), this.remote?.push(this.p).catch(() => void 0);
    }
    reload() {
      this.p = $f(this.p, this.read()), this.onChange?.();
    }
    snapshot() {
      try {
        return this.storage?.getItem(`sansad-showdown:kohinoor-v1`) ?? null;
      } catch {
        return null;
      }
    }
    restoreSnapshot(e) {
      try {
        this.p = e ? Zf(JSON.parse(e)) : Yf();
      } catch {
        this.p = Yf();
      }
      try {
        this.storage?.setItem(tp, e ?? JSON.stringify(this.p));
      } catch {}
      this.onChange?.();
    }
    isUnlocked(e) {
      return !Ta(e) || this.p.unlocked_fighters.includes(e);
    }
    isDefeated(e) {
      return this.p.unlocked_fighters.includes(e);
    }
    keyCount() {
      return this.p.collected_keys.length;
    }
    hasAllKeys() {
      return qf.every(e => this.p.collected_keys.includes(e));
    }
    nextTarget() {
      return this.p.run_done ? null : Kf[this.p.current_stage - 1] ?? null;
    }
    journeyEntry() {
      let e = this.nextTarget();
      return e === Sa[1] ? Sa[0] : e;
    }
    canFight(e) {
      let t = Ea[e];
      return this.isDefeated(e) ? {
        ok: !0
      } : e !== this.nextTarget() || e === `queen_elizabeth` && !this.hasAllKeys() ? {
        ok: !1,
        message: t.lockedMessage
      } : {
        ok: !0
      };
    }
    canPlayAs(e) {
      if (this.isUnlocked(e)) return {
        ok: !0
      };
      let t = Ea[e].nameplate;
      return {
        ok: !1,
        message: `Defeat ${t} in Operation Kohinoor to play as ${t}!`
      };
    }
    recordWin(e) {
      let t = Ea[e],
        n = !this.p.unlocked_fighters.includes(e),
        r = new Set([...this.p.unlocked_fighters, e]);
      this.p.unlocked_fighters = [Gf, ...Kf].filter(e => r.has(e)), t.key && !this.p.collected_keys.includes(t.key) && (this.p.collected_keys = qf.filter(e => e === t.key || this.p.collected_keys.includes(e))), t.stage >= this.p.current_stage && (this.p.current_stage = Math.min(5, t.stage + 1)), this.save();
      let i = Kf[t.stage] ?? null;
      return {
        unlocked: n,
        key: t.key,
        next: i
      };
    }
    markIntroSeen() {
      this.p.intro_seen || (this.p.intro_seen = !0, this.save());
    }
    claimKohinoor() {
      this.p.kohinoor_claimed = !0, this.p.run_done = !0, this.p.current_stage = 5, this.save();
    }
    replayJourney() {
      this.p = {
        ...this.p,
        collected_keys: [],
        current_stage: 1,
        run: this.p.run + 1,
        run_done: !1
      }, this.write(), this.remote?.push(this.p).catch(() => void 0);
    }
    async syncProgressToDB(e) {
      await this.remote?.push(this.p);
    }
    async loadProgressFromDB(e) {
      let t = await this.remote?.pull();
      return t && this.applyRemote(t), this.p;
    }
    applyRemote(e) {
      let t = $f(this.p, Zf(e));
      ep(t, this.p) || (this.p = t, this.write());
    }
  };
function ip(e, t = () => null) {
  let n = document.createElement(`div`);
  n.className = `kt-trophy hidden`, n.innerHTML = `
    <div class="kt-by"></div>
    <div class="kt-case"><span class="kt-gem">💎</span><span class="kt-shine"></span></div>
    <div class="kt-plinth">KOHINOOR · GHAR AAYA 🇮🇳</div>
    <button type="button" class="kt-guard" aria-label="Wake the guard">💂<span class="kt-zzz">Z<i>z</i><b>z</b></span></button>
    <div class="kt-say"></div>`;
  let r = n.querySelector(`.kt-guard`),
    i = n.querySelector(`.kt-say`),
    a = n.querySelector(`.kt-by`),
    o = [`Haan ji! Sab safe hai!`, `Main jaag raha tha... bas aankhein band thi.`, `Kohinoor? Yahin hai, yahin hai!`, `Chai milegi kya?`],
    s = 0,
    c = 0;
  return r.addEventListener(`click`, e => {
    e.stopPropagation(), n.classList.add(`awake`), i.textContent = o[s++ % o.length], window.clearTimeout(c), c = window.setTimeout(() => n.classList.remove(`awake`), 1800);
  }), e.append(n), e => {
    n.classList.toggle(`hidden`, !e);
    let r = t();
    a.textContent = r ? `Brought home by\n${r}` : ``;
  };
}
var ap = `?v=20261110c_webp`,
  op = `?v=20261110c_lean`,
  sp = new Set([`mbapu.glb`, `trump.glb`, `ravi.glb`]),
  cp = `?v=20261112_neck`,
  lp = new Set([`kim_jong_un.glb`, `melodi.glb`, `putin.glb`, `hitler.glb`, `queen_elizabeth.glb`]);
function up(e, t) {
  return `${e}models/${t}${lp.has(t) ? cp : sp.has(t) ? op : ap}`;
}
function dp(e, t) {
  return `${e}models/mobile/${t}${lp.has(t) ? cp : op}`;
}
function fp(e) {
  return Math.atan2(Math.sin(e), Math.cos(e));
}
function pp(e) {
  return new Promise(t => {
    new De().load(e, e => t(e), void 0, () => t(null));
  });
}
var mp = `boss-halo`,
  hp = `boss-halo-shine`;
function gp(e, t, n, r) {
  let i = new Xe(n.tint);
  t.traverse(e => {
    let t = e;
    if (!t.isMesh) return;
    let r = e => {
      let t = e;
      if (!t.isMeshStandardMaterial) return e;
      let r = t.clone();
      return r.color.lerp(i, n.tintStrength), r.emissive = i.clone(), r.emissiveIntensity = n.tintStrength * .6, r;
    };
    t.material = Array.isArray(t.material) ? t.material.map(r) : r(t.material);
  });
  let a = new x();
  a.name = `boss-aura`, e.add(a);
  let o = _p(Ct(), n.aura[0], .16);
  o.scale.set(1.3 * r, 2.2 * r, 1), o.position.y = 1 * r, a.add(o);
  let s = new C(new he(.42, .62, 40), new h({
    color: n.aura[0],
    transparent: !0,
    opacity: .55,
    blending: 2,
    depthWrite: !1,
    side: 2
  }));
  s.rotation.x = -Math.PI / 2, s.position.y = .02, a.add(s);
  let c = N ? 5 : 10,
    l = [];
  for (let e = 0; e < c; e++) {
    let t = _p(Ct(), n.aura[e % 2], .7);
    t.scale.setScalar(.05 + e % 3 * .025), a.add(t), l.push({
      s: t,
      a: e / c * Math.PI * 2,
      r: .38 + e % 3 * .08,
      speed: .35 + e % 4 * .1,
      off: e / c
    });
  }
  let u = null;
  if (n.halo) {
    u = _p(yp(n.halo), 16777215, 1, !1), u.name = mp, u.scale.set(.62, .31, 1), u.position.y = 2.32 * r, a.add(u);
    let e = _p(Ct(), n.aura[1], .55);
    e.name = hp, e.scale.setScalar(.9), e.position.y = 2.32 * r, a.add(e);
  }
  o.onBeforeRender = () => {
    let e = performance.now() / 1e3,
      t = .85 + Math.sin(e * 3.1) * .15;
    o.material.opacity = .15 * t, s.scale.setScalar(.95 + Math.sin(e * 2.4) * .07), s.material.opacity = .4 + Math.sin(e * 2.4) * .15;
    for (let t of l) {
      let n = (e * t.speed + t.off) % 1,
        i = t.a + e * .9;
      t.s.position.set(Math.cos(i) * t.r, .15 + n * 2 * r, Math.sin(i) * t.r), t.s.material.opacity = Math.sin(n * Math.PI) * .75;
    }
    u && (u.position.y = 2.32 * r + Math.sin(e * 2) * .05, u.material.rotation = Math.sin(e * 1.3) * .08);
  };
}
function _p(e, t, n, r = !0) {
  let i = new Ce(new ze({
    map: e,
    color: t,
    transparent: !0,
    opacity: n,
    depthWrite: !1,
    blending: r ? 2 : 1
  }));
  return i.renderOrder = 3, i;
}
var vp = new Map();
function yp(e) {
  let t = vp.get(e);
  if (t) return t;
  let n = document.createElement(`canvas`);
  n.width = 256, n.height = 128;
  let r = n.getContext(`2d`);
  r.textAlign = `center`, r.textBaseline = `middle`, r.font = `96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`, r.fillText(e, 128, 70);
  let i = new fe(n);
  return i.colorSpace = Le, i.userData.shared = !0, vp.set(e, i), i;
}
var bp = `/`,
  xp = e => N ? dp(bp, e) : up(bp, e),
  Sp = {
    modi: xp(`modi.glb`),
    rahul: xp(`rahul.glb`),
    didi: xp(`didi.glb`),
    trump: xp(`trump.glb`),
    yogi: xp(`yogi.glb`),
    nitin: xp(`nitin.glb`),
    mbapu: xp(`mbapu.glb`),
    ravi: xp(`ravi.glb`),
    rishi: up(bp, `rishi.glb`).split("?")[0] + "?v=mended-v1",
    akash: up(bp, `akash.glb`).split("?")[0] + "?v=mended-v1",
    taksh: up(bp, `taksh.glb`).split("?")[0] + "?v=mended-v1",
    shishir: up(bp, `shishir.glb`).split("?")[0] + "?v=mended-v1",
    hrushikesh: up(bp, `hrushikesh.glb`).split("?")[0] + "?v=mended-v1",
    shaurya: up(bp, `shaurya.glb`).split("?")[0] + "?v=mended-v1",
    siddhant: up(bp, `siddhant.glb`).split("?")[0] + "?v=mended-v1",
    dhiraj: up(bp, `dhiraj.glb`).split("?")[0] + "?v=mended-v1",
    ayush: up(bp, `ayush.glb`).split("?")[0] + "?v=mended-v1",
    nikhil: up(bp, `nikhil.glb`).split("?")[0] + "?v=mended-v1",
    sarthak: up(bp, `sarthak.glb`).split("?")[0] + "?v=mended-v1",
    dhruv_singer: up(bp, `dhruv_singer.glb`).split("?")[0] + "?v=mended-v1",
    dwayne: up(bp, `dwayne.glb`).split("?")[0] + "?v=mended-v1",
    tushar: up(bp, `tushar.glb`).split("?")[0] + "?v=mended-v1",
    aryan: up(bp, `aryan.glb`).split("?")[0] + "?v=mended-v1",
    abhishek: up(bp, `abhishek.glb`).split("?")[0] + "?v=mended-v1",
    kenneth: up(bp, `kenneth.glb`).split("?")[0] + "?v=mended-v1",
    hetav: up(bp, `hetav.glb`).split(`?`)[0] + "?v=mended-v1",
    shade: xp(`shade.glb`).split("?")[0] + "?v=rig-fix-v1",
    deepam_schoolboy: up(bp, `deepam_schoolboy.glb`).split("?")[0] + "?v=mended-v1",
    lalu: xp(`lalu.glb`),
    amit: xp(`amit.glb`),
    dhruv: xp(`dhruv.glb`),
    akhilesh: xp(`akhilesh.glb`),
    vijay: xp(`vijay.glb`),
    amitabh: xp(`amitabh.glb`),
    samay: xp(`samay.glb`),
    ...Da(e => xp(e.modelPath))
  },
  Cp = {
    modi: up(bp, `modi.glb`),
    rahul: up(bp, `rahul.glb`),
    didi: up(bp, `didi.glb`),
    trump: up(bp, `trump.glb`),
    yogi: up(bp, `yogi.glb`),
    nitin: up(bp, `nitin.glb`),
    mbapu: up(bp, `mbapu.glb`),
    ravi: up(bp, `ravi.glb`),
    rishi: up(bp, `rishi.glb`).split("?")[0] + "?v=mended-v1",
    akash: up(bp, `akash.glb`).split("?")[0] + "?v=mended-v1",
    taksh: up(bp, `taksh.glb`).split("?")[0] + "?v=mended-v1",
    shishir: up(bp, `shishir.glb`).split("?")[0] + "?v=mended-v1",
    hrushikesh: up(bp, `hrushikesh.glb`).split("?")[0] + "?v=mended-v1",
    shaurya: up(bp, `shaurya.glb`).split("?")[0] + "?v=mended-v1",
    siddhant: up(bp, `siddhant.glb`).split("?")[0] + "?v=mended-v1",
    dhiraj: up(bp, `dhiraj.glb`).split("?")[0] + "?v=mended-v1",
    ayush: up(bp, `ayush.glb`).split("?")[0] + "?v=mended-v1",
    nikhil: up(bp, `nikhil.glb`).split("?")[0] + "?v=mended-v1",
    sarthak: up(bp, `sarthak.glb`).split("?")[0] + "?v=mended-v1",
    dhruv_singer: up(bp, `dhruv_singer.glb`).split("?")[0] + "?v=mended-v1",
    dwayne: up(bp, `dwayne.glb`).split("?")[0] + "?v=mended-v1",
    tushar: up(bp, `tushar.glb`).split("?")[0] + "?v=mended-v1",
    aryan: up(bp, `aryan.glb`).split("?")[0] + "?v=mended-v1",
    abhishek: up(bp, `abhishek.glb`).split("?")[0] + "?v=mended-v1",
    kenneth: up(bp, `kenneth.glb`).split("?")[0] + "?v=mended-v1",
    hetav: up(bp, `hetav.glb`).split(`?`)[0] + "?v=mended-v1",
    shade: up(bp, `shade.glb`).split("?")[0] + "?v=rig-fix-v1",
    deepam_schoolboy: up(bp, `deepam_schoolboy.glb`).split("?")[0] + "?v=mended-v1",
    lalu: up(bp, `lalu.glb`),
    amit: up(bp, `amit.glb`),
    dhruv: up(bp, `dhruv.glb`),
    akhilesh: up(bp, `akhilesh.glb`),
    vijay: up(bp, `vijay.glb`),
    amitabh: up(bp, `amitabh.glb`),
    samay: up(bp, `samay.glb`),
    ...Da(e => up(bp, e.modelPath))
  };
function wp(e) {
  if (!Ta(e)) return null;
  let t = ja(e);
  return t !== e && Sp[t] === Sp[e] ? t : null;
}
function Tp(e) {
  let t = wp(e);
  return Bp[e] ?? (t ? Bp[t] : void 0);
}
var Ep = {
    bulldozer: {
      url: xp(`bull1.glb`),
      owner: `yogi`
    },
    s400: {
      url: xp(`s400.glb`),
      owner: `putin`
    },
    shepherd: {
      url: xp(`shepherd.glb`),
      owner: `dhruv`
    }
  },
  Dp = {},
  Op = {};
function kp(e) {
  let t = Dp[e];
  return t ? Be(t) : null;
}
function Ap(e) {
  return Op[e] ?? [];
}
var jp = 1.32;
function Mp(e) {
  for (let t of e) t.tracks = t.tracks.filter(e => !/Head(?!Top)[^.]*\.scale$/.test(e.name));
}
var Np = g.degToRad(82),
  Pp = new O(1, 0, 0),
  Fp = new O(0, 1, 0),
  Ip = new O(0, 0, 1),
  Lp = [`Index`, `Middle`, `Ring`, `Pinky`],
  Rp = [1.45, 1.6, 1.05],
  zp = [.18, .22, .12],
  Bp = {},
  Vp = null;
function Hp(e) {
  if (!Vp) {
    let t = new Ke(e);
    Vp = t.fromScene(new We(), .04).texture, t.dispose();
  }
  return Vp;
}
function Up() {
  return Vp;
}
const fighterDownloads = new Map();
var Wp = 45e3;
function Gp(e, t) {
  return new Promise((n, r) => {
    let i = 0,
      a = () => {
        window.clearTimeout(i), i = window.setTimeout(() => r(Error(`download stalled: ${t}`)), Wp);
      };
    a(), e.load(t, e => {
      window.clearTimeout(i), n(e);
    }, a, e => {
      window.clearTimeout(i), r(e);
    });
  });
}
async function Kp(e, t) {
  let n = new me(),
    i = new Pe();
  i.setDRACOLoader(n);
  let a = Hp(e),
    o = t ?? r,
    s = [...new Set(o.map(e => wp(e) ?? e))].filter(e => e in Sp && !Bp[e]),
    c = [],
    l = Object.keys(Ep).filter(e => s.includes(Ep[e].owner) && !Dp[e]);
  await Promise.all([...l.map(async e => {
    try {
      let t = await Gp(i, Ep[e].url);
      em(t.scene), im(t.scene, a), t.scene.traverse(e => {
        let t = e;
        if (!t.isMesh) return;
        t.geometry.userData.shared = !0;
        let n = Array.isArray(t.material) ? t.material : [t.material];
        for (let e of n) {
          e.userData.shared = !0;
          let t = e.map;
          t && (t.userData.shared = !0);
        }
      }), Dp[e] = t.scene, Op[e] = t.animations;
    } catch (t) {
      console.warn(`[models] prop ${e} failed to load, using a stand-in`, t);
    }
  }), ...s.map(async e => {
    try {
      let t = await Gp(i, Sp[e]).catch(() => new Promise(e => setTimeout(e, 600)).then(() => Gp(i, `${Sp[e]}&retry=1`))).catch(() => Gp(i, Cp[e])),
        n = t.scene;
      Mp(t.animations), em(n), im(n, a), applyFighterColors(n, e), n.updateMatrixWorld(!0);
      let r = cm(n, `LeftUpLeg`);
      Bp[e] = {
        scene: n,
        scale: yt / (r ? r.getWorldPosition(new O()).y : yt),
        dance: t.animations.find(e => e.name === `dance`) ?? null,
        clips: fighterProfiles[e].fightClips ? t.animations : []
      }, c.push(e);
    } catch (t) {
      console.warn(`[models] ${e} failed to load`, t);
    }
  })]), n.dispose();
  for (let e of o) Tp(e) && !c.includes(e) && c.push(e);
  return c;
}
function qp(e) {
  return !!Tp(e);
}
function Yp(id) {
  if (Tp(id) || fighterDownloads.has(wp(id) ?? id)) return;
  void Xp(id,ok,null,`low`).catch(error => console.warn(`[models] prewarm failed`,error));
}
async function Xp(e, t, n, priority = `high`) {
  const key = wp(e) ?? e;
  if (Bp[key]) return n?.(100), true;
  let work = fighterDownloads.get(key);
  if (!work) {
    work = { listeners: new Set(), progress: 0, promise: null };
    fighterDownloads.set(key, work);
    work.promise = runFighterDownload(key,t,progress => {
      work.progress=progress;
      for (const notify of work.listeners) notify(progress);
    },priority).finally(() => fighterDownloads.delete(key));
  }
  if (n) { work.listeners.add(n); n(work.progress); }
  try { return await work.promise; } finally { if(n) work.listeners.delete(n); }
}
async function runFighterDownload(e, t, n, priority) {
  let r = wp(e);
  if (r) return Xp(r, t, n);
  if (Bp[e]) return n?.(100), !0;
  let i = new me(),
    a = new Pe();
  a.setDRACOLoader(i);
  let o = Hp(t),
    s = Sp[e] || Cp[e],
    c = new AbortController(),
    l = 0,
    u = () => {
      window.clearTimeout(l), l = window.setTimeout(() => c.abort(), Wp);
    };
  try {
    u();
    let t = await fetch(s, {
      priority,
      signal: c.signal
    });
    if (!t.ok) throw Error(`HTTP ${t.status}`);
    let r = Number(t.headers.get(`content-length`)) || (N ? 13e5 : 22e5),
      d = 0,
      f = t.body?.getReader(),
      p = [];
    if (!f) { const bytes = new Uint8Array(await t.arrayBuffer()); p.push(bytes); d = bytes.length; }
    else for (;;) {
      let {
        done: e,
        value: t
      } = await f.read();
      if (e) break;
      u(), p.push(t), d += t.length, n?.(Math.min(92, Math.round(d / r * 92)));
    }
    window.clearTimeout(l);
    let m = new Uint8Array(d),
      h = 0;
    for (let e of p) m.set(e, h), h += e.length;
    let g = await new Promise((e, t) => {
        a.parse(m.buffer, ``, e, t);
      }),
      _ = g.scene;
    Mp(g.animations), em(_), im(_, o), applyFighterColors(_, e), _.updateMatrixWorld(!0);
    let v = cm(_, `LeftUpLeg`);
    Bp[e] = {
      scene: _,
      scale: yt / (v ? v.getWorldPosition(new O()).y : yt),
      dance: g.animations.find(e => e.name === `dance`) ?? null,
      clips: fighterProfiles[e].fightClips ? g.animations : []
    };
    let y = Object.keys(Ep).filter(t => Ep[t].owner === e && !Dp[t]);
    for (let e of y) try {
      let t = await Gp(a, Ep[e].url);
      em(t.scene), im(t.scene, o), t.scene.traverse(e => {
        if (!e.isMesh) return;
        e.geometry.userData.shared = !0;
        let t = Array.isArray(e.material) ? e.material : [e.material];
        for (let e of t) e.userData.shared = !0, e.map && (e.map.userData.shared = !0);
      }), Dp[e] = t.scene, Op[e] = t.animations;
    } catch (t) {
      console.warn(`[models] prop ${e} failed to load`, t);
    }
    return n?.(100), i.dispose(), !0;
  } catch (n) {
    return window.clearTimeout(l), console.warn(`[models] progress download failed for ${e}, falling back`, n), i.dispose(), Kp(t, [e]).then(ids => ids.includes(e));
  }
}
async function Zp(e, t) {
  return Tp(e) ? !0 : Xp(e, t);
}
function Qp(e) {
  let t = new Set(),
    n = [],
    r = Tp(e);
  r && n.push(r.scene);
  for (let [t, r] of Object.entries(Ep)) {
    let i = Dp[t];
    r.owner === e && i && n.push(i);
  }
  for (let e of n) e.traverse(e => {
    let n = e.material;
    if (n) for (let e of Array.isArray(n) ? n : [n]) for (let n of Object.values(e)) {
      let e = n;
      e?.isTexture && !e.isRenderTargetTexture && e.image && t.add(e);
    }
  });
  return t;
}
function $p(e, t = !1) {
  let n = Tp(e.id);
  if (!n) throw Error(`${e.id}: model not loaded`);
  return new pm(e, n, t);
}
function em(e, t = 1024) {
  if (!N) return;
  let n = new Set();
  e.traverse(e => {
    let r = e.material;
    if (r) for (let e of Array.isArray(r) ? r : [r]) for (let r of Object.values(e)) {
      let e = r;
      if (!e?.isTexture || n.has(e)) continue;
      n.add(e);
      let i = e.image;
      if (!i || Math.max(i.width, i.height) <= t) continue;
      let a = t / Math.max(i.width, i.height),
        o = document.createElement(`canvas`);
      o.width = Math.round(i.width * a), o.height = Math.round(i.height * a), o.getContext(`2d`)?.drawImage(i, 0, 0, o.width, o.height), i.close?.(), e.image = o, e.needsUpdate = !0;
    }
  });
}
var tm = [{
  re: /^outfit_(top|bottom)$|^didi_(sari|blouse)$|^yogi_body$|^nitin_body$/,
  mode: `all`
}, {
  re: /^trump_body$/,
  mode: `blue`
}];
function nm(e, t) {
  let n = e.clone(),
    r = t === `all` ? `1.0` : `clamp((c.b - max(c.r, c.g)) * 14.0, 0.0, 1.0)`;
  return n.onBeforeCompile = e => {
    e.fragmentShader = e.fragmentShader.replace(`#include <map_fragment>`, `#include <map_fragment>
      {
        vec3 c = diffuseColor.rgb;
        float m = ${r};
        vec3 yiq = mat3(0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312) * c;
        float h = atan(yiq.z, yiq.y) + 3.14159265;
        yiq.yz = length(yiq.yz) * vec2(cos(h), sin(h));
        vec3 r = mat3(1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703) * yiq;
        // Low-saturation cloth: tint it (white → light blue, grey/navy → charcoal) so the twin is obvious.
        float sat = length(yiq.yz);
        float luma = yiq.x;
        vec3 tint = luma > 0.5 ? vec3(0.62, 0.78, 1.0) * luma * 1.05 : vec3(luma * 1.15, luma * 1.05, luma * 0.95);
        r = mix(tint, r, clamp(sat * 9.0, 0.0, 1.0));
        ${t === `blue` ? `r = vec3(0.30, 0.29, 0.27) + vec3(luma * 2.2);` : ``}
        diffuseColor.rgb = mix(c, clamp(r, 0.0, 1.0), m);
      }`);
  }, n.customProgramCacheKey = () => `alt-costume-${t}`, n;
}
function applyFighterColors(scene, id) {
  const brightness = fighterProfiles[id].brightness ?? 1;
  if (brightness === 1 && id !== "aryan") return;
  scene.traverse(mesh => {
    if (!mesh.isMesh) return;
    for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      if (brightness !== 1) material.color?.multiplyScalar(brightness);
      if (id !== "aryan" || !material.map) continue;
      // Aryan uses one atlas. Isolate warm midtones before lighting so his
      // navy shirt, red piping, dark curls and white shoes keep their colors.
      material.customProgramCacheKey = () => "aryan-skin-v1";
      material.onBeforeCompile = shader => {
        shader.fragmentShader = shader.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
          {
            vec3 c = diffuseColor.rgb;
            float skin = smoothstep(0.03, 0.15, c.r - c.b)
                       * smoothstep(0.015, 0.08, c.r - c.g)
                       * smoothstep(0.045, 0.15, c.g);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.39, 0.45, 0.46), skin);
          }`);
      };
    }
  });
}
function im(e, t) {
  let n = new Map();
  e.traverse(e => {
    let r = e;
    if (!r.isMesh) return;
    if (r.castShadow = !N, r.receiveShadow = !N, r.frustumCulled = !1, N) {
      let e = e => {
        if (!e.isMeshPhysicalMaterial) return e;
        let t = n.get(e);
        return t || (t = E.prototype.copy.call(new E(), e), n.set(e, t), e.dispose()), t;
      };
      r.material = Array.isArray(r.material) ? r.material.map(e) : e(r.material);
    }
    let i = Array.isArray(r.material) ? r.material : [r.material];
    for (let e of i) {
      if (!e.isMeshStandardMaterial) continue;
      e.envMap = t, e.envMapIntensity = .55;
      let n = e.name;
      /AvatarHead|AvatarBody/.test(n) ? e.roughness = .6 : /trump_head|yogi_head|nitin_head/.test(n) ? (e.roughness = .62, e.metalness = 0) : /trump_body/.test(n) ? (e.roughness = .78, e.metalness = 0, e.envMapIntensity = .6) : n === `bulldozer` ? (e.roughness = .66, e.metalness = .05, e.envMapIntensity = .45) : n.startsWith(`M_GermanShepherd`) ? (e.metalness = 0, e.envMapIntensity = .3, n.endsWith(`Transparent`) && (e.transparent = !1, e.alphaTest = .5, e.depthWrite = !0)) : /outfit|didi_(sari|blouse|chappal)|yogi_body|nitin_body/.test(n) ? (e.roughness = .88, e.envMapIntensity = .35) : /Cornea/.test(n) ? (e.roughness = .05, e.envMapIntensity = 1.2) : /Eyelashes/.test(n) ? e.color.setRGB(.04, .03, .03) : n === `glasses` && am(e);
    }
  });
}
function am(e) {
  let t = e.map?.image;
  if (!t || !t.width) return;
  let n = document.createElement(`canvas`);
  n.width = t.width, n.height = t.height;
  let r = n.getContext(`2d`, {
    willReadFrequently: !0
  });
  if (!r) return;
  r.drawImage(t, 0, 0);
  let i = r.getImageData(0, 0, n.width, n.height),
    a = i.data;
  for (let e = 0; e < a.length; e += 4) {
    let t = (a[e] + a[e + 1] + a[e + 2]) / 3 < 10 ? 70 : 255;
    a[e] = a[e + 1] = a[e + 2] = t;
  }
  r.putImageData(i, 0, 0);
  let o = new fe(n);
  o.flipY = e.map.flipY, e.alphaMap = o, e.transparent = !0, e.depthWrite = !1, e.roughness = .08, e.metalness = .2, e.envMapIntensity = 1.4, e.needsUpdate = !0;
}
var om = null;
function sm() {
  if (om) return om.clone();
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return n.addColorStop(0, `rgba(0,0,0,1)`), n.addColorStop(.5, `rgba(0,0,0,0.55)`), n.addColorStop(1, `rgba(0,0,0,0)`), t.fillStyle = n, t.fillRect(0, 0, 64, 64), om = new h({
    map: new fe(e),
    transparent: !0,
    depthWrite: !1,
    opacity: .55
  }), om.clone();
}
function cm(e, t) {
  let n = null,
    r = RegExp(`^${t}(_\\d+)?$`);
  return e.traverse(e => {
    !n && e.isBone && r.test(e.name) && (n = e);
  }), n;
}
var lm = new Ve(),
  um = new Ve(),
  dm = new Ve(),
  fm = new je(),
  pm = class {
    constructor(e, t, n = !1) {
      k(this, `def`, void 0), k(this, `root`, new x()), k(this, `current`, Al()), k(this, `yaw`, 0), k(this, `body`, new x()), k(this, `model`, void 0), k(this, `scale`, void 0), k(this, `j`, {}), k(this, `fingers`, {
        l: [],
        r: [],
        lThumb: [],
        rThumb: []
      }), k(this, `hipsRestPos`, new O()), k(this, `headCenter`, new v()), k(this, `handAnchor`, void 0), k(this, `eyes`, []), k(this, `hands`, void 0), k(this, `handRest`, void 0), k(this, `eyeAnchors`, {}), k(this, `A0L`, new Ve().setFromAxisAngle(Ip, -Np)), k(this, `A0R`, new Ve().setFromAxisAngle(Ip, Np)), k(this, `A0Linv`, this.A0L.clone().invert()), k(this, `A0Rinv`, this.A0R.clone().invert()), k(this, `breathT`, Math.random() * 10), k(this, `blinkIn`, 2 + Math.random() * 3), k(this, `blink`, 0), k(this, `winkAmt`, 0), k(this, `contact`, void 0), k(this, `mixer`, null), k(this, `danceAction`, null), k(this, `clipActions`, new Map()), k(this, `activeClip`, null), k(this, `fading`, new Map()), k(this, `boneRest`, []), this.def = e, this.root.rotation.order = `ZYX`, this.scale = t.scale, this.model = Be(t.scene), n && this.model.traverse(e => {
        let t = e;
        if (!t.isMesh) return;
        let n = e => {
          let t = tm.find(t => t.re.test(e.name));
          return t ? nm(e, t.mode) : e;
        };
        t.material = Array.isArray(t.material) ? t.material.map(n) : n(t.material);
      }), this.body.scale.setScalar(this.scale * (e.modelHeight ?? 1)), this.body.add(this.model), this.root.add(this.body), this.model.updateMatrixWorld(!0);
      let r = e => {
        let t = cm(this.model, e);
        if (!t) return null;
        let n = new Ve();
        t.parent.getWorldQuaternion(n);
        let r = {
          bone: t,
          rest: t.quaternion.clone(),
          P: n,
          Pinv: n.clone().invert()
        };
        return this.j[e] = r, r;
      };
      for (let e of [`Hips`, `Spine`, `Spine1`, `Spine2`, `Neck`, `Head`, `LeftArm`, `LeftForeArm`, `RightArm`, `RightForeArm`, `LeftUpLeg`, `LeftLeg`, `LeftFoot`, `RightUpLeg`, `RightLeg`, `RightFoot`]) r(e);
      for (let e of [`Left`, `Right`]) {
        let t = e === `Left` ? this.fingers.l : this.fingers.r;
        for (let n of Lp) t.push([1, 2, 3].map(t => r(`${e}Hand${n}${t}`)).filter(e => !!e));
        let n = [1, 2, 3].map(t => r(`${e}HandThumb${t}`)).filter(e => !!e);
        e === `Left` ? this.fingers.lThumb = n : this.fingers.rThumb = n;
        let i = cm(this.model, `${e}Eye`);
        i && this.eyes.push(i);
      }
      this.hipsRestPos.copy(this.j.Hips.bone.position);
      let i = e.forearmScale ?? 1;
      if (i !== 1) for (let e of [`LeftForeArm`, `RightForeArm`]) this.j[e]?.bone.scale.set(i, 1, i);
      this.j.Head.bone.scale.multiplyScalar(e.headScale ?? jp);
      let a = this.j.Head.bone,
        o = a.getWorldQuaternion(new Ve()).invert();
      this.headCenter.position.copy(new O(0, .1, .03).applyQuaternion(o)), a.add(this.headCenter);
      for (let e of [`Left`, `Right`]) {
        let t = cm(this.model, `${e}Eye`);
        if (!t) continue;
        let n = new v();
        n.position.copy(a.worldToLocal(t.getWorldPosition(new O()).add(new O(0, 0, .012)))), a.add(n), this.eyeAnchors[e === `Left` ? `l` : `r`] = n;
      }
      let s = e => cm(this.model, `${e}HandMiddle1`) ?? cm(this.model, `${e}Hand`);
      if (this.handAnchor = {
        l: s(`Left`),
        r: s(`Right`)
      }, this.hands = {
        l: cm(this.model, `LeftHand`),
        r: cm(this.model, `RightHand`)
      }, this.handRest = {
        l: this.hands.l?.quaternion.clone() ?? new Ve(),
        r: this.hands.r?.quaternion.clone() ?? new Ve()
      }, t.dance || t.clips.length) {
        this.model.traverse(e => {
          let t = e;
          t.isBone && this.boneRest.push({
            bone: t,
            q: t.quaternion.clone(),
            p: t.position.clone(),
            s: t.scale.clone()
          });
        }), this.mixer = new Re(this.model), t.dance && (this.danceAction = this.mixer.clipAction(t.dance));
        for (let e of t.clips) this.clipActions.set(e.name, this.mixer.clipAction(e));
      }
      this.contact = new C(new ge(.42, 32), sm()), this.contact.rotation.x = -Math.PI / 2, this.contact.renderOrder = -1, this.root.add(this.contact), Ta(e.id) && gp(this.root, this.model, Ea[e.id], e.modelHeight ?? 1), this.applyPose(this.current);
      this.wear = e.id === `siddhant` ? siddhantLanyards(this) : e.id === `dhiraj` ? dhirajGloves(this) : null, this.wear?.update(0);
    }
    updateContact() {
      let e = this.root.position.y;
      this.contact.position.set(0, -e + .012, 0);
      let t = Math.max(0, 1 - e / 1.6);
      this.contact.scale.setScalar(.6 + t * .4), this.contact.material.opacity = .55 * t, this.contact.visible = Math.abs(this.root.rotation.z) < .4;
    }
    set(e, t) {
      e && e.bone.quaternion.copy(e.Pinv).multiply(t).multiply(e.P).multiply(e.rest);
    }
    fromEuler(e, t, n, r = 1) {
      return lm.setFromEuler(fm.set(e * r, t * r, n * r, `XYZ`));
    }
    applyPose(e) {
      restoreLocalStrikeRig(this);
      let t = this.j,
        n = this.scale,
        r = Math.sin(this.breathT * 2.1) * .018;
      t.Hips.bone.position.set(this.hipsRestPos.x, this.hipsRestPos.y + e.rootY / n, this.hipsRestPos.z + e.rootZ / n), this.set(t.Hips, this.fromEuler(e.hipsF, e.hipsT, e.hipsS)), this.set(t.Spine, this.fromEuler(e.spineF, e.spineT, e.spineS, .5)), this.set(t.Spine1, this.fromEuler(e.spineF, e.spineT, e.spineS, .5)), this.set(t.Spine2, this.fromEuler(e.chestF - r, e.chestT, 0)), this.set(t.Neck, this.fromEuler(e.headF, e.headT, e.headS, .4)), this.set(t.Head, this.fromEuler(e.headF + r * .5, e.headT, e.headS + this.winkAmt * .12, .6)), um.setFromEuler(fm.set(-e.lShF, e.lShT, e.lShO, `XYZ`)).multiply(this.A0L), this.set(t.LeftArm, um), dm.setFromAxisAngle(Pp, -e.lEl), um.copy(this.A0Linv).multiply(dm).multiply(this.A0L), this.set(t.LeftForeArm, um), um.setFromEuler(fm.set(-e.rShF, -e.rShT, -e.rShO, `XYZ`)).multiply(this.A0R), this.set(t.RightArm, um), dm.setFromAxisAngle(Pp, -e.rEl), um.copy(this.A0Rinv).multiply(dm).multiply(this.A0R), this.set(t.RightForeArm, um), this.set(t.LeftUpLeg, this.fromEuler(-e.lThF, 0, e.lThO)), this.set(t.LeftLeg, dm.setFromAxisAngle(Pp, e.lKn)), this.set(t.LeftFoot, dm.setFromAxisAngle(Pp, e.lAnk)), this.set(t.RightUpLeg, this.fromEuler(-e.rThF, 0, -e.rThO)), this.set(t.RightLeg, dm.setFromAxisAngle(Pp, e.rKn)), this.set(t.RightFoot, dm.setFromAxisAngle(Pp, e.rAnk)), this.applyHand(this.fingers.l, this.fingers.lThumb, e.lHand, -1), this.applyHand(this.fingers.r, this.fingers.rThumb, e.rHand, 1);
      for (let [t, n, r, i] of [[this.hands.l, this.handRest.l, e.lWf, e.lWr], [this.hands.r, this.handRest.r, -e.rWf, -e.rWr]]) t && t.quaternion.copy(n).multiply(dm.setFromAxisAngle(Ip, r)).multiply(um.setFromAxisAngle(Fp, i));
    }
    applyHand(e, t, n, r) {
      let i = Math.max(0, Math.min(1, n));
      for (let t = 0; t < e.length; t++) {
        let n = e[t],
          a = .92 + t * .05;
        for (let e = 0; e < n.length; e++) {
          let t = (Rp[e] * (1 - i) + zp[e] * i) * a;
          this.set(n[e], dm.setFromAxisAngle(Ip, r * t));
        }
      }
      for (let e = 0; e < t.length; e++) {
        let n = (1 - i) * [.55, .5, .4][e] + i * .05;
        // Campus hands have a two-bone thumb: fold it across the knuckles.
        if (t.length === 2) {
          dm.setFromAxisAngle(Pp, (1 - i) * [.9, .3][e]), um.setFromAxisAngle(Fp, -r * (1 - i) * [.7, .6][e]), this.set(t[e], um.multiply(dm));
          continue;
        }
        dm.setFromAxisAngle(Pp, n), um.setFromAxisAngle(Fp, r * (1 - i) * (e === 0 ? .35 : 0)), this.set(t[e], dm.multiply(um));
      }
    }
    blendTo(e, t, n) {
      beginMotion(this);
      // Coming out of a clip, `current` is stale. Aim straight at the new pose
      // and let the motion layer ease over from what is on screen.
      if (this.clipLast) this.clipLast = !1, Object.assign(this.current, e);
      let r = 1 - Math.exp(-t * n);
      for (let t of kl) this.current[t] += (e[t] - this.current[t]) * r;
      this.tickLife(n), this.applyPose(this.current), finishMotion(this, `pose`, 0, !0, .16, n);
    }
    snapTo(e) {
      Object.assign(this.current, jl(e)), this.applyPose(this.current), resetMotion(this);
    }
    tickLife(e) {
      this.breathT += e, this.blinkIn -= e, this.blinkIn <= 0 && (this.blink = .14, this.blinkIn = 2.2 + Math.random() * 3.5);
      let t = 0;
      this.blink > 0 && (this.blink -= e, t = Math.sin(Math.max(0, this.blink / .14) * Math.PI));
      let n = Math.max(t, this.winkAmt);
      this.eyes.forEach((e, r) => {
        let i = r === 1 ? n : t;
        e.scale.set(1, 1 - .85 * i, 1);
      });
    }
    setTransform(e, t, n, r, i = .22) {
      this.root.position.set(e, t, 0);
      let a = n > 0 ? Math.PI / 2 - i : -Math.PI / 2 + i,
        o = r <= 0 ? 1 : 1 - Math.exp(-14 * r);
      this.yaw = fp(this.yaw + fp(a - this.yaw) * o), this.root.rotation.set(0, this.yaw, 0), this.updateContact();
    }
    setFree(e, t, n, r, i = 0) {
      this.root.position.set(e, t, n), this.yaw = fp(r), this.root.rotation.set(0, r, i), this.updateContact();
    }
    wink(e) {
      this.winkAmt = Math.max(0, Math.min(1, e));
    }
    handWorld(e, t) {
      return this.handAnchor[e].getWorldPosition(t);
    }
    // Solve after pose blending, in world units. Rotate the arm bones without
    // stretching them, keeping the elbow below and outside the shoulder.
    reachGrip(side, goal, weight=1, fingerDirection=null, thumbDirection=null) {
      if(weight<=0)return;
      const prefix=side==="r"?"Right":"Left";
      const upper=this.j[prefix+"Arm"].bone, lower=this.j[prefix+"ForeArm"].bone;
      const s=this.gripScratch??=Array.from({length:9},()=>new O());
      const [a,b,c,axis,pole,elbow,from,to,tip]=s;
      upper.getWorldPosition(a);lower.getWorldPosition(b);this.handWorld(side,c);
      // handWorld measures the middle knuckle. Rotating the wrist after
      // solving to that point would pull the grip away from the prop.
      const wrist=fingerDirection && this.hands[side];
      const palm=this.gripPalm??=new O();
      if(wrist){
        wrist.getWorldPosition(tip);
        palm.subVectors(c,tip);
        c.copy(tip);
        tip.copy(goal).addScaledVector(to.copy(fingerDirection).normalize(),-palm.length());
        if(palm.lengthSq()>1e-9) {
          palm.normalize().applyQuaternion(wrist.getWorldQuaternion(this.gripParent??=new Ve()).invert());
        } else palm.set(0,1,0);
      } else tip.copy(goal);
      const u=a.distanceTo(b),v=b.distanceTo(c);
      tip.lerp(c,1-weight);
      axis.subVectors(tip,a);
      const dist=Math.max(Math.abs(u-v)+.001,Math.min(u+v-.001,axis.length()));
      if(!axis.lengthSq()||u<.001||v<.001)return;
      axis.normalize();
      const along=(u*u-v*v+dist*dist)/(2*dist);
      pole.set(side==="r"?-.55:.55,-1,-.22).applyQuaternion(this.root.quaternion);
      if(weight<1)pole.lerp(from.subVectors(b,a).normalize(),1-weight);
      pole.addScaledVector(axis,-pole.dot(axis)).normalize();
      elbow.copy(a).addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,u*u-along*along)));
      tip.copy(a).addScaledVector(axis,dist);
      const parent=this.gripParent??=new Ve(), turn=this.gripTurn??=new Ve();
      const aim=(joint,start,end,target)=>{
        joint.parent.getWorldQuaternion(parent).invert();
        from.subVectors(end,start).normalize().applyQuaternion(parent);
        to.subVectors(target,start).normalize().applyQuaternion(parent);
        joint.quaternion.premultiply(turn.setFromUnitVectors(from,to));
      };
      aim(upper,a,b,elbow);
      lower.getWorldPosition(b);
      if(wrist)wrist.getWorldPosition(c);
      else this.handWorld(side,c);
      aim(lower,b,c,tip);
      if(wrist){
        wrist.parent.getWorldQuaternion(parent).invert();
        from.copy(palm).applyQuaternion(wrist.quaternion);
        to.copy(fingerDirection).normalize().applyQuaternion(parent);
        turn.setFromUnitVectors(from,to);
        turn.slerp(this.gripIdentity??=new Ve(),1-weight);
        wrist.quaternion.premultiply(turn);
        // Align the index-to-pinky line around the grip axis without
        // disturbing the position of the middle knuckle.
        const fingers=this.fingers?.[side];
        if(thumbDirection){
          if(fingers?.[0]?.[0] && fingers[3]?.[0]){
            fingers[0][0].bone.getWorldPosition(from);
            fingers[3][0].bone.getWorldPosition(to);
            from.sub(to);
          } else {
            // Campus meshes have rigid hands. In the bind pose the thumb
            // faces forward, along local -X on the left and +X on the right.
            from.set(side==="l"?-1:1,0,0).applyQuaternion(wrist.getWorldQuaternion(turn));
          }
          axis.copy(fingerDirection).normalize();
          from.projectOnPlane(axis).normalize();
          to.copy(thumbDirection).projectOnPlane(axis).normalize();
          const angle=Math.atan2(axis.dot(tip.crossVectors(from,to)),from.dot(to));
          wrist.quaternion.premultiply(turn.setFromAxisAngle(axis.applyQuaternion(parent),angle*weight));
        }
      }
    }
    headWorld(e) {
      return this.headCenter.getWorldPosition(e);
    }
    eyeWorld(e, t) {
      return this.eyeAnchors[e]?.getWorldPosition(t) ?? null;
    }
    chestWorld(e) {
      return this.j.Spine2.bone.getWorldPosition(e);
    }
    setFacePhoto() {}
    dispose() {
      this.wear?.dispose(), this.root.removeFromParent(), this.mixer?.stopAllAction(), this.model.traverse(e => e.skeleton?.dispose()), this.contact.geometry.dispose(), this.root.getObjectByName(`boss-aura`)?.traverse(e => {
        e.isMesh && e.geometry.dispose();
      });
    }
    playClip(e, t) {
      let n = this.clipActions.get(e.name);
      if (!n || !this.mixer) return !1;
      const smooth = !!motionState(this);
      beginMotion(this), restoreLocalStrikeRig(this), this.clipLast = !0;
      this.danceAction?.isRunning() && this.danceAction.stop(), n !== this.activeClip && (this.activeClip && this.fading.set(this.activeClip, 1), this.fading.delete(n), this.activeClip = n, n.enabled = !0, n.paused = !0, n.play());
      let r = smooth ? 0 : e.fade ?? .14,
        i = r > 0 ? t / r : 1,
        a = 0;
      for (let [e, t] of this.fading) {
        let n = t - i;
        n <= 0 ? (e.stop(), this.fading.delete(e)) : (this.fading.set(e, n), e.setEffectiveWeight(n), a += n);
      }
      n.setEffectiveWeight(Math.max(0, 1 - a));
      let o = n.getClip().duration;
      return n.time = e.cycle !== void 0 ? e.cycle % 1 * o : e.loop ? e.time % o : Math.min(e.time, o), this.mixer.update(0), this.applyHand(this.fingers.l, this.fingers.lThumb, e.open ?? 0, -1), this.applyHand(this.fingers.r, this.fingers.rThumb, e.open ?? 0, 1), poseLocalStrikeRig(this,e.attackMotion), finishMotion(this, e.name, n.time, e.loop, e.attackMotion ? .085 : Math.max(.13, e.fade ?? .18), t), !0;
    }
    setMirror(e) {
      this.body.scale.x = Math.abs(this.body.scale.x) * (e ? -1 : 1);
    }
    stopClip() {
      if (this.activeClip) {
        beginMotion(this), restoreLocalStrikeRig(this);
        for (let e of this.fading.keys()) e.stop();
        this.fading.clear(), this.activeClip.stop(), this.activeClip = null, this.restoreBones(), this.applyPose(this.current);
      }
    }
    playDance(e) {
      let t = this.danceAction;
      if (!t || !this.mixer) return !1;
      beginMotion(this), restoreLocalStrikeRig(this), this.clipLast = !0;
      if (!t.isRunning()) {
        for (let e of this.fading.keys()) e.stop();
        this.fading.clear(), this.activeClip?.stop(), this.activeClip = null, t.reset().play();
      }
      return this.mixer.update(e), finishMotion(this, `dance`, 0, !0, .3, e), !0;
    }
    stopDance() {
      let e = this.danceAction;
      e && e.isRunning() && (beginMotion(this), e.stop(), this.restoreBones(), this.applyPose(this.current));
    }
    restoreBones() {
      for (let e of this.boneRest) e.bone.quaternion.copy(e.q), e.bone.position.copy(e.p), e.bone.scale.copy(e.s);
    }
  },
  mm = class {
    constructor(e, t, n, r, i, a) {
      k(this, `id`, void 0), k(this, `rig`, void 0), k(this, `mode`, `stance`), k(this, `x`, void 0), k(this, `z`, void 0), k(this, `yaw`, void 0), k(this, `t`, Math.random() * 2), k(this, `walk`, null), k(this, `walked`, 0), k(this, `dancing`, !1), this.id = e, this.rig = $p(fighterProfiles[e]), n && this.rig.setFacePhoto(n), this.x = r, this.z = i, this.yaw = a, this.rig.snapTo(V(0, e)), this.rig.setFree(r, 0, i, a), t.add(this.rig.root);
    }
    set(e) {
      return this.dancing && e !== `dance` && (this.rig.stopDance?.(), this.dancing = !1), this.mode = e, this;
    }
    walkTo(e, t, n = 1.6, r = `stance`) {
      return this.set(`walk`), new Promise(i => {
        this.walk = {
          x: e,
          z: t,
          speed: n,
          done: () => (this.set(r), i())
        };
      });
    }
    finishWalk() {
      if (!this.walk) return;
      this.x = this.walk.x, this.z = this.walk.z;
      let e = this.walk.done;
      this.walk = null, e?.();
    }
    update(e) {
      if (this.t += e, this.walk) {
        let t = this.walk.x - this.x,
          n = this.walk.z - this.z,
          r = Math.hypot(t, n),
          i = this.walk.speed * e;
        this.yaw = Math.atan2(t, n), r <= i ? this.finishWalk() : (this.x += t / r * i, this.z += n / r * i, this.walked += i);
      }
      this.rig.setFree(this.x, 0, this.z, this.yaw), this.mode === `dance` && this.rig.playDance?.(e) ? this.dancing = !0 : this.rig.blendTo(this.pose(), this.mode === `lying` ? 6 : 12, e);
    }
    pose() {
      let {
        t: e,
        id: t
      } = this;
      switch (this.mode) {
        case `victory`:
        case `dance`:
          return ru(e, t);
        case `walk`:
          return Pl(e, this.walked, 1, t);
        case `lying`:
          return Ul(e);
        case `selfie`:
          return F(V(e, t), {
            rShF: 2.2,
            rShO: .55,
            rShT: -.3,
            rEl: 1.05,
            rHand: 1,
            lShF: .4,
            lShO: .35,
            lEl: .9,
            headT: -.25,
            headS: .12
          });
        case `wave`:
          return F(V(e, t), {
            rShF: 2.7,
            rShO: .5,
            rEl: .45 + Math.sin(e * 9) * .35,
            rHand: 1
          });
        case `jump`:
          return F(V(e, t), {
            rootY: Math.abs(Math.sin(e * 5.5)) * .28,
            lShF: 2.6,
            rShF: 2.6,
            lEl: .3,
            rEl: .3,
            lHand: 1,
            rHand: 1
          });
        case `crack`:
          return F(V(e, t), {
            lShF: 1.25,
            rShF: 1.25,
            lShO: -.25,
            rShO: -.25,
            lEl: 1.5 + Math.sin(e * 7) * .12,
            rEl: 1.5 - Math.sin(e * 7) * .12,
            lHand: 0,
            rHand: 0,
            chestF: .08
          });
        case `hold`:
          return F(V(e, t), {
            lShF: 2.9,
            rShF: 2.9,
            lShO: .15,
            rShO: .15,
            lEl: .35,
            rEl: .35,
            lHand: 1,
            rHand: 1,
            headF: -.25
          });
        default:
          return V(e, t);
      }
    }
    dispose() {
      this.rig.root.removeFromParent(), this.rig.dispose?.();
    }
  };
