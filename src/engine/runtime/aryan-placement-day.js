/* Aryan's fictional exam-to-placement cinematic. No real admission or offer is represented. */
const ARYAN_PLACEMENT_TIMES=Object.freeze({duration:7.75, release:5.69, impact:6.49});
const aryanPlacementClamp=x=>Math.max(0,Math.min(1,x));
function aryanPlacementEase(t,a,b){const u=aryanPlacementClamp((t-a)/(b-a));return u*u*(3-2*u);}
const aryanPlacementBeat=(t,a,b,c)=>aryanPlacementEase(t,a,b)*(1-aryanPlacementEase(t,b,c));

// Preload once so the cover is ready even on the first cast.
const aryanQuestLogo=typeof Image==="undefined" ? null : new Image();
if(aryanQuestLogo)aryanQuestLogo.src="/art/quest-educare.webp";

function aryanPlacementProps(dir){
  const book=new x(),cover=new x(),result=new x(),admission=new x(),offer=new x(),bundle=new x(),envelope=new x();
  book.name="aryan-quest-test-booklet";result.name="aryan-jee-cleared";
  admission.name="aryan-iit-bombay-admission";offer.name="aryan-fictional-placement-offer";
  bundle.name="aryan-arcade-note-bundle";envelope.name="aryan-placement-envelope";
  const amber=0xddaf4a,paper=0xf2e3c0,black=0x2c332e,brick=0x843e34,forest=0x2d4c3f,green=0x66866d;
  const solidMaterial=color=>new E({color,roughness:.83});
  const gold=solidMaterial(amber),ivory=solidMaterial(paper),charcoal=solidMaterial(black),maroon=solidMaterial(brick);
  const band=solidMaterial(0xdaac57),edge=solidMaterial(0x9ab393),mint=solidMaterial(green),darkMint=solidMaterial(forest);
  const box=new T(1,1,1);
  const materials=[gold,ivory,charcoal,maroon,band,edge,mint,darkMint],textures=[];
  const part=(p,m,sx,sy,sz,px,py,pz)=>{
    const mesh=new C(box,m);mesh.scale.set(sx,sy,sz);mesh.position.set(px,py,pz);
    mesh.castShadow=false;mesh.receiveShadow=false;p.add(mesh);return mesh;
  };
  const line=(ctx,text,x,y,font,color,align="left")=>{
    ctx.textAlign=align;ctx.font=font;ctx.fillStyle=color;ctx.fillText(text,x,y);
  };
  const ink=(width,height,draw)=>{
    const tex=Xt(width,height,draw);textures.push(tex);
    const mat=new h({map:tex,color:0xffffff});
    materials.push(mat);return mat;
  };
  const frame=(ctx,w,h,fill,stroke)=>{
    ctx.fillStyle=fill;ctx.fillRect(0,0,w,h);ctx.strokeStyle=stroke;ctx.lineWidth=5;ctx.strokeRect(10,10,w-20,h-20);
  };
  const drawLogo=ctx=>{
    // Exclude the grey footer of the supplied 640px photograph on the printed cover.
    ctx.drawImage(aryanQuestLogo,0,0,640,564,48,53,480,423);
  };
  const wordmark=ink(576,756,ctx=>{
    frame(ctx,576,756,"#f8c925","#141715");
    ctx.fillStyle="#fff";ctx.fillRect(26,28,524,474);
    if(aryanQuestLogo?.naturalWidth)drawLogo(ctx);
    else{
      line(ctx,"QUEST",288,250,"900 112px Georgia","#151719","center");
      line(ctx,"E D U C A R E",288,321,"bold 45px monospace","#151719","center");
    }
    ctx.fillStyle="#18191a";ctx.fillRect(26,524,524,204);
    line(ctx,"IIT JEE",288,627,"900 101px Arial","#fff","center");
    line(ctx,"MOCK TEST   /   01",288,691,"bold 39px monospace","#ffcf24","center");
  });
  const finishLogo=()=>{
    drawLogo(wordmark.map.image.getContext("2d"));
    wordmark.map.needsUpdate=true;
  };
  if(aryanQuestLogo&&!aryanQuestLogo.complete)aryanQuestLogo.addEventListener("load",finishLogo,{once:true});
  const page=ink(384,504,ctx=>{
    frame(ctx,384,504,"#f3ead2","#a49668");
    line(ctx,"MOCK TEST",32,59,"bold 34px Georgia","#4c5746");
    ctx.strokeStyle="#a99f7c";ctx.lineWidth=2;
    for(let r=0;r<7;r++){
      const y=116+r*49;ctx.beginPath();ctx.moveTo(40,y);ctx.lineTo(141+r%3*22,y);ctx.stroke();
      for(let k=0;k<4;k++){ctx.beginPath();ctx.arc(193+k*43,y-1,7,0,Math.PI*2);ctx.stroke();}
      if(r<6){ctx.fillStyle="#51725a";ctx.beginPath();ctx.arc(193+(r*3%4)*43,y-1,4.4,0,Math.PI*2);ctx.fill();}
    }
  });
  const cleared=ink(512,302,ctx=>{
    frame(ctx,512,302,"#eee2c2","#647958");
    ctx.fillStyle="#314e40";ctx.fillRect(21,20,470,49);
    line(ctx,"ARYAN  /  ARCADE RESULTS",39,53,"bold 20px monospace","#e7d6ab");
    line(ctx,"IIT JEE",256,135,"bold 56px Georgia","#2f483d","center");
    line(ctx,"CLEARED",256,205,"900 68px Impact, sans-serif","#52714b","center");
    line(ctx,"FICTIONAL GAME SCENE",256,262,"bold 19px monospace","#6a6856","center");
  });
  const campus=ink(640,396,ctx=>{
    frame(ctx,640,396,"#e9dac0","#87483b");
    ctx.fillStyle="#c7b49a";ctx.fillRect(30,137,580,161);
    ctx.fillStyle="#a45a48";ctx.fillRect(108,186,426,109);
    ctx.fillStyle="#874639";ctx.fillRect(243,158,154,137);
    ctx.fillStyle="#ead4a8";
    for(let i=0;i<12;i++){const x=119+i*35;ctx.fillRect(x,205,13,34);ctx.fillRect(x,251,13,27);}
    ctx.fillStyle="#693e35";ctx.beginPath();ctx.arc(320,223,23,Math.PI,0);ctx.lineTo(343,294);ctx.lineTo(297,294);ctx.fill();
    line(ctx,"IIT BOMBAY",320,89,"bold 59px Georgia","#533930","center");
    line(ctx,"ADMISSION",320,128,"bold 21px monospace","#7c5141","center");
    line(ctx,"FICTIONAL GAME SCENE",320,350,"bold 22px monospace","#74594a","center");
  });
  const salary=ink(640,396,ctx=>{
    frame(ctx,640,396,"#eee2c4","#ae8545");
    ctx.fillStyle="#304a3c";ctx.fillRect(22,20,596,83);
    line(ctx,"ARYAN  /  PLACEMENT DAY",42,72,"bold 29px monospace","#efdbb1");
    line(ctx,"₹12 CRORE",320,217,"900 100px Georgia","#2f4939","center");
    line(ctx,"F I C T I O N A L   P A C K A G E",320,270,"bold 24px monospace","#6b573a","center");
    ctx.fillStyle="#d0b78a";ctx.fillRect(66,302,508,3);
    line(ctx,"ARCADE STORY  •  NOT A REAL OFFER",320,346,"bold 18px monospace","#695742","center");
  });
  const playNotes=ink(512,224,ctx=>{
    frame(ctx,512,224,"#8da788","#2b4e3b");
    ctx.lineWidth=2;ctx.strokeStyle="#365a45";ctx.beginPath();ctx.ellipse(257,112,113,67,0,0,Math.PI*2);ctx.stroke();
    line(ctx,"PCCE",256,107,"bold 42px Georgia","#2c503b","center");
    line(ctx,"ARCADE CASH",256,146,"bold 19px monospace","#315641","center");
    line(ctx,"PLAY MONEY",36,191,"bold 17px monospace","#385947");
    line(ctx,"NO CASH VALUE",479,191,"bold 17px monospace","#385947","right");
  });
  part(book,ivory,.58,.74,.036,0,0,0);
  part(book,page,.562,.728,.005,0,0,.021);
  // Hinge on the outside edge, keeping the printed front readable on either side.
  part(book,charcoal,.035,.755,.045,dir*.29,0,.019);
  cover.position.x=dir*.29;
  part(cover,gold,.585,.753,.018,-dir*.29,0,.031);
  part(cover,wordmark,.564,.738,.004,-dir*.29,0,.043);
  book.add(cover);
  const pencil=new x();
  pencil.name="aryan-exam-pencil";
  part(pencil,gold,.218,.017,.016,-.13,0,0);
  part(pencil,charcoal,.023,.018,.017,-.223,0,0);
  part(pencil,maroon,.024,.019,.017,-.25,0,0);
  part(pencil,charcoal,.023,.009,.009,-.011,0,0);
  const mark=part(book,darkMint,.015,.015,.002,.064,-.228,.026);
  mark.rotation.z=.67;
  book.add(pencil);
  const card=(g,mat,bg,w,h)=>{
    part(g,bg,w,h,.024,0,0,0);
    part(g,mat,w-.035,h-.027,.004,0,0,.015);
  };
  card(result,cleared,darkMint,1.30,.77);
  card(admission,campus,maroon,1.66,1.00);
  card(offer,salary,darkMint,1.68,1.02);
  part(envelope,maroon,1.35,.64,.057,0,0,0);
  const lid=part(envelope,gold,1.32,.037,.046,0,.216,.037);
  const seal=part(envelope,gold,.125,.109,.015,0,.051,.039);
  // Deliberately stylized stock, not a copy of a real note.
  part(bundle,darkMint,.55,.236,.285,0,-.008,0);
  for(let i=0;i<8;i++)part(bundle,i%3===0?mint:edge,.542,.019,.280,0,-.104+i*.028,0);
  const moneyFace=part(bundle,playNotes,.538,.273,.004,0,.130,0);
  moneyFace.rotation.x=-Math.PI/2;
  part(bundle,band,.110,.249,.296,0,.006,0);
  part(bundle,band,.122,.014,.302,0,.135,0);
  const notes=Array.from({length:10},(_,i)=>{
    const note=new C(box,playNotes);
    note.name="aryan-loose-note-"+i;
    return note;
  });
  return {notes,pencil,mark,finishLogo,book,cover,result,admission,offer,bundle,envelope,lid,seal,box,materials,textures};
}

