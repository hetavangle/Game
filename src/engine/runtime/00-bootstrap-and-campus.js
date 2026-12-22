/* Recovered game source. Shared bindings follow files.json order. */
const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f || (m.f = ["assets/thali-B8snrXV_.js?v=2", "assets/three-JO4bes34.js", "assets/types-BcWGTVRW.js", "assets/khataKhat-CQ4F-5g6.js?v=2", "assets/kit-BDmneEvG.js?v=2", "assets/khelaHobe-DuQ4I4H_.js?v=2", "assets/visaRejected-BMRSNSvq.js?v=2", "assets/naamBadlo-7yY1XCkq.js?v=2", "assets/tollNaka-DyKdptrD.js?v=2", "assets/dhishoom-DUU_mbO7.js?v=2", "assets/samosa-C0sI-McJ.js?v=2", "assets/teenBandar-BU7-tYEe.js?v=2", "assets/chronology-u9NGL-Po.js?v=2", "assets/bellIcon-BbfmWvXY.js?v=2", "assets/rideRocket-DQsh5TfF.js?v=2", "assets/vesuvio-Ci-_uBA-.js?v=2", "assets/frozenAsset-DrV0h4pk.js?v=2", "assets/safeDeposit-D1slaO21.js?v=2", "assets/royalSalute-BrZ1CS2A.js?v=2", "assets/testLab-wbL9jzzc.js?v=2", "assets/rooms-gTsKdpkn.js"])) => i.map(i => d[i]);
import { a as e, c as t, i as n, o as i, r as a, s as o, t as s } from "./rooms-gTsKdpkn.js";
import { LOCAL_FIGHTERS as r, LOCAL_STAGE, LOCAL_STAGES, ROSTER_THUMB_INDEX, isLocalFighter, nextLocalFighter } from "./local-lineup.js?v=__ENGINE_REV__";
import { CHAPTERS, CHAPTER_STORAGE_KEY, chapterOpponent, isChapterDone, isChapterOpen, nextChapterFight, readChapterProgress, recordChapterWin } from "./campus-chapters.js?v=__ENGINE_REV__";
import { $ as c, A as l, B as u, C as d, D as f, E as p, F as m, G as h, H as g, I as _, J as v, K as y, L as b, M as ee, N as x, O as te, P as ne, Q as S, R as re, S as ie, St as ae, T as oe, U as se, V as ce, W as C, X as le, Y as ue, Z as de, _ as fe, _t as pe, a as me, at as he, b as ge, bt as _e, c as ve, ct as ye, d as be, dt as w, et as xe, f as Se, ft as Ce, g as we, gt as Te, h as Ee, ht as De, i as Oe, it as ke, j as Ae, k as je, l as Me, lt as Ne, m as T, n as Pe, nt as Fe, o as Ie, ot as Le, p as Re, pt as ze, q as E, r as Be, rt as Ve, s as He, st as Ue, t as We, tt as Ge, u as Ke, ut as qe, v as Je, vt as Ye, w as D, x as Xe, xt as O, y as Ze, yt as Qe, z as $e } from "./three-JO4bes34.js";
import { n as et, r as k } from "./types-BcWGTVRW.js";
var tt = `G-8K3H62CSPH`,
  nt = null;
function rt(e) {
  let t = e.dataset;
  return t.tile ? `tile_${t.tile}` : t.char ? `char_${t.char}` : t.opp ? `opp_${t.opp}` : t.stage ? `stage_${t.stage}` : t.diff ? `difficulty_${t.diff}` : e.id ? e.id : (e.textContent ?? ``).trim().slice(0, 30) || e.tagName.toLowerCase();
}
function it() {
  if (!(typeof window > `u` || nt)) {
    {
      let e = window;
      e.dataLayer = e.dataLayer || [], e.gtag = function () {
        e.dataLayer.push(arguments);
      }, e.gtag(`js`, new Date()), e.gtag(`config`, tt);
      let t = document.createElement(`script`);
      t.async = !0, t.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tt)}`, document.head.appendChild(t), nt = e.gtag;
    }
    document.addEventListener(`click`, e => {
      let t = e.target?.closest(`button, a, [data-tile], [data-char], [data-opp]`);
      !t || t.dataset.touch || t.closest(`#touch`) || A(`ui_click`, {
        control: rt(t)
      });
    }, {
      capture: !0
    });
  }
}
function A(e, t) {
  if (typeof window < `u` && nt) try {
    nt(`event`, e, t ?? {});
  } catch {}
}
function at(e) {
  A(`page_view`, {
    page_title: e,
    page_location: `${location.origin}${location.pathname}#${e}`
  });
}
var ot = e => Math.round((performance.now() - e) / 1e3),
  st = 1 / 60,
  j = 6.5,
  ct = .72,
  lt = 1.85,
  ut = .62,
  dt = {
    legs: .2,
    torso: .26,
    head: .16
  },
  ft = .52,
  pt = .15,
  mt = 1.2,
  ht = 2.6,
  gt = .45,
  _t = .45,
  vt = .07,
  yt = .97,
  bt = 1.2,
  xt = .3,
  St = null;
