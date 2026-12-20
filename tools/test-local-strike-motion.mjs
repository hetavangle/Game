import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync} from "node:fs";
import {N as Object3D} from "../public/assets/three-JO4bes34.js";
import {LOCAL_FIGHTERS} from "../src/engine/rules/local-lineup.js";

const read=file=>readFileSync(new URL("../"+file,import.meta.url),"utf8");
const source=read("src/engine/runtime/local-strike-motion.js");
const {localStrikeCue:cue,poseLocalStrikeRig:apply,restoreLocalStrikeRig:restore}=
  new Function(source+";return {localStrikeCue,poseLocalStrikeRig,restoreLocalStrikeRig};")();
const clip={clip:"jab",start:.12,hit:.58,end:1.1,open:0};
const attacks=[
 {id:"jab",startup:5,active:3,recovery:10},
 {id:"cross",startup:8,active:4,recovery:15},
 {id:"kick",startup:10,active:5,recovery:12},
 {id:"sweep",startup:12,active:6,recovery:17},
 {id:"airKick",startup:6,active:6,recovery:8},
 {id:"uppercut",startup:0,active:3,recovery:15}
];
test("seventeen profiles stay smooth and keep the authored first impact key",()=>{
 const unique=new Set();
 for(const id of LOCAL_FIGHTERS.filter(id=>id!=="shade")){
  unique.add(JSON.stringify(cue(id,{def:attacks[0],frame:2},clip)));
  for(const def of attacks){
   const total=def.startup+def.active+def.recovery;
   let previous=clip.start;
   for(let frame=0;frame<=total;frame++){
    const m=cue(id,{def,frame},clip);
    assert.ok(Object.values(m).every(Number.isFinite));
    assert.ok(m.sample>=clip.start-1e-9 && m.sample<=clip.end+1e-9);
    assert.ok(m.sample>=previous-1e-9,id+" samples backwards");
    previous=m.sample;
    if(frame===def.startup || frame===def.startup+1){
      assert.equal(m.sample,clip.hit);
      for(const k of ["hipsY","hipsPitch","hipsYaw","torsoPitch","torsoYaw","torsoRoll","headPitch","guard"])assert.ok(Math.abs(m[k])<1e-9,k);
    }
    if(def.id==="airKick")assert.equal(m.hipsY,0);
   }
   assert.ok(Math.abs(previous-clip.end)<1e-9);
  }
 }
 assert.equal(unique.size,17);
});
test("Shade, grabs and specials outside the normal fight phase use unchanged presentation",()=>{
 const raw=read("src/engine/runtime/07-commentary-and-effects.js");
 const f=raw.slice(raw.indexOf("function ch("),raw.indexOf("var lh ="));
 const old=()=>.25;
 const ch=new Function("st","rh","ih","localStrikeCue","ah",f+"\nreturn ch")(1/60,()=>({strikes:{jab:clip}}),old,cue,()=>({}));
 const actor=(id)=>({char:{id},state:"attack",stateFrames:1,attack:{def:attacks[0],frame:2}});
 assert.deepEqual(ch(actor("shade"),0,false,"fight"),{name:"jab",time:.25,fade:.06,open:0});
 assert.deepEqual(ch(actor("kenneth"),0,false,"super"),{name:"jab",time:.25,fade:.06,open:0});
 assert.ok(ch(actor("kenneth"),0,false,"fight").attackMotion);
 assert.equal(cue("dwayne",{def:{...attacks[0],id:"grab",grab:true},frame:1},clip),null);
});
test("animation accents restore preexisting bones on every exit",()=>{
 const rig={scale:2,j:{}};
 for(const k of ["Hips","Spine","Spine1","Head","LeftArm","RightArm"])rig.j[k]={bone:new Object3D()};
 rig.fromEuler=(x,y,z)=>{const o=new Object3D();o.rotation.set(x,y,z);return o.quaternion;};
 const hip=rig.j.Hips.bone;
 hip.position.y=2.17;hip.rotation.set(.18,-.12,.04);
 const base=hip.quaternion.clone();
 const motion=cue("kenneth",{def:attacks[2],frame:4},clip);
 for(let i=0;i<150;i++){
   apply(rig,motion);
   assert.ok(hip.position.y<2.17);
   assert.notDeepEqual(hip.quaternion.toArray(),base.toArray());
   restore(rig);restore(rig);
   assert.equal(hip.position.y,2.17);
   assert.deepEqual(hip.quaternion.toArray(),base.toArray());
 }
});
