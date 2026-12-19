// Dhruv's original concert-style singing super, timed with its local audio cue.
const DHRUV_SCORE="/assets/dhruv-finale.mp3";
function DhruvMic(){
 const g=new x();g.name="dhruv-stage-mic";
 const handle=new E({color:0x332445,roughness:.53,metalness:.32});
 const grille=new E({color:0xb8a9ce,roughness:.48,metalness:.38});
 const accent=new E({color:0xe9aa5d,emissive:0x96552a,emissiveIntensity:.43});
 const stem=new C(new D(.021,.018,.139,12),handle);g.add(stem);
 const capsule=new C(new D(.032,.037,.056,16),grille);capsule.position.y=.082;g.add(capsule);
 const dome=new C(new pe(.022,.011,7,17),grille);dome.rotation.x=-Math.PI/2;dome.position.y=.111;g.add(dome);
 const trim=new C(new D(.028,.023,.014,12),accent);trim.position.y=.052;g.add(trim);
 HetavPart(g,.013,.024,.007,accent,0,-.021,.021);
 return g;
}
function DhruvNote(color){
 const g=new x();
 const m=new E({color,emissive:color,emissiveIntensity:.37,roughness:.67});
 const o=new C(new ge(.063,18),m);o.position.set(-.031,-.076,0);o.scale.y=.71;g.add(o);
 HetavPart(g,.024,.19,.026,m,.019,-.008,0);
 HetavPart(g,.085,.026,.027,m,.051,.084,0).rotation.z=-.28;
 return g;
}
function DhruvWave(color,strength){
 const g=new x();g.name="dhruv-vocal-wave";
 const m=new E({color,emissive:color,emissiveIntensity:.38,transparent:true,opacity:.83,roughness:.55,depthWrite:false});
 const rim=new C(new pe(.36,.018,7,38),m);g.add(rim);
 const thin=m.clone();thin.opacity=.5;
 const inside=new C(new pe(.284,.009,6,32),thin);g.add(inside);
 const note=DhruvNote(color);g.add(note);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  HetavPart(g,i%2?.047:.075,.014,.015,m,Math.cos(a)*.43,Math.sin(a)*.43,0).rotation.z=a;
 }
 return {g,m,thin,note,strength};
}
class DhruvEncore extends ou {
 constructor(d){
  super(d);
  this.root=new x();this.root.name="dhruv-encore";
  this.mic=DhruvMic();this.root.add(this.mic);
  this.floor=new x();this.floor.name="dhruv-concert-floor";
  this.root.add(this.floor);
  this.floorRings=[0x815def,0xfbb361,0xa984ff].map((color,i)=>{
   const mat=new E({color,emissive:color,emissiveIntensity:.28,transparent:true,opacity:.0,depthWrite:false});
   const rim=new C(new pe(.66+i*.21,.012,5,44),mat);
   rim.rotation.x=-Math.PI/2;this.floor.add(rim);return {rim,mat};
  });
  this.equalizer=new x();this.root.add(this.equalizer);
  this.bars=Array.from({length:13},(_,i)=>{
   const color=i%4===0?0xffbc77:0x9e7dff,m=new E({color,emissive:color,emissiveIntensity:.28,transparent:true,opacity:.0,depthWrite:false});
   const g=HetavPart(this.equalizer,.040,.18,.033,m,(i-6)*.145,0,0);g.castShadow=false;
   return {g,m};
  });
  const specs=[[0x9e7dff,1.13,1.02,.78],[0xd58cff,1.87,1.05,.99],[0xf6ad74,2.74,1.17,1.42]];
  this.waves=specs.map(([color,at,flight,strength])=>{
   const wave=DhruvWave(color,strength);wave.g.visible=false;this.root.add(wave.g);
   return {...wave,color,at,flight,from:new O(),to:new O(),launched:false,landed:false};
  });
  this.notes=Array.from({length:6},(_,i)=>{
   const v=DhruvNote(i%2?0xffc38b:0xa489ff);v.visible=false;this.root.add(v);return v;
  });
  this.pos=new O();this.look=new O();this.head=new O();this.score=false;this.hit=false;
  d.scene.add(this.root);
 }
 parryOpen(){return this.t>=3.58&&this.t<3.91}
 step(dt){
  const t=this.t=Math.min(5,this.t+dt+1e-10),d=this.d,s=d.caster,o=d.target,dir=s.facing||1;
  if(this.parried){this.parryBurst();this.done=true;return}
  if(!this.score){
   this.score=true;d.audio.playClip(DHRUV_SCORE,1);
  }
  const cap=v=>Math.max(0,Math.min(1,v)),ease=v=>{const p=cap(v);return p*p*(3-2*p)};
  const idle=V(t,s.char.id),crescendo=ease((t-2.77)/.89), lift=ease(t/.54),fall=ease((t-4.07)/.86);
  const singing=F(idle,{rShF:1.35,rShO:.15,rShT:.43,rEl:2.11,rHand:.73,rWf:-.37,lShF:.81+.62*crescendo,lShO:.46,lEl:1.46-.92*crescendo,
   lHand:.23,spineF:.11-.15*crescendo,spineT:.16*Math.sin(t*3.1),headF:.07-.23*crescendo,headT:.20,headS:-.09+.027*Math.sin(t*12)});
  this.casterPose=I(idle,singing,lift*(1-fall));
  d.casterRig.handWorld("r",this.v1);
  if(d.casterRig.headWorld)d.casterRig.headWorld(this.head);
  else this.head.copy(this.v1).add(new O(-dir*.07,.14,0));
  this.mic.position.copy(this.v1).lerp(this.head,.25*lift*(1-fall));
  this.mic.position.y+=.026;this.mic.position.z+=.056;
  this.mic.rotation.set(.25,dir*.22,-dir*(.33+crescendo*.26));
  this.mic.scale.setScalar(Math.max(.001,ease(t/.23)*(1-ease((t-4.46)/.44))));
  this.mic.visible=t<4.90;
  const show=ease(t/.63)*(1-ease((t-4.34)/.56));
  this.floor.position.set(s.x,.022,.06);
  this.floorRings.forEach(({rim,mat},i)=>{
   mat.opacity=show*(.35+.16*Math.sin(t*9-i*.78));
   rim.scale.setScalar(1+.08*Math.sin(t*6+i)+crescendo*.24);
  });
  const center=(s.x+o.x)*.5;
  this.equalizer.position.set(center,.40,-.74);
  this.bars.forEach(({g,m},i)=>{
   const h=.54+Math.abs(Math.sin(t*(7+i%3)+i*.68))*(1.35+crescendo*1.04);
   g.scale.y=h;g.position.y=h*.087;m.opacity=show*(.40+crescendo*.19);
  });
  this.notes.forEach((n,i)=>{
   const p=(t*.57+i/6)%1;
   n.visible=t>.63&&t<4.42;
   n.position.set(s.x+dir*(.14+p*.87)+Math.cos(p*6+i)*.27,1.31+p*.96,.25+Math.sin(i+t*2)*.21);
   n.rotation.z=Math.sin(i+t*3.0)*.27;
   n.scale.setScalar(.19+Math.sin(Math.PI*p)*.48);
  });
  if(!this.hit){this.settleTarget(dt);this.targetPose=F(Kl(t,o.char.id),{headF:-.15,spineS:-dir*.08})}
  else{this.targetPose=null;if(o.state!=="frozen")o.update(et(),s.x)}
  for(let i=0;i<this.waves.length;i++){
   const b=this.waves[i],last=i===2;
   if(t<b.at)continue;
   if(!b.launched){
    b.launched=true;b.from.copy(this.head);b.from.x+=dir*.15;b.from.y-=.14;b.from.z+=.18;
    d.targetRig.chestWorld(b.to);b.to.y+=(i-1)*.13;b.to.z+=.18;
   }
   const u=cap((t-b.at)/b.flight),p=ease(u);
   b.g.visible=u<1;
   if(b.g.visible){
    b.g.position.copy(b.from).lerp(b.to,p);
    b.g.position.y+=Math.sin(Math.PI*p)*(.20+i*.14);b.g.position.z+=Math.sin(Math.PI*p)*.22;
    b.g.rotation.set(.1*Math.sin(t*5),dir*(.45+.41*p),dir*(.10+.26*p+i*.20));
    b.g.scale.setScalar((.56+1.3*ease(p/.62))*b.strength*(1-.46*ease((p-.88)/.12)));
    b.m.opacity=.84*(1-.41*p);b.thin.opacity=.53*(1-.45*p);
    b.note.rotation.z=dir*.47*Math.sin(t*4);
   }else if(!b.landed){
    b.landed=true;
    d.fx.particles.emit(b.to,{count:last?38:13,speed:last?4:1.8,color:b.color,life:.55,size:.052,gravity:1.8,drag:1.4});
    d.fx.shockwave(b.to,b.color,last?.31:.15,last?1.47:.67,true);
    if(last&&!this.hit){
     this.hit=true;d.audio.thud();d.cam.shake(.20,.25);
     d.popup("HIGH NOTE ENCORE!",this.v3.set(o.x,2.65,.42),"#ffd098");
     this.landSuperHit(o.hp,dir,3.0,4.22);
    }
   }
  }
  const span=Math.abs(s.x-o.x),close=1-ease((t-.85)/1.50);
  d.cam.set(this.pos.set(center-dir*(.30+close*.82),2.11+close*.15,Math.max(4.68,span*.94+3.22)-close*.59),this.look.set(center-dir*close*.66,1.45,.14),3,44);
  if(t>=5)this.done=true;
 }
 dispose(){
  this.root.removeFromParent();
  if(this.parried)dHrStop(this.d.audio);
  const geo=new Set(),mat=new Set();this.root.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mat.add(o.material)});
  geo.forEach(g=>g.dispose());mat.forEach(m=>m.dispose());
 }
}
function dHrStop(audio){
 const decoded=audio.clipBuffers?.get(DHRUV_SCORE);
 if(audio.clip?.src?.includes(DHRUV_SCORE)||(decoded&&audio.bufClip?.src?.buffer===decoded))audio.stopClip?.(.16);
}
