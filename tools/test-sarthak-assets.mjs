import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('Sarthak GLB keeps the Meshy maps, rig, and fight animations', () => {
  const b = readFileSync(new URL('../public/models/sarthak.glb', import.meta.url));
  assert.equal(b.readUInt32LE(0), 0x46546c67);
  assert.equal(b.readUInt32LE(8), b.length);
  const len = b.readUInt32LE(12);
  const g = JSON.parse(b.subarray(20, 20 + len));
  const primitive = g.meshes[0].primitives[0];
  const material = g.materials[primitive.material];
  assert.ok(primitive.attributes.TEXCOORD_0 !== undefined);
  assert.ok(primitive.attributes.JOINTS_0 !== undefined);
  assert.ok(primitive.attributes.WEIGHTS_0 !== undefined);
  const maps = [material.pbrMetallicRoughness.baseColorTexture, material.pbrMetallicRoughness.metallicRoughnessTexture, material.normalTexture];
  const sources = maps.map(map => g.textures[map.index].extensions?.EXT_texture_webp?.source ?? g.textures[map.index].source);
  assert.equal(new Set(sources).size, 3);
  for (const idx of sources) {
    const image = g.images[idx];
    assert.ok(image && g.bufferViews[image.bufferView].byteLength > 0);
  }
  assert.equal(g.skins[0].joints.length, 22);
  assert.equal(g.animations.length, 26);
});