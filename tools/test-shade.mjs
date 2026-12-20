/** Exercise the installed cinematic against the actual bundled super base class. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {parse} from '@babel/parser'
import generator from '@babel/generator'
import {g as Geometry,h as Attribute,N as Group,W as Mesh,m as Box,xt as Vec,G as Basic,_t as Torus,b as Circle,r as clone} from '../public/assets/three-JO4bes34.js'
import {shadeMoves} from './shade-moves.mjs'
import {readModel} from './read-model.mjs'
const game=fs.readFileSync(new URL('../public/assets/main-_enmwo5C.js',import.meta.url),'utf8')
const src=fs.readFileSync(new URL('../src/engine/runtime/11-custom-fighter-supers.js',import.meta.url),'utf8')
const compiled=parse(game,{sourceType:'module'}).program.body;
const custom=parse(src,{sourceType:'module'}).program.body;
const locate=(items,name)=>items.find(n=>n.type==='ClassDeclaration'&&n.id?.name===name);
const compact=node=>generator.default(node,{compact:true,minified:true,comments:false}).code;
assert.equal(compact(locate(compiled,'ShadeEclipse')),compact(locate(custom,'ShadeEclipse')));
assert.match(game,/shade:ShadeEclipse/);
const baseNode=compiled.flatMap(n=>n.declarations??[]).find(n=>n.id?.name==='ou');
assert(baseNode?.init);
const base='ou='+compact(baseNode.init)+';';
const motion = ['SkillRibbon'].map(name => compact(locate(compiled,name))).join('\n')
  + '\n' + compact(compiled.find(n=>n.type==='FunctionDeclaration' && n.id.name==='skillBeat'))
  + '\n' + compact(compiled.find(n=>n.type==='FunctionDeclaration' && n.id.name==='skillEase'))
  + '\n' + compact(compiled.find(n=>n.type==='FunctionDeclaration' && n.id.name==='skillSpring'));
const eclipse = compact(locate(compiled,'ShadeEclipse'));
const noop=()=>{}
const doc={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop:noop}),fillRect:noop})})}
const hooks={we:Geometry,Ee:Attribute,L:v=>Math.min(1,Math.max(0,v)),k:(o,k,v)=>o[k]=v,xt:.3,x:Group,C:Mesh,T:Box,O:Vec,h:Basic,pe:Torus,ge:Circle,Be:clone,
  Kl:()=>({}),F:(a,b)=>({...a,...b}),et:()=>({}),document:doc,fe:class {dispose(){}},Le:'srgb'}
for(const mobile of [false,true]){
  const model=await readModel(new URL('../public/models/'+(mobile?'mobile/':'')+'shade.glb',import.meta.url));
  assert.equal(model.listSkins()[0].listJoints().length,52);
  for(const {clip,contact} of Object.values(shadeMoves)){
    const action=model.listAnimations().find(a=>a.getName()===clip);
    assert.equal(action.listChannels().length,23);
    assert(action.listSamplers()[0].getInput().getArray().some(x=>Math.abs(contact-x)<1e-6));
  }
  const Super=new Function(...Object.keys(hooks),'N','let '+base+'\n'+motion+'\n'+eclipse+'\nreturn ShadeEclipse')( ...Object.values(hooks),mobile)
  for(const dir of [-1,1])for(const kind of ['normal','parry','shield','KO']){
    const scene=new Group(),hp=kind==='KO'?22:100
    const target={x:dir*1.4,y:0,hp,char:{id:'ravi'},state:'frozen',update:noop,forceState(s){this.state=s},knockOut(){this.state='ko'}}
    const ctx={scene,target,caster:{x:-dir*1.4,facing:dir},casterRig:{handWorld:(side,v)=>v.set(dir*.3,1.4,side==='l'?.12:-.12),model:new Group(),body:new Group(),root:new Group()},
      cam:{shake:noop,set:noop},fx:{particles:{emit:noop},shockwave:noop},audio:{thud:noop,whoosh:noop,block:noop,stampSlam:noop},
      flash:noop,popup:noop,speech:noop,arena:{cheer:noop}}
    let hits=0,echoes=0
    const m=new Super(ctx)
    m.onImpact=()=>hits++
    if(kind==='shield')m.interceptShield=()=>true
    let frames=0;
for(;frames<315&&!m.done;frames++){
      if(kind==='parry'&&m.parryOpen())m.tryParry()
      m.step(1/60)
      if(m.t<2.48)assert.equal(target.hp,hp)
      echoes=Math.max(echoes,m.ghosts.filter(e=>e.ghost.visible).length)
      assert(Number.isFinite(m.casterTf.x))
      if(m.t>1.2 && m.t<2.47) assert(m.wakes.every(w=>w.mesh.visible))
      assert(m.wakes.every(w=>w.position.array.every(Number.isFinite)))
    }
    const hit=['normal','KO'].includes(kind)
    assert.equal(m.done,true)
    if(kind==='normal'||kind==='shield')assert.equal(frames,300)
    assert.equal(m.parried,kind==='parry')
    assert.equal(hits,hit?1:0)
    assert.equal(target.hp,hit?Math.max(0,hp-30):hp)
    assert.equal(echoes,mobile?2:4)
    assert.equal(ctx.caster.x,-dir*1.4)
    if(kind==='normal')assert.equal(target.vx,dir*3.6)
    m.dispose()
    assert.equal(scene.children.length,0)
  }
}
console.log('PASS: all 13 contact keys, both directions, damage, parry, shield, KO and cleanup on both models.')
