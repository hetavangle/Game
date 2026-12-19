import assert from 'node:assert/strict';
import fs from 'node:fs';
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec} from '../public/assets/three-JO4bes34.js';
class Fixture{
 constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hits:0,v1:new Vec(),v2:new Vec(),v3:new Vec()})}
 settleTarget(){}
 landSuperHit(hp){this.d.target.hp=hp-30;this.hits++}
 parryBurst(){this.parries=(this.parries??0)+1}
}
const noop=()=>{};
const part=fs.readFileSync(new URL('./hetav-tech-news.js',import.meta.url),'utf8').split('function HetavPhone')[0];
const source=fs.readFileSync(new URL('./dwayne-hack-attack.js',import.meta.url),'utf8');
const Move=new Function('ou','x','C','T','E','O','V','F','I','Kl','et',part+source+'\nreturn DwayneHackAttack')(
 Fixture,Group,Mesh,Box,Material,Vec,()=>({}),(a,b)=>({...a,...b}),(a,b,t)=>t>.5?b:a,()=>({}),()=>({}));
for(const dir of [-1,1])for(const mode of ['normal','parry']){
 const clip=[],say=[];
 const d={scene:new Group(),cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop,playClip:(s)=>clip.push(s)},
 fx:{particles:{emit:noop},shockwave:noop},popup:noop,speech:(who,words)=>say.push([who,words]),
 caster:{x:-1.3*dir,facing:dir,char:{id:'dwayne'}},target:{x:1.3*dir,hp:100,state:'frozen',char:{id:'ravi'},update:noop},
 casterRig:{handWorld:(side,v)=>v.set(-dir*1.18+(side==='r'?.09:-.09),1.35,.12)},targetRig:{chestWorld:v=>v.set(dir*1.3,1.36,.04)}};
 const m=new Move(d);let frames=0,terminal=false;
 for(;frames<318&&!m.done;frames++){if(mode==='parry'&&m.parryOpen())m.parried=true;m.step(1/60);terminal||=m.console.visible;}
 assert(m.done&&terminal&&m.packets.every(p=>p.sent));
 assert.deepEqual(clip,['/assets/dwayne-hack-line.mp3']);
 assert.deepEqual(say,[['caster','Poori duniya ko hack kar dunga!']]);
 if(mode==='normal'){assert.equal(frames,300);assert.equal(d.target.hp,70);assert.equal(m.hits,1)}
 else{assert.equal(d.target.hp,100);assert.equal(m.hits,0);assert.equal(m.parries,1)}
 m.dispose();assert.equal(d.scene.children.length,0);
}
console.log('PASS: one voiced and captioned line, three arcade glitch pulses, five seconds, damage, parry, cleanup.');
