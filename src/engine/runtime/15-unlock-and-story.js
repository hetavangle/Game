/* Recovered game source. Shared bindings follow files.json order. */
function $D(side) {
  const radio = side === `godi`;
  const accent = radio ? `#f5cb7a` : `#83d9d2`;
  const icon = radio
    ? `<rect x="25" y="13" width="14" height="25" rx="7" fill="currentColor"/><path d="M18 31a14 14 0 0 0 28 0M32 45v7m-8 0h16"/>`
    : `<rect x="18" y="16" width="28" height="35" rx="4"/><path d="M26 16v-4h12v4M24 28h16m-16 8h16m-16 8h9"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style="color:${accent}"><rect width="64" height="64" rx="8" fill="${radio ? "#213955" : "#183e47"}"/><path d="M7 8h50M7 56h50" stroke="${accent}" opacity=".24"/><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${icon}</g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
var eO = class {
    constructor(e, t = Math.random) {
      k(this, `rng`, void 0), k(this, `anchors`, void 0), k(this, `tickerTrack`, void 0), k(this, `queue`, []), k(this, `lastMinor`, -99), k(this, `time`, 0), k(this, `tickerX`, 0), k(this, `fillerIdx`, 0), k(this, `clearAt`, {
        godi: 0,
        troll: 0
      }), this.rng = t;
      let n = t => {
        let n = e.querySelector(`.anchor.${t}`);
        return n.querySelector(`img`).src = $D(t), n.querySelector(`.channel`).textContent = Sh[t].channel, n.querySelector(`.who`).textContent = Sh[t].name, {
          root: n,
          text: n.querySelector(`.line`)
        };
      };
      this.anchors = {
        godi: n(`godi`),
        troll: n(`troll`)
      }, this.tickerTrack = e.querySelector(`.ticker-track`), this.reset();
    }
    reset() {
      this.queue.length = 0, this.tickerTrack.innerHTML = ``, this.tickerX = window.innerWidth, this.fillerIdx = Math.floor(this.rng() * Lh.length);
      for (let e of [`godi`, `troll`]) this.anchors[e].text.textContent = e === `godi` ? `Live from PCCE Goa!` : `Sports-day energy already.`, this.anchors[e].root.classList.remove(`talking`);
      this.pushTicker(`PCCE GOA LIVE: PCCE Showdown — the Campus Clash is on`);
    }
    event(e) {
      let t = zh(e, this.rng);
      if (!t.priority) {
        if (this.time - this.lastMinor < 1.8) return;
        this.lastMinor = this.time;
      }
      for (let e of [`godi`, `troll`]) {
        let n = t[e];
        if (!n) continue;
        let r = this.anchors[e];
        r.text.textContent = n, r.root.classList.remove(`talking`), r.root.offsetWidth, r.root.classList.add(`talking`), this.clearAt[e] = this.time + 2.6;
      }
      t.ticker && this.pushTicker(t.ticker, !0);
    }
    pushTicker(e, t = !1) {
      let n = document.createElement(`span`);
      n.className = t ? `item breaking` : `item`, n.textContent = e, this.tickerTrack.appendChild(n);
    }
    update(e) {
      this.time += e;
      for (let e of [`godi`, `troll`]) this.time > this.clearAt[e] && this.anchors[e].root.classList.remove(`talking`);
      this.tickerX -= e * 110;
      let t = this.tickerTrack.firstElementChild;
      t && this.tickerX + t.offsetWidth < 0 && (this.tickerX += t.offsetWidth, t.remove());
      let n = this.tickerTrack.scrollWidth;
      this.tickerX + n < window.innerWidth + 200 && (this.pushTicker(Lh[this.fillerIdx % Lh.length]), this.fillerIdx++), this.tickerTrack.style.transform = `translateX(${this.tickerX.toFixed(1)}px)`;
    }
  },
  tO = `dynamic`,
  nO = `semi`,
  rO = `static`,
  iO = typeof window < `u` && `ontouchstart` in window,
  aO = {
    start: `mousedown`,
    move: `mousemove`,
    end: `mouseup, mouseleave`,
    pressure: `webkitmouseforcechanged`
  },
  oO,
  sO;
typeof window < `u` && window.PointerEvent ? oO = {
  start: `pointerdown`,
  move: `pointermove`,
  end: `pointerup, pointercancel, pointerleave`,
  pressure: `webkitmouseforcechanged`
} : iO ? (oO = {
  start: `touchstart`,
  move: `touchmove`,
  end: `touchend, touchcancel`,
  pressure: `webkitmouseforcechanged`
}, sO = aO) : oO = aO;
var cO = oO,
  lO = sO,
  uO = Math.PI / 4,
  dO = Math.PI / 2,
  fO = (e, t) => {
    let n = t.x - e.x,
      r = t.y - e.y;
    return Math.sqrt(n * n + r * r);
  },
  pO = e => Math.PI / 180 * e,
  mO = e => 180 / Math.PI * e,
  hO = new Map(),
  gO = e => {
    hO.has(e) && clearTimeout(hO.get(e)), hO.set(e, setTimeout(e, 100));
  },
  _O = (e, t, n) => {
    let r = t.split(/[ ,]+/g);
    for (let t = 0; t < r.length; t += 1) e.addEventListener(r[t], n, !1);
  },
  vO = (e, t, n) => {
    let r = t.split(/[ ,]+/g);
    for (let t = 0; t < r.length; t += 1) e.removeEventListener(r[t], n);
  },
  yO = e => `force` in e ? e.force : `pressure` in e ? e.pressure : `webkitForce` in e ? e.webkitForce / 3 : +(`buttons` in e && e.buttons !== 0),
  bO = (e, t) => ({
    identifier: `identifier` in t ? t.identifier : `pointerId` in t ? t.pointerId : 1,
    isTouch: `touches` in e || `changedTouches` in e,
    position: {
      x: t.pageX,
      y: t.pageY
    },
    pressure: yO(t),
    type: e.type,
    initial: e,
    raw: t
  }),
  xO = () => ({
    x: window.scrollX,
    y: window.scrollY
  }),
  SO = (e, t) => {
    let {
      left: n,
      top: r,
      right: i,
      bottom: a,
      x: o,
      y: s
    } = t;
    r || i || a || n ? wO(e.style, {
      top: r,
      right: i,
      bottom: a,
      left: n
    }) : (TO(o) || TO(s)) && wO(e.style, {
      left: TO(o) ? `${o}px` : void 0,
      top: TO(s) ? `${s}px` : void 0
    });
  },
  CO = (e, t = ``) => ({
    [e]: t
  }),
  wO = (e, t) => {
    for (let n in t) Object.hasOwn(t, n) && (e[n] = t[n]);
    return e;
  },
  TO = e => typeof e == `number` && !isNaN(e),
  EO = {
    debug: 0,
    info: 1,
    warning: 2,
    error: 3,
    none: 4
  },
  DO = `warning`,
  OO = class {
    constructor(e) {
      this.uid = 0, this.index = 0, this.name = `super`, this._domHandlers_ = new Map(), this._handlers_ = {}, this.name = e, this.log(`construct`, this.name, this.index);
    }
    mapOnEvents(e, t) {
      let n = e.split(/[ ,]+/g);
      for (let e = 0; e < n.length; e += 1) t(n[e]);
    }
    on(e, t) {
      this.mapOnEvents(e, e => {
        this._handlers_[e] = this._handlers_[e] || new Set(), this._handlers_[e].add(t);
      });
    }
    off(e, t) {
      e === void 0 ? this._handlers_ = {} : this.mapOnEvents(e, e => {
        t === void 0 ? this._handlers_[e] = new Set() : this._handlers_[e] && this._handlers_[e].delete(t);
      });
    }
    trigger(e, t) {
      this.mapOnEvents(e, e => {
        this.log(`- "${e}" [trigger]`);
        let n = this._handlers_[e];
        if (n && n.size) {
          let r = [...n];
          for (let n of r) n.call(this, {
            type: e,
            target: this,
            data: t
          });
        }
      });
    }
    bindEvt(e, t, n) {
      let r = e => {
        for (let r of (e => {
          e.type.toLowerCase().includes(`move`) && e.preventDefault();
          let t = [];
          if (`changedTouches` in e) for (let n of Array.from(e.changedTouches)) n && t.push(n);else t.push(e);
          return t.map(t => bO(e, t));
        })(e)) this.log(`- "${t}" [dom:trigger:${r.identifier}]`), n.call(this, r);
      };
      this._domHandlers_.set(n, r), _O(e, cO[t], r), lO?.[t] && _O(e, lO[t], r);
    }
    unbindEvt(e, t, n) {
      let r = this._domHandlers_.get(n);
      r ? (vO(e, cO[t], r), lO?.[t] && vO(e, lO[t], r), this._domHandlers_.delete(n)) : this.error(`Internal handler not found for event ${t}.`, n);
    }
    logPrefix() {
      return {
        super: ``,
        joystick: `  `,
        collection: `    `,
        factory: `      `
      }[this.name];
    }
    logSuffix() {
      return `[${this.name}|${this.uid}]`;
    }
    static get logLevel() {
      return DO;
    }
    static set logLevel(e) {
      DO = e;
    }
    log(...e) {
      EO[DO] <= EO.debug && console.log(this.logPrefix(), ...e, this.logSuffix());
    }
    info(...e) {
      EO[DO] <= EO.info && console.info(this.logPrefix(), ...e, this.logSuffix());
    }
    warn(...e) {
      EO[DO] <= EO.warning && console.warn(this.logPrefix(), ...e, this.logSuffix());
    }
    error(...e) {
      EO[DO] <= EO.error && console.error(this.logPrefix(), ...e, this.logSuffix());
    }
  },
  kO = class e extends OO {
    constructor(t, n) {
      super(`joystick`), this.direction = {}, this.defaults = {
        size: 100,
        threshold: .1,
        color: `white`,
        fadeTime: 250,
        dataOnly: !1,
        restJoystick: !0,
        restOpacity: .5,
        mode: `dynamic`,
        zone: document.body,
        lockX: !1,
        lockY: !1,
        shape: `circle`
      }, this.position = n.position, this.frontPosition = n.frontPosition, this.collection = t, this.options = {
        ...this.defaults,
        ...n
      }, this.options.mode === `dynamic` && (this.options.restOpacity = 0), this.uid = e.index++, this.ui = {
        el: document.createElement(`div`),
        back: document.createElement(`div`),
        front: document.createElement(`div`)
      };
    }
    init() {
      this.options.dataOnly || this.buildEl(), this.trigger(`added`, this), this.trigger(`joystickCreated`, this);
    }
    get identifier() {
      return this._identifier;
    }
    set identifier(e) {
      TO(e) ? (this._identifier = e, this.trigger(`attached`, {
        collection: this.collection,
        joystick: this,
        identifier: e
      })) : (this.trigger(`detached`, {
        collection: this.collection,
        joystick: this,
        identifier: this._identifier
      }), this._identifier = void 0);
    }
    resolveColors() {
      let e = this.options.color;
      return typeof e == `object` && e ? e : {
        front: e,
        back: e
      };
    }
    buildEl() {
      this.ui.el.className = `joystick collection_${this.collection.uid}`, this.ui.back.className = `back`, this.ui.front.className = `front`, this.ui.el.setAttribute(`id`, `joystick_${this.collection.uid}_${this.uid}`), this.ui.el.appendChild(this.ui.back), this.ui.el.appendChild(this.ui.front);
      let e = `${this.options.fadeTime}ms`,
        t = CO(`borderRadius`, `50%`),
        n = CO(`transition`, `opacity ${e}`),
        r = this.resolveColors();
      wO(this.ui.el.style, {
        position: `absolute`,
        opacity: this.options.restOpacity.toString(),
        display: `block`,
        zIndex: `999`,
        touchAction: `none`,
        userSelect: `none`,
        ...n
      }), wO(this.ui.back.style, {
        position: `absolute`,
        display: `block`,
        width: `${this.options.size}px`,
        height: `${this.options.size}px`,
        left: `0`,
        marginLeft: -this.options.size / 2 + `px`,
        marginTop: -this.options.size / 2 + `px`,
        background: r.back,
        ...(this.options.shape === `circle` ? t : {})
      }), wO(this.ui.front.style, {
        width: this.options.size / 2 + `px`,
        height: this.options.size / 2 + `px`,
        position: `absolute`,
        display: `block`,
        left: `0`,
        marginLeft: -this.options.size / 4 + `px`,
        marginTop: -this.options.size / 4 + `px`,
        background: r.front,
        opacity: `.5`,
        transform: `translate(0px, 0px)`,
        ...t
      });
    }
    get pressure() {
      return this._pressure ?? 0;
    }
    set pressure(e) {
      e !== this._pressure && (this._pressure = e, this.trigger(`pressure`, e));
    }
    startPressureInterval(e) {
      this.pressureInterval || (this.pressureInterval = window.setInterval(() => {
        this.pressure = yO(e);
      }, 100));
    }
    stopPressureInterval() {
      clearInterval(this.pressureInterval), this.pressureInterval = void 0;
    }
    addToDom() {
      this.options.dataOnly || this.options.zone.contains(this.ui.el) || this.options.zone.appendChild(this.ui.el);
    }
    removeFromDom() {
      !this.options.dataOnly && this.options.zone.contains(this.ui.el) && this.options.zone.removeChild(this.ui.el);
    }
    clearTimeouts() {
      clearTimeout(this.removeTimeout), clearTimeout(this.showTimeout), clearTimeout(this.restTimeout), clearTimeout(this.activeTimeout), this.removeTimeout = void 0, this.showTimeout = void 0, this.restTimeout = void 0, this.activeTimeout = void 0;
    }
    start(e, t) {
      this.trigger(`start`, this), this.clearTimeouts(), this.options.dataOnly ? typeof t == `function` && t.call(this) : (this.addToDom(), this.startPressureInterval(e), requestAnimationFrame(() => {
        this.ui.el.style.opacity = `1`;
      }), this.showTimeout = window.setTimeout(() => {
        this.showTimeout = void 0, this.trigger(`shown`, this), typeof t == `function` && t.call(this);
      }, this.options.fadeTime));
    }
    end(e) {
      if (this.resetDirection(), this.clearTimeouts(), this.stopPressureInterval(), this.pressure = 0, this.trigger(`end`, this), this.options.dataOnly) typeof e == `function` && e.call(this);else {
        if (this.ui.el.style.opacity = this.options.restOpacity.toString(), this.options.restJoystick) {
          let t = this.options.restJoystick,
            n = {
              x: !0 === t || !1 !== t.x ? 0 : this.frontPosition.x,
              y: !0 === t || !1 !== t.y ? 0 : this.frontPosition.y
            };
          this.setPosition(e, n);
        }
        clearTimeout(this.removeTimeout), this.removeTimeout = window.setTimeout(() => {
          this.removeTimeout = void 0, this.ui.el.style.display = this.options.mode === tO ? `none` : `block`, this.trigger(`hidden`, this), this.options.mode === tO && (this.trigger(`removed`, this), this.destroy()), typeof e == `function` && e.call(this);
        }, this.options.fadeTime);
      }
    }
    setTransition(e = !1, t) {
      if (e) {
        let e = wO(CO(`transition`, `transform 100ms`), CO(`transform`, `translate(${this.frontPosition.x}px, ${this.frontPosition.y}px)`));
        wO(this.ui.front.style, e), clearTimeout(this.activeTimeout), this.activeTimeout = window.setTimeout(() => {
          this.activeTimeout = void 0, typeof t == `function` && t.call(this);
        }, 100);
      } else wO(this.ui.front.style, CO(`transition`, `none`));
    }
    setPosition(e, t) {
      this.frontPosition = {
        x: t.x,
        y: t.y
      }, this.setTransition(!0), clearTimeout(this.restTimeout), this.restTimeout = window.setTimeout(() => {
        this.restTimeout = void 0, typeof e == `function` && e.call(this), this.setTransition(!1), this.trigger(`rested`, this);
      }, this.options.fadeTime);
    }
    resetDirection() {
      this.direction = {};
    }
    computeDirectionAndTriggerEvents(e) {
      let t = e.angle.radian,
        n = {};
      return t > uO && t < 3 * uO && !e.lockX ? n.angle = `up` : t > -uO && t <= uO && !e.lockY ? n.angle = `left` : t > 3 * -uO && t <= -uO && !e.lockX ? n.angle = `down` : e.lockY || (n.angle = `right`), e.lockY || (n.x = t > -dO && t < dO ? `left` : `right`), e.lockX || (n.y = t > 0 ? `up` : `down`), e.angle = {
        radian: pO(180 - e.angle.degree),
        degree: 180 - e.angle.degree
      }, this.triggerDirectionEvents(e, n), e;
    }
    triggerDirectionEvents(e, t) {
      if (e.force > this.options.threshold) {
        let n = {
          x: this.direction.x,
          y: this.direction.y,
          angle: this.direction.angle
        };
        this.direction = t, e.direction = t, n.x !== t.x && this.trigger(`plain plain:${t.x}`, e), n.y !== t.y && this.trigger(`plain plain:${t.y}`, e), n.angle !== t.angle && this.trigger(`dir dir:${t.angle}`, e);
      } else this.resetDirection();
      this.trigger(`move`, e);
    }
    destroy() {
      this.clearTimeouts(), this.identifier = void 0, this.removeFromDom(), this.trigger(`joystickDestroyed`, this), this.off();
    }
  };
kO.index = 0;
var AO = kO,
  jO = class e extends OO {
    constructor(t, n) {
      super(`collection`), this.all = new Map(), this.idles = new Set(), this.actives = new Map(), this.resting = new Map(), this.parentIsFlex = !1, this.defaults = {
        catchDistance: 200,
        color: `white`,
        dataOnly: !1,
        dynamicPage: !1,
        fadeTime: 250,
        follow: !1,
        lockX: !1,
        lockY: !1,
        maxNumberOfJoysticks: 10,
        mode: tO,
        multitouch: !1,
        position: {
          top: `0px`,
          left: `0px`
        },
        restJoystick: !0,
        restOpacity: .5,
        shape: `circle`,
        size: 100,
        threshold: .1,
        zone: document.body
      }, this.factory = t, this.uid = e.index++, this.options = {
        ...this.defaults,
        ...n
      }, this.options.mode !== rO && this.options.mode !== nO || (this.options.multitouch = !1), this.options.multitouch || (this.options.maxNumberOfJoysticks = 1), (this.options.zone.parentElement && getComputedStyle(this.options.zone.parentElement))?.display === `flex` && (this.parentIsFlex = !0), getComputedStyle(this.options.zone).position === `static` && this.warn(`The zone element has no CSS "position" set (it is "static").`, `Joysticks may not be positioned correctly.`, `Set "position: relative" (or absolute/fixed) on the zone element.`), this.box = this.options.zone.getBoundingClientRect(), this.bindEvt(this.options.zone, `start`, this.processOnStart), wO(this.options.zone.style, {
        touchAction: `none`,
        userSelect: `none`,
        webkitUserSelect: `none`
      }), typeof ResizeObserver < `u` && (this.resizeObserver = new ResizeObserver(() => {
        this.reposition();
      }), this.resizeObserver.observe(this.options.zone));
    }
    init() {
      this.trigger(`collectionCreated`, this), this.options.mode === rO && this.createJoystick(this.options.position).addToDom();
    }
    getJoystickByUid(e) {
      return e === void 0 ? this.all.values().next().value : this.all.get(e);
    }
    bindJoystick(e) {
      e.on(`joystickDestroyed`, () => {
        this.deleteJoystickFromLists(e);
      }), e.on(`attached`, t => {
        this.idles.delete(t.data.joystick.uid), this.actives.set(t.data.identifier, e);
      }), e.on(`detached`, e => {
        this.idles.add(e.data.joystick.uid), this.deleteIdentifierFromLists(e.data.identifier);
      }), e.on(`end`, t => {
        TO(t.data.identifier) && (this.actives.delete(t.data.identifier), this.resting.set(t.data.identifier, e)), this.idles.add(t.data.uid);
      }), e.on(`start`, e => {
        TO(e.data.identifier) && this.resting.delete(e.data.identifier);
      }), e.on(`hidden`, e => {
        TO(e.data.identifier) && this.resting.delete(e.data.identifier);
      }), e.on(`pressure`, t => {
        this.trigger(`pressure ${e.uid}:pressure`, t.data);
      }), e.on(`attached detached`, e => {
        let t = `${e.type} ${e.data.joystick.uid}:${e.type}`;
        this.trigger(t, e.data);
      }), e.on(`added start shown hidden rested removed end joystickCreated joystickDestroyed`, e => {
        let t = `${e.type} ${e.data.uid}:${e.type}`;
        this.trigger(t, e.data);
      }), e.on(`move`, e => {
        this.trigger(`move ${e.data.instance.uid}:move`, e.data);
      }), e.on(`dir dir:up dir:right dir:down dir:left`, e => {
        let t = `${e.type} ${e.data.instance.uid}:${e.type}`;
        this.trigger(t, e.data);
      }), e.on(`plain plain:up plain:right plain:down plain:left`, e => {
        let t = `${e.type} ${e.data.instance.uid}:${e.type}`;
        this.trigger(t, e.data);
      });
    }
    deleteJoystickFromLists(e) {
      this.deleteUidFromLists(e.uid), TO(e.identifier) && this.deleteIdentifierFromLists(e.identifier);
    }
    deleteUidFromLists(e) {
      this.all.delete(e), this.idles.delete(e);
    }
    deleteIdentifierFromLists(e) {
      this.actives.delete(e), this.resting.delete(e);
    }
    getOrCreate(e) {
      if (this.options.mode === nO || this.options.mode === rO) {
        let t = this.idles.values().next().value;
        if (TO(t)) {
          let e = this.all.get(t);
          if (e) return e;
          this.error(`Couldn't find the joystick ${t}. Creating a new one.`), this.deleteUidFromLists(t);
        }
        if (this.options.mode === nO) return this.createJoystick(e);
        this.warn(`Couldn't find the expected joystick. Creating a new one.`);
      }
      return this.createJoystick(e);
    }
    createJoystick(e) {
      let t = this.factory.scroll,
        n = this.parentIsFlex ? t.x : t.x + this.box.left,
        r = this.parentIsFlex ? t.y : t.y + this.box.top,
        i,
        a;
      if (TO(e.x) && TO(e.y)) i = {
        x: e.x - n,
        y: e.y - r
      }, a = {
        x: e.x,
        y: e.y
      };else {
        if (!(e.top || e.right || e.bottom || e.left)) return void this.error(`Invalid or missing position.`, e);
        {
          let n = document.createElement(`DIV`);
          wO(n.style, {
            visibility: `hidden`,
            position: `absolute`,
            top: e.top,
            right: e.right,
            bottom: e.bottom,
            left: e.left
          }), this.options.zone.appendChild(n);
          let r = n.getBoundingClientRect();
          this.options.zone.removeChild(n), i = e, a = {
            x: r.left + t.x,
            y: r.top + t.y
          };
        }
      }
      let o = new AO(this, {
        color: this.options.color,
        size: this.options.size,
        threshold: this.options.threshold,
        fadeTime: this.options.fadeTime,
        dataOnly: this.options.dataOnly,
        restJoystick: this.options.restJoystick,
        restOpacity: this.options.restOpacity,
        mode: this.options.mode,
        position: a,
        zone: this.options.zone,
        frontPosition: {
          x: 0,
          y: 0
        },
        shape: this.options.shape
      });
      return this.all.has(o.uid) && this.error(`Joystick with uid ${o.uid} already exists.`), this.options.dataOnly || (SO(o.ui.el, i), SO(o.ui.front, o.frontPosition)), this.all.set(o.uid, o), this.idles.add(o.uid), this.bindJoystick(o), o.init(), o;
    }
    processOnStart(e, t = 0) {
      if (this.box = this.options.zone.getBoundingClientRect(), !this.actives.has(e.identifier) && this.actives.size >= this.options.maxNumberOfJoysticks) return void this.warn(`No more joysticks allowed.`);
      let n = this.actives.get(e.identifier) || this.resting.get(e.identifier) || this.getOrCreate(e.position),
        r = () => {
          n.start(e.raw), n.identifier = e.identifier, this.processOnMove(e, !0);
        };
      this.options.mode === nO ? fO(e.position, n.position) <= this.options.catchDistance ? r() : t < 3 ? (n.destroy(), this.processOnStart(e, t + 1)) : this.error(`Max semi-mode recursion depth reached.`) : r();
    }
    processOnMove(e, t = !1) {
      let n = this.actives.get(e.identifier),
        r = this.factory.scroll;
      if (!n) return this.error(`Found zombie joystick onMove with identifier ${e.identifier}`), void this.deleteIdentifierFromLists(e.identifier);
      this.options.dynamicPage && this.reposition();
      let i = n.options.size / 2,
        a = {
          x: e.position.x,
          y: e.position.y
        };
      this.options.lockX && (a.y = n.position.y), this.options.lockY && (a.x = n.position.x);
      let o = fO(a, n.position),
        s = ((e, t) => {
          let n = t.x - e.x,
            r = t.y - e.y;
          return mO(Math.atan2(r, n));
        })(a, n.position),
        c = pO(s),
        l = o / i,
        u = {
          distance: o,
          position: a
        },
        d,
        f;
      n.options.shape === `circle` ? (d = Math.min(o, i), f = ((e, t, n) => {
        let r = pO(n);
        return {
          x: e.x - t * Math.cos(r),
          y: e.y - t * Math.sin(r)
        };
      })(n.position, d, s)) : (f = ((e, t, n) => ({
        x: Math.min(Math.max(e.x, t.x - n), t.x + n),
        y: Math.min(Math.max(e.y, t.y - n), t.y + n)
      }))(a, n.position, i), d = fO(f, n.position));
      let p = {
        x: 0,
        y: 0
      };
      if (this.options.follow) {
        if (o > i) {
          let e = a.x - f.x,
            t = a.y - f.y;
          p = {
            x: e,
            y: -t
          }, n.position.x += e, n.position.y += t, wO(n.ui.el.style, {
            top: n.position.y - (this.box.top + r.y) + `px`,
            left: n.position.x - (this.box.left + r.x) + `px`
          }), o = fO(a, n.position);
        }
      } else a = f, o = d;
      let m = a.x - n.position.x,
        h = a.y - n.position.y;
      n.frontPosition = {
        x: m,
        y: h
      }, this.options.dataOnly || (t && n.setTransition(!0, () => {
        n.setTransition(!1);
      }), n.ui.front.style.transform = `translate(${m}px,${h}px)`);
      let g = {
        position: a,
        force: l,
        pressure: e.pressure,
        distance: o,
        angle: {
          radian: c,
          degree: s
        },
        vector: {
          x: m / i,
          y: -h / i
        },
        raw: u,
        instance: n,
        lockX: this.options.lockX,
        lockY: this.options.lockY,
        baseDelta: p
      };
      n.computeDirectionAndTriggerEvents(g);
    }
    processOnEnd(e) {
      let t = this.actives.get(e.identifier);
      if (!t) return this.error(`Found zombie joystick onEnd with identifier ${e.identifier}`), void this.deleteIdentifierFromLists(e.identifier);
      t.end();
    }
    reposition() {
      this.factory.scroll = xO(), this.box = this.options.zone.getBoundingClientRect();
      let e = this.factory.scroll;
      this.all.forEach(t => {
        if (t.options.dataOnly) return;
        let n = t.ui.el.getBoundingClientRect();
        t.position = {
          x: e.x + n.left,
          y: e.y + n.top
        };
      });
    }
    destroy() {
      this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = void 0), this.unbindEvt(this.options.zone, `start`, this.processOnStart), this.all.forEach(e => {
        e.destroy();
      }), this.all.clear(), this.idles.clear(), this.actives.clear(), this.resting.clear(), this.trigger(`collectionDestroyed`, this), this.off();
    }
  };
