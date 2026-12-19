/* Dwayne's fictional arcade cutscene. Everything here is a local visual prop;
   it never sends a request or accesses a phone, account, or payment service. */
const DWAYNE_LEDGER = Object.freeze({
  duration: 5, phone: 2.68, parry: 3.63, impact: 3.97,
  look: {skyTop:0x222d38,skyMid:0x52626c,skyBottom:0xb69573,fog:0x626b69,
    sunColor:0xffdbac,hemiSky:0xb6d9e7,hemiGround:0x655650,sun:.73,hemi:.88,exposure:.92},
  keys: [.96,1.08,1.19,1.40,1.50,1.63,1.74,1.90,2.14,2.25,2.37,2.54],
});
function dwayneEase(t,a,b) {
  const x=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return x*x*(3-2*x);
}
function dwayneInk(w,h,draw) {
  const tex=Xt(w,h,draw);
  tex.name="dwayne-arcade-ledger-ink";
  return tex;
}
function dwayneDeskSet() {
  const geo=new T(1,1,1);
  const material=(color,props={})=>new E({color,roughness:.78,...props});
  const iron=material(0x242d34), rubber=material(0x171f22), ash=material(0x977354), rim=material(0x533c32),
    brass=material(0xaa8863,{metalness:.35}), graphite=material(0x38434e,{metalness:.33,roughness:.50}),
    keys=material(0x141e22), led=material(0x8adbab,{emissive:0x60ad83,emissiveIntensity:.55});
  const desk=new x(), chair=new x(), laptop=new x(), lid=new x(), phone=new x();
  desk.name="dwayne-study-desk";chair.name="dwayne-desk-chair";laptop.name="dwayne-typing-laptop";
  phone.name="dwayne-opponent-phone";
  const box=(parent,w,h,d,mat,x,y,z)=>{
    const mesh=new C(geo,mat);
    mesh.scale.set(w,h,d);mesh.position.set(x,y,z);parent.add(mesh);
    return mesh;
  };
  // Narrow campus study desk, with cross-braces, a cork pad and brass feet.
  box(desk,1.19,.069,.73,ash,0,.738,0);
  box(desk,1.214,.033,.744,rim,0,.698,0);
  box(desk,.58,.006,.43,rubber,.035,.777,.01);
  for(const dx of [-.53,.53]) for(const dz of [-.30,.30]) {
    box(desk,.057,.70,.057,iron,dx,.354,dz);
    box(desk,.071,.032,.071,brass,dx,.025,dz);
  }
  box(desk,1.09,.049,.045,iron,0,.265,-.30);
  for(const dx of [-.53,.53])box(desk,.045,.043,.58,iron,dx,.347,0);
  for(const dx of [-.18,.18]) for(const dz of [-.19,.19]) box(chair,.041,.46,.041,iron,dx,.239,dz);
  box(chair,.455,.052,.436,iron,0,.466,0);
  box(chair,.438,.066,.419,ash,0,.514,0);
  for(const dz of [-.17,.17])box(chair,.043,.43,.043,iron,-.211,.719,dz);
  box(chair,.048,.19,.40,ash,-.216,.872,0);
  // Soft display glows are baked textures. Nothing redraws a canvas during a cast.
  const screen=dwayneInk(512,300,ctx=>{
    ctx.fillStyle="#121e27";ctx.fillRect(0,0,512,300);
    ctx.fillStyle="#273d47";ctx.fillRect(0,0,512,52);
    ctx.fillStyle="#8be2b5";ctx.fillRect(19,19,11,11);
    ctx.font="bold 23px monospace";ctx.fillText("PCCE ARCADE",44,33);
    ctx.fillStyle="#b9c4ba";ctx.font="20px monospace";ctx.fillText("MATCH LEDGER / DEMO MODE",24,94);
    ctx.strokeStyle="#476a63";ctx.lineWidth=2;ctx.strokeRect(24,118,464,130);
    ctx.fillStyle="#f2deae";ctx.font="bold 32px sans-serif";ctx.fillText("Stage transaction",44,161);
    ctx.fillStyle="#8be2b5";ctx.font="bold 25px monospace";ctx.fillText("READY     >  CONFIRM",44,209);
    ctx.fillStyle="#929d9b";ctx.font="16px monospace";ctx.fillText("LOCAL GAME SIMULATION",24,278);
  });
  const glass=new h({map:screen,toneMapped:false,side:2});
  box(laptop,.575,.029,.393,graphite,0,.02,0);
  box(laptop,.538,.009,.221,keys,0,.037,-.035);
  for(let r=0;r<4;r++)box(laptop,.477,.004,.005,brass,0,.043,-.107+r*.040);
  box(laptop,.14,.004,.079,graphite,0,.044,.112);
  box(laptop,.034,.009,.011,led,.216,.045,.116);
  const keyboardLight=box(laptop,.050,.010,.026,led,-.14,.049,-.065);
  lid.name="dwayne-laptop-hinge";lid.position.set(0,.034,-.182);laptop.add(lid);
  box(lid,.567,.346,.022,graphite,0,.170,0);
  box(lid,.527,.300,.009,glass,0,.169,.015);
  box(lid,.012,.012,.007,led,0,.324,.016);
  const body=box(phone,.143,.270,.023,iron,0,0,0);
  body.name="dwayne-phone-case";
  box(phone,.124,.244,.009,graphite,0,0,.015);
  const pending=dwayneInk(160,288,ctx=>{
    ctx.fillStyle="#15282d";ctx.fillRect(0,0,160,288);
    ctx.fillStyle="#b4dfcc";ctx.font="bold 20px sans-serif";ctx.fillText("ARCADE",12,38);
    ctx.font="19px sans-serif";ctx.fillText("New alert",12,126);ctx.fillText("Open >",12,158);
    ctx.strokeStyle="#75bd9d";ctx.strokeRect(12,178,136,6);
  });
  const debit=dwayneInk(160,288,ctx=>{
    ctx.fillStyle="#26323a";ctx.fillRect(0,0,160,288);
    ctx.fillStyle="#fde1ae";ctx.font="bold 19px sans-serif";ctx.fillText("ARCADE",12,38);
    ctx.fillStyle="#f9b797";ctx.font="900 32px sans-serif";ctx.fillText("-$1,000",10,130);
    ctx.fillStyle="#fff2da";ctx.font="17px sans-serif";ctx.fillText("DEDUCTED",12,160);
    ctx.fillStyle="#afc2ba";ctx.font="16px sans-serif";ctx.fillText("SIMULATED",12,246);
  });
  const phoneGlass=new h({map:pending,toneMapped:false});
  box(phone,.112,.223,.003,phoneGlass,0,0,.020);
  box(phone,.015,.055,.013,brass,.074,.059,0);
  box(phone,.041,.008,.006,rubber,0,.121,.022);
  const receipt=dwayneInk(640,272,ctx=>{
    ctx.fillStyle="#202b30";ctx.fillRect(5,5,630,262);
    ctx.strokeStyle="#dfa680";ctx.lineWidth=4;ctx.strokeRect(7,7,626,258);
    ctx.fillStyle="#392f31";ctx.fillRect(10,10,620,54);
    ctx.fillStyle="#ffc7a0";ctx.fillRect(26,27,16,16);
    ctx.font="bold 23px monospace";ctx.fillText("PCCE ARCADE  /  MATCH LEDGER",57,45);
    ctx.fillStyle="#fff2d6";ctx.font="bold 38px sans-serif";ctx.fillText("Debit confirmed",30,111);
    ctx.fillStyle="#ffb292";ctx.font="900 74px sans-serif";ctx.fillText("-$1,000",28,197);
    ctx.fillStyle="#a4bdb5";ctx.font="bold 20px monospace";ctx.fillText("DEDUCTED  /  SIMULATED GAME ALERT",30,242);
  });
  const alert=new C(new S(1.16,.493),new h({
    map:receipt,transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false
  }));
  alert.name="dwayne-simulated-1000-debit";alert.renderOrder=29;
  return {desk,chair,laptop,lid,phone,phoneGlass,debit,keyboardLight,alert,textures:[screen,pending,debit,receipt]};
}

