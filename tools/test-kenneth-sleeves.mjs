import fs from 'node:fs';
import assert from 'node:assert/strict';

function probe(file){
  const b=fs.readFileSync(new URL(file,import.meta.url)), bytes=b.readUInt32LE(12);
  const g=JSON.parse(b.subarray(20,20+bytes)),bin=b.subarray(bytes+28);
  const m=g.meshes[0].primitives[0];
  const read=id=>{
    const a=g.accessors[id], v=g.bufferViews[a.bufferView];
    const size={5121:1,5123:2,5125:4,5126:4}[a.componentType], n={SCALAR:1,VEC3:3,VEC4:4}[a.type];
    const offset=(a.byteOffset||0)+(v.byteOffset||0), stride=v.byteStride||size*n;
    const method={5121:'readUInt8',5123:'readUInt16LE',5125:'readUInt32LE',5126:'readFloatLE'}[a.componentType];
    return {length:a.count,at:(i,k=0)=>bin[method](offset+i*stride+k*size)};
  };
  const pos=read(m.attributes.POSITION), ids=read(m.attributes.JOINTS_0), weights=read(m.attributes.WEIGHTS_0),index=read(m.indices);
  const base=Array.from({length:pos.length},(_,i)=>[0,1,2].map(j=>pos.at(i,j)));
  let spill=0, maxSpill=0, checked=0;
  const posed=base.map(([x,y,z],i)=>{
    if(Math.abs(x)<.32)return [x,y,z];
    checked++;
    const names=g.skins[0].joints.map(j=>g.nodes[j].name);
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
  return {vertices:pos.length,clips:g.animations.length,checked,spill,maxSpill,p99:distortion[Math.floor(distortion.length*.99)]};
}
const prior=probe('../characters/kenneth/kenneth.glb'), latest=probe('../public/models/kenneth.glb');
assert.equal(latest.vertices,prior.vertices);
assert.equal(latest.clips,26);
assert(prior.spill>100 && latest.checked>1000);
assert.equal(latest.spill,0);
assert(latest.maxSpill<1e-6&&latest.p99<prior.p99*.9);
console.log(JSON.stringify({character:'Kenneth',prior,latest}));

{
const prior=probe('../characters/abhishek/abhishek.glb'), latest=probe('../public/models/abhishek.glb');
assert.equal(latest.vertices,prior.vertices);
assert.equal(latest.clips,26);
assert(prior.spill>100 && latest.checked>1000);
assert.equal(latest.spill,0);
assert(latest.maxSpill<1e-6&&latest.p99<prior.p99*.9);
console.log(JSON.stringify({character:'Abhishek',prior,latest}));

}
