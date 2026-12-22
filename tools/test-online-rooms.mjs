import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

if (!globalThis.document) {
  globalThis.document = {
    createElement: () => ({ relList: { supports: () => true } }),
  };
}

const read = rel => readFileSync(new URL('../' + rel, import.meta.url), 'utf8');

function createFakeChannel() {
  const listeners = new Map();
  return {
    readyState: 'connecting',
    bufferedAmount: 0,
    binaryType: 'blob',
    onmessage: null,
    sent: [],
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    emit(type) {
      for (const fn of [...(listeners.get(type) ?? [])]) fn();
    },
    open() {
      this.readyState = 'open';
      this.emit('open');
    },
    send(data) {
      this.sent.push(data);
    },
    close() {
      this.readyState = 'closed';
    },
  };
}

function installMocks() {
  const origWindow = globalThis.window;
  const origWebSocket = globalThis.WebSocket;
  const origRTC = globalThis.RTCPeerConnection;

  const brokers = new Map();
  const takenIds = new Set();

  class FakeWebSocket {
    static CONNECTING = 0;
    static OPEN = 1;
    static CLOSING = 2;
    static CLOSED = 3;
    constructor(url) {
      const parsed = new URL(url);
      this.id = parsed.searchParams.get('id');
      this.readyState = FakeWebSocket.CONNECTING;
      this.onmessage = null;
      this.onerror = null;
      this.onclose = null;
      queueMicrotask(() => {
        if (this.readyState !== FakeWebSocket.CONNECTING) return;
        if (takenIds.has(this.id) || brokers.has(this.id)) {
          this.readyState = FakeWebSocket.OPEN;
          this.onmessage?.({ data: JSON.stringify({ type: 'ID-TAKEN', payload: { msg: 'ID is taken' } }) });
          this.close(1000);
          return;
        }
        brokers.set(this.id, this);
        this.readyState = FakeWebSocket.OPEN;
        this.onmessage?.({ data: JSON.stringify({ type: 'OPEN' }) });
      });
    }
    send(raw) {
      const msg = JSON.parse(raw);
      if (msg.type === 'HEARTBEAT') return;
      const target = brokers.get(msg.dst);
      if (!target) {
        queueMicrotask(() => {
          if (this.readyState === FakeWebSocket.OPEN) {
            this.onmessage?.({ data: JSON.stringify({ type: 'EXPIRE', src: msg.dst }) });
          }
        });
        return;
      }
      queueMicrotask(() => {
        if (target.readyState === FakeWebSocket.OPEN) {
          target.onmessage?.({ data: JSON.stringify({ ...msg, src: this.id }) });
        }
      });
    }
    close() {
      if (this.readyState === FakeWebSocket.CLOSED) return;
      this.readyState = FakeWebSocket.CLOSED;
      if (brokers.get(this.id) === this) brokers.delete(this.id);
      queueMicrotask(() => this.onclose?.({ code: 1000 }));
    }
  }

  const pcs = [];
  class FakeRTC {
    constructor(cfg) {
      this.cfg = cfg;
      this.iceGatheringState = 'complete';
      this.iceConnectionState = 'new';
      this.connectionState = 'new';
      this.signalingState = 'stable';
      this.localDescription = null;
      this.remoteDescription = null;
      this.channels = {};
      this.onconnectionstatechange = null;
      this.oniceconnectionstatechange = null;
      pcs.push(this);
    }
    createDataChannel(name, opts) {
      const ch = createFakeChannel();
      this.channels[name] = ch;
      ch.opts = opts;
      return ch;
    }
    addEventListener() {}
    removeEventListener() {}
    async createOffer() {
      return { type: 'offer', sdp: 'v=0\r\na=candidate:1 1 udp 1 127.0.0.1 1000 typ host\r\n' };
    }
    async createAnswer() {
      return { type: 'answer', sdp: 'v=0\r\na=candidate:2 1 udp 1 127.0.0.1 2000 typ srflx\r\n' };
    }
    async setLocalDescription(desc) {
      this.localDescription = desc;
      this.signalingState = desc.type === 'offer' ? 'have-local-offer' : 'stable';
    }
    async setRemoteDescription(desc) {
      this.remoteDescription = desc;
      this.signalingState = desc.type === 'offer' ? 'have-remote-offer' : 'stable';
      if (pcs.length >= 2) {
        const hostPc = pcs[0];
        const guestPc = pcs[1];
        if (this === guestPc && hostPc.remoteDescription && guestPc.remoteDescription) {
          queueMicrotask(() => {
            hostPc.channels.ctrl.open();
            hostPc.channels.input.open();
            guestPc.channels.ctrl.open();
            guestPc.channels.input.open();
          });
        }
      }
    }
    setConfiguration(cfg) {
      this.cfg = cfg;
    }
    close() {
      this.connectionState = 'closed';
      this.iceConnectionState = 'closed';
    }
  }

  globalThis.window = globalThis;
  globalThis.WebSocket = FakeWebSocket;
  globalThis.RTCPeerConnection = FakeRTC;
  return {
    brokers,
    takenIds,
    pcs,
    restore() {
      globalThis.window = origWindow;
      globalThis.WebSocket = origWebSocket;
      globalThis.RTCPeerConnection = origRTC;
    },
  };
}