jO.index = 0;
var MO = jO,
  NO = new class extends OO {
    constructor() {
      super(`factory`), this.scroll = xO(), this.binded = !1, this.joysticksByUid = new Map(), this.joysticksByIdentifier = new Map(), this.collections = new Set(), this.resizeHandler = null, this.scrollHandler = null, this.repositionAll = () => {
        this.collections.forEach(e => {
          e.reposition();
        });
      }, this.refreshScroll = () => {
        this.scroll = xO();
      }, this.bindResize(), this.bindScroll(), this.trigger(`factoryCreated`, this);
    }
    bindResize() {
      this.resizeHandler = () => gO(this.repositionAll), _O(window, `resize`, this.resizeHandler);
    }
    bindScroll() {
      this.scrollHandler = () => gO(this.refreshScroll), _O(window, `scroll`, this.scrollHandler);
    }
    getJoystickByUid(e) {
      return this.joysticksByUid.get(e);
    }
    getJoystickByIdentifier(e) {
      return this.joysticksByIdentifier.get(e);
    }
    create(e) {
      let t = new MO(this, e);
      return this.bindCollection(t), this.collections.add(t), t.init(), t;
    }
    removeJoystickFromLists(e) {
      this.joysticksByUid.delete(e.uid), TO(e.identifier) && this.joysticksByIdentifier.delete(e.identifier);
    }
    bindCollection(e) {
      e.on(`collectionDestroyed`, e => {
        this.collections.delete(e.data), e.data.all.forEach(e => {
          this.removeJoystickFromLists(e);
        }), this.unbindDocument();
      }), e.on(`joystickDestroyed`, e => {
        this.removeJoystickFromLists(e.data), this.unbindDocument();
      }), e.on(`end`, e => {
        TO(e.data.identifier) && this.joysticksByIdentifier.delete(e.data.identifier), this.unbindDocument();
      }), e.on(`added`, e => {
        this.joysticksByUid.set(e.data.uid, e.data), this.bindDocument();
      }), e.on(`attached`, e => {
        this.joysticksByIdentifier.set(e.data.identifier, e.data.joystick);
      }), e.on(`pressure`, e => {
        this.trigger(`pressure ${e.target.uid}:pressure`, e.data);
      }), e.on(`collectionCreated collectionDestroyed`, e => {
        let t = `${e.type} ${e.data.uid}:${e.type}`;
        this.trigger(t, e.data);
      }), e.on(`attached detached`, e => {
        let t = `${e.type} ${e.data.joystick.uid}:${e.type}`;
        this.trigger(t, e.data);
      }), e.on(`added start shown hidden rested removed end joystickCreated joystickDestroyed`, e => {
        let t = `${e.type} ${e.data.uid}:${e.type}`;
        this.trigger(t, e.data);
      }), e.on(`move`, e => {
        this.trigger(`move ${e.data.instance.uid}:move`, e.data);
      }), e.on(`dir dir:up dir:right dir:down dir:left`, e => {
        let t = `${e.type} ${e.data.instance.uid}:${e.type}`;
        this.trigger(t, e.data);
      }), e.on(`plain plain:up plain:right plain:down plain:left`, e => {
        let t = `${e.type} ${e.data.instance.uid}:${e.type}`;
        this.trigger(t, e.data);
      });
    }
    cleanInactiveTouches(e) {
      if (!(`touches` in e.initial)) return;
      let t = Array.from(e.initial.touches).map(e => e.identifier);
      this.log(`Cleaning inactive`, t, Array.from(this.joysticksByIdentifier.keys()));
      let n = Array.from(this.joysticksByIdentifier.entries());
      for (let [r, i] of n) if (i.collection.options.mode === tO && !t.includes(r)) {
        if (!i) return void this.error(`No collection found for cleaning identifier ${r}`);
        this.log(`💣 Cleaning`, r);
        let t = e.raw;
        i.collection.processOnEnd(bO(e.initial, {
          identifier: r,
          pageX: t.pageX,
          pageY: t.pageY,
          clientX: t.clientX,
          clientY: t.clientY
        }));
      }
    }
    bindDocument() {
      this.binded || (this.log(`bind dom`), this.bindEvt(document, `start`, this.onstart), this.bindEvt(document, `move`, this.onmove), this.bindEvt(document, `end`, this.onend), this.bindEvt(document, `pressure`, this.onpressure), this.binded = !0);
    }
    unbindDocument(e = !1) {
      !this.binded || this.joysticksByUid.size && !0 !== e || (this.log((e ? `force ` : ``) + `unbind dom`), this.unbindEvt(document, `start`, this.onstart), this.unbindEvt(document, `move`, this.onmove), this.unbindEvt(document, `end`, this.onend), this.unbindEvt(document, `pressure`, this.onpressure), this.binded = !1);
    }
    onstart(e) {
      this.cleanInactiveTouches(e);
    }
    onmove(e) {
      this.handleEventInCollection(e, t => {
        t.processOnMove(e);
      });
    }
    onend(e) {
      this.cleanInactiveTouches(e), this.handleEventInCollection(e, t => {
        t.processOnEnd(e);
      });
    }
    onpressure(e) {
      e.initial.preventDefault();
      let t = this.joysticksByIdentifier.get(e.identifier);
      t ? t.pressure = e.pressure : this.error(`No joystick found for pressure event ${e.identifier}`);
    }
    handleEventInCollection(e, t) {
      let n = this.joysticksByIdentifier.get(e.identifier);
      n && t(n.collection);
    }
    destroy() {
      this.unbindDocument(!0), this.collections.forEach(e => {
        e.destroy();
      }), this.resizeHandler && (vO(window, `resize`, this.resizeHandler), this.resizeHandler = null), this.scrollHandler && (vO(window, `scroll`, this.scrollHandler), this.scrollHandler = null), this.trigger(`factoryDestroyed`, this), this.off();
    }
  }(),
  PO = {
    create: e => NO.create(e),
    factory: NO,
    setLogLevel: e => {
      OO.logLevel = e;
    },
    getLogLevel: () => OO.logLevel
  },
  FO = [`KeyA`, `ArrowLeft`],
  IO = [`KeyD`, `ArrowRight`],
  LO = [`KeyW`, `ArrowUp`],
  RO = [`KeyS`, `ArrowDown`],
  zO = [`KeyJ`, `KeyZ`],
  BO = [`KeyK`, `KeyX`],
  VO = [`KeyL`, `Space`, `KeyC`],
  HO = [`KeyO`, `KeyF`],
  UO = [`KeyI`, `KeyV`],
  WO = class {
    constructor() {
      k(this, `held`, new Set()), k(this, `pressed`, new Set()), k(this, `touchHeld`, new Set()), k(this, `touchPressed`, new Set()), k(this, `touchRoot`, null), k(this, `onKey`, null), k(this, `styleSuperOn`, !1), k(this, `stickZone`, null), window.addEventListener(`keydown`, e => {
        !e.target.closest?.(`.legal-scroll`) && [`Space`, `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`].includes(e.code) && e.preventDefault(), e.repeat || (this.pressed.add(e.code), this.onKey?.(e.code)), this.held.add(e.code);
      }), window.addEventListener(`keyup`, e => this.held.delete(e.code)), window.addEventListener(`blur`, () => {
        this.held.clear(), this.pressed.clear(), this.touchHeld.clear(), this.touchPressed.clear(), this.clearTouchActive();
      });
    }
    bindTouch(e) {
      if (!e) return;
      this.touchRoot = e;
      let t = e.querySelector(`.stick`);
      t && this.bindStick(t), e.querySelectorAll(`[data-touch]`).forEach(el => {
        let key = el.dataset.touch,
          isSuper = key === `super` || key === `super2`,
          activeId = null,
          lastPointerAt = 0,
          pulseTimer = 0,
          nudge = cls => {
            el.classList.remove(cls), el.offsetWidth, el.classList.add(cls), window.clearTimeout(pulseTimer), pulseTimer = window.setTimeout(() => el.classList.remove(cls), 240);
          },
          press = () => {
            if (isSuper && el.dataset.superState === `charging`) {
              nudge(`not-ready`);
              return !1;
            }
            return this.touchHeld.add(key), this.touchPressed.add(key), el.classList.add(`active`), Lt(8), !0;
          },
          release = (ev, force = !1) => {
            if (!force && activeId !== null && ev?.pointerId !== void 0 && ev.pointerId !== activeId) return;
            if (ev?.pointerId !== void 0 && el.hasPointerCapture?.(ev.pointerId)) try {
              el.releasePointerCapture(ev.pointerId);
            } catch {}
            activeId = null, this.touchHeld.delete(key), el.classList.remove(`active`);
          };
        el.addEventListener(`pointerdown`, ev => {
          if (ev.pointerType === `mouse` && ev.button !== 0) return;
          if (ev.preventDefault(), lastPointerAt = performance.now(), activeId !== null && activeId !== ev.pointerId) return;
          activeId = ev.pointerId ?? null;
          if (press() && activeId !== null && el.setPointerCapture) try {
            el.setPointerCapture(activeId);
          } catch {}
        }), el.addEventListener(`pointerup`, ev => {
          ev.preventDefault(), release(ev);
        }), el.addEventListener(`pointercancel`, ev => {
          release(ev);
        }), el.addEventListener(`lostpointercapture`, ev => {
          release(ev);
        }), el.addEventListener(`pointerleave`, ev => {
          activeId !== null && el.hasPointerCapture?.(activeId) || release(ev);
        }), el.addEventListener(`click`, ev => {
          if (ev.preventDefault(), ev.detail !== 0 && performance.now() - lastPointerAt < 450) return;
          if (!press()) return;
          window.setTimeout(() => release(null, !0), 90);
        }), el.addEventListener(`contextmenu`, ev => ev.preventDefault());
      });
    }
    queueSuper(styled = !1) {
      let key = styled && this.styleSuperOn ? `super2` : `super`;
      this.touchPressed.add(key), Lt(8);
    }
    bindStick(e) {
      let t = e.querySelector(`.knob`),
        n = [`left`, `right`, `up`, `down`],
        r = e => {
          for (let t of n) {
            let n = !!e[t];
            n && !this.touchHeld.has(t) && this.touchPressed.add(t), n ? this.touchHeld.add(t) : this.touchHeld.delete(t);
          }
        },
        i = PO.create({
          zone: e,
          mode: `static`,
          position: {
            left: `50%`,
            top: `50%`
          },
          size: e.offsetWidth || 132,
          dataOnly: !0
        });
      i.on(`move`, ({
        data: i
      }) => {
        let a = e.getBoundingClientRect(),
          o = a.width / 2,
          s = i.raw.position.x - window.scrollX - (a.left + o),
          c = i.raw.position.y - window.scrollY - (a.top + o),
          l = Math.hypot(s, c),
          u = o * .62;
        l > u && (s = s / l * u, c = c / l * u), t && (t.style.transform = `translate(${s}px, ${c}px)`);
        let d = s / u,
          f = c / u,
          p = n.filter(e => this.touchHeld.has(e)).join();
        r({
          left: d < -.38,
          right: d > .38,
          up: f < -.65,
          down: f > .45
        }), n.filter(e => this.touchHeld.has(e)).join() !== p && Lt(5), e.classList.toggle(`active`, l > o * .15);
      }), i.on(`end`, () => {
        t && (t.style.transform = ``), r({}), e.classList.remove(`active`);
      }), this.stickZone = i, window.addEventListener(`resize`, () => i.reposition());
    }
    refreshTouch() {
      this.stickZone?.reposition();
    }
    any(e, t) {
      return e.some(e => t.has(e));
    }
    poll() {
      let e = et(),
        t = this.any(FO, this.held) || this.touchHeld.has(`left`);
      return e.moveX = t === (this.any(IO, this.held) || this.touchHeld.has(`right`)) ? 0 : t ? -1 : 1, e.up = this.any(LO, this.held) || this.touchHeld.has(`up`), e.down = this.any(RO, this.held) || this.touchHeld.has(`down`), e.punch = this.any(zO, this.pressed) || this.touchPressed.has(`punch`), e.kick = this.any(BO, this.pressed) || this.touchPressed.has(`kick`), e.styleSuper = this.styleSuperOn && (this.any(HO, this.pressed) || this.touchPressed.has(`super2`)), e.super = this.any(VO, this.pressed) || this.touchPressed.has(`super`) || e.styleSuper, e.grab = this.any(UO, this.pressed) || this.touchPressed.has(`grab`) || e.punch && e.kick, e.grab && (e.punch = !1, e.kick = !1), this.pressed.clear(), this.touchPressed.clear(), e;
    }
    clearEdges() {
      this.pressed.clear(), this.touchPressed.clear();
    }
    clearTouchActive() {
      this.touchRoot?.querySelectorAll(`[data-touch].active`).forEach(e => e.classList.remove(`active`));
    }
    clearTouchButtons() {
      for (let t of [`punch`, `kick`, `grab`, `super`, `super2`]) this.touchHeld.delete(t), this.touchPressed.delete(t), this.touchRoot?.querySelector(`[data-touch="${t}"]`)?.classList.remove(`active`);
    }
  },
  GO = 12,
  KO = `sansad-showdown:disclaimer-v1`;
