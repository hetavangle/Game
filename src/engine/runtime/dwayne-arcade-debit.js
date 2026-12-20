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
  box(desk,.60,.006,.43,rubber,0,.777,.01);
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
    ctx.fillStyle="#b9c4ba";ctx.font="bold 25px monospace";ctx.fillText("> HACK ATTACK_",24,98);
    ctx.fillStyle="#f2deae";ctx.font="900 63px sans-serif";ctx.fillText("$1,000",24,170);
    ctx.fillStyle="#8be2b5";ctx.font="bold 24px monospace";ctx.fillText("TO  /  DWAYNE",24,217);
    ctx.fillStyle="#334f50";ctx.fillRect(24,253,464,15);
  });
  const glass=new h({map:screen,toneMapped:false});
  box(laptop,.575,.029,.393,graphite,0,.02,0);
  box(laptop,.538,.009,.221,keys,0,.037,-.035);
  const keyMat=material(0x435463);
  const keyCaps=[];
  for(let row=0;row<3;row++) for(let col=0;col<8;col++)
    keyCaps.push(box(laptop,.055,.009,.046,keyMat,(col-3.5)*.064,.046,-.103+row*.060));
  box(laptop,.227,.009,.030,keyMat,0,.046,.066);
  box(laptop,.14,.004,.079,graphite,0,.044,.112);
  box(laptop,.034,.009,.011,led,.216,.045,.116);
  const keyboardLight=box(laptop,.050,.010,.026,led,-.14,.049,-.065);
  // Leave room for the keycaps when the display folds down.
  box(laptop,.52,.035,.028,graphite,0,.050,-.182);
  lid.name="dwayne-laptop-hinge";lid.position.set(0,.068,-.182);laptop.add(lid);
  box(lid,.567,.346,.022,graphite,0,.170,0);
  const display=new C(new S(.527,.300),glass);
  display.position.set(0,.169,.012);
  lid.add(display);
  const progress=box(lid,.478,.015,.002,led,-.239,.058,.014);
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
  // Enlarge the phone notification beside the hand for the audience.
  const receipt=dwayneInk(640,366,ctx=>{
    const rect=(x,y,w,h,r,color)=>{
      ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
    };
    rect(2,2,636,362,38,"#9ae8c8");
    rect(6,6,628,354,34,"#0d1824");
    rect(31,26,56,56,16,"#81f6c1");
    ctx.fillStyle="#101c29";ctx.font="900 39px Arial";ctx.fillText("$",48,68);
    ctx.fillStyle="#e4fff2";ctx.font="bold 32px Arial";ctx.fillText("Campus Pay",105,65);
    ctx.fillStyle="#b3cbd0";ctx.font="25px Arial";ctx.fillText("Just now",509,63);
    ctx.fillStyle="#ff807b";ctx.font="900 99px Arial";ctx.fillText("-$1,000",27,187);
    ctx.fillStyle="#fff6ec";ctx.font="bold 36px Arial";ctx.fillText("Deducted from your wallet",32,239);
    ctx.fillStyle="#384b56";ctx.fillRect(32,262,576,2);
    ctx.fillStyle="#9debcf";ctx.font="bold 29px Arial";ctx.fillText("Paid to Dwayne",32,306);
    ctx.fillStyle="#abc2cb";ctx.font="bold 18px monospace";ctx.fillText("PCCE ARCADE  /  SIMULATED GAME ALERT",32,340);
  });
  const alert=new C(new S(1.32,.755),new h({
    map:receipt,transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false
  }));
  alert.name="dwayne-simulated-1000-debit";alert.renderOrder=29;
  return {desk,chair,laptop,lid,phone,phoneGlass,debit,keyboardLight,progress,keyCaps,alert,textures:[screen,pending,debit,receipt]};
}

