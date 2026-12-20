"""Skin the two simplified Shade meshes and apply the game's animation library."""
import json, struct, sys, subprocess, io
from pathlib import Path
import numpy as np
from PIL import Image

tools=Path(__file__).resolve().parent
src,work=map(Path,sys.argv[1:3])
out=tools.parent/'characters'/'shade'
out.mkdir(parents=True,exist_ok=True)
raw=src.read_bytes()
n=struct.unpack_from('<I',raw,12)[0]
source=json.loads(raw[20:20+n])
def texture(i):
    v=source['bufferViews'][source['images'][i]['bufferView']]
    start=n+28+v['byteOffset']
    return raw[start:start+v['byteLength']]

def smooth(a,b,x):
    f=np.clip((x-a)/(b-a),0,1)
    return f*f*(3-2*f)

def rig(p):
    x,y,z=p.T
    u=abs(x)
    names=[]; centers=[]; nodes=[]; weights=[]
    def bone(name,parent,center,weight):
        pos=np.array(center,dtype=float)
        if parent:
            i=names.index(parent)
            nodes[i].setdefault('children',[]).append(len(nodes))
            pos-=centers[i]
        nodes.append(dict(name=name,translation=pos.tolist()))
        names.append(name); centers.append(center); weights.append(weight)
    # Coordinates in meters, Y up. Keep hood and drawstrings on the chest.
    arm=smooth(.155,.285,u)*smooth(1.31,1.434,y+.32*(u-.2))*smooth(1.657,1.55,y)
    # Separate the neck column from the surrounding hood via its radial air gap
    # (neck r <= 0.072, hood r >= 0.109 below y=1.664). Above y=1.676 everything is head/hair.
    hood_r=np.hypot(x,np.minimum(z+.025,0))
    above_hood=smooth(1.665,1.676,y)
    inside_hood=smooth(.109,.085,hood_r)
    neck=smooth(1.53,1.626,y)*(1-(1-above_hood)*(1-inside_hood))
    head=neck*smooth(1.565,1.648,y+.40*np.maximum(z,0))
    spine=smooth(.979,1.14,y)
    ribs=smooth(1.136,1.29,y)
    chest=smooth(1.27,1.43,y)
    leg=1-smooth(.81,.998,y-.04*smooth(.06,.18,u))
    bone('Hips',None,[0,.984,-.018],1-leg-spine)
    bone('Spine','Hips',[0,1.091,-.019],spine-ribs)
    bone('Spine1','Spine',[0,1.24,-.025],ribs-chest)
    bone('Spine2','Spine1',[0,1.38,-.034],np.maximum(0,chest-arm-neck))
    bone('Neck','Spine2',[0,1.57,-.039],neck-head)
    bone('Head','Neck',[0,1.637,-.017],head)
    for side,s in [('Left',1),('Right',-1)]:
        a=arm*(s*x>0)
        upper=a*smooth(.18,.292,u)
        lower=a*smooth(.35,.497,u)
        hand=a*smooth(.58,.65,u)
        def limb(name,parent,xx,yy,zz,w):
            bone(side+name,side+parent if parent not in ('Hips','Spine2') else parent,[s*xx,yy,zz],w)
        limb('Shoulder','Spine2',.063,1.505,-.049,a-upper)
        limb('Arm','Shoulder',.202,1.482,-.053,upper-lower)
        limb('ForeArm','Arm',.422,1.488,-.062,lower-hand)
        # Split thumb from palm along the diagonal web. Finger flexion is driven by applyHand().
        thumb=smooth(-.028,-.016,z-.42*(u-.68))*smooth(.637,.683,u)*hand
        fingers=hand-thumb
        palm=hand.copy()
        for name,zz,base,mid,tip in [('Index',-.034,.705,.743,.766),('Middle',-.055,.709,.752,.779),
                                     ('Ring',-.075,.706,.745,.769),('Pinky',-.094,.699,.729,.751),
                                     ('Thumb',0,.651,.684,.704)]:
            if name=='Thumb':
                region=thumb
            else:
                i=np.argmin(abs(z[:,None]-np.array([-.034,-.055,-.075,-.094])),axis=1)
                region=fingers*(i==['Index','Middle','Ring','Pinky'].index(name))
            first=region*smooth(base-.016,base+.016,u)
            second=region*smooth(mid-.011,mid+.011,u)
            third=region*smooth(tip-.009,tip+.009,u)
            palm-=first
            if name=='Index':
                limb('Hand','ForeArm',.623,1.498,-.056,palm)
            prev='Hand'
            for k,(xx,w) in enumerate([(base,first-second),(mid,second-third),(tip,third)],1):
                curr='Hand'+name+str(k)
                limb(curr,prev,xx,1.494 if name!='Thumb' else 1.481,
                     zz if name!='Thumb' else [-.028,-.009,.004][k-1],w)
                prev=curr
        thigh=leg*smooth(-.043,.043,x*s)
        shin=thigh*smooth(.62,.405,y)
        foot=shin*smooth(.171,.07,y)
        toe=foot*smooth(.07,.151,z)
        limb('UpLeg','Hips',.103,.927,-.016,thigh-shin)
        limb('Leg','UpLeg',.143,.508,-.009,shin-foot)
        limb('Foot','Leg',.158,.104,-.05,foot-toe)
        limb('ToeBase','Foot',.171,.038,.107,toe)
    w=np.array(weights).T
    ids=np.argsort(-w,axis=1)[:,:4]
    w=np.take_along_axis(w,ids,axis=1)
    assert w.min()>=-1e-6 and w.sum(1).min()>.95 and len(nodes)==52
    w=np.maximum(w,0)
    w/=w.sum(1,keepdims=True)
    ids[w==0]=0
    inv=np.tile(np.eye(4),(len(nodes),1,1))
    inv[:,3,:3]=-np.array(centers)
    return nodes,inv,ids,w