test('chapters are removed while online button and both arenas remain', () => {
  const select = read('src/ui/CharacterSelect.jsx');
  const shell = read('src/GameShell.jsx');
  const howTo = read('src/pages/HowToPlayPage.jsx');
  const files = read('src/engine/files.json');
  const doc = read('src/engine/document.html');
  assert.match(select, /id="online-btn"/);
  assert.doesNotMatch(select, /chapters-btn/);
  assert.match(select, /data-stage="pcce"/);
  assert.match(select, /data-stage="pool"/);
  assert.doesNotMatch(shell, /ChapterSelect/);
  assert.doesNotMatch(howTo, /CHAPTERS/);
  assert.doesNotMatch(files, /campus-story|campus-chapters|rooms-gTsKdpkn/);
  assert.match(files, /rooms-peerjs-v1\.js/);
  assert.match(doc, /rooms-peerjs-v1\.js/);
});

test('room code normalization accepts valid 4-character codes only', async () => {
  const rooms = await import('../public/assets/rooms-peerjs-v1.js');
  assert.equal(rooms.t('ab-23'), 'AB23');
  assert.equal(rooms.t('abcd'), 'ABCD');
  assert.equal(rooms.t('01IL'), null);
  assert.equal(rooms.t('AB'), null);
  assert.equal(rooms.t('ABCDE'), null);
});

test('host and guest exchange WebRTC offer/answer over PeerJS signaling and reject a second guest', async () => {
  const env = installMocks();
  try {
    const { r: Peer } = await import('../public/assets/rooms-peerjs-v1.js');
    const hostAbort = new AbortController();
    const { peer: hostPeer, code, connected } = await Peer.host({ log() {} }, hostAbort.signal);
    assert.match(code, /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/);
    const guestPeer = await Peer.join(code, { log() {} });
    const resolvedHost = await connected;
    assert.equal(resolvedHost, hostPeer);
    assert.equal(guestPeer.role, 'guest');
    assert.equal(hostPeer.role, 'host');
    assert.equal(env.pcs[0].cfg.iceServers.length, 3);
    assert.equal(env.brokers.size, 0);

    // Confirm sid was transmitted to guest for mid-match ICE restart recovery.
    assert.ok(hostPeer.sid);
    const sidMsg = env.pcs[0].channels.ctrl.sent.map(s => JSON.parse(s)).find(m => m.t === 'sid');
    assert.equal(sidMsg?.sid, hostPeer.sid);

    // Room is closed after pairing, so a late/second guest receives a 404.
    await assert.rejects(
      () => Peer.join(code, { log() {} }),
      err => err.status === 404
    );

    hostPeer.close();
    guestPeer.close();
  } finally {
    env.restore();
  }
});

test('aborting host and join cancels signaling sockets cleanly', async () => {
  const env = installMocks();
  try {
    const { r: Peer } = await import('../public/assets/rooms-peerjs-v1.js');
    const hostAbort = new AbortController();
    const { code, connected } = await Peer.host({ log() {} }, hostAbort.signal);
    assert.equal(env.brokers.size, 1);
    hostAbort.abort();
    await assert.rejects(() => connected, /Cancelled/);
    assert.equal(env.brokers.size, 0);

    const joinAbort = new AbortController();
    const joinPromise = Peer.join(code, { log() {} }, joinAbort.signal);
    joinAbort.abort();
    await assert.rejects(() => joinPromise, /Cancelled/);
    assert.equal(env.brokers.size, 0);
  } finally {
    env.restore();
  }
});