class DwayneArcadeDebit extends ou {
  constructor(d) {
    super(d);
    this.root=new x();this.root.name="dwayne-arcade-debit-cutscene";
    Object.assign(this,dwayneDeskSet());
    this.desk.add(this.laptop);
    this.laptop.position.set(0,.778,.01);
    this.root.add(this.desk,this.chair,this.phone,this.alert);
    d.scene.add(this.root);
    this.dir=d.caster.facing||1;
    this.home=d.caster.x;
    this.seat=this.home-this.dir*Math.max(.33,1.65-Math.abs(d.target.x-this.home));
    // The screen's local +Z faces back along Dwayne's seated sightline.
    this.seatedYaw=this.dir*(Math.PI/2-.105);
    this.seatZ=.025;
    this.desk.rotation.y=this.seatedYaw+Math.PI;
    this.desk.position.set(this.seat+.45*Math.sin(this.seatedYaw),0,this.seatZ+.45*Math.cos(this.seatedYaw));
    this.desk.scale.y=1.032;
    // Hip joint is at .517 while seated. Keep the cushion under the thighs.
    this.chair.scale.y=.70;
    this.chair.rotation.y=this.seatedYaw-Math.PI/2;
    this.chair.position.set(this.seat-.035*Math.sin(this.seatedYaw),0,this.seatZ-.035*Math.cos(this.seatedYaw));
    this.other=d.target.x;
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*(Math.PI/2-.24)};
    this.eye=new O();this.aim=new O();this.hand=new O();this.focus=new O();
    this.thumbDirection=new O();
    this.keyGoal=new O();
    this.keyDirection=new O();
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
    const spring=(age,freq,damp)=>age<=0?0:Math.exp(-damp*age)*Math.sin(freq*age);
    const settle=(age,freq,damp)=>age<=0?0:1-Math.exp(-damp*age)*(Math.cos(freq*age)+(damp/freq)*Math.sin(freq*age));
    const deskBump=spring(t-2.65,34,13);
    this.root.visible=t>.09 && t<4.98;
    const deskSettle=t<.58?settle(t-.09,13,6.5):fade;
    this.desk.position.y=Math.min(.025,-(1-deskSettle)*.91)-.018*Math.abs(deskBump);
    this.chair.position.y=Math.min(.020,-(1-deskSettle)*.55);
    const open=settle(t-.44,14,6.4)*(1-dwayneEase(t,4.22,4.67));
    this.lid.rotation.x=Math.PI/2-(Math.PI/2+.18)*open+.065*deskBump;
    this.keyboardLight.visible=typing>.15;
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
    // Start each wrist's downstroke just before the matching key click.
    const stroke=this.key?1-dwayneEase(t-f.keys[this.key-1],0,.105):0;
    const keyBounce=this.key?spring(t-f.keys[this.key-1],38,16):0;
    const down=this.key<f.keys.length?dwayneEase(t-f.keys[this.key],-.066,0):0;
    const left=(this.key%2===1?stroke:down)*typing, right=(this.key%2===0?stroke:down)*typing;
    const selected=(this.key%3)*8+(this.key%2===1?2:5);
    this.keyCaps.forEach((cap,i)=>{cap.position.y=.046-(i===selected ? .007*stroke-.002*keyBounce : 0);});
    this.keyboardLight.position.copy(this.keyCaps[selected].position);
    this.keyboardLight.position.y+=.005;
    const load=Math.max(.005,this.key/f.keys.length);
    this.progress.scale.x=.478*load;
    this.progress.position.x=-.239+.239*load;
    if(cross(2.65))d.audio.sfx?.("beep",.28,1.12);
    if(cross(2.81))d.audio.sfx?.("beep",.22,1.42);
    const idle=V(t,c.char.id);
    const seated=F(idle,{rootY:-.43,rootZ:.023,...B(-.43,.43,.42),hipsT:0,
      lThO:.12,rThO:.12,spineF:.15+.065*confirm,headF:.20+.042*Math.sin(t*9)*typing-.20*read,headT:.03,
      lShF:(dir>0 ? .65 : .79)-.055*left,lShO:-.55,lShT:dir>0 ? .095 : .37,lEl:dir>0 ? 1.31 : 1.01,
      lWf:-.31-.13*left,lWr:-.78,lHand:.39+.22*left,
      rShF:(dir>0 ? 1.13 : .89)-.06*right+.06*confirm,rShO:dir>0 ? -.29 : -.38,
      rShT:dir>0 ? -.45 : -.37,rEl:(dir>0 ? .74 : 1.10)-.11*confirm,
      rWf:-.37-.13*right,rWr:-.84,rHand:.42+.20*right+.22*confirm});
    this.casterPose=I(idle,seated,sit);
    this.casterTf.x=this.home+(this.seat-this.home)*sit;
    this.casterTf.z=this.seatZ*sit;
    this.casterTf.yaw=dir*(Math.PI/2-.24)*(1-sit)+this.seatedYaw*sit;
    this.phone.visible=t>f.phone && t<4.55 && !this.parried;
    if(!this.castHit || t<4.25){
      this.settleTarget(dt);
      const target=V(t,o.char.id);
      const reach=dwayneEase(t,2.35,2.71)*(1-read);
      const startle=this.castHit?dwayneEase(t,3.97,4.15):0;
      const fetch=F(target,{spineT:.19,headF:.27,lShF:.09,lEl:.36,lShO:.20,rShF:.38,rEl:1.02});
      const reading=F(target,{headF:.29-.36*startle,headT:-.08,spineF:.06-.30*startle,
        lShF:1.43+.09*startle,lShO:dir>0?-.20:-.08,lShT:dir>0?-.21:-.90,
        lEl:.64-.12*startle,lWf:.14,lHand:.44,
        rShF:.49+.84*startle,rShO:.28+.54*startle,rEl:.93,rHand:.92});
      this.targetPose=I(I(target,fetch,reach),reading,read);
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
        d.audio.kaching?.(.46);
        d.audio.thud();
        d.cam.shake(.14,.21);
        d.fx.shockwave(this.focus.set(this.other,1.04,.18),0xe9a17e,.20,1.05,true);
        d.arena.cheer?.(.55);
      }
    }
    const show=dwayneEase(t,3.97,4.085)*(1-dwayneEase(t,4.72,4.96));
    const pop=t>=3.97?settle(t-3.97,19,6.8):0;
    this.alert.visible=this.castHit&&show>0;
    this.alert.material.opacity=show;
    this.alert.scale.setScalar(Math.max(.01,.58+pop*.42*(1-dwayneEase(t,4.72,4.96)*.35)));
    this.alert.position.set(this.other-dir*(.58+.69*show),1.40+.12*pop,.25);
    const slide=dwayneEase(t,2.37,3.13),out=dwayneEase(t,4.56,4.98);
    const center=this.seat+dir*.31+(this.other-dir*.59-(this.seat+dir*.31))*slide;
    const mid=(this.home+this.other)*.5;
    const reaction=dwayneEase(t,4.16,4.52);
    const focus=center+(mid-center)*out+dir*.14*reaction*(1-out);
    const span=Math.abs(this.home-this.other);
    const pull=4*slide*(1-slide)*Math.min(2.7,span*.30);
    d.cam.set(this.eye.set(focus-dir*(1.63-1.49*slide),1.88-.01*slide+.35*out,
      3.22-.24*slide+pull+.63*reaction+Math.max(1.82,span*.91)*out),
      this.aim.set(focus,.97+.41*slide,.07),7.6,42);
    this.phaseName=t<.91?"take-seat":t<2.55?"typing":t<f.phone?"confirm":t<f.impact?"check-phone":"debit";
    if(t>=f.duration)this.done=true;
  }
  afterVisuals(){
    if(!this.root.visible)return;
    const t=this.t, dir=this.dir;
    const rig=this.d.casterRig;
    const weight=dwayneEase(t,.68,.94)*(1-dwayneEase(t,2.65,3.09));
    if(weight && rig.reachGrip){
      // Each hand travels to its next row during the upstroke. Key times
      // match the keycap depression and click in step().
      const keys=DWAYNE_LEDGER.keys;
      this.laptop.updateWorldMatrix(true,false);
      this.keyDirection.set(0,-.48,-1).transformDirection(this.laptop.matrixWorld);
      for(let i=0;i<2;i++){
        let index=i;
        while(index+2<keys.length && t>keys[index]+.05)index+=2;
        const key=n=>this.keyCaps[((n+1)%3)*8+(i===0?2:5)].position;
        const goal=this.keyGoal.copy(key(index));
        if(index>=2)goal.lerp(key(index-2),1-dwayneEase(t,keys[index-2]+.05,keys[index]-.045));
        const press=dwayneEase(t,keys[index]-.075,keys[index])*(1-dwayneEase(t,keys[index],keys[index]+.05));
        goal.y+=.109-.036*press;
        goal.z+=.143;
        this.laptop.localToWorld(goal);
        this.thumbDirection.set(i===0?1:-1,0,0).transformDirection(this.laptop.matrixWorld);
        rig.reachGrip(i===0?"l":"r",goal,weight,this.keyDirection,this.thumbDirection);
      }
    }
    if(this.alert.visible && this.d.cam.camera) this.alert.quaternion.copy(this.d.cam.camera.quaternion);
    if(this.phone.visible){
      this.d.targetRig.handWorld("l",this.hand);
      this.phone.position.copy(this.hand);
      this.phone.position.x-=dir*.043;
      this.phone.position.y+=.067;
      this.phone.position.z+=.043;
      const buzz=Math.sin((t-2.68)*71)*Math.exp(-Math.max(0,t-2.68)*6.5)*(1-dwayneEase(t,2.70,3.15));
      const shock=t>=3.97?Math.exp(-(t-3.97)*8)*Math.sin((t-3.97)*28):0;
      this.phone.position.x+=.015*buzz-.026*shock;
      this.phone.position.y+=.018*Math.abs(shock);
      this.phone.rotation.set(-.16-.14*shock,dir*.27,dir*(.13+.12*dwayneEase(t,4.04,4.26)+.20*shock));
      const lift=dwayneEase(t,DWAYNE_LEDGER.phone,2.91);
      this.phone.scale.setScalar(Math.max(.02,lift)*(1-dwayneEase(t,4.27,4.55)));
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