class AryanPlacementDay extends ou{
  constructor(d){
    super(d);
    this.root=new x();this.root.name="aryan-placement-day";
    Object.assign(this,aryanPlacementProps(d.caster.facing||1));
    this.root.add(this.book,this.result,this.admission,this.envelope,this.offer,this.bundle,...this.notes);
    this.root.visible=false;d.scene.add(this.root);
    this.dir=d.caster.facing||1;this.home=d.caster.x;this.other=d.target.x;
    this.hand=new O();this.secondaryHand=new O();this.gripGoal=new O();this.from=new O();this.to=new O();this.lastHold=new O();
    this.atHold=false;this.released=false;this.hit=false;
    this.eye=new O();this.look=new O();this.point=new O();
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*(Math.PI/2-.16)};
  }
  parryOpen(){return this.t>=6.07&&this.t<ARYAN_PLACEMENT_TIMES.impact;}
  step(dt){
    if(this.parried){this.root.visible=false;this.parryBurst();this.done=true;return;}
    const f=ARYAN_PLACEMENT_TIMES,before=this.t,t=this.t=Math.min(f.duration,before+dt+1e-10),d=this.d,dir=this.dir;
    const s=d.caster,o=d.target,at=value=>before<value&&t>=value;
    const hold=aryanPlacementBeat(t,.38,1.16,2.22);
    const answer=aryanPlacementBeat(t,1.10,1.35,1.59);
    const relief=aryanPlacementBeat(t,1.59,1.89,2.51);
    const present=aryanPlacementBeat(t,2.53,3.33,4.14);
    const open=aryanPlacementBeat(t,3.90,4.50,5.15);
    const prepare=aryanPlacementBeat(t,5.02,5.62,5.96);
    const throwBeat=aryanPlacementBeat(t,5.53,5.80,6.26);
    const idle=V(t,s.char.id);
    this.casterPose=I(idle,F(idle,{rootY:-.08*hold-.10*prepare,spineF:.19*hold-.17*relief+.09*open-.13*prepare+.43*throwBeat,
      spineT:-.24*hold+.25*present-.55*prepare+.77*throwBeat,headF:.27*hold-.23*relief+.09*open-.07*throwBeat,
      rShF:.73+.52*hold+.21*answer+.75*open+.54*prepare+.92*throwBeat,
      rShO:.21+.32*prepare+.26*throwBeat,rEl:1.35+.38*hold-.55*answer+.29*prepare-1.06*throwBeat,
      rHand:.47+.18*prepare-.15*throwBeat,rWf:-.31*answer+.32*throwBeat,
      lShF:.76+.45*hold+.71*present+.59*open-.35*prepare,lEl:1.37+.36*hold-.51*present+.11*open,lHand:.48+.18*hold}),
      aryanPlacementEase(t,.46,.91)*(1-aryanPlacementEase(t,6.60,7.46)));
    this.casterTf.x=this.home+dir*(.09*present-.18*prepare+.36*throwBeat);
    this.casterTf.yaw=dir*(Math.PI/2-.16-.10*hold-.44*prepare+.44*throwBeat);
    if(!this.hit){
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,o.char.id),{headF:-.05-.16*present+.18*throwBeat,headT:.09*open,
        spineF:-.052-.14*throwBeat,lEl:1.39+.28*throwBeat,rEl:1.46+.32*throwBeat});
    }else{
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),s.x);
    }
    this.root.visible=t>.25&&t<7.68;
    this.book.visible=t>.25&&t<1.99;
    const unfold=aryanPlacementEase(t,1.02,1.31)*(1-aryanPlacementEase(t,1.65,1.90));
    this.cover.rotation.y=dir*1.88*unfold;
    this.pencil.visible=t>1.20&&t<1.68;
    this.mark.visible=t>1.49;
    this.pencil.scale.setScalar(aryanPlacementEase(t,1.20,1.28)*(1-aryanPlacementEase(t,1.59,1.68)));
    const stroke=aryanPlacementEase(t,1.32,1.49);
    this.pencil.position.set(.064-.17*dir*(1-stroke),-.228+.17*(1-stroke),.033+.06*(1-stroke));
    this.pencil.rotation.set(0,dir>0 ? .54 : Math.PI-.54,-dir*.38,"ZYX");
    if(at(1.49))d.audio.uiTap?.();
    if(at(1.90))d.audio.sfx?.("beep",.23,1.36);
    if(at(.79))d.speech?.("caster","Quest Educare. Last practice paper.");
    if(at(1.66))d.speech?.("caster","IIT JEE, cleared.");
    if(at(2.68))d.speech?.("caster","Next stop: IIT Bombay.");
    if(at(4.11))d.speech?.("caster","₹12 crore. In this game, anyway.");
    if(at(5.46))d.speech?.("caster","Catch your signing bonus.");
    const span=Math.abs(this.other-this.home),mid=(this.home+this.other)*.5;
    const side=this.home+dir*Math.min(1.15,Math.max(.93,span*.46));
    const liftForClose=(1-aryanPlacementEase(span,.85,1.75))*.17;
    this.result.visible=t>1.63&&t<2.78;
    const resultIn=aryanPlacementEase(t,1.63,1.94),resultOut=aryanPlacementEase(t,2.52,2.78);
    this.result.position.set(side,1.24+.26*resultIn+.20*resultOut+liftForClose,.57);
    this.result.rotation.set(-.06,dir*(.64*(1-resultIn)-.11),dir*(-.18*(1-resultIn)+.14*resultOut));
    this.result.scale.setScalar(Math.max(.001,(.46+.39*resultIn)*(1-.89*resultOut)));
    this.admission.visible=t>2.64&&t<4.18;
    const admitIn=aryanPlacementEase(t,2.64,3.11),admitOut=aryanPlacementEase(t,3.88,4.18);
    this.admission.position.set(side,1.20+.31*admitIn+liftForClose,.36+.21*admitIn);
    this.admission.rotation.set(.14*(1-admitIn),dir*(-.48*(1-admitIn)+.34*admitOut),-dir*.079);
    this.admission.scale.setScalar(Math.max(.001,.69*admitIn*(1-.92*admitOut)));
    this.envelope.visible=t>3.78&&t<5.38;
    const envIn=aryanPlacementEase(t,3.78,4.03),off=aryanPlacementEase(t,5.02,5.38);
    this.envelope.position.set(side,.78+.19*envIn-.33*off,.41);
    this.envelope.rotation.set(.05,dir*.10,dir*(-.08+.24*off));
    this.envelope.scale.setScalar(Math.max(.001,(.48+.28*envIn)*(1-.92*off)));
    const flap=aryanPlacementEase(t,4.02,4.29);
    this.lid.rotation.x=-1.25*flap;this.lid.position.z=.037-.08*flap;this.seal.visible=flap<.45;
    const offerIn=aryanPlacementEase(t,4.00,4.45),offerOut=aryanPlacementEase(t,5.25,5.67);
    this.offer.visible=t>4.00&&t<5.67;
    this.offer.position.set(side,.97+.62*offerIn+.19*offerOut+liftForClose,.61);
    this.offer.scale.setScalar(Math.max(.001,(.37+.45*offerIn)*(1-.92*offerOut)));
    this.offer.rotation.set(-.08,dir*(.31*(1-offerIn)+.22*offerOut),dir*.075*(1-offerIn));
    this.bundle.visible=t>4.91&&t<7.06;
    if(t>=f.release&&!this.released){
      this.released=true;
      if(this.atHold)this.from.copy(this.lastHold);
      else d.casterRig.handWorld("r",this.from);
      this.targetChest(this.to);this.to.y+=.05;this.to.z+=.27;
      d.audio.whoosh();
    }
    if(this.released&&this.bundle.visible){
      const u=aryanPlacementClamp((t-f.release)/(f.impact-f.release)),arc=Math.sin(Math.PI*u);
      const tail=aryanPlacementEase(t,f.impact,7.06);
      this.bundle.position.copy(this.from).lerp(this.to,u);
      this.bundle.position.y+=.42*arc-.85*tail;this.bundle.position.z+=.20*arc+.53*tail;
      this.bundle.position.x+=dir*.32*tail;
      this.bundle.rotation.set(.28+4.66*u+2.11*tail,dir*(.18+2.78*u),dir*(.12+.53*u+2.31*tail));
      this.bundle.scale.setScalar((1+.18*arc)*(1-.98*tail));
    }
    if(at(f.impact)&&!this.hit){
      this.hit=true;
      const hp=o.hp;
      this.landSuperHit(hp,dir,2.99,4.05);
      if(o.hp<hp&&!this.parried&&!this.done){
        this.paid=true;
        this.point.copy(this.to);
        d.fx.hitSpark(this.point,1,false,dir);
        d.fx.particles.emit(this.point,{count:14,speed:2.4,color:0xdab56c,life:.38,size:.044,gravity:2.8,drag:1.6});
        d.cam.shake(.18,.24);d.audio.thud();
      }else this.root.visible=false;
    }
    // Each slip leaves the bundle at the contact point, then tumbles independently.
    const age=Math.max(0,t-f.impact);
    for(let i=0;i<this.notes.length;i++){
      const n=this.notes[i];
      n.visible=!!this.paid&&age<1.16;
      if(!n.visible)continue;
      const a=i*2.4,drift=1-Math.exp(-2.9*age);
      n.position.copy(this.to);
      n.position.x+=Math.cos(a)*drift*1.45+dir*.25*age;
      n.position.y+=age*(1.22+i%4*.79-3.91*age);
      n.position.z+=drift*(.19+.51*Math.sin(a));
      n.rotation.set(4*age+i,age*3+a,age*(i%2?-4:5));
      const scale=1-aryanPlacementEase(age,.66,1.13);
      n.scale.set(.32*scale,.14*scale,.004);
    }
    const intro=aryanPlacementEase(t,0,.50);
    const reveal=aryanPlacementEase(t,1.47,2.04);
    const wind=aryanPlacementEase(t,5.02,5.69);
    const chase=aryanPlacementEase(t,5.76,6.65);
    const end=aryanPlacementEase(t,6.61,7.62);
    const wide=Math.max(4.28,span*1.15+1.94);
    const study=this.home+dir*(.31+.29*reveal);
    const center=study+(mid-study)*wind+(this.other-mid-dir*.27)*chase;
    const zoom=2.10+.85*reveal;
    const depth=zoom+(wide-zoom)*wind+(4.19-wide)*chase;
    const blend=intro*(1-end);
    const focus=mid+(center-mid)*blend+(o.x-this.other)*chase*(1-end)*.72;
    d.cam.set(this.eye.set(focus-dir*.12,1.54+.42*wind,wide+(depth-wide)*blend),
      this.look.set(focus,1.35+.10*reveal-.13*chase,.12),9,42);
    if(t>=f.duration)this.done=true;
  }
  afterVisuals(){
    if(!this.root.visible)return;
    const t=this.t,dir=this.dir;
    const rig=this.d.casterRig;
    if(this.book.visible){
      const show=aryanPlacementEase(t,.25,.57)*(1-aryanPlacementEase(t,1.65,1.99));
      const read=aryanPlacementEase(t,.97,1.33);
      this.book.position.set(this.home+dir*(.53-.046*read),1.35+.035*read-.26*(1-show),.38-.115*read);
      this.book.rotation.set(-.06-.14*read,-dir*.09,-dir*.045);
      this.book.scale.setScalar(Math.max(.001,show));
      if(rig.reachGrip){
        this.book.localToWorld(this.gripGoal.set(-dir*.21,-.368,-.054));
        const writing=dir>0?"r":"l";
        rig.reachGrip(dir>0?"l":"r",this.gripGoal,show);
        this.book.localToWorld(this.gripGoal.copy(this.pencil.position).add(this.hand.set(-dir*.13,.061,.069)));
        rig.reachGrip(writing,this.gripGoal,aryanPlacementEase(t,1.01,1.24)*(1-aryanPlacementEase(t,1.62,1.84))*show);
        if(this.pencil.visible){
          // Point the shaft through the final knuckle position, keeping the tip on the bubble.
          rig.handWorld(writing,this.hand);
          this.book.worldToLocal(this.hand).sub(this.pencil.position);
          this.pencil.quaternion.setFromUnitVectors(this.gripGoal.set(-1,0,0),this.hand.normalize());
        }
      }
    }
    if(this.bundle.visible&&!this.released){
      rig.handWorld("r",this.hand);
      this.lastHold.copy(this.hand);this.lastHold.x+=dir*.11;this.lastHold.y+=.074;this.lastHold.z+=.079;
      this.bundle.position.copy(this.lastHold);this.atHold=true;
      this.bundle.rotation.set(.28,dir*.18,dir*.12);
      this.bundle.scale.setScalar(Math.max(.001,aryanPlacementEase(t,4.91,5.27)));
    }
  }
  dispose(){
    this.root.removeFromParent();
    aryanQuestLogo?.removeEventListener("load",this.finishLogo);
    this.box.dispose();
    for(const item of this.materials)item.dispose();
    for(const item of this.textures)item.dispose();
  }
}
superMoveRegistry.aryan=AryanPlacementDay;
