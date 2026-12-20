/* Shishir's 6.5s signature super: "PONYTAIL ATTACK".
   Grounded martial-arts choreography: deadpan hair-tie wrap (close-up), two-step
   close-in footwork, coiled pivot turn, continuous Verlet-simulated sculpted hair
   volume with keratin strand texture and ruffled cloth scrunchy, 4-frame hitstop
   impact across the rival's jaw, and relaxed return ("Still tied."). */
const SHISHIR_TURN = Object.freeze({
  end: 6.50,
  tieGather: 1.12,
  tieSnap: 1.62,
  ready: 2.22,
  stepIn: 2.98,
  plant: 3.16,
  coil: 3.56,
  spinStart: 4.08,
  parry: 4.38,
  hit: 4.78,
  hitstop: .068,
  land: 5.08,
  check: 5.56,
  settleLine: 5.64
});

// Subtle late-afternoon golden-hour grade — bright, photographic, keeps dark hair readable.
const SHISHIR_LOOK = Object.freeze({
  skyTop: 0x3b4e66, skyMid: 0x9b7e6b, skyBottom: 0xe6bb8e, fog: 0x8b7566,
  sunColor: 0xffddb2, hemiSky: 0xdce3ed, hemiGround: 0x705b4d, sun: .92, hemi: .95, exposure: 1.00
});

const SHISHIR_HAIR_NODES = 9;
const SHISHIR_HAIR_SEG_REST = .072; // 8 * .072 = .576m rest length
const SHISHIR_HAIR_SEG_WHIP = .105;
const SHISHIR_HAIR_RING_SEGS = 14;
const SHISHIR_HAIR_RADIAL = 10;

const shishirClamp = n => Math.max(0, Math.min(1, n));
function shishirEase(t, a, b) {
  const u = shishirClamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}
function shishirBeat(t, a, b, c) {
  return shishirEase(t, a, b) * (1 - shishirEase(t, b, c));
}
function shishirSpring(age, freq = 22, damp = 8) {
  return age <= 0 ? 0 : Math.exp(-damp * age) * Math.sin(freq * age);
}

// Bake procedural keratin strand texture matching Shishir's sampled #1e1b1c hair color.
function shishirMakeHairTexture() {
  if (typeof Xt !== "function") return null;
  const tex = Xt(256, 512, (ctx) => {
    ctx.clearRect(0, 0, 256, 512);
    // Solid upper/mid body tapering into feathered multi-strand wisps at tip (y -> 512).
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0.00, "#151213");
    grad.addColorStop(0.18, "#1e1b1c");
    grad.addColorStop(0.42, "#282325");
    grad.addColorStop(0.68, "#1f1b1c");
    grad.addColorStop(1.00, "#141112");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Subtle soft anisotropic sheen band across the upper-mid arc (warm golden rim).
    const sheen = ctx.createLinearGradient(0, 120, 0, 270);
    sheen.addColorStop(0.00, "rgba(182,124,100,0)");
    sheen.addColorStop(0.45, "rgba(148,118,108,0.22)");
    sheen.addColorStop(0.55, "rgba(210,180,164,0.28)");
    sheen.addColorStop(1.00, "rgba(182,124,100,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 120, 256, 150);

    // Fine directional keratin strand grooves & soft specular fibers.
    for (let i = 0; i < 160; i++) {
      const x0 = (i / 160) * 256;
      const sway = Math.sin(i * 1.7) * 5;
      const bright = i % 11 === 0 ? "rgba(166,138,128,0.24)"
        : i % 5 === 0 ? "rgba(56,48,50,0.48)"
        : "rgba(10,8,9,0.52)";
      ctx.strokeStyle = bright;
      ctx.lineWidth = i % 11 === 0 ? 1.1 : 1.6;
      ctx.beginPath();
      ctx.moveTo(x0, 0);
      ctx.bezierCurveTo(x0 + sway, 170, x0 - sway * .6, 340, x0 + sway * .4, 512);
      ctx.stroke();
    }

    // Feathery alpha cutout mask near the ends so tips split naturally instead of ending blunt.
    ctx.globalCompositeOperation = "destination-in";
    const alphaGrad = ctx.createLinearGradient(0, 0, 0, 512);
    alphaGrad.addColorStop(0.00, "rgba(255,255,255,1)");
    alphaGrad.addColorStop(0.76, "rgba(255,255,255,1)");
    alphaGrad.addColorStop(0.92, "rgba(255,255,255,0.65)");
    alphaGrad.addColorStop(1.00, "rgba(255,255,255,0)");
    ctx.fillStyle = alphaGrad;
    ctx.fillRect(0, 0, 256, 512);
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 42; i++) {
      const cx = (i + .5) * (256 / 42);
      const startY = 392 + (i * 37 % 74);
      ctx.fillStyle = "rgba(0,0,0,0.95)";
      ctx.beginPath();
      ctx.moveTo(cx - 2.6, 514);
      ctx.lineTo(cx, startY);
      ctx.lineTo(cx + 2.6, 514);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  });
  tex.name = "shishir-hair-strands";
  return tex;
}