function Ct() {
  if (St) return St;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
  return n.addColorStop(0, `rgba(255,255,255,1)`), n.addColorStop(.25, `rgba(255,255,255,0.75)`), n.addColorStop(.6, `rgba(255,255,255,0.18)`), n.addColorStop(1, `rgba(255,255,255,0)`), t.fillStyle = n, t.fillRect(0, 0, 128, 128), St = new fe(e), St.userData.shared = !0, St;
}
function M(e, t, n = 1) {
  let r = new Ce(new ze({
    map: Ct(),
    color: e,
    transparent: !0,
    opacity: n,
    blending: 2,
    depthWrite: !1
  }));
  return r.scale.setScalar(t), r;
}
var wt = 3e3,
  Tt = class {
    constructor(e) {
      k(this, `points`, void 0), k(this, `pos`, new Float32Array(wt * 3)), k(this, `col`, new Float32Array(wt * 3)), k(this, `size`, new Float32Array(wt)), k(this, `alpha`, new Float32Array(wt)), k(this, `vel`, new Float32Array(wt * 3)), k(this, `life`, new Float32Array(wt)), k(this, `maxLife`, new Float32Array(wt)), k(this, `grav`, new Float32Array(wt)), k(this, `drag`, new Float32Array(wt)), k(this, `baseSize`, new Float32Array(wt)), k(this, `cursor`, 0), k(this, `tmpColor`, new Xe());
      let t = new we();
      t.setAttribute(`position`, new Ee(this.pos, 3)), t.setAttribute(`color`, new Ee(this.col, 3)), t.setAttribute(`size`, new Ee(this.size, 1)), t.setAttribute(`alpha`, new Ee(this.alpha, 1));
      let n = new ye({
        uniforms: {
          map: {
            value: Ct()
          }
        },
        vertexShader: `
        attribute float size; attribute float alpha; attribute vec3 color;
        varying vec3 vColor; varying float vAlpha;
        void main() {
          vColor = color; vAlpha = alpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (420.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
        fragmentShader: `
        uniform sampler2D map; varying vec3 vColor; varying float vAlpha;
        void main() {
          vec4 t = texture2D(map, gl_PointCoord);
          gl_FragColor = vec4(vColor * t.rgb * vAlpha * 1.6, t.a * vAlpha);
        }`,
        blending: 2,
        depthWrite: !1,
        transparent: !0
      });
      this.points = new xe(t, n), this.points.frustumCulled = !1, e.add(this.points);
    }
    emit(e, t) {
      this.tmpColor.set(t.color);
      for (let n = 0; n < t.count; n++) {
        let n = this.cursor;
        this.cursor = (this.cursor + 1) % wt;
        let r = t.jitter ?? 0;
        this.pos[n * 3] = e.x + (Math.random() - .5) * r * 2, this.pos[n * 3 + 1] = e.y + (Math.random() - .5) * r * 2, this.pos[n * 3 + 2] = e.z + (Math.random() - .5) * r * 2;
        let i = Math.random() * 2 - 1,
          a = Math.random() * 2 - 1,
          o = Math.random() * 2 - 1,
          s = Math.hypot(i, a, o) || 1;
        if (i /= s, a /= s, o /= s, t.dir) {
          let e = t.spread ?? .5;
          i = t.dir.x + i * e, a = t.dir.y + a * e, o = t.dir.z + o * e;
        }
        let c = t.speed * (.4 + Math.random() * .8);
        this.vel[n * 3] = i * c, this.vel[n * 3 + 1] = a * c, this.vel[n * 3 + 2] = o * c;
        let l = t.life * (.6 + Math.random() * .6);
        this.life[n] = l, this.maxLife[n] = l, this.grav[n] = t.gravity ?? 0, this.drag[n] = t.drag ?? 1.5, this.baseSize[n] = t.size * (.6 + Math.random() * .8);
        let u = .85 + Math.random() * .3;
        this.col[n * 3] = this.tmpColor.r * u, this.col[n * 3 + 1] = this.tmpColor.g * u, this.col[n * 3 + 2] = this.tmpColor.b * u;
      }
    }
    update(e) {
      for (let t = 0; t < wt; t++) {
        if (this.life[t] <= 0) {
          this.alpha[t] = 0, this.size[t] = 0;
          continue;
        }
        this.life[t] -= e;
        let n = Math.max(0, this.life[t] / this.maxLife[t]),
          r = Math.exp(-this.drag[t] * e);
        this.vel[t * 3] *= r, this.vel[t * 3 + 1] = this.vel[t * 3 + 1] * r - this.grav[t] * e, this.vel[t * 3 + 2] *= r, this.pos[t * 3] += this.vel[t * 3] * e, this.pos[t * 3 + 1] += this.vel[t * 3 + 1] * e, this.pos[t * 3 + 2] += this.vel[t * 3 + 2] * e, this.alpha[t] = n, this.size[t] = this.baseSize[t] * (.4 + n * .6);
      }
      let t = this.points.geometry;
      t.attributes.position.needsUpdate = !0, t.attributes.color.needsUpdate = !0, t.attributes.size.needsUpdate = !0, t.attributes.alpha.needsUpdate = !0;
    }
  },
  Et = new O(0, .3, 0),
  Dt = new he(.6, .8, 48),
  Ot = class {
    constructor(e) {
      k(this, `scene`, void 0), k(this, `particles`, void 0), k(this, `waves`, []), k(this, `sparkDir`, new O()), this.scene = e, this.particles = new Tt(e);
    }
    hitSpark(e, t, n, r) {
      let i = n ? 8378111 : 16761677;
      this.particles.emit(e, {
        count: Math.round(14 + t * 18),
        speed: 4 + t * 4,
        color: i,
        life: .35,
        size: .12 + t * .06,
        gravity: 6,
        drag: 3,
        dir: this.sparkDir.set(r, .3, .2),
        spread: 1.1
      }), this.particles.emit(e, {
        count: 2,
        speed: .3,
        color: 0xe9dfcf,
        life: .09,
        size: .29 + t * .22,
        drag: 6
      }), !n && t > .6 && this.shockwave(e, 16765562, .22, .28 * t, !0);
    }
    dust(e, t = 1) {
      this.particles.emit(e, {
        count: Math.round(18 * t),
        speed: 2.2,
        color: 9071434,
        life: .8,
        size: .35,
        gravity: -.5,
        drag: 3,
        dir: Et,
        spread: 1.4
      });
    }
    shockwave(e, t, n, r, i = !1) {
      let a = new C(Dt, new h({
        color: t,
        transparent: !0,
        opacity: .9,
        blending: 2,
        depthWrite: !1,
        side: 2
      }));
      a.position.copy(e), i ? a.userData.billboard = !0 : a.rotation.x = -Math.PI / 2, a.scale.setScalar(.3), this.scene.add(a), this.waves.push({
        mesh: a,
        life: n,
        max: n,
        grow: r
      });
    }
    update(e, t) {
      this.particles.update(e);
      for (let n = this.waves.length - 1; n >= 0; n--) {
        let r = this.waves[n];
        r.life -= e;
        let i = 1 - r.life / r.max;
        r.mesh.scale.setScalar(.3 + i * r.grow * 3), r.mesh.material.opacity = Math.max(0, 1 - i), r.mesh.userData.billboard && r.mesh.quaternion.copy(t.quaternion), r.life <= 0 && (this.scene.remove(r.mesh), r.mesh.material.dispose(), this.waves.splice(n, 1));
      }
    }
  },
  N = typeof window < `u` && (window.matchMedia(`(pointer: coarse)`).matches && (navigator.maxTouchPoints ?? 0) > 0 || new URLSearchParams(window.location.search).get(`mobile`) === `1`),
  kt = typeof navigator < `u` && (/iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === `MacIntel` && (navigator.maxTouchPoints ?? 0) > 1),
  At = typeof window < `u` && (window.matchMedia(`(display-mode: fullscreen)`).matches || window.matchMedia(`(display-mode: standalone)`).matches || navigator.standalone === !0);
function jt() {
  return window.matchMedia(`(orientation: portrait)`).matches;
}
function Mt() {
  N && (document.documentElement.classList.add(`touch`), document.addEventListener(`contextmenu`, e => e.preventDefault()), document.addEventListener(`gesturestart`, e => e.preventDefault()), document.addEventListener(`dblclick`, e => e.preventDefault(), {
    passive: !1
  }), Nt());
}
function Nt() {
  if (!kt || At) return;
  document.documentElement.classList.add(`ios-scroll`);
  let e = document.getElementById(`ios-swipe`),
    t = !1,
    n = !1,
    r = 0,
    i = () => {
      let i = !jt(),
        a = Math.min(screen.width, screen.height),
        o = window.innerHeight;
      i && window.scrollY > 20 && (r = Math.max(r, o));
      let s = o < Math.min(a, r || a) - 24,
        c = n;
      n = i && s && !t, e?.classList.toggle(`hidden`, !n), n && !c && window.scrollTo(0, 0);
    },
    a = () => requestAnimationFrame(i);
  window.addEventListener(`resize`, a), window.addEventListener(`scroll`, a, {
    passive: !0
  }), window.addEventListener(`orientationchange`, () => setTimeout(i, 300)), window.visualViewport?.addEventListener(`resize`, a), document.addEventListener(`touchmove`, e => {
    !n && !e.target.closest?.(`.legal-scroll, .st-body, .pay-step`) && e.preventDefault();
  }, {
    passive: !1
  }), e?.querySelector(`.swipe-skip`)?.addEventListener(`click`, () => {
    t = !0, i();
  }), i();
}
async function Pt() {
  if (N) {
    try {
      let e = document.documentElement;
      document.fullscreenElement || (e.requestFullscreen ? await e.requestFullscreen({
        navigationUI: `hide`
      }) : e.webkitRequestFullscreen && (await e.webkitRequestFullscreen()));
    } catch {}
    try {
      await screen.orientation.lock?.(`landscape`);
    } catch {}
  }
}
function Ft() {
  if (N) {
    try {
      screen.orientation.unlock?.();
    } catch {}
    document.fullscreenElement && document.exitFullscreen?.().catch(() => void 0);
  }
}
function It(e) {
  if (!N) return;
  let t = window.matchMedia(`(orientation: portrait)`);
  t.addEventListener(`change`, () => e(t.matches));
}
function Lt(e) {
  if (N) try {
    navigator.vibrate?.(e);
  } catch {}
}
var Rt = (e, t = .85, n = 0) => new E({
  color: e,
  roughness: t,
  metalness: n
});
function zt(e) {
  return e(1024, 1024, e => {
    let t = Math.random;
    e.fillStyle = `#4b4945`, e.fillRect(0, 0, 1024, 1024);
    for (let n = 0; n < 9e3; n++) {
      let n = 55 + t() * 50;
      e.fillStyle = `rgba(${n},${n - 3},${n - 8},0.5)`, e.fillRect(t() * 1024, t() * 1024, 2 + t() * 3, 2 + t() * 3);
    }
    for (let n = 0; n < 26; n++) {
      let n = t() * 1024,
        r = t() * 1024,
        i = 40 + t() * 140,
        a = e.createRadialGradient(n, r, 0, n, r, i);
      a.addColorStop(0, t() < .5 ? `rgba(150,120,80,0.45)` : `rgba(110,90,60,0.4)`), a.addColorStop(1, `rgba(150,120,80,0)`), e.fillStyle = a, e.fillRect(n - i, r - i, i * 2, i * 2);
    }
    e.fillStyle = `rgba(230,220,190,0.55)`;
    for (let n = 20; n < 1024; n += 170) t() > .25 && e.fillRect(n, 500, 100 - t() * 40, 16);
    e.strokeStyle = `rgba(25,24,22,0.7)`, e.lineWidth = 2;
    for (let n = 0; n < 24; n++) {
      let n = t() * 1024,
        r = t() * 1024;
      e.beginPath(), e.moveTo(n, r);
      for (let i = 0; i < 6; i++) n += (t() - .5) * 70, r += (t() - .5) * 70, e.lineTo(n, r);
      e.stroke();
    }
    for (let n = 0; n < 14; n++) {
      let n = t() * 1024,
        r = t() * 1024;
      e.fillStyle = `rgba(150,25,30,0.55)`;
      for (let i = 0; i < 6; i++) e.beginPath(), e.arc(n + (t() - .5) * 22, r + (t() - .5) * 22, 2 + t() * 6, 0, Math.PI * 2), e.fill();
    }
    let n = [`#e9e4d6`, `#d63a2a`, `#2f7fd4`, `#f2c230`, `#5cb85c`];
    for (let r = 0; r < 160; r++) e.fillStyle = n[r % n.length], e.globalAlpha = .55, e.save(), e.translate(t() * 1024, t() * 1024), e.rotate(t() * 3), e.fillRect(0, 0, 4 + t() * 9, 3 + t() * 6), e.restore();
    e.globalAlpha = 1;
  });
}
function Bt(e, t, n, r, i, a, o, s, c = 0) {
  let l = new C(new T(t, n, r), i);
  return l.position.set(a, o, s), l.rotation.y = c, e.add(l), l;
}
function Vt(e, t, n, r, i, a) {
  let o = new C(new D(t, t, .1, 14), n);
  o.rotation.x = Math.PI / 2, o.position.set(r, i, a), e.add(o);
}
function Ht(e, t) {
  let n = new x(),
    r = Rt(9067058);
  Bt(n, 1.8, .12, 1, r, 0, .75, 0), Bt(n, 1.8, .18, .06, r, 0, .88, .47), Bt(n, 1.8, .18, .06, r, 0, .88, -.47);
  for (let e of [-.45, .45]) Vt(n, .36, Rt(2829099), -.25, .36, e);
  Bt(n, .06, .06, 1.1, r, -1.15, .8, 0), Bt(n, .5, .05, .05, r, -1, .8, .5), Bt(n, .5, .05, .05, r, -1, .8, -.5);
  let i = Rt(e, .6),
    a = new w(.11, 8, 6),
    o = new _(a, i, 40),
    s = new se();
  for (let e = 0; e < 40; e++) {
    let t = Math.random() * .7,
      n = Math.random() * Math.PI * 2;
    s.setPosition(Math.cos(n) * t * 1.1, .88 + (.7 - t) * .35 + Math.random() * .05, Math.sin(n) * t * .55), o.setMatrixAt(e, s);
  }
  n.add(o), Bt(n, .04, 1.3, .04, Rt(6710886), .6, 1.45, 0);
  let c = new C(new ie(1, .4, 8), Rt(t, .9));
  return c.position.set(.6, 2.15, 0), n.add(c), n;
}
function Ut() {
  let e = new x(),
    t = Rt(3116858, .5, .2),
    n = Rt(16040960, .6),
    r = Rt(1907997, .7);
  Bt(e, 1.6, .55, 1.2, t, 0, .6, 0), Bt(e, .55, .75, .9, t, .95, .75, 0);
  let i = new C(new D(.45, .45, .9, 12, 1, !1, 0, Math.PI), t);
  return i.rotation.x = Math.PI / 2, i.rotation.z = -Math.PI / 2, i.position.set(1.22, .75, 0), e.add(i), Bt(e, 1.9, .12, 1.3, n, .15, 1.65, 0), Bt(e, 1.6, .9, .06, r, -.05, 1.15, .6), Bt(e, 1.6, .9, .06, r, -.05, 1.15, -.6).visible = !1, Bt(e, .06, .95, 1.2, r, -.75, 1.15, 0), Bt(e, .05, .55, .8, Rt(11065599, .1, .1), 1.25, 1.35, 0), Vt(e, .28, r, 1.15, .28, 0), Vt(e, .28, r, -.5, .28, .6), Vt(e, .28, r, -.5, .28, -.6), e;
}
function Wt(e, t) {
  let n = new x(),
    r = Rt(e, .95),
    i = new C(new Je(.17, .5, 4, 8), r);
  i.rotation.z = Math.PI / 2, i.position.y = t ? .17 : .48, n.add(i);
  let a = new C(new w(.15, 10, 8), r);
  a.position.set(.42, t ? .22 : .68, 0), n.add(a);
  let o = new C(new T(.16, .09, .1), r);
  o.position.set(.56, t ? .19 : .64, 0), n.add(o);
  for (let e of [-.07, .07]) {
    let r = new C(new ie(.05, .12, 4), Rt(3811868, .95));
    r.position.set(.4, t ? .35 : .81, e), n.add(r);
  }
  let s = new C(new D(.025, .04, .35, 5), r);
  if (s.position.set(-.45, t ? .2 : .62, 0), s.rotation.z = t ? 1.4 : .7, n.add(s), !t) for (let [e, t] of [[.25, .09], [.25, -.09], [-.25, .09], [-.25, -.09]]) {
    let i = new C(new D(.04, .035, .34, 5), r);
    i.position.set(e, .17, t), n.add(i);
  }
  return n;
}
function Gt(e) {
  let t = [15902389, 16175979, 6539200, 12048746, 15899227, 14141680, 16771e3],
    n = Rt(2762272, .6),
    r = Rt(14209216, .9),
    i = Rt(1842204, .6),
    a = new T(.9, 1, .1),
    o = [],
    s = -34,
    c = 0;
  for (; s < 34;) {
    let n = 4 + Math.random() * 3,
      a = 2 + Math.floor(Math.random() * 3),
      l = a * 3,
      u = -17 - Math.random() * 2;
    Bt(e, n, l, 6, Rt(t[c % t.length], .95), s + n / 2, l / 2, u);
    for (let t = 0; t < a; t++) {
      Bt(e, n * .9, .15, 1, r, s + n / 2, t * 3 + 2.3, u + 3.4);
      for (let e = 0; e < Math.floor(n / 1.6); e++) o.push(new O(s + .9 + e * 1.6, t * 3 + 1.6, u + 3.02));
    }
    let d = new C(new D(.55, .55, 1.1, 12), i);
    d.position.set(s + n * .6, l + .55, u), e.add(d), s += n + .3, c++;
  }
  let l = new _(a, n, o.length),
    u = new se();
  o.forEach((e, t) => l.setMatrixAt(t, u.makeTranslation(e.x, e.y, e.z))), e.add(l);
  let d = Rt(7827560, .8),
    f = [-24, -12, 0, 12, 24];
  for (let t of f) Bt(e, .18, 8, .18, d, t, 4, -11);
  let p = new $e({
    color: 1118481
  });
  for (let t = 0; t < f.length - 1; t++) for (let n = 0; n < 4; n++) {
    let r = new O(f[t], 7.4 - n * .25, -11),
      i = new O(f[t + 1], 7.4 - n * .2, -11),
      a = r.clone().lerp(i, .5).add(new O(0, -.9 - Math.random() * .8, 0)),
      o = new Fe(r, a, i).getPoints(16);
    e.add(new re(new we().setFromPoints(o), p));
  }
  for (let [t, n, r, i, a] of [[-9, -8, .3, 16747039, 14169130], [7.5, -9, -.25, 6012730, 3108820], [-17, -10.5, .1, 15088186, 15909424]]) {
    let o = Ht(i, a);
    o.position.set(t, 0, n), o.rotation.y = r, e.add(o);
  }
  for (let [t, n, r] of [[13, -10, -.5], [-4, -12, .35], [19, -12.5, 3]]) {
    let i = Ut();
    i.position.set(t, 0, n), i.rotation.y = r, e.add(i);
  }
  for (let [t, n, r, i, a] of [[-6.5, -5.2, .5, 13146714, !0], [10.5, -6, -2.2, 7031342, !1], [3, -7.5, 2.6, 15259312, !0]]) {
    let o = Wt(i, a);
    o.position.set(t, 0, n), o.rotation.y = r, e.add(o);
  }
  let m = new _(new T(.22, .02, .16), Rt(16777215, .9), 120),
    h = [15328470, 14039594, 3112916, 15909424, 6076508, 16777215],
    g = new Ve(),
    v = new O(1, 1, 1);
  for (let e = 0; e < 120; e++) {
    let t = new O((Math.random() < .5 ? -1 : 1) * (8 + Math.random() * 20), .02, -4 - Math.random() * 10);
    g.setFromAxisAngle(new O(0, 1, 0), Math.random() * 3), m.setMatrixAt(e, u.compose(t, g, v)), m.setColorAt(e, new Xe(h[e % h.length]));
  }
  e.add(m);
  let y = new E({
    color: 3815999,
    roughness: .05,
    metalness: .3
  });
  for (let [t, n, r] of [[-11, -4.5, 1.2], [9, -5, .9], [-2, -9, 1.5]]) {
    let i = new C(new ge(r, 18), y);
    i.rotation.x = -Math.PI / 2, i.scale.set(1.4, 1, 1), i.position.set(t, .03, n), e.add(i);
  }
} // PCCE, Verna. Static geometry is batched by shape and the materials use the
// same lighting and fog as the fighters. All distances are in arena units.
function pcceLight() {
  return {
    skyTop: 0x197dd0,
    skyMid: 0x61bfe8,
    skyBottom: 0xfff2ce,
    fog: 0xcde4e5,
    fogNear: 17,
    fogFar: 74,
    ground: 0x618b4b,
    platformSide: 0x6f706b,
    sunColor: 0xffedcf,
    sunIntensity: 2.52,
    sunPos: [-10, 13, 8],
    hemiSky: 0xe2f2ff,
    hemiGround: 0x958779,
    hemiIntensity: 1.51,
    sunDisc: [-42, 29, -90],
    sunDiscColor: 0xfff7d7,
    exposure: 1.03,
    floorRoughness: .85
  };
}
function pcceSeed() {
  let s = 2051;
  return () => (s = Math.imul(1664525, s) + 1013904223 >>> 0) / 4294967296;
}
function pccePaving() {
  return Xt(2048, 1024, c => {
    const rand = pcceSeed();
    const stone = ['#c5b7a5', '#d2c5b5', '#cdc0b1', '#c7baaa', '#d3c8bb', '#cbbdae'];
    c.fillStyle = '#958b82';
    c.fillRect(0, 0, 2048, 1024);
    for (let row = 0; row < 16; row++) for (let col = -1; col < 16; col++) {
      const u = col * 128 + 64 * (row % 2),
        v = row * 64;
      c.fillStyle = stone[Math.floor(rand() * stone.length)];
      c.fillRect(u + 1, v + 1, 127, 63);
      c.fillStyle = '#fffbef65';
      c.fillRect(u + 1, v + 1, 127, 1);
      c.fillRect(u + 1, v + 1, 1, 62);
    }
    for (let k = 0; k < 21000; k++) {
      c.fillStyle = k % 2 ? '#64483111' : '#fff5d933';
      c.fillRect(rand() * 2048, rand() * 1024, rand() * 4, rand() * 3);
    }
    // Inlaid border and a circular tide motif in the centre of the court.
    c.translate(1024, 512);
    c.scale(1.032, 1);
    const navy = '#304b61',
      gold = '#dfaa57',
      white = '#f6ead1';
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(1, sign);
      for (const [y, hue, thickness] of [[379, navy, 4], [393, navy, 39], [407, gold, 8], [446, navy, 5]]) {
        c.fillStyle = hue;
        c.fillRect(-1024, y, 2048, thickness);
      }
      c.restore();
    }
    function disc(r, color) {
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.fillStyle = color;
      c.fill();
    }
    c.scale(.76, .76);
    c.globalAlpha = .79;
    disc(242, navy);
    disc(237, white);
    disc(229, navy);
    disc(222, gold);
    disc(215, navy);
    for (let i = 0; i < 48; i++) {
      c.rotate(Math.PI / 24);
      c.fillStyle = i % 3 ? white : gold;
      c.fillRect(-2, 193, 4, i % 3 ? 8 : 15);
    }
    disc(181, white);
    disc(175, '#315871');
    disc(126, gold);
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(-164, 17 + i * 32);
      for (let xx = -164; xx <= 164; xx += 4) c.lineTo(xx, 17 + i * 32 + Math.sin(xx / 23) * 10);
      c.lineTo(134, 100);
      c.lineTo(-134, 100);
      c.closePath();
      c.fillStyle = [navy, '#4ca5b4', navy][i];
      c.fill();
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 93px Arial';
    c.lineWidth = 11;
    c.strokeStyle = navy;
    c.fillStyle = white;
    c.strokeText('PCCE', 0, -22);
    c.fillText('PCCE', 0, -22);
    c.font = 'bold 36px Arial';
    c.fillText('G O A', 0, 128);
    c.globalAlpha = 1;
    c.resetTransform();
    // Soft palm shadows crossing the outside edges of the court.
    const sh = document.createElement('canvas');
    sh.width = 1024;
    sh.height = 512;
    const ctx = sh.getContext('2d');
    ctx.fillStyle = '#263b49';
    function shadowLeaf(u, v, angle, len) {
      ctx.save();
      ctx.translate(u, v);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * .5, -len * .1, len, 0);
      ctx.quadraticCurveTo(len * .4, -len * .067, 0, 6);
      ctx.fill();
      for (let i = 0; i < 22; i++) for (const sign of [-1, 1]) {
        const progress = i / 23,
          x = len * progress,
          y = -.18 * x * (1 - progress);
        const a = (.06 + .16 * Math.sin(progress * Math.PI)) * len * (.83 + rand() * .26);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + a * .16, y + sign * a * .72, x + a * .8, y + sign * a);
        ctx.quadraticCurveTo(x + a * .25, y + sign * a * .46, x + len * .043, y);
        ctx.fill();
      }
      ctx.restore();
    }
    for (let side of [0, 1]) {
      for (let i = 0; i < 9; i++) shadowLeaf(side ? 926 : 51, side ? 60 : 434, i * .67 + side * .45, 190 + 160 * rand());
    }
    c.globalAlpha = .24;
    c.filter = 'blur(4px)';
    c.drawImage(sh, 0, 0, 2048, 1024);
    c.filter = 'none';
    c.globalAlpha = 1;
  });
}
function pcceCampus(group) {
  group.name = 'PCCE Goa courtyard';
  const random = pcceSeed(),
    tau = 2 * Math.PI;
  const boxes = [],
    trunks = [],
    shrubs = [],
    pots = [];
  const box = (xx, y, z, width, height, depth, color, angle = 0) => boxes.push([xx, y, z, width, height, depth, color, 0, angle, 0]);
  const oval = (xx, y, z, sx, sy, sz, color) => shrubs.push([xx, y, z, sx, sy, sz, color, 0, 0, 0]);
  const rod = (xx, y, z, r, height, color, tilt = 0) => trunks.push([xx, y, z, r, height, r, color, 0, 0, tilt]);
  function batch(geo, entries) {
    const mesh = new _(geo, fn({
        roughness: .95
      }), entries.length),
      obj = new v();
    entries.forEach(([xx, y, z, w, h, d, color, rx, ry, rz], i) => {
      obj.position.set(xx, y, z);
      obj.rotation.set(rx, ry, rz);
      obj.scale.set(w, h, d);
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
      mesh.setColorAt(i, new Xe(color));
    });
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  function panel(xx, y, z, w, h, texture, turn = 0) {
    const mesh = new C(new S(w, h), fn({
      map: texture,
      transparent: true,
      alphaTest: .24,
      roughness: .87
    }));
    mesh.position.set(xx, y, z);
    mesh.rotation.y = turn;
    group.add(mesh);
    return mesh;
  }
  const frame = 0x9eaeb3,
    edge = 0xc8d4d0,
    shadow = 0x4e636b,
    slate = 0x334b55;
  const wood = 0x813b24,
    rail = 0x263d48;
  // The long recessed teaching block, painted lintels and open sun-breaker grid.
  // The rear faces of the bays have their own baked recess shadows.
  const windows = Xt(512, 512, c => {
    const wall = c.createLinearGradient(0, 0, 0, 512);
    wall.addColorStop(0, '#34474b');
    wall.addColorStop(.35, '#778886');
    wall.addColorStop(1, '#b3b9af');
    c.fillStyle = wall;
    c.fillRect(0, 0, 512, 512);
    for (const [top, h] of [[35, 63], [154, 269]]) {
      c.fillStyle = '#73351f';
      c.fillRect(24, top, 464, h);
      for (let a = 0; a < 6; a++) {
        const u = 36 + 75 * a;
        const glass = c.createLinearGradient(0, top, 0, top + h);
        glass.addColorStop(0, '#1c353e');
        glass.addColorStop(.55, a % 3 ? '#465b5b' : '#6f7970');
        glass.addColorStop(1, '#293e41');
        c.fillStyle = glass;
        c.fillRect(u, top + 9, 63, h - 19);
        if (h > 90) {
          c.fillStyle = '#d1d3af22';
          c.fillRect(u + 3, top + 12, 10, h - 30);
          c.fillStyle = '#6d351e';
          c.fillRect(u, top + 89, 64, 10);
          c.fillRect(u, top + 200, 64, 9);
          c.fillStyle = '#b16735';
          c.fillRect(u - 4, top + 9, 4, h - 17);
        }
      }
      c.fillStyle = '#111f2c50';
      c.fillRect(20, top, 472, 23);
    }
    c.fillStyle = '#30455050';
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(256, 0);
    c.lineTo(54, 512);
    c.lineTo(0, 512);
    c.fill();
  });
  const cols = [-7.2, -5.14, -3.08, -1.02, 1.02, 3.08, 5.14, 7.2, 9.26, 11.32];
  for (const xx of cols) {
    box(xx, 2.62, -14.15, .29, 5.85, .64, frame);
    box(xx - .121, 2.62, -13.824, .048, 5.82, .021, 0xbac8c4);
    box(xx + .18, 2.57, -14.72, .11, 5.71, .72, shadow);
    box(xx, 5.39, -15.73, .24, .28, 3.04, frame);
    box(xx, .11, -14.12, .42, .54, .76, 0x708487);
  }
  for (let i = 0; i < cols.length - 1; i++) {
    const xx = (cols[i] + cols[i + 1]) / 2;
    for (let f = 0; f < 3; f++) {
      const yy = f * 1.83 + .83;
      if (f === 0 && Math.abs(xx) < 1) continue;
      if (f === 2) {
        box(xx, yy - .39, -16.1, 2.08, 1.11, .32, slate);
        for (let d = -.79; d < .99; d += .4) box(xx + d, yy + .693, -15.32, .055, .09, 2.47, 0x586866);
        box(xx, yy + .65, -15.32, 2.07, .033, 2.47, 0xf3dbb5);
        box(xx, yy - .012, -15.76, 2.07, .098, .46, frame);
        continue;
      }
      box(xx, yy, -16.03, 2.08, 1.86, .32, shadow);
      panel(xx, yy, -15.854, 2.06, 1.76, windows);
      for (const delta of [-.62, .47]) {
        box(xx, yy + delta, -15.765, 2.04, .067, .28, edge);
        box(xx, yy + delta - .081, -15.842, 2.04, .076, .06, shadow);
      }
      box(xx, yy + .79, -15.13, 2.12, .17, 1.81, 0x73868a);
      box(xx, yy + .72, -14.6, 2.1, .14, .21, shadow);
    }
  }
  for (const yy of [1.65, 3.48, 5.42]) {
    box(2.06, yy, -14.07, 18.76, .26, .43, frame);
    box(2.06, yy + .119, -13.842, 18.78, .038, .042, edge);
    box(2.06, yy - .166, -14.19, 18.5, .06, .27, shadow);
  }
  // Pale raised letters on the broad concrete end pier.
  box(-7.74, 2.69, -15.7, 1.61, 6.06, 3.95, frame);
  box(-7.74, 2.71, -13.7, 1.59, 6.02, .08, 0x879da5);
  box(-7.74, 5.74, -15.7, 1.72, .13, 4.12, edge);
  panel(-7.74, 3.02, -13.635, 1.48, 5.37, Xt(256, 1024, c => {
    c.font = '900 218px Arial';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (let i = 0; i < 4; i++) {
      const y = 136 + 242 * i;
      c.shadowColor = 'rgba(15,30,39,.8)';
      c.shadowBlur = 8;
      c.shadowOffsetX = 7;
      c.shadowOffsetY = 12;
      c.fillStyle = '#627276';
      c.fillText('PCCE'[i], 126, y + 6);
      c.shadowColor = 'transparent';
      c.fillStyle = '#fffcee';
      c.fillText('PCCE'[i], 121, y - 1);
    }
  }));
  // Slightly oblique view of the front block. The court and entrance
  // remain square to the play area, even at the ends of a fight.
  for (const b of boxes) {
    b[1] *= .82;
    b[4] *= .82;
    b[2] -= 1.52 + .077 * b[0];
    b[8] = .077;
  }
  for (const m of group.children) {
    m.scale.y = .82;
    m.position.y *= .82;
    m.position.z -= 1.52 + .077 * m.position.x;
    m.rotation.y = .077;
  }
  // The shaded entrance and long ramp, with a glimpse of the garden beyond.
  box(0, -.132, -15.86, 2.46, .24, 17.1, 0x858988);
  box(0, .86, -23.55, 2.86, 2.24, .38, 0x25383a);
  box(0, .69, -23.25, 1.61, 1.58, .1, 0x25343e);
  box(0, .67, -23.18, .058, 1.54, .049, wood);
  for (let i = 0; i < 8; i++) box(0, 1.926, -14.74 - i * 1.08, 2.72, .118, 1.075, i % 2 ? 0xb7a88b : 0x877d67);
  box(0, 1.38, -23.29, 1.95, .43, .17, 0x9a6539);
  for (const side of [-1, 1]) for (let n = 0; n < 8; n++) {
    box(side * 1.28, .966, -15.54 - n * 1.02, .135, 2.19, .20, frame);
    box(side * 1.54, .91, -15.54 - n * 1.02, .10, 2.19, 1.07, slate);
  }
  for (let i = 0; i < 13; i++) {
    const zz = -8.24 - i * 1.23;
    box(0, -.008, zz, 2.32, .021, .46, i % 2 ? 0x666d72 : 0x707679);
    for (const side of [-1, 1]) {
      box(side * 1.135, .29, zz, .032, .64, .032, rail);
      box(side * 1.16, .307, zz - .56, .021, .59, .022, rail);
      if (i > 5) {
        box(side * 1.31, .861, zz, .18, 2.16, .18, frame);
        box(0, 1.865, zz, 2.91, .126, .52, edge);
      }
    }
  }
  for (const side of [-1, 1]) {
    box(side * 1.135, .618, -15.67, .057, .054, 15.13, rail);
    box(side * 1.135, .637, -15.67, .059, .014, 15.13, 0x9f8463);
    box(side * 1.62, .10, -12.49, .68, .52, 5.85, wood);
    box(side * 1.62, .368, -12.49, .76, .085, 5.92, 0xbe6543);
    box(side * 1.45, 1.064, -11.52, .18, 2.74, .26, frame);
    box(side * 1.55, 1.064, -13.53, .18, 2.74, .26, frame);
  }
  box(0, 2.403, -12.92, 3.52, .18, 3.65, edge);
  box(0, 2.268, -12.91, 3.17, .1, 3.39, 0xe6cda7);
  box(0, 2.579, -11.077, 3.63, .508, .15, 0x163449);
  box(0, 2.319, -10.99, 3.64, .039, .045, 0xd19b45);
  panel(0, 2.593, -10.991, 3.55, .444, Xt(1024, 128, c => {
    c.fillStyle = '#fff8e7';
    c.font = 'bold 84px Arial';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('P C C E    •    G O A', 512, 68);
  }));
  for (let k = 0; k < 3; k++) box(0, -.057 - k * .094, -7.38 + k * .37, 2.75 + .32 * k, .11, .49, 0xc0bfb6);
  box(0, -.214, -5.19, 3.8, .26, 3.21, 0xb1a391);
  for (let s of [-1, 1]) {
    box(s * 9.7, -.19, -5.9, 15.5, .19, 2.24, 0xb8ac93);
    box(s * 9.7, -.084, -6.97, 15.5, .23, .18, 0xf4e6cb);
    box(s * 9.7, -.012, -7.06, 15.5, .045, .13, 0xad6343);
    box(s * 9.7, .004, -6.98, 15.5, .089, .11, 0x985235);
    for (let i = 0; i < 24; i++) {
      box(s * (1.97 + i * .62), .059, -6.965, .60, .034, .162, 0xc2704c);
    }
  }
  // A single vertex-colour mesh holds the palm leaflets and courtyard plants.
  const vertices = [],
    colors = [];
  function tri(a, b, c, tint, shade = 1) {
    vertices.push(...a, ...b, ...c);
    colors.push(tint.r * shade, tint.g * shade, tint.b * shade, tint.r * shade, tint.g * shade, tint.b * shade, tint.r * shade * 1.17, tint.g * shade * 1.14, tint.b * shade * 1.07);
  }
  function blade(base, tip, width, angle, color, curve = 0) {
    const ax = width * Math.cos(angle),
      az = width * Math.sin(angle);
    const mid = [base[0] * .54 + tip[0] * .46, base[1] * .54 + tip[1] * .46 + curve, base[2] * .54 + tip[2] * .46];
    const a = [mid[0] - ax, mid[1] - .028, mid[2] - az],
      b = [mid[0] + ax, mid[1] - .028, mid[2] + az];
    tri(base, a, mid, color, .7);
    tri(mid, a, tip, color, .78);
    tri(base, b, mid, color);
    tri(mid, b, tip, color, 1.07);
  }
  function palm(xx, zz, height, radius, lean) {
    const top = xx + lean;
    for (let i = 0; i < 10; i++) {
      const u = (i + .5) / 10;
      const w = .088 + (.045 * (1 - u) + .08 * (1 - u) ** 8) * radius * .46;
      rod(xx + lean * u * u, height * u - .3, zz, w, height * .107, i < 8 ? i % 2 ? 0x887658 : 0xa29470 : 0x74854b, -lean * u * 2 / height);
      rod(xx + lean * u * u, height * u - .3, zz, w * 1.052, .026, 0x675d47, -lean * u * 2 / height);
    }
    const y = height - .3;
    oval(top, y, zz, .235, .28, .235, 0x67752a);
    const count = N ? 12 : 16;
    for (let k = 0; k < count; k++) {
      const angle = k * 2.39996 + xx * .42;
      const up = k / count;
      const length = radius * (1 - .49 * up * up) * (.83 + random() * .3);
      const drop = radius * (1.01 - up * 1.54);
      const dx = Math.cos(angle),
        dz = Math.sin(angle);
      const tint = new Xe([0x355f2a, 0x48782d, 0x669733, 0x9eb944, 0x76a532][Math.floor(up * 4.98)]);
      tint.multiplyScalar(.61 + random() * .53);
      const point = u => [top + dx * length * u, y + radius * .8 * u - drop * u * u - radius * .23 * u ** 4, zz + dz * length * u];
      const segments = N ? 9 : 15;
      for (let i = 0; i < segments; i++) {
        const a = i / segments,
          b = (i + 1) / segments;
        const base = point(a),
          next = point(b);
        const edge = [base[0] - dz * .044, base[1] - .017, base[2] + dx * .044];
        tri(edge, base, next, tint, 1.18);
        tri(next, edge, [next[0] - dz * .04, next[1] - .017, next[2] + dx * .04], tint, .84);
        for (const side of [-1, 1]) {
          const reach = radius * (.12 + .19 * Math.sin(a * Math.PI)) * (.83 + random() * .27);
          const lead = .19 + .30 * a;
          const tip = [next[0] + reach * (dx * lead - side * dz * .6), next[1] - reach * (.92 - .51 * up + random() * .23), next[2] + reach * (dz * lead + side * dx * .6)];
          blade(base, tip, radius * (.50 - .27 * a) / segments, angle, tint, reach * .24);
        }
      }
    }
  }
  for (const args of [[-8.11, -8.87, 4.24, 2.19, .46], [8.24, -8.53, 4.38, 2.53, -.73], [-10.76, -12.51, 5.44, 2.33, -.52], [10.81, -12.64, 6.55, 2.64, -.45], [-3.94, -11.99, 4.18, 1.96, -.40], [4.68, -11.12, 4.48, 2.17, .39], [-13.8, -15, 7.3, 3.51, -.55], [14.3, -15, 6.8, 3.05, .55], [-18.2, -21, 8.3, 3.68, .56], [19.32, -21, 6.5, 3.66, .6]]) palm(...args);
  for (let i = 0; i < 68; i++) {
    const xx = random() * 62 - 31,
      zz = -25 - random() * 10;
    const yy = random() * 2.2 + 1.36;
    rod(xx, yy * .42, zz, .28, yy, 0x5b5942);
    for (let k = 0; k < 3; k++) oval(xx + random() * 3 - 1, yy - random(), zz, 1 + random() * 2.3, 1.3 + random(), 1.81, [0x326248, 0x437954, 0x6a8e3f][k]);
  }
  const green = [0x73953a, 0x2b6041, 0x4c7627, 0x427644, 0x8fa740, 0x214936];
  function plant(xx, y, zz, size, n) {
    for (let i = 0; i < n; i++) {
      const a = i * 2.399 + xx,
        dist = (.35 + random() * .82) * size;
      blade([xx, y, zz], [xx + dist * Math.sin(a), y + size * (.3 + random() * 1.21), zz + dist * Math.cos(a)], size * .135, -a, new Xe(green[i % 6]), .22 * size);
    }
  }
  for (const side of [-1, 1]) {
    for (let k = 0; k < 58; k++) {
      const xx = side * (1.94 + random() * 13),
        zz = -7.63 - random() * 2.38;
      const size = .14 + random() * .25;
      oval(xx, .04, zz, size * 1.34, size * .72, size, green[k % 6]);
      plant(xx, .131, zz, size * 1.15, N ? 7 : 11);
      if (k % 3 === 0) {
        const color = k % 2 ? 0xfa8352 : 0xdf3372;
        for (let i = 0; i < 6; i++) oval(xx + random() * .42 - .17, .09 + size + random() * .135, zz + .05 + random() * .25, .077, .065, .065, color);
      }
    }
    for (let k = 0; k < 19; k++) plant(side * 1.62, .4, -9.7 - k * .29, .22 + random() * .149, 8);
    for (const xx of [1.62, 5.4, 7.8]) {
      const zz = xx < 2 ? -6.73 : -7.3;
      pots.push([side * xx, .17, zz, .35, .55, .35, 0xaa4f2e, 0, 0, 0]);
      rod(side * xx, .393, zz, .38, .085, 0xe08555);
      plant(side * xx, .382, zz, .585, 31);
    }
  }
  // Irregular canopy shadows across the lawn keep the mid-ground grounded.
  for (let s of [-1, 1]) for (let i = 0; i < 23; i++) oval(s * (1.8 + random() * 12), -.285, -8.8 - random() * 4.3, .63 + random(), .041, 1.35, 0x446336);
  batch(new T(1, 1, 1), boxes);
  batch(new D(.91, 1, 1, 8), trunks);
  batch(new D(1, .66, 1, 14), pots);
  batch(new w(1, 6, 4), shrubs);
  const leaves = new we();
  leaves.setAttribute('position', new Ee(new Float32Array(vertices), 3));
  leaves.setAttribute('color', new Ee(new Float32Array(colors), 3));
  const leafMat = new h({
    side: 2,
    vertexColors: true
  });
  const canopy = new C(leaves, leafMat);
  canopy.name = 'Goa palms';
  // Wind moves the tips most. No per-frame geometry uploads.
  const clock = {
    value: 0
  };
  leafMat.onBeforeCompile = shader => {
    shader.uniforms.goanWind = clock;
    shader.vertexShader = 'uniform float goanWind;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float gust=sin(goanWind*1.35+position.x*1.6+position.z*.8);
      float height=smoothstep(.1,3.6,position.y);
      transformed.x+=gust*(.015+.045*height);
      transformed.y+=height*.035*sin(goanWind*1.8+position.x*2.2);
    `);
  };
  group.userData.wind = clock;
  group.add(canopy);
}
