/* Siddhant: GDG Goa Organiser & Claude Builder Club Lead.
   5.45s handcrafted stage set-piece matching the e16683e super pace:
   walnut-and-brass keynote lectern, angled presenter laptop, floor roll-up
   banners, beveled metallic < > brackets, Swiss-editorial keynote placards,
   dynamic steel microphone, warm stage spotlight and bouncing confetti chips.
   Zero star-themed assets, zero per-frame allocations in hot loops. */
const gdgColors = [0x4285f4, 0xea4335, 0xfbbc04, 0x34a853];
const builderClay = 0xd97757;
const builderCream = 0xf5efe6;
const slateDark = 0x343d4c;
const walnut = 0x7a4a2a;
const brass = 0xd9b25a;
const gdgInk = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

const SIDDHANT_KEYNOTE = Object.freeze({
  brackets: 1.38,
  pinned: 2.02,
  cards: 2.24,
  beam: 2.82,
  parry: 3.30,
  hit: 3.72,
  end: 5.45
});

function disposeSiddhantTree(root) {
  const seenGeo = new Set();
  const seenMat = new Set();
  const seenTex = new Set();
  root.traverse(obj => {
    if (obj.geometry && !seenGeo.has(obj.geometry)) {
      seenGeo.add(obj.geometry);
      obj.geometry.dispose?.();
    }
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const mat of mats) {
      if (!seenMat.has(mat)) {
        seenMat.add(mat);
        if (mat.map && !seenTex.has(mat.map)) {
          seenTex.add(mat.map);
          mat.map.dispose?.();
        }
        mat.dispose?.();
      }
    }
  });
  root.removeFromParent();
}

function siddhantDrawBadgeBase(g, w, h, topColor, stockColor, stripe) {
  g.fillStyle = stockColor;
  g.fillRect(0, 0, w, h);
  if (stripe) {
    stripe.forEach((ink, i) => {
      g.fillStyle = ink;
      g.fillRect(i * (w / stripe.length), 0, w / stripe.length + 1, 28);
    });
  } else {
    g.fillStyle = topColor;
    g.fillRect(0, 0, w, 28);
  }
  // Punch slot for alligator clip.
  g.fillStyle = "rgba(25,28,34,.22)";
  g.fillRect(w * 0.34, 8, w * 0.32, 8);
  // Subtle micro-barcode footer for physical pass realism.
  g.fillStyle = "rgba(32,36,44,.16)";
  for (let x0 = 16; x0 < w - 16; x0 += 6) {
    const bw = ((x0 * 7) % 3) + 1;
    g.fillRect(x0, h - 13, bw, 6);
  }
}

