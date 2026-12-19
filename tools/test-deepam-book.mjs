import assert from 'node:assert/strict';
import fs from 'node:fs';
import {N as Group,W as Mesh,m as Box,q as Material,xt as Vector3} from '../public/assets/three-JO4bes34.js';
class SuperFixture {
 constructor(d){this.d=d;this.t=0;this.done=false;this.parried=false;this.v1=new Vector3();this.v2=new Vector3();this.v3=new Vector3()}
 settleTarget(){}
 landSuperHit(hp){this.d.target.hp=hp-30;this.hits=(this.hits||0)+1}
 parryBurst(){this.parryBursts=(this.parryBursts||0)+1}
}
const src=fs.readFileSync(new URL('./deepam-book-barrage.js',import.meta.url),'utf8');
const create=new Function('ou','x','C','T','E','O','V','F','I','Kl','et',src+'\nreturn DeepamBookStorm;');
const noop=()=>{};
const Book=create(SuperFixture,Group,Mesh,Box,Material,Vector3,()=>({}), (a,b)=>({...a,...b}), (a,b,t)=>t<.5?a:b,()=>({}),()=>({}));
const scene=new Group();
const hooks={scene,cam:{set:noop,shake:noop},audio:{whoosh:noop,thud:noop},fx:{particles:{emit:noop},shockwave:noop},popup:noop,
 caster:{x:-1.3,facing:1,char:{id:'deepam_schoolboy'}},target:{x:1.3,char:{id:'rahul'},hp:100,state:'frozen',update:noop},
 casterRig:{handWorld:(_,v)=>v.set(-.9,1.4,0)},targetRig:{chestWorld:v=>v.set(1.3,1.3,0)}};
const move=new Book(hooks);
let visible=0, release=0;
let frames=0;
for(;frames<315&&!move.done;frames++){
 move.step(1/60);
 visible=Math.max(visible,move.books.filter(x=>x.book.visible).length);
 release=Math.max(release,move.books.filter(x=>x.released).length);
}
assert.equal(visible,3);
assert.equal(release,3);
assert.equal(move.hits,1);
assert.equal(hooks.target.hp,70);
assert.equal(move.done,true);
assert.equal(frames,300);
move.dispose();
assert.equal(scene.children.length,0);
const parry=new Book(hooks);parry.parried=true;parry.step(1/60);
assert.equal(parry.done,true);assert.equal(parry.parryBursts,1);assert.equal(parry.hits,undefined);
parry.dispose();
console.log('PASS: visible stack, 3 launches, one impact, animation completion, parry exit and scene cleanup.');
