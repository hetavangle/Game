/* Nikhil's cinematic super: all furniture, lighting and Foley are local game assets. */
const NIKHIL_CANTEEN_AUDIO = "/assets/nikhil-canteen.wav";
const NIKHIL_CANTEEN = Object.freeze({
  duration: 7.4, tableThrow: 4.25, tableHit: 5.04, chairThrow: 4.95, chairHit: 5.78,
  look: { skyTop:0x233954, skyMid:0x74637a, skyBottom:0xf6ac71, fog:0x66546a,
    sunColor:0xffcf93, hemiSky:0xb7d9e6, hemiGround:0x745658, sun:.73, hemi:.85, exposure:.93 }
});
function nikhilCanteenSet() {
  const decor = new x(), table = new x(), chair = new x(), cup = new x(), saucer = new x();
  const mat = (color,opts={}) => new E({color,roughness:.72,...opts});
  const dark=mat(0x182f3e), blue=mat(0x2c5864), wood=mat(0x934e33), warm=mat(0xb96d43), gold=mat(0xf1bd70), glaze=mat(0xeadcbb,{roughness:.31}), tea=mat(0x985534,{roughness:.21}), cream=mat(0xffe0a4,{emissive:0xffa853,emissiveIntensity:.52});
  const shade=mat(0x2d756b,{side:2}), cloth=mat(0xf0c57b,{side:2});
  const box=(p,w,h,l,m,a,b,c)=>{
    const piece=new C(new T(w,h,l),m);piece.position.set(a,b,c);p.add(piece);return piece;
  };
  const cyl=(p,top,base,h,m,a,b,c,n=16)=>{
    const piece=new C(new D(top,base,h,n),m);piece.position.set(a,b,c);p.add(piece);return piece;
  };
  const ring=(p,r,w,m,a,b,c)=>{
    const piece=new C(new pe(r,w,6,28),m);piece.position.set(a,b,c);p.add(piece);return piece;
  };
  const group=(p,name)=>{const g=new x();g.name=name;p.add(g);return g;};
  decor.name="nikhil-canteen-set";table.name="nikhil-canteen-table";chair.name="nikhil-canteen-chair";cup.name="nikhil-steaming-chai";
  // Hardwood table, metal frame and brass feet. The top is segmented so the finish reads in motion.
  box(table,1.00,.085,.64,warm,0,.76,0);
  box(table,1.025,.041,.652,wood,0,.725,0);
  for(const z of [-.16,0,.16]) box(table,.935,.003,.012,wood,0,.805,z);
  for(const a of [-.405,.405]) for(const c of [-.237,.237]) {
    box(table,.051,.69,.051,dark,a,.367,c);
    box(table,.068,.045,.068,gold,a,.038,c);
  }
  for(const a of [-.405,.405]) box(table,.045,.047,.498,blue,a,.285,0);
  box(table,.86,.043,.045,blue,0,.285,-.229);
  // Curved-looking slatted chair, face local +X, with a visible brass-trimmed seat.
  for(const a of [-.210,.191]) for(const c of [-.195,.195]){
    box(chair,.042,.49,.043,blue,a,.251,c);
    box(chair,.055,.032,.055,dark,a,.028,c);
  }
  box(chair,.477,.040,.457,gold,0,.478,0);
  box(chair,.459,.055,.433,warm,0,.504,0);
  for(const c of [-.19,.19]) box(chair,.053,.48,.046,blue,-.219,.720,c);
  for(const b of [.695,.825,.953]) box(chair,.038,.081,.419,warm,-.226,b,0);
  // Saucer, chai surface, glazed rim and handle are separate meshes.
  cyl(saucer,.105,.085,.019,glaze,0,.01,0,24);
  ring(saucer,.090,.004,gold,0,.022,0).rotation.x=Math.PI/2;
  cyl(cup,.057,.043,.095,glaze,0,.047,0,20);
  cyl(cup,.052,.05,.005,tea,0,.096,0,20);
  ring(cup,.056,.006,glaze,0,.098,0).rotation.x=Math.PI/2;
  ring(cup,.027,.008,glaze,.060,.055,0);
  ring(cup,.050,.003,gold,0,.055,0).rotation.x=Math.PI/2;
  // Pop-up counter and striped awning. Kept behind the fighters so it never hides a hit.
  box(decor,2.86,.075,1.80,dark,0,.036,.10);
  box(decor,2.79,.005,1.73,blue,0,.077,.10);
  for(const x of [-1.33,1.33]) box(decor,.018,.006,1.52,gold,x,.083,.10);
  for(const z of [-.68,.88]) box(decor,2.67,.006,.018,gold,0,.083,z);
  box(decor,2.54,.16,.35,dark,0,.18,-.87);
  box(decor,2.54,.16,.35,wood,0,.82,-.87);
  for(let i=0;i<12;i++) box(decor,.17,.59,.030,i%2?warm:wood,(i-5.5)*.203,.466,-.694);
  for(const x of [-1.22,1.22]) {
    box(decor,.066,2.08,.071,dark,x,1.04,-1.03);
    box(decor,.077,.077,.41,blue,x,2.01,-.83);
  }
  for(let i=0;i<10;i++) {
    const stripe=box(decor,.258,.041,.70,i%2?cloth:shade,(i-4.5)*.254,2.07,-.75);
    stripe.rotation.x=-.17;
    box(decor,.258,.112,.040,i%2?cloth:shade,(i-4.5)*.254,1.992,-.397);
  }
  const signTx=Xt(512,128,ctx=>{
    ctx.fillStyle="#212a36";ctx.fillRect(0,0,512,128);
    ctx.strokeStyle="#edbc75";ctx.lineWidth=5;ctx.strokeRect(6,6,500,116);
    ctx.textAlign="center";ctx.fillStyle="#ffe6b4";ctx.font="bold 51px Georgia";ctx.fillText("PCCE CHAI CLUB",256,66);
    ctx.fillStyle="#9ed9c6";ctx.font="bold 17px sans-serif";ctx.fillText("CANTEEN SPECIAL  /  CUTTING CHAI",256,101);
  });
  box(decor,1.51,.371,.014,mat(0xffffff,{map:signTx,emissive:0x67502d,emissiveIntensity:.15}),0,2.352,-.998);
  // Kettle and stacked cups on the back counter.
  cyl(decor,.115,.15,.24,blue,-.74,1.014,-.80);
  cyl(decor,.074,.096,.032,gold,-.74,1.151,-.80);
  cyl(decor,.030,.034,.040,dark,-.74,1.186,-.80);
  cyl(decor,.029,.051,.16,blue,-.58,1.047,-.80).rotation.z=-1.10;
  ring(decor,.104,.014,dark,-.875,1.030,-.80);
  for(const a of [.53,.67,.81]) cyl(decor,.05,.033,.086,glaze,a,.940,-.81);
  // Soft steam curls (transparent, no giant additive white bloom).
  const steam=[];
  for(let i=0;i<6;i++){
    const m=mat(0xffe4ca,{transparent:true,opacity:0,depthWrite:false});
    const v=new C(new pe(.095,.008,5,17,Math.PI*1.22),m);
    decor.add(v); steam.push({v,m});
  }
  const lanterns=[];
  for(let i=0;i<7;i++){
    const a=(i-3)*.344, y=1.93-.095*Math.sin(Math.PI*i/6);
    box(decor,.008,.075,.008,dark,a,y+.070,-.385);
    const lantern=group(decor,"nikhil-string-lantern");lantern.position.set(a,y,-.385);
    cyl(lantern,.033,.049,.071,cream,0,0,0,10);
    cyl(lantern,.024,.027,.019,dark,0,.043,0,10);
    lanterns.push(lantern);
  }
  return {decor,table,chair,cup,saucer,steam,lanterns,signTx};
}
class NikhilCanteenChaos extends ou {
  constructor(d) {
    super(d);
    this.root=new x(); this.root.name="nikhil-canteen-chaos";
    Object.assign(this,nikhilCanteenSet());
    this.root.add(this.decor,this.table,this.chair,this.cup,this.saucer);
    d.scene.add(this.root);
    this.side=d.caster.facing||1;
    this.home=d.caster.x;
    this.seat=this.home-.40*this.side;
    this.targetX=d.target.x;
    this.eye=new O();this.look=new O();this.point=new O();this.face=new O();this.hand=new O();
    this.casterTf={x:this.home,y:0,z:0,yaw:this.side*(Math.PI/2-.22)};
    this.phaseName="arrival";
    this.lookBlend=-1;
    this.tableImpact=false; this.chairImpact=false;
    this.tableFlight=false; this.chairFlight=false;
    this.audioStarted=false;
    this.cupHeld=false;
    this.root.visible=false;
  }
  parryOpen() { return this.t >= 5.48 && this.t < NIKHIL_CANTEEN.chairHit; }
  step(dt) {
    if(this.parried){this.parryBurst();this.done=true;return;}
    const f=NIKHIL_CANTEEN, before=this.t, t=this.t=Math.min(f.duration,before+dt+1e-10);
    const d=this.d,s=d.caster,o=d.target,dir=this.side;
    const clamp=v=>Math.max(0,Math.min(1,v));
    const beat=(a,b)=>{const p=clamp((t-a)/(b-a));return p*p*(3-2*p);};
    const cross=at=>before<at&&t>=at;
    const up=beat(.10,.70),away=beat(6.42,7.26),setMix=up*(1-away);
    this.root.visible=t>.1&&t<7.29;
    const mood=beat(.06,.94)*(1-beat(6.25,7.31));
    if(Math.abs(this.lookBlend-mood)>.028||mood===0&&this.lookBlend!==0){
      d.arena.setLook(mood?f.look:null,mood);this.lookBlend=mood;
    }
    this.decor.position.set(this.seat+dir*.37,-.02-.48*(1-setMix),.07);
    this.decor.scale.setScalar(.89+.11*setMix);
    this.saucer.visible=t<f.tableThrow;
    const tableX=this.seat+dir*.72,chairX=this.seat-dir*.14;
    const cupX=tableX-dir*.23;
    this.saucer.position.set(cupX,.797,.21);
    this.table.position.set(tableX,-.75*(1-up),.12);
    this.chair.position.set(chairX,-.50*(1-up),.05);
    this.chair.rotation.y=dir===1?0:Math.PI;
    if(!this.tableFlight&&t>=3.97) {
      const grip=beat(3.97,f.tableThrow);
      this.table.position.y=.10*grip;
      this.table.rotation.z=dir*-.24*grip;
    }
    if(!this.chairFlight&&t>=4.55) {
      const grip=beat(4.55,f.chairThrow);
      this.chair.position.x+=dir*.16*grip;
      this.chair.position.y=.13*grip;
      this.chair.rotation.z=dir*-.32*grip;
    }
    const sit=beat(.48,1.16)*(1-beat(3.52,4.10));
    const reach=beat(1.24,1.61)*(1-beat(3.18,3.49));
    const sip=beat(1.77,2.30)*(1-beat(2.69,3.08));
    const throw1=beat(3.91,4.34)*(1-beat(4.48,4.72));
    const throw2=beat(4.60,5.05)*(1-beat(5.19,5.59));
    const neutral=V(t,s.char.id);
    const seated=F(neutral,{rootY:-.43,rootZ:.025,...B(-.43,.38,.41),lThO:.12,rThO:.12,
      hipsT:0,spineF:.07,headT:-.12,headF:.04+.16*sip,rShF:.42+.63*reach+.12*sip,
      rEl:.86+.46*reach+.31*sip,rShO:.17,rHand:.45+.35*reach,lShF:.63,lEl:1.18,lShO:.19});
    const lift=F(neutral,{rootY:-.12,spineF:.14-throw1*.20-throw2*.12,spineT:.18*(throw1-throw2),
      rShF:.72+1.07*throw1+.95*throw2,rEl:1.73-.98*(throw1+throw2),rShO:.23,lShF:.79+1.1*throw1,
      lEl:1.77-.89*throw1,lShO:.30,headF:-.12*throw2});
    this.casterPose=I(I(neutral,seated,sit),lift,Math.max(throw1,throw2));
    this.casterTf.x=this.home+(this.seat-this.home)*beat(.28,1.14)*(1-beat(6.63,7.31))+dir*.10*(throw1+throw2);
    this.casterTf.z=.05*sit;
    this.casterTf.yaw=dir*(Math.PI/2-.28-.18*sit+.16*throw2);
    this.phaseName=t<.68?"arrival":t<1.50?"sit":t<1.92?"reach":t<2.86?"sip":t<3.53?"set-down":t<f.tableThrow?"stand":t<f.chairThrow?"table":t<f.chairHit?"chair":"impact";
    this.cupHeld=t>=1.46&&t<3.42;
    this.cup.visible=t>.60&&t<4.20;
    if(!this.cupHeld)this.cup.position.set(cupX,.824,.21);
    this.cup.rotation.set(.10+1.19*sip,dir*.26,-dir*.11*sip);
    if(!this.audioStarted&&t>=.02){this.audioStarted=true;d.audio.playClip(NIKHIL_CANTEEN_AUDIO,.78);}
    if(cross(.64))d.speech("caster","First, chai.");
    if(cross(2.52))d.speech("caster","Perfect.");
    if(cross(3.68))d.speech("caster","Okay. Break's over.");
    for(let i=0;i<this.lanterns.length;i++) this.lanterns[i].rotation.z=.11*Math.sin(t*2.8+i*.57);
    if(cross(f.tableThrow)){this.tableFlight=true;d.audio.whoosh();}
    if(cross(f.chairThrow)){this.chairFlight=true;d.audio.whoosh();}
    const flight=(item,from,at,hit,angle,lift,sourceZ)=>{
      const p=clamp((t-at)/(hit-at)),exit=clamp((t-hit)/.58);
      const advance=t<hit?p:1+exit*.34;
      item.visible=t<hit+.58;
      item.position.set(from+(this.targetX-from)*advance,.07+Math.sin(Math.PI*p)*lift+.73*p*(1-exit),sourceZ+Math.sin(Math.PI*p)*.15+exit*.70);
      item.rotation.x=angle*.30*p;item.rotation.y=dir*angle*.82*advance;item.rotation.z=dir*-angle*advance;
      item.scale.setScalar(1-exit*.92);
    };
    if(this.tableFlight)flight(this.table,tableX,f.tableThrow,f.tableHit,3.6,.96,.17);
    if(this.chairFlight)flight(this.chair,chairX+dir*.16,f.chairThrow,f.chairHit,5.0,1.37,.22);
    const spark=(c,count,speed,y,depth)=>{
      this.point.set(this.targetX,y,depth);
      d.fx.particles.emit(this.point,{count,speed,color:c,life:.59,size:.046,gravity:3.4,drag:1.25});
      d.fx.shockwave(this.point,c,.27,1.25,true);
    };
    if(!this.chairImpact) {
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,o.char.id),{spineF:-.05-.19*beat(4.46,4.92),headF:-.06-.19*beat(4.55,4.94),lEl:1.46,rEl:1.68});
      if(cross(f.tableHit)){this.tableImpact=true;spark(0xe5ac77,22,2.7,.93,.29);d.audio.thud();d.cam.shake(.12,.19);}
      if(cross(f.chairHit)){
        this.chairImpact=true;
        this.landSuperHit(o.hp,dir,3.3,5.15);
        spark(0xffd18b,42,4.65,1.22,.33);d.audio.thud();d.cam.shake(.24,.29);
        d.popup("CANTEEN CHAOS!",this.point.set(this.targetX,2.46,.36),"#f5daa0");
      }
    }else{
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),s.x);
    }
    const pull=beat(3.70,4.52),returnCam=beat(6.26,7.25),focus=this.seat+dir*.30;
    const mid=(this.home+this.targetX)*.5,separation=Math.abs(this.home-this.targetX);
    const open=Math.max(pull,returnCam);
    const cameraCenter=focus+(mid-focus)*open;
    d.cam.set(this.eye.set(cameraCenter-dir*(.55-.18*open),1.80+.43*open,3.48+open*Math.max(1.38,separation*.85)),this.look.set(cameraCenter,1.27+.08*open,.10),3.4,43);
    this.sipBlend=sip;
    if(t>=f.duration)this.done=true;
  }
  afterVisuals() {
    if(!this.root.visible)return;
    const t=this.t,dir=this.side;
    if(this.cupHeld) {
      this.d.casterRig.handWorld("r",this.hand);
      this.d.casterRig.headWorld(this.face);
      this.face.y-=.155;this.face.x+=dir*.105;this.face.z+=.067;
      this.cup.position.copy(this.hand).add(this.point.set(dir*.034,.034,.022)).lerp(this.face,this.sipBlend*.32);
    }
    for(let i=0;i<this.steam.length;i++){
      const {v,m}=this.steam[i],p=(t*.69+i/this.steam.length)%1;
      v.position.set(this.cup.position.x+Math.sin(p*7+i)*.055,this.cup.position.y+.12+p*.32,this.cup.position.z+.03+Math.cos(i+p*7)*.036);
      v.scale.setScalar(.16+p*.68);v.rotation.z=t*.55+i*1.7;
      m.opacity=this.cup.visible ? .32*Math.sin(Math.PI*p)*(1-.5*this.sipBlend) : 0;
    }
  }
  dispose() {
    this.root.removeFromParent();
    this.d.arena.setLook(null);
    this.signTx.dispose();
    const g=new Set(),m=new Set();
    this.root.traverse(o=>{if(o.geometry)g.add(o.geometry);if(o.material)m.add(o.material);});
    g.forEach(x=>x.dispose());m.forEach(x=>x.dispose());
    const a=this.d.audio,buf=a.clipBuffers?.get(NIKHIL_CANTEEN_AUDIO);
    if(this.parried&&(a.clip?.src?.includes(NIKHIL_CANTEEN_AUDIO)||buf&&a.bufClip?.src?.buffer===buf))a.stopClip?.(.14);
  }
}