function qO() {
  try {
    return localStorage.getItem(KO) === `1`;
  } catch {
    return !1;
  }
}
function JO() {
  try {
    localStorage.setItem(KO, `1`);
    document.documentElement.classList.add(`legal-accepted`);
  } catch {}
}
function YO() {
  let e = document.querySelector(`#legal`);
  try {
    let t = window.__legalEarly;
    return t ? (A(`legal_continue`, {
      how: `early`,
      sec: t.sec
    }), e?.remove(), Promise.resolve()) : e && qO() ? (A(`legal_skip`), e.remove(), Promise.resolve()) : e ? XO(e) : Promise.resolve();
  } catch (t) {
    return console.warn(`[legal] notice failed, letting the player through`, t), A(`legal_failed`), e?.remove(), Promise.resolve();
  }
}
function XO(e) {
  let t = e.querySelector(`#legal-ok`),
    n = e.querySelector(`.legal-scroll`);
  n.focus();
  let r = window.visualViewport,
    i = () => {
      r && (e.style.height = `${r.height}px`, e.style.top = `${r.offsetTop}px`);
    };
  i(), r?.addEventListener(`resize`, i), r?.addEventListener(`scroll`, i);
  let a = performance.now();
  A(`legal_view`);
  let o = `skipped`,
    s = () => {
      n.scrollTop + n.clientHeight < n.scrollHeight - GO || (o = n.scrollTop > 0 ? `scroll` : `fits`, n.removeEventListener(`scroll`, s));
    };
  return n.addEventListener(`scroll`, s, {
    passive: !0
  }), s(), t.focus(), new Promise(c => {
    t.addEventListener(`click`, () => {
      n.removeEventListener(`scroll`, s), A(`legal_continue`, {
        how: o,
        sec: ot(a)
      }), JO(), r?.removeEventListener(`resize`, i), r?.removeEventListener(`scroll`, i), e.remove(), c();
    }, {
      once: !0
    });
  });
}
function ZO() {
  if (document.getElementById(`loading`)?.classList.add(`hidden`), document.getElementById(`no-3d`)) return;
  let e = document.createElement(`div`);
  e.id = `no-3d`, e.setAttribute(`role`, `alert`), e.style.cssText = `position:fixed;inset:0;z-index:100000;display:flex;overflow-y:auto;padding:12px 16px;background:#120d08;color:#f4ead8;font:15px/1.45 system-ui,sans-serif;text-align:center`, e.innerHTML = `
    <div style="max-width:560px;margin:auto">
      <div style="font-size:30px">🖥️</div>
      <h2 style="margin:2px 0 8px;color:#ffb43a;font:400 28px/1.1 'Bebas Neue',Impact,sans-serif;letter-spacing:1px">3D ISN'T AVAILABLE HERE</h2>
      <p style="margin:0 0 10px">This phone or browser can't run 3D games right now, so the game can't start.</p>
      <ul style="text-align:left;margin:0 auto 12px;padding-left:20px;max-width:420px;color:#c2b49c">
        <li>Open <b>fightkaro.com</b> in Google Chrome, and update Chrome.</li>
        <li>In your browser's settings, turn on <b>hardware acceleration</b> (graphics acceleration).</li>
        <li>Close other apps, or restart the phone, then try again.</li>
      </ul>
      <p style="margin:0 0 14px;color:#c2b49c">यह फ़ोन या ब्राउज़र अभी 3D गेम नहीं चला पा रहा। Chrome में fightkaro.com खोलें, Chrome अपडेट करें, या फ़ोन रीस्टार्ट करके फिर कोशिश करें।</p>
      <button type="button" style="min-height:44px;padding:4px 22px 0;font:400 24px 'Bebas Neue',Impact,sans-serif;letter-spacing:2px;color:#fff;background:linear-gradient(180deg,#ffb84a,#e05a00);border:2px solid #fff2c0;border-radius:8px">TRY AGAIN</button>
    </div>`, e.querySelector(`button`)?.addEventListener(`click`, () => location.reload()), document.body.append(e);
}
var QO = !1;
function $O(e) {
  if (e && !jc(`banner`) || e === QO) return;
  let t = window.FightKaroAds;
  if (t?.banner) {
    QO = e;
    try {
      t.banner(e);
    } catch {}
  }
}
Mt();
var q = e => document.querySelector(e),
  ek = `sansad-showdown:gfx-copy`;
