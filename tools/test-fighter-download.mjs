import {readFileSync,statSync,openSync,readSync,closeSync} from "node:fs";
import assert from "node:assert/strict";
import {test} from "node:test";
import {readModel} from "./read-model.mjs";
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
const roster=["deepam_schoolboy","shade","hetav","kenneth","abhishek","aryan","tushar","dwayne","dhruv_singer","sarthak","nikhil","ayush","rishi","akash","taksh","shishir","hrushikesh","shaurya","siddhant","dhiraj"];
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
  const preloads=touch=>{
    const code=/<script>\s*\/\/ Start the two default fighters early[\s\S]*?<\/script>/.exec(html)[0].replace(/<\/?script>/g,""), links=[];
    new Function("matchMedia","navigator","location","document",code)(()=>({matches:touch}),{maxTouchPoints:touch?5:0},{search:""},
      {createElement:()=>({setAttribute(){}}),head:{appendChild:link=>links.push(link.href)}});
    return links;
  };
  const model=N=>new Function("N",/var campusModel = [^\n]+/.exec(source)[0]+"return campusModel")(N);
  for(const touch of [true,false])assert.deepEqual(preloads(touch),["hetav","kenneth"].map(model(touch)));
  assert.doesNotMatch(html,/hetav\.glb\?v=2026/);
  assert.match(html,/roster-thumbs\.webp\?v=roster-fast-v2/);
  assert.ok(statSync(new URL("public/faces/roster-thumbs.webp",root)).size<40_000);
});

test("phones load the light model of every campus fighter and keep the full one as a fallback",()=>{
  for (const fighter of sharedModels){
    assert.ok(source.includes(fighter+": campusModel(`"+fighter+"`)"), fighter);
    assert.ok(source.includes(fighter+": up(bp, `"+fighter+".glb`"), fighter+" fallback");
  }
});

// If this fails after a model change, rebuild its phone copy with tools/phone-models.
for(const id of sharedModels) test(id+" phone model is light and moves exactly like the full one",async()=>{
  const phone=new URL("public/models/mobile/"+id+".glb",root);
  assert.ok(statSync(phone).size<1e6);
  const [a,b]=await Promise.all([readModel(new URL("public/models/"+id+".glb",root)),readModel(phone)]);
  const bones=r=>r.listSkins()[0].listJoints().map(j=>j.getName());
  assert.deepEqual(bones(b),bones(a));
  const count=r=>r.listMeshes().flatMap(m=>m.listPrimitives()).reduce((n,p)=>n+p.getIndices().getCount()/3,0);
  assert.ok(count(b)<=30000&&count(b)>=Math.min(9000,count(a)));
  assert.equal(b.listMaterials()[0].getName(),a.listMaterials()[0].getName());
  const A=a.listAnimations(),B=b.listAnimations();
  assert.deepEqual(B.map(c=>c.getName()),A.map(c=>c.getName()));
  A.forEach((clip,i)=>{
    const from=clip.listChannels(),to=B[i].listChannels();assert.equal(to.length,from.length);
    from.forEach((channel,k)=>{
      assert.equal(to[k].getTargetNode().getName(),channel.getTargetNode().getName());
      assert.equal(to[k].getTargetPath(),channel.getTargetPath());
      const s=channel.getSampler(),t=to[k].getSampler();
      assert.deepEqual(t.getInput().getArray(),s.getInput().getArray());
      const x=[],y=[];
      for(let f=0;f<s.getOutput().getCount();f++){
        s.getOutput().getElement(f,x);t.getOutput().getElement(f,y);
        x.forEach((v,n)=>assert.ok(Math.abs(v-y[n])<1e-4,clip.getName()));
      }
    });
  });
});
