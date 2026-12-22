import { r as e, t } from "./types-BcWGTVRW.js";

(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver(e => {
    for (let t of e) if (t.type === `childList`) for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, {
    childList: !0,
    subtree: !0
  });
  function t(e) {
    let t = {};
    return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, t;
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();

var n = (() => {
    let e = typeof location > `u` ? null : new URLSearchParams(location.search).get(`cine`);
    return e === `0` || e === `1` ? e === `1` : !0;
  })(),
  r = typeof navigator < `u` && /\bFightKaroApp\//.test(navigator.userAgent ?? ``),
  i = !r && !0,
  a = {
    modi: !0,
    rahul: !0,
    didi: !0,
    trump: !0,
    yogi: !0,
    nitin: !0,
    mbapu: !0,
    ravi: !0,
    lalu: !0,
    amit: !0,
    dhruv: !0,
    akhilesh: !0,
    vijay: !0,
    amitabh: !0,
    samay: !0,
    putin: !1,
    kim_jong_un: !1,
    melodi: !1,
    hitler: !1,
    queen_elizabeth: !1
  },
  o = t.filter(e => a[e]),
  s = [`amitabh`, `samay`].filter(e => a[e]);

const ROOM_ALPHABET = `ABCDEFGHJKMNPQRSTUVWXYZ23456789`;
const PEERJS_HOST = `0.peerjs.com`;
const PEERJS_KEY = `peerjs`;
const PEERJS_VERSION = `1.5.5`;
const PEERJS_PREFIX = `pcce-sd`;
const OPEN_TIMEOUT_MS = 8000;
const OFFER_WAIT_MS = 12000;
const ICE_GATHER_MS = 4000;
const ICE_FETCH_MS = 3500;
const DATA_OPEN_TIMEOUT_MS = 25000;
const HEARTBEAT_MS = 15000;
const RESTART_INTERVAL_MS = 1200;
const RESTART_WAIT_MS = 10000;
const A = 4000;
const j = 8;

const DEFAULT_ICE = {
  iceServers: [
    { urls: `stun:stun.l.google.com:19302` },
    { urls: `stun:stun1.l.google.com:19302` },
    { urls: `stun:stun2.l.google.com:19302` },
    { urls: `stun:stun.cloudflare.com:3478` },
    { urls: `stun:stun.cloudflare.com:53` }
  ],
  relay: !1
};

async function fetchIceConfig(signal) {
  if (typeof fetch != `function` || typeof location > `u` || !/^https?:$/.test(location.protocol)) {
    return DEFAULT_ICE;
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ICE_FETCH_MS);
  const onAbort = () => ctrl.abort();
  signal?.addEventListener(`abort`, onAbort, { once: !0 });
  try {
    const res = await fetch(`/api/ice`, {
      cache: `no-store`,
      signal: ctrl.signal
    });
    if (!res.ok) return DEFAULT_ICE;
    const data = await res.json();
    if (!data || !Array.isArray(data.iceServers) || !data.iceServers.length) return DEFAULT_ICE;
    return {
      iceServers: data.iceServers,
      relay: !!data.relay
    };
  } catch {
    return DEFAULT_ICE;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener(`abort`, onAbort);
  }
}

var y = class extends Error {
  constructor(t, n) {
    super(n), e(this, `status`, void 0), this.status = t;
  }
};

var O = {
  forceRelay: !1
};

const T = ms => new Promise(resolve => setTimeout(resolve, ms));

function randomToken(len, alphabet = `abcdefghijklmnopqrstuvwxyz0123456789`) {
  const bytes = new Uint8Array(len);
  if (typeof crypto < `u` && typeof crypto.getRandomValues == `function`) {
    crypto.getRandomValues(bytes);
  } else {
    for (let idx = 0; idx < len; idx++) bytes[idx] = Math.floor(Math.random() * 256);
  }
  let out = ``;
  for (let idx = 0; idx < len; idx++) out += alphabet[bytes[idx] % alphabet.length];
  return out;
}

function makeRoomCode() {
  return randomToken(4, ROOM_ALPHABET);
}

function roomPeerId(code) {
  return `${PEERJS_PREFIX}-r-${code}`;
}

function restartPeerId(sid, role, seq) {
  return `${PEERJS_PREFIX}-s-${sid}-${role === `host` ? `h` : `g`}-${seq}`;
}

function peerWsUrl(id) {
  const token = randomToken(16);
  return `wss://${PEERJS_HOST}/peerjs?key=${encodeURIComponent(PEERJS_KEY)}&id=${encodeURIComponent(id)}&token=${encodeURIComponent(token)}&version=${PEERJS_VERSION}`;
}

function parseJson(raw) {
  if (typeof raw != `string`) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

class PeerSignalError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}

function openSignalSocket(id, signal, handlers = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new PeerSignalError(`Cancelled`, `aborted`));
      return;
    }
    let ws;
    try {
      ws = new WebSocket(peerWsUrl(id));
    } catch {
      reject(new y(0, `WebSocket is unavailable in this browser.`));
      return;
    }
    let settled = !1;
    let closed = !1;
    let hb = 0;
    const stopHb = () => {
      if (hb) {
        clearInterval(hb);
        hb = 0;
      }
    };
    const close = () => {
      if (closed) return;
      closed = !0;
      stopHb();
      signal?.removeEventListener(`abort`, onAbort);
      try {
        if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) ws.close(1000);
      } catch {}
    };
    const onAbort = () => {
      close();
      if (!settled) {
        settled = !0;
        clearTimeout(timer);
        reject(new PeerSignalError(`Cancelled`, `aborted`));
      }
    };
    const timer = setTimeout(() => {
      if (settled) return;
      settled = !0;
      close();
      reject(new y(0, `Could not reach the online room service (${PEERJS_HOST}). Check your internet connection and try again.`));
    }, OPEN_TIMEOUT_MS);
    signal?.addEventListener(`abort`, onAbort, { once: !0 });
    const client = {
      id,
      get closed() {
        return closed;
      },
      send(msg) {
        if (!closed && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg));
      },
      sendOffer(dst, payload) {
        client.send({ type: `OFFER`, dst, payload });
      },
      sendAnswer(dst, payload) {
        client.send({ type: `ANSWER`, dst, payload });
      },
      close
    };
    ws.onmessage = ev => {
      const msg = parseJson(ev.data);
      if (!msg || typeof msg != `object`) return;
      if (!settled) {
        if (msg.type === `OPEN`) {
          settled = !0;
          clearTimeout(timer);
          hb = window.setInterval(() => client.send({ type: `HEARTBEAT` }), HEARTBEAT_MS);
          resolve(client);
          return;
        }
        if (msg.type === `ID-TAKEN`) {
          settled = !0;
          clearTimeout(timer);
          close();
          reject(new PeerSignalError(`Room code is already in use.`, `id-taken`));
          return;
        }
        if (msg.type === `ERROR`) {
          settled = !0;
          clearTimeout(timer);
          close();
          reject(new y(502, msg.payload?.msg || `Online room service returned an error.`));
          return;
        }
      }
      if (msg.type === `HEARTBEAT`) return;
      handlers.onMessage?.(msg);
    };
    ws.onerror = () => {
      if (!settled) {
        settled = !0;
        clearTimeout(timer);
        close();
        reject(new y(0, `Could not reach the online room service (${PEERJS_HOST}). Check your internet connection and try again.`));
      }
    };
    ws.onclose = () => {
      const wasClosed = closed;
      closed = !0;
      stopHb();
      signal?.removeEventListener(`abort`, onAbort);
      if (!settled) {
        settled = !0;
        clearTimeout(timer);
        reject(new y(0, `Could not connect to the online room service. Try again.`));
        return;
      }
      if (!wasClosed) handlers.onClose?.();
    };
  });
}

