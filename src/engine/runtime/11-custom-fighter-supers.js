/* Recovered game source. Shared bindings follow files.json order. */
// Injected into the local game module by install-deepam.mjs.
// Uses the existing cinematic-super interface and Three aliases from the local bundle.
class DeepamBookStorm extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "deepam-book-barrage";
    this.camPos = new O();
    this.camLook = new O();
    this.covers = [0x167f72, 0xce5932, 0x365ca3];
    this.impact = false;
    this.books = this.covers.map((cover, i) => {
      const book = new x();
      book.name = "deepam-book-" + i;
      const shade = new E({
        color: cover,
        roughness: .66
      });
      const paper = new E({
        color: 0xffefcf,
        roughness: .96
      });
      const foil = new E({
        color: 0xffd878,
        roughness: .42,
        metalness: .32
      });
      const mesh = (w, h, z, mat, px, py, pz) => {
        const m = new C(new T(w, h, z), mat);
        m.position.set(px, py, pz);
        m.castShadow = true;
        book.add(m);
      };
      mesh(.37, .065, .28, paper, 0, 0, 0);
      mesh(.40, .018, .31, shade, 0, .042, 0);
      mesh(.40, .018, .31, shade, 0, -.042, 0);
      mesh(.029, .10, .31, shade, -.195, 0, 0);
      mesh(.135, .007, .025, foil, .022, .054, -.035);
      mesh(.095, .007, .013, foil, .022, .054, .010);
      book.visible = false;
      this.root.add(book);
      return {
        book,
        from: new O(),
        to: new O(),
        at: .72 + i * .19,
        flight: .58 + i * .10,
        released: false
      };
    });
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t > 1.86 - .43 * 2.62 / 5 && this.t < 1.86;
  }
  pose(s, extend) {
    const base = V(s, this.d.caster.char.id);
    return extend ? F(base, {
      rShF: 1.50,
      rShO: -.16,
      rShT: .21,
      rEl: .07,
      rHand: .10,
      lShF: .60,
      lShO: .27,
      lEl: 1.19,
      lHand: .84,
      spineT: .35,
      spineF: .17,
      headT: -.04
    }) : F(base, {
      rShF: 2.14,
      rShO: .43,
      rShT: .49,
      rEl: 1.22,
      rHand: .9,
      lShF: .72,
      lShO: .22,
      lEl: 1.28,
      lHand: .89,
      spineT: -.32,
      spineF: -.09,
      headT: .08
    });
  }
  step(dt) {
    const d = this.d;
    this.t = Math.min(2.62, this.t + dt * 2.62 / 5 + 1e-10);
    const t = this.t,
      s = d.caster,
      target = d.target,
      dir = s.facing || 1;
    const smooth = x => {
      x = Math.min(1, Math.max(0, x));
      return x * x * (3 - 2 * x);
    };
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const guard = V(t, s.char.id);
    const wind = this.pose(t, false),
      release = this.pose(t, true);
    if (t < .58) this.casterPose = I(guard, wind, smooth(t / .54));else if (t < 1.28) {
      const pulse = Math.max(...this.books.map(b => Math.max(0, 1 - Math.abs(t - b.at) / .115)));
      this.casterPose = I(wind, release, smooth(pulse));
    } else this.casterPose = I(release, guard, smooth((t - 1.28) / .50));
    if (!this.impact) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, target.char.id), {
        headF: -.17,
        spineT: -.10
      });
    } else {
      this.targetPose = null;
      if (target.state !== "frozen") target.update(et(), s.x);
    }
    const hand = d.casterRig.handWorld("r", this.v1);
    const chest = d.targetRig.chestWorld(this.v2);
    for (let i = 0; i < this.books.length; i++) {
      const b = this.books[i],
        o = b.book;
      if (t < b.at) {
        o.visible = t > .22 + i * .04;
        o.position.copy(hand);
        o.position.y += .025 + i * .105;
        o.position.z += .07 + i * .033;
        o.rotation.set(.1, .38 * dir, -.12 * dir + i * .10);
        o.scale.setScalar(.82 + .18 * smooth((t - .20) / .24));
        continue;
      }
      if (!b.released) {
        b.released = true;
        b.from.copy(hand);
        b.from.z += .11;
        b.to.copy(chest);
        b.to.y += (i - 1) * .11;
        b.to.z += .10;
        d.audio.whoosh();
        d.fx.particles.emit(b.from, {
          count: 9,
          speed: 1.9,
          color: 0xffebba,
          life: .34,
          size: .035,
          gravity: 1.5,
          drag: 1.0
        });
      }
      const u = (t - b.at) / b.flight;
      o.visible = u < 1;
      if (u < 1) {
        const p = Math.min(1, Math.max(0, u));
        o.position.copy(b.from).lerp(b.to, p);
        o.position.y += Math.sin(Math.PI * p) * (.26 + .115 * i);
        o.rotation.set(p * 5.1 + i * .38, dir * (.32 + p * 3.9), -dir * p * (6.1 + i * .41));
      } else if (!b.landed) {
        b.landed = true;
        d.fx.particles.emit(b.to, {
          count: i === 2 ? 33 : 15,
          speed: i === 2 ? 4 : 2.1,
          color: i === 2 ? 0xffd878 : 0xffebba,
          life: .48,
          size: .06,
          gravity: 4.0,
          drag: 1.3
        });
        if (i === 2 && !this.impact) {
          this.impact = true;
          d.audio.thud();
          d.fx.shockwave(b.to, 0xffd878, .38, 1.15, true);
          d.cam.shake(.23, .27);
          d.popup("BOOK BARRAGE!", this.v3.set(target.x, 2.7, .35), "#ffda85");
          this.landSuperHit(target.hp, dir, 3.0, 4.3);
        }
      }
    }
    const middle = (s.x + target.x) / 2,
      spread = Math.abs(s.x - target.x);
    this.camLook.set(middle, 1.36, .18);
    this.camPos.set(middle - dir * .32, 2.13, Math.max(4.6, spread * .93 + 3.35));
    d.cam.set(this.camPos, this.camLook, 3, 45);
    if (t >= 2.62) this.done = true;
  }
  dispose() {
    this.d.scene.remove(this.root);
    const geos = new Set(),
      mats = new Set();
    this.root.traverse(o => {
      if (o.geometry) geos.add(o.geometry);
      if (o.material) mats.add(o.material);
    });
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
  }
}

// Hetav's props and fictional headline-card super. Injected by hetav-roster.mjs.
function HetavPart(root, w, h, d, mat, x0 = 0, y0 = 0, z0 = 0) {
  const mesh = new C(new T(w, h, d), mat);
  mesh.position.set(x0, y0, z0);
  mesh.castShadow = true;
  root.add(mesh);
  return mesh;
}
function HetavPhone() {
  const root = new x();
  root.name = "hetav-phone";
  const shell = new E({
    color: 0x1c263d,
    metalness: .24,
    roughness: .45
  });
  const screen = new E({
    color: 0x52edff,
    emissive: 0x228eb6,
    emissiveIntensity: .6,
    roughness: .42
  });
  const key = new E({
    color: 0xe5fbff,
    roughness: .5
  });
  HetavPart(root, .105, .205, .024, shell, 0, .065, 0);
  HetavPart(root, .083, .164, .006, screen, 0, .067, .014);
  for (let i = 0; i < 3; i++) HetavPart(root, .046, .009, .006, key, 0, .10 - i * .029, .019);
  return root;
}
function HetavLaptop() {
  const root = new x();
  root.name = "hetav-laptop";
  const shell = new E({
    color: 0x616c87,
    metalness: .42,
    roughness: .51
  });
  const panel = new E({
    color: 0x142137,
    roughness: .55
  });
  const light = new E({
    color: 0x4ce0ff,
    emissive: 0x226f9a,
    emissiveIntensity: .66,
    roughness: .42
  });
  HetavPart(root, .39, .041, .265, shell, 0, .01, .06);
  const hinge = new x();
  hinge.name = "hetav-laptop-hinge";
  hinge.position.set(0, .03, -.072);
  hinge.rotation.x = -.24;
  root.add(hinge);
  HetavPart(hinge, .39, .245, .025, shell, 0, .122, 0);
  HetavPart(hinge, .337, .182, .009, panel, 0, .126, .016);
  for (let i = 0; i < 3; i++) HetavPart(hinge, .22 - .04 * i, .015, .006, light, -.026, .177 - i * .047, .022);
  for (let row = 0; row < 3; row++) HetavPart(root, .285, .006, .012, panel, 0, .033, -.022 + row * .045);
  return {
    root,
    hinge
  };
}
const hetavGadgetRigs = new WeakMap();
function HetavTrackAttack(fighter, rig, phase) {
  if (fighter.char.id !== "hetav" || !rig?.root || !rig.hands) return;
  let p = hetavGadgetRigs.get(rig);
  if (!p) {
    const phone = HetavPhone(),
      laptop = HetavLaptop();
    p = {
      phone,
      laptop,
      v: new O(),
      worldQ: new Ve(),
      invRootQ: new Ve(),
      offset: new Ve()
    };
    phone.visible = false;
    laptop.root.visible = false;
    rig.root.add(phone, laptop.root);
    hetavGadgetRigs.set(rig, p);
  }
  const move = fighter.attack?.def?.id;
  const has = !!move && phase === "fight" && (fighter.state === "attack" || fighter.state === "jump") && move !== "landing";
  const laptop = has && /^(kick|uppercut|roundhouse|finisher|special2|sweep|airKick)$/.test(move);
  p.phone.visible = has && !laptop;
  p.laptop.root.visible = !!laptop;
  if (!has) return;
  const hand = rig.hands.r;
  if (!hand) {
    p.phone.visible = false;
    p.laptop.root.visible = false;
    return;
  }
  const prop = laptop ? p.laptop.root : p.phone;
  rig.root.updateWorldMatrix(true, false);
  hand.getWorldPosition(p.v);
  hand.getWorldQuaternion(p.worldQ);
  rig.root.worldToLocal(p.v);
  rig.root.getWorldQuaternion(p.invRootQ).invert();
  prop.position.copy(p.v);
  p.offset.setFromAxisAngle(new O(0, 1, 0), laptop ? .45 : -.22);
  prop.quaternion.copy(p.invRootQ).multiply(p.worldQ).multiply(p.offset);
  if (laptop) p.laptop.hinge.rotation.x = fighter.attackPhase === "startup" ? -.75 : -.21;
}
function HetavHeadline(text, accent) {
  const root = new x();
  root.name = "hetav-tech-headline";
  const backing = new E({
    color: 0x0a182c,
    roughness: .67
  });
  const rim = new E({
    color: accent,
    emissive: accent,
    emissiveIntensity: .47,
    roughness: .53
  });
  HetavPart(root, .69, .36, .035, backing);
  HetavPart(root, .70, .018, .043, rim, 0, .174, 0);
  HetavPart(root, .70, .018, .043, rim, 0, -.174, 0);
  HetavPart(root, .016, .36, .043, rim, -.345, 0, 0);
  HetavPart(root, .016, .36, .043, rim, .345, 0, 0);
  if (typeof document !== "undefined") {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#0b1730";
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = "#8dfaff";
      ctx.fillRect(23, 29, 84, 11);
      ctx.font = "bold 26px sans-serif";
      ctx.fillStyle = "#a2defa";
      ctx.fillText("TECH WIRE / LIVE", 126, 40);
      ctx.font = "900 47px sans-serif";
      ctx.fillStyle = "#f4fcff";
      ctx.fillText(text, 23, 121, 470);
      ctx.font = "bold 20px sans-serif";
      ctx.fillStyle = "#a2a9fe";
      ctx.fillText("HETAV  •  NEWS FLASH", 24, 188);
      ctx.fillStyle = "#3bdfff";
      ctx.fillRect(23, 221, 466, 6);
      const texture = new fe(canvas);
      texture.colorSpace = Le;
      const screen = new E({
        map: texture,
        emissiveMap: texture,
        emissive: 0x506070,
        emissiveIntensity: .7,
        roughness: .6
      });
      HetavPart(root, .65, .32, .008, screen, 0, 0, .023);
    }
  }
  return root;
}
class HetavTechNews extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "hetav-latest-tech-news";
    this.phone = HetavPhone();
    this.laptop = HetavLaptop();
    this.root.add(this.phone, this.laptop.root);
    const labels = ["BREAKING TECH", "NEW UPDATE", "TRENDING NOW"],
      colors = [0x49e9ff, 0xa47aff, 0x61ffb0];
    this.tiles = labels.map((text, i) => {
      const node = HetavHeadline(text, colors[i]);
      node.visible = false;
      this.root.add(node);
      return {
        node,
        from: new O(),
        to: new O(),
        launch: .73 + i * .19,
        fly: .48 + i * .12,
        released: false,
        landed: false
      };
    });
    this.pos = new O();
    this.look = new O();
    this.impact = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t > 1.66 - .27 * 2.52 / 5 && this.t < 1.66;
  }
  step(dt) {
    const d = this.d;
    this.t = Math.min(2.52, this.t + dt * 2.52 / 5 + 1e-10);
    const t = this.t,
      s = d.caster,
      target = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const ease = x => {
      x = Math.max(0, Math.min(1, x));
      return x * x * (3 - 2 * x);
    };
    const idle = V(t, s.char.id);
    const report = F(idle, {
      lShF: 1.25,
      lShO: .38,
      lEl: 1.45,
      lHand: .7,
      rShF: 1.15,
      rShO: .22,
      rEl: 1.26,
      rHand: .35,
      spineF: .05,
      headF: .18
    });
    const send = F(idle, {
      rShF: 1.54,
      rShO: -.20,
      rEl: .12,
      rHand: .24,
      lShF: .88,
      lEl: 1.2,
      lHand: .8,
      spineT: .38,
      spineF: .16,
      headF: .03
    });
    const pulse = Math.max(...this.tiles.map(b => Math.max(0, 1 - Math.abs(t - b.launch) / .13)));
    this.casterPose = t < .6 ? I(idle, report, ease(t / .52)) : t < 1.30 ? I(report, send, ease(pulse)) : I(send, idle, ease((t - 1.30) / .62));
    d.casterRig.handWorld("r", this.phone.position);
    d.casterRig.handWorld("l", this.laptop.root.position);
    this.phone.rotation.set(.08, dir * .22, -dir * .28);
    this.laptop.root.rotation.set(.10, dir * .15, .1);
    this.laptop.hinge.rotation.x = -1.16 + ease(t / .40) * .89;
    this.laptop.root.visible = t < 1.68;
    this.phone.visible = t < 1.38;
    if (!this.impact) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, target.char.id), {
        headF: -.15,
        spineT: -.10
      });
    } else {
      this.targetPose = null;
      if (target.state !== "frozen") target.update(et(), s.x);
    }
    for (let i = 0; i < this.tiles.length; i++) {
      const b = this.tiles[i],
        node = b.node;
      if (t < b.launch) continue;
      if (!b.released) {
        b.released = true;
        b.from.copy(this.phone.position);
        b.from.y += .10;
        d.targetRig.chestWorld(b.to);
        b.to.y += (i - 1) * .12;
        b.to.z += .09;
        d.audio.whoosh();
        d.fx.particles.emit(b.from, {
          count: 11,
          speed: 1.5,
          color: 0x4ff8ff,
          life: .31,
          size: .033,
          gravity: 1.0,
          drag: 1.3
        });
      }
      const u = Math.min(1, (t - b.launch) / b.fly);
      node.visible = u < 1;
      if (node.visible) {
        node.position.copy(b.from).lerp(b.to, u);
        node.position.y += Math.sin(Math.PI * u) * (.26 + i * .11);
        node.position.z += .24 * Math.sin(Math.PI * u);
        node.rotation.set(-.12 * Math.sin(u * 7), dir * .20 * Math.sin(Math.PI * 2 * u), dir * (.38 - i * .23) * (1 - u));
        node.scale.setScalar(.66 + .37 * ease(u / .34));
      } else if (!b.landed) {
        b.landed = true;
        d.fx.particles.emit(b.to, {
          count: i === 2 ? 34 : 15,
          speed: i === 2 ? 4.6 : 2.25,
          color: i === 2 ? 0x6beaff : 0xa47aff,
          life: .50,
          size: .053,
          gravity: 2.8,
          drag: 1.4
        });
        if (i === 2 && !this.impact) {
          this.impact = true;
          d.audio.thud();
          d.fx.shockwave(b.to, 0x62eaff, .36, 1.27, true);
          d.cam.shake(.23, .28);
          d.popup("LATEST TECH NEWS!", this.v3.set(target.x, 2.72, .38), "#6beaff");
          this.landSuperHit(target.hp, dir, 3, 4.2);
        }
      }
    }
    const mid = (s.x + target.x) / 2,
      span = Math.abs(s.x - target.x);
    d.cam.set(this.pos.set(mid - dir * .35, 2.13, Math.max(4.65, span * .93 + 3.3)), this.look.set(mid, 1.41, .12), 3, 45);
    if (t >= 2.52) this.done = true;
  }
  dispose() {
    this.d.scene.remove(this.root);
    const geo = new Set(),
      mat = new Set(),
      tex = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    for (const g of geo) g.dispose();
    for (const m of mat) {
      if (m.map) tex.add(m.map);
      m.dispose();
    }
    for (const t of tex) t.dispose();
  }
}

