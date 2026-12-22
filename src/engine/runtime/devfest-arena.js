// DevFest hall arena. The fight is on the parquet in front of the tables, with
// the centre aisle running away to the stage. Guests are generic figures.
function devfestLight() {
  return {
    skyTop: 0xf3ead8,
    skyMid: 0xf6eedd,
    skyBottom: 0xfaf4e6,
    fog: 0xf3e8d2,
    fogNear: 20,
    fogFar: 95,
    ground: 0x8a5a36,
    platformSide: 0x6f4527,
    sunColor: 0xffefd2,
    sunIntensity: 1.75,
    sunPos: [-4, 15, 8],
    hemiSky: 0xfff6e4,
    hemiGround: 0xe2cba8,
    hemiIntensity: 1.75,
    // Indoors: parked under the ground, out of sight.
    sunDisc: [0, -60, -60],
    sunDiscColor: 0xfff3d8,
    exposure: 1,
    floorRoughness: .85
  };
}
// Basket-weave parquet: blocks of three planks, turned on every other block.
function devfestParquet(c, width, height, block) {
  const random = pcceSeed(),
    woods = ['#a8683a', '#b67746', '#9a5c32', '#c08552', '#ad6f40'],
    plank = block / 3;
  c.fillStyle = '#6d4022';
  c.fillRect(0, 0, width, height);
  for (let y = 0; y < height; y += block) for (let x = 0; x < width; x += block) {
    const turned = (x + y) / block % 2;
    for (let i = 0; i < 3; i++) {
      c.fillStyle = woods[Math.floor(random() * woods.length)];
      if (turned) c.fillRect(x + i * plank + 1, y + 1, plank - 2, block - 2);
      else c.fillRect(x + 1, y + i * plank + 1, block - 2, plank - 2);
    }
  }
}
function devfestFloor() {
  return Xt(2048, 1024, c => {
    devfestParquet(c, 2048, 1024, 64);
    // Soft pools of light under the chandeliers.
    for (const x of [512, 1024, 1536]) {
      const glow = c.createRadialGradient(x, 512, 20, x, 512, 420);
      glow.addColorStop(0, 'rgba(255,236,196,.3)');
      glow.addColorStop(1, 'rgba(255,236,196,0)');
      c.fillStyle = glow;
      c.fillRect(0, 0, 2048, 1024);
    }
  });
}
function devfestArena(group) {
  group.name = 'DevFest hall';
  const random = pcceSeed(),
    boxes = [],
    rods = [],
    rounds = [],
    shades = [],
    rings = [],
    bulbs = [];
  const box = (x, y, z, w, h, d, color, ry = 0) => boxes.push([x, y, z, w, h, d, color, 0, ry, 0]);
  const rod = (x, y, z, r, height, color, rz = 0, rx = 0) => rods.push([x, y, z, r, height, r, color, rx, 0, rz]);
  const round = (x, y, z, w, h, d, color) => rounds.push([x, y, z, w, h, d, color, 0, 0, 0]);
  const pick = list => list[Math.floor(random() * list.length)];
  function panel(x, y, z, w, h, material, ry = 0, rx = 0) {
    const mesh = new C(new S(w, h), material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, 0);
    group.add(mesh);
    return mesh;
  }
  const white = 0xf8f4ea,
    gold = 0xe0a81f,
    brass = 0xb98a3c,
    black = 0x1d1e22,
    blue = 0x27508c,
    cream = 0xf4ead2;
  const base = -.26,
    side = 14.2,
    back = -26,
    front = 12,
    top = 7.2,
    depth = front - back,
    middle = (front + back) / 2;

  // Shell. The planes face inwards, so a camera that swings outside sees in.
  const parquet = Xt(512, 512, c => devfestParquet(c, 512, 512, 64));
  parquet.wrapS = parquet.wrapT = 1000;
  parquet.repeat.set(side / 2, depth / 4);
  const floor = panel(0, base, middle, side * 2, depth, fn({
    map: parquet,
    roughness: .85
  }), 0, -Math.PI / 2);
  floor.receiveShadow = true;
  const tiles = Xt(512, 512, c => {
    c.fillStyle = '#cfc6b2';
    c.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      c.fillStyle = ['#f6f0e2', '#f1eadb', '#f8f3e7'][(x * 5 + y * 3) % 3];
      c.fillRect(x * 128 + 3, y * 128 + 3, 122, 122);
    }
    // One recessed lamp and one air vent in each four-by-four patch.
    c.fillStyle = '#fffbe9';
    c.shadowColor = '#ffe9a8';
    c.shadowBlur = 34;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(64, 64, 22, 0, Math.PI * 2);
      c.fill();
    }
    c.shadowBlur = 0;
    c.fillStyle = '#aba491';
    for (let i = 0; i < 6; i++) c.fillRect(280, 284 + i * 16, 80, 7);
  });
  tiles.wrapS = tiles.wrapT = 1000;
  tiles.repeat.set(side / 1.6, depth / 3.2);
  panel(0, top, middle, side * 2, depth, new h({
    map: tiles
  }), 0, Math.PI / 2);
  for (const s of [-1, 1]) box(s * 4.4, top - .16, middle, .5, .32, depth, cream);
  for (const z of [-24, -12, 0]) box(0, top - .1, z, 8.4, .2, .4, cream);
  const wallTexture = Xt(1024, 512, c => {
    c.fillStyle = '#f6ecd4';
    c.fillRect(0, 0, 1024, 512);
    // Perforated acoustic panels.
    for (let x = 0; x < 1024; x += 128) {
      c.fillStyle = '#e9e2d1';
      c.fillRect(x + 2, 132, 124, 178);
      c.fillStyle = '#c3bba7';
      for (let py = 144; py < 304; py += 14) for (let px = 10; px < 122; px += 14) c.fillRect(x + px, py, 7, 5);
    }
    // Timber boards below.
    for (let y = 316; y < 512; y += 14) {
      c.fillStyle = ['#7b4a2c', '#85522f', '#734427', '#8d5936'][y / 2 % 4];
      c.fillRect(0, y, 1024, 13);
    }
    c.fillStyle = '#5c351d';
    c.fillRect(0, 310, 1024, 7);
  });
  wallTexture.wrapS = 1000;
  const wall = (x, z, width, ry) => {
    const map = wallTexture.clone();
    map.repeat.set(width / 9, 1);
    map.needsUpdate = true;
    panel(x, (top + base) / 2, z, width, top - base, fn({
      map,
      roughness: .9
    }), ry);
  };
  wall(0, back, side * 2, 0);
  wall(-side, middle, depth, Math.PI / 2);
  wall(side, middle, depth, -Math.PI / 2);

  // Doors, wall lamps and fans down both sides.
  for (const s of [-1, 1]) {
    for (const z of [-19, -11]) {
      box(s * (side - .05), 1.15, z, .14, 2.8, 2.1, 0x1b3760);
      box(s * (side - .12), 1.1, z, .1, 2.6, 1.8, blue);
      box(s * (side - .19), 1.05, z + .7, .08, .3, .07, brass);
    }
    for (const z of [-23, -15, -7]) {
      rod(s * (side - .16), 3.2, z, .05, .5, brass);
      for (const dz of [-.22, .22]) bulbs.push([s * (side - .3), 3.5, z + dz, .13, .16, .13, 0xffe2a0, 0, 0, 0]);
    }
    rod(s * (side - .3), 4.7, -13, .52, .1, 0x8d9298, Math.PI / 2);
    rod(s * (side - .36), 4.7, -13, .12, .16, black, Math.PI / 2);
  }
  rod(12.6, .25, back + .3, .13, .75, 0xd3312b);

  // Stage, welcome screen and banners. No sponsor marks are reproduced.
  box(0, .02, back + 1.9, 13, .56, 3.8, 0x59351f);
  box(0, .33, back + 1.9, 13.1, .07, 3.9, 0x8c5a38);
  box(0, 3.35, back + .3, 10.1, 5.5, .3, black);
  const screen = panel(0, 3.35, back + .47, 9.7, 5.1, new h({
    toneMapped: false,
    map: Xt(1024, 538, c => {
      const sky = c.createLinearGradient(0, 0, 0, 538);
      sky.addColorStop(0, '#b9e6fb');
      sky.addColorStop(1, '#d9f3fd');
      c.fillStyle = sky;
      c.fillRect(0, 0, 1024, 538);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#1f2328';
      c.font = 'bold 62px Arial';
      c.fillText('Welcome to', 512, 118);
      c.fillStyle = '#ffd978';
      c.strokeStyle = '#1f2328';
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(212, 176);
      c.arc(812, 250, 74, -Math.PI / 2, Math.PI / 2);
      c.arc(212, 250, 74, Math.PI / 2, Math.PI * 1.5);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#1f2328';
      c.font = 'bold 82px Arial';
      c.fillText('DevFest Goa 2026', 512, 254);
      const flower = (x, y, r, color) => {
        c.fillStyle = color;
        for (let i = 0; i < 8; i++) {
          c.beginPath();
          c.arc(x + Math.cos(i * Math.PI / 4) * r * .62, y + Math.sin(i * Math.PI / 4) * r * .62, r * .42, 0, Math.PI * 2);
          c.fill();
        }
        c.fillRect(x - r * .6, y - r * .6, r * 1.2, r * 1.2);
      };
      flower(150, 402, 58, '#4285f4');
      flower(884, 420, 50, '#34a853');
      c.fillStyle = '#ea4335';
      c.fillRect(742, 392, 104, 34);
      c.fillRect(777, 357, 34, 104);
      c.fillStyle = '#34a853';
      for (const x of [250, 306, 362]) {
        c.beginPath();
        c.arc(x, 432, 32, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = '#fbbc04';
      c.beginPath();
      c.arc(660, 440, 34, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#3c4043';
      c.font = '34px Arial';
      c.fillText('Code · Build · Connect', 512, 370);
    })
  }));
  screen.name = 'DevFest screen';
  const banner = fn({
    roughness: .8,
    map: Xt(160, 512, c => {
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, 160, 512);
      c.textAlign = 'center';
      c.fillStyle = '#1f2328';
      c.font = 'bold 34px Arial';
      c.fillText('DevFest', 80, 56);
      c.font = '24px Arial';
      c.fillText('Goa 2026', 80, 88);
      ['#4285f4', '#ea4335', '#fbbc04', '#34a853'].forEach((color, i) => {
        c.fillStyle = color;
        c.fillRect(28, 128 + i * 90, 104, 62);
      });
    })
  });
  for (const s of [-1, 1]) {
    panel(s * 5.95, 3.3, back + .5, 1.6, 5.3, banner);
    // Loudspeakers and lighting stands either side of the stage.
    box(s * 8.1, 3.1, back + .9, .9, 1.4, .7, black);
    rod(s * 8.1, 1.1, back + .9, .05, 2.7, black);
    rod(s * 10.6, 1.9, back + 2.6, .05, 4.3, black);
    for (let i = 0; i < 4; i++) for (const y of [3.85, 4.35]) rod(s * 10.6 + (i - 1.5) * .46, y, back + 2.7, .17, .36, black, 0, Math.PI / 2);
  }
  // Camera on a tripod in the aisle.
  for (const [dx, dz] of [[-.3, .2], [.3, .2], [0, -.35]]) rod(-2.1 + dx / 2, .45, -19 + dz / 2, .025, 1.45, black, -dx * .5, dz * .5);
  box(-2.1, 1.28, -19, .26, .26, .5, black);

  // Round tables with covered chairs and yellow sashes, either side of the aisle.
  const shirts = [0xf4f4f0, 0x23262d, 0x3b6ea8, 0xd8b7a6, 0x5a7f5c, 0x7c2d3e, 0xb9c4cc, 0x2d4a5e, 0xe8d9a8],
    skins = [0x8d5a3b, 0xa06a45, 0xb67c55, 0x7a4b30];
  function guest(x, z, angle) {
    const dx = Math.sin(angle),
      dz = Math.cos(angle),
      height = random() * .08;
    round(x, base + .82 + height, z, .23, .36, .19, pick(shirts));
    round(x, base + 1.3 + height, z, .125, .15, .13, pick(skins));
    // Hair sits towards the back of the head, away from the table.
    round(x - dx * .035, base + 1.36 + height, z - dz * .035, .14, .13, .145, 0x17120f);
  }
  function table(x, z) {
    rods.push([x, base + .4, z, 1.02, .72, 1.02, 0xeec24c, 0, 0, 0]);
    rods.push([x, base + .62, z, 1.08, .34, 1.08, white, 0, 0, 0]);
    const seats = 7,
      turn = random() * Math.PI;
    for (let i = 0; i < seats; i++) {
      const a = turn + i / seats * Math.PI * 2,
        dx = Math.sin(a),
        dz = Math.cos(a),
        cx = x + dx * 1.5,
        cz = z + dz * 1.5,
        // Local +z of the chair points at the table.
        facing = a + Math.PI;
      box(cx, base + .27, cz, .5, .54, .5, white, facing);
      box(cx + dx * .24, base + .62, cz + dz * .24, .48, .86, .09, white, facing);
      box(cx + dx * .25, base + .74, cz + dz * .25, .51, .13, .11, gold, facing);
      box(cx + dx * .32, base + .6, cz + dz * .32, .13, .34, .04, gold, facing);
      if (random() < .74) guest(cx, cz, facing);
    }
    for (let i = 0; i < 3; i++) {
      const a = random() * Math.PI * 2;
      box(x + Math.cos(a) * .55, base + .82, z + Math.sin(a) * .55, .3, .05, .22, pick([black, 0x3e7a5a, 0xffffff, blue]), a);
    }
  }
  for (const z of [-8.2, -12.2, -16.2, -20]) for (const s of [-1, 1]) {
    table(s * 3.7, z);
    table(s * 7.3, z - .5);
    if (z < -12) table(s * 10.9, z);
  }
  // A few organisers standing in the aisle.
  for (const [x, z, shirt] of [[-.7, -17.5, 0x23262d], [.1, -18, 0xf4f4f0], [1.1, -15.2, 0x2d4a5e]]) {
    for (const s of [-.08, .08]) rod(x + s, base + .42, z, .07, .84, 0x23262d);
    round(x, base + 1.13, z, .21, .36, .15, shirt);
    round(x, base + 1.62, z, .115, .14, .12, pick(skins));
    round(x, base + 1.67, z - .03, .13, .125, .13, 0x17120f);
  }

  // Tiered brass chandeliers down the middle of the hall.
  for (const z of [-5.5, -11.5, -17.5]) {
    rod(0, 6.3, z, .03, 1.8, brass);
    round(0, 5.1, z, .17, .3, .17, brass);
    [[4.75, 1.05, 10], [5.35, .68, 7]].forEach(([y, r, count]) => {
      rings.push([0, y, z, r, r, 1, brass, Math.PI / 2, 0, 0]);
      for (let i = 0; i < count; i++) {
        const a = i / count * Math.PI * 2,
          x = Math.cos(a) * r,
          dz = Math.sin(a) * r;
        if (i < count / 2 && count % 2 === 0) rods.push([0, y, z, .018, r * 2, .018, brass, Math.PI / 2, 0, -a + Math.PI / 2]);
        rod(x, y + .09, z + dz, .025, .2, brass);
        shades.push([x, y + .27, z + dz, .15, .2, .15, 0xfff0cf, 0, 0, 0]);
      }
    });
    const glow = M(0xffdf9a, 3.4, .34);
    glow.position.set(0, 5.1, z + .4);
    group.add(glow);
  }

  arenaBatch(group, new T(1, 1, 1), boxes);
  arenaBatch(group, new D(1, 1, 1, N ? 12 : 18), rods);
  arenaBatch(group, new w(1, N ? 7 : 10, N ? 5 : 8), rounds);
  arenaBatch(group, new pe(1, .03, 5, 28), rings);
  // Lamps are lit from inside, so they ignore the room's lighting.
  arenaBatch(group, new D(1, .55, 1, 10), shades, new h({
    toneMapped: false
  }));
  arenaBatch(group, new w(1, 8, 6), bulbs, new h({
    toneMapped: false
  }));
  group.userData.wind = {
    value: 0
  };
}
