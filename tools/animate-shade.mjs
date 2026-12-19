/** Author Shade's motion directly against his Y-up bind skeleton, in metres and radians.
 * Each strike has wind-up, contact, follow-through and return poses. The game maps
 * its startup/active/recovery frames onto these keys. No donor strikes are sampled.
 */
import fs from 'node:fs'
import {xt as Vec,rt as Quat} from '../public/assets/three-JO4bes34.js'
import {shadeMoves} from './shade-moves.mjs'

const V=(...a)=>new Vec(...a), Q=()=>new Quat()
const axis=(v,a)=>Q().setFromAxisAngle(v,a)
const turn=(yaw=0,pitch=0,roll=0)=>axis(V(0,1,0),yaw).multiply(axis(V(1,0,0),pitch)).multiply(axis(V(0,0,1),roll))
const unit=v=>v.clone().normalize()
const sub=(a,b)=>a.clone().sub(b)
const swing=(a,b)=>Q().setFromUnitVectors(unit(a),unit(b))
// Right lead, weight over the rear foot, chin tucked. Wrists are relative to
// their own shoulders. The foot targets stay in floor space through the strike.
const ready={
  hip:[0,.821,-.046], waist:[.22,.02,0], chest:[.34,.145,.03], gaze:[.04,.13,0],
  r:[.036,.045,.357], l:[-.108,.168,.277],
  rf:[-.177,.104,.346,-.10,0], lf:[.164,.104,-.374,.76,0],
  rk:[-.5,0,1], lk:[.87,0,1], re:[-.48,-1,0], le:[.52,-1,0]
}
const coil={hip:[.04,.788,-.095],waist:[.14,.04,.04],chest:[.17,.29,.08],r:[.07,-.08,.206],l:[-.11,.14,.216]}
const slip={hip:[-.046,.797,.015],waist:[.47,.06,0],chest:[.97,.25,.17],r:[.09,.125,.207],l:[-.01,-.16,.249]}
const cover={hip:[0,.807,-.052],chest:[.39,.235,.02],r:[.073,.182,.24],l:[-.137,.16,.27],gaze:[.05,.22,0]}
const jab={hip:[-.036,.841,.045],waist:[.57,0,.04],chest:[1.07,.22,-.05],r:[.058,.086,.412],l:[-.06,.10,.246],re:[-.75,-.66,0]}
const cross={hip:[-.06,.826,.052],waist:[-.35,.06,.04],chest:[-.80,.29,.025],l:[-.088,.035,.409],r:[.092,.136,.218],le:[1,-.38,0],lf:[.202,.163,-.24,.19,.37]}
const rise={hip:[-.038,.92,.056],waist:[-.22,-.05,.02],chest:[-.55,-.14,.14],l:[-.105,.294,.273],r:[.07,.067,.238],le:[.04,-1,1],lf:[.20,.204,-.172,.20,.6]}
const chamber={hip:[.10,.89,-.087],waist:[.49,-.09,0],chest:[.55,-.10,-.08],rf:[-.15,.48,.245,.04,.73],rk:[-.03,1,1],r:[.061,.123,.21],l:[.137,-.129,.255]}
const kick={hip:[.105,.906,-.034],waist:[.7,-.14,.03],chest:[.26,-.38,-.14],rf:[-.084,1.113,.82,.05,-.57],rk:[-.12,1,0],r:[-.24,-.283,.033],l:[-.104,.083,.276],lf:[.164,.104,-.374,1.17,0]}
const rearChamber={hip:[-.12,.851,.128],waist:[-.34,0,0],chest:[-.44,-.12,.08],lf:[.281,.584,.313,-.21,.74],lk:[.65,1,.3],rf:[-.22,.105,.255,-.58,0]}
const crescent={hip:[-.129,.958,.163],waist:[-.89,-.13,.08],chest:[-.69,-.52,.28],lf:[.053,1.465,.891,-.55,-1.25],lk:[.85,1,.12],rf:[-.22,.106,.255,-1.14,0],l:[.295,-.204,.034],le:[.2,-1,-.7],r:[.06,.135,.239],gaze:[-.12,.01,.04]}
const low={hip:[-.024,.566,.04],waist:[.24,.11,0],chest:[.58,.49,.16],r:[.06,-.037,.26],l:[-.115,.131,.219],lk:[1,0,.43]}
const sweep={hip:[.02,.49,-.008],waist:[.84,.07,0],chest:[1.06,.42,-.45],rf:[-.054,.145,.881,.11,-.55],rk:[-.65,1,0],lk:[1,0,.12],r:[-.019,.168,.19],l:[.124,-.36,-.03]}
const elbow={hip:[-.02,.904,.149],waist:[.76,-.035,.04],chest:[1.31,.12,.11],r:[.179,.265,.183],re:[-.1,-.1,1],l:[-.08,.076,.22],lf:[.19,.207,-.13,.43,.65]}
const knee={hip:[-.076,1.043,.185],waist:[-.41,-.12,0],chest:[.47,-.213,.066],lf:[.024,.937,.344,-.13,.62],rf:[-.164,.285,-.09,0,.85],lk:[.08,0,1],rk:[-.38,0,1],r:[.125,.133,.249],l:[.09,-.319,.022],le:[.43,-1,-.78]}
const air={hip:[0,.865,0],waist:[.39,0,0],chest:[.49,.16,0],lf:[.25,.308,-.33,.48,.88],rf:[-.18,.436,.117,-.08,.77]}
const full=p=>({...ready,...p})
const strikes={
  jab:[{r:[.03,.05,.268],chest:[.49,.15,0]},jab,{...jab,r:[.11,.017,.31],chest:[.92,.28,0]}],
  cross:[slip,cross,{...cross,chest:[-1.02,.31,.145],l:[-.219,.105,.24]}],
  kick:[chamber,kick,{...chamber,rf:[-.18,.63,.36,.17,.17]}],
  uppercut:[{...slip,hip:[-.04,.7,.018],l:[-.02,-.267,.24]},rise,{...rise,chest:[-.74,-.2,.07],l:[-.18,.331,.11]}],
  roundhouse:[rearChamber,crescent,{...rearChamber,lf:[-.31,.965,.594,-.94,-.57],chest:[-1.18,-.24,.10]}],
  finisher:[{...rearChamber,lf:[.034,.49,.39,.05,.47]},
    {...rearChamber,hip:[-.096,.932,.182],waist:[-.837,-.13,0],chest:[-.5,-.42,.168],lf:[.047,1.044,1.059,0,-.36],lk:[.71,1,0],l:[.31,-.206,.061],le:[.19,-1,-.6]},rearChamber],
  lowJab:[low,{...low,hip:[-.047,.575,.137],chest:[1.08,.55,.17],r:[-.014,-.159,.38]},low],
  sweep:[{...low,rf:[-.438,.157,.252,-.69,0]},sweep,{...sweep,rf:[.152,.19,.694,.49,-.27]}],
  special1:[{...coil,hip:[0,.709,-.083],r:[.111,-.19,.161]},elbow,{...elbow,waist:[.98,.02,0],r:[.166,.288,.126],chest:[1.54,.29,.22]}],
  special2:[{...rearChamber,hip:[-.093,.725,.049],chest:[-.63,.364,.103]},knee,{...knee,hip:[-.057,.937,.132],lf:[.18,.66,.243,.06,.6],rf:[-.21,.146,.004,-.07,.22]}],
  airPunch:[{...air,r:[.073,.201,.167]}, {...air,chest:[1.095,.48,.13],r:[.07,-.175,.368],l:[-.13,.124,.21]},air],
  airKick:[{...air,lf:[.177,.465,.217,.12,.69]}, {...air,waist:[-.668,.055,0],chest:[-.513,-.21,.21],lf:[.14,.557,.824,-.09,.11],rf:[-.231,.37,-.456,.05,.94],l:[.282,-.216,.058],le:[.19,-1,-.6]},air],
  grab:[coil,{hip:[0,.812,.108],waist:[0,.05,0],chest:[0,.38,0],l:[-.107,.048,.39],r:[.107,.048,.39]},cover]
}
const clips={
  stance:[[0,{}],[.32,{hip:[-.019,.792,.005],chest:[.43,.17,.07],r:[.025,.115,.304]}],
    [.68,{hip:[.009,.84,-.066],chest:[.22,.11,-.03],r:[.067,.002,.331],l:[-.121,.16,.266]}],
    [1.10,{hip:[.013,.804,-.051],chest:[.26,.181,-.036],gaze:[-.057,.197,.04],r:[.059,.067,.285]}],[1.55,{}]],
  block:[[0,{}],[.21,cover],[.51,cover],[.74,{}]],
  crouch:[[0,low],[.46,{...low,hip:[0,.591,.032]}],[.92,low]],
  eclipse_break:[[0,{}],[.32,{hip:[0,.945,-.04],chest:[.19,0,0],r:[.069,.222,.144],l:[.043,-.37,.11],gaze:[-.15,.14,.02]}],
    [.63,{hip:[0,.953,-.06],chest:[.14,-.09,0],r:[.08,.229,.166],l:[.046,-.394,.069],gaze:[.09,-.07,0]}],
    [.94,coil],[1.17,{...low,chest:[.32,.65,.02],r:[-.063,-.24,-.212]}],
    [1.38,jab],[1.46,jab],[1.66,slip],[1.87,cross],[1.95,cross],[2.13,{...low,chest:[.852,.55,.223]}],
    [2.29,rearChamber],[2.48,crescent],[2.62,crescent],[2.81,rearChamber],[3,coil],[3.28,{}]]
}
for(const [id,[wind,hit,follow]] of Object.entries(strikes)){
  const {clip,end,contact}=shadeMoves[id]
  const base=id.startsWith('air')?air:['sweep','lowJab'].includes(id)?low:{}
  clips[clip]=[[0,base],[contact*.45,wind],[contact,hit],[contact+(end-contact)*.31,follow],[end,base]]
}
for(const [name,sign] of [['walk_fwd',1],['walk_back',-1]]){
  clips[name]=Array.from({length:17},(_,i)=>{
    const t=i*Math.PI/8
    const step=(f,a)=>[f[0],f[1]+.105*Math.max(0,Math.cos(a)),f[2]+sign*.152*Math.sin(a),f[3],.22*Math.max(0,Math.cos(a))]
    return [i*.045,{hip:[.031*Math.cos(t),.828+.033*Math.cos(2*t),-.033],rf:step(ready.rf,t),lf:step(ready.lf,t+Math.PI),
      chest:[.57-.14*Math.sin(t)*sign,.144,.04*Math.cos(t)],r:[.051,.052,.285-.05*Math.sin(t)*sign]}]
  })
}

