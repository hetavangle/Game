// Fictional off-network phone call and in-arena comic text.
function TusharCallPhone(){
  const g=new x();g.name="tushar-call-phone";
  const dark=new E({color:0x27223a,roughness:.48,metalness:.24});
  const edge=new E({color:0x7050bf,roughness:.55});
  const screen=new E({color:0x233065,emissive:0x231858,emissiveIntensity:.54});
  const led=new E({color:0x95fbbb,emissive:0x3be99a,emissiveIntensity:.90});
  HetavPart(g,.105,.199,.030,dark);
  HetavPart(g,.093,.183,.013,edge,0,0,.015);
  HetavPart(g,.083,.164,.009,screen,0,0,.024);
  HetavPart(g,.054,.014,.006,led,0,.037,.031);
  for(let j=0;j<3;j++)HetavPart(g,.008,.017+j*.010,.008,led,(j-1)*.014,-.032,.031);
  return {g,led};
}
function TusharWord(palette){
  const g=new x();g.name="tushar-joshua-word";
  if(typeof document!=="undefined"){
    const c=document.createElement("canvas");c.width=1024;c.height=360;
    const ctx=c.getContext("2d");
    if(ctx){
      ctx.clearRect(0,0,c.width,c.height);
      ctx.save();ctx.translate(512,190);ctx.transform(1,-.065,-.14,1,0,0);
      const color=ctx.createLinearGradient(0,-105,0,90);
      color.addColorStop(0,"#fff3d6");color.addColorStop(.50,palette[0]);color.addColorStop(1,palette[1]);
      ctx.font="900 213px Impact, 'Arial Black', sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.lineJoin="round";ctx.strokeStyle="#201438";ctx.lineWidth=45;ctx.strokeText("JOSHUA!",0,16,870);
      ctx.strokeStyle=palette[1];ctx.lineWidth=29;ctx.strokeText("JOSHUA!",0,-2,870);
      ctx.strokeStyle="#211239";ctx.lineWidth=16;ctx.strokeText("JOSHUA!",0,-4,870);
      ctx.fillStyle=color;ctx.fillText("JOSHUA!",0,-4,870);ctx.restore();
      const texture=new fe(c);texture.colorSpace=Le;
      const mat=new E({map:texture,emissiveMap:texture,emissive:0x573168,emissiveIntensity:.42,transparent:true,alphaTest:.12,depthWrite:false,roughness:.65});
      HetavPart(g,1.40,.49,.007,mat).castShadow=false;
    }
  }
  return g;
}
class TusharJoshuaAttack extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="tushar-joshua-attack";
    this.phone=TusharCallPhone();this.root.add(this.phone.g);
    this.rings=[0xa383ff,0x9bfbea,0xffd079].map((color,i)=>{
      const m=new E({color,emissive:color,emissiveIntensity:.45,transparent:true,opacity:0,depthWrite:false});
      const g=new C(new pe(.14,.013,6,26),m);g.visible=false;this.root.add(g);return {g,m,i};
    });
    this.words=[["#a9fff1","#5da9ff"],["#ffe899","#f18cff"]].map((palette,i)=>{
      const g=TusharWord(palette);g.visible=false;this.root.add(g);
      return {g,at:[1.64,2.59][i],flight:[1.00,1.17][i],from:new O(),to:new O(),released:false,landed:false};
    });
    this.head=new O();this.camera=new O();this.look=new O();this.hit=false;this.calling=false;
    d.scene.add(this.root);
  }
  parryOpen(){return this.t>=3.41&&this.t<3.76}
  step(dt){
    const t=this.t=Math.min(5,this.t+dt+1e-10),d=this.d,s=d.caster,o=d.target,dir=s.facing||1;
    if(this.parried){this.parryBurst();this.done=true;return}
    const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{const y=clamp(x);return y*y*(3-2*y)};
    const idle=V(t,s.char.id),talk=Math.sin(t*14);
    const call=F(idle,{rShF:1.34,rShO:.25,rShT:.79,rEl:2.30,rHand:.67,rWf:-.48,
      lShF:.62,lShO:.24,lEl:1.58,lHand:.55,headS:-.12,headT:.26,headF:-.05,spineF:.075});
    const shout=F(call,{lShF:1.53,lShO:-.13,lEl:.36,lHand:.22,spineT:.30,spineF:.17,headF:-.10});
    const pulse=Math.max(0,...this.words.map(b=>ease(1-Math.abs(t-b.at)/.33)));
    const liveCall=I(call,shout,pulse);
    liveCall.rShF+=talk*.045;liveCall.headF+=talk*.031;
    this.calling=t>=.46&&t<3.62;
    this.casterPose=t<.59?I(idle,liveCall,ease(t/.58)):t<3.66?liveCall:I(liveCall,idle,ease((t-3.66)/1.03));
    d.casterRig.handWorld("r",this.v1);
    if(d.casterRig.headWorld)d.casterRig.headWorld(this.head);
    else this.head.copy(this.v1).add(new O(-dir*.08,.19,0));
    const phone=this.phone.g;
    phone.position.copy(this.v1).lerp(this.head,ease(t/.60)*.32);phone.position.z+=.075;
    phone.rotation.set(-.09,dir*.24,-dir*(.26-.12*ease(t/.63)));
    phone.visible=t<4.34;
    phone.scale.setScalar(Math.max(.001,ease(t/.26)*(1-ease((t-3.88)/.46))));
    this.phone.led.emissiveIntensity=this.calling?.67+Math.abs(talk)*.72:.38;
    for(const r of this.rings){
      const cycle=Math.max(0,t-.51+r.i*.24),u=cycle%1.05/1.05;
      r.g.visible=this.calling&&t<1.64;
      r.g.position.copy(phone.position);r.g.position.y+=.10;r.g.position.z+=.06;
      r.g.scale.setScalar(.75+u*1.56);
      r.m.opacity=(1-u)*.47;
    }
    if(!this.hit){this.settleTarget(dt);this.targetPose=F(Kl(t,o.char.id),{headF:-.16,spineS:-.07});}
    else{this.targetPose=null;if(o.state!=="frozen")o.update(et(),s.x);}
    for(let i=0;i<this.words.length;i++){
      const b=this.words[i],last=i===1;
      if(t<b.at)continue;
      if(!b.released){
        b.released=true;b.from.copy(this.head);b.from.x+=dir*.16;b.from.z+=.20;b.from.y-=.07;
        d.targetRig.chestWorld(b.to);b.to.y+=i*.11;b.to.z+=.21;
        d.audio.whoosh();
        d.fx.particles.emit(b.from,{count:11,speed:1.4,color:i?0xfbd085:0x98f5eb,life:.33,size:.044,gravity:1.1,drag:1.1});
      }
      const u=clamp((t-b.at)/b.flight),p=ease(u),g=b.g;
      g.visible=u<1;
      if(g.visible){
        g.position.copy(b.from).lerp(b.to,p);
        g.position.y+=Math.sin(Math.PI*p)*(.37+i*.15);
        g.position.z+=Math.sin(Math.PI*p)*(.27+i*.08);
        g.rotation.set(.03,dir*.16*Math.sin(p*6),dir*(.13-.22*p)+Math.sin(t*11)*.04);
        g.scale.setScalar((.51+ease(p/.37)*(.77+i*.29))*(1-.32*ease((p-.9)/.1)));
      }else if(!b.landed){
        b.landed=true;
        const color=i?0xffd393:0x89f8e9;
        d.fx.particles.emit(b.to,{count:i?38:17,speed:i?4.2:2.4,color,life:.53,size:.058,gravity:2.6,drag:1.4});
        d.fx.shockwave(b.to,color,last?.32:.17,last?1.35:.72,true);
        if(last&&!this.hit){
          this.hit=true;d.audio.thud();d.cam.shake(.2,.25);
          d.popup("JOSHUA ATTACK!",this.v3.set(o.x,2.68,.4),"#ffeead");
          this.landSuperHit(o.hp,dir,3,4.15);
        }
      }
    }
    const mid=(s.x+o.x)/2,span=Math.abs(s.x-o.x),focus=1-ease((t-.97)/1.31);
    d.cam.set(this.camera.set(mid-dir*(.25+focus*.53),2.11+focus*.17,Math.max(4.64,span*.94+3.27)-focus*.4),this.look.set(mid-dir*focus*.45,1.46,.16),3,44);
    if(t>=5)this.done=true;
  }
  dispose(){
    this.root.removeFromParent();
    const geo=new Set(),mat=new Set(),tex=new Set();
    this.root.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mat.add(o.material)});
    geo.forEach(g=>g.dispose());mat.forEach(m=>{if(m.map)tex.add(m.map);m.dispose()});tex.forEach(v=>v.dispose());
  }
}