function E(pc, timeoutMs, waitRelay = !1) {
  return pc.iceGatheringState === `complete`
    ? Promise.resolve()
    : new Promise(resolve => {
        let grace = 0;
        const finish = () => {
          pc.removeEventListener(`icegatheringstatechange`, onState);
          pc.removeEventListener(`icecandidate`, onCand);
          clearTimeout(maxTimer);
          clearTimeout(grace);
          clearTimeout(softTimer);
          resolve();
        };
        const onState = () => {
          if (pc.iceGatheringState === `complete`) finish();
        };
        const started = performance.now();
        let hasRelay = !1;
        let hasSrflx = !1;
        const maybeDone = () => {
          if (grace) return;
          if (waitRelay ? hasRelay && (hasSrflx || performance.now() - started > 1800) : hasSrflx) {
            grace = window.setTimeout(finish, waitRelay ? 350 : 500);
          }
        };
        const onCand = ev => {
          if (ev.candidate?.type === `relay`) hasRelay = !0;
          if (ev.candidate?.type === `srflx`) hasSrflx = !0;
          maybeDone();
        };
        const softTimer = setTimeout(maybeDone, 1250);
        const maxTimer = setTimeout(finish, timeoutMs);
        pc.addEventListener(`icegatheringstatechange`, onState);
        pc.addEventListener(`icecandidate`, onCand);
      });
}

