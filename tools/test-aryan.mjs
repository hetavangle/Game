import assert from 'node:assert/strict';
import fs from 'node:fs';
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec} from '../public/assets/three-JO4bes34.js';
class Super {
 constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,v1:new Vec(),v2:new Vec(),v3:new Vec()})}
 settleTarget(){}
 landSuperHit(hp){this.d.target.hp=hp-30;this.hits++}
 parryBurst(){this.parryCount=(this.parryCount??0)+1}
}
const noop=()=>{};
const src=fs.readFileSync(new URL('./aryan-claude-max.js',import.meta.url),'utf8');
const part=fs.readFileSync(new URL('./hetav-tech-news.js',import.meta.url),'utf8').split('function HetavPhone')[0];
const Move=new Function('ou','x','C','T','E','O','V','F','I','Kl','et',part+src+'\nreturn AryanClaudeMax')(Super,Group,Mesh,Box,Material,Vec,()=>({}),(a,b)=>({...a,...b}),(a,b,t)=>t>.5?b:a,()=>({}),()=>({}));
for(const dir of [-1,1])for(const mode of ['normal','parry']){
 const d={scene:new Group(),cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop},
  fx:{particles:{emit:noop},shockwave:noop},popup:noop,
  caster:{facing:dir,x:-dir*1.3,char:{id:'aryan'}},
  target:{x:dir*1.3,hp:100,state:'frozen',char:{id:'ravi'},update:noop},
  casterRig:{handWorld:(key,v)=>v.set(-dir*1.2+(key==='r'?.1:-.1),1.29,.16)},targetRig:{chestWorld:v=>v.set(dir*1.3,1.35,0)}};
 const m=new Move(d);let typed=false,open=false,burst=false,echo=false,frames=0;
 for(;frames<320&&!m.done;frames++){
  if(mode==='parry'&&m.parryOpen())m.parried=true;
  m.step(1/60);
  typed||=m.laptop.keys.some(k=>k.material===m.laptop.active);
  open||=m.laptop.lid.rotation.x>-.6;
  burst||=m.mark.g.visible;
  echo||=m.ghosts.some(v=>v.g.visible);
 }
 assert(m.done&&open&&typed&&burst&&echo);
 if(mode==='normal'){assert.equal(frames,300);assert.equal(m.hits,1);assert.equal(d.target.hp,70);assert(!m.laptop.g.visible);}
 else{assert.equal(m.hits,0);assert.equal(m.parryCount,1);assert.equal(d.target.hp,100);}
 m.dispose();assert.equal(d.scene.children.length,0);
}
console.log('PASS: laptop hinge, keyboard lights, sunburst, afterimages, five seconds, damage, parry and cleanup.');
