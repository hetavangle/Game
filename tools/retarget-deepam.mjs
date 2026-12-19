// Builds a new GLB from the untouched Meshy mesh and local donor animation tracks.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const room=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const args=process.argv.slice(2);
const targetPath=args[0] || path.join(room,'meshy-model-20261219-1328.glb');
const modelDir=path.join(room,'src-rebuild/public/models');
const out=args[1] || path.join(room,'src-rebuild/characters/deepam_schoolboy/deepam_schoolboy.glb');
const load=file=>{
 const b=fs.readFileSync(file);
 if(b.readUInt32LE(0)!==0x46546c67 || b.readUInt32LE(4)!==2 || b.readUInt32LE(8)!==b.length) throw Error('Invalid GLB: '+file);
 const n=b.readUInt32LE(12);
 if(b.readUInt32LE(16)!==0x4e4f534a || b.readUInt32LE(n+24)!==0x004e4942) throw Error('Expected JSON and BIN chunks');
 return {json:JSON.parse(b.subarray(20,n+20)),bin:b.subarray(n+28,n+28+b.readUInt32LE(n+20))};
};
const components={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
const types={5120:[1,'readInt8',127],5121:[1,'readUInt8',255],5122:[2,'readInt16LE',32767],5123:[2,'readUInt16LE',65535],5125:[4,'readUInt32LE',4294967295],5126:[4,'readFloatLE',1]};
function read({json,bin},i){
 const a=json.accessors[i],v=json.bufferViews[a.bufferView];
 if(a.sparse || !v || v.buffer!==0 || !components[a.type] || !types[a.componentType]) throw Error('Unsupported animation accessor '+i);
 const [size,m,div]=types[a.componentType], len=components[a.type], stride=v.byteStride||size*len, off=(v.byteOffset||0)+(a.byteOffset||0);
 if(a.count<1 || off+stride*(a.count-1)+size*len>bin.length) throw Error('Out-of-bounds animation accessor '+i);
 return Array.from({length:a.count},(_,j)=>Array.from({length:len},(_,k)=>{
  const x=bin[m](off+j*stride+k*size); return a.normalized?Math.max(-1,x/div):x;
 }));
}
const I=[0,0,0,1], Z=[0,0,0];
const norm=(q)=>{const n=Math.hypot(...q);if(!Number.isFinite(n)||n<1e-8)throw Error('Invalid rotation');return q.map(x=>x/n)};
const inverse=([x,y,z,w])=>[-x,-y,-z,w];
function mul([a,b,c,d],[x,y,z,w]){return [d*x+a*w+b*z-c*y,d*y-a*z+b*w+c*x,d*z+a*y-b*x+c*w,d*w-a*x-b*y-c*z]}
const rotate=(q,v)=>mul(mul(q,[...v,0]),inverse(q)).slice(0,3);
const clean=n=>(n||'').replace(/^mixamorig[:-]?/i,'').replace(/_\d+$/,'');
function rest({json}){
 const p=Array(json.nodes.length).fill(-1), world=[], pos=[];
 json.nodes.forEach((n,i)=>(n.children||[]).forEach(j=>{if(p[j]!==-1)throw Error('Multiple node parents');p[j]=i}));
 function at(i){
  if(i===-1)return [I,Z];
  if(world[i])return [world[i],pos[i]];
  const n=json.nodes[i], [pr,pt]=at(p[i]);
  if(n.matrix || (n.scale||[1,1,1]).some(s=>Math.abs(s-1)>0.001)) throw Error('Unexpected transform for mapped node '+n.name);
  world[i]=norm(mul(pr,n.rotation||I));
  pos[i]=rotate(pr,n.translation||Z).map((x,k)=>x+pt[k]);
  return [world[i],pos[i]];
 }
 const jointMap=new Map();
 for(const i of json.skins[0].joints){const name=clean(json.nodes[i].name);if(jointMap.has(name))throw Error('Duplicate bone '+name);jointMap.set(name,i);at(i)}
 return {p,at,jointMap};
}
const dst=load(targetPath),A=load(path.join(modelDir,'ravi.glb')),B=load(path.join(modelDir,'amitabh.glb'));
const dr=rest(dst);
const core=['Hips','Spine','Spine1','Spine2','Neck','Head',...['Left','Right'].flatMap(s=>['Shoulder','Arm','ForeArm','Hand','UpLeg','Leg','Foot','ToeBase'].map(x=>s+x))];
for(const name of core)if(!dr.jointMap.has(name)) throw Error('Missing target bone '+name);
for(const i of dst.json.skins[0].joints) dst.json.nodes[i].name=clean(dst.json.nodes[i].name);
const blobs=[dst.bin];let size=dst.bin.length;
function add(values,type,compact=false){
 const dims=components[type], w=compact?2:4;
 const pad=(4-size%4)%4;if(pad){blobs.push(Buffer.alloc(pad));size+=pad}
 const b=Buffer.alloc(values.length*dims*w);
 const lo=Array(dims).fill(Infinity),hi=Array(dims).fill(-Infinity);
 values.forEach((v,i)=>v.forEach((x,j)=>{
  if(!Number.isFinite(x))throw Error('Non-finite animation sample');
  lo[j]=Math.min(lo[j],x);hi[j]=Math.max(hi[j],x);
  if(compact)b.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(x*32767))),(i*dims+j)*w);
  else b.writeFloatLE(x,(i*dims+j)*w);
 }));
 const vi=dst.json.bufferViews.push({buffer:0,byteOffset:size,byteLength:b.length})-1;
 blobs.push(b);size+=b.length;
 return dst.json.accessors.push({bufferView:vi,componentType:compact?5122:5126,count:values.length,type,
  ...(compact?{normalized:true}:type==='SCALAR'?{min:lo,max:hi}:{})})-1;
}
// Game targets call the source clip names. Use Ravi's base set and Amitabh's two additional attacks.
const plans=[[A,A.json.animations],[B,B.json.animations.filter(a=>['pushkick','g_bigupper'].includes(a.name))]];
const outAnims=[];
for(const [pack,animations] of plans){
 const sr=rest(pack), sh=sr.jointMap.get('Hips'), dh=dr.jointMap.get('Hips');
 const height=(r,i)=>Math.abs(r.at(i)[1][1]-(r.at(r.jointMap.get('LeftToeBase'))[1][1]+r.at(r.jointMap.get('RightToeBase'))[1][1])/2);
 const ratio=height(dr,dh)/height(sr,sh);
 if(!Number.isFinite(ratio)||ratio<0.3||ratio>3)throw Error('Unreasonable hip-height ratio '+ratio);
 const times=new Map();
 for(const anim of animations){
  const samplers=[], channels=[], rotated=new Set();let rootMotion=false;
  for(const ch of anim.channels){
   const sNode=ch.target.node,key=clean(pack.json.nodes[sNode].name),dNode=dr.jointMap.get(key),kind=ch.target.path;
   if(dNode===undefined || !core.includes(key) || !(kind==='rotation' || (kind==='translation'&&key==='Hips')))continue;
   const old=anim.samplers[ch.sampler],method=old.interpolation||'LINEAR';
   if(!['LINEAR','STEP'].includes(method))throw Error('Unexpected interpolation '+method);
   if(!times.has(old.input)){
    const time=read(pack,old.input);
    if(time.some((x,i)=>i>0&&x[0]<=time[i-1][0]))throw Error('Time sequence is not strictly increasing');
    times.set(old.input,add(time,'SCALAR'));
   }
   const base=read(pack,old.output);
   const qSp=sr.at(sr.p[sNode])[0],qTp=dr.at(dr.p[dNode])[0];
   const parentFrame=mul(inverse(qTp),qSp);
   let vals;
   if(kind==='rotation'){
    // Transfer rest-relative world rotation without replacing the target joint axes or bone lengths.
    const boneFrame=mul(inverse(sr.at(sNode)[0]),dr.at(dNode)[0]);
    let prev=null;
    vals=base.map(q=>{
     let v=norm(mul(mul(parentFrame,norm(q)),boneFrame));
     if(prev&&prev.reduce((sum,x,k)=>sum+x*v[k],0)<0)v=v.map(x=>-x);
     prev=v;return v;
    });
    rotated.add(key);
   }else{
    const refS=pack.json.nodes[sNode].translation||Z,refT=dst.json.nodes[dNode].translation||Z;
    vals=base.map(v=>rotate(parentFrame,v.map((x,k)=>x-refS[k])).map((x,k)=>refT[k]+ratio*x));
    rootMotion=true;
   }
   channels.push({sampler:samplers.length,target:{node:dNode,path:kind}});
   // Float32 animation outputs avoid relying on exporter-specific quantized-animation extensions.
   samplers.push({input:times.get(old.input),output:add(vals,kind==='rotation'?'VEC4':'VEC3'),interpolation:method});
  }
  if(core.some(j=>!rotated.has(j))||!rootMotion)throw Error('Incomplete donor animation '+anim.name);
  if(outAnims.some(x=>x.name===anim.name))throw Error('Duplicate clip '+anim.name);
  outAnims.push({name:anim.name,samplers,channels});
 }
}
dst.json.animations=outAnims;dst.json.buffers[0].byteLength=size;
const j=Buffer.from(JSON.stringify(dst.json)), jp=Buffer.alloc((4-j.length%4)%4,0x20), bp=Buffer.alloc((4-size%4)%4);
const h=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);
h.writeUInt32LE(0x46546c67,0);h.writeUInt32LE(2,4);h.writeUInt32LE(28+j.length+jp.length+size+bp.length,8);
jh.writeUInt32LE(j.length+jp.length,0);jh.writeUInt32LE(0x4e4f534a,4);
bh.writeUInt32LE(size+bp.length,0);bh.writeUInt32LE(0x004e4942,4);
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,Buffer.concat([h,jh,j,jp,bh,...blobs,bp]));
const check=load(out);if(check.json.animations.length!==26 || check.json.skins[0].joints.length!==52)throw Error('Unexpected verification count');
console.log(JSON.stringify({out,bytes:fs.statSync(out).size,joints:52,clips:check.json.animations.map(a=>a.name)}));
