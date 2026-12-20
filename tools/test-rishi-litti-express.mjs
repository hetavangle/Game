import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,_t as Torus,w as Cylinder,dt as Sphere} from "../public/assets/three-JO4bes34.js";
const noop=()=>{};
const ctx=new Proxy({}, {get:(target,key)=>target[key]??noop});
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
const source=readFileSync(new URL("../src/engine/runtime/rishi-litti-express.js",import.meta.url),"utf8");
const registry={};
new Function("ou","x","C","T","E","O","pe","D","w","Xt","V","Kl","F","I","et","superMoveRegistry",source)(
  Fixture,Group,Mesh,Box,Material,Vec,Torus,Cylinder,Sphere,paint,()=>({}),()=>({}),
  (base,delta)=>({...base,...delta}),(_,pose)=>pose,noop,registry
);
assert.deepEqual(Object.keys(registry),["rishi"]);
for(const dir of [-1,1])for(const mode of ["normal","parry","late-parry","interrupted"])test("Rishi "+dir+" "+mode,()=>{
  const lines=[],score=[],sparks=[];
  const d={scene:new Group(),cam:{set:(eye,look)=>assert(Number.isFinite(eye.x+eye.y+eye.z+look.x+look.y+look.z)),shake:noop},
    caster:{x:-dir*1.2,facing:dir,char:{id:"rishi"}},target:{x:dir*1.2,hp:100,state:"frozen",char:{id:"ravi"},update:noop},
    audio:{whoosh:()=>score.push("whoosh"),thud:()=>score.push("thud")},
    casterRig:{handWorld:(side,v)=>v.set(-dir*1.01,side==="r"?1.78:1.19,.14)},
    fx:{hitSpark:()=>sparks.push("spark"),particles:{emit:noop},shockwave:()=>sparks.push("shockwave")},
    popup:(_,___,____)=>sparks.push("popup"),speech:(_,line)=>lines.push(line)};
  const move=new registry.rishi(d);
  if(mode==="late-parry")move.autoParry=true;
  let rolls=false,drips=false,serves=false,holds=false,reaches=false,parryStart=null;
  for(let i=0;i<365&&!move.done;i++){
    if(mode==="interrupted"&&move.t>=1.2)break;
    if(move.parryOpen()){
      parryStart??=move.t;
      if(mode==="parry")move.parried=true;
    }
    move.step(1/60);move.afterVisuals();
    rolls||=move.cart.visible&&Math.abs(move.wheels[0].rotation.z)>1;
    if(move.drizzle.visible)assert(move.spout.y-move.gheeEnd.y>.017);
    for(const w of move.wisps)assert(w.scale.x<.1);
    drips||=move.drizzle.visible&&move.fluid.scale.y>.04&&move.spoon.visible&&move.fluid.scale.y<=move.gheeEnd.distanceTo(move.spout)+1e-6&&move.drops.length===3;
    serves||=move.final.visible&&move.finalReleased&&move.glazed.visible&&move.final.scale.x>.79;
    holds||=move.t>2&&move.t<3&&move.final.visible&&!move.finalReleased&&Math.abs(move.final.position.y-1.233)<.03;
    reaches||=move.t>3.7&&move.t<4.2&&move.targetPose?.lEl<.72;
    if(move.t<5.01)assert.equal(d.target.hp,100,"the offer must never damage before the platter hits");
  }
  assert(rolls);assert.equal(d.scene.children.length,1);
  if(mode==="interrupted"){
    assert.equal(move.hits,0);assert.deepEqual(lines,["Litti chokha. Extra ghee?"]);
  }else{
    assert(holds&&drips&&serves&&reaches);
    assert(move.done&&move.finalReleased);
    assert(parryStart>=4.68&&parryStart<=4.70);
    assert.deepEqual(lines,["Litti chokha. Extra ghee?","Careful. Plate’s hot."]);
    if(mode==="normal"){
      assert.equal(move.t,6);assert.equal(d.target.hp,70);assert.equal(move.hits,1);
      assert.equal(d.target.launch.dir,dir);
      assert.deepEqual(sparks,["spark"]);
      assert.equal(score.at(-1),"thud");
    }else{
      assert.equal(move.hits,0);assert.equal(d.target.hp,100);assert.equal(move.parries,1);
      assert.deepEqual(sparks,[]);assert.equal(score.filter(x=>x==="thud").length,0);
    }
  }
  assert.equal(score.filter(x=>x==="whoosh").length,mode==="interrupted"?0:1);
  const disposed=[];
  for(const item of [...move.geometries,...move.materials])item.addEventListener("dispose",()=>disposed.push(item));
  move.dispose();
  assert.equal(d.scene.children.length,0);
  assert.equal(new Set(disposed).size,move.geometries.length+move.materials.length);
  assert(move.textures.every(x=>x.disposed));
});
