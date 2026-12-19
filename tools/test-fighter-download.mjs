import {readFileSync,statSync,openSync,readSync,closeSync} from "node:fs";
import assert from "node:assert/strict";
import {test} from "node:test";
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
for(const [file,limit] of Object.entries({"deepam_schoolboy":6e6,"mobile/deepam_schoolboy":6e6,"ayush":9e6,"nikhil":8e6,"sarthak":9.8e6})){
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
      assert.ok(meta.extensionsRequired.includes("EXT_texture_webp"));
      for(const tex of meta.textures)assert.equal(meta.images[tex.extensions.EXT_texture_webp.source].mimeType,"image/webp");
    }finally{closeSync(fd)}
  });
}
