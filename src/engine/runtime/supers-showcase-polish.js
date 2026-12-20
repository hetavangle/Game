/* Character-specific presentation layered over the existing super timelines.
 * Every text graphic is painted once per cast; step() only animates transforms.
 * These moves deliberately keep their original damage, duration and parry windows. */
const showcaseClamp = value => Math.max(0, Math.min(1, value));
function showcaseEase(t, from, to) {
  const p = showcaseClamp((t - from) / (to - from));
  return p * p * (3 - 2 * p);
}
const showcasePulse = (t, begin, apex, finish) =>
  showcaseEase(t, begin, apex) * (1 - showcaseEase(t, apex, finish));
function showcasePose(pose, name, delta) {
  if (pose && Number.isFinite(pose[name])) pose[name] += delta;
}
function showcaseText(ctx, text, x, y, fill, font, align = "left") {
  ctx.textAlign = align;
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}
function showcaseInk(width, height, draw) {
  const texture = Xt(width, height, draw);
  texture.name = "showcase-cast-ink";
  return texture;
}
function showcaseBoard(name, width, height, texture, emissive = .18) {
  const plate = new C(new T(width, height, .003), new E({
    color: 0xffffff, map: texture, emissiveMap: texture, emissive: 0xffffff,
    emissiveIntensity: emissive, transparent: true, alphaTest: .035,
    depthWrite: false, roughness: .9
  }));
  plate.name = name;
  plate.castShadow = false;
  plate.receiveShadow = false;
  return plate;
}
function showcaseReplaceInk(group, texture) {
  let found = false;
  group.traverse(node => {
    const mat = node.material;
    if (found || !mat?.map) return;
    found = true;
    const old = mat.map;
    mat.map = texture;
    if (mat.emissiveMap === old) mat.emissiveMap = texture;
    mat.emissiveIntensity = .14;
    mat.needsUpdate = true;
    old.dispose();
  });
  if (!found) texture.dispose();
}
function showcaseRelease(mesh) {
  mesh.removeFromParent();
  mesh.geometry.dispose();
  mesh.material.map?.dispose();
  mesh.material.dispose();
}

