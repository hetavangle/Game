import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,_t as Torus,w as Cylinder,dt as Sphere,lt as Shape, A as Extrude} from "../public/assets/three-JO4bes34.js";
const noop=()=>{},ctx=new Proxy({}, {get:(target,key)=>target[key]??noop});
function paint(w,h,draw){draw(ctx);return {isTexture:true,dispose(){this.disposed=true;}};}
class Fixture{
  constructor(d){Object.assign(this,{d,t:0,parried:false,done:false,hits:0});}
  settleTarget(){}
  targetChest(v){return v.set(this.d.target.x,1.25,.03);}
  landSuperHit(hp,dir,vx,vy){
    if(this.autoParry){this.parried=true;this.parryBurst();this.done=true;return;}
    this.hits++;this.d.target.hp=hp-30;this.d.target.launch={dir,vx,vy};
  }
  parryBurst(){this.parries=(this.parries??0)+1;}
}
const source=readFileSync(new URL("../src/engine/runtime/akash-straight-drive.js",import.meta.url),"utf8"),registry={};
const times=new Function("ou","x","C","T","E","O","pe","D","w","Ne","qe","Xt","V","F","I","et","B","superMoveRegistry",source+"\nreturn AKASH_DRIVE;")(
  Fixture,Group,Mesh,Box,Material,Vec,Torus,Cylinder,Sphere,Shape,Extrude,paint,()=>({}),
  (base,delta)=>({...base,...delta}),(_,pose)=>pose,noop,()=>({}),registry
);
assert.deepEqual(Object.keys(registry),["akash"]);
for(const dir of [-1,1])for(const mode of ["normal","parry","late-parry","interrupted"])test("Akash "+dir+" "+mode,()=>{
  const lines=[],score=[],effects=[];
  const grips=new Set();
  const d={scene:new Group(),cam:{set:(eye,look)=>assert(Number.isFinite(eye.x+eye.y+eye.z+look.x+look.y+look.z)),shake:noop},
    caster:{x:-dir*1.2,facing:dir,char:{id:"akash"}},target:{x:dir*1.2,hp:100,state:"frozen",char:{id:"ravi"},update:noop},
    audio:{whoosh:()=>score.push("whoosh"),thud:()=>score.push("thud"),plop:()=>score.push("bounce")},
    casterRig:{handWorld:(side,v)=>v.set(-dir*(side==="r"?1.13:1.21),1.37,.19),reachGrip:(side,point,weight)=>{assert(weight>0&&weight<=1);grips.add(side);}},
    targetRig:{handWorld:(side,v)=>v.set(dir*.96,1.77,.27)},
    fx:{hitSpark:()=>effects.push("spark"),particles:{emit:noop}},popup:()=>effects.push("popup"),speech:(_,line)=>lines.push(line)};
  const move=new registry.akash(d),previous=new Vec(),tip=new Vec();
  move.autoParry=mode==="late-parry";
  let gotBounce=false,broken=false,gotHold=false,thrown=false,impact=false,parryStart=null;
  let oldY=0,oldT=0;const blade=new Vec();
  for(let i=0;i<905&&!move.done;i++){
    if(mode==="interrupted"&&move.t>=2.2)break;
    if(move.parryOpen()){
      parryStart??=move.t;
      if(mode==="parry")move.parried=true;
    }
    move.step(1/120);move.afterVisuals();
    if(move.ball.visible&&!move.bowled){
      assert(move.ball.position.distanceTo(new Vec(dir*.925,1.785,.311))<1e-8);
      gotHold=true;
    }
    if(move.t>times.bowl+.015&&oldT>times.bowl){
      assert(move.ball.position.distanceTo(previous)<.135||!move.ball.visible,"ball teleported");
    }
    if(oldT<times.bounce&&move.t>=times.bounce){
      gotBounce=true;assert(Math.abs(move.ball.position.y-move.bouncePoint.y)<.041);
      assert(oldY>move.bouncePoint.y,"ball descends before bounce");
    }
    assert.equal(move.bat.scale.y,1,"bat cannot stretch");
    tip.set(0,times.sweet,0).applyQuaternion(move.bat.quaternion).add(move.bat.position);
    if(oldT>1 && !move.done)assert.ok(tip.distanceTo(blade)<.16,"bat jumped at "+move.t);
    blade.copy(tip);
    if(move.t<times.wicket)assert.ok(!move.out && !move.thrown);
    if(oldT<times.wicket && move.t>=times.wicket){
      assert.ok(move.out && move.ball.position.distanceTo(move.contactPoint)<.03);
      assert.ok(tip.distanceTo(move.ball.position)>.6,"Akash must miss");
    }
    if(move.t>times.wicket+.15 && move.t<times.wicket+.30){
      assert.ok(move.bails.every(b=>b.position.y>.8));
      assert.ok(Math.abs(move.stumps[1].rotation.z)>.5);
      broken=true;
    }
    if(move.t<times.release)assert.ok(!move.thrown);
    if(move.t>=times.release && move.t<times.impact){
      assert.ok(move.out && move.thrown);
      thrown=true;
    }
    if(oldT<times.impact && move.t>=times.impact){
      assert.ok(tip.distanceTo(move.hitPoint)<.04,"bat connects at the chest");
      impact=true;
    }
    if(move.t<times.impact)assert.equal(d.target.hp,100);
    previous.copy(move.ball.position);oldT=move.t;oldY=move.ball.position.y;
  }
  assert(gotHold && grips.size===2);
  assert.deepEqual(lines,["Go on. Bowl."]);
  if(mode==="interrupted"){
    assert.equal(move.hits,0);assert.equal(score.filter(x=>x==="bounce").length,0);
  }else{
    assert(gotBounce&&broken&&thrown&&move.done);
    assert(parryStart>=times.impact-.34&&parryStart<times.impact-.32);
    assert.equal(score.filter(x=>x==="bounce").length,1);
    if(mode==="normal"){
      assert(impact);assert.equal(move.t,7.4);assert.equal(move.hits,1);assert.equal(d.target.hp,70);
      assert.equal(d.target.launch.dir,dir);
      assert.deepEqual(effects,["spark"]);
    }else{
      assert.equal(move.hits,0);assert.equal(d.target.hp,100);assert.equal(move.parries,1);
      assert.deepEqual(effects,[]);
    }
  }
  const disposed=[];
  for(const item of [...move.geometries,...move.materials])item.addEventListener("dispose",()=>disposed.push(item));
  move.dispose();
  assert.equal(d.scene.children.length,0);
  assert.equal(new Set(disposed).size,move.geometries.length+move.materials.length);
  assert(move.willowInk.disposed);
});
