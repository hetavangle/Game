// Shishir uses one two-handed weight. All positions are in arena units.
const SHISHIR_LIFT = Object.freeze({release:3.98,parry:4.38,hit:4.78,end:6.50});

function shishirDumbbell() {
  const body=new x();
  body.name="shishir-50kg-dumbbell";
  const rubber=new E({color:0x262830,roughness:.63});
  const edge=new E({color:0x50555e,roughness:.46,metalness:.23});
  const grip=new E({color:0xd5dce3,roughness:.31,metalness:.46});
  const red=new E({color:0xe33124,roughness:.46,emissive:0x6d1307,emissiveIntensity:.44});
  // Cylinder axis runs along the bar. Taper each rim independently.
  function disc(at,width,left,right,mat,sides=32) {
    const mesh=new C(new D(right,left,width,sides),mat);
    mesh.rotation.z=-Math.PI/2;
    mesh.position.x=at;
    mesh.castShadow=true;
    body.add(mesh);
    return mesh;
  }
  const badge=Xt(256,256,ctx=>{
    ctx.fillStyle="#141820";ctx.fillRect(0,0,256,256);
    ctx.strokeStyle="#f34a32";ctx.lineWidth=10;
    ctx.beginPath();ctx.arc(128,128,115,0,2*Math.PI);ctx.stroke();
    ctx.textAlign="center";ctx.fillStyle="#ffeedf";
    ctx.font="900 114px Arial";ctx.fillText("50",128,155);
    ctx.font="bold 39px Arial";ctx.fillText("KG",128,202);
    ctx.font="bold 23px Arial";ctx.fillText("PCCE",128,59);
  });
  const face=new h({map:badge,toneMapped:false});
  disc(0,.55,.031,.031,grip);
  for(const side of [-1,1]){
    const ring=(at,width,r,mat)=>disc(side*at,width,r,r,mat);
    for(let i=1;i<=9;i++)ring(.04+i*.015,.004,.032,edge);
    ring(.212,.05,.064,grip);
    ring(.241,.026,.10,red);
    for(const at of [.295,.394]) {
      disc(side*at,.079,.217,.217,rubber);
      for(const sign of [-1,1]){
        disc(side*at+sign*.044,.011,sign<0?.201:.217,sign<0?.217:.201,edge);
      }
    }
    ring(.345,.016,.219,red);
    ring(.444,.018,.174,rubber);
    // UVs on the outward-facing circular label stay upright at rest.
    const label=new C(new ge(.152,40),face);
    label.rotation.y=side*Math.PI/2;
    label.position.x=side*.454;
    body.add(label);
  }
  return body;
}

