// Fictional arcade VFX. The panels draw decorative text only.
const DWAYNE_BARK="Poori duniya ko hack kar dunga!";
const DWAYNE_VOICE="/assets/dwayne-hack-line.mp3";
function DwaynePanel(title,rows,scale=1){
 const group=new x();group.name="dwayne-terminal-panel";
 const edge=new E({color:0x3ad78d,emissive:0x135d42,emissiveIntensity:.65,roughness:.58});
 const back=new E({color:0x091b19,transparent:true,opacity:.92,roughness:.8});
 HetavPart(group,.95,.55,.038,back);
 HetavPart(group,.95,.018,.049,edge,0,.268,0);
 HetavPart(group,.95,.018,.049,edge,0,-.268,0);
 for(const side of [-1,1])HetavPart(group,.017,.55,.041,edge,side*.466,0,0);
 if(typeof document!=="undefined"){
   const c=document.createElement("canvas");c.width=768;c.height=440;
   const q=c.getContext("2d");
   if(q){
     q.fillStyle="#0c221f";q.fillRect(0,0,768,440);
     q.fillStyle="#15483a";q.fillRect(0,0,768,88);
     q.font="bold 44px Consolas, monospace";q.fillStyle="#d9ffe7";q.fillText(title,25,60,680);
     q.fillStyle="#69ffb3";q.fillRect(702,37,33,10);
     q.font="bold 34px Consolas, monospace";q.fillStyle="#91efbb";
     rows.forEach((line,i)=>q.fillText(line,26,153+i*65,718));
     q.fillStyle="#2bbd79";q.fillRect(24,391,707,8);
     const tex=new fe(c);tex.colorSpace=Le;
     const mat=new E({map:tex,emissiveMap:tex,emissive:0x206146,emissiveIntensity:.65,roughness:.7});
     HetavPart(group,.920,.519,.006,mat,0,0,.026);
   }
 }
 group.scale.setScalar(scale);
 return group;
}
class DwayneHackAttack extends ou {
 constructor(d){
   super(d);
   this.root=new x();this.root.name="dwayne-hack-attack";
   this.console=DwaynePanel("DWAYNE // TERMINAL",["> ARCADE MODE","[ READY ]","0010 1011 0101"]);
   this.console.visible=false;this.root.add(this.console);
   const bar=new E({color:0x76ffae,emissive:0x247450,emissiveIntensity:.56,roughness:.64});
   this.cursor=HetavPart(this.console,.051,.020,.012,bar,.332,-.187,.035);
   this.packets=[
     ["01 // PULSE",["0101 1010","// GLITCH WAVE","[ FICTIONAL FX ]"],1.60,.85],
     ["02 // PULSE",["1001 0011","// SIGNAL SPIKE","[ FICTIONAL FX ]"],2.22,.90],
     ["03 // OVERLOAD",["1111 0000","// FINAL BURST","[ ROUND EFFECT ]"],2.94,1.03]
   ].map(([title,rows,at,flight])=>{
     const node=DwaynePanel(title,rows,.69);node.visible=false;this.root.add(node);
     return {node,at,flight,from:new O(),to:new O(),sent:false,done:false};
   });
   this.fragments=Array.from({length:9},(_,i)=>{
     const m=HetavPart(this.root,.072+(i%3)*.019,.16+(i%4)*.051,.024,bar);
     m.visible=false;return m;
   });
   this.eye=new O();this.aim=new O();this.focus=new O();this.hit=false;this.spoke=false;
   d.scene.add(this.root);
 }
 parryOpen(){return this.t>=3.63&&this.t<3.97}
 step(dt){
   const t=this.t=Math.min(5,this.t+dt+1e-10),d=this.d,s=d.caster,o=d.target,dir=s.facing||1;
   if(this.parried){this.parryBurst();this.done=true;return}
   const cap=k=>Math.max(0,Math.min(1,k)),ease=k=>{const a=cap(k);return a*a*(3-2*a)};
   if(!this.spoke&&t>=.20){
     this.spoke=true;
     d.audio.playClip(DWAYNE_VOICE,1.0);
     d.speech?.("caster",DWAYNE_BARK);
   }
   const idle=V(t,s.char.id), swing=t>=.52&&t<2.57?.09*Math.sin(t*32):0;
   const type=F(idle,{lShF:1.14,lShO:.17,lEl:1.42+swing,lWf:.18,lHand:.46,rShF:1.16,rShO:.17,rEl:1.44-swing,rWf:.18,rHand:.44,headF:.19,spineF:.15});
   const swipe=F(idle,{lShF:1.35,lShO:.18,lEl:1.36,lHand:.57,rShF:1.72,rShO:-.28,rEl:.22,rHand:.19,spineT:.37,spineF:.15,headF:.02});
   const accent=Math.max(0,...this.packets.map(b=>ease(1-Math.abs(t-b.at)/.25)));
   this.casterPose=t<.62?I(idle,type,ease(t/.61)):t<3.52?I(type,swipe,accent):I(swipe,idle,ease((t-3.52)/1.24));
   d.casterRig.handWorld("r",this.v1);d.casterRig.handWorld("l",this.v2);
   const main=this.console;
   main.position.copy(this.v1).lerp(this.v2,.55);
   main.position.y+=.21;main.position.z+=.21;
   main.rotation.set(-.19,dir*.25,dir*.055*Math.sin(t*4));
   main.scale.setScalar(Math.max(.001,ease((t-.29)/.42)*(1-ease((t-3.25)/.39))));
   main.visible=t>.29&&t<3.65;
   this.cursor.visible=Math.floor(t*8)%2===0;
   if(!this.hit){this.settleTarget(dt);this.targetPose=F(Kl(t,o.char.id),{headF:-.16,spineT:-.11});}
   else{this.targetPose=null;if(o.state!=="frozen")o.update(et(),s.x);}
   for(let i=0;i<this.packets.length;i++){
     const b=this.packets[i],last=i===2;
     if(t<b.at)continue;
     if(!b.sent){
       b.sent=true;b.from.copy(main.position);b.from.x+=dir*.15;b.from.z+=.05;
       d.targetRig.chestWorld(b.to);b.to.y+=(i-1)*.16;b.to.z+=.20;
       d.audio.whoosh();
     }
     const u=cap((t-b.at)/b.flight),x=ease(u),n=b.node;
     n.visible=u<1;
     if(n.visible){
       n.position.copy(b.from).lerp(b.to,x);
       n.position.y+=Math.sin(Math.PI*x)*(.25+i*.12);
       n.position.z+=Math.sin(Math.PI*x)*.17;
       n.rotation.set(-.12+.09*Math.sin(t*12+i),dir*.31*Math.sin(u*5),dir*(.21-i*.16)*(1-u));
       n.scale.setScalar(.50+ease(x/.55)*(.37+i*.18));
     }else if(!b.done){
       b.done=true;this.focus.copy(b.to);
       d.fx.particles.emit(b.to,{count:last?38:15,speed:last?4.1:2.1,color:last?0xb5ff91:0x66f6b1,life:.50,size:.049,gravity:2.6,drag:1.3});
       if(last&&!this.hit){
         this.hit=true;d.audio.thud();d.cam.shake(.19,.23);
         d.fx.shockwave(b.to,0x71efa6,.35,1.25,true);
         d.popup("HACK ATTACK!",this.v3.set(o.x,2.65,.42),"#afffc3");
         this.landSuperHit(o.hp,dir,3,4.15);
       }
     }
   }
   const scatter=ease((t-3.97)/.64);
   this.fragments.forEach((v,i)=>{
     v.visible=this.hit&&t<4.62;
     if(!v.visible)return;
     const angle=i*2.4;
     v.position.copy(this.focus);
     v.position.x+=Math.cos(angle)*scatter*(.62+i*.06);
     v.position.y+=Math.sin(angle)*scatter*(.66+i*.053);
     v.position.z+=.14+scatter*.31;
     v.rotation.z=angle+scatter*2.3;
     v.scale.setScalar(Math.max(.005,1-scatter));
   });
   const middle=(s.x+o.x)/2,span=Math.abs(s.x-o.x),zoom=1-ease((t-1.0)/1.40);
   d.cam.set(this.eye.set(middle-dir*(.25+zoom*.49),2.18+zoom*.14,Math.max(4.6,span*.94+3.25)-zoom*.33),this.aim.set(middle-dir*zoom*.38,1.43,.17),3,43);
   if(t>=5)this.done=true;
 }
 dispose(){
   this.root.removeFromParent();
   const geo=new Set(),mat=new Set(),tex=new Set();
   this.root.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mat.add(o.material)});
   geo.forEach(g=>g.dispose());mat.forEach(m=>{if(m.map)tex.add(m.map);m.dispose()});tex.forEach(v=>v.dispose());
 }
}
