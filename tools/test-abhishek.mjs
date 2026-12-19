import assert from 'node:assert/strict';
import fs from 'node:fs';
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec} from '../public/assets/three-JO4bes34.js';
class Fixture{
 constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,v1:new Vec(),v2:new Vec(),v3:new Vec()})}
 settleTarget(){}
 landSuperHit(hp){this.d.target.hp=hp-30;this.hits++}
 parryBurst(){this.parryCount=(this.parryCount??0)+1}
}
const noop=()=>{};
const text=fs.readFileSync(new URL('./abhishek-ambassador.js',import.meta.url),'utf8');
const prop=fs.readFileSync(new URL('./hetav-tech-news.js',import.meta.url),'utf8').split('function HetavPhone')[0];
const Move=new Function('ou','x','C','T','E','O','V','F','I','Kl','et',prop+text+'\nreturn AbhishekAmbassador')(Fixture,Group,Mesh,Box,Material,Vec,()=>({}),(a,b)=>({...a,...b}),(a,b,n)=>n>.5?b:a,()=>({}),()=>({}));
for(const dir of [-1,1])for(const mode of ['normal','parry']){
 const d={scene:new Group(),audio:{whoosh:noop,thud:noop},cam:{set:noop,shake:noop},fx:{particles:{emit:noop},shockwave:noop},popup:noop,
 caster:{facing:dir,x:-1.3*dir,char:{id:'abhishek'}},target:{x:1.3*dir,hp:100,state:'frozen',char:{id:'ravi'},update:noop},
 casterRig:{handWorld:(i,v)=>v.set(-dir*1.15,1.38,i==='r'?.14:-.14)},targetRig:{chestWorld:v=>v.set(dir*1.3,1.31,0)}};
 const m=new Move(d); let frames=0,visible=0;
 for(;frames<380&&!m.done;frames++){
  if(mode==='parry'&&m.parryOpen())m.parried=true;
  m.step(1/60);
  visible=Math.max(visible,m.goods.filter(g=>g.model.visible).length);
 }
 assert.equal(m.done,true);assert.equal(visible,4);assert(m.goods.every(g=>g.released));
 if(mode==='normal'){assert.equal(frames,360);assert.equal(m.hits,1);assert.equal(d.target.hp,70);}
 else {assert.equal(m.hits,0);assert.equal(m.parryCount,1);assert.equal(d.target.hp,100);}
 m.dispose();assert.equal(d.scene.children.length,0);
}
console.log('PASS: four gifts, exactly six seconds, one hit, parry, both sides and scene cleanup.');