// The installer embeds this class in the game module with its Three.js imports.
// Only the cinematic rig moves across the stage. Keep simulation positions intact.
class ShadeEclipse extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = 'Shade Eclipse Break';
    this.dir = d.caster.facing || 1;
    this.start = d.caster.x;
    this.end = d.target.x;
    this.origin = this.end - this.dir * .91;
    this.casterTf = {
      x: this.start,
      y: 0,
      z: 0,
      yaw: this.dir * (Math.PI / 2 - .14)
    };
    this.casterClip = {
      name: 'eclipse_break',
      time: 0,
      fade: .07,
      open: 0
    };
    this.aim = new O();
    this.eye = new O();
    this.beat = 0;
    this.strikes = [1.38, 1.87, 2.48];
    this.ink = 0x090720;
    this.blue = 0x41eaff;
    this.purple = 0xa265ff;
    this.owned = new Set();
    const paint = (color, opacity = 1) => {
      const mat = new h({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        side: 2,
        toneMapped: false
      });
      this.owned.add(mat);
      return mat;
    };
    const draw = (group, shape, color, alpha, order = 1) => {
      const mesh = new C(shape, paint(color, alpha));
      mesh.renderOrder = order;
      group.add(mesh);
      this.owned.add(shape);
      return mesh;
    };
    // Deep indigo behind the fighters, then an occluded disk and rotating penumbra.
    this.veil = draw(this.root, new ge(49, 32), 0x060421, 0, -10);
    this.veil.position.set(this.end, 1, -1.48);
    this.orbit = new x();
    this.root.add(this.orbit);
    this.disk = draw(this.orbit, new ge(.945, 96), 0x030214, 1, -6);
    // A feathered corona sits behind the disk. Keep the glow in the
    // arena layer so neither the HUD nor nearby fighters get washed out.
    const surface = document.createElement('canvas');
    surface.width = surface.height = 256;
    const ctx = surface.getContext('2d'),
      halo = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (const [at, color] of [[0, '#3525ed00'], [.55, '#502cff88'], [.61, '#ceffff'], [.65, '#20dfffaa'], [.78, '#6439ff66'], [1, '#5422ff00']]) halo.addColorStop(at, color);
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, 256, 256);
    const texture = new fe(surface);
    texture.colorSpace = Le;
    this.owned.add(texture);
    this.corona = draw(this.orbit, new ge(1.55, 96), 0xffffff, .89, -7);
    this.corona.material.map = texture;
    this.halos = [.976, 1.017, 1.075, 1.19].map((r, i) => {
      const ring = draw(this.orbit, new pe(r, [.018, .009, .046, .003][i], 8, 96), i % 2 ? this.purple : this.blue, [.97, .88, .15, .64][i], -5);
      ring.position.z = .015;
      return ring;
    });
    this.arcs = Array.from({
      length: 8
    }, (_, i) => {
      const a = draw(this.orbit, new pe(1.10 + i % 4 * .06, .004 + i % 3 * .005, 5, 52, .34 + i % 3 * .33), i % 2 ? this.blue : this.purple, .83, -4);
      return a;
    });
    this.rays = Array.from({
      length: 32
    }, (_, i) => {
      const ray = draw(this.orbit, new T(1, 1, .002), i % 2 ? this.blue : this.purple, .68, -4);
      ray.rotation.z = i * Math.PI / 16;
      return ray;
    });
    this.slices = this.strikes.map((_, i) => {
      const node = new x();
      this.root.add(node);
      const color = i === 1 ? this.purple : this.blue;
      const meshes = [.088, .035, .008].map((width, j) => {
        const arc = draw(node, new pe(.98 + j * .055, width, 6, 56, 2.53), j === 1 ? 0xf5ffff : color, 0, 5 + j);
        arc.rotation.z = j * .15;
        return arc;
      });
      return {
        node,
        meshes
      };
    });
    // Take snapshots of the actual skinned pose, reusing geometry and textures.
    // Be is SkeletonUtils.clone. Each silhouette owns its bone palette.
    const rig = d.casterRig;
    this.ghosts = Array.from({
      length: N ? 2 : 4
    }, (_, i) => {
      const ghost = Be(rig.model),
        mat = paint(i % 2 ? this.purple : this.blue, 0);
      const bones = [];
      ghost.traverse(o => {
        if (o.isMesh) {
          o.material = mat;
          o.castShadow = false;
          o.receiveShadow = false;
          o.frustumCulled = false;
          o.renderOrder = 2;
        }
        if (o.isBone) bones.push([o, rig.model.getObjectByName(o.name)]);
      });
      mat.side = 0;
      ghost.visible = false;
      this.root.add(ghost);
      return {
        ghost,
        bones,
        mat,
        born: -10
      };
    });
    this.shots = [1.15, 1.23, 1.29, 1.35, 1.69, 1.76, 1.82, 1.86, 2.24, 2.32, 2.39, 2.45];
    this.next = 0;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 2.48 - .35 * 3.28 / 5 && this.t < 2.48;
  }
  sampleEcho(i) {
    const {
      ghost,
      bones,
      mat
    } = this.ghosts[i % this.ghosts.length];
    const rig = this.d.casterRig;
    for (const [dst, src] of bones) {
      dst.quaternion.copy(src.quaternion);
      dst.position.copy(src.position);
      dst.scale.copy(src.scale);
    }
    ghost.scale.copy(rig.body.scale);
    ghost.position.copy(rig.root.position);
    ghost.position.z -= .045;
    ghost.quaternion.copy(rig.root.quaternion);
    this.ghosts[i % this.ghosts.length].born = this.t;
    mat.opacity = .44;
  }
  step(dt) {
    const d = this.d,
      foe = d.target,
      dir = this.dir;
    const t = this.t = Math.min(3.28, this.t + dt * 3.28 / 5 + 1e-10),
      home = this.start,
      dest = this.origin;
    const clamp = x => Math.max(0, Math.min(1, x));
    const ease = (a, b) => {
      const v = clamp((t - a) / (b - a));
      return v * v * (3 - 2 * v);
    };
    const mix = (a, b, u) => a + (b - a) * u;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const inky = ease(.03, .75) * (1 - ease(2.48, 3.12));
    const dash = ease(1.12, 1.38),
      back = ease(2.75, 3.26);
    const wind = .36 * ease(.69, 1.1) * (1 - dash);
    const skip = .78 * ease(1.46, 1.69) * (1 - ease(1.69, 1.87)) + .98 * ease(1.94, 2.21) * (1 - ease(2.21, 2.48));
    this.casterTf.x = mix(mix(home, dest, dash) - dir * (wind + skip), home, back);
    this.casterTf.z = .17 * Math.sin(Math.PI * dash) + .2 * skip;
    this.casterTf.yaw = dir * (Math.PI / 2 - .14);
    this.casterClip.time = t;
    this.casterClip.open = ease(.04, .26) * (1 - ease(.63, .92));
    this.veil.material.opacity = .91 * inky;
    const center = mix((home + this.end) / 2, this.end - dir * .42, dash * (1 - back));
    this.orbit.position.set(center, 1.64, -.81);
    const pulse = this.strikes.reduce((s, k) => s + (t >= k ? Math.exp(-14 * (t - k)) : 0), 0);
    this.orbit.scale.setScalar(Math.max(.001, inky * (1.18 + .06 * Math.sin(t * 7) + .21 * pulse)));
    this.arcs.forEach((a, i) => a.rotation.z = i * 2.4 + t * (i % 2 ? -1 : 1) * (1.1 + i * .24));
    this.rays.forEach((r, i) => {
      const a = r.rotation.z,
        length = .042 + .09 * Math.pow(Math.cos(i * 1.9 + t * 3), 4) + pulse * (i % 3 ? .34 : .87);
      r.position.set(Math.cos(a) * (1.22 + length / 2), Math.sin(a) * (1.22 + length / 2), .01);
      r.scale.set(length, i % 4 ? .005 : .016, 1);
    });
    while (this.next < this.shots.length && t >= this.shots[this.next]) this.sampleEcho(this.next++);
    for (const {
      ghost,
      mat,
      born
    } of this.ghosts) {
      const age = (t - born) / .31;
      ghost.visible = age < 1;
      if (ghost.visible) {
        mat.opacity = .46 * (1 - age) ** 2;
        ghost.position.x -= dt * 3.28 / 5 * dir * .51;
      }
    }
    this.slices.forEach(({
      node,
      meshes
    }, i) => {
      const progress = (t - this.strikes[i] + .13) / .38;
      node.visible = progress > 0 && progress < 1;
      if (!node.visible) return;
      node.position.set(this.end - dir * .38, i === 2 ? 1.22 : 1.29, .37);
      node.rotation.set(i === 2 ? .12 : 1.18, dir * .24, (dir < 0 ? Math.PI : 0) + dir * ((i === 1 ? .5 : -1.72) + progress * (i === 1 ? -3.9 : 3.9)));
      node.scale.setScalar((i === 2 ? 1.27 : .89) * (.73 + .54 * progress));
      meshes.forEach((m, j) => m.material.opacity = Math.sin(progress * Math.PI) * [.26, 1, .82][j]);
    });
    if (this.beat < 3 && t >= this.strikes[this.beat]) {
      const i = this.beat++,
        last = i === 2;
      const hit = this.v3.set(this.end, foe.y + (last ? 1.54 : 1.36), .24);
      const color = i === 1 ? this.purple : this.blue;
      if (last) {
        this.landSuperHit(foe.hp, dir, 3.6, 6.15);
        if (this.done || foe.state === 'frozen') return;
      }
      d.fx.particles.emit(hit, {
        count: last ? 47 : 21,
        speed: last ? 6 : 3.8,
        color,
        life: .4,
        size: .056,
        gravity: 3,
        drag: 1.2
      });
      d.fx.shockwave(hit, color, last ? .41 : .22, last ? 1.62 : .75, true);
      d.audio.thud();
      d.cam.shake(last ? .29 : .115, last ? .27 : .105);
      if (last) {
        d.flash('rgba(112,217,255,.46)', 115);
        d.popup('ECLIPSE BREAK!', this.v2.set(this.end, 2.64, .2), '#74edff');
      }
    }
    if (this.beat < 3) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, foe.char.id), {
        spineF: -.49 * pulse,
        spineT: (this.beat === 1 ? .41 : -.39) * pulse,
        headF: -.42 * pulse
      });
    } else {
      this.targetPose = null;
      if (foe.state !== 'frozen') foe.update(et(), d.caster.x);
    }
    for (const at of [1.13, 1.68, 2.23]) if (t >= at && t - dt * 3.28 / 5 < at) d.audio.whoosh();
    const mid = (this.casterTf.x + foe.x) * .5;
    this.aim.set(mid, 1.16 + .62 * ease(2.47, 2.78) * (1 - back), .04);
    this.eye.set(mid - dir * .34, 1.62 - .54 * ease(1, 1.38) + .9 * back, 3.23 + Math.abs(foe.x - this.casterTf.x) * .84 + .82 * ease(2.44, 2.76));
    d.cam.set(this.eye, this.aim, 6, 44);
    if (t >= 3.28) this.done = true;
  }
  dispose() {
    this.d.scene.remove(this.root);
    for (const {
      ghost
    } of this.ghosts) ghost.traverse(o => o.skeleton?.dispose());
    for (const obj of this.owned) obj.dispose();
  }
}

