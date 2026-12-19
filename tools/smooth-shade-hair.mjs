import fs from 'node:fs';
import assert from 'node:assert/strict';

// Weld only for the smoothing calculation; keep the original UV seams,
// skinning data, triangle indices, textures, and animation tracks.
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function shadeHair(input,output){
 const b=fs.readFileSync(input),length=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+length)),bin=Buffer.from(b.subarray(28+length));
 const p=g.meshes[0].primitives[0];
 function stream(i){
  const a=g.accessors[i], v=g.bufferViews[a.bufferView], sizes={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
  const stride=v.byteStride||sizes[a.type]*({5121:1,5123:2,5125:4,5126:4}[a.componentType]);
  const off=(v.byteOffset||0)+(a.byteOffset||0);
  const read={5121:'readUInt8',5123:'readUInt16LE',5125:'readUInt32LE',5126:'readFloatLE'}[a.componentType];
  return {a,n:sizes[a.type],get:(i,j=0)=>bin[read](off+i*stride+j*4),set:(i,j,x)=>bin.writeFloatLE(x,off+i*stride+j*4)};
 }
 const pos=stream(p.attributes.POSITION), normal=stream(p.attributes.NORMAL),ix=stream(p.indices);
 const tangent=p.attributes.TANGENT===undefined?null:stream(p.attributes.TANGENT);
 const vertices=Array.from({length:pos.a.count},(_,i)=>[pos.get(i,0),pos.get(i,1),pos.get(i,2)]);
 const weights=vertices.map(([x,y,z])=>{
  const crown=smooth(1.749,1.795,y);
  const back=smooth(.023,.080,-z)*smooth(1.698,1.763,y);
  return Math.max(crown,back)*(1-smooth(.114,.133,Math.abs(x)));
 });
 const neighbors=Array.from({length:vertices.length},()=>new Set());
 const weld=new Map(), group=[];
 for(let i=0;i<vertices.length;i++){
  const key=vertices[i].map(v=>Math.round(v*1e5)).join(',');
  let slot=weld.get(key);
  if(!slot){slot=[];weld.set(key,slot)}
  slot.push(i);group[i]=slot;
 }
 for(let i=0;i<ix.a.count;i+=3){
  const face=[ix.get(i),ix.get(i+1),ix.get(i+2)];
  for(let j=0;j<3;j++)for(const k of [1,2])neighbors[face[j]].add(face[(j+k)%3]);
 }
 const near=neighbors.map((n,i)=>weights[i]>0?[...new Set(group[i].flatMap(j=>[...neighbors[j]]))]:[]);
 let current=vertices;
 for(let pass=0;pass<7;pass++){
  const prev=current;
  current=prev.map((p,i)=>{
   const w=weights[i], n=near[i];if(w<.002||!n.length)return p;
   const avg=[0,0,0];
   for(const j of n)for(let k=0;k<3;k++)avg[k]+=prev[j][k]/n.length;
   return p.map((v,k)=>v+(avg[k]-v)*w*.44);
  });
 }
 const norms=Array.from({length:normal.a.count},(_,i)=>[normal.get(i),normal.get(i,1),normal.get(i,2)]);
 let changed=0,largest=0;
 for(let i=0;i<vertices.length;i++){
  const w=weights[i],n=near[i];
  if(w<.002||!n.length)continue;
  const delta=current[i].map((v,k)=>v-vertices[i][k]), len=Math.hypot(...delta), ratio=Math.min(1,.006/Math.max(len,.0000001));
  largest=Math.max(largest,len*ratio);
  for(let k=0;k<3;k++)pos.set(i,k,vertices[i][k]+delta[k]*ratio);
  let newN=norms[i].map(x=>x*(1-.54*w));
  for(const j of n)for(let k=0;k<3;k++)newN[k]+=norms[j][k]*.54*w/n.length;
  const length=Math.hypot(...newN);
  if(length>.1){
   newN=newN.map(x=>x/length);
   for(let k=0;k<3;k++)normal.set(i,k,newN[k]);
   if(tangent){
    const t=[tangent.get(i),tangent.get(i,1),tangent.get(i,2)],dot=t.reduce((v,x,k)=>v+x*newN[k],0);
    const tx=t.map((x,k)=>x-dot*newN[k]),tn=Math.hypot(...tx);
    if(tn>.1)for(let k=0;k<3;k++)tangent.set(i,k,tx[k]/tn);
   }
  }
  changed++;
 }
 for(let k=0;k<3;k++){
  let min=Infinity,max=-Infinity;
  for(let i=0;i<pos.a.count;i++){const v=pos.get(i,k);min=Math.min(v,min);max=Math.max(v,max)}
  pos.a.min[k]=min;pos.a.max[k]=max;
 }
 assert(changed>750&&largest<=.00600001);
 const json=Buffer.from(JSON.stringify(g)), padding=Buffer.alloc((4-json.length%4)%4,0x20),head=Buffer.alloc(28);
 head.writeUInt32LE(0x46546c67,0);head.writeUInt32LE(2,4);head.writeUInt32LE(28+json.length+padding.length+bin.length,8);
 head.writeUInt32LE(json.length+padding.length,12);head.writeUInt32LE(0x4e4f534a,16);
 head.writeUInt32LE(bin.length,20);head.writeUInt32LE(0x004e4942,24);
 fs.writeFileSync(output,Buffer.concat([head.subarray(0,20),json,padding,head.subarray(20),bin]));
 console.log(JSON.stringify({output,changed,largest,textures:g.images.length,joints:g.skins[0].joints.length,animations:g.animations.length}));
}
const root=new URL('../characters/shade/',import.meta.url);
for(const mobile of ['','-mobile'])shadeHair(new URL('shade-eclipse'+mobile+'.glb',root),new URL('shade-eclipse-hair'+mobile+'.glb',root));
