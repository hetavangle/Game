// Original gift-box props and a six-second, game-only cinematic.
function AbhishekGift(color,ribbon){
  const box=new x();box.name="abhishek-goodie";
  const paper=new E({color,roughness:.76});
  const trim=new E({color:ribbon,roughness:.43,emissive:ribbon,emissiveIntensity:.12});
  const tag=new E({color:0xfff4ca,roughness:.60});
  HetavPart(box,.285,.243,.242,paper,0,-.023,0);
  HetavPart(box,.307,.058,.259,paper,0,.119,0);
  HetavPart(box,.061,.273,.010,trim,0,.007,.124);
  HetavPart(box,.061,.273,.010,trim,0,.007,-.124);
  HetavPart(box,.012,.271,.059,trim,.148,.007,0);
  HetavPart(box,.012,.271,.059,trim,-.148,.007,0);
  HetavPart(box,.302,.010,.057,trim,0,.152,0);
  HetavPart(box,.059,.010,.261,trim,0,.152,0);
  for(const side of [-1,1])HetavPart(box,.102,.017,.053,trim,side*.042,.177,0).rotation.z=side*.5;
  HetavPart(box,.085,.057,.013,tag,.086,.087,.134).rotation.z=-.24;
  return box;
}
class AbhishekAmbassador extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="abhishek-ambassador";
    const slots=[[0xa63944,0xffd879],[0x15765f,0xffe7a0],[0x323a81,0x87e6ff],[0xe4852b,0xffedb0]];
    this.goods=slots.map(([color,ribbon],i)=>{
      const model=AbhishekGift(color,ribbon);model.visible=false;this.root.add(model);
      return {model,ribbon,at:[1.24,2.04,2.86,3.69][i],flight:[.76,.85,.85,1.10][i],
        from:new O(),to:new O(),released:false,landed:false};
    });
    this.pos=new O();this.look=new O();this.hit=false;
    d.scene.add(this.root);
  }
  parryOpen(){return this.t>=4.46&&this.t<4.79}
  step(dt){
    this.t=Math.min(6,this.t+dt+1e-10);
    const d=this.d,t=this.t,s=d.caster,o=d.target,dir=s.facing||1;
    if(this.parried){this.parryBurst();this.done=true;return}
    const clamp=v=>Math.min(1,Math.max(0,v)), smooth=v=>{const a=clamp(v);return a*a*(3-2*a)};
    const idle=V(t,s.char.id);
    const present=F(idle,{rShF:1.64,rShO:.23,rEl:1.71,rHand:.64,lShF:1.27,lShO:.20,lEl:1.57,lHand:.53,spineF:.05,headF:.02});
    const toss=F(idle,{rShF:1.78,rShO:-.12,rEl:.17,rHand:.13,lShF:1.22,lShO:.24,lEl:1.42,lHand:.55,spineF:.18,spineT:.28,headF:-.08});
    const flourish=F(idle,{lShF:1.33,lShO:.50,lEl:.68,rShF:1.62,rShO:.58,rEl:.44,spineF:.15,headF:.15});
    const pulse=Math.max(0,...this.goods.map(g=>smooth(1-Math.abs(t-g.at)/.26)));
    this.casterPose=t<.71?I(idle,present,smooth(t/.64)):
      t<4.37?I(present,toss,pulse):
      I(I(present,flourish,smooth((t-4.37)/.45)),idle,smooth((t-5.15)/.72));
    if(!this.hit){this.settleTarget(dt);this.targetPose=F(Kl(t,o.char.id),{headF:-.18,spineT:-.09})}
    else {this.targetPose=null;if(o.state!=="frozen")o.update(et(),s.x)}
    d.casterRig.handWorld("r",this.v1);d.casterRig.handWorld("l",this.v2);
    for(let i=0;i<this.goods.length;i++){
      const b=this.goods[i],g=b.model,last=i===this.goods.length-1;
      if(t<b.at){
        const first=this.goods.findIndex(x=>!x.released),slot=i-Math.max(0,first);
        g.visible=t>=.27+i*.08;
        if(g.visible){
          g.position.copy(slot===0?this.v1:this.v2);g.position.y+=.09+slot*.105;
          g.position.z+=.07+slot*.052;
          g.rotation.set(.06,dir*.19,dir*(-.11+slot*.14));
          g.scale.setScalar(smooth((t-.21-i*.08)/.29)*(.91-.09*slot));
        }
        continue;
      }
      if(!b.released){
        b.released=true;b.from.copy(this.v1);b.from.y+=.13;b.from.z+=.09;
        d.targetRig.chestWorld(b.to);b.to.y+=(i%2)*.20-.06;b.to.z+=.14;
        d.audio.whoosh();
        d.fx.particles.emit(b.from,{count:10,speed:1.8,color:b.ribbon,life:.42,size:.035,gravity:1.2,drag:1.2});
      }
      const u=clamp((t-b.at)/b.flight);
      g.visible=u<1;
      if(g.visible){
        g.position.copy(b.from).lerp(b.to,u);
        g.position.y+=Math.sin(Math.PI*u)*(.44+i*.13);
        g.position.z+=Math.sin(Math.PI*u)*(.24+i*.04);
        g.rotation.set(u*(3.8+i*.45),dir*(.22+u*4.1),dir*(.28-u*(3.6+i*.20)));
        g.scale.setScalar(.92+smooth(u/.65)*.24);
      }else if(!b.landed){
        b.landed=true;
        d.fx.particles.emit(b.to,{count:last?55:21,speed:last?4.8:2.5,color:b.ribbon,life:last?.80:.55,size:.058,gravity:3.0,drag:1.2});
        d.fx.shockwave(b.to,b.ribbon,last?.36:.15,last?1.45:.62,true);
        if(last&&!this.hit){
          this.hit=true;d.audio.thud();d.cam.shake(.23,.29);
          d.popup("AMBASSADOR KE SAMNE!",this.v3.set(o.x,2.65,.41),"#ffe09e");
          this.landSuperHit(o.hp,dir,3.0,4.25);
        }
      }
    }
    const mid=(s.x+o.x)/2,span=Math.abs(s.x-o.x),intro=1-smooth(t/1.1);
    d.cam.set(this.pos.set(mid-dir*(.26+intro*.69),2.13+intro*.19,Math.max(4.65,span*.94+3.2)-intro*.27),this.look.set(mid-dir*intro*.34,1.44,.15),3,44);
    if(t>=6)this.done=true;
  }
  dispose(){
    this.root.removeFromParent();
    const geo=new Set(),mat=new Set();
    this.root.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mat.add(o.material)});
    geo.forEach(o=>o.dispose());mat.forEach(o=>o.dispose());
  }
}
