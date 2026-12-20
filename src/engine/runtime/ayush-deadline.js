/* Ayush's fictional campus super: an overdue assignment portal and a paper-stack slam. */
const AYUSH_DEADLINE = Object.freeze({
  end:5, drop:3.18, impact:3.90,
  look:{skyTop:0x362955,skyMid:0x786487,skyBottom:0xf5af81,fog:0x645775,
    sunColor:0xffd49b,hemiSky:0xb8c7ee,hemiGround:0x68496e,sun:.75,hemi:.91,exposure:.94}
});
function ayushDeadlineProps(){
  const screen=new x(), pile=new x(), seal=new x();
  screen.name="ayush-upload-portal";
  pile.name="ayush-overdue-assignment-stack";
  seal.name="ayush-deadline-floor-seal";
  const material=(color,opts={})=>new E({color,roughness:.72,...opts});
  const shell=material(0x2f254b),brass=material(0xdab374),indigo=material(0x64598a),
    ivory=material(0xfaf0d9),ink=material(0x5f5292),red=material(0xe86d64),
    lamp=material(0xffd291,{emissive:0xffb86c,emissiveIntensity:.30});
  const box=(p,w,h,l,m,x,y,z)=>{
    const o=new C(new T(w,h,l),m);o.position.set(x,y,z);p.add(o);return o;
  };
  const base=new C(new D(.56,.61,.05,28),shell);
  base.position.y=.036;screen.add(base);
  box(screen,.10,.50,.12,indigo,0,.27,0);
  box(screen,2.38,1.41,.08,shell,0,1.19,0);
  box(screen,2.36,1.38,.045,brass,0,1.19,.048);
  box(screen,2.28,1.31,.044,shell,0,1.19,.069);
  const tex=Xt(512,288,()=>{});
  const panel=material(0xffffff,{map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.70});
  box(screen,2.20,1.232,.007,panel,0,1.19,.095);
  for(const a of [-1,1])box(screen,.035,1.17,.028,lamp,a*1.145,1.19,.109);
  const buzzer=new x();
  buzzer.name="ayush-snooze-button";
  function drum(r1,r2,height,y,mat){
    const part=new C(new D(r1,r2,height,24),mat);
    part.position.y=y;buzzer.add(part);return part;
  }
  drum(.18,.24,.068,.034,shell);
  drum(.044,.072,.76,.44,indigo);
  drum(.189,.13,.10,.84,shell);
  drum(.184,.188,.024,.899,brass);
  const candy=material(0xf14428,{emissive:0xf22508,emissiveIntensity:.34});
  const button=drum(.126,.148,.105,.958,candy);
  const scraps=[];
  const files=[ink,red,material(0x2b817f),brass];
  for(let i=0;i<8;i++){
    const sheet=new x();
    sheet.name="ayush-pending-assignment-"+(i+1);
    const file=files[i%4];
    box(sheet,1.03,.089,.68,ivory,0,0,0);
    for(const side of [-1,1])box(sheet,1.08,.014,.71,file,0,side*.048,0);
    box(sheet,.046,.11,.71,file,-.52,0,0);
    box(sheet,.21,.016,.10,file,(i%4-1.5)*.23,.048,.38);
    box(sheet,.42,.008,.31,ivory,.01,.057,-.04);
    for(let n=0;n<3;n++)box(sheet,.29-n*.045,.005,.018,ink,-.03,.063,-.13+n*.065);
    pile.add(sheet);scraps.push(sheet);
  }
  const cover=box(pile,1.15,.085,.78,shell,0,-.047,0);
  const ringMat=material(0xffa35e,{emissive:0xde6641,emissiveIntensity:.30,transparent:true,opacity:0,depthWrite:false});
  for(const r of [.45,.67,.90]){
    const ring=new C(new pe(r,.012,5,38),ringMat);ring.rotation.x=-Math.PI/2;seal.add(ring);
  }
  return {buzzer,button,screen,pile,scraps,seal,cover,ringMat,tex};
}
class AyushTrustMeBro extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="ayush-trust-me-bro";
    Object.assign(this,ayushDeadlineProps());
    this.root.add(this.buzzer,this.screen,this.pile,this.seal);d.scene.add(this.root);
    this.dir=d.caster.facing||1;this.home=d.caster.x;this.targetX=d.target.x;
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*(Math.PI/2-.23)};
    this.eye=new O();this.look=new O();this.lastBoard="";this.blend=-1;this.impact=false;
    this.root.visible=false;
  }
  parryOpen(){return this.t>=3.60&&this.t<AYUSH_DEADLINE.impact;}
  paint(title,n,remaining){
    const key=[title,n,remaining].join("/");
    if(key===this.lastBoard)return;
    this.lastBoard=key;
    const ctx=this.tex.image.getContext("2d");
    const danger=remaining<2, accent=danger?"#ff7259":"#ffd16b";
    ctx.fillStyle="#171829";ctx.fillRect(0,0,512,288);
    ctx.fillStyle=accent;ctx.fillRect(0,0,512,55);
    ctx.fillStyle="#16172a";ctx.font="900 29px Arial";ctx.fillText("PCCE   /   SUBMISSIONS",18,38);
    ctx.textAlign="center";
    ctx.fillStyle="#fff8ed";ctx.font="900 49px Arial";ctx.fillText(title,256,126,476);
    ctx.fillStyle=accent;ctx.font="bold 79px monospace";ctx.fillText("0:0"+remaining,256,218);
    ctx.font="bold 23px monospace";ctx.fillStyle="#eee0cc";
    ctx.fillText(n+" OF 8 FILES SUBMITTED",256,266);ctx.textAlign="left";
    this.tex.needsUpdate=true;
  }
  step(dt){
    if(this.parried){this.parryBurst();this.done=true;return;}
    const f=AYUSH_DEADLINE,before=this.t,t=this.t=Math.min(f.end,before+dt+1e-10),d=this.d,s=d.caster,o=d.target,dir=this.dir;
    const cap=v=>Math.max(0,Math.min(1,v));
    const ease=(a,b)=>{const p=cap((t-a)/(b-a));return p*p*(3-2*p);};
    const at=x=>before<x&&t>=x;
    const show=ease(.05,.48)*(1-ease(4.44,4.94));
    if(Math.abs(show-this.blend)>.035||show===0&&this.blend!==0){
      d.arena.setLook(show?f.look:null,show);this.blend=show;
    }
    this.root.visible=t>.08&&t<4.96;
    const kiosk=ease(.08,.39)*(1-ease(2.63,3.02));
    this.screen.visible=this.buzzer.visible=kiosk>0;
    this.screen.position.set(this.home+dir*1.26, .15*kiosk, -.62);
    this.screen.scale.setScalar(.67*kiosk);
    this.screen.rotation.y=-dir*.13;
    // Rotate the palm contact point with the fighter. The right hand is
    // on the far side of the body when Ayush faces left.
    const yaw=dir*(Math.PI/2-.21);
    this.buzzer.position.set(this.home+.49*Math.sin(yaw)-.45*Math.cos(yaw),0,
      .49*Math.cos(yaw)+.45*Math.sin(yaw));
    this.buzzer.scale.set(kiosk,1.18*kiosk,kiosk);
    const snoozes=[1.00,1.80,2.54];
    if(at(.45))d.speech("caster","Trust me bro, I’ll complete the work.");
    for(const [i,atTime] of snoozes.entries())if(at(atTime)){
      d.audio.uiTap();
      d.speech("caster",["Five more minutes.","I’m basically done.","One last snooze."][i]);
    }
    if(at(f.drop)){d.audio.whoosh();d.speech("caster","Wait. It’s due NOW?");}
    const remaining=t>=f.drop?0:t>=1.80?1:t>=1?2:3;
    const title=t>=f.drop?"TIME'S UP":t>=2.54?"LAST CHANCE":t>=1.80?"SNOOZED AGAIN":t>=1?"SNOOZED":"DUE IN";
    this.paint(title,0,remaining);
    const neutral=V(t,s.char.id);
    const pulse=(at,up,down)=>ease(at-up,at)*(1-ease(at,at+down));
    let tap=0,wind=0,press=0,rebound=0;
    const spring=(age,freq,damp)=>age<=0?0:Math.exp(-damp*age)*Math.sin(freq*age);
    for(const beat of snoozes){
      tap+=pulse(beat,.16,.23);
      wind+=pulse(beat-.165,.22,.15);
      press+=pulse(beat,.055,.115);
      rebound+=spring(t-beat-.03,32,12);
    }
    this.button.position.y=.958-.065*press+.020*rebound;
    this.buzzer.rotation.z=dir*.055*rebound;
    const shrug=pulse(.54,.34,.34),panic=pulse(3.13,.48,.56);
    const duck=pulse(3.91,.45,.54), relief=pulse(4.55,.27,.43);
    const watch=ease(.26,.65)*(1-ease(2.57,2.98));
    this.casterPose=F(neutral,{
      spineT:neutral.spineT+.23*tap-.23*wind-.20*panic,
      spineF:.05+.18*tap-.19*panic+.41*duck,
      headF:.16*watch+.17*tap-.42*panic+.32*duck,headS:.16*shrug-.17*relief,
      lShF:.89+.29*shrug+.6*panic+.35*duck,lEl:1.34+.41*duck,
      lShO:.28+.58*shrug+.46*panic+.54*relief,lHand:.24+.51*duck,
      rShF:.93+.32*wind-.26*tap+.43*panic+.54*duck,
      rShO:.16+.37*shrug+.39*panic+.27*relief,
      rEl:1.36+.32*wind-1.02*tap+.34*duck,rWf:-.31*tap,
      rHand:.28+.44*tap+.32*duck
    });
    this.casterTf.x=this.home-dir*(.18*panic+.13*duck);
    this.casterTf.yaw=dir*(Math.PI/2-.21-.19*shrug-.21*panic);
    this.seal.position.set(this.targetX,.045,.17);
    this.seal.scale.setScalar(.72+.22*ease(2.84,3.53)+.61*ease(f.impact,4.35));
    this.ringMat.opacity=show*ease(2.69,3.18)*(1-ease(3.99,4.55))*(.61+.14*Math.sin(t*24));
    const rise=ease(2.54,f.drop),fall=cap((t-3.35)/(f.impact-3.35));
    const age=Math.max(0,t-f.impact);
    const squash=spring(age,28,11);
    const pileBase=this.home+dir*1.26;
    this.pile.visible=t>=1&&t<4.94;
    const pileY=1.50+1.35*rise+.29*Math.sin(Math.PI*rise)-1.41*fall*fall;
    this.pile.position.set(pileBase+(this.targetX-pileBase)*rise,pileY,-.54+.73*rise);
    this.pile.rotation.y=dir*(.18+.34*Math.sin(Math.PI*rise));
    this.pile.rotation.z=dir*(.09*Math.sin(2*Math.PI*rise)-.048*tap);
    this.pile.scale.set(1+.12*squash,Math.max(.75,1-.14*squash),1+.10*squash);
    this.cover.visible=age<.16;
    this.cover.scale.y=1-ease(3.9,4.06);
    for(let i=0;i<this.scraps.length;i++){
      const sheet=this.scraps[i],sid=i%2?1:-1;
      const spawn=(i<2?1:i<5?1.80:2.54)+.045*(i<2?i:i<5?i-2:i-5);
      const insert=ease(spawn,spawn+.18);
      sheet.visible=t>=spawn;
      // Secondary inertia lag while the stack arcs overhead.
      const lag=Math.sin(Math.PI*rise)*(i/7)*.095;
      // Real floor-clamped aerodynamic paper scatter after impact (lighter sheets flutter down slowly).
      const heavy=i<2;
      const drag=heavy?1.4:2.8;
      const g=heavy?11.2:4.6;
      const damp=age>0?(1-Math.exp(-drag*age))/drag:0;
      const vx=sid*(.95+.32*(i%4));
      const vy=heavy?1.85+.25*i:1.45+(i%3)*.32;
      const vz=((i%3)-1)*.85;
      const floorLocal=.05-pileY;
      let ly=.065+i*.113+(1-insert)*.39+vy*damp-.5*g*age*age;
      const flutter=heavy||age<=0||ly<=floorLocal?0:Math.sin(age*9.5+i*1.4)*.14*Math.exp(-age*1.1);
      if(age>0&&ly<floorLocal){
        const hitT=(vy+Math.sqrt(Math.max(0,vy*vy+2*g*Math.max(0,.065+i*.113-floorLocal))))/g;
        if(heavy&&age>hitT){
          const ia=age-hitT;
          const bvy=Math.abs(vy-g*hitT)*.26;
          ly=Math.max(floorLocal,floorLocal+bvy*ia-.5*g*ia*ia);
        }else ly=floorLocal;
      }
      const onFloor=age>0&&ly<=floorLocal+.008;
      sheet.position.set(sid*(.03+(1-insert)*.34)-dir*lag+vx*damp+flutter,
        Math.max(floorLocal,ly),
        (1-insert)*.12+vz*damp+flutter*.55);
      const settle=onFloor?.12:1;
      sheet.rotation.set(((1-insert)*.52+age*sid*(heavy?3.4:1.9))*settle,
        sid*(.035*i+(1-insert)*.55+age*(heavy?2.4:1.6)),
        sid*((1-insert)*.33+age*(heavy?3.1:1.4)+flutter*2.2)*settle);
      sheet.scale.setScalar((.38+.62*insert)*(1-ease(4.46+i*.028,4.93)));
    }
    if(!this.impact){
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,o.char.id),{headF:-.18-rise*.17,lEl:1.39,rEl:1.45,spineF:-.08});
      if(at(f.impact)){
        this.impact=true;
        this.landSuperHit(o.hp,dir,3.05,4.40);
        this.v1.set(this.targetX,1.41,.31);
        d.fx.hitSpark(this.v1,2,false,dir);
        d.fx.particles.emit(this.v1,{count:36,speed:4.2,color:0xffcb91,life:.57,size:.05,gravity:3.5,drag:1.2});
        d.fx.shockwave(this.v1,0xffbc75,.29,1.35,true);
        d.cam.shake(.22,.26);d.audio.thud();
        d.popup("DEADLINE DROP!",this.v1.set(this.targetX,2.50,.41),"#ffcf91");
      }
    } else {
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),s.x);
    }
    const split=ease(2.34,3.18),out=ease(3.92,4.67),mid=(this.home+this.targetX)*.5;
    const travel=this.targetX-this.home;
    const focus=this.home+dir*.68+(travel-dir*.68)*split+(mid-this.targetX)*out-dir*.76*split*(1-out);
    const height=1.27+1.20*split-.84*fall*fall-.43*out;
    const width=3.65+1.89*split+out*Math.max(.02,Math.abs(travel)*1.1-2.5)
      +Math.sin(Math.PI*split)*Math.abs(travel)*.56;
    d.cam.set(this.eye.set(focus-dir*.38,height+.39,width),this.look.set(focus,height,.08),8.4,43);
    if(t>=f.end)this.done=true;
  }
  dispose(){
    this.root.removeFromParent();this.d.arena.setLook(null);this.tex.dispose();
    const g=new Set(),m=new Set();
    this.root.traverse(o=>{if(o.geometry)g.add(o.geometry);if(o.material)m.add(o.material);});
    g.forEach(item=>item.dispose());m.forEach(item=>item.dispose());
  }
}

superMoveRegistry.ayush = AyushTrustMeBro;