function siddhantLanyards(rig) {
  const root = new x();
  const bones = ["LeftArm", "RightArm", "Neck", "Spine1"].map(key => rig.j[key]?.bone);
  if (bones.some(bone => !bone)) return {update() {}, dispose() {}};
  root.name = "siddhant-lanyards";
  rig.root.add(root);

  const cardGeo = new T(.086, .118, .005);
  const clipGeo = new T(.028, .016, .011);
  const clipMat = new E({color: 0xc8cdd6, roughness: .28, metalness: .88});

  const badges = [
    {
      side: .062, drop: .30, strap: 0x2e6ad6,
      ink: g => {
        siddhantDrawBadgeBase(g, 128, 176, "#4285F4", "#FAFBFD", gdgInk);
        g.lineWidth = 11; g.lineCap = "round"; g.lineJoin = "round";
        [[56, 74, 34, 96, 0], [34, 96, 56, 118, 1], [72, 74, 94, 96, 2], [94, 96, 72, 118, 3]].forEach(([a, b, c2, e2, i]) => {
          g.strokeStyle = gdgInk[i]; g.beginPath(); g.moveTo(a, b); g.lineTo(c2, e2); g.stroke();
        });
        showcaseText(g, "GDG GOA", 64, 52, "#1f2430", "800 13px system-ui, sans-serif", "center");
        showcaseText(g, "ORGANISER", 64, 146, "#394150", "700 12px system-ui, sans-serif", "center");
      }
    },
    {
      side: -.066, drop: .355, strap: builderClay,
      ink: g => {
        siddhantDrawBadgeBase(g, 128, 176, "#D97757", "#F4EDE2", null);
        g.strokeStyle = "#D97757"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
        g.beginPath();
        g.moveTo(34, 118); g.lineTo(34, 76); g.lineTo(64, 98); g.lineTo(94, 76); g.lineTo(94, 118);
        g.stroke();
        showcaseText(g, "BUILDER CLUB", 64, 52, "#4a2c20", "800 12px system-ui, sans-serif", "center");
        showcaseText(g, "AMBASSADOR", 64, 146, "#694132", "700 11px system-ui, sans-serif", "center");
      }
    }
  ].map(({side, drop, strap, ink}) => {
    const map = showcaseInk(128, 176, ink);
    const holder = new x();
    const card = new C(cardGeo, new E({map, roughness: .42, metalness: .04}));
    const clip = new C(clipGeo, clipMat);
    clip.position.y = .063;
    holder.add(card, clip);
    const ribbon = new we();
    const points = new Ee(new Float32Array(24), 3);
    ribbon.setAttribute("position", points);
    ribbon.setIndex([0, 1, 2, 2, 1, 3, 4, 5, 6, 6, 5, 7]);
    const cloth = new C(ribbon, new h({color: strap, side: 2}));
    cloth.frustumCulled = false;
    root.add(holder, cloth);
    return {side, drop, holder, cloth, points, at: new O(), speed: new O(), rest: new O(), fresh: true};
  });

  // Pre-allocated scratch math objects (zero allocations per frame).
  const l = new O(), r = new O(), neck = new O(), chest = new O();
  const across = new O(), up = new O(), front = new O(), orthoUp = new O();
  const a = new O(), b = new O(), top = new O(), from = new O();
  const basis = new se(), invRoot = new Ve();

  return {
    update(dt) {
      rig.root.updateWorldMatrix(true, false);
      bones[0].getWorldPosition(l);
      bones[1].getWorldPosition(r);
      bones[2].getWorldPosition(neck);
      bones[3].getWorldPosition(chest);
      across.subVectors(l, r).normalize();
      up.subVectors(neck, chest).normalize();
      front.crossVectors(across, up).normalize().multiplyScalar(rig.body.scale.x < 0 ? -1 : 1);
      if (rig.body.scale.x < 0) across.negate();
      orthoUp.crossVectors(front, across).normalize();
      invRoot.copy(rig.root.quaternion).invert();

      for (const badge of badges) {
        badge.rest.copy(neck)
          .addScaledVector(up, -badge.drop)
          .addScaledVector(front, .185)
          .addScaledVector(across, badge.side);
        badge.rest.y -= .02;
        if (badge.fresh || badge.at.distanceToSquared(badge.rest) > .5) {
          badge.at.copy(badge.rest);
          badge.speed.set(0, 0, 0);
          badge.fresh = false;
        }
        const clamped = Math.min(Math.max(dt, 0), .1);
        for (let rem = clamped; rem > 1e-6; rem -= 1 / 120) {
          const step = Math.min(rem, 1 / 120);
          badge.speed.addScaledVector(a.subVectors(badge.rest, badge.at), 210 * step).multiplyScalar(Math.exp(-9 * step));
          badge.at.addScaledVector(badge.speed, step);
        }
        a.subVectors(badge.at, badge.rest);
        if (a.lengthSq() > .0169) a.setLength(.13);
        const depth = a.dot(front);
        if (depth < 0) {
          a.addScaledVector(front, -depth);
          badge.speed.addScaledVector(front, -badge.speed.dot(front) * .6);
        }
        badge.at.copy(badge.rest).add(a);
        const roll = Math.max(-.68, Math.min(.68, -a.dot(across) * 5));
        badge.holder.quaternion.setFromRotationMatrix(basis.makeBasis(across, orthoUp, front)).premultiply(invRoot);
        badge.holder.rotateZ(roll);
        b.copy(badge.at);
        rig.root.worldToLocal(b);
        badge.holder.position.copy(b);

        top.copy(badge.at).addScaledVector(up, .068);
        for (let sIdx = 0; sIdx < 2; sIdx++) {
          const s = sIdx ? -1 : 1;
          from.copy(neck).addScaledVector(across, s * .074).addScaledVector(up, -.015).addScaledVector(front, .074);
          for (let eIdx = 0; eIdx < 2; eIdx++) {
            const e = eIdx ? 1 : -1;
            b.copy(from).addScaledVector(across, e * .011);
            rig.root.worldToLocal(b);
            badge.points.setXYZ(sIdx * 4 + eIdx, b.x, b.y, b.z);
            b.copy(top).addScaledVector(across, e * .0075);
            rig.root.worldToLocal(b);
            badge.points.setXYZ(sIdx * 4 + 2 + eIdx, b.x, b.y, b.z);
          }
        }
        badge.points.needsUpdate = true;
      }
    },
    dispose() { disposeSiddhantTree(root); }
  };
}