function D(desc) {
  if (!desc) throw Error(`No local description`);
  return { type: desc.type, sdp: desc.sdp };
}

function k(cfg) {
  return {
    iceServers: cfg.iceServers,
    iceTransportPolicy: O.forceRelay && cfg.relay ? `relay` : `all`
  };
}

function P(sdp) {
  if (!sdp) return `no candidates`;
  const list = [...sdp.matchAll(/a=candidate:.* typ (\w+)/g)].map(m => m[1]);
  const count = kind => list.filter(item => item === kind).length;
  return `${list.length} candidates: host ${count(`host`)}, srflx ${count(`srflx`)}, relay ${count(`relay`)}`;
}

function N(arr, val, cap) {
  arr.push(val);
  if (arr.length > cap) arr.shift();
}

function F(raw) {
  if (!raw) return null;
  const code = raw.toUpperCase().replace(/[^A-Z0-9]/g, ``);
  if (code.length !== 4) return null;
  for (const ch of code) if (!ROOM_ALPHABET.includes(ch)) return null;
  return code;
}

function abortableError(signal) {
  return signal?.aborted ? new PeerSignalError(`Cancelled`, `aborted`) : null;
}

function makeRoomClosedError(code) {
  return new y(404, `Room ${code} not found or expired. Check the code and ask your friend to keep the room screen open.`);
}

async function claimHostSocket(signal, handlers) {
  let lastErr;
  for (let attempt = 0; attempt < 6; attempt++) {
    const code = makeRoomCode();
    try {
      const sock = await openSignalSocket(roomPeerId(code), signal, handlers);
      return { code, sock };
    } catch (err) {
      lastErr = err;
      if (err instanceof PeerSignalError && err.code === `id-taken`) continue;
      throw err;
    }
  }
  throw lastErr ?? new y(503, `Could not allocate a room code. Try again.`);
}

