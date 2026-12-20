/* Akash's fictional cricket cinematic; ball geometry and timing are shared by both facings. */
const AKASH_DRIVE=Object.freeze({duration:7.4,bowl:2.18,bounce:2.89,wicket:3.56,release:5.20,impact:6.02,sweet:.56});
const akashDriveClamp=x=>Math.max(0,Math.min(1,x));
function akashDriveEase(t,a,b){const u=akashDriveClamp((t-a)/(b-a));return u*u*(3-2*u);}
const akashDrivePulse=(t,a,b,c)=>akashDriveEase(t,a,b)*(1-akashDriveEase(t,b,c));
function akashDriveShift(t){
  return -.078*akashDrivePulse(t,2.05,2.83,3.31)+.107*akashDrivePulse(t,2.94,3.38,3.92)
    -.062*akashDrivePulse(t,4.37,4.96,5.25)+.185*akashDrivePulse(t,4.95,5.34,6.19);
}
function akashDriveArc(out,from,to,duration,age,gravity){
  const t=Math.max(0,Math.min(duration,age)),u=t/duration;
  return out.set(from.x+(to.x-from.x)*u,from.y+(to.y-from.y)*u+gravity*t*(duration-t)*.5,from.z+(to.z-from.z)*u);
}

function akashDriveProps(){
  const bat=new x(),ball=new x(),pitch=new x(),wicket=new x();
  bat.name="akash-willow-bat";ball.name="akash-red-seam-ball";pitch.name="akash-cricket-crease";
  const willowInk=Xt(128,512,ctx=>{
    ctx.fillStyle="#d6ae76";ctx.fillRect(0,0,128,512);
    for(let i=0;i<38;i++){
      const x=i*3.4,wiggle=(i%5-2)*.49;
      ctx.strokeStyle=i%5===0?"#98704d":i%3===0?"#e4c496":"#c49c6b";
      ctx.lineWidth=.7+(i%3)*.45;
      ctx.beginPath();ctx.moveTo(x-2,0);ctx.lineTo(x+wiggle,195);ctx.lineTo(x+1.2,372);ctx.lineTo(x+wiggle*2,512);ctx.stroke();
    }
    ctx.fillStyle="#1b3a33";ctx.fillRect(20,38,88,69);
    ctx.fillStyle="#dfb871";ctx.fillRect(24,43,80,3);ctx.fillRect(24,100,80,3);
    ctx.textAlign="center";ctx.fillStyle="#f1dbb0";ctx.font="bold 29px Georgia";ctx.fillText("PCCE",64,76);
    ctx.font="bold 12px monospace";ctx.fillText("WILLOW",64,93);
  });
  const wood=new E({color:0xd2a56b,roughness:.74});
  const face=new E({color:0xffffff,map:willowInk,roughness:.66});
  const rubber=new E({color:0x223a32,roughness:.94});
  const wrap=new E({color:0x485e46,roughness:.88});
  const ferrule=new E({color:0xaa8450,roughness:.65,metalness:.21});
  const leather=new E({color:0x7f1a20,roughness:.46});
  const seam=new E({color:0xd5ae83,roughness:.87});
  const chalk=new E({color:0xded0ae,roughness:.98,transparent:true,opacity:.8});
  const pitchMat=new E({color:0x987c58,roughness:1,transparent:true,opacity:.76});
  const boxGeo=new T(1,1,1), tubeGeo=new D(1,1,1,14), ballGeo=new w(1,20,14);
  const bandGeo=new pe(1,.047,5,18),stitchGeo=new pe(1,.032,5,36);
  const bladeShape=new Ne();
  bladeShape.moveTo(-.046,.18);bladeShape.lineTo(-.091,.31);bladeShape.lineTo(-.105,.68);
  bladeShape.lineTo(-.096,.80);bladeShape.lineTo(-.072,.825);bladeShape.lineTo(.075,.825);
  bladeShape.lineTo(.098,.80);bladeShape.lineTo(.105,.68);bladeShape.lineTo(.091,.31);
  bladeShape.lineTo(.046,.18);bladeShape.lineTo(-.046,.18);
  const bladeGeo=new qe(bladeShape,{depth:.047,bevelEnabled:true,bevelSize:.008,bevelThickness:.007,bevelSegments:1,steps:1,curveSegments:1});
  const geometries=[boxGeo,tubeGeo,ballGeo,bandGeo,stitchGeo,bladeGeo];
  const materials=[wood,face,rubber,wrap,ferrule,leather,seam,chalk,pitchMat];
  const piece=(parent,geometry,material,sx,sy,sz,px,py,pz)=>{
    const mesh=new C(geometry,material);mesh.scale.set(sx,sy,sz);mesh.position.set(px,py,pz);
    mesh.castShadow=false;mesh.receiveShadow=false;parent.add(mesh);return mesh;
  };
  const box=(parent,mat,sx,sy,sz,x,y,z)=>piece(parent,boxGeo,mat,sx,sy,sz,x,y,z);
  piece(bat,bladeGeo,wood,1,1,1,0,0,-.023);
  box(bat,face,.166,.478,.003,0,.554,.028);
  const back=box(bat,wood,.094,.503,.022,0,.523,-.038);back.rotation.x=.012;
  piece(bat,tubeGeo,wood,.029,.39,.029,0,.053,0);
  piece(bat,tubeGeo,rubber,.032,.286,.032,0,.014,0);
  piece(bat,tubeGeo,ferrule,.036,.040,.036,0,.171,0);
  piece(bat,tubeGeo,wrap,.036,.023,.036,0,-.128,0);
  for(let i=0;i<8;i++){
    const ring=piece(bat,bandGeo,wrap,.031,.031,.031,0,-.102+i*.029,0);ring.rotation.x=Math.PI/2;
  }
  piece(ball,ballGeo,leather,.077,.077,.077,0,0,0);
  for(const z of [-.012,.012])piece(ball,stitchGeo,seam,.076,.076,.073,0,0,z);
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7;
    const stitch=box(ball,seam,.012,.003,.021,.076*Math.cos(a),.076*Math.sin(a),0);
    stitch.rotation.z=a;
  }
  const mat=box(pitch,pitchMat,1,.018,.95,0,.013,0);
  const endA=box(pitch,chalk,.027,.008,.92,0,.028,0);
  const endB=box(pitch,chalk,.027,.008,.92,0,.028,0);
  const sideA=box(pitch,chalk,1,.006,.019,0,.025,-.437);
  const sideB=box(pitch,chalk,1,.006,.019,0,.025,.437);
  const stumps=[-.128,0,.128].map(z=>piece(wicket,tubeGeo,wood,.021,.64,.021,0,.334,z));
  const bails=[-.068,.068].map(z=>{
    const bail=new x();
    wicket.add(bail);
    const spindle=piece(bail,tubeGeo,wood,.013,.16,.013,0,0,0);
    const barrel=piece(bail,tubeGeo,ferrule,.022,.084,.022,0,0,0);
    spindle.rotation.x=barrel.rotation.x=Math.PI/2;
    bail.position.set(0,.672,z);
    return bail;
  });
  pitch.add(wicket);
  return {bat,ball,pitch,wicket,stumps,bails,mat,endA,endB,sideA,sideB,chalk,pitchMat,geometries,materials,willowInk};
}

