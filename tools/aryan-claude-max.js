// Fictional, fully offline laptop and stylized Claude-inspired sunburst.
function AryanBurst(scale=1){
  const g=new x();g.name="aryan-claude-sunburst";g.scale.setScalar(scale);
  const bright=new E({color:0xe29371,emissive:0xae492d,emissiveIntensity:.92,roughness:.58});
  const sand=new E({color:0xffd4a8,emissive:0xc46840,emissiveIntensity:.47,roughness:.60});
  const rays=[[.05,.31,.063],[.52,.25,.059],[1.02,.35,.065],[1.62,.36,.060],[2.14,.29,.064],[2.67,.34,.061],
    [3.14,.28,.064],[3.68,.34,.057],[4.21,.30,.063],[4.73,.37,.065],[5.27,.30,.061],[5.84,.32,.060]];
  const arms=rays.map(([a,len,w],i)=>{
    const joint=new x();joint.rotation.z=a;g.add(joint);
    const mid=.063+len*.5;
    HetavPart(joint,len,w,.057,i%4===1?sand:bright,mid,0,0);
    HetavPart(joint,.043,w*.81,.052,bright,.063+len,0,0).rotation.z=(i%2?.21:-.21);
    return joint;
  });
  HetavPart(g,.17,.165,.068,bright).rotation.z=.31;
  return {g,arms};
}
function AryanLaptop(){
  const g=new x();g.name="aryan-work-laptop";
  const shell=new E({color:0x414962,roughness:.49,metalness:.32});
  const keycap=new E({color:0x252232,roughness:.69});
  const active=new E({color:0xffaa83,emissive:0xbe4d24,emissiveIntensity:.83});
  const board=new E({color:0x210e1b,roughness:.66});
  HetavPart(g,.48,.047,.297,shell,0,0,.058);
  const lid=new x();lid.position.set(0,.029,-.083);g.add(lid);
  HetavPart(lid,.478,.275,.029,shell,0,.131,0);
  HetavPart(lid,.430,.231,.012,board,0,.132,.021);
  for(let i=0;i<4;i++)HetavPart(lid,.126-i*.021,.013,.010,i===0?active:shell,-.088,.182-i*.033,.030);
  const mark=AryanBurst(.20);
  mark.g.position.set(.119,.130,.035);lid.add(mark.g);
  const keys=[];
  for(let row=0;row<3;row++)for(let col=0;col<7;col++){
    const k=HetavPart(g,.041,.009,.022,keycap,(col-3)*.052,.028,.004+row*.040);
    keys.push(k);
  }
  HetavPart(g,.137,.007,.050,board,0,.027,.169);
  return {g,lid,mark,keys,keycap,active};
}
class AryanClaudeMax extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="aryan-claude-max";
    this.laptop=AryanLaptop();this.root.add(this.laptop.g);
    this.mark=AryanBurst();this.mark.g.visible=false;this.root.add(this.mark.g);
    this.ghosts=[AryanBurst(),AryanBurst()];for(const v of this.ghosts){v.g.visible=false;this.root.add(v.g)}
    this.from=new O();this.to=new O();this.eye=new O();this.aim=new O();
    this.released=false;this.hit=false;this.typed=false;this.keyBeat=-1;
    d.scene.add(this.root);
  }
  parryOpen(){return this.t>=3.42&&this.t<3.75}
  step(dt){
    const t=this.t=Math.min(5,this.t+dt+1e-10),d=this.d,s=d.caster,o=d.target,dir=s.facing||1;
    if(this.parried){this.parryBurst();this.done=true;return}
    const clip=x=>Math.max(0,Math.min(1,x)),ease=x=>{const v=clip(x);return v*v*(3-2*v)};
    const rest=V(t,s.char.id),tap=Math.sin(t*31),tap2=Math.sin(t*29+1.5);
    const typing=t>.56&&t<2.40;
    const work=F(rest,{lShF:1.23,lShO:.19,lEl:1.37+(typing?.12*tap:0),lWf:.22,lHand:.49,
      rShF:1.27,rShO:.18,rEl:1.35+(typing?.13*tap2:0),rWf:.24,rHand:.5,spineF:.13,headF:.27});
    const send=F(rest,{rShF:1.60,rShO:.08,rEl:.45,rHand:.42,lShF:1.15,lShO:.19,lEl:1.43,spineF:.10,spineT:.19,headF:-.06});
    this.casterPose=t<.54?I(rest,work,ease(t/.52)):
      t<2.35?work:t<3.26?I(work,send,ease((t-2.35)/.44)):I(send,rest,ease((t-3.26)/1.45));
    d.casterRig.handWorld("r",this.v1);d.casterRig.handWorld("l",this.v2);
    const l=this.laptop;
    l.g.position.copy(this.v1).lerp(this.v2,.50);l.g.position.y-=.07;l.g.position.z+=.10;
    l.g.rotation.set(-.095,dir*.29,.04*dir);
    l.g.scale.setScalar(Math.max(.001,ease(t/.43)*(1-ease((t-4.19)/.57))));
    l.g.visible=t<4.76;
    l.lid.rotation.x=-1.48+ease((t-.10)/.49)*1.25-ease((t-4.10)/.53)*1.19;
    l.mark.g.rotation.z=t*.32;
    l.mark.g.scale.setScalar(.19+(typing?Math.max(0,tap)*.027:0));
    const beat=Math.floor((t-.56)*15);
    if(typing&&beat!==this.keyBeat){this.typed=true;this.keyBeat=beat}
    for(let i=0;i<l.keys.length;i++)l.keys[i].material=typing&&(i===((beat*5+3)%21)||i===((beat*3+13)%21))?l.active:l.keycap;
    if(!this.hit){this.settleTarget(dt);this.targetPose=F(Kl(t,o.char.id),{headF:-.17,spineT:-.12})}
    else{this.targetPose=null;if(o.state!=="frozen")o.update(et(),s.x)}
    if(t>=2.48&&!this.released){
      this.released=true;
      l.lid.getWorldPosition(this.from);this.from.y+=.18;this.from.z+=.07;
      d.targetRig.chestWorld(this.to);this.to.y+=.08;this.to.z+=.17;
      d.audio.whoosh();
      d.fx.particles.emit(this.from,{count:18,speed:1.8,color:0xe59770,life:.46,size:.041,gravity:.55,drag:1.3});
    }
    if(this.released){
      const show=(v,lag,shrink)=>{
        const raw=(t-2.48-lag)/1.27,u=clip(raw),p=ease(u);
        v.g.visible=raw>=0&&raw<1;
        if(!v.g.visible)return;
        v.g.position.copy(this.from).lerp(this.to,p);
        v.g.position.y+=Math.sin(Math.PI*p)*.58;
        v.g.position.z+=Math.sin(Math.PI*p)*(.24+lag);
        v.g.rotation.set(.13*Math.sin(p*7),dir*.35*Math.sin(p*7),dir*(t*2.4+lag));
        v.g.scale.setScalar((.20+.84*ease(u/.39))*shrink*(1-.61*ease((u-.88)/.12)));
        v.arms.forEach((a,i)=>a.scale.x=.90+.20*Math.sin(t*11+i*.65));
      };
      show(this.mark,0,1.04);this.ghosts.forEach((v,i)=>show(v,.10+i*.12,.61-i*.19));
    }
    if(!this.hit&&t>=3.75){
      this.hit=true;d.audio.thud();d.cam.shake(.19,.23);
      for(const color of [0xfab486,0xe9936a])d.fx.particles.emit(this.to,{count:19,speed:4,color,life:.59,size:.056,gravity:2.1,drag:1.3});
      d.fx.shockwave(this.to,0xe89d78,.36,1.28,true);
      d.popup("MERE PAAS CLAUDE PRO MAX HAI!",this.v3.set(o.x,2.68,.4),"#ffbf9b");
      this.landSuperHit(o.hp,dir,3,4.15);
    }
    const mid=(s.x+o.x)/2,span=Math.abs(o.x-s.x),zoom=1-ease((t-1.90)/.88);
    d.cam.set(this.eye.set(mid-dir*(.25+zoom*.64),2.27+zoom*.17,Math.max(4.55,span*.93+3.23)-zoom*.46),this.aim.set(mid-dir*zoom*.46,1.43,.16),3,43);
    if(t>=5)this.done=true;
  }
  dispose(){
    this.root.removeFromParent();
    const geo=new Set(),mat=new Set();
    this.root.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mat.add(o.material)});
    mat.add(this.laptop.active);mat.add(this.laptop.keycap);
    geo.forEach(o=>o.dispose());mat.forEach(o=>o.dispose());
  }
}