class DwayneArcadeDebit extends ou {
  constructor(d) {
    super(d);
    this.root=new x();this.root.name="dwayne-arcade-debit-cutscene";
    Object.assign(this,dwayneDeskSet());
    this.desk.add(this.laptop);
    this.laptop.position.set(.045,.778,.01);
    this.root.add(this.desk,this.chair,this.phone,this.alert);
    d.scene.add(this.root);
    this.dir=d.caster.facing||1;
    this.home=d.caster.x;
    this.seat=this.home-.33*this.dir;
    this.other=d.target.x;
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*(Math.PI/2-.24)};
    this.eye=new O();this.aim=new O();this.hand=new O();this.focus=new O();this.palmL=new O();this.palmR=new O();this.local=new O();
    this.castHit=false;this.spoke=false;this.key=0;this.lookMix=-1;this.phaseName="arrival";
    this.phone.visible=false;this.alert.visible=false;this.root.visible=false;
  }
  parryOpen(){return this.t>=DWAYNE_LEDGER.parry&&this.t<DWAYNE_LEDGER.impact;}
  step(dt) {
    const d=this.d, c=d.caster,o=d.target, dir=this.dir, old=this.t, f=DWAYNE_LEDGER;
    if(this.parried){this.parryBurst();this.done=true;return;}
    const t=this.t=Math.min(f.duration,old+dt+1e-10);
    const cross=at=>old<at&&t>=at;
    const fade=dwayneEase(t,.09,.58)*(1-dwayneEase(t,4.27,4.93));
    const sit=dwayneEase(t,.32,.91)*(1-dwayneEase(t,4.10,4.76));
    const read=dwayneEase(t,f.phone,3.24), confirm=dwayneEase(t,2.42,2.68)*(1-dwayneEase(t,2.68,3.07));
    const typing=dwayneEase(t,.87,1.02)*(1-dwayneEase(t,2.46,2.71));
    const deskX=this.seat+dir*.61;
    this.root.visible=t>.09 && t<4.98;
    this.desk.position.set(deskX,-(1-fade)*.65,.34);
    this.desk.scale.y=1.12;
    this.desk.rotation.y=dir*.29;
    this.chair.position.set(this.seat-dir*.035,-(1-fade)*.55,.015);
    this.chair.rotation.y=dir>0?0:Math.PI;
    this.lid.rotation.x=1.60*(1-dwayneEase(t,.64,1.0))+ .23*dwayneEase(t,4.18,4.70);
    this.keyboardLight.visible=typing>.15;
    this.keyboardLight.position.x=.145*Math.sin(this.key*1.27);
    const hum=dwayneEase(t,.13,.85)*(1-dwayneEase(t,4.11,4.95));
    if(Math.abs(hum-this.lookMix)>.039||hum===0&&this.lookMix!==0){
      d.arena.setLook(hum?f.look:null,hum);this.lookMix=hum;
    }
    if(!this.spoke && cross(.19)) {
      this.spoke=true;d.audio.playClip(DWAYNE_VOICE,1);
      d.speech("caster",DWAYNE_BARK);
    }
    while(this.key<f.keys.length && t>=f.keys[this.key]){
      if(f.keys[this.key]>old)d.audio.sfx?.("button_clunk",.10,1.15+(this.key%4)*.08);
      this.key++;
    }
    if(cross(2.65))d.audio.sfx?.("beep",.23,1.12);
    if(cross(3.36))d.speech("target","Wait… what is this?");
    const left=Math.pow(Math.max(0,Math.sin(t*39)),3)*typing;
    const right=Math.pow(Math.max(0,Math.sin(t*39+2.73)),3)*typing;
    const idle=V(t,c.char.id);
    const seated=F(idle,{rootY:-.43,rootZ:.023,...B(-.43,.43,.42),hipsT:0,
      lThO:.12,rThO:.12,spineF:.19+.04*confirm,headF:.24,headT:.03,
      lShF:.94+.08*left,lShO:.12,lEl:1.03+.14*left,lWf:-.31-.13*left,lWr:-.78,lHand:.39+.22*left,
      rShF:.95+.10*right+.21*confirm,rShO:.10,rEl:1.03+.15*right-.08*confirm,
      rWf:-.37-.13*right,rWr:-.84,rHand:.42+.20*right+.22*confirm});
    this.casterPose=I(idle,seated,sit);
    this.casterTf.x=this.home+(this.seat-this.home)*sit;
    this.casterTf.z=.025*sit;
    this.casterTf.yaw=dir*(Math.PI/2-.24+.07*sit);
    this.phone.visible=t>f.phone && t<4.55 && !this.parried;
    if(!this.castHit){
      this.settleTarget(dt);
      const target=Kl(t,o.char.id);
      this.targetPose=I(target,F(target,{headF:.33,headT:-.11,spineF:.10,rShF:1.03,rShO:.16,rEl:1.34,rWf:.14,rHand:.44,
        lShF:.46,lEl:.83}),read);
    }else{
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),c.x);
    }
    if(cross(f.impact)){
      const hp=o.hp;
      this.landSuperHit(hp,dir,3,4.15);
      if(o.hp<hp){
        this.castHit=true;
        this.phoneGlass.map=this.debit;
        this.phoneGlass.needsUpdate=true;
        d.audio.sfx?.("error_beep",.35,1);
        d.audio.thud();
        d.cam.shake(.14,.21);
        d.fx.shockwave(this.focus.set(this.other,1.04,.18),0xe9a17e,.20,1.05,true);
        d.arena.cheer?.(.55);
      }
    }
    const show=dwayneEase(t,3.97,4.13)*(1-dwayneEase(t,4.67,4.98));
    this.alert.visible=this.castHit&&show>0;
    this.alert.material.opacity=show;
    this.alert.scale.setScalar(.90+show*.10);
    this.alert.position.set(this.other-dir*.85,1.67+show*.14,.39);
    const slide=dwayneEase(t,2.57,3.18),out=dwayneEase(t,4.49,4.95);
    const center=this.seat+dir*.32+(this.other-dir*.24-(this.seat+dir*.32))*slide;
    const mid=(this.home+this.other)*.5;
    const reaction=dwayneEase(t,3.91,4.31);
    const focus=center+(mid-center)*out+dir*.14*reaction*(1-out);
    d.cam.set(this.eye.set(focus-dir*.22,1.67+.25*slide+.35*out,3.41-.39*slide+.59*reaction+2.04*out),
      this.aim.set(focus,1.19+.23*slide,.07),4.8,42);
    this.phaseName=t<.91?"take-seat":t<2.55?"typing":t<f.phone?"confirm":t<f.impact?"check-phone":"debit";
    if(t>=f.duration)this.done=true;
  }
  afterVisuals(){
    if(!this.root.visible)return;
    const t=this.t, dir=this.dir;
    if(t>.91&&t<2.68) {
      this.d.casterRig.handWorld("l",this.palmL);
      this.d.casterRig.handWorld("r",this.palmR);
      this.local.copy(this.palmR).lerp(this.palmL,.33);
      this.desk.worldToLocal(this.local);
      // Small laptop adjustment, not a floating desk: keep it within the desk mat.
      const x=Math.max(-.19,Math.min(.20,this.local.x+dir*.054));
      this.laptop.position.x+=(x-this.laptop.position.x)*.22;
      const z=Math.max(-.15,Math.min(.16,this.local.z+.041));
      this.laptop.position.z+=(z-this.laptop.position.z)*.19;
    }
    if(this.phone.visible){
      this.d.targetRig.handWorld("r",this.hand);
      this.phone.position.copy(this.hand);
      this.phone.position.x-=dir*.043;
      this.phone.position.y+=.067;
      this.phone.position.z+=.043;
      this.phone.rotation.set(-.16,dir*.27,dir*(.13+.12*dwayneEase(t,4.04,4.26)));
      const lift=dwayneEase(t,DWAYNE_LEDGER.phone,2.91);
      this.phone.scale.setScalar(Math.max(.02,lift)*(1-.32*dwayneEase(t,4.32,4.58)));
    }
  }
  dispose(){
    if(this.disposed)return;
    this.disposed=true;
    this.root.removeFromParent();
    this.d.arena.setLook(null);
    const geometries=new Set(),materials=new Set();
    this.root.traverse(node=>{
      if(node.geometry)geometries.add(node.geometry);
      if(node.material)materials.add(node.material);
    });
    for(const g of geometries)g.dispose();
    for(const m of materials)m.dispose();
    for(const tex of this.textures)tex.dispose();
  }
}
superMoveRegistry.dwayne=DwayneArcadeDebit;