def tangent_frame(data):
    # Compute per-UV-island tangents, excluding collapsed UV faces.
    pos=data['p'].astype(float)
    uv=data['uv'].astype(float)
    normal=data['normals'].astype(float)
    a,b,c=data['idx'].reshape(-1,3).T
    e1,e2=pos[b]-pos[a],pos[c]-pos[a]
    du,dv=(uv[b]-uv[a]).T
    su,sv=(uv[c]-uv[a]).T
    det=du*sv-dv*su
    factor=np.divide(1.,det,out=np.zeros_like(det),where=abs(det)>1e-11)
    t=np.zeros_like(pos)
    bit=np.zeros_like(pos)
    for corners in (a,b,c):
        np.add.at(t,corners,((e1.T*sv-e2.T*dv)*factor).T)
        np.add.at(bit,corners,((e2.T*du-e1.T*su)*factor).T)
    t-=normal*np.sum(t*normal,axis=1)[:,None]
    missing=np.linalg.norm(t,axis=1)<1e-9
    n=normal[missing]
    t[missing]=np.cross(n,np.eye(3)[np.argmin(abs(n),axis=1)])
    t/=np.linalg.norm(t,axis=1)[:,None]
    handed=np.where(np.sum(np.cross(normal,t)*bit,axis=1)<0,-1,1)
    return np.column_stack((t,handed))

def write(variant):
    data=np.load(work/(variant+'.npz'))
    p=data['p']
    nodes,inv,ids,w=rig(p)
    blob=bytearray()
    views=[]; access=[]
    def store(data,**kwargs):
        blob.extend(bytes(-len(blob)%4))
        views.append(dict(buffer=0,byteOffset=len(blob),byteLength=len(data),**kwargs))
        blob.extend(data)
        return len(views)-1
    def attr(data,typ,kind=5126,target=34962,**extra):
        v=store(data.astype({5126:'<f4',5121:'u1',5123:'<u2'}[kind]).tobytes(),**({'target':target} if target else {}))
        access.append(dict(bufferView=v,componentType=kind,count=len(data),type=typ,**extra))
        return len(access)-1
    assert len(p)<65536
    attributes=dict(POSITION=attr(p,'VEC3',min=p.min(0).tolist(),max=p.max(0).tolist()),
                    NORMAL=attr(data['normals'],'VEC3'),TEXCOORD_0=attr(data['uv'],'VEC2'),
                    JOINTS_0=attr(ids,'VEC4',5121),WEIGHTS_0=attr(w,'VEC4'))
    if variant=="desktop":
        attributes["TANGENT"]=attr(tangent_frame(data),"VEC4")
    primitive=dict(attributes=attributes,indices=attr(data['idx'].ravel(),'SCALAR',5123,34963),material=0)
    skin=dict(name='ShadeRig',inverseBindMatrices=attr(inv,'MAT4',target=None),joints=list(range(len(nodes))),skeleton=0)
    nodes.append(dict(name='Shade',mesh=0,skin=0))
    images=[]; textures=[]
    mobile=variant=='mobile'
    for i in range(1 if mobile else 3):
        content=texture(i)
        if mobile:
            buf=io.BytesIO()
            Image.open(io.BytesIO(content)).resize((1024,1024),Image.Resampling.LANCZOS).save(buf,'WEBP',quality=90)
            content=buf.getvalue()
        images.append(dict(bufferView=store(content),mimeType='image/webp'))
        textures.append(dict(extensions={'EXT_texture_webp':dict(source=i)}))
    pbr=dict(baseColorFactor=[.66,.66,.66,1],baseColorTexture=dict(index=0),metallicFactor=0,roughnessFactor=.78)
    mat=dict(name='Midnight',pbrMetallicRoughness=pbr,doubleSided=True)
    if not mobile:
        pbr.update(metallicFactor=1,roughnessFactor=1,metallicRoughnessTexture=dict(index=1))
        mat.update(normalTexture=dict(index=2,scale=.65))
    gltf=dict(asset=dict(version='2.0',generator='Shade / Meshy 1351'),scene=0,scenes=[dict(nodes=[0,len(nodes)-1])],
              nodes=nodes,skins=[skin],meshes=[dict(primitives=[primitive])],buffers=[dict(byteLength=len(blob))],
              accessors=access,bufferViews=views,materials=[mat],images=images,textures=textures,
              extensionsUsed=['EXT_texture_webp'],extensionsRequired=['EXT_texture_webp'])
    j=json.dumps(gltf,separators=(',',':')).encode()
    j+=b' '*(-len(j)%4)
    blob.extend(bytes(-len(blob)%4))
    base=work/(variant+'-bind.glb')
    base.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(blob),len(j),b'JSON')+j+struct.pack('<I4s',len(blob),b'BIN\0')+blob)
    subprocess.run(['node',tools/'retarget-deepam.mjs',base,out/('shade-mobile.glb' if mobile else 'shade.glb')],check=True)

for v in ['desktop','mobile']:
    write(v)