function sample(keys,t){
  let i=1
  while(i<keys.length-1&&keys[i][0]<t)i++
  const a=full(keys[i-1][1]), b=full(keys[i][1])
  let u=(t-keys[i-1][0])/(keys[i][0]-keys[i-1][0])
  u=u*u*(3-2*u)
  return Object.fromEntries(Object.keys(a).map(k=>[k,a[k].map((x,i)=>x+(b[k][i]-x)*u)]))
}
function solve(j,p){
  const idx=Object.fromEntries(j.nodes.map((n,i)=>[n.name,i]))
  const xyz=n=>V(...j.nodes[idx[n]].translation)
  const local={},world={},points={Hips:V(...p.hip)}
  function bone(n,parent,q,absolute=false){
    const r=world[parent]??Q()
    if(parent)points[n]=xyz(n).applyQuaternion(r).add(points[parent])
    local[n]=absolute?r.clone().invert().multiply(q):q
    world[n]=r.clone().multiply(local[n])
  }
  // When the rear leg reaches full extension, lower the pelvis instead of
  // allowing a planted ankle to slide up off the floor.
  for(const [k,side] of [['r','Right'],['l','Left']]){
    const [x,y,z]=p[k+'f']
    if(y>.109)continue
    const offset=xyz(side+'UpLeg').applyQuaternion(turn(...p.waist))
    const dx=x-p.hip[0]-offset.x,dz=z-p.hip[2]-offset.z
    const span=xyz(side+'Leg').length()+xyz(side+'Foot').length()-.002
    p.hip[1]=Math.min(p.hip[1],y-offset.y+Math.sqrt(Math.max(.22,span*span-dx*dx-dz*dz)))
  }
  points.Hips.y=p.hip[1]
  bone('Hips',null,turn(...p.waist))
  const spine=world.Hips.clone().invert().multiply(turn(...p.chest))
  for(const [n,parent] of [['Spine','Hips'],['Spine1','Spine'],['Spine2','Spine1']])bone(n,parent,Q().slerp(spine,1/3))
  bone('Neck','Spine2',world.Spine2.clone().slerp(turn(...p.gaze),.45),true)
  bone('Head','Neck',turn(...p.gaze),true)

  function limb(parent,a,b,c,goal,pole,foot){
    const origin=xyz(a).applyQuaternion(world[parent]).add(points[parent])
    const to=foot?sub(goal,origin):goal
    const u=xyz(b),v=xyz(c),l=u.length(),m=v.length()
    const reach=Math.max(Math.abs(l-m)+.001,Math.min(to.length(),l+m-.00035))
    const d=unit(to),along=(l*l-m*m+reach*reach)/(2*reach)
    const bend=pole.addScaledVector(d,-pole.dot(d)).normalize()
    const upper=d.clone().multiplyScalar(along).addScaledVector(bend,Math.sqrt(Math.max(0,l*l-along*along)))
    const lower=d.clone().multiplyScalar(reach).sub(upper)
    // Bend in the pole plane. Keep arm twist distributed as the forearm folds.
    const qa=swing(u,upper)
    const elbowAxis=unit(upper)
    const ref=V(0,0,1).applyQuaternion(qa).projectOnPlane(elbowAxis).normalize()
    const wanted=bend.clone().multiplyScalar(foot?1:-1).projectOnPlane(elbowAxis).normalize()
    const twist=Math.atan2(ref.clone().cross(wanted).dot(elbowAxis),ref.dot(wanted))
    qa.premultiply(axis(elbowAxis,twist*(foot?.78:.5)))
    const qb=swing(v.clone().applyQuaternion(qa),lower).multiply(qa)
    bone(a,parent,qa,true);bone(b,a,qb,true)
    bone(c,b,foot||Q(),!!foot)
  }
  for(const [side,k] of [['Left','l'],['Right','r']]){
    bone(side+'Shoulder','Spine2',turn((k==='r'?1:-1)*Math.max(0,p[k][2]-.23)*.94))
    limb(side+'Shoulder',side+'Arm',side+'ForeArm',side+'Hand',V(...p[k]),V(...p[k+'e']))
    const [x,y,z,yaw,pitch]=p[k+'f']
    limb('Hips',side+'UpLeg',side+'Leg',side+'Foot',V(x,y,z),V(...p[k+'k']),turn(yaw,pitch))
    bone(side+'ToeBase',side+'Foot',turn(0,y<.25?-Math.max(0,pitch)*.74:0))
  }
  return {translation:p.hip,rotations:local}
}