// Fictional quadcopter props for the game's cinematic. No device controls.
const kennethFinishedRigs = new WeakSet();
function KennethFinishRig(rig) {
  if(!rig?.model||kennethFinishedRigs.has(rig))return;
  kennethFinishedRigs.add(rig);
  rig.model.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const soften=m=>{
      if(!m?.isMeshStandardMaterial)return m;
      const out=m.clone();
      out.roughness=Math.max(.69,m.roughness);out.metalness=Math.min(.12,m.metalness);
      out.normalScale?.multiplyScalar(.80);return out;
    };
    o.material=Array.isArray(o.material)?o.material.map(soften):soften(o.material);
  });
}
const kennethColors=[0x68d4d7,0xffb353,0x79aaff,0xff9673,0x73ceb4];
function KennethToyDrone(accent,index) {
  const g=new x();g.name="kenneth-quadcopter-"+(index+1);
  const mat=(color,opts={})=>new E({color,roughness:.59,...opts});
  const hull=mat(0xf4e7d1),frame=mat(0x242d3a),ridge=mat(0x3c4a5c),lens=mat(0x263948,{roughness:.27,metalness:.12});
  const tip=mat(accent),nav=mat(accent,{emissive:accent,emissiveIntensity:.52});
  const blur=mat(accent,{transparent:true,opacity:.13,depthWrite:false,side:2});
  const box=(parent,w,h,z,material,px,py,pz)=>{
    const m=new C(new T(w,h,z),material);m.position.set(px,py,pz);parent.add(m);return m;
  };
  const cyl=(radius,h,material,px,py,pz)=>{
    const m=new C(new D(radius,radius,h,14),material);m.position.set(px,py,pz);g.add(m);return m;
  };
  box(g,.29,.112,.44,frame,0,0,.014);
  box(g,.276,.081,.383,hull,0,.055,.026);
  box(g,.081,.015,.319,tip,0,.103,.037);
  box(g,.210,.066,.081,hull,0,.021,.246);
  box(g,.162,.058,.027,frame,0,.038,.289);
  box(g,.051,.025,.014,nav,0,.044,.308);
  const eye=cyl(.053,.051,lens,0,-.043,.247);eye.rotation.x=Math.PI/2;
  box(g,.043,.038,.071,frame,0,-.041,.213);
  for(const side of [-1,1]){
    box(g,.031,.106,.036,ridge,side*.106,-.088,-.074);
    box(g,.031,.106,.036,ridge,side*.106,-.088,.127);
    box(g,.051,.024,.258,frame,side*.106,-.147,.027);
    box(g,.076,.019,.026,tip,side*.098,.099,.138);
  }
  const rotors=[];
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const px=sx*.308,pz=sz*.303;
    const arm=box(g,.346,.043,.060,ridge,sx*.200,.014,sz*.201);
    arm.rotation.y=-sx*sz*.73;
    box(g,.073,.045,.064,hull,px*.77,.038,pz*.78).rotation.y=-sx*sz*.73;
    cyl(.077,.074,frame,px,.039,pz);
    cyl(.046,.021,tip,px,.083,pz);
    // Fixed outer guards make it obvious these are four separate rotors.
    const guard=new C(new pe(.156,.011,5,22),frame);
    guard.name="quad-guard";guard.rotation.x=Math.PI/2;guard.position.set(px,.097,pz);g.add(guard);
    const r=new x();r.name="quad-rotor";r.position.set(px,.104,pz);g.add(r);rotors.push(r);
    box(r,.273,.008,.028,frame,0,0,0).rotation.y=.09;
    for(const sign of [-1,1])box(r,.048,.010,.030,tip,sign*.112,.002,sign*.011).rotation.y=.09;
    const smear=new C(new pe(.104,.005,4,19,Math.PI*1.33),blur);
    smear.rotation.x=Math.PI/2;smear.position.set(0,.003,0);r.add(smear);
    box(g,.042,.031,.036,nav,px,.026,pz+sz*.068);
  }
  return {g,rotors};
}
class KennethDroneSwarm extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="kenneth-drone-swarm";
    this.drones=kennethColors.map((color,i)=>{
      const b=KennethToyDrone(color,i);this.root.add(b.g);b.g.visible=false;
      return {...b,color,spawned:false};
    });
    this.focus=new O();this.camPos=new O();this.camLook=new O();
    this.hit=false;this.called=false;this.staged=false;
    this.origin=d.caster.x;this.targetX=d.target.x;this.dir=d.caster.facing||1;
    d.scene.add(this.root);
  }
  parryOpen(){return this.t>=3.58&&this.t<3.89;}
  step(dt){
    if(this.parried){this.parryBurst();this.done=true;return;}
    const before=this.t,t=this.t=Math.min(5,before+dt+1e-10);
    const d=this.d,s=d.caster,o=d.target,dir=this.dir;
    const clamp=v=>Math.max(0,Math.min(1,v));
    const ease=(a,b)=>{const p=clamp((t-a)/(b-a));return p*p*(3-2*p);};
    const rise=ease(.12,.62),point=ease(1.66,2.19),recover=ease(4.11,4.85);
    const base=V(t,s.char.id);
    const gesture=F(base,{rShF:.85+1.01*point,rShO:.19,rEl:1.36-.95*point,rWf:-.09,rHand:.27,
      lShF:.79-.20*point,lShO:.25,lEl:1.29,lHand:.56,headF:-.14*rise,headT:.18,spineF:.08+.15*point});
    this.casterPose=I(base,gesture,rise*(1-recover));
    if(!this.called&&t>.34){this.called=true;d.speech?.("caster","Up we go.");}
    if(!this.staged&&t>2.27){this.staged=true;d.speech?.("caster","Sky Circuit, go!");d.audio.whoosh();}
    if(!this.hit){
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,o.char.id),{headF:-.19,spineF:-.08-.10*point,lEl:1.53,rEl:1.56});
    }else{
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),s.x);
    }
    for(let i=0;i<this.drones.length;i++){
      const b=this.drones[i],rank=i-2,launch=.41+.125*i,sweepAt=2.23+.11*Math.abs(rank);
      const climb=ease(launch,launch+.72),spread=ease(launch+.28,1.87),pass=ease(sweepAt,3.89+Math.abs(rank)*.043),exit=ease(3.89,4.79);
      const curve=Math.sin(Math.PI*pass),hover=t*5.35+i*.89;
      const fan=rank*.60*(.23+.77*spread)*(1-.56*pass);
      const travel=this.origin+(this.targetX-this.origin)*pass;
      b.g.visible=t>=launch&&t<4.85;
      if(!b.g.visible)continue;
      b.g.position.set(travel+dir*(fan+.19+.10*Math.sin(hover)+exit*(1.05+i*.22)),
        1.02+climb*(.73+.15*Math.abs(rank))+.55*curve-.33*pass+exit*(.71+i*.11)+.059*Math.sin(hover),
        .30+rank*.185*spread+.127*Math.cos(hover)+.27*curve+.42*exit);
      b.g.rotation.set(-.11-.13*climb+.35*curve-.24*exit,
        dir*(.22+.77*curve)+rank*.095*(1-pass),dir*(-.28*curve+.21*exit)+.105*Math.cos(hover));
      const hero=i===2?1.10:1;
      b.g.scale.setScalar(hero*(.44+.52*climb)*(1-.88*exit));
      b.rotors.forEach((r,k)=>{r.rotation.y=(k%2?1:-1)*(t*34+i*.48+k*.21);});
      if(!b.spawned){
        b.spawned=true;
        d.fx.particles.emit(b.g.position,{count:7,speed:1.1,color:b.color,life:.25,size:.027,gravity:.4,drag:1.5});
      }
    }
    if(!this.hit&&before<3.89&&t>=3.89){
      this.hit=true;d.targetRig.chestWorld(this.focus);
      d.audio.thud();d.fx.shockwave(this.focus,0x79e0d7,.35,1.35,true);
      d.fx.particles.emit(this.focus,{count:31,speed:4.1,color:0xffce88,life:.46,size:.040,gravity:2.4,drag:1.3});
      d.cam.shake(.20,.24);d.popup("DRONE SWARM!",this.focus.clone().set(o.x,2.65,.38),"#b4f2e3");
      this.landSuperHit(o.hp,dir,3,4.2);
    }
    const mid=(this.origin+this.targetX)*.5,reveal=ease(1.48,2.52);
    const shot=this.origin+(mid-this.origin)*reveal;
    d.cam.set(this.camPos.set(shot-dir*(.44-.13*point),2.05+.28*point,
      3.63+reveal*Math.max(.97,Math.abs(this.targetX-this.origin)*.75)),this.camLook.set(shot,1.55+.25*point,.18),4,43);
    if(t>=5)this.done=true;
  }
  dispose(){
    this.root.removeFromParent();
    const geos=new Set(),mats=new Set();
    this.root.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)mats.add(o.material);});
    geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
  }
}

// Original gift-box props and a six-second, game-only cinematic.
function AbhishekGift(color, ribbon) {
  const box = new x();
  box.name = "abhishek-goodie";
  const paper = new E({
    color,
    roughness: .76
  });
  const trim = new E({
    color: ribbon,
    roughness: .43,
    emissive: ribbon,
    emissiveIntensity: .12
  });
  const tag = new E({
    color: 0xfff4ca,
    roughness: .60
  });
  HetavPart(box, .285, .243, .242, paper, 0, -.023, 0);
  HetavPart(box, .307, .058, .259, paper, 0, .119, 0);
  HetavPart(box, .061, .273, .010, trim, 0, .007, .124);
  HetavPart(box, .061, .273, .010, trim, 0, .007, -.124);
  HetavPart(box, .012, .271, .059, trim, .148, .007, 0);
  HetavPart(box, .012, .271, .059, trim, -.148, .007, 0);
  HetavPart(box, .302, .010, .057, trim, 0, .152, 0);
  HetavPart(box, .059, .010, .261, trim, 0, .152, 0);
  for (const side of [-1, 1]) HetavPart(box, .102, .017, .053, trim, side * .042, .177, 0).rotation.z = side * .5;
  HetavPart(box, .085, .057, .013, tag, .086, .087, .134).rotation.z = -.24;
  return box;
}
class AbhishekAmbassador extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "abhishek-ambassador";
    const slots = [[0xa63944, 0xffd879], [0x15765f, 0xffe7a0], [0x323a81, 0x87e6ff], [0xe4852b, 0xffedb0]];
    this.goods = slots.map(([color, ribbon], i) => {
      const model = AbhishekGift(color, ribbon);
      model.visible = false;
      this.root.add(model);
      return {
        model,
        ribbon,
        at: [1.24, 2.04, 2.86, 3.69][i],
        flight: [.76, .85, .85, 1.10][i],
        from: new O(),
        to: new O(),
        released: false,
        landed: false
      };
    });
    this.pos = new O();
    this.look = new O();
    this.hit = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 4.46 && this.t < 4.79;
  }
  step(dt) {
    this.t = Math.min(6, this.t + dt + 1e-10);
    const d = this.d,
      t = this.t,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const clamp = v => Math.min(1, Math.max(0, v)),
      smooth = v => {
        const a = clamp(v);
        return a * a * (3 - 2 * a);
      };
    const idle = V(t, s.char.id);
    const present = F(idle, {
      rShF: 1.64,
      rShO: .23,
      rEl: 1.71,
      rHand: .64,
      lShF: 1.27,
      lShO: .20,
      lEl: 1.57,
      lHand: .53,
      spineF: .05,
      headF: .02
    });
    const toss = F(idle, {
      rShF: 1.78,
      rShO: -.12,
      rEl: .17,
      rHand: .13,
      lShF: 1.22,
      lShO: .24,
      lEl: 1.42,
      lHand: .55,
      spineF: .18,
      spineT: .28,
      headF: -.08
    });
    const flourish = F(idle, {
      lShF: 1.33,
      lShO: .50,
      lEl: .68,
      rShF: 1.62,
      rShO: .58,
      rEl: .44,
      spineF: .15,
      headF: .15
    });
    const pulse = Math.max(0, ...this.goods.map(g => smooth(1 - Math.abs(t - g.at) / .26)));
    this.casterPose = t < .71 ? I(idle, present, smooth(t / .64)) : t < 4.37 ? I(present, toss, pulse) : I(I(present, flourish, smooth((t - 4.37) / .45)), idle, smooth((t - 5.15) / .72));
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, o.char.id), {
        headF: -.18,
        spineT: -.09
      });
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    d.casterRig.handWorld("r", this.v1);
    d.casterRig.handWorld("l", this.v2);
    for (let i = 0; i < this.goods.length; i++) {
      const b = this.goods[i],
        g = b.model,
        last = i === this.goods.length - 1;
      if (t < b.at) {
        const first = this.goods.findIndex(x => !x.released),
          slot = i - Math.max(0, first);
        g.visible = t >= .27 + i * .08;
        if (g.visible) {
          g.position.copy(slot === 0 ? this.v1 : this.v2);
          g.position.y += .09 + slot * .105;
          g.position.z += .07 + slot * .052;
          g.rotation.set(.06, dir * .19, dir * (-.11 + slot * .14));
          g.scale.setScalar(smooth((t - .21 - i * .08) / .29) * (.91 - .09 * slot));
        }
        continue;
      }
      if (!b.released) {
        b.released = true;
        b.from.copy(this.v1);
        b.from.y += .13;
        b.from.z += .09;
        d.targetRig.chestWorld(b.to);
        b.to.y += i % 2 * .20 - .06;
        b.to.z += .14;
        d.audio.whoosh();
        d.fx.particles.emit(b.from, {
          count: 10,
          speed: 1.8,
          color: b.ribbon,
          life: .42,
          size: .035,
          gravity: 1.2,
          drag: 1.2
        });
      }
      const u = clamp((t - b.at) / b.flight);
      g.visible = u < 1;
      if (g.visible) {
        g.position.copy(b.from).lerp(b.to, u);
        g.position.y += Math.sin(Math.PI * u) * (.44 + i * .13);
        g.position.z += Math.sin(Math.PI * u) * (.24 + i * .04);
        g.rotation.set(u * (3.8 + i * .45), dir * (.22 + u * 4.1), dir * (.28 - u * (3.6 + i * .20)));
        g.scale.setScalar(.92 + smooth(u / .65) * .24);
      } else if (!b.landed) {
        b.landed = true;
        d.fx.particles.emit(b.to, {
          count: last ? 55 : 21,
          speed: last ? 4.8 : 2.5,
          color: b.ribbon,
          life: last ? .80 : .55,
          size: .058,
          gravity: 3.0,
          drag: 1.2
        });
        d.fx.shockwave(b.to, b.ribbon, last ? .36 : .15, last ? 1.45 : .62, true);
        if (last && !this.hit) {
          this.hit = true;
          d.audio.thud();
          d.cam.shake(.23, .29);
          d.popup("AMBASSADOR KE SAMNE!", this.v3.set(o.x, 2.65, .41), "#ffe09e");
          this.landSuperHit(o.hp, dir, 3.0, 4.25);
        }
      }
    }
    const mid = (s.x + o.x) / 2,
      span = Math.abs(s.x - o.x),
      intro = 1 - smooth(t / 1.1);
    d.cam.set(this.pos.set(mid - dir * (.26 + intro * .69), 2.13 + intro * .19, Math.max(4.65, span * .94 + 3.2) - intro * .27), this.look.set(mid - dir * intro * .34, 1.44, .15), 3, 44);
    if (t >= 6) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(o => o.dispose());
    mat.forEach(o => o.dispose());
  }
}