class TusharShowcase extends TusharJoshuaAttack {
  constructor(d) {
    super(d);
    this.words.forEach(({g}, i) => showcaseReplaceInk(g, showcaseInk(512, 180, ctx => {
      const accent = i ? "#dc965e" : "#91c1b8";
      ctx.fillStyle="#242b2d";ctx.fillRect(12,11,488,154);
      ctx.fillStyle=accent;ctx.fillRect(12,11,488,32);ctx.fillRect(23,52,5,94);
      showcaseText(ctx, i ? "02   //   RETURN CHANNEL" : "01   //   OUTGOING CALL", 35, 34, "#22282a", "bold 17px monospace");
      showcaseText(ctx, "JOSHUA!", 251, 133, "#fff2da", "900 91px Impact, sans-serif", "center");
      ctx.fillStyle=accent;ctx.fillRect(472,141,14,10);
    })));
    this.connection = showcaseBoard("showcase-call-connection", .68, .19, showcaseInk(384,108,ctx=>{
      ctx.fillStyle="#252d2d";ctx.fillRect(0,0,384,108);
      ctx.strokeStyle="#b7d0b5";ctx.lineWidth=5;ctx.strokeRect(5,5,374,98);
      ctx.fillStyle="#b7d0b5";ctx.fillRect(22,26,12,12);
      showcaseText(ctx,"CALL CONNECTED",49,42,"#e9e1ca","bold 28px monospace");
      showcaseText(ctx,"JOSHUA  /  CH 02",22,81,"#b7d0b5","bold 22px monospace");
    }));
    this.root.add(this.connection);
    this.connection.visible=false;
  }
  step(dt) {
    super.step(dt);
    if(this.done || this.parried) {this.connection.visible=false;return;}
    const t=this.t, dir=this.d.caster.facing||1;
    const hear=showcasePulse(t,.41,.83,1.42), send=showcasePulse(t,2.28,2.61,3.15), hang=showcasePulse(t,3.66,3.92,4.49);
    showcasePose(this.casterPose,"headS",-.17*hear);
    showcasePose(this.casterPose,"headT",.18*hear-.25*hang);
    showcasePose(this.casterPose,"lEl",.27*hear-.18*send);
    showcasePose(this.casterPose,"spineF",-.07*hear+.14*send);
    this.connection.visible=t>.48 && t<1.75;
    if(this.connection.visible){
      const k=showcaseEase(t,.48,.74)*(1-showcaseEase(t,1.37,1.75));
      this.connection.position.copy(this.phone.g.position);
      this.connection.position.x-=dir*.41;
      this.connection.position.y+=.23+.07*k;
      this.connection.position.z+=.23;
      this.connection.scale.setScalar(.84+.16*k);
      this.connection.rotation.z=dir*.15*(1-k);
      this.connection.material.opacity=k;
    }
    this.phone.g.rotation.z+=dir*.41*hang;
  }
  afterVisuals(){
    const rig=this.d.casterRig, phone=this.phone.g,t=this.t,dir=this.d.caster.facing||1;
    if(!phone.visible||!rig.reachGrip)return;
    const call=showcaseEase(t,.14,.63)*(1-showcaseEase(t,3.58,4.24));
    const side=dir>0?"r":"l";
    rig.headWorld(this.head);
    this.head.add(this.v2.set(dir*.028,-.034,.16));
    rig.handWorld(side,this.v1);
    this.v1.y+=.06;
    this.v1.lerp(this.head,call);
    this.v1.z+=.095*Math.sin(Math.PI*call);
    this.v2.copy(this.v1).sub(phone.position);
    this.connection.position.add(this.v2);
    if(t<1.64)for(const ring of this.rings)ring.g.position.add(this.v2);
    phone.position.copy(this.v1);
    phone.rotation.set(.06,dir*(.24+2.76*call),dir*(.33*call-.18));
    rig.reachGrip(side,this.v2.copy(this.v1).add(this.v3.set(dir*.039,-.105,.034)),call,this.v3.set(-dir*.35,1,0));
  }
  dispose(){showcaseRelease(this.connection);super.dispose();}
}

class DwayneShowcase extends DwayneHackAttack {
  constructor(d) {
    super(d);
    const label=(title, subtitle, i) => showcaseInk(512,256,ctx=>{
      const accent=i===3?"#df9b61":"#9ab297";
      ctx.fillStyle="#262c27";ctx.fillRect(0,0,512,256);
      ctx.strokeStyle=accent;ctx.lineWidth=5;ctx.strokeRect(6,6,500,244);
      ctx.fillStyle=accent;ctx.fillRect(6,6,500,48);
      showcaseText(ctx,"PCCE ARCADE   /   LOCAL SIM",24,39,"#222922","bold 21px monospace");
      showcaseText(ctx,title,24,113,"#f4e7ce","bold 38px monospace");
      showcaseText(ctx,subtitle,24,151,accent,"bold 20px monospace");
      for(let x=0;x<14;x++){
        ctx.fillStyle=x<=2+i*3?accent:"#49574d";ctx.fillRect(26+x*32,187,22,12+(x*13%19));
      }
      showcaseText(ctx,"DEMO CHANNEL "+(i+1),24,236,"#d9cdb3","17px monospace");
    });
    showcaseReplaceInk(this.console,label("RELAY CONTROL","SIGNAL READY",0));
    this.packets.forEach(({node},i)=>showcaseReplaceInk(node,label(
      ["RELAY  01","RELAY  02","OVERLOAD"][i], ["PROBE PULSE","LOCK CONFIRMED","FINAL BURST"][i], i+1)));
    this.scope=showcaseBoard("showcase-arcade-scan",1.40,1.25,showcaseInk(384,352,ctx=>{
      ctx.strokeStyle="#bfceaa";ctx.lineWidth=10;ctx.beginPath();
      for(const a of [-1,1])for(const b of [-1,1]){
        const x=192+a*164,y=176+b*138;
        ctx.moveTo(x-a*60,y);ctx.lineTo(x,y);ctx.lineTo(x,y-b*53);
      }
      ctx.stroke();ctx.fillStyle="#d59a63";ctx.fillRect(180,168,24,16);
      showcaseText(ctx,"RELAY LOCK",192,328,"#ede0c1","bold 22px monospace","center");
    }),.22);
    this.root.add(this.scope);
    this.scope.visible=false;
  }
  step(dt){
    super.step(dt);
    if(this.done || this.parried) {this.scope.visible=false;return;}
    const t=this.t,dir=this.d.caster.facing||1;
    const type=showcaseEase(t,.32,.66)*(1-showcaseEase(t,2.63,2.90));
    const commit=showcasePulse(t,2.56,2.93,3.38);
    showcasePose(this.casterPose,"headF",.11*type-.12*commit);
    showcasePose(this.casterPose,"spineT",.21*commit);
    showcasePose(this.casterPose,"rWf",-.34*commit);
    showcasePose(this.casterPose,"lWf",.10*type*Math.sin(t*18));
    this.scope.visible=t>2.06 && t<4.14;
    if(this.scope.visible){
      this.d.targetRig.chestWorld(this.scope.position);
      this.scope.position.z+=.38;
      const k=showcaseEase(t,2.06,2.57);
      this.scope.scale.setScalar(1.25-.30*k+.23*showcaseEase(t,3.97,4.14));
      this.scope.rotation.z=dir*.14*(1-k);
      this.scope.material.opacity=k*(1-showcaseEase(t,3.94,4.14))*.77;
    }
  }
  dispose(){showcaseRelease(this.scope);super.dispose();}
}

