import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,_t as Torus,w as Cylinder,b as Circle} from "../public/assets/three-JO4bes34.js";
const read=f=>readFileSync(new URL("../src/engine/runtime/"+f,import.meta.url),"utf8");
const section=read("11-custom-fighter-supers.js");
const base=section.slice(section.indexOf("function HetavPart("),section.indexOf("function HetavPhone("))
  +section.slice(section.indexOf("function TusharCallPhone("),section.indexOf("var superMoveRegistry"));
const blank=()=>{};
const gradient={addColorStop:blank};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,key)=>target[key]??blank});
let draws=0;
function texture(image={getContext:()=>ctx}){return {isTexture:true,image,dispose(){this.disposed=true;}};}
function ink(w,h,draw){draw(ctx);draws++;return texture();}
class Fixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,v1:new Vec(),v2:new Vec(),v3:new Vec()});}
  settleTarget(){}
  landSuperHit(hp,dir,vx,vy){this.hits++;this.d.target.hp=hp-30;this.d.target.launch={dir,vx,vy};}
  parryBurst(){this.parries=(this.parries??0)+1;}
}
const keys=["ou","x","C","T","E","O","pe","D","ge","Xt","fe","Le","document","V","F","B","I","Kl","et","superMoveRegistry"];
const registry={};
const idle=()=>({spineF:0,spineT:0,headF:0,headT:0,headS:0,rShF:0,rEl:0,rWf:0,lWf:0,lShF:0,lEl:0});
const pose=(a,b)=>({...a,...b});
const blend=(a,b,k)=>Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].map(key=>[key,(a[key]??0)*(1-k)+(b[key]??0)*k]));
const doc={createElement:()=>({getContext:()=>ctx})};
new Function(...keys,"L",read("skill-motion.js")+base+read("nikhil-canteen.js")+read("ayush-deadline.js")+read("supers-showcase-polish.js"))(
  Fixture,Group,Mesh,Box,Material,Vec,Torus,Cylinder,Circle,ink,texture,"srgb",doc,idle,pose,()=>({}),blend,idle,blank,registry,
  v=>Math.min(1,Math.max(0,v))
);
const specs={tushar:["connection",5],dwayne:["scope",5],dhruv_singer:["spot",5],nikhil:["bill",7.4],ayush:["stamp",5]};
for(const [id,[prop,duration]] of Object.entries(specs)){
  for(const dir of [-1,1]) for(const mode of ["normal","parry","interrupt"]) test(id+" "+dir+" "+mode,()=>{
    const d={scene:new Group(),cam:{set:blank,shake:blank},arena:{setLook:blank},
      audio:{playClip:blank,stopClip:blank,uiTap:blank,whoosh:blank,thud:blank},
      fx:{hitSpark:blank,particles:{emit:blank},shockwave:blank},popup:blank,speech:blank,
      caster:{x:-1.3*dir,facing:dir,char:{id}},target:{x:1.3*dir,hp:100,state:"frozen",char:{id:"ravi"},update:blank},
      casterRig:{handWorld:(part,v)=>v.set(-dir*1.18,1.53,.13),headWorld:v=>v.set(-dir*1.27,1.65,.06)},
      targetRig:{chestWorld:v=>v.set(dir*1.3,1.32,.15)}};
    const move=new registry[id](d),rect=move[prop],drawCount=draws;
    assert(rect && rect.material.map && rect.name.startsWith("showcase-"));
    let visible=false;
    const seen=[];
    for(let i=0;i<500&&!move.done;i++){
      if(mode==="interrupt" && move.t>=.67)break;
      if(mode==="parry" && move.parryOpen())move.parried=true;
      move.step(1/60);move.afterVisuals?.();
      for (const item of move.words ?? move.waves ?? []) {
        if (item.landed && move.t-item.at-item.flight < .04)
          assert.ok(item.g.visible,"word or wave disappeared during impact");
      }
      if(rect.visible && rect.material.opacity>.22){
        visible=true;
        seen.push(rect.position.x);
        assert(Number.isFinite(rect.position.y));
      }
    }
    assert.equal(draws,drawCount,"a canvas was repainted by the animation loop");
    if(mode!=="interrupt") {
      assert(visible,id+" decorative beat never appeared");
      assert(seen.every(p=>Number.isFinite(p)));
      assert(move.done);
    }
    if(mode==="normal"){
      assert.equal(move.t,duration);assert.equal(move.hits,1);assert.equal(d.target.hp,70);assert.equal(d.target.launch.dir,dir);
    } else {
      assert.equal(move.hits,0);assert.equal(d.target.hp,100);
      if(mode==="parry")assert.equal(move.parries,1);
    }
    const painted=rect.material.map;
    move.dispose();
    assert.equal(d.scene.children.length,0);
    assert.equal(painted.disposed,true);
  });
}