class ShishirDumbbellThrow extends ou {
  constructor(d) {
    super(d);
    this.root=new x();
    this.root.name="shishir-dumbbell-throw";
    this.weight=shishirDumbbell();
    this.root.add(this.weight);
    d.scene.add(this.root);
    this.dir=d.caster.facing||1;
    this.home=d.caster.x;
    // Leave clearance for a full lift even if the fighters start nose to nose.
    this.mark=this.home-this.dir*Math.max(0,2.42-Math.abs(d.target.x-this.home));
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*1.22};
    this.grip=new O();this.fingers=new O();
    this.eye=new O();this.aim=new O();
    this.start=new O();this.contact=new O();
    this.trail=new SkillRibbon(this.root,0xff7448,.061,.109);
    this.hit=false;
  }
  parryOpen() {return this.t>=SHISHIR_LIFT.parry && this.t<SHISHIR_LIFT.hit;}
  step(dt) {
    if(this.parried){this.parryBurst();this.done=true;return;}
    const f=SHISHIR_LIFT,d=this.d,o=d.target,dir=this.dir,old=this.t;
    const t=this.t=Math.min(f.end,old+dt+1e-10);
    const cross=a=>old<a&&t>=a;
    const ease=(a,b)=>skillEase((t-a)/(b-a));
    const beat=(a,b,c)=>ease(a,b)*(1-ease(b,c));
    const bend=ease(.31,.93), tug=beat(1.02,1.49,1.72);
    const lift=ease(2.03,2.98),rack=ease(2.58,3.21);
    const load=beat(3.08,3.54,3.94),push=ease(3.53,f.release);
    const follow=beat(3.89,4.19,4.73);
    const effort=beat(.94,1.38,1.68)+beat(1.88,2.37,2.96);
    const tremor=effort*Math.sin(t*43);
    const squat=bend*(1-lift)-.047*tug;
    const active=bend*(1-ease(4.12,4.85));
    this.hold=ease(.52,.94)*(1-ease(f.release,f.release+.09));
    this.casterTf.x=this.home+(this.mark-this.home)*ease(0,.53)*(1-ease(5.32,6.45));
    this.casterTf.yaw=dir*(1.26+.15*bend-.32*load+.14*push-.17*ease(4.55,5.23));
    const base=V(t,"shishir");
    const drop=-.655*squat-.068*load-.074*follow+.008*tremor;
    const shift=.046*squat-.084*load+.14*push;
    const pose=F(base,{
      ...B(drop,.22-shift,-.26-shift),rootY:drop,rootZ:shift,
      lThO:.17,rThO:.17,hipsT:.11*push-.14*load,
      spineF:1.05*squat-.17*rack-.16*load+.31*push+.23*follow,
      spineT:.19*push-.24*load,headF:.15*squat-.32*effort-.15*load+.18*follow,
      headS:.041*tremor,lShF:.48+1.03*push,rShF:.48+1.03*push,
      lEl:.23+1.11*rack*(1-push),rEl:.23+1.11*rack*(1-push),
      lHand:this.hold,rHand:this.hold,lShO:.16+.44*follow,rShO:.16+.44*follow
    });
    this.casterPose=I(base,pose,active);
    const shakeOut=beat(4.93,5.48,6.21);
    this.casterPose=F(this.casterPose,{headS:this.casterPose.headS+.14*shakeOut,
      rWf:this.casterPose.rWf+.41*Math.sin(25*t)*shakeOut,
      rEl:this.casterPose.rEl-.74*shakeOut});
    if(!this.hit){
      this.settleTarget(dt);
      const brace=ease(3.72,4.69),watch=beat(1.07,1.68,2.67);
      this.targetPose=F(V(t,o.char.id),{headF:.24*watch-.23*brace,headS:.13*watch,
        spineF:-.13*brace,lShF:.86+.62*brace,rShF:.76+.53*brace,
        lEl:1.42-.38*brace,rEl:1.31-.27*brace});
      this.targetChest(this.contact);
      this.contact.x-=dir*.46;
      this.contact.z+=.31;
    }else{
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),d.caster.x);
    }
    const w=this.weight;
    w.scale.setScalar(ease(0,.24)*(1-ease(5.86,6.36)));
    if(t<f.release){
      const tilt=.16*tug+.04*tremor-.12*load;
      const clearance=.22+.44*Math.abs(Math.sin(tilt));
      const height=Math.max(clearance,.22+.103*tug+.81*lift+.33*rack+.37*load+.13*push+.013*tremor);
      const reach=.47-.16*lift+.12*rack-.26*load+.31*push;
      w.position.set(this.mark+dir*reach,height,.09);
      w.rotation.set(0,dir*(.87+.13*bend-.12*load),tilt,"YXZ");
    } else {
      this.start.set(this.mark+dir*.74,1.49,.09);
      const u=Math.min(1,(t-f.release)/(f.hit-f.release));
      w.position.copy(this.start).lerp(this.contact,u);
      w.position.y+=2.50*u*(1-u);
      w.position.z+=.35*Math.sin(Math.PI*u);
      w.rotation.set(0,dir*(1-.46*u),-dir*Math.PI*2*u,"ZXY");
      if(t>=f.hit){
        const age=Math.max(0,t-f.hit-.065);
        const bounce=Math.max(0,age-.50);
        const travel=Math.min(1,age/.99);
        w.position.x-=dir*1.07*travel*(2-travel);
        w.position.z+=.34*travel;
        w.position.y=.22+Math.max(0,(this.contact.y-.22)*(1-4*age*age)+1.62*age*(1-2*age))
          +Math.max(0,bounce*(2.19-8.11*bounce));
        w.rotation.set(0,dir*(.54+.53*travel),dir*.45*Math.sin(Math.PI*Math.min(1,age/.50)));
      }
    }
    this.trail.sample(t,t>=f.release&&t<f.hit?w.position:null);
    if(cross(.30))d.speech("caster","Light weight.");
    if(cross(1.72)){
      d.audio.thud();d.cam.shake(.069,.12);
      d.fx.dust?.(w.position,.44);
      d.speech("caster","Okay... one more try.");
    }
    if(cross(2.05))d.audio.uiTap?.();
    if(cross(f.release))d.audio.whoosh();
    if(cross(f.hit)){
      this.hit=true;
      const hp=o.hp;
      this.landSuperHit(hp,dir,3.15,4.25);
      if(this.parried||this.done){this.root.visible=false;return;}
      if(o.hp<hp){
        d.fx.hitSpark(this.contact,1.44,true,dir);
        d.cam.shake(.24,.22);d.audio.thud();
        d.arena.cheer?.(.66);
      }
    }
    if(cross(f.hit+.565)){
      d.audio.thud();d.fx.dust?.(w.position,.63);d.cam.shake(.085,.10);
    }
    const open=ease(0,.38),stand=ease(1.94,3.14),pan=ease(3.59,4.81),out=ease(4.87,6.29);
    const mid=(o.x+this.casterTf.x)*.5;
    const near=this.mark+dir*.39,focus=near+(o.x-dir*.25-near)*pan;
    const span=Math.abs(o.x-this.mark);
    const wide=Math.max(4.37,2.25+span*1.12);
    const dist=3.35+.13*stand+Math.sin(Math.PI*pan)*(.95+span*.55);
    const center=mid+(focus-mid)*open*(1-out);
    const y=.62+.52*stand+.25*Math.sin(Math.PI*pan)-.20*out;
    d.cam.set(this.eye.set(center+dir*(1.81*(1-pan)-.18*pan),y+.51,
      wide+(dist-wide)*open*(1-out)),this.aim.set(center,y,.06),8.8,42);
    if(t>=f.end)this.done=true;
  }
  afterVisuals(){
    const rig=this.d.casterRig;
    if(!this.hold||!rig.reachGrip)return;
    for(const side of ["l","r"]){
      this.grip.set(side==="l" ? .104 : -.104,0,0);
      this.weight.localToWorld(this.grip);
      this.fingers.set(this.dir*.52,-1,0);
      rig.reachGrip(side,this.grip,this.hold,this.fingers);
    }
  }
  dispose(){
    this.root.removeFromParent();
    const owned=new Set();
    this.root.traverse(part=>{
      if(!part.geometry)return;
      owned.add(part.geometry);owned.add(part.material);
      if(part.material.map)owned.add(part.material.map);
    });
    for(const resource of owned)resource.dispose();
  }
}
superMoveRegistry.shishir=ShishirDumbbellThrow;

