// Hetav's props and fictional headline-card super. Injected by hetav-roster.mjs.
function HetavPart(root,w,h,d,mat,x0=0,y0=0,z0=0){
  const mesh=new C(new T(w,h,d),mat);
  mesh.position.set(x0,y0,z0);
  mesh.castShadow=true;
  root.add(mesh);
  return mesh;
}
function HetavPhone(){
  const root=new x();root.name="hetav-phone";
  const shell=new E({color:0x1c263d,metalness:.24,roughness:.45});
  const screen=new E({color:0x52edff,emissive:0x228eb6,emissiveIntensity:.6,roughness:.42});
  const key=new E({color:0xe5fbff,roughness:.5});
  HetavPart(root,.105,.205,.024,shell,0,.065,0);
  HetavPart(root,.083,.164,.006,screen,0,.067,.014);
  for(let i=0;i<3;i++)HetavPart(root,.046,.009,.006,key,0,.10-i*.029,.019);
  return root;
}
function HetavLaptop(){
  const root=new x();root.name="hetav-laptop";
  const shell=new E({color:0x616c87,metalness:.42,roughness:.51});
  const panel=new E({color:0x142137,roughness:.55});
  const light=new E({color:0x4ce0ff,emissive:0x226f9a,emissiveIntensity:.66,roughness:.42});
  HetavPart(root,.39,.041,.265,shell,0,.01,.06);
  const hinge=new x();hinge.name="hetav-laptop-hinge";hinge.position.set(0,.03,-.072);hinge.rotation.x=-.24;root.add(hinge);
  HetavPart(hinge,.39,.245,.025,shell,0,.122,0);
  HetavPart(hinge,.337,.182,.009,panel,0,.126,.016);
  for(let i=0;i<3;i++)HetavPart(hinge,.22-.04*i,.015,.006,light,-.026,.177-i*.047,.022);
  for(let row=0;row<3;row++)HetavPart(root,.285,.006,.012,panel,0,.033,-.022+row*.045);
  return {root,hinge};
}
const hetavGadgetRigs=new WeakMap();
function HetavTrackAttack(fighter,rig,phase){
  if(fighter.char.id!=="hetav"||!rig?.root||!rig.hands)return;
  let p=hetavGadgetRigs.get(rig);
  if(!p){
    const phone=HetavPhone(), laptop=HetavLaptop();
    p={phone,laptop,v:new O(),worldQ:new Ve(),invRootQ:new Ve(),offset:new Ve()};
    phone.visible=false;laptop.root.visible=false;
    rig.root.add(phone,laptop.root);hetavGadgetRigs.set(rig,p);
  }
  const move=fighter.attack?.def?.id;
  const has=!!move&&phase==="fight"&&(fighter.state==="attack"||fighter.state==="jump")&&move!=="landing";
  const laptop=has&&/^(kick|uppercut|roundhouse|finisher|special2|sweep|airKick)$/.test(move);
  p.phone.visible=has&&!laptop;p.laptop.root.visible=!!laptop;
  if(!has)return;
  const hand=rig.hands.r;
  if(!hand){p.phone.visible=false;p.laptop.root.visible=false;return}
  const prop=laptop?p.laptop.root:p.phone;
  rig.root.updateWorldMatrix(true,false);
  hand.getWorldPosition(p.v);hand.getWorldQuaternion(p.worldQ);
  rig.root.worldToLocal(p.v);
  rig.root.getWorldQuaternion(p.invRootQ).invert();
  prop.position.copy(p.v);
  p.offset.setFromAxisAngle(new O(0,1,0),laptop?.45:-.22);
  prop.quaternion.copy(p.invRootQ).multiply(p.worldQ).multiply(p.offset);
  if(laptop)p.laptop.hinge.rotation.x=fighter.attackPhase==="startup"?-.75:-.21;
}
function HetavHeadline(text,accent){
  const root=new x();root.name="hetav-tech-headline";
  const backing=new E({color:0x0a182c,roughness:.67});
  const rim=new E({color:accent,emissive:accent,emissiveIntensity:.47,roughness:.53});
  HetavPart(root,.69,.36,.035,backing);
  HetavPart(root,.70,.018,.043,rim,0,.174,0);
  HetavPart(root,.70,.018,.043,rim,0,-.174,0);
  HetavPart(root,.016,.36,.043,rim,-.345,0,0);
  HetavPart(root,.016,.36,.043,rim,.345,0,0);
  if(typeof document!=="undefined"){
    const canvas=document.createElement("canvas");
    canvas.width=512;canvas.height=256;
    const ctx=canvas.getContext("2d");
    if(ctx){
      ctx.fillStyle="#0b1730";ctx.fillRect(0,0,512,256);
      ctx.fillStyle="#8dfaff";ctx.fillRect(23,29,84,11);
      ctx.font="bold 26px sans-serif";ctx.fillStyle="#a2defa";ctx.fillText("TECH WIRE / LIVE",126,40);
      ctx.font="900 47px sans-serif";ctx.fillStyle="#f4fcff";ctx.fillText(text,23,121,470);
      ctx.font="bold 20px sans-serif";ctx.fillStyle="#a2a9fe";ctx.fillText("HETAV  •  NEWS FLASH",24,188);
      ctx.fillStyle="#3bdfff";ctx.fillRect(23,221,466,6);
      const texture=new fe(canvas);texture.colorSpace=Le;
      const screen=new E({map:texture,emissiveMap:texture,emissive:0x506070,emissiveIntensity:.7,roughness:.6});
      HetavPart(root,.65,.32,.008,screen,0,0,.023);
    }
  }
  return root;
}
class HetavTechNews extends ou {
  constructor(d){
    super(d);this.root=new x();this.root.name="hetav-latest-tech-news";
    this.phone=HetavPhone();this.laptop=HetavLaptop();
    this.root.add(this.phone,this.laptop.root);
    const labels=["BREAKING TECH","NEW UPDATE","TRENDING NOW"],colors=[0x49e9ff,0xa47aff,0x61ffb0];
    this.tiles=labels.map((text,i)=>{
      const node=HetavHeadline(text,colors[i]);node.visible=false;this.root.add(node);
      return {node,from:new O(),to:new O(),launch:.73+i*.19,fly:.48+i*.12,released:false,landed:false};
    });
    this.pos=new O();this.look=new O();this.impact=false;d.scene.add(this.root);
  }
  parryOpen(){return this.t>1.66-.27*2.52/5&&this.t<1.66}
  step(dt){
    const d=this.d;this.t=Math.min(2.52,this.t+dt*2.52/5+1e-10);const t=this.t,s=d.caster,target=d.target,dir=s.facing||1;
    if(this.parried){this.parryBurst();this.done=true;return}
    const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
    const idle=V(t,s.char.id);
    const report=F(idle,{lShF:1.25,lShO:.38,lEl:1.45,lHand:.7,rShF:1.15,rShO:.22,rEl:1.26,rHand:.35,spineF:.05,headF:.18});
    const send=F(idle,{rShF:1.54,rShO:-.20,rEl:.12,rHand:.24,lShF:.88,lEl:1.2,lHand:.8,spineT:.38,spineF:.16,headF:.03});
    const pulse=Math.max(...this.tiles.map(b=>Math.max(0,1-Math.abs(t-b.launch)/.13)));
    this.casterPose=t<.6?I(idle,report,ease(t/.52)):t<1.30?I(report,send,ease(pulse)):I(send,idle,ease((t-1.30)/.62));
    d.casterRig.handWorld("r",this.phone.position);
    d.casterRig.handWorld("l",this.laptop.root.position);
    this.phone.rotation.set(.08,dir*.22,-dir*.28);
    this.laptop.root.rotation.set(.10,dir*.15,.1);
    this.laptop.hinge.rotation.x=-1.16+ease(t/.40)*.89;
    this.laptop.root.visible=t<1.68;
    this.phone.visible=t<1.38;
    if(!this.impact){
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,target.char.id),{headF:-.15,spineT:-.10});
    }else{
      this.targetPose=null;
      if(target.state!=="frozen")target.update(et(),s.x);
    }
    for(let i=0;i<this.tiles.length;i++){
      const b=this.tiles[i], node=b.node;
      if(t<b.launch)continue;
      if(!b.released){
        b.released=true;b.from.copy(this.phone.position);b.from.y+=.10;
        d.targetRig.chestWorld(b.to);b.to.y+=(i-1)*.12;b.to.z+=.09;
        d.audio.whoosh();
        d.fx.particles.emit(b.from,{count:11,speed:1.5,color:0x4ff8ff,life:.31,size:.033,gravity:1.0,drag:1.3});
      }
      const u=Math.min(1,(t-b.launch)/b.fly);
      node.visible=u<1;
      if(node.visible){
        node.position.copy(b.from).lerp(b.to,u);
        node.position.y+=Math.sin(Math.PI*u)*(.26+i*.11);
        node.position.z+=.24*Math.sin(Math.PI*u);
        node.rotation.set(-.12*Math.sin(u*7),dir*.20*Math.sin(Math.PI*2*u),dir*(.38-i*.23)*(1-u));
        node.scale.setScalar(.66+.37*ease(u/.34));
      }else if(!b.landed){
        b.landed=true;
        d.fx.particles.emit(b.to,{count:i===2?34:15,speed:i===2?4.6:2.25,color:i===2?0x6beaff:0xa47aff,life:.50,size:.053,gravity:2.8,drag:1.4});
        if(i===2&&!this.impact){
          this.impact=true;
          d.audio.thud();
          d.fx.shockwave(b.to,0x62eaff,.36,1.27,true);
          d.cam.shake(.23,.28);
          d.popup("LATEST TECH NEWS!",this.v3.set(target.x,2.72,.38),"#6beaff");
          this.landSuperHit(target.hp,dir,3,4.2);
        }
      }
    }
    const mid=(s.x+target.x)/2,span=Math.abs(s.x-target.x);
    d.cam.set(this.pos.set(mid-dir*.35,2.13,Math.max(4.65,span*.93+3.3)),this.look.set(mid,1.41,.12),3,45);
    if(t>=2.52)this.done=true;
  }
  dispose(){
    this.d.scene.remove(this.root);
    const geo=new Set(),mat=new Set(),tex=new Set();
    this.root.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mat.add(o.material)});
    for(const g of geo)g.dispose();
    for(const m of mat){if(m.map)tex.add(m.map);m.dispose()}
    for(const t of tex)t.dispose();
  }
}
