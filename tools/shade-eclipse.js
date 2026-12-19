// The installer embeds this class in the game module with its Three.js imports.
// Only the cinematic rig moves across the stage. Keep simulation positions intact.
class ShadeEclipse extends ou {
  constructor(d) {
    super(d)
    this.root=new x()
    this.root.name='Shade Eclipse Break'
    this.dir=d.caster.facing||1
    this.start=d.caster.x
    this.end=d.target.x
    this.origin=this.end-this.dir*.91
    this.casterTf={x:this.start,y:0,z:0,yaw:this.dir*(Math.PI/2-.14)}
    this.casterClip={name:'eclipse_break',time:0,fade:.07,open:0}
    this.aim=new O()
    this.eye=new O()
    this.beat=0
    this.strikes=[1.38,1.87,2.48]
    this.ink=0x090720
    this.blue=0x41eaff
    this.purple=0xa265ff
    this.owned=new Set()
    const paint=(color,opacity=1)=> {
      const mat=new h({color,transparent:true,opacity,depthWrite:false,side:2,toneMapped:false})
      this.owned.add(mat)
      return mat
    }
    const draw=(group,shape,color,alpha,order=1)=>{
      const mesh=new C(shape,paint(color,alpha))
      mesh.renderOrder=order
      group.add(mesh)
      this.owned.add(shape)
      return mesh
    }
    // Deep indigo behind the fighters, then an occluded disk and rotating penumbra.
    this.veil=draw(this.root,new ge(49,32),0x060421,0,-10)
    this.veil.position.set(this.end,1,-1.48)
    this.orbit=new x()
    this.root.add(this.orbit)
    this.disk=draw(this.orbit,new ge(.945,96),0x030214,1,-6)
    // A feathered corona sits behind the disk. Keep the glow in the
    // arena layer so neither the HUD nor nearby fighters get washed out.
    const surface=document.createElement('canvas')
    surface.width=surface.height=256
    const ctx=surface.getContext('2d'),halo=ctx.createRadialGradient(128,128,0,128,128,128)
    for(const [at,color] of [[0,'#3525ed00'],[.55,'#502cff88'],[.61,'#ceffff'],[.65,'#20dfffaa'],[.78,'#6439ff66'],[1,'#5422ff00']])halo.addColorStop(at,color)
    ctx.fillStyle=halo
    ctx.fillRect(0,0,256,256)
    const texture=new fe(surface)
    texture.colorSpace=Le
    this.owned.add(texture)
    this.corona=draw(this.orbit,new ge(1.55,96),0xffffff,.89,-7)
    this.corona.material.map=texture
    this.halos=[.976,1.017,1.075,1.19].map((r,i)=>{
      const ring=draw(this.orbit,new pe(r,[.018,.009,.046,.003][i],8,96),i%2?this.purple:this.blue,[.97,.88,.15,.64][i],-5)
      ring.position.z=.015
      return ring
    })
    this.arcs=Array.from({length:8},(_,i)=>{
      const a=draw(this.orbit,new pe(1.10+i%4*.06,.004+(i%3)*.005,5,52,.34+i%3*.33),i%2?this.blue:this.purple,.83,-4)
      return a
    })
    this.rays=Array.from({length:32},(_,i)=>{
      const ray=draw(this.orbit,new T(1,1,.002),i%2?this.blue:this.purple,.68,-4)
      ray.rotation.z=i*Math.PI/16
      return ray
    })
    this.slices=this.strikes.map((_,i)=>{
      const node=new x()
      this.root.add(node)
      const color=i===1?this.purple:this.blue
      const meshes=[.088,.035,.008].map((width,j)=>{
        const arc=draw(node,new pe(.98+j*.055,width,6,56,2.53),j===1?0xf5ffff:color,0,5+j)
        arc.rotation.z=j*.15
        return arc
      })
      return {node,meshes}
    })
    // Take snapshots of the actual skinned pose, reusing geometry and textures.
    // Be is SkeletonUtils.clone. Each silhouette owns its bone palette.
    const rig=d.casterRig
    this.ghosts=Array.from({length:N?2:4},(_,i)=>{
      const ghost=Be(rig.model),mat=paint(i%2?this.purple:this.blue,0)
      const bones=[]
      ghost.traverse(o=>{
        if(o.isMesh){o.material=mat;o.castShadow=false;o.receiveShadow=false;o.frustumCulled=false;o.renderOrder=2}
        if(o.isBone)bones.push([o,rig.model.getObjectByName(o.name)])
      })
      mat.side=0
      ghost.visible=false
      this.root.add(ghost)
      return {ghost,bones,mat,born:-10}
    })
    this.shots=[1.15,1.23,1.29,1.35,1.69,1.76,1.82,1.86,2.24,2.32,2.39,2.45]
    this.next=0
    d.scene.add(this.root)
  }
  parryOpen(){return this.t>=2.48-.35*3.28/5&&this.t<2.48}
  sampleEcho(i){
    const {ghost,bones,mat}=this.ghosts[i%this.ghosts.length]
    const rig=this.d.casterRig
    for(const [dst,src] of bones){
      dst.quaternion.copy(src.quaternion)
      dst.position.copy(src.position)
      dst.scale.copy(src.scale)
    }
    ghost.scale.copy(rig.body.scale)
    ghost.position.copy(rig.root.position)
    ghost.position.z-=.045
    ghost.quaternion.copy(rig.root.quaternion)
    this.ghosts[i%this.ghosts.length].born=this.t
    mat.opacity=.44
  }
  step(dt){
    const d=this.d, foe=d.target, dir=this.dir
    const t=this.t=Math.min(3.28,this.t+dt*3.28/5+1e-10), home=this.start, dest=this.origin
    const clamp=x=>Math.max(0,Math.min(1,x))
    const ease=(a,b)=>{const v=clamp((t-a)/(b-a));return v*v*(3-2*v)}
    const mix=(a,b,u)=>a+(b-a)*u
    if(this.parried){this.parryBurst();this.done=true;return}
    const inky=ease(.03,.75)*(1-ease(2.48,3.12))
    const dash=ease(1.12,1.38), back=ease(2.75,3.26)
    const wind=.36*ease(.69,1.1)*(1-dash)
    const skip=.78*ease(1.46,1.69)*(1-ease(1.69,1.87))+.98*ease(1.94,2.21)*(1-ease(2.21,2.48))
    this.casterTf.x=mix(mix(home,dest,dash)-dir*(wind+skip),home,back)
    this.casterTf.z=.17*Math.sin(Math.PI*dash)+.2*skip
    this.casterTf.yaw=dir*(Math.PI/2-.14)
    this.casterClip.time=t
    this.casterClip.open=ease(.04,.26)*(1-ease(.63,.92))
    this.veil.material.opacity=.91*inky
    const center=mix((home+this.end)/2,this.end-dir*.42,dash*(1-back))
    this.orbit.position.set(center,1.64,-.81)
    const pulse=this.strikes.reduce((s,k)=>s+(t>=k?Math.exp(-14*(t-k)):0),0)
    this.orbit.scale.setScalar(Math.max(.001,inky*(1.18+.06*Math.sin(t*7)+.21*pulse)))
    this.arcs.forEach((a,i)=>a.rotation.z=i*2.4+t*(i%2?-1:1)*(1.1+i*.24))
    this.rays.forEach((r,i)=>{
      const a=r.rotation.z, length=.042+.09*Math.pow(Math.cos(i*1.9+t*3),4)+pulse*(i%3?.34:.87)
      r.position.set(Math.cos(a)*(1.22+length/2),Math.sin(a)*(1.22+length/2),.01)
      r.scale.set(length,i%4?.005:.016,1)
    })
    while(this.next<this.shots.length&&t>=this.shots[this.next])this.sampleEcho(this.next++)
    for(const {ghost,mat,born} of this.ghosts){
      const age=(t-born)/.31
      ghost.visible=age<1
      if(ghost.visible){mat.opacity=.46*(1-age)**2;ghost.position.x-=dt*3.28/5*dir*.51}
    }
    this.slices.forEach(({node,meshes},i)=>{
      const progress=(t-this.strikes[i]+.13)/.38
      node.visible=progress>0&&progress<1
      if(!node.visible)return
      node.position.set(this.end-dir*.38,i===2?1.22:1.29,.37)
      node.rotation.set(i===2?.12:1.18,dir*.24,(dir<0?Math.PI:0)+dir*((i===1?.5:-1.72)+progress*(i===1?-3.9:3.9)))
      node.scale.setScalar((i===2?1.27:.89)*(.73+.54*progress))
      meshes.forEach((m,j)=>m.material.opacity=Math.sin(progress*Math.PI)*[.26,1,.82][j])
    })
    if(this.beat<3&&t>=this.strikes[this.beat]){
      const i=this.beat++, last=i===2
      const hit=this.v3.set(this.end,foe.y+(last?1.54:1.36),.24)
      const color=i===1?this.purple:this.blue
      if(last){
        this.landSuperHit(foe.hp,dir,3.6,6.15)
        if(this.done||foe.state==='frozen')return
      }
      d.fx.particles.emit(hit,{count:last?47:21,speed:last?6:3.8,color,life:.4,size:.056,gravity:3,drag:1.2})
      d.fx.shockwave(hit,color,last?.41:.22,last?1.62:.75,true)
      d.audio.thud()
      d.cam.shake(last?.29:.115,last?.27:.105)
      if(last){
        d.flash('rgba(112,217,255,.46)',115)
        d.popup('ECLIPSE BREAK!',this.v2.set(this.end,2.64,.2),'#74edff')
      }
    }
    if(this.beat<3){
      this.settleTarget(dt)
      this.targetPose=F(Kl(t,foe.char.id),{spineF:-.49*pulse,spineT:(this.beat===1?.41:-.39)*pulse,headF:-.42*pulse})
    }else{
      this.targetPose=null
      if(foe.state!=='frozen')foe.update(et(),d.caster.x)
    }
    for(const at of [1.13,1.68,2.23])if(t>=at&&t-dt*3.28/5<at)d.audio.whoosh()
    const mid=(this.casterTf.x+foe.x)*.5
    this.aim.set(mid,1.16+.62*ease(2.47,2.78)*(1-back),.04)
    this.eye.set(mid-dir*.34,1.62-.54*ease(1,1.38)+.9*back,3.23+Math.abs(foe.x-this.casterTf.x)*.84+.82*ease(2.44,2.76))
    d.cam.set(this.eye,this.aim,6,44)
    if(t>=3.28)this.done=true
  }
  dispose(){
    this.d.scene.remove(this.root)
    for(const {ghost} of this.ghosts)ghost.traverse(o=>o.skeleton?.dispose())
    for(const obj of this.owned)obj.dispose()
  }
}
