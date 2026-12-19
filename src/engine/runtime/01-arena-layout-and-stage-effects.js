/* Recovered game source. Shared bindings follow files.json order. */
var arenaLabels = {
    pcce: {
      name: "PCCE GOA",
      subtitle: "Campus courtyard · Verna, Goa"
    },
    sansad: {
      name: `SANSAD BHAVAN`,
      subtitle: `Parliament at sunset`
    },
    jantar: {
      name: `JANTAR MANTAR`,
      subtitle: `Protest ground, New Delhi`
    },
    road: {
      name: `DESI SADAK`,
      subtitle: `Gali, thela aur traffic`
    }
  },
  qt = new Xe(),
  Jt = new Xe(),
  Yt = {
    pcce: pcceLight(),
    sansad: {
      skyTop: 1780314,
      skyMid: 15232828,
      skyBottom: 16762739,
      fog: 15310950,
      fogNear: 28,
      fogFar: 75,
      ground: 9071178,
      platformSide: 9190174,
      sunColor: 16766624,
      sunIntensity: 2.6,
      sunPos: [-6, 12, 9],
      hemiSky: 16769728,
      hemiGround: 5913386,
      hemiIntensity: 1.25,
      sunDisc: [-30, 9, -80],
      sunDiscColor: 16773572,
      exposure: 1.05,
      floorRoughness: .62
    },
    jantar: {
      skyTop: 3108804,
      skyMid: 9683690,
      skyBottom: 15916992,
      fog: 14207922,
      fogNear: 35,
      fogFar: 110,
      ground: 6130234,
      platformSide: 11028282,
      sunColor: 16773592,
      sunIntensity: 2.8,
      sunPos: [7, 16, 10],
      hemiSky: 14478335,
      hemiGround: 7033398,
      hemiIntensity: 1.3,
      sunDisc: [45, 38, -90],
      sunDiscColor: 16776168,
      exposure: .95,
      floorRoughness: .9
    },
    road: {
      skyTop: 8364996,
      skyMid: 14206882,
      skyBottom: 15389606,
      fog: 13481100,
      fogNear: 22,
      fogFar: 70,
      ground: 7233873,
      platformSide: 4144442,
      sunColor: 16769712,
      sunIntensity: 2.5,
      sunPos: [-8, 14, 9],
      hemiSky: 15852228,
      hemiGround: 5917240,
      hemiIntensity: 1.3,
      sunDisc: [-40, 30, -90],
      sunDiscColor: 16773320,
      exposure: 1,
      floorRoughness: .95
    }
  };
