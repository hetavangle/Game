import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { N as Group, W as Mesh, m as Box, q as Material, xt as Vec, _t as Torus, w as Cylinder } from "../public/assets/three-JO4bes34.js";

const noop=()=>{};
class SuperFixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0});}
  settleTarget(){}
  landSuperHit(hp,dir,vx,vy){this.hits++;this.d.target.hp=hp-30;this.d.target.launch={dir,vx,vy};}
  parryBurst(){this.parries=(this.parries??0)+1;}
}
const src=readFileSync(new URL("../src/engine/runtime/nikhil-canteen.js",import.meta.url),"utf8");
const Canteen=new Function("ou","x","C","T","E","O","pe","D","Xt","V","F","B","I","Kl","et", src+"\nreturn NikhilCanteenChaos;")(
  SuperFixture,Group,Mesh,Box,Material,Vec,Torus,Cylinder,
  ()=>nullTexture(),()=>({rootY:0}),(a,b)=>({...a,...b}),()=>({lKn:1.6,rKn:1.6}),
  (a,b,k)=>Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].map(key=>[key,(a[key]??0)*(1-k)+(b[key]??0)*k])),()=>({}),()=>({})
);
function nullTexture(){return {isTexture:true,dispose:noop};}

for(const dir of [-1,1]) for(const mode of ["normal","parry"]) test("Nikhil canteen super "+dir+" "+mode,()=>{
  const d={scene:new Group(),audio:{playClip:noop,whoosh:noop,thud:noop},arena:{setLook:(look)=>{d.look=look;}},cam:{set:noop,shake:noop},
    fx:{particles:{emit:noop},shockwave:noop},popup:noop,speech:noop,
    caster:{x:-1.25*dir,facing:dir,char:{id:"nikhil"}},target:{x:1.25*dir,hp:100,state:"frozen",char:{id:"ravi"},update:noop},
    casterRig:{handWorld:(k,v)=>v.set(-1.14*dir,1.19,.16),headWorld:v=>v.set(-1.37*dir,1.30,.10)}};
  const m=new Canteen(d);
  let heldFrames=0;
  d.casterRig.reachGrip=(side,goal,weight)=>{
    if(side!==(dir>0?"r":"l") || weight<.99)return;
    const local=m.cup.worldToLocal(goal.clone());
    const palm=local.addScaledVector(new Vec(0,0,-dir),.074);
    assert.ok(palm.distanceTo(new Vec(.06,.055,0))<.045,"palm tracks the handle");
    heldFrames++;
  };
  let seated=false,sipping=false,tableAir=false,chairAir=false,tableBeforeChair=false,steam=false;
  for(let i=0;i<490&&!m.done;i++){
    if(mode==="parry"&&m.parryOpen())m.parried=true;
    m.step(1/60);m.afterVisuals();
    seated||=m.casterPose.rootY<-.39&&m.chair.visible;
    sipping||=m.phaseName==="sip"&&m.cup.visible&&m.cup.position.y>1;
    steam||=m.steam.some(p=>p.m.opacity>.12);
    tableAir||=m.tableFlight&&m.table.position.y>1;
    chairAir||=m.chairFlight&&m.chair.position.y>1;
    tableBeforeChair||=m.tableImpact&&!m.chairImpact;
  }
  assert.ok(heldFrames>100);
  assert(m.done&&seated&&sipping&&steam&&tableAir&&chairAir&&tableBeforeChair);
  if(mode==="normal"){assert.equal(m.t,7.4);assert.equal(m.hits,1);assert.equal(d.target.hp,70);assert.equal(d.target.launch.dir,dir);}
  else {assert.equal(d.target.hp,100);assert.equal(m.parries,1);}
  m.dispose();assert.equal(d.scene.children.length,0);assert.equal(d.look,null);
});