// Fictional, fully offline laptop and stylized Claude-inspired sunburst.
function AryanBurst(scale = 1) {
  const g = new x();
  g.name = "aryan-claude-sunburst";
  g.scale.setScalar(scale);
  const bright = new E({
    color: 0xe29371,
    emissive: 0xae492d,
    emissiveIntensity: .92,
    roughness: .58
  });
  const sand = new E({
    color: 0xffd4a8,
    emissive: 0xc46840,
    emissiveIntensity: .47,
    roughness: .60
  });
  const rays = [[.05, .31, .063], [.52, .25, .059], [1.02, .35, .065], [1.62, .36, .060], [2.14, .29, .064], [2.67, .34, .061], [3.14, .28, .064], [3.68, .34, .057], [4.21, .30, .063], [4.73, .37, .065], [5.27, .30, .061], [5.84, .32, .060]];
  const arms = rays.map(([a, len, w], i) => {
    const joint = new x();
    joint.rotation.z = a;
    g.add(joint);
    const mid = .063 + len * .5;
    HetavPart(joint, len, w, .057, i % 4 === 1 ? sand : bright, mid, 0, 0);
    HetavPart(joint, .043, w * .81, .052, bright, .063 + len, 0, 0).rotation.z = i % 2 ? .21 : -.21;
    return joint;
  });
  HetavPart(g, .17, .165, .068, bright).rotation.z = .31;
  return {
    g,
    arms
  };
}
function AryanLaptop() {
  const g = new x();
  g.name = "aryan-work-laptop";
  const shell = new E({
    color: 0x414962,
    roughness: .49,
    metalness: .32
  });
  const keycap = new E({
    color: 0x252232,
    roughness: .69
  });
  const active = new E({
    color: 0xffaa83,
    emissive: 0xbe4d24,
    emissiveIntensity: .83
  });
  const board = new E({
    color: 0x210e1b,
    roughness: .66
  });
  HetavPart(g, .48, .047, .297, shell, 0, 0, .058);
  const lid = new x();
  lid.position.set(0, .029, -.083);
  g.add(lid);
  HetavPart(lid, .478, .275, .029, shell, 0, .131, 0);
  HetavPart(lid, .430, .231, .012, board, 0, .132, .021);
  for (let i = 0; i < 4; i++) HetavPart(lid, .126 - i * .021, .013, .010, i === 0 ? active : shell, -.088, .182 - i * .033, .030);
  const mark = AryanBurst(.20);
  mark.g.position.set(.119, .130, .035);
  lid.add(mark.g);
  const keys = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 7; col++) {
    const k = HetavPart(g, .041, .009, .022, keycap, (col - 3) * .052, .028, .004 + row * .040);
    keys.push(k);
  }
  HetavPart(g, .137, .007, .050, board, 0, .027, .169);
  return {
    g,
    lid,
    mark,
    keys,
    keycap,
    active
  };
}
class AryanClaudeMax extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "aryan-claude-max";
    this.laptop = AryanLaptop();
    this.root.add(this.laptop.g);
    this.mark = AryanBurst();
    this.mark.g.visible = false;
    this.root.add(this.mark.g);
    this.ghosts = [AryanBurst(), AryanBurst()];
    for (const v of this.ghosts) {
      v.g.visible = false;
      this.root.add(v.g);
    }
    this.from = new O();
    this.to = new O();
    this.eye = new O();
    this.aim = new O();
    this.released = false;
    this.hit = false;
    this.typed = false;
    this.keyBeat = -1;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.42 && this.t < 3.75;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const clip = x => Math.max(0, Math.min(1, x)),
      ease = x => {
        const v = clip(x);
        return v * v * (3 - 2 * v);
      };
    const rest = V(t, s.char.id),
      tap = Math.sin(t * 31),
      tap2 = Math.sin(t * 29 + 1.5);
    const typing = t > .56 && t < 2.40;
    const work = F(rest, {
      lShF: 1.23,
      lShO: .19,
      lEl: 1.37 + (typing ? .12 * tap : 0),
      lWf: .22,
      lHand: .49,
      rShF: 1.27,
      rShO: .18,
      rEl: 1.35 + (typing ? .13 * tap2 : 0),
      rWf: .24,
      rHand: .5,
      spineF: .13,
      headF: .27
    });
    const send = F(rest, {
      rShF: 1.60,
      rShO: .08,
      rEl: .45,
      rHand: .42,
      lShF: 1.15,
      lShO: .19,
      lEl: 1.43,
      spineF: .10,
      spineT: .19,
      headF: -.06
    });
    this.casterPose = t < .54 ? I(rest, work, ease(t / .52)) : t < 2.35 ? work : t < 3.26 ? I(work, send, ease((t - 2.35) / .44)) : I(send, rest, ease((t - 3.26) / 1.45));
    d.casterRig.handWorld("r", this.v1);
    d.casterRig.handWorld("l", this.v2);
    const l = this.laptop;
    l.g.position.copy(this.v1).lerp(this.v2, .50);
    l.g.position.y -= .07;
    l.g.position.z += .10;
    l.g.rotation.set(-.095, dir * .29, .04 * dir);
    l.g.scale.setScalar(Math.max(.001, ease(t / .43) * (1 - ease((t - 4.19) / .57))));
    l.g.visible = t < 4.76;
    l.lid.rotation.x = -1.48 + ease((t - .10) / .49) * 1.25 - ease((t - 4.10) / .53) * 1.19;
    l.mark.g.rotation.z = t * .32;
    l.mark.g.scale.setScalar(.19 + (typing ? Math.max(0, tap) * .027 : 0));
    const beat = Math.floor((t - .56) * 15);
    if (typing && beat !== this.keyBeat) {
      this.typed = true;
      this.keyBeat = beat;
    }
    for (let i = 0; i < l.keys.length; i++) l.keys[i].material = typing && (i === (beat * 5 + 3) % 21 || i === (beat * 3 + 13) % 21) ? l.active : l.keycap;
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, o.char.id), {
        headF: -.17,
        spineT: -.12
      });
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    if (t >= 2.48 && !this.released) {
      this.released = true;
      l.lid.getWorldPosition(this.from);
      this.from.y += .18;
      this.from.z += .07;
      d.targetRig.chestWorld(this.to);
      this.to.y += .08;
      this.to.z += .17;
      d.audio.whoosh();
      d.fx.particles.emit(this.from, {
        count: 18,
        speed: 1.8,
        color: 0xe59770,
        life: .46,
        size: .041,
        gravity: .55,
        drag: 1.3
      });
    }
    if (this.released) {
      const show = (v, lag, shrink) => {
        const raw = (t - 2.48 - lag) / 1.27,
          u = clip(raw),
          p = ease(u);
        v.g.visible = raw >= 0 && raw < 1;
        if (!v.g.visible) return;
        v.g.position.copy(this.from).lerp(this.to, p);
        v.g.position.y += Math.sin(Math.PI * p) * .58;
        v.g.position.z += Math.sin(Math.PI * p) * (.24 + lag);
        v.g.rotation.set(.13 * Math.sin(p * 7), dir * .35 * Math.sin(p * 7), dir * (t * 2.4 + lag));
        v.g.scale.setScalar((.20 + .84 * ease(u / .39)) * shrink * (1 - .61 * ease((u - .88) / .12)));
        v.arms.forEach((a, i) => a.scale.x = .90 + .20 * Math.sin(t * 11 + i * .65));
      };
      show(this.mark, 0, 1.04);
      this.ghosts.forEach((v, i) => show(v, .10 + i * .12, .61 - i * .19));
    }
    if (!this.hit && t >= 3.75) {
      this.hit = true;
      d.audio.thud();
      d.cam.shake(.19, .23);
      for (const color of [0xfab486, 0xe9936a]) d.fx.particles.emit(this.to, {
        count: 19,
        speed: 4,
        color,
        life: .59,
        size: .056,
        gravity: 2.1,
        drag: 1.3
      });
      d.fx.shockwave(this.to, 0xe89d78, .36, 1.28, true);
      d.popup("MERE PAAS CLAUDE PRO MAX HAI!", this.v3.set(o.x, 2.68, .4), "#ffbf9b");
      this.landSuperHit(o.hp, dir, 3, 4.15);
    }
    const mid = (s.x + o.x) / 2,
      span = Math.abs(o.x - s.x),
      zoom = 1 - ease((t - 1.90) / .88);
    d.cam.set(this.eye.set(mid - dir * (.25 + zoom * .64), 2.27 + zoom * .17, Math.max(4.55, span * .93 + 3.23) - zoom * .46), this.aim.set(mid - dir * zoom * .46, 1.43, .16), 3, 43);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    mat.add(this.laptop.active);
    mat.add(this.laptop.keycap);
    geo.forEach(o => o.dispose());
    mat.forEach(o => o.dispose());
  }
}

