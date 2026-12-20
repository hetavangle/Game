import assert from "node:assert/strict";
import fs from "node:fs";
import {g as Geometry,h as Attribute,G as Basic} from '../public/assets/three-JO4bes34.js';
import {test} from "node:test";
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,w as Cylinder,_t as Torus,rt as Quaternion} from "../public/assets/three-JO4bes34.js";

class SuperFixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,parries:0,v1:new Vec(),v2:new Vec(),v3:new Vec()});}
  settleTarget(){}
  landSuperHit(hp){this.hits++;this.d.target.hp=hp-30;}
  parryBurst(){this.parries++;}
}
const noop=()=>{};
const source=fs.readFileSync(new URL("../src/engine/runtime/11-custom-fighter-supers.js",import.meta.url),"utf8");
const polish=fs.readFileSync(new URL("../src/engine/runtime/supers-campus-polish.js",import.meta.url),"utf8");
const originals=source.slice(source.indexOf("class DeepamBookStorm"),source.indexOf("// The installer embeds this class"))
 +source.slice(source.indexOf("// Fictional quadcopter props"),source.indexOf("// Fictional off-network phone call"));
const registry={shade:Symbol("untouched"),sarthak:Symbol("untouched")};
new Function("ou","x","C","T","E","O","D","pe","Ve","V","F","I","Kl","et","superMoveRegistry",
  "we","Ee","h","B","L",
  fs.readFileSync(new URL("../src/engine/runtime/skill-motion.js",import.meta.url),"utf8")+"\n"+originals+"\n"+polish)(
  SuperFixture,Group,Mesh,Box,Material,Vec,Cylinder,Torus,Quaternion,()=>({rootY:0,rootZ:0,hipsT:0,chestT:0}),
  (base,values)=>({...base,...values}),(a,b,t)=>t>.5?b:a,()=>({}),()=>({}),registry,
  Geometry,Attribute,Basic,()=>({}),v=>Math.min(1,Math.max(0,v)));

const checks={
  deepam_schoolboy:{seconds:5,observe:m=>m.flyleaves.some(f=>f.rotation.z>.1)},
  hetav:{seconds:5,observe:m=>m.paper.visible && m.paper.scale.x>1 && m.tiles.slice(0,2).every(b=>b.landed) && !m.impact},
  kenneth:{seconds:5,observe:m=>m.drones.every(b=>b.g.visible)&&m.drones[2].g.position.y>2.07},
  abhishek:{seconds:6,observe:m=>m.streamers[0][0].rotation.x<-.6&&m.goods[1].model.name==="abhishek-gift-phone"&&m.goods[2].model.name==="abhishek-gift-headphones"},
  aryan:{seconds:5,observe:m=>m.compileBar.scale.x>.3&&m.compileBar.scale.x<.8},
  shaurya:{seconds:5,observe:m=>m.compileBar.scale.x>.3&&m.compileBar.scale.x<.8}
};
test("Shade and Sarthak registry entries remain untouched",()=>{
  assert.equal(typeof registry.shade,"symbol");
  assert.equal(typeof registry.sarthak,"symbol");
});
for(const [id,check] of Object.entries(checks))for(const dir of [-1,1])for(const parry of [false,true]){
  test(id+" polished move direction "+dir+" parry "+parry,()=>{
    let animated=false, frames=0, handY=1.3;
    const d={
      scene:new Group(),cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop},
      fx:{particles:{emit:noop},shockwave:noop},popup:noop,
      caster:{x:-1.35*dir,facing:dir,char:{id}},
      target:{x:1.35*dir,hp:100,state:"frozen",char:{id:"ravi"},update:noop},
      casterRig:{handWorld:(side,v)=>v.set(-dir*1.19,handY,side==="r"?.15:-.15)},
      targetRig:{chestWorld:v=>v.set(dir*1.35,1.32,.01)}
    };
    const m=new (registry[id])(d);
    for(;frames<380&&!m.done;frames++){
      if(parry&&m.parryOpen())m.parried=true;
      m.step(1/60);
      for (const item of m.books ?? m.goods ?? []) {
        if (item.landed && m.t-item.at-item.flight < .04) {
          const prop=item.book??item.model;
          assert.ok(prop.visible,"no missing frame at contact");
          assert.ok(item.lastOrientation.angleTo(prop.quaternion)<.36,"no sudden flip on rebound");
        }
        item.lastOrientation=(item.book??item.model).quaternion.clone();
      }
      animated||=check.observe(m);
      handY+=.03; m.afterVisuals?.(); handY-=.03;
    }
    assert(m.done&&animated);
    assert.equal(m.hits,parry?0:1);
    assert.equal(d.target.hp,parry?100:70);
    assert.equal(m.parries,parry?1:0);
    if(!parry)assert.equal(frames,check.seconds*60);
    m.dispose(); assert.equal(d.scene.children.length,0);
  });
}
