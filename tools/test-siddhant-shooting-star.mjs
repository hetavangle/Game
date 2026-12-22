import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync} from "node:fs";
import {N as Group,W as Mesh,q as Material,xt as Vec,G as Basic,g as Geometry,h as Attribute} from "../public/assets/three-JO4bes34.js";

const noop=()=>{}, reg={};
class Fixture {
  constructor(d){Object.assign(this,{d,t:0,hits:0});}
  settleTarget(){}
  targetChest(v){return v.set(this.d.target.x,1.25,0);}
  parryBurst(){this.burst=true;}
  landSuperHit(hp){
    if(this.d.mode==="shield")return;
    if(this.d.mode==="buffer"){this.parried=this.done=true;this.parryBurst();return;}
    this.d.target.hp=hp-30;
    this.hits++;
  }
}
const read=name=>readFileSync(new URL("../src/engine/runtime/"+name+".js",import.meta.url),"utf8");
const pose=()=>new Proxy({},{get:(o,k)=>o[k]??0});
new Function("ou","x","E","C","O","h","we","Ee","V","F","I","B","Kl","et","L","superMoveRegistry",
  read("skill-motion")+"\n"+read("siddhant-shooting-star"))(
  Fixture,Group,Material,Mesh,Vec,Basic,Geometry,Attribute,
  pose,(a,b)=>Object.assign(pose(),b),(_,p)=>p,()=>({}),pose,noop,n=>Math.max(0,Math.min(1,n)),reg
);
for(const dir of [1,-1])for(const mode of ["hit","parry","buffer","shield","interrupt"]){
  test("Shooting star "+dir+" "+mode,()=>{
    const d={mode,scene:new Group(),caster:{facing:dir,x:-dir*1.6,char:{id:"siddhant"}},
      target:{x:dir*1.6,hp:100,char:{id:"shade"},state:"frozen"},
      casterRig:{reachGrip:noop},cam:{set:noop,shake:noop},fx:{hitSpark:noop},
      audio:{whoosh:noop,thud:noop},arena:{},speech:noop};
    const m=new reg.siddhant(d);
    for(let i=1;i<=300&&!m.done;i++){
      if(mode==="interrupt"&&i===120)break;
      if(mode==="parry"&&m.parryOpen())m.parried=true;
      m.step(1/60);
      m.afterVisuals();
      assert.ok(m.star.position.toArray().every(Number.isFinite));
      assert.ok(Object.values(m.casterPose).every(Number.isFinite));
      if(m.t<2.94)assert.equal(d.target.hp,100);
    }
    assert.equal(m.hits,mode==="hit"?1:0);
    assert.equal(d.target.hp,mode==="hit"?70:100);
    if(mode!=="interrupt")assert.ok(m.done);
    if(mode==="hit"){assert.equal(m.t,4.5);assert.ok(m.star.position.distanceTo(m.contact)<.001);}
    if(mode==="buffer"||mode==="parry")assert.ok(m.burst);
    m.dispose();
    assert.equal(d.scene.children.length,0);
  });
}