// Fictional off-network phone call and in-arena comic text.
function TusharCallPhone() {
  const g = new x();
  g.name = "tushar-call-phone";
  const dark = new E({
    color: 0x27223a,
    roughness: .48,
    metalness: .24
  });
  const edge = new E({
    color: 0x7050bf,
    roughness: .55
  });
  const screen = new E({
    color: 0x233065,
    emissive: 0x231858,
    emissiveIntensity: .54
  });
  const led = new E({
    color: 0x95fbbb,
    emissive: 0x3be99a,
    emissiveIntensity: .90
  });
  HetavPart(g, .105, .199, .030, dark);
  HetavPart(g, .093, .183, .013, edge, 0, 0, .015);
  HetavPart(g, .083, .164, .009, screen, 0, 0, .024);
  HetavPart(g, .054, .014, .006, led, 0, .037, .031);
  for (let j = 0; j < 3; j++) HetavPart(g, .008, .017 + j * .010, .008, led, (j - 1) * .014, -.032, .031);
  return {
    g,
    led
  };
}
function TusharWord(palette) {
  const g = new x();
  g.name = "tushar-joshua-word";
  if (typeof document !== "undefined") {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 360;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.save();
      ctx.translate(512, 190);
      ctx.transform(1, -.065, -.14, 1, 0, 0);
      const color = ctx.createLinearGradient(0, -105, 0, 90);
      color.addColorStop(0, "#fff3d6");
      color.addColorStop(.50, palette[0]);
      color.addColorStop(1, palette[1]);
      ctx.font = "900 213px Impact, 'Arial Black', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#201438";
      ctx.lineWidth = 45;
      ctx.strokeText("JOSHUA!", 0, 16, 870);
      ctx.strokeStyle = palette[1];
      ctx.lineWidth = 29;
      ctx.strokeText("JOSHUA!", 0, -2, 870);
      ctx.strokeStyle = "#211239";
      ctx.lineWidth = 16;
      ctx.strokeText("JOSHUA!", 0, -4, 870);
      ctx.fillStyle = color;
      ctx.fillText("JOSHUA!", 0, -4, 870);
      ctx.restore();
      const texture = new fe(c);
      texture.colorSpace = Le;
      const mat = new E({
        map: texture,
        emissiveMap: texture,
        emissive: 0x573168,
        emissiveIntensity: .42,
        transparent: true,
        alphaTest: .12,
        depthWrite: false,
        roughness: .65
      });
      HetavPart(g, 1.40, .49, .007, mat).castShadow = false;
    }
  }
  return g;
}
class TusharJoshuaAttack extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "tushar-joshua-attack";
    this.phone = TusharCallPhone();
    this.root.add(this.phone.g);
    this.rings = [0xa383ff, 0x9bfbea, 0xffd079].map((color, i) => {
      const m = new E({
        color,
        emissive: color,
        emissiveIntensity: .45,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const g = new C(new pe(.14, .013, 6, 26), m);
      g.visible = false;
      this.root.add(g);
      return {
        g,
        m,
        i
      };
    });
    this.words = [["#a9fff1", "#5da9ff"], ["#ffe899", "#f18cff"]].map((palette, i) => {
      const g = TusharWord(palette);
      g.visible = false;
      this.root.add(g);
      return {
        g,
        at: [1.64, 2.59][i],
        flight: [1.00, 1.17][i],
        from: new O(),
        to: new O(),
        released: false,
        landed: false
      };
    });
    this.head = new O();
    this.camera = new O();
    this.look = new O();
    this.hit = false;
    this.calling = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.41 && this.t < 3.76;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const clamp = x => Math.max(0, Math.min(1, x)),
      ease = x => {
        const y = clamp(x);
        return y * y * (3 - 2 * y);
      };
    const idle = V(t, s.char.id),
      talk = Math.sin(t * 14);
    const call = F(idle, {
      rShF: 1.34,
      rShO: .25,
      rShT: .79,
      rEl: 2.30,
      rHand: .67,
      rWf: -.48,
      lShF: .62,
      lShO: .24,
      lEl: 1.58,
      lHand: .55,
      headS: -.12,
      headT: .26,
      headF: -.05,
      spineF: .075
    });
    const shout = F(call, {
      lShF: 1.53,
      lShO: -.13,
      lEl: .36,
      lHand: .22,
      spineT: .30,
      spineF: .17,
      headF: -.10
    });
    const pulse = Math.max(0, ...this.words.map(b => ease(1 - Math.abs(t - b.at) / .33)));
    const liveCall = I(call, shout, pulse);
    liveCall.rShF += talk * .045;
    liveCall.headF += talk * .031;
    this.calling = t >= .46 && t < 3.62;
    this.casterPose = t < .59 ? I(idle, liveCall, ease(t / .58)) : t < 3.66 ? liveCall : I(liveCall, idle, ease((t - 3.66) / 1.03));
    d.casterRig.handWorld("r", this.v1);
    if (d.casterRig.headWorld) d.casterRig.headWorld(this.head);else this.head.copy(this.v1).add(new O(-dir * .08, .19, 0));
    const phone = this.phone.g;
    phone.position.copy(this.v1).lerp(this.head, ease(t / .60) * .32);
    phone.position.z += .075;
    phone.rotation.set(-.09, dir * .24, -dir * (.26 - .12 * ease(t / .63)));
    phone.visible = t < 4.34;
    phone.scale.setScalar(Math.max(.001, ease(t / .26) * (1 - ease((t - 3.88) / .46))));
    this.phone.led.emissiveIntensity = this.calling ? .67 + Math.abs(talk) * .72 : .38;
    for (const r of this.rings) {
      const cycle = Math.max(0, t - .51 + r.i * .24),
        u = cycle % 1.05 / 1.05;
      r.g.visible = this.calling && t < 1.64;
      r.g.position.copy(phone.position);
      r.g.position.y += .10;
      r.g.position.z += .06;
      r.g.scale.setScalar(.75 + u * 1.56);
      r.m.opacity = (1 - u) * .47;
    }
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, o.char.id), {
        headF: -.16,
        spineS: -.07
      });
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    for (let i = 0; i < this.words.length; i++) {
      const b = this.words[i],
        last = i === 1;
      if (t < b.at) continue;
      if (!b.released) {
        b.released = true;
        b.from.copy(this.head);
        b.from.x += dir * .16;
        b.from.z += .20;
        b.from.y -= .07;
        d.targetRig.chestWorld(b.to);
        b.to.y += i * .11;
        b.to.z += .21;
        d.audio.whoosh();
        d.fx.particles.emit(b.from, {
          count: 11,
          speed: 1.4,
          color: i ? 0xfbd085 : 0x98f5eb,
          life: .33,
          size: .044,
          gravity: 1.1,
          drag: 1.1
        });
      }
      const u = clamp((t - b.at) / b.flight),
        p = ease(u),
        g = b.g;
      g.visible = u < 1;
      if (g.visible) {
        g.position.copy(b.from).lerp(b.to, p);
        g.position.y += Math.sin(Math.PI * p) * (.37 + i * .15);
        g.position.z += Math.sin(Math.PI * p) * (.27 + i * .08);
        g.rotation.set(.03, dir * .16 * Math.sin(p * 6), dir * (.13 - .22 * p) + Math.sin(t * 11) * .04);
        g.scale.setScalar((.51 + ease(p / .37) * (.77 + i * .29)) * (1 - .32 * ease((p - .9) / .1)));
      } else if (!b.landed) {
        b.landed = true;
        const color = i ? 0xffd393 : 0x89f8e9;
        d.fx.particles.emit(b.to, {
          count: i ? 38 : 17,
          speed: i ? 4.2 : 2.4,
          color,
          life: .53,
          size: .058,
          gravity: 2.6,
          drag: 1.4
        });
        d.fx.shockwave(b.to, color, last ? .32 : .17, last ? 1.35 : .72, true);
        if (last && !this.hit) {
          this.hit = true;
          d.audio.thud();
          d.cam.shake(.2, .25);
          d.popup("JOSHUA ATTACK!", this.v3.set(o.x, 2.68, .4), "#ffeead");
          this.landSuperHit(o.hp, dir, 3, 4.15);
        }
      }
    }
    const mid = (s.x + o.x) / 2,
      span = Math.abs(s.x - o.x),
      focus = 1 - ease((t - .97) / 1.31);
    d.cam.set(this.camera.set(mid - dir * (.25 + focus * .53), 2.11 + focus * .17, Math.max(4.64, span * .94 + 3.27) - focus * .4), this.look.set(mid - dir * focus * .45, 1.46, .16), 3, 44);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set(),
      tex = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(g => g.dispose());
    mat.forEach(m => {
      if (m.map) tex.add(m.map);
      m.dispose();
    });
    tex.forEach(v => v.dispose());
  }
}

// Fictional arcade VFX. The panels draw decorative text only.
const DWAYNE_BARK = "Poori duniya ko hack kar dunga!";
const DWAYNE_VOICE = "/assets/dwayne-hack-line.mp3";
function DwaynePanel(title, rows, scale = 1) {
  const group = new x();
  group.name = "dwayne-terminal-panel";
  const edge = new E({
    color: 0x3ad78d,
    emissive: 0x135d42,
    emissiveIntensity: .65,
    roughness: .58
  });
  const back = new E({
    color: 0x091b19,
    transparent: true,
    opacity: .92,
    roughness: .8
  });
  HetavPart(group, .95, .55, .038, back);
  HetavPart(group, .95, .018, .049, edge, 0, .268, 0);
  HetavPart(group, .95, .018, .049, edge, 0, -.268, 0);
  for (const side of [-1, 1]) HetavPart(group, .017, .55, .041, edge, side * .466, 0, 0);
  if (typeof document !== "undefined") {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 440;
    const q = c.getContext("2d");
    if (q) {
      q.fillStyle = "#0c221f";
      q.fillRect(0, 0, 768, 440);
      q.fillStyle = "#15483a";
      q.fillRect(0, 0, 768, 88);
      q.font = "bold 44px Consolas, monospace";
      q.fillStyle = "#d9ffe7";
      q.fillText(title, 25, 60, 680);
      q.fillStyle = "#69ffb3";
      q.fillRect(702, 37, 33, 10);
      q.font = "bold 34px Consolas, monospace";
      q.fillStyle = "#91efbb";
      rows.forEach((line, i) => q.fillText(line, 26, 153 + i * 65, 718));
      q.fillStyle = "#2bbd79";
      q.fillRect(24, 391, 707, 8);
      const tex = new fe(c);
      tex.colorSpace = Le;
      const mat = new E({
        map: tex,
        emissiveMap: tex,
        emissive: 0x206146,
        emissiveIntensity: .65,
        roughness: .7
      });
      HetavPart(group, .920, .519, .006, mat, 0, 0, .026);
    }
  }
  group.scale.setScalar(scale);
  return group;
}
class DwayneHackAttack extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "dwayne-hack-attack";
    this.console = DwaynePanel("DWAYNE // TERMINAL", ["> ARCADE MODE", "[ READY ]", "0010 1011 0101"]);
    this.console.visible = false;
    this.root.add(this.console);
    const bar = new E({
      color: 0x76ffae,
      emissive: 0x247450,
      emissiveIntensity: .56,
      roughness: .64
    });
    this.cursor = HetavPart(this.console, .051, .020, .012, bar, .332, -.187, .035);
    this.packets = [["01 // PULSE", ["0101 1010", "// GLITCH WAVE", "[ FICTIONAL FX ]"], 1.60, .85], ["02 // PULSE", ["1001 0011", "// SIGNAL SPIKE", "[ FICTIONAL FX ]"], 2.22, .90], ["03 // OVERLOAD", ["1111 0000", "// FINAL BURST", "[ ROUND EFFECT ]"], 2.94, 1.03]].map(([title, rows, at, flight]) => {
      const node = DwaynePanel(title, rows, .69);
      node.visible = false;
      this.root.add(node);
      return {
        node,
        at,
        flight,
        from: new O(),
        to: new O(),
        sent: false,
        done: false
      };
    });
    this.fragments = Array.from({
      length: 9
    }, (_, i) => {
      const m = HetavPart(this.root, .072 + i % 3 * .019, .16 + i % 4 * .051, .024, bar);
      m.visible = false;
      return m;
    });
    this.eye = new O();
    this.aim = new O();
    this.focus = new O();
    this.hit = false;
    this.spoke = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.63 && this.t < 3.97;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const cap = k => Math.max(0, Math.min(1, k)),
      ease = k => {
        const a = cap(k);
        return a * a * (3 - 2 * a);
      };
    if (!this.spoke && t >= .20) {
      this.spoke = true;
      d.audio.playClip(DWAYNE_VOICE, 1.0);
      d.speech?.("caster", DWAYNE_BARK);
    }
    const idle = V(t, s.char.id),
      swing = t >= .52 && t < 2.57 ? .09 * Math.sin(t * 32) : 0;
    const type = F(idle, {
      lShF: 1.14,
      lShO: .17,
      lEl: 1.42 + swing,
      lWf: .18,
      lHand: .46,
      rShF: 1.16,
      rShO: .17,
      rEl: 1.44 - swing,
      rWf: .18,
      rHand: .44,
      headF: .19,
      spineF: .15
    });
    const swipe = F(idle, {
      lShF: 1.35,
      lShO: .18,
      lEl: 1.36,
      lHand: .57,
      rShF: 1.72,
      rShO: -.28,
      rEl: .22,
      rHand: .19,
      spineT: .37,
      spineF: .15,
      headF: .02
    });
    const accent = Math.max(0, ...this.packets.map(b => ease(1 - Math.abs(t - b.at) / .25)));
    this.casterPose = t < .62 ? I(idle, type, ease(t / .61)) : t < 3.52 ? I(type, swipe, accent) : I(swipe, idle, ease((t - 3.52) / 1.24));
    d.casterRig.handWorld("r", this.v1);
    d.casterRig.handWorld("l", this.v2);
    const main = this.console;
    main.position.copy(this.v1).lerp(this.v2, .55);
    main.position.y += .21;
    main.position.z += .21;
    main.rotation.set(-.19, dir * .25, dir * .055 * Math.sin(t * 4));
    main.scale.setScalar(Math.max(.001, ease((t - .29) / .42) * (1 - ease((t - 3.25) / .39))));
    main.visible = t > .29 && t < 3.65;
    this.cursor.visible = Math.floor(t * 8) % 2 === 0;
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, o.char.id), {
        headF: -.16,
        spineT: -.11
      });
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    for (let i = 0; i < this.packets.length; i++) {
      const b = this.packets[i],
        last = i === 2;
      if (t < b.at) continue;
      if (!b.sent) {
        b.sent = true;
        b.from.copy(main.position);
        b.from.x += dir * .15;
        b.from.z += .05;
        d.targetRig.chestWorld(b.to);
        b.to.y += (i - 1) * .16;
        b.to.z += .20;
        d.audio.whoosh();
      }
      const u = cap((t - b.at) / b.flight),
        x = ease(u),
        n = b.node;
      n.visible = u < 1;
      if (n.visible) {
        n.position.copy(b.from).lerp(b.to, x);
        n.position.y += Math.sin(Math.PI * x) * (.25 + i * .12);
        n.position.z += Math.sin(Math.PI * x) * .17;
        n.rotation.set(-.12 + .09 * Math.sin(t * 12 + i), dir * .31 * Math.sin(u * 5), dir * (.21 - i * .16) * (1 - u));
        n.scale.setScalar(.50 + ease(x / .55) * (.37 + i * .18));
      } else if (!b.done) {
        b.done = true;
        this.focus.copy(b.to);
        d.fx.particles.emit(b.to, {
          count: last ? 38 : 15,
          speed: last ? 4.1 : 2.1,
          color: last ? 0xb5ff91 : 0x66f6b1,
          life: .50,
          size: .049,
          gravity: 2.6,
          drag: 1.3
        });
        if (last && !this.hit) {
          this.hit = true;
          d.audio.thud();
          d.cam.shake(.19, .23);
          d.fx.shockwave(b.to, 0x71efa6, .35, 1.25, true);
          d.popup("HACK ATTACK!", this.v3.set(o.x, 2.65, .42), "#afffc3");
          this.landSuperHit(o.hp, dir, 3, 4.15);
        }
      }
    }
    const scatter = ease((t - 3.97) / .64);
    this.fragments.forEach((v, i) => {
      v.visible = this.hit && t < 4.62;
      if (!v.visible) return;
      const angle = i * 2.4;
      v.position.copy(this.focus);
      v.position.x += Math.cos(angle) * scatter * (.62 + i * .06);
      v.position.y += Math.sin(angle) * scatter * (.66 + i * .053);
      v.position.z += .14 + scatter * .31;
      v.rotation.z = angle + scatter * 2.3;
      v.scale.setScalar(Math.max(.005, 1 - scatter));
    });
    const middle = (s.x + o.x) / 2,
      span = Math.abs(s.x - o.x),
      zoom = 1 - ease((t - 1.0) / 1.40);
    d.cam.set(this.eye.set(middle - dir * (.25 + zoom * .49), 2.18 + zoom * .14, Math.max(4.6, span * .94 + 3.25) - zoom * .33), this.aim.set(middle - dir * zoom * .38, 1.43, .17), 3, 43);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set(),
      tex = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(g => g.dispose());
    mat.forEach(m => {
      if (m.map) tex.add(m.map);
      m.dispose();
    });
    tex.forEach(v => v.dispose());
  }
}