class DhruvShowcase extends DhruvEncore {
  constructor(d) {
    super(d);
    this.spot=showcaseBoard("showcase-encore-spotlight",2.65,2.05,showcaseInk(256,256,ctx=>{
      const ink=ctx.createRadialGradient(128,128,18,128,128,121);
      ink.addColorStop(0,"rgba(251,217,149,0.43)");
      ink.addColorStop(.54,"rgba(251,217,149,0.27)");
      ink.addColorStop(.81,"rgba(251,217,149,0.10)");
      ink.addColorStop(1,"rgba(251,217,149,0)");
      ctx.fillStyle=ink;ctx.fillRect(0,0,256,256);
      ctx.strokeStyle="rgba(254,226,170,0.40)";ctx.lineWidth=2;
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8,dx=Math.cos(a),dy=Math.sin(a);
        ctx.beginPath();ctx.moveTo(128+dx*93,128+dy*93);ctx.lineTo(128+dx*102,128+dy*102);ctx.stroke();
      }
    }),.28);
    this.spot.rotation.x=-Math.PI/2;
    this.spot.position.y=-.009;
    this.spot.visible=false;
    this.floor.add(this.spot);
    this.bars.forEach(({m},i)=>{
      m.color.setHex(i%4===0?0xe7aa6e:0x918cb1);
      m.emissive.setHex(i%4===0?0x6a4325:0x423e63);
    });
    this.floorRings.forEach(({mat},i)=>{mat.color.setHex(i===1?0xd5a367:0x6f668a);mat.emissiveIntensity=.09;});
  }
  step(dt) {
    super.step(dt);
    if(this.done || this.parried) {this.spot.visible=false;return;}
    const t=this.t;
    const breath=showcasePulse(t,.43,.92,1.19)+showcasePulse(t,2.22,2.60,2.86);
    const sustain=showcasePulse(t,2.68,3.29,3.92);
    const bow=showcasePulse(t,4.02,4.39,4.88);
    showcasePose(this.casterPose,"headF",.13*breath-.14*sustain+.28*bow);
    showcasePose(this.casterPose,"spineF",.08*breath-.09*sustain+.22*bow);
    showcasePose(this.casterPose,"lShF",.16*breath+.16*sustain-.19*bow);
    showcasePose(this.casterPose,"lEl",.19*breath-.13*sustain);
    this.spot.visible=t>.15 && t<4.66;
    this.spot.material.opacity=showcaseEase(t,.15,.60)*(1-showcaseEase(t,4.17,4.66))*(.84+.16*sustain);
    this.spot.scale.setScalar(1+.14*sustain);
  }
  afterVisuals(){
    const rig=this.d.casterRig,dir=this.d.caster.facing||1,t=this.t;
    if(!this.mic.visible||!rig.reachGrip)return;
    const sing=showcaseEase(t,.14,.66)*(1-showcaseEase(t,3.95,4.52));
    const belt=showcasePulse(t,2.68,3.29,3.92);
    rig.headWorld(this.head);
    this.head.add(this.v2.set(dir*(.132+.033*belt),-.065,.042));
    this.v1.copy(this.head).add(this.v2.set(dir*.085,-.185,.063));
    rig.reachGrip("r",this.v1,sing,this.v3.set(dir*.8,1,-.3));
    rig.handWorld("r",this.mic.position);
    this.mic.position.add(this.v2.set(dir*.045,.052,-.015).multiplyScalar(sing));
    this.micAim.subVectors(this.head,this.mic.position).normalize();
    this.mic.quaternion.setFromUnitVectors(this.micUp,this.micAim);
  }
  dispose(){showcaseRelease(this.spot);super.dispose();}
}

