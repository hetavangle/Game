// Swimming pool arena. Fighters stand on the deck; the lanes run away from the
// camera. Static pieces are batched by shape, as in the PCCE courtyard.
function poolLight() {
  return {
    skyTop: 0x1b86d6,
    skyMid: 0x7fd0f0,
    skyBottom: 0xf4fbff,
    fog: 0xd3ecf5,
    fogNear: 24,
    fogFar: 90,
    ground: 0x6d9a58,
    platformSide: 0x8fb3bd,
    sunColor: 0xfff3da,
    sunIntensity: 2.55,
    sunPos: [-9, 14, 8],
    hemiSky: 0xe4f6ff,
    hemiGround: 0x8fb4bd,
    hemiIntensity: 1.5,
    sunDisc: [-42, 31, -90],
    sunDiscColor: 0xfff9e2,
    exposure: 1,
    floorRoughness: .5
  };
}
function poolDeckFloor() {
  return Xt(2048, 1024, c => {
    const random = pcceSeed(),
      tiles = ['#dfe7e6', '#d5e0e0', '#e6ebe8', '#cfdcdd'];
    c.fillStyle = '#a9bcc0';
    c.fillRect(0, 0, 2048, 1024);
    for (let y = 0; y < 1024; y += 64) for (let x = 0; x < 2048; x += 64) {
      c.fillStyle = tiles[Math.floor(random() * tiles.length)];
      c.fillRect(x + 2, y + 2, 60, 60);
    }
    // Wave-tile borders along both long edges.
    for (const y of [64, 896]) {
      c.fillStyle = '#0f6f9f';
      c.fillRect(0, y, 2048, 64);
      c.strokeStyle = '#eafaff';
      c.lineWidth = 9;
      c.beginPath();
      for (let x = 0; x <= 2048; x += 8) c.lineTo(x, y + 32 + Math.sin(x / 2048 * Math.PI * 64) * 13);
      c.stroke();
    }
    // Puddles left by swimmers.
    for (let i = 0; i < 26; i++) {
      const x = random() * 2048,
        y = 170 + random() * 690,
        r = 26 + random() * 62;
      c.fillStyle = 'rgba(66,137,163,.16)';
      c.beginPath();
      c.ellipse(x, y, r * 1.7, r * .6, random() * .6 - .3, 0, Math.PI * 2);
      c.ellipse(x + r, y + r * .3, r * .8, r * .34, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.save();
    c.translate(1024, 512);
    c.fillStyle = 'rgba(15,111,159,.88)';
    c.beginPath();
    c.arc(0, 0, 196, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#ffd257';
    c.lineWidth = 12;
    c.stroke();
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#ffffff';
    c.font = '900 116px Arial';
    c.fillText('POOL', 0, -28);
    c.font = 'bold 40px Arial';
    c.fillText('DECK', 0, 58);
    c.strokeStyle = '#8fe4ff';
    c.lineWidth = 9;
    for (const y of [104, 130]) {
      c.beginPath();
      for (let x = -96; x <= 96; x += 4) c.lineTo(x, y + Math.sin(x / 12) * 7);
      c.stroke();
    }
    c.restore();
  });
}
function poolWater(clock) {
  const water = new h({
    color: 0xffffff
  });
  water.onBeforeCompile = shader => {
    shader.uniforms.poolTime = clock;
    shader.vertexShader = 'varying vec3 vPool;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vPool = (modelMatrix * vec4(position, 1.0)).xyz;`);
    shader.fragmentShader = `varying vec3 vPool;
      uniform float poolTime;
      float poolCaustic(vec2 uv, float t) {
        vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
        vec2 i = p;
        float c = 1.0;
        for (int n = 0; n < ${N ? 2 : 4}; n++) {
          float a = t * (1.0 - 3.5 / float(n + 1));
          i = p + vec2(cos(a - i.x) + sin(a + i.y), sin(a - i.y) + cos(a + i.x));
          float sx = sin(i.x + a), cy = cos(i.y + a);
          c += 1.0 / max(length(vec2(p.x * .005 / (sx == 0.0 ? 1e-3 : sx), p.y * .005 / (cy == 0.0 ? 1e-3 : cy))), 1e-3);
        }
        c = 1.17 - pow(c / ${N ? 2 : 4}.0, 1.4);
        return clamp(pow(abs(c), 8.0), 0.0, 1.0);
      }
    ` + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      {
        vec3 eye = cameraPosition - vPool;
        float away = length(eye);
        float grazing = 1.0 - clamp(eye.y / away, 0.0, 1.0);
        float ripple = sin(vPool.z * 5.1 + poolTime * 1.7 + sin(vPool.x * 2.3 + poolTime)) * .5
          + sin(vPool.z * 9.7 - poolTime * 2.3 + vPool.x * 3.1) * .5;
        // The dark line painted down the middle of each lane.
        float lane = abs(fract((vPool.x + ripple * .09) / ${POOL_LANE.toFixed(3)}) - .5) * ${POOL_LANE.toFixed(3)};
        vec3 tint = mix(vec3(.035, .50, .68), vec3(.02, .33, .56), smoothstep(6.0, 21.0, -vPool.z));
        tint = mix(tint, vec3(.015, .16, .36), .62 * (1.0 - smoothstep(.09, .16, lane)));
        tint += vec3(.42, .62, .58) * poolCaustic(vPool.xz * .27, poolTime * .55) * (1.0 - smoothstep(14.0, 30.0, away));
        float shine = pow(grazing, 5.0) * .55 + smoothstep(.55, 1.0, ripple) * .16;
        diffuseColor.rgb = mix(tint, vec3(.74, .91, .98), clamp(shine, 0.0, .8));
      }`);
  };
  return water;
}
// One instanced mesh per shape. Entries are [x, y, z, w, h, d, color, rx, ry, rz].
function arenaBatch(group, geometry, entries, material = fn({ roughness: .8 })) {
  const mesh = new _(geometry, material, entries.length),
    item = new v(),
    tint = new Xe();
  entries.forEach(([x, y, z, w, h, d, color, rx, ry, rz], i) => {
    item.position.set(x, y, z);
    item.rotation.set(rx, ry, rz);
    item.scale.set(w, h, d);
    item.updateMatrix();
    mesh.setMatrixAt(i, item.matrix);
    mesh.setColorAt(i, tint.setHex(color));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
  mesh.receiveShadow = true;
  group.add(mesh);
}
const POOL_LANE = 1.95;
function poolArena(group) {
  group.name = 'Swimming pool';
  const random = pcceSeed(),
    boxes = [],
    rods = [],
    blobs = [],
    cones = [],
    beads = [];
  const box = (x, y, z, w, h, d, color, ry = 0) => boxes.push([x, y, z, w, h, d, color, 0, ry, 0]);
  const rod = (x, y, z, r, height, color, rz = 0, rx = 0) => rods.push([x, y, z, r, height, r, color, rx, 0, rz]);
  const blob = (x, y, z, w, h, d, color) => blobs.push([x, y, z, w, h, d, color, 0, 0, 0]);
  function panel(x, y, z, w, h, texture) {
    const mesh = new C(new S(w, h), fn({
      map: texture,
      roughness: .8
    }));
    mesh.position.set(x, y, z);
    group.add(mesh);
  }
  const white = 0xf5fafb,
    blue = 0x1278ac,
    navy = 0x163e5c,
    steel = 0xb9c9cf,
    yellow = 0xffc843,
    red = 0xe2503f;
  const half = POOL_LANE * 4,
    near = -5.1,
    far = -20.6,
    length = near - far,
    middle = (near + far) / 2;

  // Deck, water and raised coping.
  const tiles = Xt(256, 256, c => {
    c.fillStyle = '#b4c6c8';
    c.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      c.fillStyle = ['#dce5e3', '#d3dedd', '#e3e9e5'][(x * 3 + y * 5) % 3];
      c.fillRect(x * 64 + 1, y * 64 + 1, 62, 62);
    }
  });
  tiles.wrapS = tiles.wrapT = 1000;
  tiles.repeat.set(28, 14);
  const deck = new C(new S(72, 36), fn({
    map: tiles,
    roughness: .7
  }));
  deck.rotation.x = -Math.PI / 2;
  deck.position.set(0, -.26, -12);
  deck.receiveShadow = true;
  group.add(deck);
  const clock = {
    value: 0
  };
  const water = new C(new S(half * 2, length), poolWater(clock));
  water.name = 'Pool water';
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -.19, middle);
  group.add(water);
  for (const side of [-1, 1]) {
    box(side * (half + .22), -.16, middle, .44, .2, length + .88, white);
    box(side * (half + .02), -.13, middle, .05, .15, length, blue);
  }
  for (const z of [near + .22, far - .22]) box(0, -.16, z, half * 2, .2, .44, white);
  box(0, -.13, far + .02, half * 2, .15, .05, blue);

  // Lane ropes: coloured floats, with solid red ends as at a real meet.
  const floats = N ? 38 : 62;
  for (let lane = 1; lane < 8; lane++) for (let i = 0; i < floats; i++) {
    const u = (i + .5) / floats,
      end = u < .16 || u > .84,
      main = lane === 4 ? yellow : lane % 2 ? red : blue;
    beads.push([(lane - 4) * POOL_LANE, -.165, near - u * length, .062, length / floats * .86, .062, end ? red : i % 2 ? white : main, Math.PI / 2, 0, 0]);
  }

  // Numbered starting blocks at the far end.
  for (let lane = 0; lane < 8; lane++) {
    const x = (lane - 3.5) * POOL_LANE;
    box(x, .16, far - .66, .92, .62, .7, white);
    box(x, .51, far - .62, 1, .09, .88, blue);
    panel(x, .18, far - .3, .62, .46, Xt(64, 64, c => {
      c.fillStyle = '#163e5c';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = '#fff';
      c.font = '900 50px Arial';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(String(lane + 1), 32, 35);
    }));
  }

  // Changing rooms, with the pool's name over the door.
  box(0, 1.65, -27.6, 25, 3.9, 3.4, 0xe9f1f1);
  box(0, 3.72, -27.3, 26, .3, 4.6, navy);
  box(0, 3.5, -25.1, 25.8, .16, .12, yellow);
  box(0, .06, -25.84, 25.1, .7, .1, blue);
  for (let i = 0; i < 9; i++) {
    const x = (i - 4) * 2.8;
    box(x - 1.4, 1.65, -25.7, .22, 3.9, .3, white);
    if (i === 4) continue;
    box(x, 1.95, -25.86, 1.9, 1.25, .08, 0x2f6f8c);
    box(x, 1.95, -25.8, .07, 1.25, .06, white);
    box(x, 1.28, -25.76, 2.1, .1, .16, steel);
  }
  box(11.2 + 1.4, 1.65, -25.7, .22, 3.9, .3, white);
  box(0, .8, -25.84, 1.9, 2.1, .1, navy);
  panel(0, 4.75, -25.02, 10.6, 1.45, Xt(1024, 140, c => {
    c.fillStyle = '#0f6f9f';
    c.fillRect(0, 0, 1024, 140);
    c.strokeStyle = '#ffffff';
    c.lineWidth = 8;
    c.strokeRect(8, 8, 1008, 124);
    c.fillStyle = '#ffffff';
    c.font = '900 92px Arial';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('SWIMMING POOL', 512, 75);
  }));
  box(0, 4.75, -25.12, 10.9, 1.7, .16, white);

  // Diving tower on the right, lifeguard chair on the left.
  for (const x of [10.3, 12.1]) for (const z of [-15.1, -16.9]) rod(x, 1.75, z, .085, 4.2, steel);
  box(11.2, 3.84, -16, 2.2, .14, 2.2, white);
  box(11.2, 2.02, -16, 2.1, .12, 2.1, steel);
  box(8.95, 3.95, -16, 3.2, .1, .72, blue);
  box(9.35, 2.12, -16, 2.6, .09, .62, yellow);
  for (const z of [-15, -17]) {
    rod(11.2, 4.75, z, .035, 2.2, steel, Math.PI / 2);
    for (const x of [10.2, 12.2]) rod(x, 4.35, z, .035, .9, steel);
  }
  for (let i = 0; i < 11; i++) box(12.5, i * .36, -16, .08, .06, .8, steel);
  for (const z of [-15.6, -16.4]) rod(12.5, 1.9, z, .04, 4.4, steel);
  for (const x of [-10.3, -9.3]) for (const z of [-12.5, -11.6]) rod(x, .85, z, .055, 2.3, white);
  for (let i = 0; i < 4; i++) box(-9.25, .1 + i * .46, -12.05, .07, .07, .9, white);
  box(-9.8, 2, -12.05, 1.2, .12, 1.1, red);
  box(-10.35, 2.5, -12.05, .12, 1, 1.1, red);
  rod(-10.45, 2.8, -12.05, .035, 2.6, steel);
  cones.push([-10.1, 4.2, -12.05, 1.5, .55, 1.5, red, 0, 0, 0]);

  // Loungers and umbrellas around the far deck.
  [-12.2, -9.9, 9.9, 12.2].forEach((x, i) => {
    const z = -22.4,
      color = [yellow, 0x27a59a, red, blue][i];
    rod(x, 1, z, .045, 2.6, white);
    cones.push([x, 2.35, z, 1.25, .5, 1.25, color, 0, 0, 0]);
    for (const dx of [-.6, .6]) {
      box(x + dx, .06, z + .9, .56, .1, 1.5, white);
      box(x + dx, .14, z + .95, .5, .07, 1.35, color);
    }
  });

  // Palm leaves and the backstroke flags share one vertex-colour mesh.
  const vertices = [],
    colors = [];
  function tri(a, b, c, color, shade = 1) {
    vertices.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) colors.push(color.r * shade, color.g * shade, color.b * shade);
  }
  for (const z of [-8.9, -17.2]) {
    for (const x of [-half - .5, half + .5]) rod(x, 1.15, z, .045, 2.9, steel);
    const width = half * 2 + 1,
      count = 34,
      at = u => [-width / 2 + u * width, 2.52 - Math.sin(u * Math.PI) * .2, z];
    for (let i = 0; i < count; i++) {
      const a = at(i / count),
        b = at((i + .82) / count),
        tip = [(a[0] + b[0]) / 2, a[1] - .34, z];
      tri(a, b, tip, new Xe([red, white, blue, yellow][i % 4]));
      tri(a, at((i + 1) / count), [b[0], b[1] + .025, z], new Xe(white));
    }
  }
  function palm(x, z, height, radius, lean) {
    for (let i = 0; i < 9; i++) {
      const u = (i + .5) / 9;
      rod(x + lean * u * u, height * u - .3, z, .17 - .07 * u, height * .118, i % 2 ? 0x8b7859 : 0xa59570, -lean * u * 2 / height);
    }
    const top = [x + lean, height - .3, z],
      fronds = N ? 11 : 15,
      steps = N ? 8 : 12;
    for (let f = 0; f < fronds; f++) {
      const angle = f * 2.39996 + x,
        rise = f / fronds,
        reach = radius * (1 - .35 * rise) * (.88 + random() * .24),
        dx = Math.cos(angle),
        dz = Math.sin(angle),
        tint = new Xe([0x3b6d2c, 0x4f8431, 0x6d9f38, 0x86b344][Math.floor(rise * 3.99)]),
        point = u => [top[0] + dx * reach * u, top[1] + radius * (.35 + rise * .5) * u - radius * (1.05 - rise * .4) * u * u, top[2] + dz * reach * u];
      for (let i = 0; i < steps; i++) {
        const u = i / steps,
          a = point(u),
          b = point((i + 1) / steps),
          leaf = radius * (.13 + .26 * Math.sin(Math.min(1, u + .15) * Math.PI));
        for (const side of [-1, 1]) tri(a, b, [b[0] + (dx * .35 - side * dz * .75) * leaf, b[1] - leaf * .55, b[2] + (dz * .35 + side * dx * .75) * leaf], tint, side < 0 ? .72 : 1.08);
      }
    }
  }
  for (const args of [[-14.4, -20.5, 6.3, 2.7, .7], [14.9, -21, 6.8, 2.8, -.6], [-17.5, -27, 8, 3.2, .5], [17.8, -27.5, 7.6, 3.1, .4], [-7.4, -31, 8.4, 3, -.4], [7.8, -31, 7.8, 3, .5], [-15.2, -13, 5.6, 2.5, -.5], [16, -12.6, 5.9, 2.5, .5]]) palm(...args);
  for (let i = 0; i < 54; i++) {
    const x = random() * 72 - 36,
      z = -33 - random() * 8,
      size = 1.6 + random() * 1.9;
    blob(x, 1 + random() * 1.8, z, size * 1.3, size * 1.2, size, [0x3b7350, 0x4c8558, 0x6c9850][i % 3]);
  }
  for (const side of [-1, 1]) for (let i = 0; i < 16; i++) blob(side * (15 + random() * 5), -.05, -24 + i * 1.3, .7 + random() * .5, .5 + random() * .3, .7, [0x3f7a43, 0x5a8f42][i % 2]);

  arenaBatch(group, new T(1, 1, 1), boxes);
  arenaBatch(group, new D(1, 1, 1, 8), rods);
  arenaBatch(group, new D(1, 1, 1, N ? 6 : 8), beads);
  arenaBatch(group, new D(.03, 1, 1, 10), cones);
  arenaBatch(group, new w(1, 8, 6), blobs);
  const cloth = new we();
  cloth.setAttribute('position', new Ee(new Float32Array(vertices), 3));
  cloth.setAttribute('color', new Ee(new Float32Array(colors), 3));
  const foliage = new C(cloth, new h({
    side: 2,
    vertexColors: true
  }));
  foliage.name = 'Pool palms and flags';
  group.add(foliage);
  group.userData.wind = clock;
}
