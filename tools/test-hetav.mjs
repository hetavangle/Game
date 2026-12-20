import assert from 'node:assert/strict';
import fs from 'node:fs';
import {g as Geometry,h as Attribute,G as Basic,N as Group,W as Mesh,m as Box,q as Material,xt as Vec,rt as Quaternion} from '../public/assets/three-JO4bes34.js';
class SuperFixture {
  constructor(d){Object.assign(this,{d,t:0,done:false,parried:false,hitCount:0,v3:new Vec()});}
  settleTarget(){}
  landSuperHit(hp){this.d.target.hp=hp-30;this.hitCount++}
  parryBurst(){this.parryCount=(this.parryCount??0)+1}
}
const noop=()=>{};
const runtime=name=>fs.readFileSync(new URL('../src/engine/runtime/'+name+'.js',import.meta.url),'utf8');
const supers=runtime('11-custom-fighter-supers');
const source=runtime('skill-motion')+'\n'+supers.slice(supers.indexOf('function HetavPart'),supers.indexOf('// The installer embeds this class'));
const factory=new Function('ou','x','C','T','E','O','Ve','V','F','I','Kl','et','we','Ee','h','B','L',source+'\nreturn {HetavTechNews,HetavTrackAttack};');
const {HetavTechNews,HetavTrackAttack}=factory(SuperFixture,Group,Mesh,Box,Material,Vec,Quaternion,()=>({rootY:0,rootZ:0,hipsT:0,chestT:0}),(a,b)=>({...a,...b}),(a,b,t)=>t<.5?a:b,()=>({}),()=>({}),Geometry,Attribute,Basic,()=>({}),n=>Math.min(1,Math.max(0,n)));
const root=new Group(),hand=new Group();root.add(hand);hand.position.set(.4,1.4,0);
const rig={root,hands:{r:hand}};
const fighter={char:{id:'hetav'},state:'attack',attackPhase:'active',attack:{def:{id:'jab'}}};
HetavTrackAttack(fighter,rig,'fight');
assert.equal(root.getObjectByName('hetav-phone').visible,true);
for (const move of ['kick','uppercut','roundhouse','finisher','special2','sweep','airKick']) {
  fighter.attack.def.id=move;
  HetavTrackAttack(fighter,rig,'fight');
  assert.equal(root.getObjectByName('hetav-phone').visible,false);
  assert.equal(root.getObjectByName('hetav-laptop'),undefined);
}
HetavTrackAttack(fighter,rig,'super');
const scene=new Group(),ctx={scene,cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop},
 fx:{particles:{emit:noop},shockwave:noop},popup:noop,
 caster:{x:-1.3,facing:1,char:{id:'hetav'}},target:{x:1.3,char:{id:'rahul'},hp:100,state:'frozen',update:noop},
 casterRig:{handWorld:(side,v)=>v.set(-.95,1.36,side==='r'?.12:-.12)},targetRig:{chestWorld:v=>v.set(1.3,1.3,0)}};
const superMove=new HetavTechNews(ctx);
assert.equal(scene.getObjectByName("hetav-laptop"),undefined);
let released=0,visible=0,inFlight=0;
let frames=0, openFrames=0;
for(;frames<315&&!superMove.done;frames++){
 superMove.step(1/60);
 if(superMove.paper.visible && superMove.paper.scale.x>=.9 && !superMove.impact) openFrames++;
 if(superMove.t<3.63) assert.equal(ctx.target.hp,100);
 released=Math.max(released,superMove.tiles.filter(x=>x.released).length);
 visible=Math.max(visible,superMove.tiles.filter(x=>x.node.visible).length);
 inFlight=Math.max(inFlight,superMove.tiles.filter(x=>x.node.visible&&superMove.t<x.launch+x.fly).length);
}
assert.equal(released,3);assert.equal(inFlight,1);assert(visible<=2);assert(openFrames>=20);assert.equal(superMove.hitCount,1);
assert.equal(ctx.target.hp,70);assert(superMove.done);
assert.equal(frames,300);
superMove.dispose();assert.equal(scene.children.length,0);
console.log('PASS: phone jab, empty-handed heavy strikes, paper planes and unfolding front page, one super hit, and cleanup.');