function Xt(e, t, n) {
  let r = document.createElement(`canvas`);
  r.width = e, r.height = t, n(r.getContext(`2d`));
  let i = new fe(r);
  return i.colorSpace = Le, i.anisotropy = 4, i;
}
function Zt(e, t, n, r, i) {
  e.strokeStyle = i, e.lineWidth = r * .15, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.stroke(), e.lineWidth = Math.max(1, r * .05);
  for (let i = 0; i < 24; i++) {
    let a = i / 24 * Math.PI * 2;
    e.beginPath(), e.moveTo(t, n), e.lineTo(t + Math.cos(a) * r, n + Math.sin(a) * r), e.stroke();
  }
}
function Qt(e, t, n, r) {
  for (let [i, a, o] of [[1, `#e85d04`, 22], [.84, `#f48c06`, 20], [.68, `#faa307`, 18], [.52, `#ffba08`, 16], [.36, `#ffd23f`, 14]]) {
    let s = r * i;
    e.fillStyle = a, e.strokeStyle = `rgba(120,40,0,0.35)`, e.lineWidth = Math.max(1, r * .015);
    for (let r = 0; r < o; r++) {
      let a = r / o * Math.PI * 2 + i * 1.3,
        c = t + Math.cos(a) * s * .62,
        l = n + Math.sin(a) * s * .62;
      e.beginPath(), e.ellipse(c, l, s * .42, s * .2, a, 0, Math.PI * 2), e.fill(), e.stroke();
    }
  }
  e.fillStyle = `#9a6a00`, e.beginPath(), e.arc(t, n, r * .16, 0, Math.PI * 2), e.fill(), e.fillStyle = `#d9a400`;
  for (let i = 0; i < 14; i++) {
    let i = Math.random() * Math.PI * 2,
      a = Math.random() * r * .12;
    e.beginPath(), e.arc(t + Math.cos(i) * a, n + Math.sin(i) * a, r * .025, 0, Math.PI * 2), e.fill();
  }
}
function $t(e, t, n, r) {
  let i = e.createRadialGradient(t - r * .3, n - r * .3, r * .1, t, n, r);
  i.addColorStop(0, `#f3d27a`), i.addColorStop(1, `#a8761f`), e.fillStyle = i, e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fill(), e.strokeStyle = `#6e4a12`, e.lineWidth = 3;
  for (let i of [1, .7]) e.beginPath(), e.arc(t, n, r * i, 0, Math.PI * 2), e.stroke();
  e.fillStyle = `#6e4a12`, e.beginPath();
  for (let i = 0; i < 8; i++) {
    let a = i / 8 * Math.PI * 2 - Math.PI / 2,
      o = i % 2 == 0 ? r * .5 : r * .2;
    e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
  }
  e.closePath(), e.fill();
}
function en() {
  return Xt(1024, 1024, e => {
    for (let t = 0; t < 8; t++) for (let n = 0; n < 8; n++) {
      let r = (n + t) % 2 == 0;
      e.fillStyle = r ? `#e9dcc3` : `#b8805a`, e.fillRect(n * 128, t * 128, 128, 128);
      for (let i = 0; i < 6; i++) e.strokeStyle = r ? `rgba(150,130,110,0.18)` : `rgba(255,230,200,0.12)`, e.lineWidth = 1 + Math.random() * 2, e.beginPath(), e.moveTo(n * 128 + Math.random() * 128, t * 128), e.bezierCurveTo(n * 128 + Math.random() * 128, t * 128 + 40, n * 128 + Math.random() * 128, t * 128 + 90, n * 128 + Math.random() * 128, t * 128 + 128), e.stroke();
    }
    let t = [`#ff9933`, `#ffffff`, `#138808`, `#e0218a`, `#ffd23f`, `#1a4fd6`];
    for (let n = 6; n >= 1; n--) {
      e.fillStyle = t[n % t.length], e.beginPath();
      let r = 8 + n * 2;
      for (let t = 0; t <= r * 2; t++) {
        let i = t / (r * 2) * Math.PI * 2,
          a = n * 46 + (t % 2 == 0 ? 14 : -6),
          o = 512 + Math.cos(i) * a,
          s = 512 + Math.sin(i) * a;
        t === 0 ? e.moveTo(o, s) : e.lineTo(o, s);
      }
      e.fill();
    }
    Qt(e, 512, 512, 70);
  });
}
function tn() {
  return Xt(1024, 1024, e => {
    let t = [`#c4614f`, `#b9584a`, `#cc6a55`, `#bf5d4b`];
    for (let n = 0; n < 8; n++) for (let r = 0; r < 8; r++) {
      e.fillStyle = t[(r * 3 + n * 5) % t.length], e.fillRect(r * 128, n * 128, 128, 128);
      for (let t = 0; t < 90; t++) e.fillStyle = Math.random() < .5 ? `rgba(90,30,20,0.18)` : `rgba(255,220,200,0.14)`, e.fillRect(r * 128 + Math.random() * 128, n * 128 + Math.random() * 128, 2 + Math.random() * 3, 2 + Math.random() * 3);
    }
    e.strokeStyle = `#efe6d6`, e.lineWidth = 6;
    for (let t = 0; t <= 8; t++) e.beginPath(), e.moveTo(t * 128, 0), e.lineTo(t * 128, 1024), e.moveTo(0, t * 128), e.lineTo(1024, t * 128), e.stroke();
    e.fillStyle = `#d8c9ad`, e.beginPath(), e.arc(512, 512, 330, 0, Math.PI * 2), e.fill(), e.strokeStyle = `#a94a3c`;
    for (let t of [330, 300, 220, 140, 70]) e.lineWidth = t === 330 ? 10 : 4, e.beginPath(), e.arc(512, 512, t, 0, Math.PI * 2), e.stroke();
    for (let t = 0; t < 48; t++) {
      let n = t / 48 * Math.PI * 2;
      e.lineWidth = t % 4 == 0 ? 5 : 2, e.beginPath(), e.moveTo(512 + Math.cos(n) * (t % 4 == 0 ? 70 : 220), 512 + Math.sin(n) * (t % 4 == 0 ? 70 : 220)), e.lineTo(512 + Math.cos(n) * 300, 512 + Math.sin(n) * 300), e.stroke();
    }
    e.fillStyle = `#a94a3c`, e.font = `bold 30px serif`, e.textAlign = `center`, e.textBaseline = `middle`;
    for (let t = 0; t < 12; t++) {
      let n = t / 12 * Math.PI * 2 - Math.PI / 2;
      e.fillText(String((t + 5) % 12 + 1), 512 + Math.cos(n) * 315, 512 + Math.sin(n) * 315 + 1);
    }
    $t(e, 512, 512, 52);
  });
}
function nn() {
  return new ye({
    side: 1,
    depthWrite: !1,
    uniforms: {
      top: {
        value: new Xe()
      },
      mid: {
        value: new Xe()
      },
      bottom: {
        value: new Xe()
      }
    },
    vertexShader: `varying vec3 vPos; void main(){ vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vPos;
      void main(){ float h = vPos.y; vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.6, h)) : mix(bottom, mid, smoothstep(-0.05, 0.12, h));
      gl_FragColor = vec4(c, 1.0); }`
  });
}
function rn() {
  return Xt(192, 128, e => {
    e.fillStyle = `#ff9933`, e.fillRect(0, 0, 192, 43), e.fillStyle = `#ffffff`, e.fillRect(0, 43, 192, 42), e.fillStyle = `#138808`, e.fillRect(0, 85, 192, 43), Zt(e, 96, 64, 17, `#000080`);
  });
}
function an(e, t, n) {
  return Xt(256, 160, r => {
    r.fillStyle = t, r.fillRect(0, 0, 256, 160), r.strokeStyle = n, r.lineWidth = 8, r.strokeRect(6, 6, 244, 148), r.fillStyle = n, r.font = `bold 54px Impact, sans-serif`, r.textAlign = `center`, r.textBaseline = `middle`, r.fillText(e, 128, 84, 230);
  });
}
var on = [{
    pool: `neutral`,
    text: `VOTE!`,
    bg: `#ffffff`,
    fg: `#c0392b`
  }, {
    pool: `neutral`,
    text: `JAI HIND`,
    bg: `#ffd23f`,
    fg: `#1a237e`
  }, {
    pool: `neutral`,
    text: `SUNO!`,
    bg: `#ff9933`,
    fg: `#ffffff`
  }, {
    pool: `neutral`,
    text: `BADLAV`,
    bg: `#138808`,
    fg: `#ffffff`
  }, {
    pool: `modi`,
    text: `BHASHAN JAARI`,
    bg: `#ff9933`,
    fg: `#ffffff`
  }, {
    pool: `modi`,
    text: `VAADA PAKKA`,
    bg: `#ffffff`,
    fg: `#e06a00`
  }, {
    pool: `modi`,
    text: `MITRA! MITRA!`,
    bg: `#e06a00`,
    fg: `#fff3c0`
  }, {
    pool: `rahul`,
    text: `CHALTE RAHO`,
    bg: `#1f6fe0`,
    fg: `#ffffff`
  }, {
    pool: `rahul`,
    text: `YATRA JAARI`,
    bg: `#ffffff`,
    fg: `#1f6fe0`
  }, {
    pool: `rahul`,
    text: `YATRA! YATRA!`,
    bg: `#0d3f8f`,
    fg: `#bfe3ff`
  }, {
    pool: `didi`,
    text: `DHARNA HOBE`,
    bg: `#22b35e`,
    fg: `#ffffff`
  }, {
    pool: `didi`,
    text: `DHARNA JAARI`,
    bg: `#ffffff`,
    fg: `#1a8a48`
  }, {
    pool: `didi`,
    text: `DEEDEE! DEEDEE!`,
    bg: `#0f6b37`,
    fg: `#d8ffe6`
  }, {
    pool: `trump`,
    text: `TAAU! TAAU!`,
    bg: `#c8102e`,
    fg: `#ffffff`
  }, {
    pool: `trump`,
    text: `TARIFF KING`,
    bg: `#ffffff`,
    fg: `#c8102e`
  }, {
    pool: `trump`,
    text: `NAMASTE TAAU`,
    bg: `#0a3161`,
    fg: `#ffffff`
  }, {
    pool: `yogi`,
    text: `DOZER DADA`,
    bg: `#f05a00`,
    fg: `#ffffff`
  }, {
    pool: `yogi`,
    text: `SITE CLEAR`,
    bg: `#ffffff`,
    fg: `#d84c00`
  }, {
    pool: `yogi`,
    text: `DADA! DADA!`,
    bg: `#a83a00`,
    fg: `#ffe2c4`
  }, {
    pool: `nitin`,
    text: `TOLL MAN`,
    bg: `#ff9a1f`,
    fg: `#ffffff`
  }, {
    pool: `nitin`,
    text: `HIGHWAY MAN`,
    bg: `#ffffff`,
    fg: `#0f7a3a`
  }, {
    pool: `nitin`,
    text: `TOLL! TOLL!`,
    bg: `#0f7a3a`,
    fg: `#ffffff`
  }, {
    pool: `ravi`,
    text: `SUTTI BABU`,
    bg: `#8b5cf6`,
    fg: `#ffffff`
  }, {
    pool: `ravi`,
    text: `SUPERSTAR!`,
    bg: `#ffffff`,
    fg: `#6d28d9`
  }, {
    pool: `ravi`,
    text: `MEME KING`,
    bg: `#1f2a4a`,
    fg: `#ffd23f`
  }, {
    pool: `lalu`,
    text: `RAIL RAJA`,
    bg: `#16a34a`,
    fg: `#ffffff`
  }, {
    pool: `lalu`,
    text: `KULHAD CHAI`,
    bg: `#ffd21f`,
    fg: `#5a2a0a`
  }, {
    pool: `lalu`,
    text: `SUPERFAST!`,
    bg: `#7a1010`,
    fg: `#ffd23f`
  }, {
    pool: `mbapu`,
    text: `SHANTI`,
    bg: `#ffd700`,
    fg: `#1a1000`
  }, {
    pool: `mbapu`,
    text: `SABAR RAKHO`,
    bg: `#ffffff`,
    fg: `#b8860b`
  }, {
    pool: `mbapu`,
    text: `MBAPU! MBAPU!`,
    bg: `#b8860b`,
    fg: `#ffffff`
  }, {
    pool: `amit`,
    text: `GHAR MANTRI`,
    bg: `#1e2a4a`,
    fg: `#ffffff`
  }, {
    pool: `amit`,
    text: `SHAH-MAAT!`,
    bg: `#ffffff`,
    fg: `#1e2a4a`
  }, {
    pool: `amit`,
    text: `HAR BOOTH`,
    bg: `#d4a017`,
    fg: `#1e2a4a`
  }, {
    pool: `dhruv`,
    text: `FACT BHAI`,
    bg: `#22d3ee`,
    fg: `#0b1424`
  }, {
    pool: `dhruv`,
    text: `DOSTON!`,
    bg: `#ffffff`,
    fg: `#0e7490`
  }, {
    pool: `dhruv`,
    text: `FACT CHECK`,
    bg: `#0b1424`,
    fg: `#22d3ee`
  }, {
    pool: `akhilesh`,
    text: `CYCLE BHAIYA`,
    bg: `#ef4444`,
    fg: `#ffffff`
  }, {
    pool: `akhilesh`,
    text: `PEDAL MAARO!`,
    bg: `#ffffff`,
    fg: `#b91c1c`
  }, {
    pool: `akhilesh`,
    text: `RALLY ON`,
    bg: `#111827`,
    fg: `#ef4444`
  }, {
    pool: `vijay`,
    text: `MASS ANNA`,
    bg: `#facc15`,
    fg: `#1a1206`
  }, {
    pool: `vijay`,
    text: `HOUSEFULL`,
    bg: `#111111`,
    fg: `#facc15`
  }, {
    pool: `vijay`,
    text: `FIRST SHOW`,
    bg: `#ffffff`,
    fg: `#a16207`
  }, {
    pool: `amitabh`,
    text: `CROREPATI CHACHA`,
    bg: `#d4a72c`,
    fg: `#1b1d24`
  }, {
    pool: `amitabh`,
    text: `HOT SEAT`,
    bg: `#1b1d24`,
    fg: `#d4a72c`
  }, {
    pool: `amitabh`,
    text: `JACKPOT!`,
    bg: `#ffffff`,
    fg: `#8a6a12`
  }, {
    pool: `samay`,
    text: `CHECKMATE KID`,
    bg: `#a855f7`,
    fg: `#ffffff`
  }, {
    pool: `samay`,
    text: `GG!`,
    bg: `#111827`,
    fg: `#c084fc`
  }, {
    pool: `samay`,
    text: `TERA MOVE`,
    bg: `#ffffff`,
    fg: `#7e22ce`
  }],
  sn = .45,
  cn = 5,
  ln = N ? 300 : 420,
  un = N ? 1 / 30 - .004 : 0;