class NikhilShowcase extends NikhilCanteenChaos {
  constructor(d) {
    super(d);
    this.bill=showcaseBoard("showcase-chai-receipt",.24,.33,showcaseInk(224,304,ctx=>{
      ctx.fillStyle="#f5e4ba";ctx.fillRect(11,7,202,272);
      ctx.beginPath();for(let i=0;i<11;i++)ctx.lineTo(11+i*20,273+i%2*18);
      ctx.lineTo(211,270);ctx.fill();
      showcaseText(ctx,"PCCE CHAI",111,55,"#664029","bold 26px monospace","center");
      showcaseText(ctx,"TABLE 02",111,86,"#664029","19px monospace","center");
      ctx.fillStyle="#b09275";ctx.fillRect(30,104,164,3);ctx.fillRect(30,231,164,3);
      showcaseText(ctx,"CUTTING",32,146,"#5b5047","bold 21px monospace");
      showcaseText(ctx,"01",190,146,"#5b5047","bold 21px monospace","right");
      showcaseText(ctx,"PAID",111,210,"#9d4a37","bold 38px monospace","center");
    }),.12);
    this.root.add(this.bill);
    this.bill.visible=false;
  }
  step(dt) {
    super.step(dt);
    if(this.done || this.parried) {this.bill.visible=false;return;}
    const t=this.t,dir=this.side,handOff=showcaseEase(t,3.31,3.58),drift=showcaseEase(t,4.21,4.95);
    const inspect=showcasePulse(t,3.08,3.45,3.73), heave=showcasePulse(t,3.75,4.22,4.49);
    showcasePose(this.casterPose,"headF",.18*inspect-.08*heave);
    showcasePose(this.casterPose,"spineT",-.12*inspect+.15*heave);
    showcasePose(this.casterPose,"lWf",.25*inspect);
    // Drive both throws from the legs, then let the opponent reel after the table.
    const prepare=showcasePulse(t,3.88,4.10,4.28)+showcasePulse(t,4.51,4.84,5.06);
    const release=showcasePulse(t,4.10,4.30,4.55)+showcasePulse(t,4.84,5.09,5.53);
    if(t>4.10 && t<5.54)
      skillStance(this.casterPose,.117*release-.074*prepare,.094*prepare+.032*release,.18*release-.14*prepare);
    if(this.targetPose) {
      const recoil=showcasePulse(t,5.04,5.12,5.48);
      showcasePose(this.targetPose,"headF",-.31*recoil);
      showcasePose(this.targetPose,"spineF",-.33*recoil);
      skillStance(this.targetPose,-.11*recoil,.067*recoil,.27*recoil);
    }
    this.bill.visible=t>3.31 && t<4.96;
    if(this.bill.visible){
      this.bill.position.set(this.seat+dir*(.63+.41*drift),.86+.21*handOff+.27*Math.sin(Math.PI*drift)-.78*drift,.31+.37*drift);
      this.bill.rotation.set(-.92+.53*handOff+3.3*drift,dir*.16*handOff+dir*1.4*drift,dir*(-.15+1.15*drift));
      this.bill.material.opacity=handOff*(1-showcaseEase(t,4.64,4.96));
    }
  }
  dispose(){showcaseRelease(this.bill);super.dispose();}
}