// Dhruv's original concert-style singing super, timed with its local audio cue.
const DHRUV_SCORE = "/assets/dhruv-finale.mp3";
function DhruvMic() {
  const g = new x();
  g.name = "dhruv-stage-mic";
  const handle = new E({
    color: 0x332445,
    roughness: .53,
    metalness: .32
  });
  const grille = new E({
    color: 0xb8a9ce,
    roughness: .48,
    metalness: .38
  });
  const accent = new E({
    color: 0xe9aa5d,
    emissive: 0x96552a,
    emissiveIntensity: .43
  });
  const stem = new C(new D(.021, .018, .139, 12), handle);
  g.add(stem);
  const capsule = new C(new D(.032, .037, .056, 16), grille);
  capsule.position.y = .082;
  g.add(capsule);
  const dome = new C(new pe(.022, .011, 7, 17), grille);
  dome.rotation.x = -Math.PI / 2;
  dome.position.y = .111;
  g.add(dome);
  const trim = new C(new D(.028, .023, .014, 12), accent);
  trim.position.y = .052;
  g.add(trim);
  HetavPart(g, .013, .024, .007, accent, 0, -.021, .021);
  return g;
}
function DhruvNote(color) {
  const g = new x();
  const m = new E({
    color,
    emissive: color,
    emissiveIntensity: .37,
    roughness: .67
  });
  const o = new C(new ge(.063, 18), m);
  o.position.set(-.031, -.076, 0);
  o.scale.y = .71;
  g.add(o);
  HetavPart(g, .024, .19, .026, m, .019, -.008, 0);
  HetavPart(g, .085, .026, .027, m, .051, .084, 0).rotation.z = -.28;
  return g;
}
function DhruvWave(color, strength) {
  const g = new x();
  g.name = "dhruv-vocal-wave";
  const m = new E({
    color,
    emissive: color,
    emissiveIntensity: .38,
    transparent: true,
    opacity: .83,
    roughness: .55,
    depthWrite: false
  });
  const rim = new C(new pe(.36, .018, 7, 38), m);
  g.add(rim);
  const thin = m.clone();
  thin.opacity = .5;
  const inside = new C(new pe(.284, .009, 6, 32), thin);
  g.add(inside);
  const note = DhruvNote(color);
  g.add(note);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    HetavPart(g, i % 2 ? .047 : .075, .014, .015, m, Math.cos(a) * .43, Math.sin(a) * .43, 0).rotation.z = a;
  }
  return {
    g,
    m,
    thin,
    note,
    strength
  };
}
class DhruvEncore extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "dhruv-encore";
    this.mic = DhruvMic();
    this.root.add(this.mic);
    this.floor = new x();
    this.floor.name = "dhruv-concert-floor";
    this.root.add(this.floor);
    this.floorRings = [0x815def, 0xfbb361, 0xa984ff].map((color, i) => {
      const mat = new E({
        color,
        emissive: color,
        emissiveIntensity: .28,
        transparent: true,
        opacity: .0,
        depthWrite: false
      });
      const rim = new C(new pe(.66 + i * .21, .012, 5, 44), mat);
      rim.rotation.x = -Math.PI / 2;
      this.floor.add(rim);
      return {
        rim,
        mat
      };
    });
    this.equalizer = new x();
    this.root.add(this.equalizer);
    this.bars = Array.from({
      length: 13
    }, (_, i) => {
      const color = i % 4 === 0 ? 0xffbc77 : 0x9e7dff,
        m = new E({
          color,
          emissive: color,
          emissiveIntensity: .28,
          transparent: true,
          opacity: .0,
          depthWrite: false
        });
      const g = HetavPart(this.equalizer, .040, .18, .033, m, (i - 6) * .145, 0, 0);
      g.castShadow = false;
      return {
        g,
        m
      };
    });
    const specs = [[0x9e7dff, 1.13, 1.02, .78], [0xd58cff, 1.87, 1.05, .99], [0xf6ad74, 2.74, 1.17, 1.42]];
    this.waves = specs.map(([color, at, flight, strength]) => {
      const wave = DhruvWave(color, strength);
      wave.g.visible = false;
      this.root.add(wave.g);
      return {
        ...wave,
        color,
        at,
        flight,
        from: new O(),
        to: new O(),
        launched: false,
        landed: false
      };
    });
    this.notes = Array.from({
      length: 6
    }, (_, i) => {
      const v = DhruvNote(i % 2 ? 0xffc38b : 0xa489ff);
      v.visible = false;
      this.root.add(v);
      return v;
    });
    this.pos = new O();
    this.look = new O();
    this.head = new O();
    this.score = false;
    this.hit = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.58 && this.t < 3.91;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    if (!this.score) {
      this.score = true;
      d.audio.playClip(DHRUV_SCORE, 1);
    }
    const cap = v => Math.max(0, Math.min(1, v)),
      ease = v => {
        const p = cap(v);
        return p * p * (3 - 2 * p);
      };
    const idle = V(t, s.char.id),
      crescendo = ease((t - 2.77) / .89),
      lift = ease(t / .54),
      fall = ease((t - 4.07) / .86);
    const singing = F(idle, {
      rShF: 1.35,
      rShO: .15,
      rShT: .43,
      rEl: 2.11,
      rHand: .73,
      rWf: -.37,
      lShF: .81 + .62 * crescendo,
      lShO: .46,
      lEl: 1.46 - .92 * crescendo,
      lHand: .23,
      spineF: .11 - .15 * crescendo,
      spineT: .16 * Math.sin(t * 3.1),
      headF: .07 - .23 * crescendo,
      headT: .20,
      headS: -.09 + .027 * Math.sin(t * 12)
    });
    this.casterPose = I(idle, singing, lift * (1 - fall));
    d.casterRig.handWorld("r", this.v1);
    if (d.casterRig.headWorld) d.casterRig.headWorld(this.head);else this.head.copy(this.v1).add(new O(-dir * .07, .14, 0));
    this.mic.position.copy(this.v1).lerp(this.head, .25 * lift * (1 - fall));
    this.mic.position.y += .026;
    this.mic.position.z += .056;
    this.mic.rotation.set(.25, dir * .22, -dir * (.33 + crescendo * .26));
    this.mic.scale.setScalar(Math.max(.001, ease(t / .23) * (1 - ease((t - 4.46) / .44))));
    this.mic.visible = t < 4.90;
    const show = ease(t / .63) * (1 - ease((t - 4.34) / .56));
    this.floor.position.set(s.x, .022, .06);
    this.floorRings.forEach(({
      rim,
      mat
    }, i) => {
      mat.opacity = show * (.35 + .16 * Math.sin(t * 9 - i * .78));
      rim.scale.setScalar(1 + .08 * Math.sin(t * 6 + i) + crescendo * .24);
    });
    const center = (s.x + o.x) * .5;
    this.equalizer.position.set(center, .40, -.74);
    this.bars.forEach(({
      g,
      m
    }, i) => {
      const h = .54 + Math.abs(Math.sin(t * (7 + i % 3) + i * .68)) * (1.35 + crescendo * 1.04);
      g.scale.y = h;
      g.position.y = h * .087;
      m.opacity = show * (.40 + crescendo * .19);
    });
    this.notes.forEach((n, i) => {
      const p = (t * .57 + i / 6) % 1;
      n.visible = t > .63 && t < 4.42;
      n.position.set(s.x + dir * (.14 + p * .87) + Math.cos(p * 6 + i) * .27, 1.31 + p * .96, .25 + Math.sin(i + t * 2) * .21);
      n.rotation.z = Math.sin(i + t * 3.0) * .27;
      n.scale.setScalar(.19 + Math.sin(Math.PI * p) * .48);
    });
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, o.char.id), {
        headF: -.15,
        spineS: -dir * .08
      });
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    for (let i = 0; i < this.waves.length; i++) {
      const b = this.waves[i],
        last = i === 2;
      if (t < b.at) continue;
      if (!b.launched) {
        b.launched = true;
        b.from.copy(this.head);
        b.from.x += dir * .15;
        b.from.y -= .14;
        b.from.z += .18;
        d.targetRig.chestWorld(b.to);
        b.to.y += (i - 1) * .13;
        b.to.z += .18;
      }
      const u = cap((t - b.at) / b.flight),
        p = ease(u);
      b.g.visible = u < 1;
      if (b.g.visible) {
        b.g.position.copy(b.from).lerp(b.to, p);
        b.g.position.y += Math.sin(Math.PI * p) * (.20 + i * .14);
        b.g.position.z += Math.sin(Math.PI * p) * .22;
        b.g.rotation.set(.1 * Math.sin(t * 5), dir * (.45 + .41 * p), dir * (.10 + .26 * p + i * .20));
        b.g.scale.setScalar((.56 + 1.3 * ease(p / .62)) * b.strength * (1 - .46 * ease((p - .88) / .12)));
        b.m.opacity = .84 * (1 - .41 * p);
        b.thin.opacity = .53 * (1 - .45 * p);
        b.note.rotation.z = dir * .47 * Math.sin(t * 4);
      } else if (!b.landed) {
        b.landed = true;
        d.fx.particles.emit(b.to, {
          count: last ? 38 : 13,
          speed: last ? 4 : 1.8,
          color: b.color,
          life: .55,
          size: .052,
          gravity: 1.8,
          drag: 1.4
        });
        d.fx.shockwave(b.to, b.color, last ? .31 : .15, last ? 1.47 : .67, true);
        if (last && !this.hit) {
          this.hit = true;
          d.audio.thud();
          d.cam.shake(.20, .25);
          d.popup("HIGH NOTE ENCORE!", this.v3.set(o.x, 2.65, .42), "#ffd098");
          this.landSuperHit(o.hp, dir, 3.0, 4.22);
        }
      }
    }
    const span = Math.abs(s.x - o.x),
      close = 1 - ease((t - .85) / 1.50);
    d.cam.set(this.pos.set(center - dir * (.30 + close * .82), 2.11 + close * .15, Math.max(4.68, span * .94 + 3.22) - close * .59), this.look.set(center - dir * close * .66, 1.45, .14), 3, 44);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    if (this.parried) dHrStop(this.d.audio);
    const geo = new Set(),
      mat = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(g => g.dispose());
    mat.forEach(m => m.dispose());
  }
}
function dHrStop(audio) {
  const decoded = audio.clipBuffers?.get(DHRUV_SCORE);
  if (audio.clip?.src?.includes(DHRUV_SCORE) || decoded && audio.bufClip?.src?.buffer === decoded) audio.stopClip?.(.16);
}
// Stylized in-game hatchback. The visual is only a cinematic prop.
function sarthakHatchback() {
  const car = new x(), wheels = [];
  car.name = "sarthak-maruti-800";
  const body = new E({color:0x62a79d, roughness:.51, metalness:.12});
  const dark = new E({color:0x212932, roughness:.8});
  const glass = new E({color:0x415e79, roughness:.28, metalness:.16});
  const trim = new E({color:0xdbd6c5, roughness:.42, metalness:.23});
  const head = new E({color:0xffebbe, emissive:0xffcf6b, emissiveIntensity:.26});
  const tail = new E({color:0xcd5439, emissive:0xb22413, emissiveIntensity:.20});
  const box = (w,h,l,m,a,b,c) => {
    const mesh = new C(new T(w,h,l),m);
    mesh.position.set(a,b,c);
    car.add(mesh);
    return mesh;
  };
  box(1.97,.30,.85,body,0,.31,0);
  box(.64,.10,.80,body,.66,.49,0);
  box(1.01,.30,.72,glass,-.20,.626,0);
  box(.98,.095,.69,body,-.22,.785,0);
  for (const side of [-1,1]) {
    box(.039,.27,.029,body,-.19,.641,side*.365);
    box(.089,.033,.035,trim,-.26,.485,side*.437);
    box(.035,.104,.155,head,.994,.414,side*.299);
    box(.035,.101,.125,tail,-.994,.421,side*.322);
    for (const axle of [-.65,.65]) {
      const wheel = new x();
      wheel.position.set(axle,.191,side*.427);
      const tire = new C(new D(.189,.189,.122,18),dark);
      const hub = new C(new D(.102,.102,.128,12),trim);
      tire.rotation.x=hub.rotation.x=Math.PI/2;
      wheel.add(tire,hub);car.add(wheel);wheels.push(wheel);
      for (const q of [-1,1]) {
        const spoke = new C(new T(.12,.018,.006),dark);
        spoke.rotation.z=q*Math.PI/4;spoke.position.z=side*.066;
        wheel.add(spoke);
      }
    }
  }
  box(.076,.112,.88,dark,1.00,.229,0);
  box(.076,.112,.88,dark,-1.00,.229,0);
  box(.04,.082,.34,dark,1.001,.393,0);
  box(.035,.076,.191,trim,1.046,.299,0);
  return {car,wheels};
}
class SarthakCampusCruise extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "sarthak-campus-cruise";
    const prop = sarthakHatchback();
    this.car=prop.car;this.wheels=prop.wheels;
    this.car.visible=false;this.root.add(this.car);d.scene.add(this.root);
    this.eye=new O();this.look=new O();this.point=new O();
    this.hit=false;this.called=false;this.rolling=false;this.landed=false;
    this.finishX=d.target.x;
  }
  parryOpen() { return this.t >= 2.10 && this.t < 2.42; }
  step(dt) {
    const t=this.t=Math.min(5,this.t+dt+1e-10),d=this.d,s=d.caster,o=d.target;
    const dir=s.x<=this.finishX?1:-1;
    const cap=v=>Math.max(0,Math.min(1,v));
    const ease=v=>{const p=cap(v);return p*p*(3-2*p);};
    const p=cap((t-.80)/3.55);
    const mid=(s.x+this.finishX)*.5;
    const start=Math.max(4.1,Math.abs(this.finishX-s.x)+1.2);
    const before=cap((t-.80)/(2.42-.80));
    const after=cap((t-2.42)/(4.35-2.42));
    const dx=t<2.42 ? -start+(start-.78)*ease(before) : -.78+4.85*after;
    const ramp=Math.sin(Math.PI*cap((t-1.98)/1.08));
    const lift=.93*ramp;
    const idle=V(t,s.char.id);
    const windup=F(idle,{rShF:1.05,rShT:.23,rEl:.56,lShF:.62,lEl:1.14,headT:.22,spineF:.095});
    const flag=F(idle,{rShF:1.53,rShO:.18,rEl:.22,lShF:.59,lEl:1.28,headF:-.13,spineT:.18});
    this.casterPose=I(idle,I(windup,flag,ease((t-1.22)/.58)),ease(t/.40)*(1-ease((t-4.07)/.8)));
    if(t>.38&&!this.called){this.called=true;d.speech("caster","Gaddi se udha dunga!");}
    if(t>1.10&&!this.rolling){this.rolling=true;d.audio.whoosh();}
    this.car.visible=t>=.80&&t<4.35;
    this.car.position.set(this.finishX+dir*dx,.025+lift,.36);
    this.car.rotation.set(0,dir===1?0:Math.PI,dir*.29*Math.cos(Math.PI*cap((t-1.98)/1.08))*Math.min(1,ramp*2));
    this.car.scale.setScalar(.88+ .09*ease(p/.28));
    for(const wheel of this.wheels) wheel.rotation.z=-dir*dx/.189;
    if(!this.hit) {
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,o.char.id),{headF:-.13,spineF:-.12,lEl:1.45,rEl:1.40});
      if(t>=2.42) {
        this.hit=true;
        this.landSuperHit(o.hp,dir,3.1,5.4);
        this.point.set(this.finishX,.92,.26);
        d.fx.hitSpark(this.point,2,false,dir);
        d.fx.particles.emit(this.point,{count:30,speed:3.7,color:0xffce78,life:.56,size:.045,gravity:3,drag:1.6});
        d.fx.shockwave(this.point,0xffce78,.26,1.22,true);
        d.cam.shake(.21,.27);d.audio.thud();
        d.popup("GADDI SE UDHA DUNGA!",this.point.set(this.finishX,2.58,.42),"#fff0a8");
      }
    } else {
      this.targetPose=null;
      if (o.state!=="frozen") o.update(et(),s.x);
    }
    if(!this.landed&&t>=3.06){
      this.landed=true;
      d.fx.dust(this.point.set(this.car.position.x,.05,.36),.7);
      d.audio.thud();
    }
    const sway=ease((t-1.12)/1.22);
    d.cam.set(this.eye.set(mid+dir*(sway*.36-.48),2.14,Math.max(5.20,Math.abs(this.finishX-s.x)*.77+3.45)),this.look.set(mid+dir*sway*.26,1.29,.16),3,44);
    if(t>=5)this.done=true;
  }
  dispose() {
    this.root.removeFromParent();
    const geometry=new Set(), materials=new Set();
    this.root.traverse(o=>{if(o.geometry) geometry.add(o.geometry);if(o.material) materials.add(o.material);});
    geometry.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
  }
}
var superMoveRegistry = {
  nikhil: NikhilCanteenChaos,
  sarthak: SarthakCampusCruise,
  dhruv_singer: DhruvEncore,
  dwayne: DwayneHackAttack,
  tushar: TusharJoshuaAttack,
  aryan: AryanClaudeMax,
  abhishek: AbhishekAmbassador,
  kenneth: KennethDroneSwarm,
  modi: cu,
  didi: Og,
  mbapu: TC,
  hitler: p_,
  rahul: S_,
  trump: V_,
  yogi: rv,
  nitin: ov,
  ravi: mv,
  shade: ShadeEclipse,
  deepam_schoolboy: DeepamBookStorm,
  hetav: HetavTechNews,
  lalu: Ov,
  amit: wy,
  dhruv: Ky,
  akhilesh: Kb,
  vijay: xx,
  amitabh: Zx,
  samay: AS,
  putin: KS,
  kim_jong_un: rC,
  melodi: gC,
  queen_elizabeth: xC
};
function DC(e) {
  return Promise.resolve();
}
function OC(e, t = null) {
  return new ((t && es(t)) ?? superMoveRegistry[e.caster.char.id])(e);
}
var kC = class {
    constructor(e, t = 4) {
      k(this, `scene`, void 0), k(this, `spares`, []), k(this, `total`, void 0), k(this, `found`, []), this.scene = e;
      let n = 0;
      if (e.traverse(e => {
        e.isPointLight && e.userData.keepLight && n++;
      }), this.total = N ? 0 : n + t, !N) for (let t = 0; t < this.total; t++) {
        let t = new c(0, 0, .001);
        t.position.set(0, -100, 0), t.userData.spare = !0, t.visible = !1, e.add(t), this.spares.push(t);
      }
    }
    balance(...e) {
      let t = this.found;
      t.length = 0;
      let n = e => {
        let n = e;
        n.isPointLight && !n.userData.spare && (N && !n.userData.keepLight ? n.visible = !1 : t.push(n));
      };
      this.scene.traverseVisible(n);
      for (let t of e) t.traverseVisible(n);
      if (N) return;
      if (t.length > this.total) {
        for (let e = this.total; e < t.length; e++) {
          let e = new c(0, 0, .001);
          e.position.set(0, -100, 0), e.userData.spare = !0, this.scene.add(e), this.spares.push(e);
        }
        this.total = t.length;
      }
      let r = this.total - t.length;
      for (let e = 0; e < this.spares.length; e++) this.spares[e].visible = e < r;
    }
  },
  AC = () => void 0,
  jC = new Proxy({}, {
    get: (e, t) => t === `clipTime` ? () => null : AC
  });
