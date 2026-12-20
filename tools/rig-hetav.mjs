import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const work=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(work,'characters','hetav');
function load(p){
 const b=fs.readFileSync(p),n=b.readUInt32LE(12);
 if(b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(n+24)!==0x004e4942)throw Error('Invalid GLB: '+p);
 return {g:JSON.parse(b.subarray(20,n+20)),bin:b.subarray(n+28,n+28+b.readUInt32LE(n+20))};
}
const {g,bin}=load(process.argv[2]||path.join(dir,'static-clean.glb'));
const donor=load(path.join(work,'public/models/deepam_schoolboy.glb')).g;
const meshNode=g.nodes.findIndex(n=>n.mesh!==undefined);
if(meshNode<0||g.skins?.length)throw Error('Expected a static target');
const mn=g.nodes[meshNode];
if(mn.matrix||mn.translation||mn.rotation||mn.scale)throw Error('Prepared mesh transform must be baked');
mn.name='HetavMesh';
const canonical=(n='')=>n.replace(/^mixamorig[:-]?/i,'');
const I=[0,0,0,1],inv=([x,y,z,w])=>[-x,-y,-z,w];
const mul=([a,b,c,d],[x,y,z,w])=>[d*x+a*w+b*z-c*y,d*y-a*z+b*w+c*x,d*z+a*y-b*x+c*w,d*w-a*x-b*y-c*z];
const norm=(q)=>{const n=Math.hypot(...q);return q.map(x=>x/n)};
const turn=(q,v)=>mul(mul(q,[...v,0]),inv(q)).slice(0,3);
const dp=Array(donor.nodes.length).fill(-1),dq=[];
donor.nodes.forEach((n,i)=>(n.children||[]).forEach(j=>{dp[j]=i}));
function rest(i){return i<0?I:dq[i]??(dq[i]=norm(mul(rest(dp[i]),donor.nodes[i].rotation||I)))}
function bufferPositions(p){
 const a=g.accessors[p.attributes.POSITION],v=g.bufferViews[a.bufferView];
 if(a.componentType!==5126||a.type!=='VEC3'||v.buffer!==0||a.sparse)throw Error('Expected floats from Blender');
 return {a,v,off:(a.byteOffset||0)+(v.byteOffset||0),stride:v.byteStride||12};
}
const mesh=g.meshes[mn.mesh];
const size=mesh.primitives.map(bufferPositions).reduce((acc,{a})=>[
 Math.max(acc[0],Math.abs(a.max[0]),Math.abs(a.min[0])),Math.max(acc[1],a.max[1]),Math.max(acc[2],Math.abs(a.max[2]),Math.abs(a.min[2]))
],[0,0,0]);
if(size[0]<.4||size[1]<1||size[2]<.08)throw Error('Unexpected character proportions');
const scales=[size[0]/.8,size[1]/1.9,size[2]/.197];
const spec=[
 ['Hips','',[0,.94,-.023]],['Spine','Hips',[0,1.06,-.021]],['Spine1','Spine',[0,1.21,-.024]],
 ['Spine2','Spine1',[0,1.36,-.024]],['Neck','Spine2',[0,1.515,-.025]],['Head','Neck',[0,1.635,-.012]]
];
for(const [s,sgn] of [['Left',1],['Right',-1]]){
 spec.push([s+'Shoulder','Spine2',[sgn*.086,1.484,-.05]],[s+'Arm',s+'Shoulder',[sgn*.188,1.492,-.055]],
  [s+'ForeArm',s+'Arm',[sgn*.424,1.496,-.054]],[s+'Hand',s+'ForeArm',[sgn*.671,1.496,-.06]],
  [s+'UpLeg','Hips',[sgn*.106,.93,-.019]],[s+'Leg',s+'UpLeg',[sgn*.116,.52,-.014]],
  [s+'Foot',s+'Leg',[sgn*.118,.112,-.032]],[s+'ToeBase',s+'Foot',[sgn*.126,.046,.097]]);
}
const byName=new Map(donor.skins[0].joints.map(i=>[canonical(donor.nodes[i].name),i]));
// Use the donor’s bind axes (not its geometry). Match the actual signed left axis.
const lr=byName.get('LeftArm'), rr=byName.get('RightArm');
if((donor.nodes[lr].translation?.[1]||0)<0&&(donor.nodes[rr].translation?.[1]||0)>0){
 // Local left/right axes differ between imports; world side is checked below instead.
}
const dpos=[];
const worldPos=i=>{
 if(i<0)return [0,0,0];
 if(dpos[i])return dpos[i];
 const p=worldPos(dp[i]),t=turn(rest(dp[i]),donor.nodes[i].translation||[0,0,0]);
 return (dpos[i]=p.map((a,k)=>a+t[k]));
};
const leftSide=Math.sign(worldPos(byName.get('LeftHand'))[0]-worldPos(byName.get('RightHand'))[0])||1;
const joints=[],m=new Map(),bind=Buffer.alloc(spec.length*64);
for(const [i,[name,parent,point]] of spec.entries()){
 const d=byName.get(name);
 if(d===undefined)throw Error('The donor is missing '+name);
 const world=point.map((x,k)=>x*scales[k]*(k===0?leftSide:1)),q=rest(d),p=m.get(parent);
 const local=p?turn(inv(p.q),world.map((x,k)=>x-p.world[k])):world;
 const id=g.nodes.push({name,translation:local,rotation:p?norm(mul(inv(p.q),q)):q})-1;
 if(p)(g.nodes[p.id].children??=[]).push(id);
 m.set(name,{i,id,q,world});
 joints.push(id);
 const qi=inv(q);
 const matrix=[...turn(qi,[1,0,0]),0,...turn(qi,[0,1,0]),0,...turn(qi,[0,0,1]),0,...turn(qi,world.map(x=>-x)),1];
 matrix.forEach((x,k)=>bind.writeFloatLE(x,(i*16+k)*4));
}
g.scenes[g.scene||0].nodes.push(joints[0]);
const blobs=[bin];let total=bin.length;
function append(data,type,count,componentType,target){
 const pad=(4-total%4)%4;if(pad){blobs.push(Buffer.alloc(pad));total+=pad}
 const bufferView=g.bufferViews.push({buffer:0,byteOffset:total,byteLength:data.length,...(target?{target}:{})})-1;
 blobs.push(data);total+=data.length;
 return g.accessors.push({bufferView,type,count,componentType})-1;
}
mn.skin=0;
g.skins=[{name:'Hetav humanoid skin',skeleton:joints[0],joints,inverseBindMatrices:append(bind,'MAT4',joints.length,5126)}];
const mix=(v,i,w)=>{if(w>0)v.set(i,(v.get(i)||0)+w)};
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function chain(w,list,x,amount){
 let tail=1;
 for(let i=1;i<list.length;i++){
  const [a,b]=list[i].slice(1),blend=smooth(a,b,x);
  mix(w,m.get(list[i-1][0]).i,amount*Math.max(0,tail-blend));tail=blend;
 }
 mix(w,m.get(list.at(-1)[0]).i,amount*tail);
}
const counts=Array(joints.length).fill(0);
const sleeveFit=process.argv.includes('--tpose-sleeves')||process.argv.includes('--kenneth-fit');
const trouserFit=process.argv.includes('--dwayne-lower-body');
const gussetLift=(x,y)=>(1-smooth(.026,.108,Math.abs(x)))*smooth(.44,.575,y)*(1-smooth(.59,.84,y))*.111;
for(const p of mesh.primitives){
 const {a,off,stride}=bufferPositions(p), ids=Buffer.alloc(a.count*4), weights=Buffer.alloc(a.count*16);
 const shoeColor=trouserFit?Buffer.alloc(a.count*12):null;
 const na=trouserFit&&p.attributes.NORMAL!==undefined?g.accessors[p.attributes.NORMAL]:null;
 const nv=na?g.bufferViews[na.bufferView]:null;
 for(let i=0;i<a.count;i++){
  const x=bin.readFloatLE(off+i*stride)/scales[0]*leftSide,y=bin.readFloatLE(off+i*stride+4)/scales[1],z=bin.readFloatLE(off+i*stride+8)/scales[2];
  const ax=Math.abs(x),side=x>=0?'Left':'Right',w=new Map();
  if(trouserFit){
   // Soften the low center seam without moving the legs, feet, or shirt.
   const lift=gussetLift(x,y);
   if(lift>0){
    bin.writeFloatLE((y+lift)*scales[1],off+i*stride+4);
    if(na&&na.componentType===5126&&nv.buffer===0){
     const no=(na.byteOffset||0)+(nv.byteOffset||0)+(nv.byteStride||12)*i;
     const eps=.0007, dy=(gussetLift(x,y+eps)-gussetLift(x,y-eps))/(2*eps);
     const dx=(gussetLift(x+eps,y)-gussetLift(x-eps,y))/(2*eps)*scales[1]/scales[0]*leftSide;
     const nx=bin.readFloatLE(no),ny=bin.readFloatLE(no+4),nz=bin.readFloatLE(no+8);
     const n1=ny/Math.max(.40,1+dy),n0=nx-dx*n1, nlen=Math.hypot(n0,n1,nz);
     if(nlen>1e-5){bin.writeFloatLE(n0/nlen,no);bin.writeFloatLE(n1/nlen,no+4);bin.writeFloatLE(nz/nlen,no+8);}
    }
   }
   // Cool whites back to a matte, light warm neutral; preserve everything above the shoes.
   const shoe=1-smooth(.086,.147,y);
   [1-.35*shoe,1-.40*shoe,1-.46*shoe].forEach((v,k)=>shoeColor.writeFloatLE(v,i*12+k*4));
  }
  // This model has a raised jacket seam. Beyond the armpit, sleeve
  // vertices belong to the arm even when the fabric sits high in rest pose.
  const torsoGradient=smooth(.145,.268,ax)*smooth(1.24,1.40,y)*(1-smooth(1.545,1.61,y));
  const actualSleeve=smooth(.226,.285,ax)*smooth(1.28,1.38,y);
  const arms=1-(1-torsoGradient)*(1-actualSleeve);
  const oldLegs=(1-arms)*(1-smooth(.87,1.03,y));
  const centerCloth=trouserFit?smooth(.455,.60,y)*(1-smooth(.034,.142,ax)):0;
  const legs=oldLegs*(1-centerCloth*.98);
  const torso=Math.max(0,1-arms-legs);
  if(torso>0){
   // Keep Neck/Head weights inside the neck column below y=1.62 so shoulders never warp when the head turns.
   const neckColumn=1-(1-smooth(.145,.088,ax))*(1-smooth(1.615,1.648,y));
   const baseTorso=new Map();
   chain(baseTorso,[['Hips'],['Spine',.98,1.14],['Spine1',1.13,1.27],['Spine2',1.26,1.41],['Neck',1.45,1.56],['Head',1.53,1.64]],y,torso);
   const spine2Idx=m.get('Spine2').i,neckIdx=m.get('Neck').i,headIdx=m.get('Head').i;
   for(const [ji,val] of baseTorso){
    if(ji===neckIdx||ji===headIdx){
     mix(w,ji,val*neckColumn);
     const spill=val*(1-neckColumn);
     if(spill>0){
      const shBlend=smooth(.11,.20,ax);
      mix(w,spine2Idx,spill*(1-shBlend));
      mix(w,m.get(side+'Shoulder').i,spill*shBlend);
     }
    }else mix(w,ji,val);
   }
  }
  if(arms>0) chain(w,[[side+'Shoulder'],[side+'Arm',.145,.235],[side+'ForeArm',.365,.482],[side+'Hand',.618,.713]],ax,arms);
  if(legs>0){
   const toe=(1-smooth(.063,.15,y))*smooth(.035,.145,z);
   const weightSide=(s,amount)=>{
    mix(w,m.get(s+'ToeBase').i,amount*toe);
    chain(w,[[s+'Foot'],[s+'Leg',.12,.255],[s+'UpLeg',.438,.606]],y,amount*(1-toe));
   };
   const left=smooth(-.040,.040,x);
   weightSide('Left',legs*left);weightSide('Right',legs*(1-left));
  }
  const ordered=[...w].sort((a,b)=>b[1]-a[1]).slice(0,4);
  let sum=ordered.reduce((n,j)=>n+j[1],0);
  if(!Number.isFinite(sum)||sum<.0001)throw Error('Unweighted vertex '+i);
  ordered.forEach(([j,v],k)=>{ids[i*4+k]=j;weights.writeFloatLE(v/sum,(i*4+k)*4);counts[j]++});
 }
 p.attributes.JOINTS_0=append(ids,'VEC4',a.count,5121,34962);
 p.attributes.WEIGHTS_0=append(weights,'VEC4',a.count,5126,34962);
 if(shoeColor){
  if(p.attributes.COLOR_0!==undefined)throw Error('Dwayne already has per-vertex color');
  p.attributes.COLOR_0=append(shoeColor,'VEC3',a.count,5126,34962);
 }
}
if(counts.some((n,i)=>n<5 && !spec[i][0].endsWith('ToeBase')))throw Error('A required bone has no weighted geometry: '+JSON.stringify(counts));
g.buffers[0].byteLength=total;
const j=Buffer.from(JSON.stringify(g)),jp=Buffer.alloc((4-j.length%4)%4,0x20),bp=Buffer.alloc((4-total%4)%4);
const h=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);
h.writeUInt32LE(0x46546c67,0);h.writeUInt32LE(2,4);h.writeUInt32LE(28+j.length+jp.length+total+bp.length,8);
jh.writeUInt32LE(j.length+jp.length,0);jh.writeUInt32LE(0x4e4f534a,4);
bh.writeUInt32LE(total+bp.length,0);bh.writeUInt32LE(0x004e4942,4);
const out=process.argv[3]||path.join(dir,'hetav-bind.glb');
fs.writeFileSync(out,Buffer.concat([h,jh,j,jp,bh,...blobs,bp]));
console.log(JSON.stringify({out,leftSide,bones:joints.length,weights:counts,scales,bytes:fs.statSync(out).size}));
