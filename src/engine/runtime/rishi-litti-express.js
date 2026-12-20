/* Rishi's fictional canteen super. One hit, timed around a deadpan canteen handoff. */
const RISHI_LITTI = Object.freeze({duration:6, finalRelease:4.26, impact:5.02});
const rishiLitClamp = value => Math.max(0,Math.min(1,value));
function rishiLitEase(t,start,end){
  const u=rishiLitClamp((t-start)/(end-start));
  return u*u*(3-2*u);
}
const rishiLitPulse=(t,a,b,c)=>rishiLitEase(t,a,b)*(1-rishiLitEase(t,b,c));

function rishiLitProps(){
  const cart=new x(), board=new x(), final=new x(), spoon=new x(), drizzle=new x(), steam=new x();
  const dark=new E({color:0x253739,roughness:.78});
  const teal=new E({color:0x377976,roughness:.71});
  const cream=new E({color:0xdcb978,roughness:.62});
  const leaf=new E({color:0x566733,roughness:.86});
  const chutney=new E({color:0xc26b30,roughness:.87});
  const chokha=new E({color:0x92715a,roughness:.88});
  const amber=new E({color:0xedb249,roughness:.34,metalness:.15,emissive:0x592514,emissiveIntensity:.17});
  const wheel=new E({color:0x262523,roughness:.94});
  const steel=new E({color:0x91a5a0,roughness:.47,metalness:.34});
  const sattu=new E({color:0xe0af61,roughness:.91});
  const veins=new E({color:0x8b9650,roughness:.9});
  const chilli=new E({color:0x9e332a,roughness:.88});
  const ghee=new E({color:0xeac060,roughness:.24,transparent:true,opacity:.78,depthWrite:false});
  const vapour=new E({color:0xe8d9ba,transparent:true,opacity:.12,roughness:1,depthWrite:false});
  const crustTex=Xt(256,128,ctx=>{
    ctx.fillStyle="#bf7a38";ctx.fillRect(0,0,256,128);
    for(let i=0;i<188;i++){
      const u=(i*79+i*i*7)%256,v=(i*37+i*i*3)%128;
      const r=.65+i%6*.30;
      ctx.fillStyle=["#a66936","#88542e","#cb8949","#d39a58"][i%4];
      ctx.beginPath();ctx.ellipse(u,v,r*1.36,r*.72,i*.56,0,Math.PI*2);ctx.fill();
    }
    for(let i=0;i<14;i++){
      ctx.strokeStyle=i%2?"#6c3d21":"#a4612f";
      ctx.lineWidth=1.25+i%3*.44;
      ctx.beginPath();ctx.moveTo(i*31%256,i*19%128);
      ctx.lineTo((i*31%256)+6,(i*19%128)+2);
      ctx.lineTo((i*31%256)+10,(i*19%128)-3);ctx.stroke();
    }
  });
  const signTex=Xt(512,192,ctx=>{
    ctx.fillStyle="#193436";ctx.fillRect(0,0,512,192);
    ctx.strokeStyle="#dda96a";ctx.lineWidth=6;ctx.strokeRect(7,7,498,178);
    ctx.strokeStyle="#527d77";ctx.lineWidth=2;ctx.strokeRect(16,16,480,160);
    ctx.textAlign="center";
    ctx.fillStyle="#f4dbac";ctx.font="bold 62px Nirmala UI, sans-serif";ctx.fillText("लिट्टी चोखा",256,94,456);
    ctx.fillStyle="#e5c18a";ctx.font="bold 25px Georgia, serif";ctx.fillText("PATNA CANTEEN",256,145);
  });
  const ticketTex=Xt(384,128,ctx=>{
    ctx.fillStyle="#e7cca0";ctx.fillRect(0,0,384,128);
    ctx.strokeStyle="#ae926e";ctx.setLineDash([6,5]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(23,51);ctx.lineTo(361,51);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle="#43584a";ctx.font="bold 19px monospace";ctx.fillText("PATNA CANTEEN  /  ORDER 001",23,35);
    ctx.fillStyle="#233d3b";ctx.font="bold 34px Georgia, serif";ctx.fillText("1 × Litti chokha",22,91);
    ctx.fillStyle="#805e40";ctx.font="bold 13px monospace";ctx.fillText("EXTRA GHEE",23,115);
  });
  const menuTag=new E({color:0xffffff,map:ticketTex,roughness:.9});
  const food=new E({color:0xffffff,map:crustTex,roughness:.86});
  const sign=new E({color:0xffffff,map:signTex,roughness:.79,emissive:0x4a3624,emissiveIntensity:.16});
  const boxGeo=new T(1,1,1),ballGeo=new w(1,18,12),cylGeo=new D(1,1,1,16),rimGeo=new pe(1,.023,6,26);
  const solid=(p,g,m,sx,sy,sz,px,py,pz)=>{
    const mesh=new C(g,m);mesh.scale.set(sx,sy,sz);mesh.position.set(px,py,pz);
    mesh.castShadow=false;mesh.receiveShadow=false;p.add(mesh);return mesh;
  };
  const box=(p,m,sx,sy,sz,px,py,pz)=>solid(p,boxGeo,m,sx,sy,sz,px,py,pz);
  const cylinder=(p,m,r,h,px,py,pz)=>solid(p,cylGeo,m,r,h,r,px,py,pz);
  const ball=(p,m,r,px,py,pz)=>solid(p,ballGeo,m,r,r*.88,r,px,py,pz);
  const limb=(p,m,radius,height,px,py,pz)=>cylinder(p,m,radius,height,px,py,pz);
  const ring=(p,m,r,px,py,pz)=>{
    const mesh=solid(p,rimGeo,m,r,r,r,px,py,pz);mesh.rotation.x=-Math.PI/2;return mesh;
  };
  cart.name="rishi-litti-cart";board.name="rishi-cart-menu";final.name="rishi-extra-ghee-platter";
  box(cart,teal,1.49,.67,.67,0,.53,0);
  box(cart,dark,1.59,.125,.76,0,.868,0);
  box(cart,cream,1.62,.045,.79,0,.95,0);
  box(cart,dark,1.49,.082,.72,0,.178,0);
  box(cart,cream,1.41,.044,.042,0,.40,.348);
  box(cart,cream,1.41,.037,.041,0,.704,.348);
  for(const side of [-1,1]){
    box(cart,dark,.075,.58,.055,side*.72,.52,.344);
    box(cart,cream,.032,.34,.043,side*.58,.54,.35);
    box(cart,dark,.052,.92,.053,side*.661,1.41,-.31);
  }
  const frontTicket=box(cart,menuTag,.69,.23,.010,-.34,.557,.373);
  frontTicket.rotation.z=-.045;
  box(cart,steel,.075,.041,.018,-.34,.671,.384);
  frontTicket.name="rishi-extra-ghee-order";
  for(const side of [-1,1]){
    box(cart,steel,.052,.145,.020,side*.64,.59,.385);
    box(cart,dark,.026,.048,.022,side*.64,.59,.400);
  }
  const wheels=[];
  for(const a of [-1,1])for(const b of [-1,1]){
    const roller=new x();roller.position.set(a*.57,.179,b*.371);cart.add(roller);
    const tire=cylinder(roller,wheel,.158,.082,0,0,0);tire.rotation.x=Math.PI/2;
    const hub=cylinder(roller,cream,.079,.096,0,0,0);hub.rotation.x=Math.PI/2;
    box(roller,dark,.135,.021,.014,0,0,.052*b);
    wheels.push(roller);
  }
  box(board,dark,1.56,.604,.052,0,1.84,-.301);
  box(board,sign,1.49,.558,.009,0,1.84,-.267);
  box(board,cream,1.57,.049,.115,0,2.159,-.267);
  cart.add(board);
  cylinder(cart,dark,.236,.049,-.39,1.001,.048);
  ring(cart,cream,.236,-.39,1.029,.048);
  ball(cart,food,.141,-.49,1.136,.033).rotation.z=.24;
  ball(cart,food,.13,-.301,1.12,.026).rotation.y=.85;
  cylinder(cart,cream,.159,.06,.36,1.001,.12);
  ball(cart,chokha,.115,.36,1.07,.12).scale.y=.059;
  cylinder(cart,cream,.082,.024,.613,.990,.125);
  ball(cart,amber,.064,.613,1.019,.125).scale.y=.045;
  const bellButton=cylinder(cart,dark,.027,.028,.613,1.064,.125);
  // Short preallocated steam loops above the hot serving dish.
  const wisps=[];
  for(let i=0;i<3;i++) {
    const loop=ball(steam,vapour,.034,0,0,0);
    wisps.push(loop);
  }
  cart.add(steam);
  const platter=cylinder(final,dark,.362,.062,0,0,0);
  platter.rotation.y=.18;
  const plateFoot=cylinder(final,steel,.223,.019,0,-.037,0);
  plateFoot.name="rishi-platter-foot";
  ring(final,cream,.349,0,.038,0);
  const liner=cylinder(final,leaf,.316,.012,0,.039,0);
  liner.scale.z*=.89;
  box(final,veins,.481,.003,.007,-.015,.047,.015).rotation.y=.33;
  for(let i=0;i<5;i++){
    const x=-.17+i*.069, z=-.04+Math.sin(i*.77)*.027;
    box(final,veins,.102,.004,.005,x,.047,z).rotation.y=i%2?.71:-.61;
  }
  const lemon=cylinder(final,sattu,.051,.019,-.225,.074,-.106);
  lemon.rotation.z=.38;
  const pepper=ball(final,chilli,.061,-.192,.080,.125);
  pepper.scale.set(.081,.017,.019);pepper.rotation.y=-.47;
  const main=ball(final,food,.213,-.066,.208,.067);
  main.scale.set(.222,.163,.209);main.rotation.z=.34;
  const cracked=ball(final,food,.153,.118,.144,-.085);
  cracked.scale.set(.16,.104,.158);cracked.rotation.y=.72;
  const filling=ball(final,sattu,.113,.133,.216,-.077);
  filling.scale.set(.101,.028,.093);filling.rotation.z=-.26;
  for(let n=0;n<4;n++){
    const crumbs=ball(final,food,.018+n*.004,.095+n*.021,.241+n*.003,-.104+n*.013);
    crumbs.scale.y*=.52;
  }
  const rice=ball(final,chokha,.121,.166,.117,.118);
  rice.scale.set(.133,.066,.106);
  ball(final,chutney,.072,.245,.089,-.112).scale.y=.034;
  for(let i=0;i<3;i++){
    const garnish=box(final,leaf,.05,.008,.026,.119+i*.038,.168,.121-i*.018);
    garnish.rotation.y=i*.71+.57;
  }
  const glazed=ball(final,amber,.089,-.105,.298,.11);
  glazed.scale.set(.107,.014,.055);glazed.rotation.z=-.31;glazed.visible=false;
  spoon.name="rishi-ghee-ladle";drizzle.name="rishi-ghee-drizzle";
  const ladle=cylinder(spoon,amber,.075,.034,.134,0,0);ladle.scale.z*=.78;
  const handle=box(spoon,steel,.246,.021,.020,-.029,.005,0);
  handle.rotation.z=.075;
  const fluid=limb(drizzle,ghee,.008,1,0,-.5,0);
  const drops=[.024,.016,.011].map(r=>ball(drizzle,ghee,r,0,0,0));
  const geometries=[boxGeo,ballGeo,cylGeo,rimGeo];
  const materials=[dark,teal,cream,leaf,chutney,chokha,amber,wheel,steel,sattu,veins,chilli,ghee,vapour,menuTag,food,sign];
  return {cart,board,final,spoon,drizzle,fluid,drops,glazed,bellButton,wheels,wisps,geometries,materials,textures:[crustTex,signTex,ticketTex]};
}
class RishiLittiChokhaExpress extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="rishi-litti-chokha-express";
    Object.assign(this,rishiLitProps());
    this.root.add(this.cart,this.final,this.spoon,this.drizzle);
    this.root.visible=false;d.scene.add(this.root);
    this.dir=d.caster.facing||1;
    this.home=d.caster.x;this.targetX=d.target.x;
    this.eye=new O();this.look=new O();this.hand=new O();
    this.finalFrom=new O();this.finalTo=new O();this.spot=new O();
    this.plateHand=new O();this.plateGrip=new O();this.spout=new O();this.gheeEnd=new O();this.flow=new O();this.up=new O(0,1,0);
    this.plateReady=false;
    this.finalLanded=false;this.finalReleased=false;
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*(Math.PI/2-.14)};
  }
  parryOpen(){return this.t>=4.68&&this.t<RISHI_LITTI.impact;}
  step(dt){
    if(this.parried){this.root.visible=false;this.parryBurst();this.done=true;return;}
    const before=this.t, t=this.t=Math.min(RISHI_LITTI.duration,before+dt+1e-10);
    const d=this.d,s=d.caster,o=d.target,dir=this.dir;
    const cross=at=>before<at&&t>=at;
    // Pull in, serve, wait for the reach, then snap back to the fight.
    const enter=rishiLitEase(t,.04,.79),exit=rishiLitEase(t,5.28,5.98);
    const tap=rishiLitPulse(t,.74,.95,1.17);
    const pick=rishiLitPulse(t,1.12,1.55,1.95);
    const pour=rishiLitEase(t,2.06,2.38)*(1-rishiLitEase(t,2.94,3.23));
    const offer=rishiLitEase(t,3.13,3.56)*(1-rishiLitEase(t,4.18,4.36));
    const wind=rishiLitPulse(t,4.08,4.22,4.32), release=rishiLitPulse(t,4.22,4.42,4.99);
    const reset=rishiLitEase(t,5.14,5.92);
    this.root.visible=t>0&&t<RISHI_LITTI.duration;
    const restX=this.home-dir*.60, rolled=(1-enter)*2.61+exit*2.61;
    this.cart.position.set(restX-dir*rolled,0,-.74);
    this.cart.rotation.y=dir*.12;
    this.cart.visible=enter>0&&exit<1;
    this.bellButton.position.y=1.064-.018*tap;
    for(const roller of this.wheels)roller.rotation.z=dir*rolled/.158;
    for(let i=0;i<this.wisps.length;i++){
      const w=this.wisps[i],u=(t*.55+i/3)%1;
      w.visible=t>.78&&t<5.34&&u>.12;
      w.position.set(-.38+.073*Math.sin(i*1.8+u*4),1.25+u*.24,.055+Math.cos(i*2)*.054);
      w.scale.set(.035+.052*u,.041+.058*u,.035+.044*u);
    }
    if(cross(.95))d.audio.sfx?.("chai_ting",.37,1.04);
    if(cross(1.18))d.speech("caster","Litti chokha. Extra ghee?");
    if(cross(3.55))d.speech("caster","Careful. Plate’s hot.");
    const neutral=V(t,s.char.id);
    const action=F(neutral,{rootY:-.07*tap-.14*pick-.09*offer-.06*wind,
      headT:dir*(-.24*tap-.30*pick+.19*offer),headF:.16*tap+.25*pick+.23*pour-.09*offer,
      headS:.06*pour-.12*offer,spineF:.19*tap+.24*pick+.13*pour+.12*offer+.25*release,
      spineT:dir*(-.48*tap-.39*pick-.14*pour+.29*offer-.49*wind+.52*release),
      rShF:.88+.40*tap+.55*pick+.96*pour-.36*offer+.87*release,
      rShO:.23-.79*pour+.13*tap,rShT:.53*pour,rEl:1.16-.36*tap+.25*pour+.31*offer-.85*release,
      rWf:-.26*pour,rHand:.69+.17*pour-.35*release,
      lShF:.93+.13*pick-.21*pour+.53*offer-.36*wind+.78*release,
      lEl:1.57-.42*pour-.81*offer+.30*wind-1.15*release,lShO:.22-.79*pour+.24*offer,lShT:-.43*pour,
      lWf:-.39-.13*offer,lHand:.33+.26*wind-.27*release});
    this.casterPose=I(neutral,action,rishiLitEase(t,.37,.86)*(1-reset));
    this.casterTf.x=this.home+dir*(-.19*tap-.20*pick+.18*offer-.15*wind+.32*release);
    this.casterTf.yaw=dir*(Math.PI/2-.16-.36*tap-.37*pick-.43*pour-.23*offer-.27*wind+.26*release);
    if(!this.finalLanded){
      this.settleTarget(dt);
      const reach=rishiLitPulse(t,3.52,4.07,4.48);
      this.targetPose=F(Kl(t,o.char.id),{headF:.04+.23*reach,headT:-dir*.18*reach,
        spineF:-.06+.25*reach-.21*release,lShF:.64+.78*reach,lEl:1.49-.98*reach,lHand:.53-.41*reach,rEl:1.58});
    }else{
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),s.x);
    }
    const leaving=rishiLitEase(t,RISHI_LITTI.impact,5.70);
    this.final.visible=t>=.52&&t<5.70;
    this.glazed.visible=t>=2.59;
    if(!this.finalReleased){
      this.final.position.set(restX-dir*.23,1.01,-.65);
      this.final.rotation.set(0,dir*.06,0);
      this.final.scale.setScalar(.72);
      if(t>=RISHI_LITTI.finalRelease){
        this.finalReleased=true;
        this.finalFrom.copy(this.plateReady?this.plateGrip:this.final.position);
        this.targetChest(this.finalTo);this.finalTo.y+=.09;this.finalTo.z+=.17;
        d.audio.whoosh();
      }
    }
    if(this.finalReleased&&this.final.visible){
      const p=rishiLitClamp((t-RISHI_LITTI.finalRelease)/(RISHI_LITTI.impact-RISHI_LITTI.finalRelease));
      const travel=p*p*(2-p),arc=Math.sin(Math.PI*travel);
      this.final.position.copy(this.finalFrom).lerp(this.finalTo,travel);
      this.final.position.x+=dir*.68*leaving;
      this.final.position.y+=.32*arc-.95*leaving;
      this.final.position.z+=.23*arc+.21*leaving;
      this.final.rotation.set(.10+.23*arc+.68*leaving,dir*(.13+4.6*travel+2*leaving),dir*(.05+.21*arc+.47*leaving));
      this.final.scale.setScalar((.79+.065*arc)*(1-.48*leaving));
    }
    this.spoon.visible=t>=.76&&t<5.47;
    this.spoon.position.set(restX+dir*.26,1.027,-.58);
    this.spoon.rotation.set(.03,dir*.32,dir*.02);
    this.drizzle.visible=t>2.42&&t<2.94;
    if(cross(RISHI_LITTI.impact)&&!this.finalLanded){
      this.finalLanded=true;
      this.landSuperHit(o.hp,dir,3.18,4.33);
      if(!this.parried&&!this.done){
        this.spot.copy(this.finalTo);
        d.fx.hitSpark(this.spot,2,false,dir);
        d.fx.particles.emit(this.spot,{count:7,speed:2.6,color:0xb88043,life:.35,size:.028,gravity:4.6,drag:1.8});
        d.cam.shake(.12,.18);
        d.audio.thud();
      }
    }
    const mid=(this.home+this.targetX)*.5,split=rishiLitEase(t,3.34,4.28);
    const close=rishiLitPulse(t,1.22,2.68,3.58);
    const center=this.home-dir*.19+(mid-this.home+dir*.19)*split;
    const wide=Math.max(3.94,2.86+Math.abs(this.home-this.targetX)*.87);
    d.cam.set(this.eye.set(center+dir*(.39-.68*split),1.91+.20*split+.20*close,3.57+(wide-3.57)*split-.42*close),
      this.look.set(center,1.33+.19*split-.07*close,.06),4.4,44);
    if(t>=RISHI_LITTI.duration)this.done=true;
  }
  afterVisuals(){
    if(!this.root.visible)return;
    const t=this.t,dir=this.dir;
    if(this.final.visible&&!this.finalReleased){
      this.d.casterRig.handWorld("l",this.plateHand);
      const grip=rishiLitEase(t,1.45,1.92);
      this.plateHand.x+=dir*.072;this.plateHand.y+=.043;this.plateHand.z+=.078;
      this.final.position.lerp(this.plateHand,grip);
      this.final.rotation.x=.06*grip;
      this.final.rotation.z=dir*.10*grip;
      this.plateGrip.copy(this.final.position);this.plateReady=true;
    }
    if(this.spoon.visible){
      this.d.casterRig.handWorld("r",this.hand);
      const grip=rishiLitEase(t,1.72,2.24)*(1-rishiLitEase(t,2.96,3.51));
      const tip=rishiLitEase(t,2.33,2.58)*(1-rishiLitEase(t,2.88,3.10));
      this.hand.x+=dir*.082;this.hand.y+=.018;this.hand.z+=.046;
      this.spoon.position.lerp(this.hand,grip);
      this.spoon.rotation.y=dir>0?.25:Math.PI-.25;
      this.spoon.rotation.z=-dir*(.04+.32*tip);
    }
    if(this.drizzle.visible){
      this.spout.set(.14,-.025,0).applyQuaternion(this.spoon.quaternion).add(this.spoon.position);
      this.glazed.getWorldPosition(this.gheeEnd);
      this.gheeEnd.y+=.022;
      this.flow.copy(this.gheeEnd).sub(this.spout);
      const length=this.flow.length();
      // A drip can only fall. Do not float the prop to meet the dish.
      if(this.flow.y>=-.018||length>.93){this.drizzle.visible=false;return;}
      this.drizzle.position.copy(this.spout);
      this.drizzle.quaternion.setFromUnitVectors(this.up,this.flow.normalize().negate());
      const start=rishiLitEase(t,2.42,2.56),end=1-rishiLitEase(t,2.79,2.94);
      this.fluid.scale.y=length*start*end;
      this.fluid.position.y=-this.fluid.scale.y*.50;
      for(let i=0;i<this.drops.length;i++){
        const u=((t-2.42)*6.8+i/3)%1;
        this.drops[i].position.set(.006*Math.sin(i+u*5),-length*u,.003*i);
        this.drops[i].scale.set(.010,.015+.011*u,.010);
      }
    }
  }
  dispose(){
    this.root.removeFromParent();
    for(const geo of this.geometries)geo.dispose();
    for(const mat of this.materials)mat.dispose();
    for(const tex of this.textures)tex.dispose();
  }
}
superMoveRegistry.rishi=RishiLittiChokhaExpress;