var M = class t {
  constructor(role, pc, h) {
    e(this, `role`, void 0);
    e(this, `pc`, void 0);
    e(this, `h`, void 0);
    e(this, `ctrl`, void 0);
    e(this, `input`, void 0);
    e(this, `rtts`, []);
    e(this, `offsets`, []);
    e(this, `pingSeq`, 0);
    e(this, `pending`, new Map());
    e(this, `fastRtts`, []);
    e(this, `fastPending`, new Map());
    e(this, `fastHeard`, 0);
    e(this, `pingTimer`, 0);
    e(this, `lastHeard`, performance.now());
    e(this, `closed`, !1);
    e(this, `abort`, new AbortController());
    e(this, `sid`, null);
    e(this, `restartN`, 0);
    e(this, `recovering`, !1);
    e(this, `recoverTimer`, 0);
    e(this, `quietOk`, !1);
    e(this, `reconnects`, 0);
    e(this, `hasTurn`, !1);
    this.role = role;
    this.pc = pc;
    this.h = h;
    this.ctrl = pc.createDataChannel(`ctrl`, { negotiated: !0, id: 0, ordered: !0 });
    this.input = pc.createDataChannel(`input`, { negotiated: !0, id: 1, ordered: !1, maxRetransmits: 0 });
    this.input.binaryType = `arraybuffer`;
    this.ctrl.onmessage = ev => this.onCtrlMessage(ev.data);
    this.input.onmessage = ev => {
      this.lastHeard = performance.now();
      const data = ev.data;
      if (typeof data == `string` && data.startsWith(`{"t":"f`)) this.onFastPing(data);
      else this.h.onInput?.(data);
    };
    pc.onconnectionstatechange = () => {
      this.h.log?.(`connection: ${pc.connectionState}`);
      this.h.onState?.(pc.connectionState);
    };
    pc.oniceconnectionstatechange = () => {
      this.h.log?.(`ice: ${pc.iceConnectionState}`);
      this.onIceState();
    };
  }

  static async host(handlers, signal) {
    let activeSock = null;
    let settled = !1;
    let busy = !1;
    let resolveConnected;
    let rejectConnected;
    const connected = new Promise((resolve, reject) => {
      resolveConnected = resolve;
      rejectConnected = reject;
    });
    const ice = await fetchIceConfig(signal);
    const pc = new RTCPeerConnection(k(ice));
    const peer = new t(`host`, pc, handlers);
    const sid = randomToken(16);
    peer.sid = sid;
    peer.hasTurn = !!ice.relay;

    const cleanup = () => {
      signal?.removeEventListener(`abort`, onAbort);
      activeSock?.close();
      activeSock = null;
    };
    const fail = err => {
      if (settled) return;
      settled = !0;
      cleanup();
      peer.close();
      rejectConnected(err);
    };
    const onAbort = () => fail(Error(`Cancelled`));

    const onMessage = async msg => {
      if (settled || signal?.aborted || peer.closed) return;
      if (msg.type === `OFFER` && msg.src && msg.payload?.metadata?.kind === `pcce-join` && msg.payload?.sdp) {
        const connectionId = msg.payload.connectionId;
        if (busy) {
          activeSock?.sendAnswer(msg.src, {
            connectionId,
            type: `data`,
            error: `This room is already full. Ask your friend for a new code.`
          });
          return;
        }
        busy = !0;
        try {
          handlers.log?.(`guest offer (${P(msg.payload.sdp.sdp)})`);
          await pc.setRemoteDescription(msg.payload.sdp);
          await pc.setLocalDescription(await pc.createAnswer());
          await E(pc, ICE_GATHER_MS, peer.hasTurn);
          if (settled || signal?.aborted || peer.closed) return;
          handlers.log?.(`host answer ready (${P(pc.localDescription?.sdp)})`);
          activeSock?.sendAnswer(msg.src, {
            connectionId,
            type: `data`,
            sdp: D(pc.localDescription)
          });
          await peer.waitOpen(DATA_OPEN_TIMEOUT_MS);
          if (settled || signal?.aborted || peer.closed) return;
          peer.send({ t: `sid`, sid });
          settled = !0;
          cleanup();
          resolveConnected(peer);
        } catch (err) {
          fail(err instanceof Error ? err : Error(String(err)));
        }
      }
    };

    const onClose = () => {
      if (settled || signal?.aborted || peer.closed) return;
      fail(new y(0, `Lost connection to the online room service. Create a new room and try again.`));
    };

    const { code, sock } = await claimHostSocket(signal, { onMessage, onClose }).catch(err => {
      peer.close();
      throw err;
    });
    activeSock = sock;
    if (signal?.aborted) {
      cleanup();
      peer.close();
      throw Error(`Cancelled`);
    }
    signal?.addEventListener(`abort`, onAbort, { once: !0 });
    handlers.log?.(`room ${code} created (peerjs ${ice.relay ? `with TURN relay` : `STUN only`})`);
    return { peer, code, connected };
  }

  static async join(code, handlers, signal) {
    const guestId = `${PEERJS_PREFIX}-g-${randomToken(10)}`;
    const hostId = roomPeerId(code);
    const connectionId = `dc_${randomToken(10)}`;
    let settled = !1;
    let resolveAnswer;
    let rejectAnswer;
    const answerPromise = new Promise((resolve, reject) => {
      resolveAnswer = resolve;
      rejectAnswer = reject;
    });
    const onMessage = msg => {
      if (settled) return;
      if (msg.type === `EXPIRE` && msg.src === hostId) {
        settled = !0;
        rejectAnswer(makeRoomClosedError(code));
        return;
      }
      if (msg.type === `ANSWER` && msg.src === hostId && msg.payload?.connectionId === connectionId) {
        settled = !0;
        if (msg.payload.error) {
          rejectAnswer(new y(409, msg.payload.error));
          return;
        }
        if (!msg.payload.sdp) {
          rejectAnswer(new y(502, `The host sent an invalid answer. Try again.`));
          return;
        }
        resolveAnswer(msg.payload.sdp);
      }
    };
    const onClose = () => {
      if (settled) return;
      settled = !0;
      rejectAnswer(new y(0, `Lost connection to the online room service. Try again.`));
    };

    const ice = await fetchIceConfig(signal);
    const sock = await openSignalSocket(guestId, signal, { onMessage, onClose });
    const pc = new RTCPeerConnection(k(ice));
    const peer = new t(`guest`, pc, handlers);
    peer.hasTurn = !!ice.relay;
    let answerTimer = 0;
    const onAbort = () => {
      if (!settled) {
        settled = !0;
        rejectAnswer(Error(`Cancelled`));
      }
      sock.close();
      peer.close();
    };
    signal?.addEventListener(`abort`, onAbort, { once: !0 });
    try {
      const aborted = abortableError(signal);
      if (aborted) throw aborted;
      await pc.setLocalDescription(await pc.createOffer());
      await E(pc, ICE_GATHER_MS, peer.hasTurn);
      if (signal?.aborted) throw Error(`Cancelled`);
      handlers.log?.(`guest offer ready (${P(pc.localDescription?.sdp)})`);
      answerTimer = window.setTimeout(() => {
        if (!settled) {
          settled = !0;
          rejectAnswer(makeRoomClosedError(code));
        }
      }, OFFER_WAIT_MS);
      sock.sendOffer(hostId, {
        connectionId,
        type: `data`,
        label: `pcce`,
        reliable: !0,
        serialization: `json`,
        sdp: D(pc.localDescription),
        metadata: { kind: `pcce-join`, v: 1 }
      });
      const answer = await answerPromise;
      clearTimeout(answerTimer);
      answerTimer = 0;
      sock.close();
      handlers.log?.(`got host answer (${P(answer.sdp)})`);
      await pc.setRemoteDescription(answer);
      await peer.waitOpen(DATA_OPEN_TIMEOUT_MS);
      signal?.removeEventListener(`abort`, onAbort);
      return peer;
    } catch (err) {
      clearTimeout(answerTimer);
      signal?.removeEventListener(`abort`, onAbort);
      sock.close();
      peer.close();
      throw err;
    }
  }

  waitOpen(timeoutMs) {
    return new Promise((resolve, reject) => {
      const done = err => {
        clearTimeout(timer);
        this.ctrl.removeEventListener(`open`, onOpen);
        this.input.removeEventListener(`open`, onOpen);
        this.pc.removeEventListener(`connectionstatechange`, onConn);
        if (err) reject(err);
        else resolve();
      };
      const timer = setTimeout(() => {
        done(Error(this.hasTurn
          ? `Could not connect even with the relay server. Check your internet connection and try again.`
          : `Could not connect across these networks. Try the same Wi-Fi (mobile data / different Wi-Fi needs a TURN relay).`));
      }, timeoutMs);
      const onOpen = () => {
        if (this.ctrl.readyState === `open` && this.input.readyState === `open`) {
          this.startPings();
          done();
        }
      };
      const onConn = () => {
        if (this.pc.connectionState === `failed`) {
          done(Error(this.hasTurn
            ? `Connection failed even with the relay server. Try again.`
            : `Direct connection failed across these networks. Try the same Wi-Fi (mobile data / different Wi-Fi needs a TURN relay).`));
        } else if (this.closed) {
          done(Error(`Cancelled`));
        }
      };
      this.ctrl.addEventListener(`open`, onOpen);
      this.input.addEventListener(`open`, onOpen);
      this.pc.addEventListener(`connectionstatechange`, onConn);
      onOpen();
    });
  }

  send(msg) {
    if (this.ctrl.readyState === `open`) this.ctrl.send(JSON.stringify(msg));
  }

  sendInput(msg) {
    if (this.input.readyState !== `open` || this.input.bufferedAmount >= 16384) return;
    this.input.send(msg);
  }

  onCtrlMessage(raw) {
    this.lastHeard = performance.now();
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (msg.t === `ping`) {
      this.send({ t: `pong`, id: msg.id, sent: msg.sent, at: performance.now() });
    } else if (msg.t === `pong`) {
      const sentAt = this.pending.get(msg.id);
      if (sentAt === void 0) return;
      this.pending.delete(msg.id);
      const rtt = performance.now() - sentAt;
      N(this.rtts, rtt, 40);
      N(this.offsets, msg.at - (sentAt + rtt / 2), 40);
    } else if (msg.t === `sid`) {
      if (this.role === `guest` && typeof msg.sid == `string`) this.sid = msg.sid;
    } else {
      this.h.onCtrl?.(msg);
    }
  }

  onFastPing(raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (typeof msg.id != `number`) return;
    if (msg.t === `fp`) {
      if (this.input.readyState === `open` && this.input.bufferedAmount < 16384) {
        this.input.send(`{"t":"fq","id":${msg.id}}`);
      }
    } else if (msg.t === `fq`) {
      const sentAt = this.fastPending.get(msg.id);
      if (sentAt === void 0) return;
      this.fastPending.delete(msg.id);
      this.fastHeard = performance.now();
      N(this.fastRtts, this.fastHeard - sentAt, 40);
    }
  }

  startPings() {
    if (this.pingTimer) return;
    this.lastHeard = performance.now();
    const tick = () => {
      const id = ++this.pingSeq;
      this.pending.set(id, performance.now());
      if (this.pending.size > 50) this.pending.delete(this.pending.keys().next().value);
      this.send({ t: `ping`, id });
      if (this.input.readyState === `open` && this.input.bufferedAmount < 16384) {
        this.fastPending.set(id, performance.now());
        if (this.fastPending.size > 50) this.fastPending.delete(this.fastPending.keys().next().value);
        this.input.send(`{"t":"fp","id":${id}}`);
      }
      if (!this.quietOk && performance.now() - this.lastHeard > A) this.scheduleRecover(0);
    };
    tick();
    this.pingTimer = window.setInterval(tick, 500);
  }

  get canRecover() {
    return !!this.sid && !this.closed;
  }

  linkUp() {
    const state = this.pc.iceConnectionState;
    return (state === `connected` || state === `completed`) && performance.now() - this.lastHeard < A;
  }

  onIceState() {
    const state = this.pc.iceConnectionState;
    if (state === `disconnected`) this.scheduleRecover(2500);
    else if (state === `failed`) this.scheduleRecover(0);
  }

  scheduleRecover(delayMs) {
    if (!this.canRecover || this.recovering || this.recoverTimer) return;
    this.recoverTimer = window.setTimeout(() => {
      this.recoverTimer = 0;
      this.recover();
    }, delayMs);
  }

  async recover(force = !1) {
    if (this.recovering || !this.canRecover || (!force && this.linkUp())) return;
    this.recovering = !0;
    this.h.log?.(`link down: trying to reconnect`);
    try {
      for (let attempt = 0; attempt < j && !this.closed && !((attempt > 0 || !force) && this.linkUp()); attempt++) {
        try {
          if (this.role === `host`) await this.hostRestart();
          else await this.guestRestart();
        } catch (err) {
          if (this.closed) return;
          this.h.log?.(`reconnect attempt failed: ${err instanceof Error ? err.message : err}`);
          await T(1000);
        }
        if (await this.waitLink(6000)) {
          this.reconnects++;
          this.lastHeard = performance.now();
          this.h.log?.(`reconnected`);
          return;
        }
        force = !1;
      }
      if (!this.closed && !this.linkUp()) this.h.onLost?.();
    } finally {
      this.recovering = !1;
    }
  }

  waitLink(timeoutMs) {
    return new Promise(resolve => {
      const started = performance.now();
      const poll = () => {
        const state = this.pc.iceConnectionState;
        if (this.closed) resolve(!1);
        else if (state === `connected` || state === `completed`) resolve(!0);
        else if (performance.now() - started > timeoutMs) resolve(!1);
        else setTimeout(poll, 100);
      };
      poll();
    });
  }

  async refreshIce() {
    try {
      const ice = await fetchIceConfig(this.abort.signal);
      this.hasTurn = !!ice.relay;
      this.pc.setConfiguration(k(ice));
    } catch {}
  }

  async hostRestart() {
    const seq = ++this.restartN;
    const myId = restartPeerId(this.sid, `host`, seq);
    const peerId = restartPeerId(this.sid, `guest`, seq);
    const connectionId = `rs_${seq}`;
    let gotAnswer;
    let answerReject;
    let done = !1;
    const answerPromise = new Promise((resolve, reject) => {
      gotAnswer = resolve;
      answerReject = reject;
    });
    const sock = await openSignalSocket(myId, this.abort.signal, {
      onMessage: msg => {
        if (!done && msg.type === `ANSWER` && msg.src === peerId && msg.payload?.connectionId === connectionId && msg.payload?.sdp) {
          done = !0;
          gotAnswer(msg.payload.sdp);
        }
      },
      onClose: () => {
        if (!done) {
          done = !0;
          answerReject(Error(`signaling closed`));
        }
      }
    });
    let retryTimer = 0;
    let waitTimer = 0;
    try {
      await this.refreshIce();
      if (this.pc.signalingState !== `stable`) {
        await this.pc.setLocalDescription({ type: `rollback` }).catch(() => void 0);
      }
      await this.pc.setLocalDescription(await this.pc.createOffer({ iceRestart: !0 }));
      await E(this.pc, ICE_GATHER_MS, this.hasTurn);
      const offerPayload = {
        connectionId,
        type: `data`,
        label: `pcce-restart`,
        reliable: !0,
        serialization: `json`,
        sdp: D(this.pc.localDescription),
        metadata: { kind: `pcce-restart`, seq }
      };
      sock.sendOffer(peerId, offerPayload);
      this.h.log?.(`restart #${seq}: offer sent`);
      retryTimer = window.setInterval(() => {
        if (!done) sock.sendOffer(peerId, offerPayload);
      }, RESTART_INTERVAL_MS);
      waitTimer = window.setTimeout(() => {
        if (!done) {
          done = !0;
          answerReject(Error(`no answer`));
        }
      }, RESTART_WAIT_MS);
      const answer = await answerPromise;
      if (!this.closed && this.pc.signalingState === `have-local-offer`) {
        await this.pc.setRemoteDescription(answer);
        this.h.log?.(`restart #${seq}: answer applied`);
      }
    } catch (err) {
      if (this.pc.signalingState === `have-local-offer`) {
        await this.pc.setLocalDescription({ type: `rollback` }).catch(() => void 0);
      }
      throw err;
    } finally {
      clearInterval(retryTimer);
      clearTimeout(waitTimer);
      sock.close();
    }
  }

  async guestRestart() {
    const seq = this.restartN + 1;
    const myId = restartPeerId(this.sid, `guest`, seq);
    const peerId = restartPeerId(this.sid, `host`, seq);
    let gotOffer;
    let offerReject;
    let done = !1;
    const offerPromise = new Promise((resolve, reject) => {
      gotOffer = resolve;
      offerReject = reject;
    });
    const sock = await openSignalSocket(myId, this.abort.signal, {
      onMessage: msg => {
        if (!done && msg.type === `OFFER` && msg.src === peerId && msg.payload?.metadata?.kind === `pcce-restart` && msg.payload?.sdp) {
          done = !0;
          gotOffer(msg.payload);
        }
      },
      onClose: () => {
        if (!done) {
          done = !0;
          offerReject(Error(`signaling closed`));
        }
      }
    });
    let waitTimer = 0;
    try {
      waitTimer = window.setTimeout(() => {
        if (!done) {
          done = !0;
          offerReject(Error(`no offer`));
        }
      }, RESTART_WAIT_MS + 3000);
      const offer = await offerPromise;
      if (this.closed) throw Error(`closed`);
      this.restartN = seq;
      await this.refreshIce();
      await this.pc.setRemoteDescription(offer.sdp);
      await this.pc.setLocalDescription(await this.pc.createAnswer());
      await E(this.pc, ICE_GATHER_MS, this.hasTurn);
      sock.sendAnswer(peerId, {
        connectionId: offer.connectionId,
        type: `data`,
        sdp: D(this.pc.localDescription)
      });
      this.h.log?.(`restart #${seq}: answer sent`);
      await T(600);
    } finally {
      clearTimeout(waitTimer);
      sock.close();
    }
  }

  forceRestart() {
    return this.recover(!0);
  }

  latency() {
    const rtts = this.rtts;
    if (!rtts.length) return null;
    const avg = rtts.reduce((acc, v) => acc + v, 0) / rtts.length;
    const medianOf = arr => [...arr].sort((a, b) => a - b)[Math.floor(arr.length / 2)];
    const median = medianOf(rtts);
    const useFast = this.fastRtts.length >= 2 && performance.now() - this.fastHeard < 4000;
    const now = medianOf((useFast ? this.fastRtts : rtts).slice(-6));
    let jitterSum = 0;
    for (let idx = 1; idx < rtts.length; idx++) jitterSum += Math.abs(rtts[idx] - rtts[idx - 1]);
    return {
      last: rtts[rtts.length - 1],
      avg,
      median,
      now,
      via: useFast ? `fast` : `ctrl`,
      min: Math.min(...rtts),
      jitter: rtts.length > 1 ? jitterSum / (rtts.length - 1) : 0
    };
  }

  peerToLocal(ts) {
    if (!this.offsets.length) return ts;
    const pairs = this.offsets.map((off, idx) => [this.rtts[idx] ?? Infinity, off]).sort((a, b) => a[0] - b[0]);
    const best = pairs.slice(0, Math.max(1, Math.ceil(pairs.length / 3))).map(p => p[1]).sort((a, b) => a - b);
    return ts - best[Math.floor(best.length / 2)];
  }

  async linkInfo() {
    const stats = await this.pc.getStats();
    let pair;
    stats.forEach(entry => {
      if (entry.type === `transport` && entry.selectedCandidatePairId) pair = stats.get(entry.selectedCandidatePairId);
    });
    if (!pair) {
      stats.forEach(entry => {
        if (!pair && entry.type === `candidate-pair` && entry.state === `succeeded` && entry.nominated) pair = entry;
      });
    }
    if (!pair) return { kind: `unknown`, local: `?`, remote: `?`, protocol: `?`, iceRtt: null, relayProtocol: null };
    const local = stats.get(pair.localCandidateId);
    const remote = stats.get(pair.remoteCandidateId);
    const lt = local?.candidateType ?? `?`;
    const rt = remote?.candidateType ?? `?`;
    return {
      kind: lt === `relay` || rt === `relay` ? `relay` : lt === `host` && rt === `host` ? `lan` : `direct`,
      local: lt,
      remote: rt,
      protocol: local?.protocol ?? `?`,
      iceRtt: pair.currentRoundTripTime === void 0 ? null : pair.currentRoundTripTime * 1000,
      relayProtocol: local?.relayProtocol ?? null
    };
  }

  close() {
    if (this.closed) return;
    this.closed = !0;
    clearInterval(this.pingTimer);
    clearTimeout(this.recoverTimer);
    this.abort.abort();
    this.pending.clear();
    this.fastPending.clear();
    this.ctrl.onmessage = null;
    this.input.onmessage = null;
    this.pc.onconnectionstatechange = null;
    this.pc.oniceconnectionstatechange = null;
    try {
      this.ctrl.close();
      this.input.close();
      this.pc.close();
    } catch {}
  }

  get isClosed() {
    return this.closed;
  }
};

export { s as a, r as c, O as i, o as l, y as n, n as o, M as r, i as s, F as t };
