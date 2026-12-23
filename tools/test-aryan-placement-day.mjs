import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {N as Group,W as Mesh,m as Box,q as Standard,G as Basic,xt as Vec} from "../public/assets/three-JO4bes34.js";
const noop=()=>{};
const graphics=[];
function paint(w,h,draw){
 const labels=[];
 const ctx=new Proxy({fillText:(label)=>labels.push(label)},{get:(target,key)=>target[key]??noop});
 draw(ctx);graphics.push(labels);
 return {isTexture:true,labels,dispose(){this.disposed=true;}};
}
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
const source=readFileSync(new URL("../src/engine/runtime/aryan-placement-day.js",import.meta.url),"utf8"),registry={};
const times=new Function("ou","x","C","T","E","h","O","Xt","V","F","I","Kl","et","superMoveRegistry",source+"\nreturn ARYAN_PLACEMENT_TIMES;")(
  Fixture,Group,Mesh,Box,Standard,Basic,Vec,paint,()=>({}),
  (a,b)=>({...a,...b}),(_,pose)=>pose,()=>({}),noop,registry
);
assert.deepEqual(Object.keys(registry),["aryan"]);
for(const dir of [-1,1])for(const mode of ["normal","parry","buffered-parry","interrupted"])test("Aryan Placement Day "+dir+" "+mode,()=>{
  const lines=[],sound=[],effects=[];
  const d={scene:new Group(),cam:{set:(eye,look)=>assert(Number.isFinite(eye.x+eye.y+eye.z+look.x+look.y+look.z)),shake:noop},
    caster:{x:-dir*1.28,facing:dir,char:{id:"aryan"}},target:{x:dir*1.28,hp:100,state:"frozen",char:{id:"ravi"},update:noop},
    audio:{whoosh:()=>sound.push("throw"),thud:()=>sound.push("impact")},
    casterRig:{handWorld:(side,v)=>v.set(-dir*(side==="r"?1.08:1.21),1.36,.26)},
    fx:{hitSpark:()=>effects.push("spark"),particles:{emit:noop}},speech:(_,line)=>lines.push(line)};
  const move=new registry.aryan(d),previous=new Vec();move.autoParry=mode==="buffered-parry";
  const art=move.textures.map(t=>t.labels.join(" | "));
  assert(art[0].includes("QUEST")&&art[0].includes("E D U C A R E"));
  assert(art[2].includes("CLEARED"));
  assert(art[3].includes("IIT BOMBAY")&&art[3].includes("ADMISSION")&&art[3].includes("FICTIONAL GAME SCENE"));
  assert(art[4].includes("₹12 CRORE")&&art[4].includes("NOT A REAL OFFER")&&!art[4].includes("IIT BOMBAY"));
  assert(art[5].includes("PLAY MONEY")&&art[5].includes("NO CASH VALUE"));
  let marked=false,scattered=false;
  let book=false,cleared=false,admission=false,offer=false,held=false,launched=false,parryAt=null,oldT=0;
  const n=graphics.length;
  for(let i=0;i<935&&!move.done;i++){
    if(mode==="interrupted"&&move.t>=3.45)break;
    if(move.parryOpen()){
      parryAt??=move.t;
      if(mode==="parry")move.parried=true;
    }
    move.step(1/120);move.afterVisuals();
    book||=move.book.visible&&Math.abs(move.cover.rotation.y)>1.25;
    marked||=move.book.visible&&move.mark.visible&&move.pencil.visible;
    scattered||=move.notes.some(n=>n.visible&&n.scale.x>0);
    cleared||=move.result.visible&&move.result.scale.x>.80;
    admission||=move.admission.visible&&move.admission.scale.x>.61;
    offer||=move.offer.visible&&move.offer.scale.x>.79&&move.offer.scale.x<.84;
    if(move.bundle.visible&&!move.released){
      held=true;
      assert(move.bundle.position.distanceTo(new Vec(-dir*.97,1.434,.339))<1e-7);
    }
    if(oldT<times.release&&move.released){
      launched=true;
      assert(move.from.distanceTo(previous)<1e-7,"takeoff point must match last gripped position");
    }
    if(move.t<times.impact)assert.equal(d.target.hp,100);
    previous.copy(move.bundle.position);oldT=move.t;
  }
  assert(book&&marked&&cleared&&admission);
  assert.equal(scattered,mode==='normal');
  assert.equal(graphics.length,n,"static graphics are not redrawn during playback");
  if(mode==="interrupted"){
    assert.equal(move.hits,0);
    assert.equal(lines.length,3);
  }else{
    assert(offer&&held&&launched&&move.done);
    assert(parryAt>=6.07&&parryAt<6.09);
    assert(lines[3].includes("In this game"));
    if(mode==="normal"){
      assert.equal(move.t,7.75);assert.equal(move.hits,1);assert.equal(d.target.hp,70);
      assert.equal(d.target.launch.dir,dir);
      assert.deepEqual(effects,["spark"]);assert.deepEqual(sound,["throw","impact"]);
    }else{
      assert.equal(move.hits,0);assert.equal(d.target.hp,100);assert.equal(move.parries,1);
      assert.deepEqual(effects,[]);assert.deepEqual(sound,["throw"]);
    }
  }
  const disposed=[];
  for(const item of [move.box,...move.materials])item.addEventListener("dispose",()=>disposed.push(item));
  move.dispose();
  assert.equal(d.scene.children.length,0);
  assert.equal(new Set(disposed).size,move.materials.length+1);
  assert(move.textures.every(item=>item.disposed));
});

test("Quest Educare cover uses the supplied artwork including when decoding finishes late",()=>{
  let logo, pending;
  const calls=[];
  class ImageFixture {
    constructor(){logo=this;}
    addEventListener(event,callback){pending=callback;}
  }
  const canvas={getContext:()=>new Proxy({drawImage:(...args)=>calls.push(args)},{get:(o,k)=>o[k]??noop})};
  const texture=(w,h,draw)=>{draw(canvas.getContext());return {image:canvas};};
  const props=new Function("Image","ou","x","C","T","E","h","Xt","superMoveRegistry",
    source+"\nreturn aryanPlacementProps;")(ImageFixture,Fixture,Group,Mesh,Box,Standard,Basic,texture,{});
  assert.equal(logo.src,"/art/quest-educare.webp");
  const file=readFileSync(new URL("../public"+logo.src,import.meta.url));
  assert.equal(file.toString("latin1",8,16),"WEBPVP8 ");
  assert.deepEqual([file.readUInt16LE(26)&0x3fff,file.readUInt16LE(28)&0x3fff],[640,640]);
  const first=props(1);
  assert.equal(calls.length,0);
  logo.naturalWidth=640;logo.complete=true;pending();
  assert.equal(first.textures[0].needsUpdate,true);
  props(-1);
  assert.equal(calls.length,2);
  for(const [image,...bounds] of calls){
    assert.equal(image,logo);
    assert.deepEqual(bounds.slice(0,4),[0,0,640,564]);
  }
});