function MC() {
  let e = new x(),
    t = e => t => t.set(0, e, 0);
  return {
    root: e,
    current: Al(),
    yaw: 0,
    applyPose: AC,
    blendTo: AC,
    snapTo: AC,
    setTransform: AC,
    setFree: AC,
    wink: AC,
    handWorld: (e, t) => t.set(.4, 1.2, 0),
    headWorld: t(1.65),
    chestWorld: t(1.3),
    setFacePhoto: AC
  };
}
async function NC(e, t, n, r, i, a) {
  let o = new x();
  o.visible = !1, n.add(o);
  let s = new ae(64, 64),
    c = new Set(),
    l = new Set(),
    u = new Set(),
    d = () => o.traverse(e => {
      let t = e.geometry;
      t && !t.userData.shared && u.add(t);
      let n = e.material;
      if (n) for (let e of Array.isArray(n) ? n : [n]) for (let t of Object.values(e)) {
        let n = t;
        n?.isTexture && !n.isRenderTargetTexture && (e.userData.shared || n.userData.shared ? l : c).add(n);
      }
    }),
    f = [],
    p = async () => {
      d(), f.length = 0, o.traverse(e => {
        f.push([e, e.visible, e.frustumCulled]), e.visible = !e.isLight, e.frustumCulled = !1;
      }), r.balance();
      let i = e.getRenderTarget();
      e.setRenderTarget(s), e.render(n, t), e.setRenderTarget(i), N && i === null && e.compile(n, t);
      for (let [e, t, n] of f) e.visible = t, e.frustumCulled = n;
      o.visible = !1, await new Promise(e => setTimeout(e, 0));
    },
    m = () => {
      d();
      for (let e of [...o.children]) e.userData.keepWarm || o.remove(e);
    },
    g = new C(new he(.6, .8, 8), new h({
      transparent: !0,
      blending: 2,
      depthWrite: !1,
      side: 2
    }));
  g.userData.keepWarm = !0, o.add(g);
  let _ = o,
    v = async (e, n, r) => {
      let i = {
          particles: {
            emit: AC
          },
          dust: AC,
          shockwave: AC,
          hitSpark: AC
        },
        a = {
          set: AC,
          shake: AC,
          snap: AC,
          tilt: AC,
          punch: AC,
          camera: t
        },
        o = {
          cheer: AC,
          paparazzi: AC,
          setMood: AC
        };
      try {
        let t = new xh(0, fighterProfiles[e], -1.5),
          s = new xh(1, fighterProfiles[n], 1.5);
        t.forceState(`super`), s.forceState(`frozen`);
        let c = OC({
            scene: _,
            caster: t,
            target: s,
            casterRig: MC(),
            targetRig: MC(),
            fx: i,
            audio: jC,
            cam: a,
            arena: o,
            flash: AC,
            clipTime: () => null,
            popup: AC,
            speech: AC
          }, r),
          l = 0,
          u = 0;
        for (; !c.done && l < 600;) c.step(1 / 30), l++, l >= u && (await p(), u += 8);
        await p(), r && m();
      } catch (t) {
        console.warn(`[prewarm] super`, e, r?.id ?? ``, t);
      }
    };
  if (a) for (let e of a) es(e) && (await v(e.char, e.char === `modi` ? `rahul` : `modi`, e), m());
  for (let e of a ? [] : i) {
    let n = i.find(t => t !== e) ?? (e === `modi` ? `rahul` : `modi`),
      r = {
        particles: {
          emit: AC
        },
        dust: AC,
        shockwave: AC,
        hitSpark: AC
      },
      a = {
        set: AC,
        shake: AC,
        snap: AC,
        tilt: AC,
        punch: AC,
        camera: t
      },
      o = {
        cheer: AC,
        paparazzi: AC,
        setMood: AC
      };
    await v(e, n, null), m();
    try {
      let t = Yg({
          scene: _,
          attacker: new xh(0, fighterProfiles[e], -.4),
          defender: new xh(1, fighterProfiles[n], .4),
          attRig: MC(),
          defRig: MC(),
          fx: r,
          audio: jC,
          arena: o,
          cam: a,
          popup: AC,
          speech: AC,
          onImpact: AC
        }),
        i = 0;
      for (; !t.done && i < 180;) t.step(1 / 30), i++, i === 20 && (await p());
    } catch (t) {
      console.warn(`[prewarm] grapple`, e, t);
    }
    m();
  }
  if (!a && i.includes(`mbapu`)) {
    m();
    try {
      yu();
      let e = {
          particles: {
            emit: AC
          },
          dust: AC,
          shockwave: AC,
          hitSpark: AC
        },
        n = {
          set: AC,
          shake: AC,
          snap: AC,
          tilt: AC,
          punch: AC,
          camera: t
        },
        r = {
          cheer: AC,
          paparazzi: AC,
          setMood: AC
        },
        i = new xh(0, fighterProfiles.modi, -1.5),
        a = new xh(1, fighterProfiles.mbapu, 1.5);
      a.boss = !0, a.hp = a.maxHp;
      let o = new Eu({
          scene: _,
          caster: i,
          target: a,
          casterRig: MC(),
          targetRig: MC(),
          fx: e,
          audio: jC,
          cam: n,
          arena: r,
          flash: AC,
          clipTime: () => null,
          popup: AC,
          speech: AC
        }),
        s = 0;
      for (; !o.done && s < 240;) o.step(1 / 30), s++, s % 8 == 0 && (await p());
      await p();
    } catch (e) {
      console.warn(`[prewarm] budget`, e);
    }
    m();
  }
  if (!a) try {
    new tg(_), new og(_, -1, 1);
  } catch (e) {
    console.warn(`[prewarm] extras`, e);
  }
  await p(), m(), n.remove(o), s.dispose();
  for (let e of u) e.dispose();
  for (let e of c) l.has(e) || e.dispose();
  r.balance();
  try {
    await e.compileAsync(n, t);
  } catch {
    e.compile(n, t);
  }
  let y = new Set();
  n.traverseVisible(e => {
    e.isLight && y.add(e);
  });
  let b = [];
  n.traverse(e => {
    !e.visible && !e.isLight && (b.push(e), e.visible = !0);
  });
  let ee = [];
  n.traverseVisible(e => {
    e.isLight && !y.has(e) && ee.push(e);
  });
  for (let e of ee) e.visible = !1;
  r.balance();
  let te = new ae(64, 64),
    ne = e.getRenderTarget();
  e.setRenderTarget(te), e.render(n, t), e.setRenderTarget(ne), te.dispose();
  for (let e of ee) e.visible = !0;
  for (let e of b) e.visible = !1;
  r.balance();
  for (let t of l) e.initTexture(t);
  n.traverse(t => {
    let n = t.material;
    if (n) for (let t of Array.isArray(n) ? n : [n]) {
      let n = t.map;
      n && e.initTexture(n);
    }
  });
}
var PC = `sansad-showdown:gfx`,
  FC = [`auto`, `smooth`, `saver`];