function tk() {
  let e = new URLSearchParams(location.search).get(`gfx`);
  if (e === `copy` || e === `normal`) return e === `copy`;
  try {
    return localStorage.getItem(ek) === `1`;
  } catch {
    return !1;
  }
}
var nk = N && tk(),
  rk = document.querySelector(`#game`),
  ik = nk ? document.createElement(`canvas`) : rk,
  ak = nk ? rk.getContext(`2d`, {
    alpha: !1
  }) : null,
  ok = (() => {
    try {
      return new Se({
        canvas: ik,
        antialias: !1,
        powerPreference: `high-performance`
      });
    } catch (e) {
      throw A(`webgl_unavailable`, {
        touch: N,
        app: t
      }), ZO(), e;
    }
  })(),
  sk = 1.5;
ok.setPixelRatio(Math.min(window.devicePixelRatio, N ? sk : 2)), ok.shadowMap.enabled = !0, ok.shadowMap.type = 1, ok.toneMapping = 4, ok.toneMappingExposure = 1.05, ok.outputColorSpace = Le;
var ck = ok.getContext();
nk && A(`gfx_mode_active`, {
  gpu: Ek()
});
var lk = 0;
ik.addEventListener(`webglcontextlost`, e => {
  e.preventDefault(), lk++, A(`webgl_context_lost`, {
    screen: Rk,
    count: lk
  });
}), ik.addEventListener(`webglcontextrestored`, () => {
  Nk(!0), ok.shadowMap.needsUpdate = !0, A(`webgl_context_restored`, {
    screen: Rk
  });
});
var uk = new Ue(),
  dk = new ro(window.innerWidth / window.innerHeight),
  fk = new pn(uk, ok),
  pk = new Ot(uk),
  mk = new kC(uk),
  J = new $a(),
  hk = new QD();
