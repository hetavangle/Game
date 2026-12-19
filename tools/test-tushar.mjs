import assert from 'node:assert/strict';
import fs from 'node:fs';
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,_t as Torus} from '../public/assets/three-JO4bes34.js';
class Super {
 constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,v1:new Vec(),v2:new Vec(),v3:new Vec()})}
 settleTarget(){}
 landSuperHit(hp){this.d.target.hp=hp-30;this.hits++}
 parryBurst(){this.parryCount=(this.parryCount??0)+1}
}
const noop=()=>{};
const src=fs.readFileSync(new URL('./tushar-joshua-attack.js',import.meta.url),'utf8');
const prop=fs.readFileSync(new URL('./hetav-tech-news.js',import.meta.url),'utf8').split('function HetavPhone')[0];
const Move=new Function('ou','x','C','T','E','O','pe','V','F','I','Kl','et',prop+src+'\nreturn TusharJoshuaAttack')(
 Super,Group,Mesh,Box,Material,Vec,Torus,()=>({}),(a,b)=>({...a,...b}),(a,b,t)=>t>.5?b:a,()=>({}),()=>({}));
for(const dir of [-1,1])for(const mode of ['normal','parry']){
 const d={scene:new Group(),cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop},fx:{particles:{emit:noop},shockwave:noop},popup:noop,
  caster:{facing:dir,x:-dir*1.3,char:{id:'tushar'}},target:{x:dir*1.3,hp:100,state:'frozen',char:{id:'ravi'},update:noop},
  casterRig:{handWorld:(side,v)=>v.set(-dir*1.18,1.53,.13),headWorld:v=>v.set(-dir*1.27,1.65,.06)},targetRig:{chestWorld:v=>v.set(dir*1.3,1.35,0)}};
 const m=new Move(d);let call=false,ring=false,words=0,frames=0;
 for(;frames<315&&!m.done;frames++){
  if(mode==='parry'&&m.parryOpen())m.parried=true;
  m.step(1/60);
  call||=m.calling&&m.phone.g.visible;
  ring||=m.rings.some(r=>r.g.visible);
  words=Math.max(words,m.words.filter(v=>v.released).length);
 }
 assert(m.done&&call&&ring);assert.equal(words,2);
 if(mode==='normal'){assert.equal(frames,300);assert.equal(m.hits,1);assert.equal(d.target.hp,70);}
 else{assert.equal(m.hits,0);assert.equal(m.parryCount,1);assert.equal(d.target.hp,100);}
 m.dispose();assert.equal(d.scene.children.length,0);
}
console.log('PASS: phone, ringing, two text bursts, five seconds, damage, both sides, and parry.');
