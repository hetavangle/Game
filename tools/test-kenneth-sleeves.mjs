import {readModel} from './read-model.mjs';
import assert from 'node:assert/strict';

async function probe(file){
  const g=await readModel(new URL(file,import.meta.url));
  const m=g.listMeshes()[0].listPrimitives()[0];
  const read=a=>{
    const n=a.getElementSize(),data=a.getArray();
    return {length:a.getCount(),at:(i,k=0)=>data[i*n+k]};
  };
  const pos=read(m.getAttribute('POSITION')), ids=read(m.getAttribute('JOINTS_0')), weights=read(m.getAttribute('WEIGHTS_0')), index=read(m.getIndices());
  const names=g.listSkins()[0].listJoints().map(j=>j.getName());
  const base=Array.from({length:pos.length},(_,i)=>[0,1,2].map(j=>pos.at(i,j)));
  let spill=0, maxSpill=0, checked=0;
  const posed=base.map(([x,y,z],i)=>{
    if(Math.abs(x)<.32)return [x,y,z];
    checked++;
    let dx=0,dy=0,pull=0;
    for(let k=0;k<4;k++){
      const w=weights.at(i,k); if(!w)continue;
      const joint=names[ids.at(i,k)], arm=/Shoulder|Arm|Hand/.test(joint);
      if(!arm)pull+=w;
      const s=x<0?-1:1, ang=arm?s*1.36:0, pivot=s*.205, ax=x-pivot, ay=y-1.49;
      dx+=(pivot+ax*Math.cos(ang)-ay*Math.sin(ang))*w;
      dy+=(1.49+ax*Math.sin(ang)+ay*Math.cos(ang))*w;
    }
    if(pull>.02)spill++;
    maxSpill=Math.max(maxSpill,pull);
    return [dx,dy,z];
  });
  const distortion=[];
  const length=(arr,a,b)=>Math.hypot(...arr[a].map((v,k)=>v-arr[b][k]));
  for(let i=0;i<index.length;i+=3){
    const tri=[index.at(i),index.at(i+1),index.at(i+2)];
    if(tri.some(j=>Math.abs(base[j][0])<.32))continue;
    for(let e=0;e<3;e++){
      const a=tri[e],b=tri[(e+1)%3],rest=length(base,a,b);
      if(rest>=.002)distortion.push(length(posed,a,b)/rest);
    }
  }
  distortion.sort((a,b)=>a-b);
  return {vertices:pos.length,clips:g.listAnimations().length,checked,spill,maxSpill,p99:distortion[Math.floor(distortion.length*.99)]};
}
const prior=await probe('../characters/kenneth/kenneth.glb'), latest=await probe('../public/models/kenneth.glb');
// Draco may split an otherwise identical vertex at an attribute seam.
assert(Math.abs(latest.vertices-prior.vertices)<=Math.max(2,prior.vertices*.001));
assert.equal(latest.clips,26);
assert(prior.spill>100 && latest.checked>1000);
assert.equal(latest.spill,0);
assert(latest.maxSpill<1e-6&&latest.p99<prior.p99*.9);
console.log(JSON.stringify({character:'Kenneth',prior,latest}));

{
const prior=await probe('../characters/abhishek/abhishek.glb'), latest=await probe('../public/models/abhishek.glb');
// Draco may split an otherwise identical vertex at an attribute seam.
assert(Math.abs(latest.vertices-prior.vertices)<=Math.max(2,prior.vertices*.001));
assert.equal(latest.clips,26);
assert(prior.spill>100 && latest.checked>1000);
assert.equal(latest.spill,0);
assert(latest.maxSpill<1e-6&&latest.p99<prior.p99*.9);
console.log(JSON.stringify({character:'Abhishek',prior,latest}));

}
