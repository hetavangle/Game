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
  const panel=material(0xffffff,{map:tex,emissive:0x312047,emissiveIntensity:.16});
  box(screen,2.20,1.232,.007,panel,0,1.19,.095);
  for(const a of [-1,1])box(screen,.035,1.17,.028,lamp,a*1.145,1.19,.109);
  const scraps=[];
  for(let i=0;i<8;i++){
    const sheet=new x();
    sheet.name="ayush-pending-assignment-"+(i+1);
    box(sheet,.83,.030,.54,i%3===0?brass:ivory,0,0,0);
    box(sheet,.10,.006,.51,i%3===0?red:ink,-.355,.018,0);
    box(sheet,.31,.008,.025,ink,-.076,.019,-.155);
    box(sheet,.42,.008,.019,ink,-.033,.019,-.068);
    box(sheet,.39,.008,.019,ink,-.065,.019,.011);
    box(sheet,.15,.011,.112,red,.257,.021,.141);
    pile.add(sheet);scraps.push(sheet);
  }
  const cover=box(pile,.89,.10,.58,ink,0,-.059,0);
  const ringMat=material(0xffa35e,{emissive:0xde6641,emissiveIntensity:.30,transparent:true,opacity:0,depthWrite:false});
  for(const r of [.45,.67,.90]){
    const ring=new C(new pe(r,.012,5,38),ringMat);ring.rotation.x=-Math.PI/2;seal.add(ring);
  }
  return {screen,pile,scraps,seal,cover,ringMat,tex};
}
class AyushTrustMeBro extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="ayush-trust-me-bro";
    Object.assign(this,ayushDeadlineProps());
    this.root.add(this.screen,this.pile,this.seal);d.scene.add(this.root);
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
    ctx.fillStyle="#211936";ctx.fillRect(0,0,512,288);
    ctx.fillStyle=remaining===0?"#ab4548":"#3b3154";ctx.fillRect(0,0,512,62);
    ctx.fillStyle="#f3d39c";ctx.font="bold 22px monospace";ctx.fillText("PCCE / ASSIGNMENT PORTAL",19,38);
    ctx.fillStyle="#fbefdb";ctx.font="bold 42px sans-serif";ctx.fillText(title,24,126);
    ctx.fillStyle="#493b65";ctx.fillRect(24,155,464,24);
    ctx.fillStyle=remaining===0?"#f18c70":"#f2c979";ctx.fillRect(24,155,Math.max(5,n*4.64),24);
    ctx.font="bold 24px monospace";ctx.fillStyle="#f5d089";ctx.fillText(n+"% COMPLETE",24,228);
    ctx.textAlign="right";ctx.fillStyle=remaining<2?"#ff9d87":"#ddd1ff";
    ctx.fillText(remaining===0?"OVERDUE":"0:0"+remaining+" LEFT",488,228);ctx.textAlign="left";
    ctx.fillStyle="#baacce";ctx.font="17px monospace";ctx.fillText("STATUS: "+(remaining===0?"NO MORE EXTENSIONS":"SUBMISSION PENDING"),24,264);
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
    this.screen.position.set(this.home+dir*.44, -.56*(1-show), -1.02);
    this.screen.scale.setScalar(.92+.08*show);
    this.screen.rotation.y=dir*.039;
    const snoozes=[1.00,1.80,2.54];
    if(at(.45))d.speech("caster","Trust me bro, I’ll complete the work.");
    for(const [i,atTime] of snoozes.entries())if(at(atTime)){
      d.audio.uiTap();
      d.speech("caster",["Five more minutes.","I’m basically done.","One last snooze."][i]);
    }
    if(at(f.drop)){d.audio.whoosh();d.speech("caster","Wait. It’s due NOW?");}
    const remaining=t>=f.drop?0:t>=2.55?1:t>=1.80?2:3;
    const title=t>=f.impact?"DEADLINE DROP!":t>=f.drop?"TIME'S UP":t>=2.54?"SNOOZED AGAIN":t>=1.80?"REMIND ME LATER":t>=1?"SNOOZED":"TRUST ME BRO";
    this.paint(title,t>=f.drop?2:t>=1?1:0,remaining);
    const neutral=V(t,s.char.id), shrug=ease(.19,.50)*(1-ease(.87,1.08));
    const tap=snoozes.reduce((sum,q)=>sum+Math.max(0,1-Math.abs(t-q)*6.0),0);
    const alarm=ease(2.91,3.42)*(1-ease(4.32,4.74));
    this.casterPose=F(neutral,{spineT:neutral.spineT+.16*shrug-.21*alarm,headF:neutral.headF-.13*shrug+.29*alarm,
      lShF:neutral.lShF+.37*shrug+.54*alarm,lEl:neutral.lEl+.27*shrug,
      rShF:neutral.rShF+.34*shrug+.70*tap+.47*alarm,rEl:neutral.rEl+.37*shrug-.52*tap+.15*alarm,
      rHand:.27+.73*tap,lHand:.35+.46*alarm});
    this.casterTf.x=this.home-dir*.23*alarm;
    this.casterTf.yaw=dir*(Math.PI/2-.27-.12*shrug);
    this.seal.position.set(this.targetX,.045,.17);
    this.seal.scale.setScalar(.72+.22*ease(2.84,3.53)+.61*ease(f.impact,4.35));
    this.ringMat.opacity=show*ease(2.69,3.18)*(1-ease(3.99,4.55))*(.61+.14*Math.sin(t*24));
    const rise=ease(2.48,f.drop),fall=cap((t-f.drop)/(f.impact-f.drop)),scatter=ease(f.impact,4.62);
    this.pile.position.set(this.home+dir*.54+(this.targetX-this.home-dir*.54)*rise,.66+2.37*rise-2.27*fall*fall,.29);
    this.pile.rotation.y=dir*.24;this.pile.visible=t>.60&&t<4.64;
    this.cover.visible=t>2.37;
    this.cover.scale.setScalar(Math.max(.001,1-scatter));
    for(let i=0;i<this.scraps.length;i++){
      const sheet=this.scraps[i],spawn=.61+i*.254;
      const insert=ease(spawn,spawn+.39),spread=scatter*(.44+i*.08),sid=i%2?1:-1;
      sheet.visible=t>=spawn;
      sheet.position.set((i-3.5)*.024+(1-insert)*sid*.32+sid*spread,(i+1)*.033+(1-insert)*.32+Math.sin(Math.PI*scatter)*(.37+i*.09),(1-insert)*.22+sid*spread*.54);
      sheet.rotation.set((1-insert)*.42+scatter*i*.36,sid*(.038*i+(1-insert)*.32+scatter*2.2),.021*i+scatter*sid*1.25);
      sheet.scale.setScalar((.55+.45*insert)*(1-scatter*.84));
    }
    if(!this.impact){
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,o.char.id),{headF:-.18-rise*.17,lEl:1.39,rEl:1.45,spineF:-.08});
      if(at(f.impact)){
        this.impact=true;
        this.landSuperHit(o.hp,dir,3.05,4.40);
        this.v1.set(this.targetX,1.02,.31);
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
    const split=ease(2.19,3.20),mid=(this.home+this.targetX)*.5;
    const focus=this.home+dir*.35+(mid-this.home-dir*.35)*split;
    d.cam.set(this.eye.set(focus-dir*.22,2.04+.28*split,4.30+split*Math.max(.66,Math.abs(this.home-this.targetX)*.76-.4)),this.look.set(focus,1.42,.06),3.0,43);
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
