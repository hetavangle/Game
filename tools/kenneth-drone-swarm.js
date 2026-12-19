// Fictional arena props and a scripted visual gag; uses the game's stock super hit.
// Preserve the Meshy color map. Reduce the scan-like shine in the arena.
function KennethFinishRig(rig){
  rig.model?.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const soften=m=>{
      if(!m?.isMeshStandardMaterial)return m;
      const out=m.clone();
      out.roughness=Math.max(.69,m.roughness);
      out.metalness=Math.min(.12,m.metalness);
      out.normalScale?.multiplyScalar(.80);
      return out;
    };
    o.material=Array.isArray(o.material)?o.material.map(soften):soften(o.material);
  });
}
function KennethReady(pose,t,stance="idle"){
  const breath=Math.sin(t*3.4)*.033;
  const guard=stance==="guard";
  const crouch=stance==="crouch";
  return F(pose,{lShF:(guard?1.31:1.03)+breath,lShO:guard?.34:.22,lShT:.13,lEl:guard?1.76:1.46,lWf:-.13,lHand:.66,
    rShF:(guard?1.34:1.09)-breath,rShO:guard?.34:.22,rShT:.12,rEl:guard?1.76:1.48,rWf:-.12,rHand:.70,
    headF:guard?-.035:crouch?.08:.025+breath*.55,headT:guard?.14:.22,spineF:guard?.18:crouch?.22:.085});
}
const kennethRigs=new WeakMap();
function KennethTransmitter(){
  const g=new x();g.name="kenneth-transmitter";
  const caseMat=new E({color:0x48576a,roughness:.40,metalness:.21});
  const grip=new E({color:0x111822,roughness:.77});
  const trim=new E({color:0xc27d32,roughness:.51});
  const glass=new E({color:0x0e3f4b,emissive:0x1ca58c,emissiveIntensity:.31,roughness:.33});
  const bars=new E({color:0x68ffe0,emissive:0x2cf4d0,emissiveIntensity:.40});
  HetavPart(g,.316,.133,.105,caseMat);
  HetavPart(g,.292,.109,.016,grip,0,0,.053);
  HetavPart(g,.140,.066,.020,glass,0,.010,.063);
  for(let i=0;i<4;i++)HetavPart(g,.009,.009+i*.008,.005,bars,-.039+i*.019,.005+i*.004,.076);
  for(const side of [-1,1]){
    HetavPart(g,.063,.116,.121,grip,side*.132,-.030,0).rotation.z=side*.18;
    HetavPart(g,.056,.010,.110,trim,side*.124,.065,0);
    HetavPart(g,.046,.043,.015,caseMat,side*.104,.023,.066);
    HetavPart(g,.016,.018,.026,grip,side*.104,.023,.079);
    HetavPart(g,.028,.010,.017,trim,side*.088,-.041,.068);
  }
  HetavPart(g,.018,.076,.021,caseMat,-.098,.097,-.018).rotation.z=.16;
  HetavPart(g,.019,.074,.023,grip,.098,.095,-.019).rotation.z=-.14;
  g.userData.kennethRadio={glass,bars};
  return g;
}
// One scene object per rig. Keep the right grip on the wrist when the
// free hand moves away, and use both wrists only when they meet the grips.
function KennethHold(rig,transmitting=false){
  if(!rig?.root||!rig.hands?.r||!rig.hands?.l)return;
  let p=kennethRigs.get(rig);
  if(!p){KennethFinishRig(rig);const prop=KennethTransmitter();rig.root.add(prop);p={prop,a:new O(),b:new O(),offset:new O()};kennethRigs.set(rig,p)}
  rig.handWorld("r",p.a);rig.handWorld("l",p.b);
  rig.root.worldToLocal(p.a);rig.root.worldToLocal(p.b);
  const dx=p.b.x-p.a.x, dy=p.b.y-p.a.y, dz=p.b.z-p.a.z;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const blend=clamp((Math.abs(dx)-.13)/.065)*clamp((.36-Math.abs(dx))/.07)*clamp((.13-Math.abs(dy))/.075)*clamp((.15-Math.abs(dz))/.08);
  const side=dx<0?1:-1;
  p.prop.rotation.set(transmitting?-.44:-.30,blend*.22*Math.atan2(-dz,Math.max(.08,Math.abs(dx))),blend*.42*Math.atan(dy/(dx||1))+(1-blend)*.12);
  p.offset.set(side*.125,-.036,.010).applyEuler(p.prop.rotation);
  p.prop.position.copy(p.a).sub(p.offset).lerp(p.b.lerp(p.a,.5).add(p.offset.set(0,.032,0)),blend);
  const {glass,bars}=p.prop.userData.kennethRadio;
  glass.emissiveIntensity=transmitting?.96:.31;
  bars.emissiveIntensity=transmitting?1.8:.40;
}
const kennethColors=[0x52ffdf,0xffb743,0x67caff,0x52ffdf,0xffb743];
function KennethToyDrone(accent){
  const g=new x();g.name="kenneth-toy-drone";
  const frame=new E({color:0x253451,roughness:.54,metalness:.23});
  const glow=new E({color:accent,emissive:accent,emissiveIntensity:.82,roughness:.46});
  const blade=new E({color:0xbafafa,transparent:true,opacity:.74,roughness:.6});
  HetavPart(g,.26,.10,.26,frame);
  HetavPart(g,.15,.042,.028,glow,0,.01,.146);
  HetavPart(g,.17,.022,.17,glow,0,.057,0);
  const rotors=[];
  for(const sx of [-1,1])for(const sz of [-1,1]){
    HetavPart(g,.17,.037,.042,frame,sx*.133,0,sz*.117).rotation.y=-sx*sz*.68;
    HetavPart(g,.083,.05,.083,glow,sx*.197,.013,sz*.176);
    const r=new x();r.position.set(sx*.197,.05,sz*.176);g.add(r);rotors.push(r);
    HetavPart(r,.15,.009,.023,blade);HetavPart(r,.023,.009,.15,blade);
  }
  return {g,rotors};
}
class KennethDroneSwarm extends ou {
  constructor(d){
    super(d);this.root=new x();this.root.name="kenneth-drone-swarm";
    this.drones=kennethColors.map(color=>{const b=KennethToyDrone(color);this.root.add(b.g);b.g.visible=false;return b});
    this.focus=new O();this.camPos=new O();this.camLook=new O();this.hit=false;
    d.scene.add(this.root);
  }
  parryOpen(){return this.t>3.59&&this.t<3.89}
  step(dt){
    this.t=Math.min(5,this.t+dt+1e-10);const t=this.t,d=this.d,s=d.caster,o=d.target,dir=s.facing||1;
    if(this.parried){this.parryBurst();this.done=true;return}
    const ease=v=>{const a=Math.max(0,Math.min(1,v));return a*a*(3-2*a)};
    const base=V(t,s.char.id);
    const control=KennethReady(base,t,'idle');
    this.casterPose=I(base,control,ease(t/.46)*(1-ease((t-4.55)/.44)));
    if(!this.hit){this.settleTarget(dt);this.targetPose=F(Kl(t,o.char.id),{headF:-.17,spineT:.12})}
    else {this.targetPose=null;if(o.state!=="frozen")o.update(et(),s.x)}
    const mid=(s.x+o.x)/2, span=Math.abs(o.x-s.x);
    for(let i=0;i<this.drones.length;i++){
      const {g,rotors}=this.drones[i], launch=.42+i*.16, rank=i-2;
      g.visible=t>=launch&&t<4.77;
      if(!g.visible)continue;
      const lift=ease((t-launch)/.61), spread=ease((t-1.27)/.68);
      const sweep=ease((t-2.04-Math.abs(rank)*.085)/1.82);
      const exit=ease((t-3.89)/.86), beat=t*5.5+i*.92;
      const width=spread*(1-sweep*.69), shimmer=Math.sin(beat)*(.07+width*.13);
      g.position.set(s.x+dir*(.20+span*sweep+rank*.235*width+exit*.72+shimmer),
        1.04+lift*(.49+Math.abs(rank)*.17*width)+Math.sin(Math.PI*sweep)*(.53+Math.abs(rank)*.12)+exit*(.66+i*.10)+Math.cos(beat)*.06,
        .40+rank*.27*width+Math.cos(beat)*.09+exit*(.34+rank*.1));
      g.rotation.set(-.11*lift-.21*exit+Math.sin(beat)*.14,dir*(.28+rank*.17*width),-.29*dir*Math.sin(Math.PI*sweep)+.14*Math.cos(beat));
      g.scale.setScalar((.39+.55*lift)*(1-.88*exit));
      rotors.forEach((r,n)=>r.rotation.y=t*49*(n%2?1:-1)+i);
      if(t-dt<launch){d.audio.whoosh();d.fx.particles.emit(g.position,{count:10,speed:1.6,color:kennethColors[i],life:.27,size:.036,gravity:.4,drag:1.5})}
    }
    if(!this.hit&&t>=3.89){
      this.hit=true;d.targetRig.chestWorld(this.focus);
      d.audio.thud();d.fx.shockwave(this.focus,0x5affdf,.43,1.34,true);
      d.fx.particles.emit(this.focus,{count:34,speed:4.4,color:0x81ffe5,life:.46,size:.052,gravity:2.4,drag:1.3});
      d.cam.shake(.22,.28);d.popup("DRONE SWARM!",this.v3.set(o.x,2.66,.37),"#68ffdf");
      this.landSuperHit(o.hp,dir,3,4.2);
    }
    d.cam.set(this.camPos.set(mid-dir*.25,2.16,Math.max(4.55,span*.94+3.25)),this.camLook.set(mid,1.46,.17),3,45);
    if(t>=5)this.done=true;
  }
  dispose(){
    this.root.removeFromParent();
    const geos=new Set(),mats=new Set();
    this.root.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)mats.add(o.material)});
    geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
  }
}