class AyushShowcase extends AyushTrustMeBro {
  constructor(d) {
    super(d);
    this.stamp=showcaseBoard("showcase-overdue-stamp",1.02,.36,showcaseInk(448,156,ctx=>{
      ctx.strokeStyle="#e38769";ctx.lineWidth=9;ctx.strokeRect(13,13,422,131);
      ctx.strokeStyle="#f7ce9f";ctx.lineWidth=2;ctx.strokeRect(22,22,404,113);
      ctx.fillStyle="#742c3c";ctx.fillRect(24,24,400,109);
      showcaseText(ctx,"OVERDUE",224,105,"#f5c5a1","bold 70px monospace","center");
    }),.24);
    this.root.add(this.stamp);
    this.stamp.visible=false;
    this.snoozePulse=[1,1.8,2.54];
  }
  step(dt) {
    super.step(dt);
    if(this.done || this.parried) {this.stamp.visible=false;return;}
    const t=this.t,dir=this.dir;
    let glance=0;
    for(const beat of this.snoozePulse) glance+=showcasePulse(t,beat-.21,beat+.07,beat+.30);
    const alarm=showcasePulse(t,2.78,3.27,3.79), wobble=showcasePulse(t,3.12,3.35,3.83);
    showcasePose(this.casterPose,"headT",-.23*glance+.19*alarm);
    showcasePose(this.casterPose,"headS",.13*glance-.09*alarm);
    showcasePose(this.casterPose,"spineF",.11*glance-.17*alarm);
    showcasePose(this.casterPose,"rWf",-.23*glance);
    const stomp=showcasePulse(t,3.55,3.91,4.33);
    skillStance(this.casterPose,.055*glance-.086*alarm,.06*glance+.13*stomp,.12*glance-.14*alarm);
    if(this.targetPose) {
      const duck=showcasePulse(t,3.29,3.86,4.1);
      showcasePose(this.targetPose,"lShF",1.44*duck);
      showcasePose(this.targetPose,"rShF",1.41*duck);
      skillStance(this.targetPose,-.065*duck,.21*duck,.16*duck);
    }
    this.pile.rotation.z+=dir*wobble*.095*Math.sin(t*24);
    this.stamp.visible=t>3.19 && t<3.90;
    if(this.stamp.visible){
      const approach=showcaseEase(t,3.19,3.35);
      this.stamp.position.copy(this.pile.position);
      this.stamp.position.y+=.46+(1-approach)*.31;
      this.stamp.position.z+=.62;
      this.stamp.rotation.z=-.20-.22*(1-approach);
      this.stamp.scale.setScalar(.92+showcasePulse(t,3.24,3.37,3.57)*.19);
      this.stamp.material.opacity=approach*(1-showcaseEase(t,3.82,3.90));
    }
  }
  afterVisuals(){
    if(!this.buzzer.visible||!this.d.casterRig.reachGrip)return;
    const t=this.t,rig=this.d.casterRig;
    let down=0;
    for(const beat of this.snoozePulse)down+=showcasePulse(t,beat-.17,beat,beat+.21);
    this.button.getWorldPosition(this.v1);
    this.v1.y+=.105+.25*(1-down);
    this.v1.x-=this.dir*(.055+.07*(1-down));
    this.v1.z+=.035;
    rig.reachGrip("r",this.v1,showcaseEase(t,.47,.81)*(1-showcaseEase(t,2.56,2.88)),this.v2.set(this.dir,-.22,0));
  }
  dispose(){showcaseRelease(this.stamp);super.dispose();}
}

Object.assign(superMoveRegistry,{
  tushar:TusharShowcase,
  dwayne:DwayneShowcase,
  dhruv_singer:DhruvShowcase,
  nikhil:NikhilShowcase,
  ayush:AyushShowcase
});