function dn(e, t, n) {
  if (N) return M(e, 1.5, .75);
  let r = new c(e, t, n, 2);
  return r.userData.keepLight = !0, r;
}
function fn(e) {
  if (!N) return new E(e);
  let {
    roughness: t,
    metalness: n,
    ...r
  } = e;
  return new y(r);
}
var pn = class {
    constructor(e, t) {
      k(this, `scene`, void 0), k(this, `renderer`, void 0), k(this, `group`, new x()), k(this, `themeGroups`, {
        pcce: new x(),
        sansad: new x(),
        jantar: new x(),
        road: new x()
      }), k(this, `flags`, []), k(this, `crowd`, void 0), k(this, `crowdHeads`, void 0), k(this, `crowdData`, []), k(this, `crowdHeights`, void 0), k(this, `placardMeshes`, []), k(this, `holders`, []), k(this, `boredFans`, []), k(this, `phones`, void 0), k(this, `samosas`, void 0), k(this, `flashes`, []), k(this, `leader`, null), k(this, `trailing`, null), k(this, `leadIntensity`, 0), k(this, `boredom`, 0), k(this, `crowdClock`, 0), k(this, `dummy`, new v()), k(this, `sky`, nn()), k(this, `sunDisc`, void 0), k(this, `groundMat`, new E({
        roughness: 1
      })), k(this, `floorMat`, new E({
        roughness: .45,
        metalness: .05
      })), k(this, `platformSideMat`, new E({
        roughness: .8
      })), k(this, `floorTextures`, void 0), k(this, `sun`, void 0), k(this, `hemi`, void 0), k(this, `excitement`, 0), k(this, `mood`, 0), k(this, `reflectRT`, null), k(this, `look`, null), k(this, `lookK`, 0), k(this, `stage`, `sansad`), this.scene = e, this.renderer = t, e.add(this.group), e.fog = new ee(16777215, 30, 80), this.group.add(this.themeGroups.pcce, this.themeGroups.sansad, this.themeGroups.jantar, this.themeGroups.road), this.group.add(new C(new w(140, 32, 16), this.sky)), this.sunDisc = new C(new ge(4, 32), new h({
        color: 16777215,
        fog: !1
      })), this.group.add(this.sunDisc), this.hemi = new ne(16777215, 4473924, 1), this.group.add(this.hemi), this.sun = new p(16777215, 2.6), this.sun.castShadow = !0;
      let n = N ? 1024 : 2048;
      this.sun.shadow.mapSize.set(n, n);
      let r = this.sun.shadow.camera;
      r.left = -11, r.right = 11, r.top = 8, r.bottom = -6, r.near = 1, r.far = 45, this.sun.shadow.bias = -4e-4, this.sun.shadow.normalBias = .02, this.group.add(this.sun);
      let i = new p(9417983, 1.1);
      i.position.set(4, 6, -10), this.group.add(i);
      let a = new C(new ge(130, 48), this.groundMat);
      a.rotation.x = -Math.PI / 2, a.position.y = -.31, a.receiveShadow = !0, this.group.add(a), this.floorTextures = {
        pcce: pccePaving(),
        sansad: en(),
        jantar: tn(),
        road: zt(Xt)
      };
      for (let e of Object.values(this.floorTextures)) t?.initTexture(e);
      let o = j * 2 + 2.5,
        s = this.platformSideMat,
        c = new C(new T(o, .3, 8), [s, s, this.floorMat, s, s, s]);
      c.position.y = -.15, c.receiveShadow = !0, this.group.add(c);
      let l = new _(new w(.07, 8, 6), fn({
          color: 16747546,
          roughness: .9
        }), 240),
        u = 0;
      for (let e = 0; e < 120; e++) {
        let t = -o / 2 + e / 119 * o;
        for (let n of [4.02, -4.02]) this.dummy.position.set(t, -.08 - Math.abs(Math.sin(e * .5)) * .08, n), this.dummy.updateMatrix(), l.setMatrixAt(u, this.dummy.matrix), l.setColorAt(u, new Xe(e % 3 == 0 ? 16765466 : 16742928)), u++;
      }
      this.flowerTrim = l, this.group.add(l), pcceCampus(this.themeGroups.pcce), this.buildSansad(this.themeGroups.sansad), this.buildJantarMantar(this.themeGroups.jantar), Gt(this.themeGroups.road);
      let d = ln;
      this.crowd = new _(new Je(.22, .5, 4, 8), fn({
        roughness: .9
      }), d), this.crowdHeads = new _(new w(.16, 10, 8), fn({
        roughness: .8
      }), d);
      let f = [16750899, 16777215, 1280008, 3054591, 14688650, 16765503, 11022898, 7031766],
        m = [9263675, 11565650, 13210736, 7226668];
      for (let e = 0; e < d; e++) {
        let t = e % 5,
          n = Math.floor(e / 5) / (d / 5),
          r = n < .5 ? -1 : 1,
          i = n % .5 * 2,
          a = r * (8.5 + t * .9) + (Math.random() - .5) * .3,
          o = 3.5 - i * 11 + (Math.random() - .5) * .4;
        this.crowdData.push({
          x: a,
          z: o,
          y: t * .45,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI
        }), this.crowd.setColorAt(e, new Xe(f[e % f.length])), this.crowdHeads.setColorAt(e, new Xe(m[e % m.length]));
      }
      this.crowdHeights = new Float32Array(d), this.crowd.frustumCulled = !1, this.crowdHeads.frustumCulled = !1, this.group.add(this.crowd, this.crowdHeads);
      for (let e = 0; e < 5; e++) for (let t of [-1, 1]) {
        let n = new C(new T(.9, .45, 12), fn({
          color: 8154204,
          roughness: 1
        }));
        n.position.set(t * (8.5 + e * .9), e * .45 - .3, -2), n.receiveShadow = !0, this.group.add(n);
      }
      this.buildPlacards(this.group, d), this.buildBoredFans(d);
      for (let e = 0; e < 14; e++) {
        let e = M(0xede3d5, .64, 0);
        e.visible = !1, this.group.add(e), this.flashes.push({
          s: e,
          life: 0
        });
      }
      this.flagGroup = new x();
      this.group.add(this.flagGroup);
      let g = rn();
      for (let [e, t] of [[-8, -5], [8, -5], [-5, -8], [5, -8], [-10.5, 3.5], [10.5, 3.5]]) {
        let n = new C(new D(.05, .06, 6, 8), new E({
          color: 14540253,
          metalness: .6,
          roughness: .3
        }));
        n.position.set(e, 2.7, t), n.castShadow = !0, this.flagGroup.add(n);
        let r = new S(1.8, 1.2, 16, 8);
        r.translate(.9, 0, 0);
        let i = new C(r, new E({
          map: g,
          side: 2,
          roughness: .8
        }));
        i.position.set(e + .05, 5, t), this.flagGroup.add(i), this.flags.push({
          mesh: i,
          base: Float32Array.from(r.attributes.position.array),
          phase: Math.random() * 6
        });
      }
      N && (this.sun.shadow.camera.layers.set(cn), this.group.traverse(e => {
        e.castShadow && e.layers.enable(cn);
      }), t && (t.shadowMap.autoUpdate = !1)), this.setStage("pcce");
    }
    theme(e) {
      return Yt[e];
    }
    setStage() {
      const e = LOCAL_STAGE;
      this.reflectRT?.dispose(), this.reflectRT = null, this.stage = e, this.flowerTrim.visible = this.flagGroup.visible = e !== "pcce", N && this.renderer && (this.renderer.shadowMap.needsUpdate = !0);
      let t = this.theme(e);
      for (let t of Object.keys(this.themeGroups)) this.themeGroups[t].visible = t === e;
      let n = this.scene.fog;
      n.near = t.fogNear, n.far = t.fogFar, this.groundMat.color.set(t.ground), this.platformSideMat.color.set(t.platformSide), this.floorMat.map = this.floorTextures[e], this.floorMat.roughness = t.floorRoughness, this.floorMat.needsUpdate = !0, this.sun.position.set(...t.sunPos), this.sunDisc.position.set(...t.sunDisc), this.sunDisc.lookAt(0, 0, 0), this.setMood(this.mood);
    }
    buildSansad(e) {
      let t = new E({
          color: 14264186,
          roughness: .85
        }),
        n = new E({
          color: 11763287,
          roughness: .9
        }),
        r = new x();
      r.position.set(0, -.3, -34), e.add(r);
      let i = new C(new D(15.8, 16.2, 1.2, 64), n);
      i.position.y = .6, r.add(i);
      let a = new C(new D(13.8, 13.8, 7.5, 64), n);
      a.position.y = 4.4, r.add(a);
      let o = new _(new D(.28, .32, 5.2, 10), t, 144),
        s = new v();
      for (let e = 0; e < 144; e++) {
        let t = e / 144 * Math.PI * 2;
        s.position.set(Math.cos(t) * 15, 3.8, Math.sin(t) * 15), s.updateMatrix(), o.setMatrixAt(e, s.matrix);
      }
      r.add(o);
      let c = new C(new D(15.6, 15.6, .6, 64), t);
      c.position.y = 6.6, r.add(c);
      let l = new C(new D(13, 13.4, 2.2, 64), t);
      l.position.y = 8, r.add(l);
      let u = new C(new w(5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), n);
      u.position.y = 9.1, u.scale.y = .45, r.add(u);
      let d = new C(new D(.08, .08, 4, 6), t);
      d.position.y = 12.5, r.add(d);
      let f = new E({
          color: 13208674,
          roughness: .9
        }),
        p = new x();
      p.position.set(24, -.3, -46), p.rotation.y = -.4, e.add(p);
      for (let e of [-1, 1]) {
        let t = new C(new T(3, 14, 3), f);
        t.position.set(e * 4, 7, 0), p.add(t);
      }
      let m = new C(new T(11.5, 4, 3.2), f);
      m.position.y = 15.5, p.add(m);
      let h = new C(new pe(2.5, .6, 8, 24, Math.PI), f);
      h.position.y = 11.5, p.add(h);
      let g = new C(new D(1.6, 2.2, 1.5, 24), f);
      g.position.y = 18.2, p.add(g);
      let y = new E({
          color: 15259320,
          roughness: .6
        }),
        b = new E({
          color: 13936192,
          roughness: .35,
          metalness: .7
        });
      for (let t of [-j - 1.6, j + 1.6]) {
        let n = -3.2,
          r = new C(new D(.28, .36, 6, 16), y);
        r.position.set(t, 3, n), r.castShadow = !0, e.add(r);
        let i = new C(new D(.5, .3, .6, 16), b);
        i.position.set(t, 6.3, n), e.add(i);
        for (let r = 0; r < 4; r++) {
          let i = new C(new w(.22, 10, 8), b),
            a = r / 4 * Math.PI * 2;
          i.position.set(t + Math.cos(a) * .25, 6.8, n + Math.sin(a) * .25), e.add(i);
        }
        let a = dn(16756832, 6, 9);
        a.position.set(t, 6.8, -2.6), e.add(a);
      }
    }
    buildJantarMantar(e) {
      let t = new E({
          color: 12867391,
          roughness: .85
        }),
        n = new E({
          color: 13658703,
          roughness: .85
        }),
        r = new E({
          color: 15854560,
          roughness: .7
        }),
        i = new E({
          color: 15392712,
          roughness: .8,
          side: 2
        }),
        a = 4.6,
        o = Math.atan2(13, 24),
        s = new x();
      s.position.set(0, -.3, -26), s.rotation.y = Math.PI / 2, e.add(s);
      let c = new Ne();
      c.moveTo(0, 0), c.lineTo(24, 0), c.lineTo(24, 13), c.lineTo(0, 0);
      let u = new l(c, {
        depth: a,
        bevelEnabled: !1
      });
      u.translate(0, 0, -4.6 / 2);
      let d = new C(u, t);
      d.castShadow = !0, d.receiveShadow = !0, s.add(d);
      let f = new _(new T(24 / 46, 13 / 46, 2.4), r, 46);
      for (let e = 0; e < 46; e++) this.dummy.position.set((e + .5) * (24 / 46), (e + .5) * (13 / 46) + .02, 0), this.dummy.rotation.set(0, 0, 0), this.dummy.scale.set(1, 1, 1), this.dummy.updateMatrix(), f.setMatrixAt(e, this.dummy.matrix);
      s.add(f);
      let p = Math.hypot(24, 13);
      for (let e of [1, -1]) {
        let t = new C(new T(p, .35, .3), r);
        t.position.set(12, 6.75, e * (a / 2 - .15)), t.rotation.z = o, s.add(t);
      }
      let m = new x();
      m.position.set(22.4, 13, 0), s.add(m);
      for (let [e, t] of [[-1, -1.6], [1, -1.6], [-1, 1.6], [1, 1.6]]) {
        let r = new C(new T(.35, 2.2, .35), n);
        r.position.set(e, 1.1, t), m.add(r);
      }
      let h = new C(new T(2.8, .35, 4), r);
      h.position.y = 2.3, m.add(h);
      let g = new C(new w(1.3, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), r);
      g.position.y = 2.45, m.add(g);
      let v = 6.2,
        y = new Ne();
      for (let e = 0; e <= 24; e++) {
        let t = -Math.PI / 2 + e / 24 * (Math.PI / 2),
          n = [Math.cos(t) * 7.1000000000000005, Math.sin(t) * 7.1000000000000005];
        e === 0 ? y.moveTo(n[0], n[1]) : y.lineTo(n[0], n[1]);
      }
      for (let e = 24; e >= 0; e--) {
        let t = -Math.PI / 2 + e / 24 * (Math.PI / 2);
        y.lineTo(Math.cos(t) * v, Math.sin(t) * v);
      }
      let b = new l(y, {
        depth: 3.2,
        bevelEnabled: !1,
        curveSegments: 24
      });
      b.translate(0, 0, -1.6);
      let ee = new O(Math.cos(o), Math.sin(o), 0),
        te = new O(-Math.sin(o), Math.cos(o), 0);
      for (let e of [1, -1]) {
        let t = new O(24 * .4, 5.2, a / 2 * e),
          i = new C(b, [n, r]),
          o = new O(0, 0, e),
          c = ee.clone().multiplyScalar(e);
        i.matrixAutoUpdate = !1, i.matrix.makeBasis(o, te, c).setPosition(t), i.castShadow = !0, s.add(i);
      }
      for (let a of [-1, 1]) {
        let o = new x();
        o.position.set(a * 19, -.3, -18), e.add(o);
        let s = 4.6,
          c = new C(new D(s, 4.8999999999999995, .6, 40), i);
        c.position.y = .3, o.add(c);
        for (let e = 0; e < 12; e++) {
          let n = e / 12 * Math.PI * 2,
            r = new C(new T(.9, 6.2, .9), t);
          r.position.set(Math.cos(n) * s, 3.4, Math.sin(n) * s), r.rotation.y = -n, r.castShadow = !0, o.add(r);
        }
        for (let e of [3.2, 6.4]) {
          let t = new C(new D(5.1, 5.1, e > 5 ? .6 : .4, 40, 1, !0), e > 5 ? r : n);
          t.material.side = 2, t.position.y = e, o.add(t);
        }
        let l = new C(new D(.35, .45, 6.4, 16), r);
        l.position.y = 3.5, o.add(l);
      }
      for (let n of [-1, 1]) {
        let a = new x();
        a.position.set(n * 6.5, -.3, -12.5), e.add(a);
        let o = new C(new w(2.6, 36, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), i);
        o.position.y = .9, a.add(o);
        let s = new C(new D(2.85, 2.95, 1, 40, 1, !0), t);
        s.material.side = 2, s.position.y = .5, a.add(s);
        let c = new C(new pe(2.85, .13, 8, 48), r);
        c.rotation.x = Math.PI / 2, c.position.y = 1, a.add(c);
        for (let e of [0, Math.PI / 2]) {
          let t = new C(new D(.025, .025, 5.7, 6), r);
          t.rotation.z = Math.PI / 2, t.rotation.y = e, t.position.y = 1.15, a.add(t);
        }
        let l = new C(new pe(.22, .04, 6, 16), r);
        l.rotation.x = Math.PI / 2, l.position.y = 1.15, a.add(l);
      }
      let ne = new E({
          color: 12081990,
          roughness: .95
        }),
        S = new C(new T(90, 1.4, .5), ne);
      S.position.set(0, .4, -52), e.add(S);
      let re = new E({
          color: 5913894,
          roughness: 1
        }),
        ie = [4160046, 4950580, 3500840].map(e => new E({
          color: e,
          roughness: .95
        })),
        ae = [];
      for (let e = 0; e < 22; e++) {
        let e = (Math.random() - .5) * 100,
          t = -30 - Math.random() * 20;
        Math.abs(e) < 9 || ae.push([e, t]);
      }
      for (let e of [-1, 1]) for (let t of [-6, -11, 2]) ae.push([e * (27 + Math.random() * 6), t]);
      for (let [t, n] of ae) {
        let r = 2.5 + Math.random() * 2,
          i = new C(new D(.2, .3, r, 8), re);
        i.position.set(t, r / 2 - .3, n), e.add(i);
        let a = ie[Math.floor(Math.random() * ie.length)];
        for (let i = 0; i < 3; i++) {
          let i = new C(new w(1.4 + Math.random() * .8, 12, 10), a);
          i.position.set(t + (Math.random() - .5) * 1.6, r + Math.random() * 1.2 - .3, n + (Math.random() - .5) * 1.6), e.add(i);
        }
      }
      let oe = new E({
        color: 12563877,
        roughness: 1
      });
      for (let t = 0; t < 40; t++) {
        let n = 4 + Math.random() * 8,
          r = 6 + Math.random() * 22,
          i = new C(new T(n, r, 5), oe);
        i.position.set(-100 + t * 5 + Math.random() * 3, r / 2 - .3, -80 - Math.random() * 15), e.add(i);
      }
      let se = Xt(512, 160, e => {
          e.fillStyle = `#7a2a1e`, e.fillRect(0, 0, 512, 160), e.strokeStyle = `#f1ebe0`, e.lineWidth = 8, e.strokeRect(8, 8, 496, 144), e.fillStyle = `#f7efe0`, e.textAlign = `center`, e.textBaseline = `middle`, e.font = `bold 64px Georgia, serif`, e.fillText(`JANTAR MANTAR`, 256, 62), e.font = `36px sans-serif`, e.fillText(`जंतर मंतर · NEW DELHI`, 256, 120);
        }),
        ce = new C(new T(5.2, 1.6, .2), [ne, ne, ne, ne, new E({
          map: se,
          roughness: .7
        }), ne]);
      ce.position.set(0, 1.25, -21), e.add(ce);
      for (let t of [-1, 1]) {
        let n = new C(new T(.15, 1, .15), ne);
        n.position.set(t * 2.2, .2, -21), e.add(n);
      }
      for (let n of [-j - 1.6, j + 1.6]) {
        let i = -3.2,
          a = new C(new T(.7, 5.6, .7), t);
        a.position.set(n, 2.8, i), a.castShadow = !0, e.add(a);
        let o = new C(new T(1.2, .3, 1.2), r);
        o.position.set(n, 5.75, i), e.add(o);
        let s = new C(new w(.55, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), r);
        s.position.set(n, 5.9, i), e.add(s);
        let c = dn(16767392, 4, 8);
        c.position.set(n, 5.3, -2.6), e.add(c);
      }
    }
    buildPlacards(e, t) {
      let n = [];
      for (let e = 3; e < t; e += 6) n.push(e);
      let r = new S(.8, .5);
      r.translate(0, .95, 0);
      for (let t of on) {
        let i = new _(r, fn({
          map: an(t.text, t.bg, t.fg),
          side: 2,
          roughness: .8
        }), n.length);
        i.frustumCulled = !1, e.add(i), this.placardMeshes.push(i);
      }
      n.forEach((e, t) => {
        let n = t,
          r = this.sloganFor(`neutral`, n);
        this.holders.push({
          ci: e,
          u: Math.random(),
          slot: n,
          cur: r,
          next: r,
          delay: -1,
          flip: 0
        });
      });
    }
    sloganFor(e, t) {
      let n = [];
      return on.forEach((t, r) => {
        t.pool === e && n.push(r);
      }), n.length ? n[t % n.length] : 0;
    }
    buildBoredFans(e) {
      for (let t = 1; t < e; t += 4) t % 6 != 3 && this.boredFans.push({
        ci: t,
        kind: this.boredFans.length % 2 == 0 ? `selfie` : `samosa`,
        phase: Math.random() * 6
      });
      let t = this.boredFans.length;
      this.phones = new _(new T(.07, .13, .015), fn({
        color: 1118481,
        roughness: .3,
        emissive: 3832789,
        emissiveIntensity: .4
      }), t), this.samosas = new _(new ie(.07, .11, 3), fn({
        color: 14263361,
        roughness: .7
      }), t);
      for (let e of [this.phones, this.samosas]) e.frustumCulled = !1, this.group.add(e);
    }
    setLeader(e, t, n = null) {
      this.leader = e, this.trailing = n, this.leadIntensity = Math.max(0, Math.min(1, t));
    }
    setBoredom(e) {
      this.boredom = Math.max(0, Math.min(1, e));
    }
    paparazzi(e) {
      for (let t = 0; t < e; t++) {
        let e = this.flashes.find(e => e.life <= 0);
        if (!e) return;
        let n = this.crowdData[Math.floor(Math.random() * this.crowdData.length)];
        e.s.position.set(n.x, this.crowdHeights[this.crowdData.indexOf(n)] + .9, n.z), e.life = .055 + Math.random() * .10 + t * .006;
      }
    }
    targetSlogan(e) {
      return this.leader ? e.u < .2 + .7 * this.leadIntensity ? this.sloganFor(this.leader, e.slot) : e.u > .93 && this.trailing ? this.sloganFor(this.trailing, e.slot) : this.sloganFor(`neutral`, e.slot) : this.sloganFor(`neutral`, e.slot);
    }
    updatePlacards(e, t) {
      let n = this.crowdHeights,
        r = new se().makeScale(0, 0, 0);
      for (let i = 0; i < this.holders.length; i++) {
        let a = this.holders[i],
          o = this.targetSlogan(a);
        a.flip <= 0 && a.cur !== o && (a.delay < 0 && (a.delay = Math.random() * 1.2), a.delay -= t, a.delay <= 0 && (a.next = o, a.flip = sn, a.delay = -1));
        let s = 1;
        if (a.flip > 0) {
          a.flip -= t;
          let e = 1 - a.flip / sn;
          e >= .5 && a.cur !== a.next && (a.cur = a.next), s = Math.max(.02, Math.abs(Math.cos(e * Math.PI)));
        }
        let c = this.crowdData[a.ci],
          l = on[a.cur].pool !== `neutral`,
          u = (l ? .3 : .12) * (1 - this.boredom * .8);
        this.dummy.position.set(c.x, n[a.ci] + .3 + (l ? Math.max(0, Math.sin(e * 7 + c.phase)) * .12 : 0), c.z), this.dummy.rotation.set(0, (c.x < 0 ? 1 : -1) * .9 + Math.sin(e * 3 + c.phase) * .15, Math.sin(e * 4 + c.phase) * u), this.dummy.scale.set(s, 1, 1), this.dummy.updateMatrix();
        for (let e = 0; e < this.placardMeshes.length; e++) this.placardMeshes[e].setMatrixAt(i, e === a.cur ? this.dummy.matrix : r);
      }
      for (let e of this.placardMeshes) e.instanceMatrix.needsUpdate = !0;
      this.dummy.scale.set(1, 1, 1);
    }
    updateBored(e, t) {
      let n = this.boredom,
        r = new se().makeScale(0, 0, 0);
      this.boredFans.forEach((i, a) => {
        let o = this.crowdData[i.ci],
          s = this.crowdHeights[i.ci] + .58,
          c = o.x < 0 ? 1 : -1;
        if (n <= .02) this.phones.setMatrixAt(a, r), this.samosas.setMatrixAt(a, r);else if (i.kind === `selfie`) {
          if (this.dummy.position.set(o.x - c * .32, s + .18, o.z), this.dummy.rotation.set(.25, c > 0 ? -Math.PI / 2 : Math.PI / 2, Math.sin(e * 2 + i.phase) * .1), this.dummy.scale.setScalar(n), this.dummy.updateMatrix(), this.phones.setMatrixAt(a, this.dummy.matrix), this.samosas.setMatrixAt(a, r), n > .6 && Math.random() < t * .25) {
            let e = this.flashes.find(e => e.life <= 0);
            e && (e.s.position.copy(this.dummy.position), e.life = .12);
          }
        } else {
          let t = (Math.sin(e * 3 + i.phase) * .5 + .5) * .12;
          this.dummy.position.set(o.x + c * (.2 - t * .6), s - .12 + t * .5, o.z), this.dummy.rotation.set(Math.PI, 0, .4), this.dummy.scale.setScalar(n), this.dummy.updateMatrix(), this.samosas.setMatrixAt(a, this.dummy.matrix), this.phones.setMatrixAt(a, r);
        }
      }), this.phones.instanceMatrix.needsUpdate = !0, this.samosas.instanceMatrix.needsUpdate = !0, this.dummy.scale.set(1, 1, 1);
    }
    updateFlashes(e) {
      for (let t of this.flashes) {
        if (t.life <= 0) {
          t.s.visible = !1;
          continue;
        }
        t.life -= e, t.s.visible = !0;
        let n = Math.max(0, Math.min(1, t.life / .1));
        t.s.material.opacity = n * .28, t.s.scale.setScalar(.34 + n * .30);
      }
    }
    get fanCount() {
      return this.crowdData.length;
    }
    fanHead(e, t) {
      let n = this.crowdData[e];
      return t.set(n.x, this.crowdHeights[e] + .58, n.z);
    }
    cheer(e) {
      this.excitement = Math.min(1.5, this.excitement + e);
    }
    setMood(e) {
      this.mood = e, this.applyLight();
    }
    reflection() {
      if (this.reflectRT) return this.reflectRT.texture;
      if (!this.renderer) return null;
      try {
        let e = new be(64, {
            generateMipmaps: !1
          }),
          t = new d(.5, 80, e);
        return t.position.set(0, 1.7, 0), this.scene.add(t), t.update(this.renderer, this.scene), this.scene.remove(t), this.reflectRT = e, e.texture;
      } catch {
        return null;
      }
    }
    setLook(e, t = 1) {
      this.look = e, this.lookK = e ? Math.min(1, Math.max(0, t)) : 0, this.applyLight();
    }
    applyLight() {
      let e = this.theme(this.stage),
        t = this.look,
        n = t ? this.lookK : 0,
        r = (e, r, i) => (i.set(e), t && r !== void 0 && n > 0 && i.lerp(Jt.set(r), n), i),
        i = this.sky.uniforms;
      r(e.skyTop, t?.skyTop, i.top.value), r(e.skyMid, t?.skyMid, i.mid.value), r(e.skyBottom, t?.skyBottom, i.bottom.value), r(e.fog, t?.fog, this.scene.fog.color), r(e.sunColor, t?.sunColor, this.sun.color), r(e.hemiSky, t?.hemiSky, this.hemi.color), r(e.hemiGround, t?.hemiGround, this.hemi.groundColor);
      let a = t ? 1 + (t.sun - 1) * n : 1,
        o = t ? 1 + (t.hemi - 1) * n : 1,
        s = t ? 1 + (t.exposure - 1) * n : 1;
      this.sun.intensity = e.sunIntensity * (1 - this.mood * .75) * a, this.hemi.intensity = e.hemiIntensity * (1 - this.mood * .7) * o, this.sunDisc.material.color.copy(qt.set(e.sunDiscColor)).multiplyScalar(Math.min(1, a)), this.renderer && (this.renderer.toneMappingExposure = e.exposure * s);
    }
    update(e, t) {
      if (this.stage === "pcce") this.themeGroups.pcce.userData.wind.value = e;
      if (this.excitement = Math.max(0, this.excitement - t * .6), this.updateFlashes(t), this.crowdClock += t, this.crowdClock < un) return;
      let n = this.crowdClock;
      this.crowdClock = 0;
      let r = this.crowdHeights;
      for (let t = 0; t < this.crowdData.length; t++) {
        let n = this.crowdData[t],
          i = Math.max(0, Math.sin(e * (6 + this.excitement * 6) + n.phase)) * (.05 + this.excitement * .25) * (1 - this.boredom * .85);
        r[t] = n.y + .25 + i, this.dummy.position.set(n.x, r[t], n.z), this.dummy.rotation.set(0, n.rot, Math.sin(e * 2 + n.phase) * .08), this.dummy.scale.set(1, 1, 1), this.dummy.updateMatrix(), this.crowd.setMatrixAt(t, this.dummy.matrix), this.dummy.position.y += .58, this.dummy.updateMatrix(), this.crowdHeads.setMatrixAt(t, this.dummy.matrix);
      }
      this.crowd.instanceMatrix.needsUpdate = !0, this.crowdHeads.instanceMatrix.needsUpdate = !0, this.updatePlacards(e, n), this.updateBored(e, n);
      for (let t of this.flags) {
        let n = t.mesh.geometry.attributes.position,
          r = n.array;
        for (let n = 0; n < r.length; n += 3) {
          let i = t.base[n];
          r[n + 2] = Math.sin(i * 3 - e * 5 + t.phase) * .12 * i, r[n + 1] = t.base[n + 1] - i * .05;
        }
        n.needsUpdate = !0, t.mesh.geometry.computeVertexNormals();
      }
    }
  },
  mn = `/assets/modi-G2R9Bp6C.mp3`,
  hn = `/assets/rahul-DlImuLPB.mp3`,
  gn = `/assets/didi-Bm4b2D7w.mp3`,
  _n = `/assets/trump-Czs6_rQc.mp3`,
  vn = `/assets/yogi-BRtfPOtx.mp3`,
  yn = `/assets/nitin-B2ZG9HV5.mp3`,
  bn = `/assets/mbapu-D85PVY1T.mp3`,
  xn = `/assets/ravi-BUhOMgaW.mp3`,
  Sn = `/assets/lalu-Fp6CMWXs.mp3`,
  Cn = `/assets/putin-BB6U_nv_.mp3`,
  wn = `/assets/kim_jong_un-LrqSNOyK.mp3`,
  Tn = `/assets/melodi-B8W3oN0D.mp3`,
  En = `/assets/hitler-BPdOQs8p.mp3`,
  Dn = `/assets/queen_elizabeth-BlAbyq_J.mp3`,
  On = `/assets/amit-DJ24Mt8b.mp3`,
  kn = `/assets/dhruv-CHzIxkIz.mp3`,
  An = `/assets/akhilesh-BNFysvor.mp3`,
  jn = `/assets/vijay-dohfRFmR.mp3`,
  Mn = `/assets/amitabh-Bq1q-0h6.mp3`,
  Nn = `/assets/samay-BVOOUFa8.mp3`,
  Pn = `/assets/nirmala-Dq7cz8UN.mp3`,
  Fn = `/assets/raviwin-Q4j69frZ.mp3`,
  In = `/assets/amitwin-DIIUm105.mp3`,
  Ln = `/assets/gulaam-BnDUPSAr.mp3`,
  Rn = `/assets/mbapuintro-BI_jQwTJ.mp3`,
  zn = `/assets/meloniintro-JcLIV5NU.mp3`,
  Bn = `/assets/guardianintro-CccJ3oo-.mp3`,
  Vn = `/assets/queenintro-DdnzGMTW.mp3`,
  Hn = `/assets/vijayintro-Dq83QWEM.mp3`,
  Un = `/assets/desiremix-BrZtoIcL.mp3`,
  Wn = `/assets/intro-CgYkbRf7.mp3`,
  Gn = `/assets/background-DqvQFgGT.mp3`,
  Kn = `/assets/battle-CqvMijZR.mp3`,
  qn = {
    modi: mn,
    rahul: hn,
    didi: gn,
    trump: _n,
    yogi: vn,
    nitin: yn,
    mbapu: bn,
    ravi: xn,
    lalu: Sn,
    putin: Cn,
    kim_jong_un: wn,
    melodi: Tn,
    hitler: En,
    queen_elizabeth: Dn,
    amit: On,
    dhruv: kn,
    akhilesh: An,
    vijay: jn,
    amitabh: Mn,
    samay: Nn
  },
  Jn = Pn,
  Yn = {
    ravi: Fn,
    amit: In
  },
  Xn = Rn,
  Zn = zn,
  Qn = Bn,
  $n = Vn,
  er = Hn,
  tr = Un,
  nr = Ln,
  rr = 1.43,
  ir = {
    putin: 2,
    hitler: 1.6,
    vijay: 1.4
  },
  ar = {
    intro: {
      url: Wn,
      level: 2.2
    },
    background: {
      url: Gn,
      level: 3
    },
    battle: {
      url: Kn,
      level: 1.242
    }
  },
  or = `sansad-showdown:bapu-v1`,
  sr = `#carry=`,
  cr = () => ({
    streak: 0,
    unlocked: !1,
    bestSeconds: 0,
    bestDamage: 0,
    peaceWins: 0,
    portalSeen: !1
  }),
  lr = () => {
    try {
      return typeof localStorage > `u` ? null : localStorage;
    } catch {
      return null;
    }
  };
