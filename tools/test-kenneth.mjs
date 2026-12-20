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
const readRuntime=name=>fs.readFileSync(new URL("../src/engine/runtime/"+name+".js",import.meta.url),"utf8");
const source=readRuntime("11-custom-fighter-supers").split("// Fictional quadcopter props")[1].split("// Original gift-box props")[0];
const {KennethFinishRig,KennethDroneSwarm}=new Function("ou","x","C","T","E","O","D","pe","V","F","I","Kl","et","L",
 readRuntime("skill-motion")+"\n// Fictional quadcopter props"+source+"\nreturn {KennethFinishRig,KennethDroneSwarm};")(Fixture,Group,Mesh,Box,Material,Vec,Cylinder,Torus,()=>({}),(a,b)=>({...a,...b}),(a,b,t)=>t<.5?a:b,()=>({}),()=>({}),n=>Math.min(1,Math.max(0,n)));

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
   if(m.t>=1.55&&m.t<=4.3){
     for(let i=1;i<m.drones.length;i++){
       const gap=dir*(m.drones[i].g.position.x-m.drones[i-1].g.position.x);
       assert.ok(gap>.7,"rotor guards stay in separate lanes");
     }
     if(m.t<2.3)assert.ok(m.drones[2].g.position.y>2.3,"center drone clears Kenneth's head");
   }
   if(m.t>=3.89&&m.t<3.89+1/60){
     const chest=d.targetRig.chestWorld(new Vec());
     const lead=m.drones[2].g.position;
     assert.ok(Math.hypot(lead.x-chest.x,lead.y-chest.y)<.06,"center drone reaches the hit");
     assert.ok(lead.z-chest.z>.18&&lead.z-chest.z<.26,"rotors clear the torso");
     for(const i of [0,1,3,4])assert.ok(m.drones[i].g.position.distanceTo(chest)>.8);
   }
 }
 assert(m.done&&rotating&&spread);
 assert.equal(visible,5);
 if(parry){assert.equal(m.parries,1);assert.equal(d.target.hp,100);}
 else {assert.equal(frames,300);assert.equal(m.hits,1);assert.equal(d.target.hp,70);}
 m.dispose();assert.equal(d.scene.children.length,0);
});
