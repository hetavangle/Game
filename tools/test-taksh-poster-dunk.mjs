import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group,W as Mesh,m as Box,q as Standard,xt as Vec,_t as Torus,w as Cylinder,dt as Sphere} from "../public/assets/three-JO4bes34.js";
const noop=()=>{};
class Fixture{
  constructor(d){Object.assign(this,{d,t:0,parried:false,done:false,hits:0});}
  settleTarget(){}
  landSuperHit(hp,dir,vx,vy){
    if(this.autoParry){this.parried=true;this.parryBurst();this.done=true;return;}
    this.hits++;this.d.target.hp=hp-30;this.d.target.launch={dir,vx,vy};
  }
  parryBurst(){this.parries=(this.parries??0)+1;}
}

const read=name=>readFileSync(new URL("../src/engine/runtime/"+name+".js",import.meta.url),"utf8");
const registry={};
const rig=read("03-mode-data-and-rig-pose");
const solveLegs=new Function("yt","gt","_t","vt",
  rig.slice(rig.indexOf("function Ml("),rig.indexOf("var Nl ="))+"\nreturn B;")(.97,.45,.45,.07);
const times=new Function("ou","x","C","T","E","O","pe","D","w","V","F","I","et","B","superMoveRegistry",
  read("taksh-poster-dunk")+"\nreturn TAKSH_DUNK;")(
  Fixture,Group,Mesh,Box,Standard,Vec,Torus,Cylinder,Sphere,()=>({}),
  (base,delta)=>({...base,...delta}),(_,pose)=>pose,noop,
  solveLegs,registry);
assert.deepEqual(Object.keys(registry),["taksh"]);

for(const dir of [-1,1])for(const mode of ["normal","parry","buffered-parry","interrupted","close","wide"]){
 test("Taksh poster dunk "+dir+" "+mode,()=>{
  const effects=[],hands=new Set();
  const range=mode==="close"?.37:mode==="wide"?4:1.33;
  const d={scene:new Group(),caster:{x:-dir*range,facing:dir,char:{id:"taksh"}},
    target:{x:dir*range,hp:100,state:"frozen",char:{id:"akash"},update:noop},
    audio:{thud:noop,whoosh:noop,stampSlam:()=>effects.push("rim")},
    cam:{set:(eye,look)=>assert.ok([...eye.toArray(),...look.toArray()].every(Number.isFinite)),shake:noop},
    fx:{hitSpark:()=>effects.push("hit")},
    casterRig:{reachGrip:(side,goal,weight)=>{
      assert.ok(weight>0&&weight<=1);
      assert.ok(goal.toArray().every(Number.isFinite));hands.add(side);
    }}};
  const move=new registry.taksh(d);
  move.autoParry=mode==="buffered-parry";
  const last=new Vec(), rim=new Vec();
  let crossed=false,stretch=false,parryStart=null,air=false,landed=false;
  const hz=mode==="wide"?30:120;
  for(let i=0;i<7*hz&&!move.done;i++){
    if(mode==="interrupted"&&move.t>=2.1)break;
    if(move.parryOpen()){
      parryStart??=move.t;
      if(mode==="parry")move.parried=true;
    }
    const prev=move.t;
    move.step(1/hz);move.afterVisuals();
    for(const side of ["l","r"]){
      const knee=move.casterPose[side+"Kn"];
      assert.ok(knee>.20 && knee<1.34,"locked or folded knee at "+move.t);
      assert.ok(Math.abs(move.casterPose[side+"Ank"])<.9,"ankle folded at "+move.t);
    }
    const p=move.ball.position;
    if(prev>0)assert.ok(p.distanceTo(last)<13/hz,"ball jumped at "+move.t);
    if(move.t<times.impact)assert.equal(d.target.hp,100);
    assert.ok(p.y>=.14 && move.casterTf.y>=0);
    if(prev<times.slam && move.t>=times.slam){
      move.rim.getWorldPosition(rim);
      assert.ok(p.distanceTo(rim)<.09,"dunk missed the hoop");
      crossed=true;
    }
    stretch||=move.net.scale.y>1.30;
    air||=move.casterTf.y>1.05;
    landed||=move.t>times.land && move.casterTf.y===0;
    last.copy(p);
  }
  assert.equal(hands.size,2);
  if(mode==="interrupted"){
    assert.equal(move.hits,0);assert.deepEqual(effects,[]);
  }else{
    assert.ok(move.done&&air);
    assert.ok(parryStart>=4.32&&parryStart<4.36);
    if(mode.includes("parry")){
      assert.equal(move.hits,0);assert.equal(move.parries,1);assert.equal(d.target.hp,100);
      assert.ok(!effects.includes("hit"));
    }else{
      assert.ok(crossed&&stretch&&landed);
      assert.equal(move.t,6.3);assert.equal(move.hits,1);assert.equal(d.target.hp,70);
      assert.equal(d.target.launch.dir,dir);
      assert.deepEqual(effects,["rim","hit"]);
    }
  }
  const disposed=[];
  for(const asset of [...move.geometries,...move.materials])asset.addEventListener("dispose",()=>disposed.push(asset));
  move.dispose();
  assert.equal(d.scene.children.length,0);
  assert.equal(disposed.length,move.geometries.length+move.materials.length);
 });
}
