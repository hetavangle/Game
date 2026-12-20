import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {N as Group,W as Mesh,q as MeshStandardMaterial,xt as Vector3,w as CylinderGeometry,dt as SphereGeometry,m as BoxGeometry} from '../public/assets/three-JO4bes34.js';
const three={Scene:Group,Group,Mesh,MeshStandardMaterial,Vector3,CylinderGeometry,SphereGeometry,BoxGeometry,Texture:class extends EventTarget{constructor(){super();this.isTexture=true;}dispose(){this.dispatchEvent(new Event('dispose'));}}};
const source=readFileSync(new URL('../src/engine/runtime/complaint-escalation.js',import.meta.url),'utf8'),noop=()=>{};
const drawing=new Proxy({}, {get:(ctx,key)=>ctx[key]??noop});
class Base{
  constructor(d){Object.assign(this,{d,t:0,parried:false,done:false,hits:0});}
  settleTarget(){}
  targetChest(v){return v.set(this.d.target.x,1.29,0);}
  parryBurst(){this.parries=(this.parries??0)+1;}
  landSuperHit(hp,dir){if(this.shield)return;if(this.buffer){this.parried=true;this.done=true;this.parryBurst();return;}this.hits++;this.d.target.hp=hp-30;this.d.target.hitDir=dir;}
}
const superMoveRegistry={};
const {ComplaintEscalation,time}=new Function('ou','x','E','T','w','D','C','O','Xt','V','F','I','et','B','superMoveRegistry',source+'\nreturn {ComplaintEscalation,time:COMPLAINT_CASE};')(
  Base,three.Group,three.MeshStandardMaterial,three.BoxGeometry,three.SphereGeometry,three.CylinderGeometry,
  three.Mesh,three.Vector3,(_w,_h,fn)=>{fn(drawing);return new three.Texture();},()=>({}),(a,b)=>({...a,...b}),(_,p)=>p,noop,()=>({}),superMoveRegistry);
assert.equal(superMoveRegistry.hrushikesh,ComplaintEscalation);
for(const dir of [-1,1])for(const mode of ['hit','parry','buffered','cancel','shield','wall','wide'])test(dir+' '+mode,()=>{
  const lines=[],hands=new Set(),impact=[];
  const damage=['hit','wall','wide'].includes(mode);
  const hz=mode==='wide'?30:mode==='wall'?120:60;
  const range=mode==='wide'?5.5:1.22;
  const d={scene:new three.Scene(),caster:{facing:dir,x:(mode==='wall'?5.7:-range)*dir,char:{id:'student'}},
    target:{x:(mode==='wall'?6.4:range)*dir,hp:100,state:'frozen',char:{id:'rival'},update:noop},
    audio:{whoosh:noop,thud:noop},cam:{set:(a,b)=>assert.ok(Number.isFinite(a.x+b.y)),shake:noop},
    speech:(_,s)=>lines.push(s),fx:{hitSpark:v=>impact.push(v.clone())},
    casterRig:{reachGrip:(side,v,w)=>{assert.ok(w>0&&w<=1&&v.toArray().every(Number.isFinite));hands.add(side);}}};
  const m=new ComplaintEscalation(d);
  let pages=new Set(),sawFaculty=false,handoff=false,parryWindow;
  m.buffer=mode==='buffered';
  m.shield=mode==='shield';
  for(let i=0;i<9*hz&&!m.done;i++){
    if(mode==='cancel'&&m.t>=2.2)break;
    if(m.parryOpen()){parryWindow??=m.t;if(mode==='parry')m.parried=true;}
    m.step(1/hz);m.afterVisuals();
    if(m.report.visible){pages.add(m.page);assert.equal(m.sheet.material,m.paperMats[m.page]);}
    if(m.teacher.visible&&m.t>fOpen())sawFaculty=true;
    if(m.t>=time.pass&&m.report.visible){
      const palm=m.fileElbow.localToWorld(new three.Vector3(0,-.272,.025));
      const corner=m.report.localToWorld(new three.Vector3(dir*.16,-.14,0));
      assert.ok(palm.distanceTo(corner)<.002,'lost grip at '+m.t);
      handoff||=m.t<time.release;
    }
    if(m.t<time.hit)assert.equal(d.target.hp,100);
  }
  function fOpen(){return time.entrance;}
  assert.equal(pages.size,mode==='cancel'?2:damage?4:3);
  assert.equal(hands.size,2);
  assert.deepEqual(lines.slice(0,2),["Ma’am, I have a complaint.","Fine. I’ll ask the HOD."]);
  if(mode!=='cancel'){
    assert.ok(sawFaculty&&handoff&&m.done&&parryWindow>=time.parry);
    assert.match(lines[2],/Principal/);
  }
  assert.equal(impact.length,damage?1:0);
  if(damage){
    assert.equal(m.hits,1);assert.equal(d.target.hp,70);assert.equal(d.target.hitDir,dir);assert.equal(m.t,8);
    assert.ok(Math.abs(impact[0].x-d.target.x)<.15 && Math.abs(impact[0].z)<.15 && Math.abs(impact[0].y-1.83)<.12,JSON.stringify(impact));
    assert.equal(lines.at(-1),'Case closed.');
  }else{
    assert.equal(m.hits,0);assert.equal(d.target.hp,100);
    if(mode!=='cancel'&&mode!=='shield')assert.equal(m.parries,1);
  }
  let freed=0;
  for(const x of [...m.geometries,...m.materials,...m.papers])x.addEventListener('dispose',()=>freed++);
  m.dispose();assert.equal(d.scene.children.length,0);
  assert.equal(freed,m.geometries.length+m.materials.length+m.papers.length);
});

