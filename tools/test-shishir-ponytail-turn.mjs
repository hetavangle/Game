import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group,W as Mesh,q as Material,xt as Vec,w as Cylinder,dt as Sphere,_t as Torus,G as Basic,g as Geometry,h as Attribute,rt as Quaternion} from "../public/assets/three-JO4bes34.js";
const reg={},noop=()=>{};
class Fixture{
  constructor(d){Object.assign(this,{d,t:0,parried:false,done:false,hits:0});}
  targetChest(v){return v.set(this.d.target.x,1.22,0);}
  settleTarget(){}
  landSuperHit(hp){if(this.buffer){this.parried=true;this.done=true;this.parryBurst();return;}this.d.target.hp=hp-30;this.hits++;}
  parryBurst(){this.didParry=true;}
}
const read=name=>readFileSync(new URL("../src/engine/runtime/"+name,import.meta.url),"utf8");
const timeline=new Function("ou","x","E","D","w","C","O","pe","h","we","Ee","Ve","V","F","I","B","et","L","superMoveRegistry",
  read("skill-motion.js")+"\n"+read("shishir-ponytail-turn.js")+"\nreturn SHISHIR_TURN;")(
  Fixture,Group,Material,Cylinder,Sphere,Mesh,Vec,Torus,Basic,Geometry,Attribute,Quaternion,
  ()=>({}),(a,b)=>({...a,...b}),(_,p)=>p,()=>({}),noop,n=>Math.max(0,Math.min(1,n)),reg
);
test("Shishir super duration stays between 6 and 7 seconds",()=>{
  assert.ok(timeline.end>=6 && timeline.end<=7,"expected 6..7s, got "+timeline.end);
});
for(const dir of [-1,1])for(const mode of ["normal","parry","buffered","interrupted"])test("Shishir "+dir+" "+mode,()=>{
  let lookState=null;
  const d={scene:new Group(),caster:{char:{id:"shishir"},x:-2.7*dir,facing:dir},
    target:{char:{id:"taksh"},x:2.5*dir,hp:100,state:"frozen",update:noop},
    arena:{setLook:(look)=>{lookState=look;},cheer:noop},
    audio:{whoosh:noop,slap:noop,thud:noop,uiTap:noop},
    cam:{set:(p,q)=>assert.ok(Number.isFinite(p.x+q.y)),shake:noop},
    fx:{hitSpark:noop,shockwave:noop,dust:noop,particles:{emit:noop}},
    flash:noop,popup:noop,speech:noop};
  const m=new reg.shishir(d);
  d.casterRig={headWorld:v=>v.set(m.casterTf.x,1.63,0)};
  d.targetRig={headWorld:v=>v.set(m.targetTf?.x??d.target.x,1.64,0)};
  m.buffer=mode==="buffered";
  let grew=false, snapped=false, trailSeen=false;
  for(let i=0;i<430&&!m.done;i++){
    if(mode==="interrupted"&&m.t>=2.1)break;
    if(mode==="parry"&&m.parryOpen())m.parried=true;
    const yaw=m.casterTf.yaw, time=m.t;
    m.step(1/60);m.afterVisuals();
    if(time<timeline.hit && m.hit && !m.parried){
      assert.ok((m.casterTf.yaw-yaw)*dir>.09,"turn stalled before contact");
      const cheek=m.impactPt.clone().add(new Vec(-dir*.04,-.11,.08));
      assert.ok(m.end.distanceTo(cheek)<.06,"ponytail missed the cheek");
    }
    snapped||=m.snapped;
    trailSeen||=m.coreTrail.mesh.visible;
    assert.ok(m.end.distanceTo(m.anchor)<1.53,"ponytail stays within its visual range");
    if(m.t>4.6&&m.t<4.95)grew||=m.end.distanceTo(m.anchor)>.68;
    if(m.t<timeline.hit)assert.equal(d.target.hp,100);
  }
  assert.equal(d.target.hp,mode==="normal"?70:100);
  assert.equal(m.hits,mode==="normal"?1:0);
  if(mode!=="interrupted")assert.ok(m.done&&(grew||m.didParry));
  if(mode==="normal"){
    assert.equal(m.t,timeline.end);
    assert.ok(snapped && trailSeen);
  }
  if(mode.endsWith("parry")||mode==="buffered")assert.ok(m.didParry);
  assert.equal(d.scene.children.length,1);
  m.dispose();
  assert.equal(d.scene.children.length,0);
  assert.equal(lookState,null);
});