// Crisp extruded prism geometry for one half-arm of a mitered < or > chevron.
function siddhantArmGeo(quad, depth) {
  const half = depth * .5;
  const pos = [], idx = [];
  const pushQuad = (a, b, c, d, flip) => {
    const base = pos.length / 3;
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]);
    if (flip) idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
    else idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  const f = quad.map(([x, y]) => [x, y, half]);
  const b = quad.map(([x, y]) => [x, y, -half]);
  // Ensure front face winds CCW in XY (signed area > 0).
  const area = (quad[1][0] - quad[0][0]) * (quad[2][1] - quad[0][1]) - (quad[1][1] - quad[0][1]) * (quad[2][0] - quad[0][0]);
  const rev = area < 0;
  pushQuad(f[0], f[1], f[2], f[3], rev);
  pushQuad(b[0], b[1], b[2], b[3], !rev);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    pushQuad(f[i], b[i], b[j], f[j], rev);
  }
  const geo = new we();
  geo.setAttribute("position", new Ee(new Float32Array(pos), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Build a clean mitered < (side=-1) or > (side=1) bracket with anodized chassis & satin inlays.
function siddhantBracket(side, [upper, lower], shared) {
  const root = new x();
  const makeHalf = (sY, wOuter, wInner, apexOut, apexIn, xTip, yTip, depth, mat) => {
    const quad = [
      [side * apexOut, 0],
      [side * xTip, sY * yTip],
      [side * (xTip - wOuter), sY * (yTip - wInner)],
      [side * apexIn, 0]
    ];
    return new C(siddhantArmGeo(quad, depth), mat);
  };
  [upper, lower].forEach((color, i) => {
    const sY = i ? -1 : 1;
    // Outer anodized-gunmetal mitered chevron half-arm.
    const frame = makeHalf(sY, .14, .09, .24, .04, -.16, .54, .082, shared.housingMat);
    // Inset satin color bar running cleanly inside both front & back faces.
    const inlayMat = new E({color, emissive: color, emissiveIntensity: .36, roughness: .32, metalness: .18});
    const inlay = makeHalf(sY, .064, .041, .165, .078, -.168, .486, .094, inlayMat);
    root.add(frame, inlay);
  });
  root.name = "keynote-bracket";
  return root;
}

// Soft feathered alpha gradient textures for theatrical spotlight cone & floor pool.
function siddhantSpotTextures() {
  const coneTex = showcaseInk(128, 256, g => {
    const v = g.createLinearGradient(0, 0, 0, 256);
    v.addColorStop(0, "rgba(255,246,226,0)");
    v.addColorStop(0.18, "rgba(255,246,226,.72)");
    v.addColorStop(0.75, "rgba(255,240,210,.55)");
    v.addColorStop(1, "rgba(255,232,192,0)");
    g.fillStyle = v;
    g.fillRect(0, 0, 128, 256);
  });
  const poolTex = showcaseInk(256, 256, g => {
    const r = g.createRadialGradient(128, 128, 10, 128, 128, 124);
    r.addColorStop(0, "rgba(255,232,188,.95)");
    r.addColorStop(0.55, "rgba(255,222,172,.38)");
    r.addColorStop(1, "rgba(255,212,160,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 256, 256);
  });
  return {coneTex, poolTex};
}

// Brushed-steel dynamic stage mic with mesh grille ring and terracotta tape band.
function siddhantMic() {
  const root = new x();
  const body = new C(new D(.016, .011, .16, 14), new E({color: 0x22262f, roughness: .42, metalness: .55}));
  body.position.y = -.05;
  const collar = new C(new D(.021, .018, .022, 14), new E({color: brass, roughness: .32, metalness: .82}));
  collar.position.y = .028;
  const band = new C(new pe(.020, .0045, 6, 20), new E({color: builderClay, emissive: builderClay, emissiveIntensity: .28, roughness: .45}));
  band.position.y = .012;
  band.rotation.x = Math.PI / 2;
  const grille = new C(new w(.031, 16, 12), new E({color: 0xc2c8d2, roughness: .3, metalness: .85}));
  grille.scale.set(1, 1.12, 1);
  grille.position.y = .056;
  const ring = new C(new pe(.031, .0035, 6, 22), new E({color: 0x3b404c, roughness: .38, metalness: .72}));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = .054;
  root.add(body, collar, band, grille, ring);
  return root;
}

// Crisp Swiss-editorial light conference cards (no dark-box AI slop).
const drawEditorialSlide = (g, accentBar, kicker, line1, line2, variant) => {
  g.fillStyle = "#F7F3EC";
  g.fillRect(0, 0, 512, 320);
  // Subtle paper border rule.
  g.strokeStyle = "#DED5C7";
  g.lineWidth = 4;
  g.strokeRect(10, 10, 492, 300);
  // Crisp color bar at top.
  accentBar.forEach((ink, i) => {
    g.fillStyle = ink;
    g.fillRect(Math.floor(i * 512 / accentBar.length), 0, Math.ceil(512 / accentBar.length) + 1, 18);
  });
  showcaseText(g, kicker, 34, 62, "#625A4F", "700 20px system-ui, sans-serif");
  showcaseText(g, line1, 34, 128, "#1A1E26", "900 54px system-ui, sans-serif");
  if (line2) showcaseText(g, line2, 34, 182, variant === 0 ? "#4285F4" : "#D97757", "800 38px system-ui, sans-serif");
  if (variant === 0) {
    // Clean geometric Bauhaus/DevFest motif.
    const cols = gdgInk;
    cols.forEach((ink, i) => {
      g.fillStyle = ink;
      const bw = 64;
      const x0 = 34 + i * 76;
      const bh = 38 + (i % 2) * 28;
      g.fillRect(x0, 276 - bh, bw, bh);
    });
    g.strokeStyle = "#1A1E26";
    g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.moveTo(418, 214); g.lineTo(392, 240); g.lineTo(418, 266); g.stroke();
    g.beginPath(); g.moveTo(446, 214); g.lineTo(472, 240); g.lineTo(446, 266); g.stroke();
  } else {
    // Clean verification pill + architectural bars for Demo Day.
    g.fillStyle = "#D97757";
    g.fillRect(34, 218, 178, 44);
    showcaseText(g, "LIVE · BUILDER", 123, 247, "#F5EFE6", "800 19px system-ui, sans-serif", "center");
    g.fillStyle = "#1A1E26";
    g.fillRect(236, 224, 236, 8);
    g.fillStyle = "#CBC0AF";
    g.fillRect(236, 242, 184, 8);
    g.fillRect(236, 258, 130, 6);
  }
};

function siddhantFramedCard(name, w3, h3, draw, shared) {
  const holder = new x();
  holder.name = name;
  const frame = new C(shared.cardFrame, shared.housingMat);
  const backing = new C(shared.cardBack, shared.brassMat);
  backing.position.z = -.02;
  const tex = showcaseInk(512, 320, draw);
  const face = new C(shared.cardFace, new E({map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .18, roughness: .55, metalness: .02}));
  face.position.z = .021;
  holder.add(frame, backing, face);
  holder.scale.set(w3, h3, 1);
  return holder;
}

// Physical conference roll-up banner on a weighted matte-aluminum stand.
function siddhantRollup(name, draw, shared) {
  const stand = new x();
  stand.name = name;
  const base = new C(shared.cube, shared.housingMat);
  base.scale.set(.86, .08, .28);
  base.position.y = .04;
  const pole = new C(shared.rod, shared.steelMat);
  pole.scale.set(.018, 2.02, .018);
  pole.position.set(0, 1.04, -.06);
  const topBar = new C(shared.cube, shared.brassMat);
  topBar.scale.set(.82, .045, .04);
  topBar.position.set(0, 2.04, 0);
  const cloth = new C(shared.bannerFace, new E({map: showcaseInk(256, 640, draw), roughness: .78}));
  cloth.position.set(0, 1.06, .01);
  const shadow = new C(shared.shadowDisc, shared.shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = .008;
  shadow.scale.set(.68, .26, 1);
  stand.add(base, pole, topBar, cloth, shadow);
  return stand;
}

// Tactile walnut-and-brass keynote lectern with an angled aluminum presenter laptop.
function siddhantLectern(shared) {
  const root = new x();
  root.name = "keynote-lectern";
  const woodMat = new E({color: walnut, roughness: .62, metalness: .06});
  const slateMat = shared.housingMat;
  const brassMat = shared.brassMat;
  const steelMat = shared.steelMat;

  const plinth = new C(shared.cube, slateMat);
  plinth.scale.set(.74, .065, .52);
  plinth.position.y = .0325;
  const column = new C(shared.cube, woodMat);
  column.scale.set(.54, .98, .34);
  column.position.y = .55;
  const frontPanel = new C(shared.cube, slateMat);
  frontPanel.scale.set(.44, .78, .035);
  frontPanel.position.set(0, .54, .165);
  // Subtle four-color inlaid strip on the front facade (refined, not garish).
  gdgColors.forEach((col, i) => {
    const pip = new C(shared.cube, new E({color: col, emissive: col, emissiveIntensity: .35, roughness: .35}));
    pip.scale.set(.085, .022, .018);
    pip.position.set(-.15 + i * .1, .84, .185);
    root.add(pip);
  });
  const trim = new C(shared.cube, brassMat);
  trim.scale.set(.68, .028, .46);
  trim.position.y = 1.045;
  const desk = new C(shared.cube, woodMat);
  desk.scale.set(.68, .048, .44);
  desk.position.set(0, 1.07, 0);
  desk.rotation.x = .22;

  // Compact presenter laptop resting on the angled lectern top.
  const laptop = new x();
  laptop.position.set(0, 1.11, .02);
  laptop.rotation.x = .22;
  const base = new C(shared.cube, steelMat);
  base.scale.set(.32, .016, .22);
  const lid = new x();
  lid.position.set(0, .008, -.105);
  lid.rotation.x = -.32;
  const shell = new C(shared.cube, steelMat);
  shell.scale.set(.32, .20, .012);
  shell.position.y = .10;
  const bezel = new C(shared.cube, slateMat);
  bezel.scale.set(.30, .182, .008);
  bezel.position.set(0, .10, .004);
  const screen = new C(shared.cube, new h({color: builderCream}));
  screen.scale.set(.275, .156, .006);
  screen.position.set(0, .102, .008);
  const accent = new C(shared.cube, new h({color: builderClay}));
  accent.scale.set(.105, .016, .007);
  accent.position.set(-.07, .142, .009);
  const rule1 = new C(shared.cube, new h({color: 0x3b4250}));
  rule1.scale.set(.185, .012, .007);
  rule1.position.set(-.03, .108, .009);
  const rule2 = new C(shared.cube, new h({color: 0x9aa2ad}));
  rule2.scale.set(.13, .01, .007);
  rule2.position.set(-.058, .084, .009);
  lid.add(shell, bezel, screen, accent, rule1, rule2);
  laptop.add(base, lid);

  const shadow = new C(shared.shadowDisc, shared.shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = .008;
  shadow.scale.set(.56, .38, 1);

  root.add(plinth, column, frontPanel, trim, desk, laptop, shadow);
  return root;
}

class SiddhantKeynote extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "siddhant-keynote";
    this.dir = d.caster.facing || 1;
    this.home = d.caster.x;
    this.casterTf = {x: this.home, y: 0, z: 0, yaw: this.dir * 1.25};

    // Shared geometries & materials for clean draw setup and complete disposal.
    const shared = this.shared = {
      cube: new T(1, 1, 1),
      rod: new D(1, 1, 1, 10),
      shadowDisc: new ge(1, 24),
      cardFrame: new T(1.06, 1.08, .036),
      cardBack: new T(1.01, 1.02, .008),
      cardFace: new S(.97, .98),
      bannerFace: new S(.78, 1.92),
      housingMat: new E({color: slateDark, roughness: .42, metalness: .48}),
      steelMat: new E({color: 0xc5cbd6, roughness: .32, metalness: .72}),
      brassMat: new E({color: brass, emissive: 0x2b1e08, emissiveIntensity: .14, roughness: .3, metalness: .68}),
      shadowMat: new h({color: 0x160f08, transparent: true, opacity: .28, depthWrite: false})
    };

    this.lectern = siddhantLectern(shared);
    this.banners = [
      siddhantRollup("banner-devfest", g => {
        g.fillStyle = "#FAFBFD"; g.fillRect(0, 0, 256, 640);
        gdgInk.forEach((ink, i) => { g.fillStyle = ink; g.fillRect(i * 64, 0, 64, 24); });
        showcaseText(g, "DEVFEST", 128, 128, "#1A1E26", "900 44px system-ui, sans-serif", "center");
        showcaseText(g, "GOA · 2026", 128, 172, "#4285F4", "700 26px system-ui, sans-serif", "center");
        g.strokeStyle = "#1A1E26"; g.lineWidth = 14; g.lineCap = "round"; g.lineJoin = "round";
        g.beginPath(); g.moveTo(106, 260); g.lineTo(66, 304); g.lineTo(106, 348); g.stroke();
        g.beginPath(); g.moveTo(150, 260); g.lineTo(190, 304); g.lineTo(150, 348); g.stroke();
        gdgInk.forEach((ink, i) => { g.fillStyle = ink; g.fillRect(36 + i * 48, 430, 38, 118 - (i % 2) * 32); });
        showcaseText(g, "CODE · BUILD", 128, 594, "#4B5563", "700 20px system-ui, sans-serif", "center");
      }, shared),
      siddhantRollup("banner-builder", g => {
        g.fillStyle = "#F4EDE2"; g.fillRect(0, 0, 256, 640);
        g.fillStyle = "#D97757"; g.fillRect(0, 0, 256, 34);
        showcaseText(g, "BUILDER", 128, 126, "#2D1D16", "900 44px system-ui, sans-serif", "center");
        showcaseText(g, "CLUB · PCCE", 128, 170, "#D97757", "800 26px system-ui, sans-serif", "center");
        g.strokeStyle = "#D97757"; g.lineWidth = 16; g.lineCap = "round"; g.lineJoin = "round";
        g.beginPath(); g.moveTo(64, 340); g.lineTo(64, 248); g.lineTo(128, 298); g.lineTo(192, 248); g.lineTo(192, 340); g.stroke();
        g.fillStyle = "#2D1D16"; g.fillRect(42, 410, 172, 16);
        g.fillStyle = "#C9BBA6"; g.fillRect(42, 444, 138, 12);
        g.fillRect(42, 470, 108, 12);
        showcaseText(g, "DEMO NIGHT", 128, 594, "#6A4637", "800 22px system-ui, sans-serif", "center");
      }, shared)
    ];

    this.pair = [
      siddhantBracket(-1, [gdgColors[0], gdgColors[1]], shared),
      siddhantBracket(1, [gdgColors[2], gdgColors[3]], shared)
    ];

    this.cards = [
      siddhantFramedCard("slide-devfest", 1.06, .66, g =>
        drawEditorialSlide(g, gdgInk, "KEYNOTE · 01", "DEVFEST GOA", "BUILD TOGETHER", 0), shared),
      siddhantFramedCard("slide-demoday", 1.06, .66, g =>
        drawEditorialSlide(g, ["#D97757"], "BUILDER CLUB", "DEMO DAY", "FIRST TRY.", 1), shared)
    ];

    // Soft feathered warm tungsten keynote spotlight + floor pool.
    const {coneTex, poolTex} = siddhantSpotTextures();
    this.spotCone = new C(
      new D(.22, 1.56, 4.4, 28, 1, true),
      new h({map: coneTex, color: builderCream, transparent: true, opacity: 0, blending: 2, depthWrite: false, side: 2, toneMapped: false})
    );
    this.spotCone.position.y = 2.2;
    this.spotFloor = new C(
      shared.shadowDisc,
      new h({map: poolTex, color: 0xffe4b6, transparent: true, opacity: 0, blending: 2, depthWrite: false, toneMapped: false})
    );
    this.spotFloor.rotation.x = -Math.PI / 2;
    this.spotFloor.position.y = .016;

    // Focused warm projector beam firing from Siddhant's lectern to the rival.
    this.beam = new x();
    [[.065, builderCream, .9], [.15, builderClay, .45]].forEach(([rad, color, op]) => {
      const core = new C(
        new D(rad * .55, rad, 1, 20, 1, true),
        new h({color, transparent: true, opacity: op, blending: 2, depthWrite: false, side: 2, toneMapped: false})
      );
      core.rotation.z = Math.PI / 2;
      core.position.x = .5;
      this.beam.add(core);
    });
    this.beam.name = "keynote-beam";

    // Crisp tumbling geometric conference confetti (one InstancedMesh draw call).
    const chipCount = N ? 22 : 40;
    this.chips = [];
    this.chipMesh = new _(shared.cube, new h({toneMapped: false}), chipCount);
    this.chipMesh.visible = false;
    this.chipMesh.frustumCulled = false;
    const chipPalette = [...gdgColors, builderClay, builderCream, brass];
    const tmpCol = new Xe();
    for (let i = 0; i < chipCount; i++) {
      const ang = (i / chipCount) * Math.PI * 2;
      this.chips.push({
        ox: Math.cos(ang) * .28,
        oy: .1 + ((i * 19) % 100 / 100) * .25,
        oz: Math.sin(ang) * .18,
        vx: ((i * 73) % 100 / 100 - .5) * 5.4,
        vy: 2.5 + ((i * 37) % 100 / 100) * 4.0,
        vz: ((i * 53) % 100 / 100 - .5) * 2.4,
        rx: ((i * 29) % 100 / 100) * 8 - 4,
        ry: ((i * 41) % 100 / 100) * 8 - 4,
        sx: .092 + (i % 3) * .032,
        sy: .056 + ((i + 1) % 2) * .026
      });
      this.chipMesh.setColorAt(i, tmpCol.setHex(chipPalette[i % chipPalette.length]));
    }
    if (this.chipMesh.instanceColor) this.chipMesh.instanceColor.needsUpdate = true;

    this.mic = siddhantMic();
    this.root.add(this.lectern, ...this.banners, ...this.pair, ...this.cards, this.spotCone, this.spotFloor, this.beam, this.chipMesh, this.mic);
    d.scene.add(this.root);

    this.trails = gdgColors.map(color => new SkillRibbon(this.root, color, .042, .22));
    this.contact = new O();
    this.from = new O();
    this.grip = new O();
    this.eye = new O();
    this.aim = new O();
    this.tip = new O();
    this.crash = new O();
    this.chipObj = new v();
    this.hit = false;
  }

  parryOpen() {
    return this.t >= SIDDHANT_KEYNOTE.parry && this.t < SIDDHANT_KEYNOTE.hit;
  }

  step(dt) {
    if (this.parried) {
      this.root.visible = false;
      this.parryBurst();
      this.done = true;
      return;
    }
    const f = SIDDHANT_KEYNOTE, d = this.d, o = d.target, dir = this.dir;
    const old = this.t, t = this.t = Math.min(f.end, old + dt + 1e-10);
    const crossed = a => old < a && t >= a;
    const ease = (a, b) => skillEase((t - a) / (b - a));
    const beat = (a, b, c) => ease(a, b) * (1 - ease(b, c));

    const stageIn = skillSettle(t / .55, 6, 4.5);
    const stageOut = 1 - ease(f.end - .7, f.end);
    const stageShow = Math.max(.001, stageIn * stageOut);
    this.lectern.position.set(this.home + dir * .74, -.02 * (1 - stageShow), -.56);
    this.lectern.rotation.y = dir * .58;
    this.lectern.scale.setScalar(stageShow);

    this.banners.forEach((banner, i) => {
      const side = i ? 1 : -1;
      const enter = skillSettle((t - .12 - i * .08) / .52, 6, 4.8) * stageOut;
      banner.position.set(
        (this.home + o.x) * .5 + side * 2.92,
        0,
        -1.78 - i * .06
      );
      banner.rotation.y = -side * .26;
      banner.scale.set(Math.max(.001, enter), Math.max(.001, enter), Math.max(.001, enter));
    });

    const gather = ease(.1, .72);
    const wind = beat(.76, 1.24, f.brackets);
    const shove = ease(1.24, f.brackets) * (1 - ease(2.26, 2.7));
    const load = beat(2.38, 2.98, 3.46);
    const point = ease(3.26, 3.48) * (1 - ease(4.65, 5.25));
    const rest = 1 - ease(4.65, 5.3);

    const base = V(t, d.caster.char.id);
    const pose = F(base, {
      hipsT: .28 * shove - .32 * wind + .28 * point - .18 * load,
      spineT: .40 * shove - .48 * wind + .38 * point - .28 * load,
      spineF: .04 + .22 * shove - .14 * wind + .14 * point - .16 * load,
      headF: -.06 + .1 * wind,
      lShF: 1.05 + .7 * gather * (1 - shove) * (1 - point) + .42 * shove - .36 * point,
      lShO: .24 + .68 * gather * (1 - shove) * (1 - point) + .1 * shove,
      lEl: .92 - .62 * shove + .48 * point,
      lHand: 1,
      rShF: 1.32 + .42 * shove - .46 * wind + .24 * point - .28 * load,
      rShO: .2 + .48 * wind + .32 * load,
      rEl: 1.88 - 1.28 * shove * (1 - load) - 1.65 * point,
      rHand: .15
    });
    this.casterPose = I(base, skillStance(pose, .14 * shove - .09 * wind + .14 * point - .07 * load, .06 * wind + .05 * shove + .07 * load, 0), rest);
    this.casterTf.yaw = dir * (1.25 + .1 * shove + .1 * point);
    this.casterTf.x = this.home + dir * (.08 * shove + .04 * point) * rest;

    const pinned = t >= f.pinned && !this.hit;
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, o.char.id, [{at: f.brackets, flight: f.pinned - f.brackets}, {at: f.beam, flight: f.hit - f.beam}]);
      if (pinned) {
        this.targetPose = I(
          this.targetPose,
          F(this.targetPose, {lShF: .32, rShF: .32, lShO: .04, rShO: .04, lEl: .48, rEl: .48, headF: -.3, spineS: .045 * Math.sin(t * 30)}),
          ease(f.pinned, f.pinned + .15) * (1 - .78 * ease(f.parry, f.hit))
        );
      }
      this.targetChest(this.contact);
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), d.caster.x);
    }

    // Beveled metallic < > stage brackets launch along parabolic arcs and clamp the rival.
    const fly = skillEase((t - f.brackets) / (f.pinned - f.brackets));
    const snapped = skillSettle((t - f.pinned) / .28, 6, 4.4);
    this.pair.forEach((bracket, i) => {
      const s = i ? 1 : -1;
      const wide = 1.12 - .14 * gather + .24 * wind;
      const gone = this.hit ? skillEase((t - f.hit) / .52) : 0;
      const startX = this.home + s * wide - dir * .22 * wind;
      const endX = this.contact.x + s * (.96 - .36 * snapped);
      bracket.position.set(
        startX + (endX - startX) * fly + s * gone * 1.45,
        1.16 + .24 * Math.sin(Math.PI * fly) + gone * .48,
        .12 + .22 * Math.sin(Math.PI * fly) * s
      );
      bracket.rotation.set(0, dir * Math.PI * 2 * fly, s * (.08 * Math.sin(t * 6.5) * (1 - fly) + gone * 1.65));
      bracket.scale.setScalar(Math.max(.001, skillSettle((t - .12 - i * .1) / .48, 6, 4.2) * (1 + .12 * wind) * (1 - gone)));
      for (let j = 0; j < 2; j++) {
        this.tip.copy(bracket.position);
        this.tip.y += j ? -.34 : .34;
        this.trails[i * 2 + j].sample(t, t >= f.brackets && t < f.pinned + .1 ? this.tip : null);
      }
    });

    // Two framed editorial keynote placards rise cleanly side-by-side then tumble on impact.
    this.cards.forEach((card, i) => {
      const up = skillSettle((t - f.cards - i * .16) / .4, 6, 4.6);
      const drop = L((t - f.hit + .18 - i * .03) / .18);
      const age = t - f.hit;
      const x0 = this.contact.x + (i ? .62 : -.62) * dir;
      const hover = 2.12 + i * .1 + .025 * Math.sin(t * 5.2 + i * 2.1);
      if (this.hit) {
        const shot = skillRicochet(
          {x: this.crash.x + (i ? .35 : -.35) * dir, y: 1.25 + i * .26, z: .18},
          dir * (i ? -1.45 : 1.75),
          2.45 + i * .7,
          (i ? -.42 : .42),
          age, 11.2, .08
        );
        card.position.set(shot.x, shot.y, shot.z);
        card.rotation.set(age * (2.1 + i * .6), age * (1.2 - i * .4), dir * age * (i ? -2.9 : 3.2));
        card.scale.set(.98 * Math.max(.001, 1 - ease(f.hit + .85, f.hit + 1.35)), .61 * Math.max(.001, 1 - ease(f.hit + .85, f.hit + 1.35)), 1);
      } else {
        card.position.set(x0, hover - (hover - 1.35 - i * .1) * drop * drop, .06 + i * .12);
        card.rotation.set(-.05 * up + .26 * drop, dir * (i ? -.12 : .12), dir * (.03 * Math.sin(t * 4.5 + i) - .18 * drop));
        const sc = Math.max(.001, up);
        card.scale.set(.98 * sc, .61 * sc, 1);
      }
    });

    // Soft feathered overhead keynote spotlight locks onto the rival, then dims on impact.
    const spotOn = ease(.35, 1.0) * (1 - ease(f.hit + .08, f.hit + .85));
    const iris = 1 - .34 * ease(f.beam, f.hit);
    this.spotCone.position.set(this.contact.x, 2.2, 0);
    this.spotCone.scale.set(iris, 1, iris);
    this.spotCone.material.opacity = .22 * spotOn * (1 + .3 * ease(f.parry, f.hit));
    this.spotFloor.position.set(this.contact.x, .018, 0);
    this.spotFloor.scale.set(1.48 * iris, 1.08 * iris, 1);
    this.spotFloor.material.opacity = .42 * spotOn;

    // Warm projector beam during parry telegraph and climax hit.
    const charge = ease(f.beam, f.parry + .12);
    const firing = t >= f.hit - .09 && t < f.hit + .46;
    this.from.set(this.home + dir * .74, 1.34, -.04);
    this.beam.position.copy(this.from);
    const len = Math.max(.02, Math.abs(this.contact.x - this.from.x) * (firing ? ease(f.hit - .09, f.hit) : .12 * charge));
    const wid = firing ? 1.08 - ease(f.hit + .14, f.hit + .46) : .52 * charge;
    this.beam.scale.set(dir * len, wid, wid);
    this.beam.visible = !this.hit ? charge > .01 : firing;

    // Update bouncing geometric confetti after impact.
    if (this.hit) {
      const age = t - f.hit;
      const fade = Math.max(.001, 1 - ease(f.hit + 1.15, f.end));
      this.chipMesh.visible = fade > .01;
      for (let i = 0; i < this.chips.length; i++) {
        const ch = this.chips[i];
        const shot = skillRicochet(
          {x: this.crash.x + ch.ox, y: this.crash.y + ch.oy, z: this.crash.z + ch.oz},
          ch.vx, ch.vy, ch.vz, age, 10.6, .03, .42, 1.9
        );
        this.chipObj.position.set(shot.x, shot.y, shot.z);
        this.chipObj.rotation.set(age * ch.rx, age * ch.ry, age * (ch.rx * .6));
        this.chipObj.scale.set(ch.sx * fade, ch.sy * fade, .012);
        this.chipObj.updateMatrix();
        this.chipMesh.setMatrixAt(i, this.chipObj.matrix);
      }
      this.chipMesh.instanceMatrix.needsUpdate = true;
    }

    if (crossed(.12)) { d.audio.uiTap?.(); d.speech("caster", "Badges on. Welcome to PCCE."); }
    if (crossed(f.brackets)) { d.audio.whoosh?.(); d.cam.shake(.06, .15); }
    if (crossed(f.pinned)) {
      d.audio.sfx?.("stamp_slam", .62);
      d.cam.shake(.13, .17);
      d.fx.hitSpark?.(this.contact, .55, true, dir);
      d.popup("< RIVAL />", this.v3.set(o.x, 2.28, .3), "#8ab4ff");
    }
    if (crossed(f.beam)) { d.audio.sfx?.("shimmer", .5); d.speech("caster", "And now… the live demo!"); }
    if (crossed(f.hit)) {
      this.hit = true;
      this.crash.copy(this.contact);
      const hp = o.hp;
      this.landSuperHit(hp, dir, 3.3, 4.45);
      if (this.parried || this.done) { this.root.visible = false; return; }
      if (o.hp < hp) {
        d.fx.hitSpark?.(this.crash, 1.45, false, dir);
        d.flash("rgba(255,244,224,.30)", 105);
        d.fx.shockwave?.(this.crash, builderClay, .42, 1.38, true);
        d.cam.shake(.28, .28);
        d.audio.sfx?.("news_sting", .38);
        d.audio.thud?.();
        d.arena.cheer?.(.95);
        d.arena.paparazzi?.(7);
      }
    }

    // Keynote speaker framing → glide across with brackets → low dramatic lock → wide bow.
    const span = Math.abs(o.x - this.home), mid = (o.x + this.home) / 2;
    const across = ease(1.32, 2.15), low = beat(2.2, 2.95, 4.0), out = ease(3.85, 4.95);
    const focus = this.home + dir * .2 + (mid + dir * span * .18 - this.home - dir * .2) * across;
    const wide = Math.max(5.15, 3.25 + span * 1.08);
    d.cam.set(
      this.eye.set(
        focus + dir * (.92 * (1 - across) - .62 * low) + (mid - focus) * out,
        1.52 - .34 * low,
        4.15 + (wide - 4.15) * Math.max(across, out)
      ),
      this.aim.set(focus + (mid - focus) * out, 1.30 + .10 * low * (1 - out), 0),
      8, 42
    );
    if (t >= f.end) this.done = true;
  }

  afterVisuals() {
    const rig = this.d.casterRig;
    this.mic.visible = !!rig.handWorld && !this.parried && !this.done;
    if (!this.mic.visible) return;
    rig.handWorld("r", this.grip);
    this.mic.position.copy(this.grip);
    const out = skillEase((this.t - 3.25) / .2) * (1 - skillEase((this.t - 4.6) / .5));
    this.mic.rotation.set(.1, 0, -this.dir * (.24 + 1.1 * out));
  }

  dispose() {
    disposeSiddhantTree(this.root);
  }
}

superMoveRegistry.siddhant = SiddhantKeynote;