// Bake a sleek, brushed anime/SF6 hair-whip motion smear texture (transparent edges).
function shishirMakeSmearTexture() {
  if (typeof Xt !== "function") return null;
  const tex = Xt(256, 64, (ctx) => {
    ctx.clearRect(0, 0, 256, 64);
    const body = ctx.createLinearGradient(0, 0, 256, 0);
    body.addColorStop(0.00, "rgba(255,244,224,0)");
    body.addColorStop(0.22, "rgba(244,214,182,0.42)");
    body.addColorStop(0.74, "rgba(255,246,232,0.88)");
    body.addColorStop(1.00, "rgba(255,248,236,0)");
    ctx.fillStyle = body;
    ctx.fillRect(0, 24, 256, 16);

    // Subtle brushed streaks inside the smear crescent.
    for (let i = 0; i < 18; i++) {
      const y = 10 + (i / 17) * 44;
      const a = Math.sin((i / 17) * Math.PI) * .55;
      const sg = ctx.createLinearGradient(0, 0, 256, 0);
      sg.addColorStop(0, "rgba(255,240,220,0)");
      sg.addColorStop(.35 + (i % 3) * .08, `rgba(255,244,228,${a.toFixed(2)})`);
      sg.addColorStop(.92, "rgba(255,240,218,0)");
      ctx.strokeStyle = sg;
      ctx.lineWidth = i % 4 === 0 ? 2.4 : 1.1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y + (i % 2 ? 1.5 : -1.5));
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "destination-in";
    const vy = ctx.createLinearGradient(0, 0, 0, 64);
    vy.addColorStop(0.0, "rgba(255,255,255,0)");
    vy.addColorStop(0.5, "rgba(255,255,255,1)");
    vy.addColorStop(1.0, "rgba(255,255,255,0)");
    ctx.fillStyle = vy;
    ctx.fillRect(0, 0, 256, 64);
    ctx.globalCompositeOperation = "source-over";
  });
  tex.name = "shishir-whip-smear";
  return tex;
}

// Build a continuous tapered tube BufferGeometry driven by spine samples + normals.
function shishirCreateTubeGeometry(rings, radial) {
  const vertCount = (rings + 1) * (radial + 1);
  const pos = new Float32Array(vertCount * 3);
  const uv = new Float32Array(vertCount * 2);
  const idx = [];
  for (let i = 0; i <= rings; i++) {
    const v = 1 - i / rings;
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      uv[k * 2] = j / radial;
      uv[k * 2 + 1] = v;
    }
  }
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = a + radial + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new we();
  g.setAttribute("position", new Ee(pos, 3));
  g.setAttribute("uv", new Ee(uv, 2));
  g.setIndex(idx);
  return g;
}

// Build a continuous flat double-sided ribbon strip (used for wispy hair strands & tie tails).
function shishirCreateStripGeometry(segs) {
  const vertCount = (segs + 1) * 2;
  const pos = new Float32Array(vertCount * 3);
  const uv = new Float32Array(vertCount * 2);
  const idx = [];
  for (let i = 0; i <= segs; i++) {
    const v = 1 - i / segs;
    uv[i * 4] = 0;
    uv[i * 4 + 1] = v;
    uv[i * 4 + 2] = 1;
    uv[i * 4 + 3] = v;
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const g = new we();
  g.setAttribute("position", new Ee(pos, 3));
  g.setAttribute("uv", new Ee(uv, 2));
  g.setIndex(idx);
  return g;
}

// Ruffled fabric scrunchy geometry (organic pleats around a soft matte torus).
function shishirCreateScrunchyGeometry() {
  const g = new pe(.044, .016, 10, 32);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
    const ang = Math.atan2(vy, vx);
    const fold = 1 + .17 * Math.sin(ang * 9) + .08 * Math.cos(ang * 5 + vz * 60);
    p.setXYZ(i, vx * fold, vy * fold, vz * (1 + .14 * Math.cos(ang * 11)));
  }
  g.computeVertexNormals();
  return g;
}

