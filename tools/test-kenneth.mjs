import assert from "node:assert/strict";
import fs from "node:fs";
import {test} from "node:test";
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,w as Cylinder,_t as Torus} from "../public/assets/three-JO4bes34.js";
class Fixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0});}
  settleTarget(){}
  landSuperHit(hp){this.d.target.hp=hp-30;this.hits++;}
  parryBurst(){this.parries=(this.parries??0)+1;}
}
const noop=()=>{};
const source=fs.readFileSync(new URL("../src/engine/runtime/11-custom-fighter-supers.js",import.meta.url),"utf8").split("// Fictional quadcopter props")[1].split("// Original gift-box props")[0];
const {KennethFinishRig,KennethDroneSwarm}=new Function("ou","x","C","T","E","O","D","pe","V","F","I","Kl","et",
 "// Fictional quadcopter props"+source+"\nreturn {KennethFinishRig,KennethDroneSwarm};")(Fixture,Group,Mesh,Box,Material,Vec,Cylinder,Torus,()=>({}),(a,b)=>({...a,...b}),(a,b,t)=>t<.5?a:b,()=>({}),()=>({}));

test("Kenneth’s hands stay empty while the model’s finish is applied once",()=>{
 const root=new Group(),model=new Group();root.add(model);
 const o={isSkinnedMesh:true,material:new Material({roughness:.2,metalness:.4})};
 model.traverse=visit=>visit(o);
 KennethFinishRig({root});
 const rig={root,model};
 KennethFinishRig(rig);
 const m=o.material;
 KennethFinishRig(rig);
 assert.equal(root.children.length,1);
 assert.equal(root.getObjectByName("kenneth-transmitter"),undefined);
 assert.equal(m,o.material);
 assert.ok(m.roughness>=.69&&m.metalness<=.12);
});
for(const dir of [-1,1])for(const parry of [false,true])test("Kenneth quad formation "+dir+" parry "+parry,()=>{
 const d={scene:new Group(),cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop},
 fx:{particles:{emit:noop},shockwave:noop},popup:noop,
 caster:{x:-dir*1.3,facing:dir,char:{id:"kenneth"}},target:{x:dir*1.3,hp:100,char:{id:"ravi"},state:"frozen",update:noop},
 targetRig:{chestWorld:v=>v.set(dir*1.3,1.3,0)}};
 const m=new KennethDroneSwarm(d);
 let frames=0,visible=0,rotating=false,spread=false;
 for(const {g,rotors} of m.drones){
   assert.equal(rotors.length,4);assert.equal(g.children.filter(c=>c.name==="quad-guard").length,4);
 }
 for(;!m.done&&frames<310;frames++){
   if(parry&&m.parryOpen())m.parried=true;
   m.step(1/60);
   visible=Math.max(visible,m.drones.filter(b=>b.g.visible).length);
   const [a,b]=m.drones[0].rotors;
   rotating||=a.rotation.y!==b.rotation.y&&Math.abs(a.rotation.y)>1;
   spread||=m.drones.every(b=>b.g.visible)&&Math.abs(m.drones[4].g.position.x-m.drones[0].g.position.x)>1.4;
 }
 assert(m.done&&rotating&&spread);
 assert.equal(visible,5);
 if(parry){assert.equal(m.parries,1);assert.equal(d.target.hp,100);}
 else {assert.equal(frames,300);assert.equal(m.hits,1);assert.equal(d.target.hp,70);}
 m.dispose();assert.equal(d.scene.children.length,0);
});