function IC() {
  try {
    let e = localStorage.getItem(PC);
    return e && FC.includes(e) ? e : `auto`;
  } catch {
    return `auto`;
  }
}
var LC = class {
  constructor() {
    k(this, `mode`, IC()), k(this, `fightTime`, 0), k(this, `cooled`, !1), k(this, `onChange`, null), k(this, `onSample`, null), k(this, `frames`, 0), k(this, `time`, 0), k(this, `sampled`, 0);
  }
  fightFps(e) {
    return e ? 60 : this.mode === `saver` ? 30 : this.mode === `smooth` ? 60 : this.cooled ? 30 : 60;
  }
  wantsLowerRes() {
    return N && this.mode === `auto` && this.fightTime >= 360;
  }
  tick(e, t, n, r) {
    t && (this.fightTime += e, this.measure(e)), N && !r && this.mode === `auto` && !this.cooled && n && this.fightTime >= 240 && (this.cooled = !0, this.onChange?.());
  }
  cycle() {
    this.mode = FC[(FC.indexOf(this.mode) + 1) % FC.length];
    try {
      localStorage.setItem(PC, this.mode);
    } catch {}
    return this.onChange?.(), this.mode;
  }
  label() {
    return this.mode === `smooth` ? `GRAPHICS: SMOOTH` : this.mode === `saver` ? `GRAPHICS: BATTERY SAVER` : this.cooled ? `GRAPHICS: AUTO (COOL)` : `GRAPHICS: AUTO`;
  }
  measure(e) {
    let t = this.fightTime;
    if (t > 30 && t <= 60 || t > 570 && t <= 600) {
      this.frames++, this.time += e;
      return;
    }
    let n = t > 600 ? 10 : +(t > 60);
    n && this.sampled < n && this.time > 0 && (this.sampled = n, this.onSample?.(n, Math.round(this.frames / this.time)), this.frames = 0, this.time = 0);
  }
};
function RC(e) {
  return (e.super && e.styleSuper ? 3 : e.moveX === -1 ? 1 : e.moveX === 1 ? 2 : 0) | (e.up ? 4 : 0) | (e.down ? 8 : 0) | (e.punch ? 16 : 0) | (e.kick ? 32 : 0) | (e.grab ? 64 : 0) | (e.super ? 128 : 0);
}
function zC(e) {
  let t = e & 3;
  return {
    moveX: t === 1 ? -1 : +(t === 2),
    up: !!(e & 4),
    down: !!(e & 8),
    punch: !!(e & 16),
    kick: !!(e & 32),
    grab: !!(e & 64),
    super: !!(e & 128),
    styleSuper: !!(e & 128) && t === 3
  };
}
function BC(e, t) {
  let n = Math.min(t.length, 8),
    r = new ArrayBuffer(6 + n),
    i = new DataView(r);
  i.setUint8(0, 1), i.setUint32(1, e), i.setUint8(5, n);
  for (let e = 0; e < n; e++) i.setUint8(6 + e, t[t.length - n + e]);
  return r;
}
function VC(e) {
  if (e.byteLength < 6) return null;
  let t = new DataView(e);
  if (t.getUint8(0) !== 1) return null;
  let n = t.getUint8(5);
  if (e.byteLength < 6 + n) return null;
  let r = [];
  for (let e = 0; e < n; e++) r.push(t.getUint8(6 + e));
  return {
    seq: t.getUint32(1),
    frames: r
  };
}
var HC = class e {
  constructor() {
    k(this, `frames`, new Map()), k(this, `next`, -1), k(this, `newest`, -1), k(this, `held`, 0), k(this, `pendingEdges`, 0), k(this, `pendingStyled`, !1), k(this, `leastSpare`, 1 / 0), k(this, `takes`, 0);
  }
  push(e, t) {
    for (let n = 0; n < t.length; n++) {
      let r = e - (t.length - 1 - n);
      r < 0 || this.next >= 0 && r < this.next || this.frames.has(r) || this.frames.set(r, t[n]);
    }
    this.newest = Math.max(this.newest, e), this.next < 0 && this.frames.size && (this.next = Math.min(...this.frames.keys()));
  }
  take() {
    if (this.next < 0) return zC(0);
    for (; this.newest - this.next > e.MAX_BACKLOG;) this.skip();
    if (this.drain(), this.frames.has(this.next)) {
      let e = this.frames.get(this.next);
      this.frames.delete(this.next), this.next++;
      let t = e | this.pendingEdges;
      return this.pendingStyled && t & 128 && (t |= 3), this.pendingEdges = 0, this.pendingStyled = !1, this.held = e & -241 & ((e & 3) == 3 ? -4 : 255), zC(t);
    }
    return this.newest > this.next + 1 ? (this.skip(), this.take()) : zC(this.held);
  }
  drain() {
    if (this.leastSpare = Math.min(this.leastSpare, this.newest - this.next), !(++this.takes < e.DRAIN_EVERY)) {
      for (let e = 0; e < this.leastSpare; e++) this.skip();
      this.takes = 0, this.leastSpare = 1 / 0;
    }
  }
  defer(e) {
    this.pendingEdges |= RC(e) & 240, e.super && e.styleSuper && (this.pendingStyled = !0);
  }
  skip() {
    let e = this.frames.get(this.next);
    e !== void 0 && (this.pendingEdges |= e & 240, e & 128 && (e & 3) == 3 && (this.pendingStyled = !0), this.held = e & -241, this.frames.delete(this.next)), this.next++;
  }
  get backlog() {
    return this.next < 0 ? 0 : Math.max(0, this.newest - this.next + 1);
  }
  get ack() {
    return this.next - 1;
  }
};
k(HC, `MAX_BACKLOG`, 4), k(HC, `DRAIN_EVERY`, 30);
function UC(e) {
  return e === null ? 3 : Math.min(6, Math.round((e / 2 + 33) * (60 / 1e3)));
}
var WC = class {
    constructor() {
      k(this, `held`, []), k(this, `frames`, 0);
    }
    reset(e) {
      this.frames = e, this.held.length = 0;
    }
    pass(e) {
      return this.held.push(e), this.held.length > this.frames ? this.held.shift() : et();
    }
  },
  GC = [`idle`, `walk`, `crouch`, `jump`, `attack`, `hitstun`, `blockstun`, `knockdown`, `getup`, `ko`, `super`, `frozen`, `victory`, `intro`],
  KC = e => Math.round(e * 1e3) / 1e3,
  qC = {
    crouching: 1,
    holdingBack: 2,
    grounded: 4,
    attackHasHit: 8,
    airAttackUsed: 16
  },
  JC = [`punch`, `kick`, `grab`],
  YC = `Your game was away for too long, so your friend won the fight.`,
  XC = class e {
    constructor(e, t, n) {
      k(this, `peer`, void 0), k(this, `code`, void 0), k(this, `ev`, void 0), k(this, `battle`, null), k(this, `ended`, !1), k(this, `friendAway`, !1), k(this, `selfAway`, !1), k(this, `linkDown`, !1), k(this, `linkTimer`, 0), k(this, `log`, () => void 0), this.peer = e, this.code = t, this.ev = n;
    }
    get role() {
      return this.peer.role;
    }
    static async host(t, n, r) {
      let i = null,
        o = e.handlers(() => i, r),
        {
          peer: s,
          code: c,
          connected: l
        } = await a.host(o, n);
      return i = new e(s, c, t), r && (i.log = r), {
        code: c,
        connected: l.then(() => i)
      };
    }
    static async join(t, n, r) {
      let i = null,
        o = e.handlers(() => i, r),
        s = await a.join(t, o);
      return i = new e(s, t, n), r && (i.log = r), i;
    }
    static handlers(e, t) {
      return {
        log: t,
        onCtrl: t => e()?.onCtrl(t),
        onInput: t => e()?.onInput(t),
        onState: t => e()?.onState(t),
        onLost: () => e()?.end(`The connection to your friend was lost.`)
      };
    }
    battleNet() {
      return {
        role: this.peer.role,
        send: e => this.peer.send(e),
        sendSnapshot: e => this.peer.sendInput(e),
        sendInputs: e => this.peer.sendInput(e),
        roundTrip: () => this.peer.latency()?.median ?? null
      };
    }
    send(e) {
      this.peer.send(e);
    }
    setAway(e) {
      this.selfAway = e, this.peer.send({
        t: `away`,
        on: e
      });
    }
    friendIsHere() {
      this.friendAway && (this.log(`friend back (game data)`), this.friendAway = !1, this.peer.quietOk = !1, this.ev.onAway(this.linkDown));
    }
    latency() {
      return this.peer.latency();
    }
    linkInfo() {
      return this.peer.linkInfo();
    }
    get friendIsAway() {
      return this.friendAway;
    }
    leave(e) {
      this.ended || (this.peer.send(e ? {
        t: `bye`,
        why: e
      } : {
        t: `bye`
      }), setTimeout(() => this.close(), 120), this.ended = !0);
    }
    close() {
      this.ended = !0, clearTimeout(this.linkTimer), this.battle = null, this.peer.close();
    }
    forceRestart() {
      return this.peer.forceRestart();
    }
    onCtrl(e) {
      switch (e.t) {
        case `ev`:
          this.battle?.applyNetEvent(e);
          break;
        case `lobby`:
          this.ev.onLobby(e);
          break;
        case `start`:
          this.ev.onStart(e);
          break;
        case `away`:
          this.log(`friend ${e.on ? `away` : `back`}`), this.friendAway = !!e.on, this.peer.quietOk = this.friendAway, this.ev.onAway(this.friendAway || this.linkDown);
          break;
        case `rematch`:
          this.ev.onRematch?.();
          break;
        case `chat`:
          this.ev.onChat?.(e);
          break;
        case `loaded`:
          this.log(`friend loaded`), this.ev.onLoaded?.();
          break;
        case `bye`:
          this.log(`friend said bye${e.why ? ` (${String(e.why)})` : ``}`), this.end(e.why === `away` ? YC : `Your friend left the room.`);
      }
    }
    onInput(e) {
      let t = this.battle;
      if (!t) return;
      if (this.friendIsHere(), typeof e == `string`) {
        try {
          let n = JSON.parse(e);
          n.t === `s` && t.applySnapshot(n);
        } catch {}
        return;
      }
      let n = VC(e);
      n && t.pushRemoteInputs(n.seq, n.frames);
    }
    onState(e) {
      if (!this.ended) {
        if (e === `disconnected` || e === `failed`) {
          if (e === `failed` && !this.peer.canRecover) {
            this.end(`The connection to your friend was lost.`);
            return;
          }
          this.linkDown || (this.linkDown = !0, this.ev.onAway(!0), clearTimeout(this.linkTimer), this.linkTimer = window.setTimeout(() => this.end(`The connection to your friend was lost.`), this.friendAway ? 12e4 : 45e3));
        } else e === `connected` && this.linkDown ? (this.linkDown = !1, clearTimeout(this.linkTimer), this.peer.send({
          t: `away`,
          on: this.selfAway
        }), this.ev.onAway(this.friendAway)) : e === `closed` && this.end(`The connection to your friend was lost.`);
      }
    }
    end(e) {
      this.ended || (this.log(`end: ${e}`), this.close(), this.ev.onEnd(e));
    }
  },
  ZC = 1e3,
  QC = [6e4, 18e4, 6e5],
  $C = e => QC[Math.max(0, Math.min(QC.length, Math.floor(e)) - 1)] ?? QC[0],
  ew = 15e3,
  tw = [{
    id: `karyakarta`,
    name: `Karyakarta`,
    min: 0,
    color: `#b08d6a`,
    icon: `🪧`
  }, {
    id: `parshad`,
    name: `Parshad`,
    min: 900,
    color: `#9fb4c7`,
    icon: `📣`
  }, {
    id: `vidhayak`,
    name: `Vidhayak`,
    min: 1050,
    color: `#e0b84a`,
    icon: `🎖️`
  }, {
    id: `saansad`,
    name: `Saansad`,
    min: 1200,
    color: `#4fc3a1`,
    icon: `🏛️`
  }, {
    id: `mantri`,
    name: `Mantri`,
    min: 1350,
    color: `#7aa7ff`,
    icon: `💼`
  }, {
    id: `samrat`,
    name: `Kursi Samrat`,
    min: 1500,
    color: `#ff7a59`,
    icon: `👑`
  }];
