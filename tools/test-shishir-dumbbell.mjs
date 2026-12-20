import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync} from "node:fs";
import {N as Group,W as Mesh,q as Material,xt as Vec,w as Cylinder,b as Circle,G as Basic,g as Geometry,h as Attribute} from "../public/assets/three-JO4bes34.js";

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
assert.ok(JSON.parse(readFileSync(new URL("../src/engine/files.json",import.meta.url))).runtimeOrder.includes("runtime/shishir-dumbbell.js"));
new Function("ou","x","E","D","C","O","ge","h","we","Ee","V","F","I","B","et","L","superMoveRegistry","Xt",
  read("skill-motion")+"\n"+read("shishir-dumbbell"))(
  Fixture,Group,Material,Cylinder,Mesh,Vec,Circle,Basic,Geometry,Attribute,
  ()=>({headS:0,rWf:0,rEl:0}),(a,b)=>({...a,...b}),(_,p)=>p,()=>({}),noop,n=>Math.max(0,Math.min(1,n)),reg,()=>null
);
for(const dir of [1,-1])for(const mode of ["hit","parry","buffer","shield","interrupt"]){
  test("Dumbbell "+dir+" "+mode,()=>{
    const d={mode,scene:new Group(),caster:{facing:dir,x:-dir*1.6},
      target:{x:dir*1.6,hp:100,char:{id:"shade"},state:"frozen"},
      casterRig:{reachGrip:noop},cam:{set:noop,shake:noop},fx:{hitSpark:noop},
      audio:{whoosh:noop,thud:noop},arena:{cheer:noop},speech:noop};
    const m=new reg.shishir(d);
    const heights=[];
    for(let i=1;i<=400&&!m.done;i++){
      if(mode==="interrupt"&&i===124)break;
      if(mode==="parry"&&m.parryOpen())m.parried=true;
      m.step(1/60);
      m.afterVisuals();
      heights[i]=m.weight.position.y;
      assert.ok(heights[i]>=.219);
      if(i<287)assert.equal(d.target.hp,100);
      if(i===287)assert.ok(m.weight.position.distanceTo(m.contact)<.001);
    }
    assert.ok(heights[89]>.31 && heights[110]<.23);
    if(mode!=="interrupt"){
      assert.ok(heights[200]>1.35 && heights[262]>1.95);
      assert.ok(m.done);
    }
    assert.equal(m.hits,mode==="hit"?1:0);
    assert.equal(d.target.hp,mode==="hit"?70:100);
    if(mode==="hit")assert.equal(m.t,6.5);
    if(mode==="buffer"||mode==="parry")assert.ok(m.burst);
    m.dispose();
    assert.equal(d.scene.children.length,0);
  });
}