hk.names = () => ({
  you: Td(),
  other: Z ? $.friend?.tag ?? null : null
});
var gk = new WO(),
  _k = new eO(document.querySelector(`#newsdesk`));
gk.bindTouch(document.querySelector(`#touch`)), lT(document.querySelector(`#touch`), () => gk.refreshTouch()), pT(() => !!ys.wallet()?.owned.some(e => !So(e)));
var vk = N ? null : new Me(ok),
  yk = vk ? new He(new _e(window.innerWidth, window.innerHeight), .23, .26, 1.4) : null;
vk && yk && (vk.addPass(new ve(uk, dk.camera)), vk.addPass(yk), vk.addPass(new Ie()));
var bk = i ? new Dl(ok, uk, {
    track: A,
    glowGain: vk ? .20 : .45
  }) : null,
  xk = [[.5, .5], [.3, .4], [.7, .4], [.3, .7], [.7, .7]],
  Sk = new Uint8Array(4),
  Ck = 0,
  wk = 0,
  Tk = 0;
function Ek() {
  let e = ck.getExtension(`WEBGL_debug_renderer_info`);
  return String(e ? ck.getParameter(e.UNMASKED_RENDERER_WEBGL) : ck.getParameter(ck.RENDERER)).slice(0, 80);
}
function Dk() {
  if (!N || Ck >= 12) return;
  Ck++;
  let e = ck.drawingBufferWidth,
    t = ck.drawingBufferHeight;
  wk = xk.every(([n, r]) => (ck.readPixels(Math.floor(e * n), Math.floor(t * r), 1, 1, ck.RGBA, ck.UNSIGNED_BYTE, Sk), Sk[0] > 250 && Sk[1] > 250 && Sk[2] > 250)) ? wk + 1 : 0, !(wk < 2 || Tk >= 2) && (wk = 0, Tk++, Tk === 1 ? (ok.shadowMap.enabled = !1, uk.traverse(e => {
    let t = e.material;
    for (let e of Array.isArray(t) ? t : t ? [t] : []) e.needsUpdate = !0;
  })) : (ok.toneMapping = 0, uP(1)), A(`render_blank`, {
    screen: Rk,
    step: Tk,
    gpu: Ek()
  }));
}
var Ok = 0,
  kk = 0,
  Ak = !0,
  jk = 0,
  Mk = !1;
