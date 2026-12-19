import assert from 'node:assert/strict';
import fs from 'node:fs';
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,_t as Torus,b as Circle,w as Cylinder} from '../public/assets/three-JO4bes34.js';
class Fixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,v1:new Vec(),v2:new Vec(),v3:new Vec()})}
  settleTarget(){}
  landSuperHit(hp){this.d.target.hp=hp-30;this.hits++}
  parryBurst(){this.parries=(this.parries??0)+1}
}
const noop=()=>{};
const part=fs.readFileSync(new URL('./hetav-tech-news.js',import.meta.url),'utf8').split('function HetavPhone')[0];
const src=fs.readFileSync(new URL('./dhruv-encore.js',import.meta.url),'utf8');
const Move=new Function('ou','x','C','T','E','O','pe','ge','D','V','F','I','Kl','et',part+src+'\nreturn DhruvEncore')(Fixture,Group,Mesh,Box,Material,Vec,Torus,Circle,Cylinder,()=>({}),(a,b)=>({...a,...b}),(a,b,t)=>t>.5?b:a,()=>({}),()=>({}));
for(const dir of [-1,1])for(const mode of ['normal','parry']){
 const clips=[];
 const d={scene:new Group(),cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop,playClip:p=>clips.push(p)},fx:{particles:{emit:noop},shockwave:noop},popup:noop,
 caster:{x:-1.3*dir,facing:dir,char:{id:'dhruv_singer'}},target:{x:1.3*dir,hp:100,state:'frozen',char:{id:'ravi'},update:noop},
 casterRig:{handWorld:(side,v)=>v.set(-dir*1.21,1.45,.13),headWorld:v=>v.set(-dir*1.28,1.70,.07)},targetRig:{chestWorld:v=>v.set(dir*1.3,1.35,.04)}};
 const m=new Move(d);let frames=0,mic=false,meters=false;
 for(;frames<315&&!m.done;frames++){
   if(mode==='parry'&&m.parryOpen())m.parried=true;
   m.step(1/60);mic||=m.mic.visible&&m.mic.scale.x>.7;meters||=m.bars.some(x=>x.m.opacity>.25);
 }
 assert(m.done&&mic&&meters&&m.waves.every(w=>w.launched));assert.deepEqual(clips,['/assets/dhruv-finale.mp3']);
 if(mode==='normal'){assert.equal(frames,300);assert.equal(m.hits,1);assert.equal(d.target.hp,70)}
 else{assert.equal(m.hits,0);assert.equal(m.parries,1);assert.equal(d.target.hp,100)}
 m.dispose();assert.equal(d.scene.children.length,0);
}
console.log('PASS: five-second lead vocal cue, hand mic, floor meters, three waves, final-note damage, parry and cleanup.');
