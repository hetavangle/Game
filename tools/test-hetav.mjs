import assert from 'node:assert/strict';
import fs from 'node:fs';
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vec,rt as Quaternion} from '../public/assets/three-JO4bes34.js';
class SuperFixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hitCount:0,v3:new Vec()});}
  settleTarget(){}
  landSuperHit(hp){this.d.target.hp=hp-30;this.hitCount++}
  parryBurst(){this.parryCount=(this.parryCount??0)+1}
}
const noop=()=>{}, source=fs.readFileSync(new URL('./hetav-tech-news.js',import.meta.url),'utf8');
const factory=new Function('ou','x','C','T','E','O','Ve','V','F','I','Kl','et',source+'\nreturn {HetavTechNews,HetavTrackAttack};');
const {HetavTechNews,HetavTrackAttack}=factory(SuperFixture,Group,Mesh,Box,Material,Vec,Quaternion,()=>({}),(a,b)=>({...a,...b}),(a,b,t)=>t<.5?a:b,()=>({}),()=>({}));
const root=new Group(),hand=new Group();root.add(hand);hand.position.set(.4,1.4,0);
const rig={root,hands:{r:hand}};
const fighter={char:{id:'hetav'},state:'attack',attackPhase:'active',attack:{def:{id:'jab'}}};
HetavTrackAttack(fighter,rig,'fight');
assert.equal(root.getObjectByName('hetav-phone').visible,true);
assert.equal(root.getObjectByName('hetav-laptop').visible,false);
fighter.attack.def.id='kick';HetavTrackAttack(fighter,rig,'fight');
assert.equal(root.getObjectByName('hetav-phone').visible,false);
assert.equal(root.getObjectByName('hetav-laptop').visible,true);
HetavTrackAttack(fighter,rig,'super');
assert.equal(root.getObjectByName('hetav-laptop').visible,false);
const scene=new Group(),ctx={scene,cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop},
 fx:{particles:{emit:noop},shockwave:noop},popup:noop,
 caster:{x:-1.3,facing:1,char:{id:'hetav'}},target:{x:1.3,char:{id:'rahul'},hp:100,state:'frozen',update:noop},
 casterRig:{handWorld:(side,v)=>v.set(-.95,1.36,side==='r'?.12:-.12)},targetRig:{chestWorld:v=>v.set(1.3,1.3,0)}};
const superMove=new HetavTechNews(ctx);
let released=0,visible=0;
let frames=0;
for(;frames<315&&!superMove.done;frames++){
 superMove.step(1/60);
 released=Math.max(released,superMove.tiles.filter(x=>x.released).length);
 visible=Math.max(visible,superMove.tiles.filter(x=>x.node.visible).length);
}
assert.equal(released,3);assert.equal(visible,3);assert.equal(superMove.hitCount,1);
assert.equal(ctx.target.hp,70);assert(superMove.done);
assert.equal(frames,300);
superMove.dispose();assert.equal(scene.children.length,0);
console.log('PASS: phone jab, laptop heavy strike, three headline throws, one super hit, and cleanup.');