function Nk(e = !1) {
  Ak = !0, jk = performance.now(), Mk || (Mk = e);
}
function Pk() {
  let e = window.innerWidth,
    t = window.innerHeight;
  Ak = !1, (e !== Ok || t !== kk || Mk) && (Mk = !1, Ok = e, kk = t, ok.setSize(e, t, !1), vk?.setSize(e, t), dk.resize(e / t));
}
window.addEventListener(`resize`, () => Nk()), window.addEventListener(`resize`, () => KA(q(`#fight-btn`))), document.fonts?.ready.then(() => KA(q(`#fight-btn`))), Pk();
var Fk = e => {
    let t = e.clone().project(dk.camera);
    return {
      x: (t.x + 1) / 2 * window.innerWidth,
      y: (1 - t.y) / 2 * window.innerHeight
    };
  },
  Ik = 320;
function Lk(e, t, n = 1) {
  let r = new Ue();
  r.add(new ne(16774634, 5583650, 1.8));
  let i = new p(16777215, 2.6);
  i.position.set(.6, 2, 2.5), r.add(i);
  let a = new p(16772306, 1.2);
  a.position.set(-1.2, 1, 1.8), r.add(a);
  let o = $p(fighterProfiles[e]);
  t && o.setFacePhoto(t), o.snapTo(Al()), r.add(o.root), o.root.updateMatrixWorld(!0);
  let s = o.headWorld(new O()),
    c = new de(28, 1, .01, 10),
    l = fighterProfiles[e].modelHeight ?? 1;
  c.position.set(s.x, s.y + .01 * l + .09 * (n - 1), s.z + .92 * l * n), c.lookAt(s.x, s.y + .005 * l + .09 * (n - 1), s.z);
  let u = new ae(Ik, Ik, {
      samples: 4,
      colorSpace: Le
    }),
    d = ok.getRenderTarget();
  ok.setRenderTarget(u), ok.setClearColor(0, 0), ok.clear(), ok.render(r, c);
  let f = new Uint8Array(Ik * Ik * 4);
  ok.readRenderTargetPixels(u, 0, 0, Ik, Ik, f), ok.setRenderTarget(d), u.dispose();
  let m = document.createElement(`canvas`);
  m.width = m.height = Ik;
  let h = m.getContext(`2d`),
    g = h.createImageData(Ik, Ik);
  for (let e = 0; e < Ik; e++) g.data.set(f.subarray((319 - e) * Ik * 4, (Ik - e) * Ik * 4), e * Ik * 4);
  return h.putImageData(g, 0, 0), m.toDataURL(`image/png`);
}
const stageKey = `pcce-showdown:arena-v1`;
function savedStage() {
  try {
    const id = localStorage.getItem(stageKey);
    if (LOCAL_STAGES.includes(id)) return id;
  } catch {}
  return LOCAL_STAGE;
}
var Vk = savedStage();
function pickStage(id) {
  if (!LOCAL_STAGES.includes(id)) return;
  Vk = id;
  try {
    localStorage.setItem(stageKey, id);
  } catch {}
}
// Online rooms have no arena choice, so both players get the courtyard.
var activeStage = () => Z || Q ? LOCAL_STAGE : Vk;
var Rk = `title`,
  Y = r[0],
  zk = so(Y),
  Bk = `normal`,
  Hk = r.filter(t => t !== `mbapu` && !xa.includes(t) && !e.includes(t)),
  Uk = new qT(() => Hk),
  Wk = null,
  Gk = null,
  X = null,
  Z = null,
  Jk = null,
  Q = null,
  $ = {
    ready: !1,
    friendPick: null,
    friendStyle: null,
    friendReady: !1,
    friend: null,
    rematchNote: ``,
    friendHas: null,
    friendBusy: !1
  },
  Yk = e => $.friend?.tag ?? e,
  Xk = `/`,
  Zk = `?v=20261101_smooth`,
  fighterPortraits = {
    ...Object.fromEntries(Object.entries(fighterKits).filter(([, kit]) => kit.profile).map(([id, kit]) => [id, Xk + kit.profile.facePhoto])),
    shaurya: `/faces/shaurya.webp?v=shaurya-portrait-v2`,
    hrushikesh: `/faces/hrushikesh.webp?v=hrushikesh-portrait-v2`,
    shishir: `/faces/shishir.webp?v=shishir-portrait-v2`,
    taksh: `/faces/taksh.webp?v=taksh-portrait-v2`,
    akash: `/faces/akash.webp?v=akash-portrait-v2`,
    rishi: `/faces/rishi.webp?v=rishi-relaxed-v2`,
    ayush: `/faces/ayush.webp?v=ayush-relaxed-v2`,
    nikhil: `/faces/nikhil.webp?v=nikhil-relaxed-v2`,
    sarthak: `/faces/sarthak.webp?v=sarthak-relaxed-v2`,
    dhruv_singer: `/faces/dhruv_singer.webp?v=dhruv_singer-relaxed-v2`,
    dwayne: `/faces/dwayne.webp?v=dwayne-relaxed-v2`,
    tushar: `/faces/tushar.webp?v=tushar-relaxed-v2`,
    aryan: `/faces/aryan.webp?v=aryan-relaxed-v2`,
    abhishek: `/faces/abhishek.webp?v=abhishek-relaxed-v2`,
    kenneth: `/faces/kenneth.webp?v=kenneth-relaxed-v2`,
    hetav: `/faces/hetav.webp?v=hetav-relaxed-v2`,
    shade: `/faces/shade.webp?v=shade-relaxed-v2`,
    deepam_schoolboy: `/faces/deepam_schoolboy.webp?v=deepam_schoolboy-relaxed-v2`,
    modi: `${Xk}faces/modi.webp${Zk}`,
    rahul: `${Xk}faces/rahul.webp${Zk}`,
    didi: `${Xk}faces/didi.webp${Zk}`,
    trump: `${Xk}faces/trump.webp${Zk}`,
    yogi: `${Xk}faces/yogi.webp${Zk}`,
    nitin: `${Xk}faces/nitin.webp${Zk}`,
    mbapu: `${Xk}faces/mbapu.webp${Zk}`,
    ravi: `${Xk}faces/ravi.webp?v=20261104_face`,
    lalu: `${Xk}faces/lalu.webp?v=20261104_face`,
    amit: `${Xk}faces/amit.webp?v=20261107_real`,
    dhruv: `${Xk}faces/dhruv.webp?v=20261107_real`,
    akhilesh: `${Xk}faces/akhilesh.webp?v=20261125_real`,
    vijay: `${Xk}faces/vijay.webp?v=20261125_real`,
    amitabh: `${Xk}faces/amitabh.webp?v=20261206_real`,
    samay: `${Xk}faces/samay.webp?v=20261206_real`,
    ...Da(e => e.facePhoto ? `${Xk}${e.facePhoto}` : Lm(e.id))
  },
  $k = {},
  eA = {
    title: document.querySelector(`#title`),
    online: document.querySelector(`#online`),
    select: document.querySelector(`#select`),
    result: document.querySelector(`#result`),
    pause: document.querySelector(`#pause`),
    loading: document.querySelector(`#loading`)
  },
  tA = new Cw(eA.online.parentElement ?? document.body, {
    show: () => TA(`ranked`),
    leave: () => {
      TA(`select`), WA();
    },
    portrait: e => fighterPortraits[e] ?? ``,
    confirm: () => J.uiConfirm(),
    back: () => J.uiBack(),
    found: () => {
      J.uiConfirm(), setTimeout(() => J.uiConfirm(), 170), navigator.vibrate?.([140, 70, 140]);
    },
    track: (e, t) => A(e, t),
    host: e => XC.host(TM, e, DM),
    join: e => XC.join(e, TM, DM),
    connected: (e, t) => KM(e, t),
    signIn: () => Mf(`ranked`),
    leaderboard: () => _M.open(`leaderboard`),
    quits: e => dN(e)
  }),
  nA = document.querySelector(`#neta-download`),
  rA = document.querySelector(`#dl-title`),
  iA = document.querySelector(`#dl-pct`),
  aA = document.querySelector(`#dl-fill`),
  oA = null;