function ur(e = lr()) {
  try {
    let t = JSON.parse(e?.getItem(or) ?? `null`);
    return {
      ...cr(),
      ...t
    };
  } catch {
    return cr();
  }
}
function dr(e, t) {
  e.unlocked || (e.unlocked = t.unlocked), e.bestSeconds = Math.max(e.bestSeconds, t.bestSeconds), e.bestDamage = Math.max(e.bestDamage, t.bestDamage), e.peaceWins = Math.max(e.peaceWins, t.peaceWins), e.portalSeen || (e.portalSeen = t.portalSeen);
}
function fr(e, t = lr()) {
  try {
    dr(e, ur(t)), t?.setItem(or, JSON.stringify(e));
  } catch {}
}
function pr(e, t = lr()) {
  if (!e.startsWith(sr)) return !1;
  try {
    let n = JSON.parse(decodeURIComponent(e.slice(7))),
      r = n[or] ? JSON.parse(n[or]) : null;
    if (r) {
      let e = ur(t);
      e.streak = Math.max(e.streak, Number(r.streak) || 0), dr(e, {
        ...cr(),
        ...r
      }), fr(e, t);
    }
    for (let [e, r] of Object.entries(n)) e !== or && e.startsWith(`sansad-showdown:`) && t?.getItem(e) == null && t?.setItem(e, r);
  } catch {}
  return !0;
}
var mr = e => !e.unlocked && e.streak >= 2;
function hr(e, t) {
  return e.unlocked || (e.streak = t ? e.streak + 1 : 0, e.streak < 3) ? !1 : (e.unlocked = !0, !0);
}
function gr(e, t, n) {
  e.bestSeconds = Math.max(e.bestSeconds, Math.round(t)), e.bestDamage = Math.max(e.bestDamage, Math.round(n));
}
var _r = .35;
function vr(e, t, n = .003) {
  for (let r = 0; r < e.length; r++) if (Math.abs(e[r]) > n) return Math.max(0, r / t - .01);
  return 0;
}
