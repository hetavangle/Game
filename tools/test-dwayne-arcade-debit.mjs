import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync} from "node:fs";
import {N as Group,W as Mesh,m as Box,q as Standard,G as Basic,Q as Plane,xt as Vec} from "../public/assets/three-JO4bes34.js";
const raw=readFileSync(new URL("../src/engine/runtime/dwayne-arcade-debit.js",import.meta.url),"utf8");
const registry={};
const inputs=["ou","x","C","T","E","h","S","O","Xt","V","F","I","Kl","B","et","DWAYNE_VOICE","DWAYNE_BARK","superMoveRegistry"];
const noop=()=>{};
const blend=(a,b,t)=>Object.fromEntries(Object.keys({...a,...b}).map(k=>[k,(a[k]??0)*(1-t)+(b[k]??0)*t]));
class Parent{
 constructor(d){this.d=d;this.t=0;this.parried=false;this.done=false;this.hits=0;}
 settleTarget(){}
 parryBurst(){this.burst=true;}
 landSuperHit(hp){if(this.interceptShield?.())return;this.d.target.hp=hp-30;this.hits++;}
}
const ink=(w,h,draw)=>{
 const written=[];
 draw(new Proxy({fillText:t=>written.push(t)},{get:(o,k)=>o[k]??noop}));
 return {written,dispose(){this.disposed=true;}};
};
new Function(...inputs,raw)(Parent,Group,Mesh,Box,Standard,Basic,Plane,Vec,ink,()=>({}),(a,b)=>({...a,...b}),blend,()=>({}),()=>({}),noop,"voice.mp3","Poori duniya ko hack kar dunga!",registry);
for (const dir of [-1,1]) for (const kind of ["normal","parry","shield","interrupt"]) {
 test("Dwayne desk and simulated phone debit "+dir+" "+kind,()=>{
  const scene=new Group(), events=[],opponent={x:dir*1.35,y:0,hp:100,state:"frozen",char:{id:"shade"},update:noop};
  const fixture={
   caster:{x:-dir*1.35,facing:dir,char:{id:"dwayne"}},target:opponent,scene,
   casterRig:{handWorld:(_,v)=>v.set(-dir*1.11,.91,.11)},targetRig:{handWorld:(_,v)=>v.set(dir*1.24,1.34,.23)},
   cam:{set:noop,shake:noop},fx:{shockwave:()=>events.push("impact")},
   audio:{sfx:x=>events.push(x),thud:()=>events.push("thud"),playClip:()=>events.push("voice")},
   speech:(who,text)=>events.push(who+":"+text),arena:{setLook:x=>events.push(x?"look":"restore")}
  };
  const m=new registry.dwayne(fixture);
  const wrists=new Map();
  fixture.casterRig.reachGrip=(side,goal,weight)=>{
    if(weight>.99) wrists.set(side,m.laptop.worldToLocal(goal.clone()));
  };
  let seated=false, typed=false, phone=false, alert=false, frames=0, firstPhone=0, firstAlert=0,readFrames=0;
  if(kind==="shield")m.interceptShield=()=>true;
  for(;frames<310&&!m.done;frames++){
   if(kind==="interrupt"&&m.t>1.4)break;
   if(kind==="parry"&&m.parryOpen())m.parried=true;
   m.step(1/60);m.afterVisuals();
   seated||=m.casterPose?.rootY<-.38;
   typed||=m.keyboardLight.visible&&Math.abs(m.lid.rotation.x)<.2;
   if(m.t>=.96 && m.t<=2.54){
    for(const side of ["l","r"]){
      const wrist=wrists.get(side);
      assert.ok(wrist && wrist.y>.10 && wrist.y<.16);
      assert.ok(side==="l"?wrist.x<0:wrist.x>0);
    }
    const seat=new Vec(m.casterTf.x,0,m.casterTf.z);
    const keyboard=m.laptop.getWorldPosition(new Vec());
    const hinge=m.lid.getWorldPosition(new Vec());
    const towardSeat=seat.sub(keyboard).setY(0).normalize();
    const screen=m.lid.getWorldDirection(new Vec());
    assert.ok(screen.y>0 && screen.dot(towardSeat)>.97,"display faces Dwayne");
    assert.ok(hinge.sub(keyboard).dot(towardSeat)<-.17,"hinge sits beyond the keys");
    const forward=new Vec(Math.sin(m.casterTf.yaw),0,Math.cos(m.casterTf.yaw));
    assert.ok(forward.dot(towardSeat)<-.999,"keyboard is centered in front of him");
   }
   if(m.phone.visible&&!phone){phone=true;firstPhone=m.t;}
   if(m.alert.visible&&!alert){alert=true;firstAlert=m.t;}
   if(m.alert.visible && m.phone.visible && m.phoneGlass.map===m.debit && m.targetPose)readFrames++;
  }
  assert.equal(seated,true);assert.equal(typed,true);
  assert.equal(events.filter(e=>e==="voice").length,1);
  if(kind==="normal"){
   assert.equal(frames,300);assert.equal(m.hits,1);assert.equal(opponent.hp,70);
   assert.ok(firstAlert>=3.97&&firstPhone<firstAlert);
   assert.ok(readFrames>=14);
   assert.equal(m.key,12);
   assert(m.progress.scale.x>.47);
   assert.ok(m.alert.material.map.written.includes("Paid to Dwayne"));
   assert.ok(m.alert.material.map.written.includes("-$1,000"));
   assert.ok(m.alert.material.map.written.some(s=>s.includes("SIMULATED GAME ALERT")));
   assert.equal(events.filter(e=>e==="thud").length,1);
  }else{
   assert.equal(m.hits,0);assert.equal(opponent.hp,100);assert.equal(alert,false);
   if(kind==="parry")assert.ok(m.burst);
  }
  m.dispose();m.dispose();
  assert.equal(scene.children.length,0);
  assert.equal(events.at(-1),"restore");
  assert.ok(m.textures.every(x=>x.disposed));
 });
}