class AkashStraightDrive extends ou{
  constructor(d){
    super(d);
    this.root=new x();this.root.name="akash-straight-drive";
    Object.assign(this,akashDriveProps());
    this.root.add(this.pitch,this.bat,this.ball);d.scene.add(this.root);this.root.visible=false;
    this.dir=d.caster.facing||1;
    this.startHome=d.caster.x;this.startOther=d.target.x;
    // Back up into a short crease even if the super starts at point-blank range.
    const raw=(this.startOther-this.startHome)*this.dir;
    const half=Math.max(1.20,Math.min(2.05,raw*.5));
    const mid=Math.min(6.15-half,Math.max(-6.15+half,(this.startHome+this.startOther)/2));
    this.home=mid-this.dir*half;this.other=mid+this.dir*half;
    this.hand=new O();this.bowlHand=new O();this.ballFrom=new O();this.bouncePoint=new O();
    this.contactPoint=new O();this.hitPoint=new O();this.aim=new O();this.up=new O(0,1,0);
    this.cameraEye=new O();this.cameraLook=new O();
    this.supportGoal=new O();this.batFrom=new O();this.batTo=new O();this.batCenter=new O();this.supportFinger=new O();this.supportThumb=new O();
    this.held=false;this.bowled=false;this.bounced=false;this.out=false;this.thrown=false;this.hit=false;
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*(Math.PI/2-.14)};
    this.bowlerTf={x:this.other,y:0,z:0,yaw:-this.dir*(Math.PI/2-.17)};
    this.targetTf=this.bowlerTf;
  }
  parryOpen(){return this.t>=AKASH_DRIVE.impact-.34 && this.t<AKASH_DRIVE.impact;}
  step(dt){
    if(this.parried){this.root.visible=false;this.parryBurst();this.done=true;return;}
    const f=AKASH_DRIVE,t=this.t=Math.min(f.duration,this.t+dt+1e-10);
    const d=this.d,dir=this.dir,s=d.caster,o=d.target;
    const ease=(a,b)=>akashDriveEase(t,a,b);
    const beat=(a,b,c)=>akashDrivePulse(t,a,b,c);
    const crease=ease(.08,.69), reset=ease(6.31,7.32);
    const set=ease(.13,.63)*(1-reset);
    const load=beat(2.05,2.83,3.31);
    const miss=beat(2.94,3.38,3.92);
    const look=beat(3.50,3.94,4.39);
    const anger=beat(4.02,4.49,5.24);
    const tense=beat(4.21,4.48,4.83);
    const wind=beat(4.37,4.96,5.25);
    const throwBody=beat(4.95,5.34,6.19);
    const stride=ease(4.75,5.23)*(1-ease(5.91,6.62));
    const shift=akashDriveShift(t);
    const height=-.105-.041*load-.077*miss-.071*anger-.066*throwBody;
    this.root.visible=t>.06&&t<7.34;
    const batter=V(t,s.char.id);
    this.casterPose=I(batter,F(batter,{
      rootY:height,...B(height,.24+.18*stride-shift,-.24-shift,.079*beat(4.83,5.01,5.22),.06*throwBody),
      hipsT:-.17-.23*load+.35*miss-.19*wind+.37*throwBody,
      spineF:.16+.20*miss-.09*look+.15*anger-.28*wind+.36*throwBody,
      spineT:-.14-.29*load+.36*miss-.40*look-.46*wind+.64*throwBody,
      headT:.31+.22*load-.37*miss-1.46*look+.29*wind-.63*throwBody,
      headF:.015+.27*beat(2.25,2.98,3.38)+.31*look+.025*anger-.14*wind-.19*throwBody,
      headS:.14*look-.105*anger,
      rShF:.75+.62*load+1.19*wind+1.15*throwBody,rEl:1.25+.43*wind-.92*throwBody,
      rShO:.26+.55*wind,rHand:.14+.77*throwBody,
      lShF:.89+.55*load+.78*wind-.53*throwBody-.59*tense,lShO:.14+.42*throwBody+.27*tense,
      lEl:1.31+.47*anger-.86*tense-.92*wind,lHand:.16-.15*anger+.59*wind
    }),set);
    if(dir<0) {
      for(const joint of ["ShF","ShO","El","Hand"]){
        const pose=this.casterPose,l="l"+joint,r="r"+joint;
        [pose[l],pose[r]]=[pose[r],pose[l]];
      }
    }
    this.casterTf.x=this.startHome+(this.home-this.startHome)*crease*(1-reset)+dir*shift;
    this.casterTf.yaw=dir*(Math.PI/2-.21-.19*load-.55*look-.2*wind+.22*throwBody);
    if(!this.hit){
      this.settleTarget(dt);
      const base=V(t,o.char.id);
      const gather=beat(.63,1.61,2.26),over=beat(1.56,2.09,2.45);
      const follow=beat(2.04,2.48,3.19),celebrate=beat(3.57,4.04,4.91),guard=ease(4.89,5.75);
      const lean=.13*follow-.084*gather;
      const y=-.08-.056*gather-.078*follow-.07*guard;
      this.targetPose=I(base,F(base,{
        rootY:y,...B(y,.24-lean,-.25-lean,0,.088*follow),
        spineF:-.16*gather+.49*follow-.13*celebrate+.21*guard,
        spineT:-.28*gather+.51*follow,headF:.09+.17*follow-.17*celebrate,
        rShF:.60+2.30*over+1.17*follow+1.83*celebrate+.76*guard,rShO:.24+.47*celebrate,
        rEl:1.39-1.25*over-1.06*follow-.83*celebrate+.33*guard,rHand:.15+.62*follow,
        lShF:.64+1.48*gather+1.69*celebrate+.74*guard,lShO:.25+.41*follow+.33*celebrate,
        lEl:1.34-.81*gather-.82*celebrate+.35*guard
      }),ease(.30,.87));
      this.bowlerTf.x=this.startOther+(this.other-this.startOther)*crease-dir*lean;
      this.bowlerTf.yaw=-dir*(Math.PI/2-.20-.27*gather+.36*follow);
    }else if(o.state!=="frozen")o.update(et(),s.x);

    const span=Math.abs(this.other-this.home);
    const laneBegin=this.home-dir*.68,laneEnd=this.other+dir*.24;
    const length=Math.abs(laneEnd-laneBegin),centerPitch=(laneBegin+laneEnd)*.5;
    this.pitch.position.set(centerPitch,0,.18);
    this.mat.scale.x=this.sideA.scale.x=this.sideB.scale.x=length;
    this.endA.position.x=laneBegin-centerPitch;this.endB.position.x=laneEnd-centerPitch;
    this.wicket.position.set(this.home-dir*.57-centerPitch,0,.20);
    this.wicket.rotation.y=dir*.69;
    const show=ease(.08,.51)*(1-ease(6.65,7.24));
    this.pitch.visible=show>.005;this.pitchMat.opacity=.62*show;this.chalk.opacity=.86*show;
    this.wicket.scale.y=show;
    if(!this.challenge && t>=.78){this.challenge=true;d.speech?.("caster","Go on. Bowl.");}
    this.ball.visible=t>.32&&t<7.19;
    this.ball.scale.setScalar(ease(.32,.47));
    if(!this.bowled&&t>=f.bowl){
      this.bowled=true;
      if(this.held)this.ballFrom.copy(this.bowlHand);
      else d.targetRig.handWorld("r",this.ballFrom);
      this.bouncePoint.set(this.home+dir*span*.42,.099,.39);
      this.contactPoint.set(this.home-dir*.57,.49,.38);
      d.audio.whoosh();
    }
    if(this.bowled){
      if(t<f.bounce)akashDriveArc(this.ball.position,this.ballFrom,this.bouncePoint,f.bounce-f.bowl,t-f.bowl,7.6);
      else if(t<f.wicket)akashDriveArc(this.ball.position,this.bouncePoint,this.contactPoint,f.wicket-f.bounce,t-f.bounce,5.5);
      else this.breakWicket(t-f.wicket);
      this.ball.rotation.set((t-f.bowl)*12,dir*.48,dir*(t-f.bowl)*5.6);
      if(!this.bounced&&t>=f.bounce){
        this.bounced=true;d.audio.plop?.();
        d.fx.particles.emit(this.bouncePoint,{count:5,speed:1.1,color:0xb99663,life:.24,size:.029,gravity:3.6,drag:1.25});
      }
    }
    this.animateBat(t);
    if(t>=f.impact&&!this.hit){
      this.hit=true;this.targetTf=null;this.targetPose=null;
      const hp=o.hp;
      this.landSuperHit(hp,dir,3.08,4);
      if(o.hp<hp){
        o.x=this.other;
        d.fx.hitSpark(this.hitPoint,1,false,dir);
        d.cam.shake(.18,.21);d.audio.thud();
      }
      if(this.parried)this.root.visible=false;
    }
    const close=ease(2.11,3.31)*(1-ease(4.48,5.43));
    const center=(this.home+this.other)*.5-dir*span*.43*close+dir*.28*beat(5.18,6.09,6.8);
    const depth=Math.max(4.35,span*1.26+1.37);
    d.cam.set(this.cameraEye.set(center-dir*(.35+.77*close),2.03-.47*close,depth+(3.76-depth)*close),
      this.cameraLook.set(center,1.24-.33*close,.11),6.4,43);
    if(t>=f.duration)this.done=true;
  }
  breakWicket(age){
    const dir=this.dir,d=this.d;
    if(!this.out){
      this.out=true;
      d.audio.thud();d.audio.sfx?.("button_clunk",.46,1.38);d.cam.shake(.072,.115);
    }
    // The middle stump pivots at the pitch. The bails fall separately.
    const lean=1.39*akashDriveEase(age,0,.32)+.11*akashDrivePulse(age,.32,.37,.53);
    const middle=this.stumps[1];
    middle.rotation.z=dir*lean;
    middle.position.set(-dir*.32*Math.sin(lean),.014+.32*Math.cos(lean),0);
    for(let i=0;i<2;i++){
      const side=i?1:-1,b=this.bails[i];
      const u=Math.min(age,1.1);
      b.position.set(-dir*(.28+.28*i)*u,Math.max(.053,.672+(2.27+i*.68)*u-4.9*u*u),side*(.068+.64*u));
      b.rotation.z=dir*(i?8:-11)*Math.min(age,.77);
      b.rotation.y=side*1.6*u;
    }
    const u=Math.min(age,1.6),roll=1-Math.exp(-u*1.82);
    this.ball.position.set(this.contactPoint.x+dir*.91*roll,
      Math.max(.10,.49+1.19*u-4.9*u*u),.38+.68*roll);
  }

  animateBat(t){
    const f=AKASH_DRIVE,dir=this.dir,bat=this.bat;
    const heldTime=Math.min(t,f.release);
    const ease=(a,b)=>akashDriveEase(heldTime,a,b);
    const beat=(a,b,c)=>akashDrivePulse(heldTime,a,b,c);
    bat.visible=t>.18&&t<7.19;
    bat.scale.setScalar(1);
    // Angle runs from the toe pointing down, through a missed drive, to
    // a low pause as Akash looks back. The final lift is a separate throw.
    const tap=beat(.65,.98,1.24)+beat(1.29,1.52,1.76);
    const lift=beat(1.81,2.84,3.29),drive=beat(2.95,3.46,3.97);
    const glare=beat(4.02,4.49,4.87);
    const cock=ease(4.39,4.96),cast=ease(4.96,5.31);
    const recoil=beat(3.54,3.97,4.46);
    const angle=-.32+.26*tap-2.05*lift+1.58*drive-.31*glare-1.79*cock-1.37*cast;
    const handX=.32-.24*lift+.23*drive-.15*glare-.27*recoil-.54*cock+.81*cast;
    const handY=1.015-.15*tap+.28*lift+.11*drive-.035*glare+.11*recoil+.47*cock+.012*cast;
    // Clear the near hip as he pulls the bat back past his shirt.
    const handZ=.135+.11*lift-.09*drive+.13*cock+.19*beat(3.58,4.32,4.98);
    const origin=t<f.release?this.casterTf.x:this.home+dir*akashDriveShift(f.release);
    bat.position.set(origin+dir*handX,handY,handZ);
    const roll=dir*(angle-Math.PI);
    bat.rotation.set(0,-dir*(.70+.65*drive),roll,"ZXY");
    this.aim.copy(this.up).applyQuaternion(bat.quaternion);
    if(t<f.release)return;
    // Rotate around the willow's centre of mass once the handle leaves
    // the palm. End the arc with the broad part of the blade at the chest.
    const center=.39,age=t-f.release,flight=f.impact-f.release;
    const endAngle=-Math.PI*3.5;

    if(!this.thrown){
      this.thrown=true;
      this.batFrom.copy(bat.position).addScaledVector(this.aim,center);
      this.hitPoint.set(this.other,1.27,.16);
      this.batTo.copy(this.hitPoint);
      this.batTo.x-=dir*(f.sweet-center);
      this.d.audio.whoosh();
    }
    const fall=Math.max(0,age-flight);
    const spin=angle+(endAngle-angle)*Math.min(1,age/flight)-Math.PI*(1-Math.exp(-fall*4));
    bat.rotation.set(0,-dir*(.70+.61*akashDriveEase(t,f.release,f.impact)),dir*(spin-Math.PI),"ZXY");
    this.aim.copy(this.up).applyQuaternion(bat.quaternion);
    akashDriveArc(this.batCenter,this.batFrom,this.batTo,flight,age,2.25);
    if(fall>0){
      this.batCenter.x-=dir*1.13*(1-Math.exp(-fall*2.3));
      this.batCenter.z+=.65*(1-Math.exp(-fall*4));
      const floor=.082+.54*Math.abs(this.aim.y);
      this.batCenter.y=Math.max(floor,this.batTo.y+1.04*fall-5.5*fall*fall);
      if(t>6.84){
        for(const mat of this.materials){
          if(mat===this.pitchMat || mat===this.chalk)continue;
          mat.transparent=true;
          mat.opacity=1-akashDriveEase(t,6.84,7.19);
        }
      }
    }
    bat.position.copy(this.batCenter).addScaledVector(this.aim,-center);
  }
  afterVisuals(){
    if(!this.root.visible)return;
    const t=this.t,dir=this.dir,f=AKASH_DRIVE;
    if(this.ball.visible&&!this.bowled){
      const rig=this.d.targetRig;
      rig.handWorld("r",this.bowlHand);
      this.bowlHand.x-=dir*.035;this.bowlHand.y+=.015;this.bowlHand.z+=.041;
      this.ball.position.copy(this.bowlHand);this.held=true;
      this.ball.rotation.set(.21,dir*.43,dir*t*.72);
    }
    if(!this.bat.visible)return;
    if(this.thrown){
      // Lead the released handle with the empty hand, then let the elbow fold.
      const u=akashDriveEase(t,f.release,5.53);
      const weight=1-akashDriveEase(t,5.31,5.73);
      if(weight>0){
        this.supportGoal.set(this.casterTf.x+dir*(.385+.18*u),1.54-.38*u,.32-.15*u);
        this.d.casterRig.reachGrip?.(dir>0?"r":"l",this.supportGoal,weight,this.supportFinger.set(dir,-.16-.6*u,0));
      }
      return;
    }
    const rig=this.d.casterRig,bat=this.bat;
    const grip=akashDriveEase(t,.18,.54);
    const support=grip*(1-akashDriveEase(t,3.48,3.80));
    const near=dir===1?"r":"l",far=dir===1?"l":"r";
    rig.handWorld(near,this.hand);
    bat.position.lerp(this.hand,1-grip);
    // The models have rigid palms. Aim across the grip with both thumbs
    // along the handle, then release the support hand before winding up.
    for(const side of [near,far]){
      const weight=side===near?grip:support;
      if(!weight)continue;
      const sign=side===near?1:-1;
      this.supportFinger.set(dir*.31,.11,-sign).projectOnPlane(this.aim).normalize();
      this.supportThumb.copy(this.aim).multiplyScalar(-1);
      this.supportGoal.copy(bat.position).addScaledVector(this.aim,sign*.058)
        .addScaledVector(this.supportFinger,-.069);
      rig.reachGrip?.(side,this.supportGoal,weight,this.supportFinger,this.supportThumb);
    }
  }
  dispose(){
    this.root.removeFromParent();
    for(const item of this.geometries)item.dispose();
    for(const item of this.materials)item.dispose();
    this.willowInk.dispose();
  }
}
superMoveRegistry.akash=AkashStraightDrive;