class ShishirPonytailTurn extends ou {
  constructor(d) {
    super(d);
    this.dir = d.caster.facing || 1;
    this.startHome = d.caster.x;
    this.startOther = d.target.x;

    // Keep the rival inside the fully extended ponytail's reach.
    const span = (this.startOther - this.startHome) * this.dir;
    const setupHalf = Math.max(1.06, Math.min(1.48, span * .5));
    const mid = Math.min(5.9 - setupHalf, Math.max(-5.9 + setupHalf, (this.startHome + this.startOther) / 2));
    this.setupHome = mid - this.dir * setupHalf;
    this.other = mid + this.dir * Math.max(.48, Math.min(.96, span * .5));
    this.strikeHome = Math.max(-6.0, Math.min(6.0, this.other - this.dir * .84));

    this.root = new x();
    this.root.name = "shishir-ponytail-turn";
    this.root.visible = false;
    d.scene.add(this.root);

    this.owned = new Set();
    const own = (obj) => { if (obj) this.owned.add(obj); return obj; };

    this.hairTex = own(shishirMakeHairTexture());
    this.smearTex = own(shishirMakeSmearTexture());

    // Matte-satin charcoal-black hair matching Shishir's actual sampled GLB texture (#1e1b1c).
    this.hairMat = own(new E({
      color: this.hairTex ? 0xffffff : 0x1e1b1c,
      map: this.hairTex || null,
      roughness: .38,
      metalness: .16,
      alphaTest: this.hairTex ? .08 : 0,
      transparent: !!this.hairTex,
      side: 2
    }));
    this.wispMat = own(new E({
      color: this.hairTex ? 0xdcd2ce : 0x262122,
      map: this.hairTex || null,
      roughness: .42,
      metalness: .12,
      transparent: true,
      opacity: .82,
      alphaTest: .04,
      depthWrite: false,
      side: 2
    }));
    // Matte woven cloth scrunchy matching Shishir's terracotta-rosewood accent (#b67c64).
    this.tieMat = own(new E({ color: 0x9c5b4a, roughness: .88, metalness: .02 }));
    this.tailMat = own(new E({ color: 0xab6856, roughness: .84, metalness: .02, side: 2 }));

    // Continuous sculpted ponytail mesh (zero cylinders/spheres/stripes!).
    this.hairGeo = own(shishirCreateTubeGeometry(SHISHIR_HAIR_RING_SEGS, SHISHIR_HAIR_RADIAL));
    this.hairMesh = new C(this.hairGeo, this.hairMat);
    this.hairMesh.castShadow = true;
    this.hairMesh.frustumCulled = false;
    this.root.add(this.hairMesh);

    // 3 feathered outer wisp strips breaking the silhouette during whipping motion.
    this.wisps = [
      { angle: -1.1, spread: .052, width: .044 },
      { angle: 1.1, spread: .052, width: .044 },
      { angle: 0.0, spread: .040, width: .052 }
    ].map((cfg) => {
      const geo = own(shishirCreateStripGeometry(SHISHIR_HAIR_RING_SEGS));
      const mesh = new C(geo, this.wispMat);
      mesh.frustumCulled = false;
      this.root.add(mesh);
      return { ...cfg, geo, mesh };
    });

    // Ruffled cloth scrunchy + 2 flat cloth tie tails with secondary swing.
    this.tie = new C(own(shishirCreateScrunchyGeometry()), this.tieMat);
    this.tie.castShadow = true;
    this.root.add(this.tie);
    this.tieTails = [-1, 1].map((side) => {
      const geo = own(shishirCreateStripGeometry(5));
      const mesh = new C(geo, this.tailMat);
      mesh.frustumCulled = false;
      this.root.add(mesh);
      return { side, geo, mesh };
    });

    // Subtle crisp hair-tie glint highlight (0.14s tiny flash behind nape when cinched taut).
    this.snapMat = own(new h({ color: 0xfff0d4, transparent: true, opacity: 0, blending: 2, depthWrite: false, side: 2, toneMapped: false }));
    this.snapGlint = new C(own(new w(.022, 8, 6)), this.snapMat);
    this.snapGlint.visible = false;
    this.root.add(this.snapGlint);

    // Single restrained, brushed anime whip-smear trail (active only during the snap crack!).
    this.coreTrail = new SkillRibbon(this.root, 0xfaf0df, .098, .14);
    if (this.smearTex) {
      this.coreTrail.mesh.material.map = this.smearTex;
      this.coreTrail.mesh.material.needsUpdate = true;
    }
    this.owned.add(this.coreTrail.mesh.geometry);
    this.owned.add(this.coreTrail.mesh.material);

    // Rest-calibrated head bone -> sculpted nape knot transform.
    this.napeLocalOffset = new O(0, -.014, -.157);
    this.restHeadInvQ = new Ve();
    this.hasRestHead = false;
    const rig = d.casterRig;
    if (rig?.j?.Head?.bone && rig.boneRest?.length) {
      const map = new Map(rig.boneRest.map(b => [b.bone, b.q]));
      const qAcc = new Ve();
      let cur = rig.j.Head.bone;
      const chain = [];
      while (cur && map.has(cur)) { chain.push(map.get(cur)); cur = cur.parent; }
      for (let i = chain.length - 1; i >= 0; i--) qAcc.multiply(chain[i]);
      this.restHeadInvQ.copy(qAcc).invert();
      this.hasRestHead = true;
    }

    // Verlet hair simulation nodes (current + previous positions for real velocity & drag).
    this.nodes = Array.from({ length: SHISHIR_HAIR_NODES }, () => new O());
    this.prevNodes = Array.from({ length: SHISHIR_HAIR_NODES }, () => new O());
    this.samples = Array.from({ length: SHISHIR_HAIR_RING_SEGS + 1 }, () => new O());
    this.nodesReady = false;
    this.physT = 0;

    // Reusable scratch vectors (zero per-frame GC).
    this.head = new O();
    this.headPos = new O();
    this.headQ = new Ve();
    this.headDeltaQ = new Ve();
    this.anchor = new O();
    this.prevAnchor = new O();
    this.anchorVel = new O();
    this.rear = new O();
    this.sideVec = new O();
    this.end = new O();
    this.tipPos = new O();
    this.impactPt = new O();
    this.tangent = new O();
    this.normal = new O();
    this.binormal = new O();
    this.worldUp = new O(0, 1, 0);
    this.eye = new O();
    this.look = new O();
    this.tmp = new O();
    this.tmp2 = new O();

    this.hit = false;
    this.hitFreeze = 0;
    this.snapped = false;
    this.dustPlant = false;
    this.dustSpin = false;
    this.dustLand = false;
    this.whipWhoosh = false;
    this.crackWhoosh = false;
    this.lookMix = -1;

    this.casterTf = { x: this.startHome, y: 0, z: 0, yaw: this.dir * (Math.PI / 2 - .22) };
    this.rivalTf = { x: this.startOther, y: 0, z: 0, yaw: -this.dir * (Math.PI / 2 - .16) };
    this.targetTf = this.rivalTf;
  }

  parryOpen() {
    return this.t >= SHISHIR_TURN.parry && this.t < SHISHIR_TURN.hit;
  }

