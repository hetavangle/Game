import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {N as Group, W as Mesh, xt as Vector, g as Geometry, h as Attribute,
  q as Standard, G as Basic, x as Color, Q as Plane} from '../public/assets/three-JO4bes34.js';

const code=readFileSync(new URL('../src/engine/runtime/sarthak-maruti.js',import.meta.url),'utf8');
const noop=()=>{};
class Super {
  constructor(d) {Object.assign(this,{d,t:0,done:false,hits:0,parries:0});}
  settleTarget() {}
  landSuperHit(hp,dir,vx,vy) {
    this.hits++;
    this.d.target.hp=hp-30;
    this.launch=[dir,vx,vy];
    this.strikeTime=this.t;
  }
  parryBurst() {this.parries++;}
}
const Cruise=new Function('ou','x','C','O','we','Ee','E','h','Xe','S','V','F','I','Kl','et','Pl',
  code+'\nreturn SarthakCampusCruise;')(Super,Group,Mesh,Vector,Geometry,Attribute,
  Standard,Basic,Color,Plane,()=>({}),(a,b)=>({...a,...b}),a=>a,()=>({}),noop,()=>({}));

for(const dir of [-1,1]) for(const parry of [false,true]) {
  test('Maruti 800 '+(dir>0?'right':'left')+(parry?' parry':' jump and landing'),()=>{
    const d={scene:new Group(), cam:{set:noop,shake:noop}, audio:{whoosh:noop,thud:noop},
      speech:noop,popup:noop,fx:{dust:noop,particles:{emit:noop},shockwave:noop,hitSpark:noop},
      caster:{x:-dir*1.48,char:{id:'sarthak'}},target:{x:dir*1.48,hp:100,char:{id:'shade'},update:noop}};
    const m=new Cruise(d);
    assert.equal(m.wheels.length,4);
    assert.equal(new Set(m.wheels.map(w=>w.children[0].geometry)).size,1);
    const resources=new Set();
    let disposed=0;
    m.root.traverse(obj=>{
      if(!obj.isMesh) return;
      assert(obj.geometry.attributes.position.array.every(Number.isFinite));
      resources.add(obj.geometry);
      resources.add(obj.material);
    });
    resources.forEach(obj=>obj.addEventListener('dispose',()=>disposed++));
    let frames=0, lastX=-Infinity, landing=false;
    while(!m.done && frames<310) {
      if(parry && m.parryOpen()) m.parried=true;
      m.step(1/60);
      frames++;
      if(!m.car.visible) continue;
      assert(m.car.position.x*dir>=lastX);
      lastX=m.car.position.x*dir;
      assert(m.wheels.every(w=>Number.isFinite(w.rotation.z)));
      if(m.t<2.42) assert.equal(d.target.hp,100);
      if(m.t>3.10 && m.t<3.15) landing ||= m.body.position.y<0;
    }
    assert(m.done);
    assert.equal(m.hits,parry?0:1);
    assert.equal(m.parries,parry?1:0);
    assert.equal(d.target.hp,parry?100:70);
    if(!parry) {
      assert.equal(frames,300);
      assert.equal(m.casterTf.x,d.caster.x);
      assert.equal(d.caster.x,-dir*1.48);
      assert(m.strikeTime>=2.42 && m.strikeTime<2.42+1/60);
      assert.deepEqual(m.launch,[dir,3.1,5.4]);
      assert(landing && m.landed && !m.car.visible && !m.shadow.visible);
    }
    m.dispose();
    assert.equal(d.scene.children.length,0);
    assert.equal(disposed,resources.size);
  });
}
