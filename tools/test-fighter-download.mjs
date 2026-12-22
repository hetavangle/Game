import {readFileSync,statSync,openSync,readSync,closeSync} from "node:fs";
import assert from "node:assert/strict";
import {test} from "node:test";
import {loadEngine} from "./headless-engine.mjs";
const {Sp,Cp}=loadEngine(["Sp","Cp"]);
const root=new URL("../",import.meta.url);
const source=readFileSync(new URL("src/engine/runtime/04-local-profile-and-fighter-assets.js",root),"utf8");
test("menu previews and selection share a pending fighter download",async()=>{
  const fragment=source.slice(source.indexOf("async function Xp("),source.indexOf("async function runFighterDownload("));
  const loading=new Map(); let release, calls=0, emit;
  const run=(_,__,progress)=>{calls++;emit=progress;return new Promise(resolve=>release=resolve)};
  const load=new Function("wp","Bp","fighterDownloads","runFighterDownload",fragment+"return Xp")(()=>null,{},loading,run);
  const progress=[];
  const first=load("ayush",{}), second=load("ayush",{},p=>progress.push(p));
  assert.equal(calls,1);
  emit(38); release(true);
  assert.deepEqual(await Promise.all([first,second]),[true,true]);
  assert.deepEqual(progress,[0,38]); assert.equal(loading.size,0);
});
const roster=["deepam_schoolboy","shade","hetav","kenneth","abhishek","aryan","tushar","dwayne","dhruv_singer","sarthak","nikhil","ayush","rishi","akash","taksh","shishir","hrushikesh","shaurya","siddhant"];
const sharedModels=roster.filter(id=>id!=="shade");
const assets=[...roster,"mobile/shade"];
for(const file of assets){
  const limit=3.2e6;
  test(file+" model fits its download budget with original rig and WebP maps",()=>{
    const path=new URL("public/models/"+file+".glb",root), fd=openSync(path,"r");
    try{
      const head=Buffer.alloc(20);readSync(fd,head);
      assert.equal(head.readUInt32LE(0),0x46546c67);
      assert.equal(head.readUInt32LE(8),statSync(path).size);
      assert.ok(statSync(path).size<limit);
      const data=Buffer.alloc(head.readUInt32LE(12));readSync(fd,data);
      const meta=JSON.parse(data.toString());
      assert.ok(meta.skins[0].joints.length>0 && meta.animations.length>0);
      assert.ok(meta.extensionsRequired.includes("EXT_texture_webp") || meta.extensionsUsed.includes("EXT_texture_webp"));
      {
        assert.ok(meta.extensionsRequired.includes("KHR_draco_mesh_compression"));
        assert.ok(meta.animations.length >= (file.endsWith("shade") ? 13 : 26));
        assert.ok(meta.skins[0].joints.length >= 22);
      }
      for(const tex of meta.textures)assert.equal(meta.images[tex.extensions.EXT_texture_webp.source].mimeType,"image/webp");
    }finally{closeSync(fd)}
  });
}

test("default preloads match selection and all roster portraits fit in one small request",()=>{
  const html=readFileSync(new URL("src/engine/document.html",root),"utf8");
  assert.match(html,/models\/hetav\.glb\?v=rig-fix-v1/);
  assert.match(html,/models\/kenneth\.glb\?v=rig-fix-v1/);
  assert.doesNotMatch(html,/hetav\.glb\?v=2026/);
  assert.match(html,/roster-thumbs\.webp\?v=roster-fast-v2/);
  assert.ok(statSync(new URL("public/faces/roster-thumbs.webp",root)).size<40_000);
});

test("fighters with one model use the same valid path on desktop and mobile",()=>{
  for (const fighter of sharedModels){
    assert.ok(Sp[fighter].startsWith("/models/"+fighter+".glb?v="), fighter);
    assert.equal(Sp[fighter], Cp[fighter]);
  }
});
