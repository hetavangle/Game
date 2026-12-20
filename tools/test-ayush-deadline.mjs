import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { N as Group,W as Mesh,m as Box,q as Material,xt as Vec,_t as Torus,w as Cylinder } from "../public/assets/three-JO4bes34.js";
const noop=()=>{};
class SuperFixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,v1:new Vec()});}
  settleTarget(){}
  landSuperHit(hp,dir,vx,vy){this.hits++;this.d.target.hp=hp-30;this.d.target.launch={dir,vx,vy};}
  parryBurst(){this.parries=(this.parries??0)+1;}
}
const lookup={};
const ctx={fillRect:noop,fillText:noop};
const texture=()=>({isTexture:true,image:{getContext:()=>ctx},dispose:noop});
const src=readFileSync(new URL("../src/engine/runtime/ayush-deadline.js",import.meta.url),"utf8");
new Function("ou","x","C","T","E","O","pe","D","Xt","V","F","Kl","et","superMoveRegistry",src)(
  SuperFixture,Group,Mesh,Box,Material,Vec,Torus,Cylinder,texture,
  ()=>({spineT:0,headF:0,lShF:0,lEl:0,rShF:0,rEl:0}),(a,b)=>({...a,...b}),()=>({}),()=>({}),lookup
);
for(const dir of [-1,1]) for(const parry of [false,true]) test("Ayush deadline drop "+dir+" "+parry,()=>{
  const presses=[];
  const lines=[],d={scene:new Group(),cam:{set:noop,shake:noop},arena:{setLook:(l)=>{d.look=l;}},
    audio:{uiTap:()=>presses.push(m.t),whoosh:noop,thud:noop},fx:{hitSpark:noop,particles:{emit:noop},shockwave:noop},popup:noop,speech:(_,line)=>lines.push(line),
    caster:{x:-1.3*dir,facing:dir,char:{id:"ayush"}},target:{x:1.3*dir,hp:100,state:"frozen",char:{id:"nikhil"},update:noop}};
  const m=new lookup.ayush(d);
  let portal=false,overdue=false,papers=false;
  for(let i=0;i<312&&!m.done;i++){
    if(parry&&m.parryOpen())m.parried=true;
    m.step(1/60);
    if(m.t<3.90)assert.equal(d.target.hp,100);
    if(presses.at(-1)===m.t)assert(m.button.position.y<.91);
    if(i===83 || i===131 || i===173){
      assert.equal(m.scraps.filter(sheet=>sheet.visible).length,({83:2,131:5,173:8})[i]);
    }
    if(m.impact && m.t<3.92){
      assert(Math.abs(m.pile.position.x-d.target.x)<.01);
      assert(Math.abs(m.pile.position.y-1.44)<.02);
    }
    portal||=m.lastBoard.startsWith("SNOOZED/");
    overdue||=m.lastBoard.startsWith("TIME'S UP/");
    papers||=m.pile.position.y>2.7&&m.scraps.every(s=>s.visible);
  }
  assert(m.done&&portal&&overdue&&papers);assert.match(lines[0],/Trust me bro.*complete the work/);
  assert.equal(lines.length,5);
  assert.deepEqual(presses.map(t=>Math.round(t*60)),[60,108,153]);
  if(parry){assert.equal(d.target.hp,100);assert.equal(m.parries,1);}
  else {assert.equal(d.target.hp,70);assert.equal(m.hits,1);assert.equal(m.t,5);assert.equal(d.target.launch.dir,dir);}
  m.dispose();assert.equal(d.scene.children.length,0);assert.equal(d.look,null);
});
test("Ayush asset has the complete fight rig",()=>{
 const glb=readFileSync(new URL("../public/models/ayush.glb",import.meta.url));
 const n=glb.readUInt32LE(12), data=JSON.parse(glb.subarray(20,n+20));
 assert.equal(data.skins[0].joints.length,22);
 assert.equal(data.animations.length,26);
 const front=data.meshes[0].primitives.find(p=>data.materials[p.material].pbrMetallicRoughness.baseColorTexture);
 assert.ok(front?.attributes.TEXCOORD_0!==undefined&&front?.attributes.JOINTS_0!==undefined);
 const material=data.materials[front.material];
 assert.ok(material.normalTexture && material.pbrMetallicRoughness.metallicRoughnessTexture);
 assert.equal(data.images.length,3);
 assert.ok(data.images.every(x=>data.bufferViews[x.bufferView]?.byteLength>0));
});