  computeAnchor() {
    const rig = this.d.casterRig;
    const yaw = this.casterTf.yaw;
    if (this.hasRestHead && rig?.j?.Head?.bone) {
      rig.j.Head.bone.getWorldPosition(this.headPos);
      rig.j.Head.bone.getWorldQuaternion(this.headQ);
      this.headDeltaQ.copy(this.headQ).multiply(this.restHeadInvQ);
      if (rig.body && rig.body.scale.x < 0) {
        this.rear.set(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
        this.sideVec.set(Math.cos(yaw), 0, -Math.sin(yaw)).normalize();
        this.anchor.copy(this.headPos).addScaledVector(this.rear, .157);
        this.anchor.y -= .014;
      } else {
        this.rear.set(0, 0, -1).applyQuaternion(this.headDeltaQ).normalize();
        this.sideVec.set(1, 0, 0).applyQuaternion(this.headDeltaQ).normalize();
        this.anchor.copy(this.napeLocalOffset).applyQuaternion(this.headDeltaQ).add(this.headPos);
      }
      return;
    }
    rig.headWorld(this.head);
    const rx = -Math.sin(yaw), rz = -Math.cos(yaw);
    this.rear.set(rx, 0, rz).normalize();
    this.sideVec.set(Math.cos(yaw), 0, -Math.sin(yaw)).normalize();
    this.anchor.set(this.head.x + .157 * rx, this.head.y - .114, this.head.z + .157 * rz);
  }

  resetVerlet() {
    this.nodesReady = true;
    this.prevAnchor.copy(this.anchor);
    for (let i = 0; i < SHISHIR_HAIR_NODES; i++) {
      const s = i * SHISHIR_HAIR_SEG_REST;
      this.nodes[i].set(
        this.anchor.x + this.rear.x * (.02 + s * .14),
        this.anchor.y - s * .99,
        this.anchor.z + this.rear.z * (.02 + s * .14)
      );
      this.prevNodes[i].copy(this.nodes[i]);
    }
    this.end.copy(this.nodes[SHISHIR_HAIR_NODES - 1]);
  }

  stepVerlet(dt, t) {
    if (!this.nodesReady) { this.resetVerlet(); return; }
    const f = SHISHIR_TURN;
    const h = Math.min(.032, Math.max(0, dt));
    if (h <= 0) return;

    const whipActive = shishirBeat(t, 4.02, 4.74, 5.18);
    const coil = shishirBeat(t, 3.05, f.coil, 4.05);
    const segLen = SHISHIR_HAIR_SEG_REST + (SHISHIR_HAIR_SEG_WHIP - SHISHIR_HAIR_SEG_REST) * whipActive;

    // Anchor velocity drives natural inertial whip lag.
    this.anchorVel.copy(this.anchor).sub(this.prevAnchor).divideScalar(Math.max(.004, h));
    this.prevAnchor.copy(this.anchor);

    const substeps = 4;
    const subDt = h / substeps;
    const subDt2 = subDt * subDt;
    // Frame-rate independent hair damping: silky free drape at rest, taut snap under whip load.
    const drag = Math.pow(whipActive > .1 ? .24 : .055, subDt);
    const bodyX = this.casterTf.x, bodyZ = this.casterTf.z;
    const chestY = 1.26 + this.casterTf.y;

    for (let step = 0; step < substeps; step++) {
      // Pin node 0 right behind Shishir's nape.
      this.nodes[0].copy(this.anchor);
      this.prevNodes[0].copy(this.anchor);

      for (let i = 1; i < SHISHIR_HAIR_NODES; i++) {
        const cur = this.nodes[i], prev = this.prevNodes[i];
        const u = i / (SHISHIR_HAIR_NODES - 1);
        const vx = (cur.x - prev.x) * drag;
        const vy = (cur.y - prev.y) * drag;
        const vz = (cur.z - prev.z) * drag;
        prev.copy(cur);

        // Heavy natural gravity drape at rest, lifted & flung outward during whip crack.
        let ax = this.rear.x * .35 + Math.sin(t * 4.8 + i * .6) * (.14 + .28 * coil);
        let ay = -14.2 * (1 - .82 * whipActive);
        let az = this.rear.z * .35 + Math.cos(t * 4.1 + i * .5) * .08;

        // During the whip snap, fling outward tangentially behind the turning head.
        if (whipActive > .01) {
          const swing = whipActive * (9.0 + 13.5 * u);
          ax += this.rear.x * swing + this.dir * (10.5 * shishirBeat(t, 4.35, f.hit, 5.05) * u);
          ay += (1.6 + 2.8 * (1 - u)) * whipActive - 2.4 * u * shishirEase(t, 4.68, 5.05);
          az += this.rear.z * swing * .65 + Math.sin(Math.PI * whipActive) * 3.2 * u;
        }
        // Subtle gentle tug recoil when the hair tie snaps taut at 1.62s.
        const tug = shishirSpring(t - f.tieSnap, 22, 10);
        if (Math.abs(tug) > .01) {
          ax += this.rear.x * tug * 2.4 * (1 - u * .5);
          ay += Math.abs(tug) * .9;
        }

        cur.x += vx + ax * subDt2;
        cur.y += vy + ay * subDt2;
        cur.z += vz + az * subDt2;

        // Gentle inner-torso keep-out ONLY for chest/back core (never pokes resting tail out sideways!).
        const dx = cur.x - bodyX, dz = cur.z - bodyZ;
        const dy = cur.y - chestY;
        if (dy > -.44 && dy < .16 && i >= 2) {
          const distXZ = Math.hypot(dx, dz);
          const minR = .115;
          if (distXZ < minR && distXZ > 1e-4) {
            const push = (minR - distXZ) / distXZ;
            cur.x += dx * push;
            cur.z += dz * push;
          }
        }
        // Floor clamp.
        if (cur.y < .06) cur.y = .06;
      }

      // 5 Gauss-Seidel distance-constraint iterations keep hair inextensible & silky.
      for (let iter = 0; iter < 5; iter++) {
        this.nodes[0].copy(this.anchor);
        for (let i = 1; i < SHISHIR_HAIR_NODES; i++) {
          const a = this.nodes[i - 1], b = this.nodes[i];
          const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
          const dist = Math.hypot(dx, dy, dz) || 1e-5;
          const diff = (dist - segLen) / dist;
          if (i === 1) {
            b.x -= dx * diff; b.y -= dy * diff; b.z -= dz * diff;
          } else {
            const wA = .32, wB = .68;
            a.x += dx * diff * wA; a.y += dy * diff * wA; a.z += dz * diff * wA;
            b.x -= dx * diff * wB; b.y -= dy * diff * wB; b.z -= dz * diff * wB;
          }
        }
      }
    }

    // Subtle crisp whip-crack arc across rival cheek height at peak strike (no teleporting!).
    const crackMix = shishirBeat(t, 4.48, f.hit, 4.96);
    if (crackMix > .01) {
      // Release along the original tangent instead of chasing the launched rival.
      if (!this.hit) this.d.targetRig.headWorld(this.impactPt);
      const targetHead = this.impactPt;
      const aimX = targetHead.x - this.dir * .04;
      const aimY = targetHead.y - .11;
      const aimZ = targetHead.z + .08;
      // Softly steer tip along the natural whip plane while staying capped to realistic length.
      this.tmp2.set(aimX - this.anchor.x, aimY - this.anchor.y, aimZ - this.anchor.z);
      const dLen = this.tmp2.length();
      const maxWhip = SHISHIR_HAIR_SEG_WHIP * (SHISHIR_HAIR_NODES - 1);
      if (dLen > maxWhip) this.tmp2.multiplyScalar(maxWhip / dLen);
      this.tmp2.add(this.anchor);
      for (let i = 1; i < SHISHIR_HAIR_NODES; i++) {
        const u = i / (SHISHIR_HAIR_NODES - 1);
        const bow = Math.sin(u * Math.PI) * (.091 + .07 * (1 - crackMix));
        const targetX = this.anchor.x + (this.tmp2.x - this.anchor.x) * u;
        const targetY = this.anchor.y + (this.tmp2.y - this.anchor.y) * u + bow;
        const targetZ = this.anchor.z + (this.tmp2.z - this.anchor.z) * u + bow * .55;
        const correction = this.tmp.set(targetX, targetY, targetZ).sub(this.nodes[i]);
        correction.multiplyScalar((1 - Math.pow(1 - crackMix, h * 60)) * (.55 + .45 * u));
        this.nodes[i].add(correction);
        this.prevNodes[i].add(correction);
      }
    }

    this.end.copy(this.nodes[SHISHIR_HAIR_NODES - 1]);
  }

  sampleHairCurve() {
    // Smooth quadratic resampling across Verlet nodes for silk-smooth hair geometry.
    const last = SHISHIR_HAIR_NODES - 1;
    for (let i = 0; i <= SHISHIR_HAIR_RING_SEGS; i++) {
      const u = (i / SHISHIR_HAIR_RING_SEGS) * last;
      const idx = Math.min(last - 1, Math.floor(u));
      const f = u - idx;
      const p0 = this.nodes[Math.max(0, idx - 1)];
      const p1 = this.nodes[idx];
      const p2 = this.nodes[idx + 1];
      const p3 = this.nodes[Math.min(last, idx + 2)];
      // Catmull-Rom interpolation.
      const f2 = f * f, f3 = f2 * f;
      const out = this.samples[i];
      out.x = .5 * ((2 * p1.x) + (-p0.x + p2.x) * f + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * f2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * f3);
      out.y = .5 * ((2 * p1.y) + (-p0.y + p2.y) * f + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * f2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * f3);
      out.z = .5 * ((2 * p1.z) + (-p0.z + p2.z) * f + (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * f2 + (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * f3);
    }
    this.tipPos.copy(this.samples[SHISHIR_HAIR_RING_SEGS]);
  }

  updateHairMeshes(t) {
    this.sampleHairCurve();
    const pos = this.hairGeo.attributes.position.array;
    const rings = SHISHIR_HAIR_RING_SEGS, radial = SHISHIR_HAIR_RADIAL;
    const whipFlare = shishirBeat(t, 4.15, SHISHIR_TURN.hit, 5.20);

    // Build parallel-transported smooth oval hair cross-sections with real organic swell & tip taper.
    for (let i = 0; i <= rings; i++) {
      const u = i / rings;
      const cur = this.samples[i];
      const prev = this.samples[Math.max(0, i - 1)];
      const next = this.samples[Math.min(rings, i + 1)];
      this.tangent.subVectors(next, prev).normalize();
      if (this.tangent.lengthSq() < 1e-6) this.tangent.set(0, -1, 0);
      const ref = Math.abs(this.tangent.dot(this.worldUp)) > .92 ? this.sideVec : this.worldUp;
      this.binormal.crossVectors(this.tangent, ref).normalize();
      this.normal.crossVectors(this.binormal, this.tangent).normalize();

      // Pinch tight inside scrunchy -> lush mid-volume swell -> sleek tapered feather tip.
      const baseR = (.030 + .026 * Math.sin(Math.min(1, u * 1.45) * Math.PI * .72)) * (1 - u * .76);
      const rW = baseR * (1.20 - .37 * whipFlare * u);
      const rH = baseR * (.76 + .06 * Math.sin(u * Math.PI));

      for (let j = 0; j <= radial; j++) {
        const ang = (j / radial) * Math.PI * 2;
        const cx = Math.cos(ang) * rW;
        const cy = Math.sin(ang) * rH;
        const k = (i * (radial + 1) + j) * 3;
        pos[k] = cur.x + this.normal.x * cx + this.binormal.x * cy;
        pos[k + 1] = cur.y + this.normal.y * cx + this.binormal.y * cy;
        pos[k + 2] = cur.z + this.normal.z * cx + this.binormal.z * cy;
      }
    }
    this.hairGeo.attributes.position.needsUpdate = true;
    this.hairGeo.computeVertexNormals();

    // Update 3 feathered outer wisp strips trailing organically with subtle breeze & centrifugal spread.
    for (const w of this.wisps) {
      const wp = w.geo.attributes.position.array;
      const ca = Math.cos(w.angle), sa = Math.sin(w.angle);
      for (let i = 0; i <= rings; i++) {
        const u = i / rings;
        const cur = this.samples[i];
        const prev = this.samples[Math.max(0, i - 1)];
        const next = this.samples[Math.min(rings, i + 1)];
        this.tangent.subVectors(next, prev).normalize();
        const ref = Math.abs(this.tangent.dot(this.worldUp)) > .92 ? this.sideVec : this.worldUp;
        this.binormal.crossVectors(this.tangent, ref).normalize();
        this.normal.crossVectors(this.binormal, this.tangent).normalize();

        const peel = w.spread * u * (.28 + 1.15 * whipFlare) + Math.sin(t * 14 + i * .7 + w.angle) * .014 * u;
        const halfW = w.width * (.48 + .52 * Math.sin(u * Math.PI)) * (1 - u * .62);
        const cx = cur.x + (this.normal.x * ca + this.binormal.x * sa) * peel;
        const cy = cur.y + (this.normal.y * ca + this.binormal.y * sa) * peel;
        const cz = cur.z + (this.normal.z * ca + this.binormal.z * sa) * peel;
        const px = this.binormal.x * ca - this.normal.x * sa;
        const py = this.binormal.y * ca - this.normal.y * sa;
        const pz = this.binormal.z * ca - this.normal.z * sa;
        const k = i * 6;
        wp[k] = cx - px * halfW;
        wp[k + 1] = cy - py * halfW;
        wp[k + 2] = cz - pz * halfW;
        wp[k + 3] = cx + px * halfW;
        wp[k + 4] = cy + py * halfW;
        wp[k + 5] = cz + pz * halfW;
      }
      w.geo.attributes.position.needsUpdate = true;
      w.geo.computeVertexNormals();
    }

    // Update 2 flat cloth tie tails hanging gracefully behind the scrunchy.
    const hairDir = this.tmp.subVectors(this.samples[2], this.samples[0]).normalize();
    for (const { side, geo } of this.tieTails) {
      const tp = geo.attributes.position.array;
      const sway = Math.sin(t * 9.5 + side) * (.025 + .07 * whipFlare);
      for (let i = 0; i <= 5; i++) {
        const u = i / 5;
        const len = .145;
        const hw = .0085 * (1 - u * .35);
        const bx = this.anchor.x + this.rear.x * (.048 + u * .035) + this.sideVec.x * (side * (.024 + u * .026) + sway * u) + hairDir.x * whipFlare * u * .10;
        const by = this.anchor.y - .015 - u * len * (1 - .45 * whipFlare) + hairDir.y * whipFlare * u * .05;
        const bz = this.anchor.z + this.rear.z * (.048 + u * .035) + this.sideVec.z * (side * (.024 + u * .026) + sway * u) + hairDir.z * whipFlare * u * .10;
        const k = i * 6;
        tp[k] = bx - this.sideVec.x * hw; tp[k + 1] = by; tp[k + 2] = bz - this.sideVec.z * hw;
        tp[k + 3] = bx + this.sideVec.x * hw; tp[k + 4] = by; tp[k + 5] = bz + this.sideVec.z * hw;
      }
      geo.attributes.position.needsUpdate = true;
      geo.computeVertexNormals();
    }
  }

  step(dt) {
    if (this.parried) {
      this.root.visible = false;
      this.d.arena?.setLook?.(null);
      this.coreTrail.clear();
      this.parryBurst();
      this.done = true;
      return;
    }
    // Authentic 4-frame fighting-game hitstop freeze on impact contact.
    if (this.hitFreeze > 0) {
      this.hitFreeze = Math.max(0, this.hitFreeze - dt);
      return;
    }
    const f = SHISHIR_TURN, d = this.d, s = d.caster, o = d.target, dir = this.dir;
    const before = this.t, t = this.t = Math.min(f.end, before + dt + 1e-10);
    const cross = at => before < at && t >= at;

    // Gentle golden-hour campus atmosphere shift.
    const mood = shishirEase(t, .10, .62) * (1 - shishirEase(t, 5.75, 6.45));
    if (Math.abs(mood - this.lookMix) > .03 || (mood === 0 && this.lookMix !== 0)) {
      d.arena?.setLook?.(mood ? SHISHIR_LOOK : null, mood);
      this.lookMix = mood;
    }

    this.root.visible = t > .08 && t < 6.46;

    // Choreography beats (matches taksh-poster-dunk.js athletic curves).
    const active = shishirEase(t, .08, .48) * (1 - shishirEase(t, 5.88, 6.44));
    const fixHold = shishirEase(t, .40, .86) * (1 - shishirEase(t, 1.72, 2.08));
    const tiePull1 = shishirBeat(t, .94, f.tieGather, 1.32);
    const tiePull2 = shishirBeat(t, 1.36, f.tieSnap, 1.88);
    const roll = shishirBeat(t, 1.86, 2.18, 2.48);
    const approach = shishirEase(t, 2.18, f.stepIn);
    const retreat = shishirEase(t, 5.26, 6.18);
    const coil = shishirBeat(t, 2.94, 3.92, 4.48);
    // Pass through contact at peak speed, then brake into a short overshoot.
    const turn = shishirEase(t, f.spinStart, 5.42);
    const brake = shishirBeat(t, 4.91, 5.33, 5.63);
    const pivot = shishirBeat(t, 4.04, 4.67, 5.16);
    const whipSnap = shishirBeat(t, 4.24, f.hit, 5.14);
    const check = shishirBeat(t, 5.36, f.check, 6.02);
    const landDip = shishirBeat(t, 4.98, f.land, 5.32);
    const snapBump = shishirSpring(t - f.tieSnap, 26, 11);

    // Dialogue, foley, and grounded shoe dust.
    if (cross(.42)) d.speech?.("caster", "Wait. Hair tie.");
    if (cross(f.tieGather)) d.audio.uiTap?.();
    if (cross(f.tieSnap)) {
      this.snapped = true;
      d.audio.uiTap?.();
      d.audio.slap?.(.26);
    }
    if (cross(f.ready)) d.speech?.("caster", "Okay. Ready.");
    if (cross(f.plant) && !this.dustPlant) {
      this.dustPlant = true;
      d.fx.dust?.(this.tmp.set(this.casterTf.x + dir * .14, .04, .08), .62);
      d.audio.thud?.(.32);
    }
    if (cross(f.spinStart) && !this.whipWhoosh) {
      this.whipWhoosh = true;
      d.audio.whoosh();
    }
    if (cross(4.12) && !this.dustSpin) {
      this.dustSpin = true;
      d.fx.dust?.(this.tmp.set(this.casterTf.x, .04, .06), .75);
    }
    if (cross(4.52) && !this.crackWhoosh) {
      this.crackWhoosh = true;
      d.audio.whoosh();
    }
    if (cross(f.land) && !this.dustLand) {
      this.dustLand = true;
      d.fx.dust?.(this.tmp.set(this.casterTf.x - dir * .08, .04, .08), .58);
    }
    if (cross(f.settleLine)) d.speech?.("caster", "Still tied.");

    // Real 2-step approach stride & 2-step retreat stride with planted B(...) soles.
    const inStride = Math.sin(approach * Math.PI * 2) * (1 - shishirEase(t, 2.90, 3.10));
    const outStride = Math.sin(retreat * Math.PI * 2) * (1 - shishirEase(t, 6.08, 6.26));
    const inLiftL = Math.max(0, inStride) * .11;
    const inLiftR = Math.max(0, -inStride) * .11;
    const outLiftL = Math.max(0, outStride) * .10;
    const outLiftR = Math.max(0, -outStride) * .10;
    const stride = .115 * inStride - .115 * outStride;
    const rootY = -.09 - .075 * coil + .045 * pivot - .065 * landDip - .025 * roll;
    const legs = B(rootY, .215 + stride - .16 * pivot, -.215 - stride + .09 * pivot,
      .64 * (inLiftL + outLiftL), .64 * (inLiftR + outLiftR) + .085 * pivot);

    // Kinetic-chain athletic pose: closed fighting fists during coil/spin, fierce stare at rival!
    const combatGuard = shishirEase(t, 2.18, 2.75) * (1 - shishirEase(t, 5.20, 5.65));
    const base = V(t, s.char.id);
    const pose = F(base, {
      rootY,
      ...legs,
      hipsT: dir * (-.16 - .28 * coil + .22 * pivot - .14 * landDip),
      spineF: .10 + .12 * fixHold + .24 * coil - .18 * whipSnap + .19 * landDip + .05 * check,
      spineT: dir * (-.12 * fixHold - .48 * coil + .24 * whipSnap - .26 * brake + .12 * check),
      spineS: .08 * fixHold - .10 * coil + .12 * whipSnap,
      headF: .12 * fixHold - .08 * roll + .14 * coil + .14 * whipSnap + .08 * check,
      headT: dir * (.16 * roll + .34 * coil - .24 * whipSnap - .14 * check),
      headS: .10 * fixHold - .14 * whipSnap + .08 * check,
      rShF: .74 + 1.04 * fixHold + .16 * tiePull2 - .28 * coil + .36 * whipSnap + .80 * check,
      rShO: .24 + .44 * fixHold + .26 * coil + .18 * whipSnap + .18 * check,
      rEl: 1.48 + .42 * fixHold + .34 * coil - .30 * whipSnap + .42 * check,
      rWf: .38 * fixHold - .10 * snapBump,
      rHand: .48 + .32 * (tiePull1 + tiePull2) + .44 * combatGuard,
      lShF: .62 + 1.12 * fixHold + .16 * tiePull1 + .46 * coil - .14 * whipSnap,
      lShO: .22 + .42 * fixHold + .58 * coil + .92 * brake,
      lEl: 1.42 + .42 * fixHold - .46 * coil - .83 * brake,
      lHand: .46 + .34 * (tiePull1 + tiePull2) + .42 * combatGuard
    });
    if (dir < 0) {
      for (const j of ["ShF", "ShO", "El", "Hand", "ThF", "Kn", "Ank"]) {
        const l = "l" + j, r = "r" + j;
        [pose[l], pose[r]] = [pose[r], pose[l]];
      }
    }
    this.casterPose = I(base, pose, active);

    // Grounded world motion: step from startHome -> setupHome -> strikeHome -> back to startHome.
    const setupMix = shishirEase(t, .18, .92);
    const walkInX = this.startHome + (this.setupHome - this.startHome) * setupMix;
    const fightX = walkInX + (this.strikeHome - walkInX) * approach;
    this.casterTf.x = fightX + (this.startHome - fightX) * retreat;
    this.casterTf.y = 0;
    this.casterTf.z = .08 * Math.sin(Math.PI * shishirClamp((t - f.spinStart) / 1.12));
    this.casterTf.yaw = dir * (Math.PI / 2 - .22 - .56 * coil + Math.PI * 2 * turn + .18 * brake);

    // Rival steps into mark and reacts honestly as Shishir closes inside whip distance.
    if (!this.hit) {
      this.settleTarget(dt);
      this.rivalTf.x = this.startOther + (this.other - this.startOther) * setupMix;
      const tense = shishirEase(t, 2.35, 4.45);
      const brace = shishirEase(t, 4.18, f.hit);
      const rivalBase = V(t, o.char.id);
      this.targetPose = F(rivalBase, {
        rootY: -.06 - .08 * brace,
        spineF: .18 * brace,
        headF: -.08 * tense + .09 * brace,
        headT: -.16 * tense,
        lShF: .60 + .22 * brace,
        lEl: 1.48 - .16 * brace,
        rShF: .54 + .28 * brace,
        rEl: 1.56 - .17 * brace
      });
    } else {
      this.targetPose = null;
      this.targetTf = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }

    // Impact right across the rival's cheek/jaw with crisp 4-frame hitstop freeze!
    if (cross(f.hit) && !this.hit) {
      this.hit = true;
      const hp = o.hp;
      this.landSuperHit(hp, dir, 3.15, 4.25);
      if (o.hp < hp) o.x = this.other;
      if (!this.parried && !this.done) {
        d.targetRig.headWorld(this.impactPt);
        this.tmp.copy(this.impactPt);
        this.tmp.x -= dir * .04;
        this.tmp.y -= .11;
        this.tmp.z += .08;
        d.flash?.("rgba(255,232,196,.22)", 80);
        // Pass noWave=true so hitSpark emits crisp directional sparks WITHOUT the chunky beige donut!
        d.fx.hitSpark(this.tmp, 1.18, true, dir);
        d.fx.particles?.emit(this.tmp, { count: 16, speed: 4.5, color: 0xffe4bc, life: .34, size: .028, gravity: 2.8, drag: 1.9 });
        d.fx.dust?.(this.tmp.set(this.other, .04, .12), .68);
        d.audio.slap?.(1.0);
        d.audio.thud?.();
        d.arena?.cheer?.(.55);
        d.cam.shake(.17, .20);
        d.popup?.("PONYTAIL ATTACK!", this.tmp.set(this.other, 2.58, .32), "#ffdfb2");
        this.hitFreeze = f.hitstop;
      } else {
        this.root.visible = false;
      }
    }

    // Cinematic 4-act fighting-game camera (portrait 34mm close-up -> low coil -> whip punch-in -> clean return).
    const closeTie = shishirBeat(t, .16, 1.24, 2.28);
    const lowCoil = shishirBeat(t, 2.38, 3.56, 4.55);
    const strikePunch = shishirBeat(t, 4.30, f.hit, 5.42);
    const mid = (this.casterTf.x + this.other) * .5;
    const span = Math.abs(this.other - this.casterTf.x);
    const baseDepth = Math.max(4.10, 2.95 + span * .98);

    const focusX = mid + (this.casterTf.x - mid + dir * .06) * (.82 * closeTie) + (this.other - mid) * (.22 * strikePunch);
    const focusY = 1.36 + .28 * closeTie - .12 * lowCoil + .04 * strikePunch;
    const camX = focusX - dir * (.68 * closeTie + .24 * lowCoil - .10 * strikePunch);
    const camY = 1.98 - .24 * closeTie - .32 * lowCoil + .08 * strikePunch;
    const camZ = baseDepth - 1.82 * closeTie - .64 * lowCoil - .94 * strikePunch;
    const fov = 43 - 10 * closeTie - 3 * lowCoil - 5 * strikePunch;
    d.cam.set(this.eye.set(camX, camY, camZ), this.look.set(focusX, focusY, .10), 6.2 + 3.6 * strikePunch, fov);

    if (t >= f.end) this.done = true;
  }

  afterVisuals() {
    if (!this.root.visible) return;
    const { d, t } = this;
    const f = SHISHIR_TURN;
    this.computeAnchor();

    // Bring both hands cleanly behind the nape during the hair-tie wrap beat (and 1 hand for "Still tied.").
    const tieReach = shishirEase(t, .44, .92) * (1 - shishirEase(t, 1.66, 2.04));
    const pullSpread = .072 + .035 * shishirBeat(t, .94, f.tieGather, 1.32) + .048 * shishirBeat(t, 1.36, f.tieSnap, 1.88);
    if (tieReach > 0 && d.casterRig.reachGrip) {
      this.tmp.copy(this.anchor).addScaledVector(this.sideVec, pullSpread);
      this.tmp.y += .015;
      d.casterRig.reachGrip("l", this.tmp, tieReach * .84);
      this.tmp.copy(this.anchor).addScaledVector(this.sideVec, -pullSpread);
      this.tmp.y += .015;
      d.casterRig.reachGrip("r", this.tmp, tieReach * .84);
    }
    const checkReach = shishirBeat(t, 5.36, f.check, 5.96);
    if (checkReach > 0 && d.casterRig.reachGrip) {
      this.tmp.copy(this.anchor).addScaledVector(this.sideVec, -.04);
      d.casterRig.reachGrip("r", this.tmp, checkReach * .72);
    }

    // Advance deterministic Verlet hair physics (skipped automatically during hitstop!).
    const physDt = this.t - this.physT;
    if (physDt > 0 || !this.nodesReady) {
      this.stepVerlet(physDt > 0 ? physDt : 1 / 60, t);
      this.physT = this.t;
    }

    // Scrunchy stays firmly anchored on the nape with subtle spring tension on snap.
    this.tie.position.copy(this.anchor);
    this.tie.quaternion.setFromUnitVectors(this.worldUp, this.rear);
    this.tie.rotateX(Math.PI / 2);
    const tieScale = 1 + .18 * shishirSpring(t - f.tieSnap, 28, 12);
    this.tie.scale.set(tieScale, tieScale, 1 + .08 * tieScale);

    // Subtle crisp hair-tie glint highlight (NO big ring over Shishir's face!).
    const snapP = (t - f.tieSnap) / .16;
    this.snapGlint.visible = snapP >= 0 && snapP < 1;
    if (this.snapGlint.visible) {
      this.snapGlint.position.copy(this.anchor).addScaledVector(this.rear, .048);
      const glow = Math.sin(Math.PI * snapP);
      this.snapGlint.scale.setScalar(.8 + glow * 1.4);
      this.snapMat.opacity = glow * .85;
    }

    // Render sculpted continuous ponytail tube + 3 wispy outer strands + 2 cloth tie tails.
    this.updateHairMeshes(t);

    // Single restrained brushed motion-smear ribbon ONLY during the peak whip crack (4.42 -> 4.90s).
    const trailOn = t > 4.42 && t < 4.90;
    this.coreTrail.sample(t, trailOn ? this.tipPos : null);
  }

  dispose() {
    this.root.removeFromParent();
    this.d.arena?.setLook?.(null);
    for (const obj of this.owned) obj.dispose?.();
  }
}

superMoveRegistry.shishir = ShishirPonytailTurn;