function bake(variant){
  const dir=new URL('../characters/shade/',import.meta.url)
  const source=fs.readFileSync(new URL('shade'+variant+'.glb',dir))
  const n=source.readUInt32LE(12), j=JSON.parse(source.subarray(20,20+n)), data=source.subarray(n+28)
  // Retain the mesh, material and non-combat reaction tracks. Repack the used buffers.
  const saved=j.animations.filter(a=>['jump','hit','knockdown','getup','dance'].includes(a.name))
  const oldAccess=j.accessors, oldViews=j.bufferViews, parts=[], remap=new Map()
  j.accessors=[];j.bufferViews=[];j.animations=[]
  let length=0
  function view(bytes,meta={}){
    const pad=Buffer.alloc((-length)&3)
    parts.push(pad,bytes);length+=pad.length
    const i=j.bufferViews.push({...meta,buffer:0,byteOffset:length,byteLength:bytes.length})-1
    length+=bytes.length
    return i
  }
  function copyView(id){
    const v=oldViews[id],start=v.byteOffset||0
    return view(data.subarray(start,start+v.byteLength),v)
  }
  function copy(id){
    if(!remap.has(id)){
      const a=oldAccess[id]
      remap.set(id,j.accessors.push({...a,bufferView:copyView(a.bufferView)})-1)
    }
    return remap.get(id)
  }
  const prim=j.meshes[0].primitives[0]
  for(const k in prim.attributes)prim.attributes[k]=copy(prim.attributes[k])
  prim.indices=copy(prim.indices)
  j.skins[0].inverseBindMatrices=copy(j.skins[0].inverseBindMatrices)
  for(const i of j.images)i.bufferView=copyView(i.bufferView)
  for(const anim of saved)for(const s of anim.samplers){s.input=copy(s.input);s.output=copy(s.output)}
  function floats(values,type){
    const values32=new Float32Array(values.flat())
    if(!values32.every(Number.isFinite))throw Error('Invalid motion')
    const extra=type==='SCALAR'?{min:[0],max:[values32.at(-1)]}:{}
    return j.accessors.push({bufferView:view(Buffer.from(values32.buffer)),componentType:5126,type,count:values.length,...extra})-1
  }
  for(const [name,keys] of Object.entries(clips)){
    const times=[0]
    for(let i=1;i<keys.length;i++){
      const t0=keys[i-1][0],dt=keys[i][0]-t0,count=Math.max(5,Math.ceil(dt*48))
      for(let k=1;k<=count;k++)times.push(t0+dt*k/count)
    }
    const frames=times.map(t=>solve(j,sample(keys,t)))
    const input=floats(times,'SCALAR'),samplers=[],channels=[]
    function track(bone,path,values){
      const node=j.nodes.findIndex(n=>n.name===bone)
      channels.push({target:{node,path},sampler:samplers.length})
      samplers.push({input,output:floats(values,path==='translation'?'VEC3':'VEC4'),interpolation:'LINEAR'})
    }
    track('Hips','translation',frames.map(f=>f.translation))
    for(const b of Object.keys(frames[0].rotations)){
      let prev
      track(b,'rotation',frames.map(f=>{
        const q=f.rotations[b].normalize()
        if(prev&&prev.dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w)
        prev=q
        return q.toArray()
      }))
    }
    j.animations.push({name,samplers,channels})
  }
  j.animations.push(...saved)
  j.buffers[0].byteLength=length
  const json=Buffer.from(JSON.stringify(j)),pad=Buffer.alloc(-json.length&3,32),header=Buffer.alloc(20),bin=Buffer.alloc(8)
  header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.length+pad.length+length,8)
  header.writeUInt32LE(json.length+pad.length,12);header.write('JSON',16)
  bin.writeUInt32LE(length);bin.write('BIN',4)
  fs.writeFileSync(new URL('shade-eclipse'+variant+'.glb',dir),Buffer.concat([header,json,pad,bin,...parts]))
  console.log(variant||'desktop',j.animations.length,'actions,',Object.keys(clips).length,'original',length,'bytes')
}
bake('');bake('-mobile')
