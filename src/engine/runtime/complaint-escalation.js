/* Complaint Escalation. The clipboard changes hands once, at the shared grip. */
const COMPLAINT_CASE=Object.freeze({
  teacher:.81,hod:1.94,principal:3.06,entrance:2.52,pass:4.12,
  release:4.34,parry:5.77,hit:6.13,end:8
});
const caseClamp=v=>Math.max(0,Math.min(1,v));
function caseEase(t,a,b){const u=caseClamp((t-a)/(b-a));return u*u*(3-2*u);}
const casePulse=(t,a,b,c)=>caseEase(t,a,b)*(1-caseEase(t,b,c));

function buildCaseProps(){
  const teacher=new x(),report=new x(),head=new x(),body=new x();
  const right=new x(),left=new x(), rightElbow=new x(),leftElbow=new x(),legs=[new x(),new x()];
  teacher.name="complaint-faculty-cameo";
  report.name="complaint-escalation-clipboard";
  const steel=new E({color:0x686b73,roughness:.48,metalness:.48});
  const red=new E({color:0xb01844,roughness:.79});
  const lapel=new E({color:0xb91c47,roughness:.79});
  const skirt=new E({color:0x343746,roughness:.90});
  const blouse=new E({color:0xd7dfd4,roughness:.82});
  const skin=new E({color:0xbe9673,roughness:.82});
  const hair=new E({color:0xffffff,vertexColors:true,roughness:.66});
  const shoe=new E({color:0x362b30,roughness:.69});
  const dark=new E({color:0x262028,roughness:.84});
  const sclera=new E({color:0xede0cb,roughness:.66});
  const lip=new E({color:0x7a1835,roughness:.85});
  const tie=new E({color:0x31553d,roughness:.86});
  const clipboard=new E({color:0x5c4032,roughness:.89});
  const boxGeo=new T(1,1,1), ovalGeo=new w(1,24,16),faceGeo=new w(1,32,24),tubeGeo=new D(.80,1,1,12);
  const notes=["Asked politely.","Following up.","This has escalated.",""];
  const papers=notes.map((note,page)=>Xt(384,512,ctx=>{
    ctx.fillStyle="#fff3d9";ctx.fillRect(0,0,384,512);
    ctx.fillStyle="#3e4a55";ctx.fillRect(20,28,344,73);
    ctx.fillStyle="#fff3d5";ctx.textAlign="center";ctx.font="bold 23px Georgia";ctx.fillText("CAMPUS COMPLAINT",192,72,318);
    ctx.textAlign="left";
    ["TEACHER","HOD","PRINCIPAL"].forEach((label,i)=>{
      const y=139+i*76;
      ctx.strokeStyle="#a99b81";ctx.lineWidth=2;ctx.strokeRect(34,y,316,56);
      ctx.fillStyle=i===page?"#85122a":"#242a30";ctx.font="bold 32px sans-serif";ctx.fillText(label,53,y+39,232);
      if(i<=page){
        ctx.strokeStyle="#a4172a";ctx.lineWidth=8;ctx.beginPath();
        ctx.moveTo(298,y+28);ctx.lineTo(309,y+38);ctx.lineTo(329,y+18);ctx.stroke();
      }
    });
    ctx.fillStyle="#713f49";ctx.font="italic 24px Georgia";ctx.fillText(note,44,431,284);
    ctx.fillStyle="#746c5c";ctx.font="18px monospace";ctx.fillText("FILE "+Math.min(3,page+1)+" / 03",44,474,270);
    if(page===3){
      ctx.translate(192,396);ctx.rotate(-.065);
      ctx.lineWidth=6;ctx.strokeStyle=ctx.fillStyle="#ad2331";
      ctx.strokeRect(-119,-32,238,64);ctx.font="bold 32px sans-serif";
      ctx.textAlign="center";ctx.fillText("CASE CLOSED",0,12,224);
    }
  }));
  const paperMats=papers.map(map=>new E({color:0xffffff,map,emissive:0x494238,emissiveMap:map,roughness:.91}));
  const materials=[steel,red,lapel,skirt,blouse,skin,hair,shoe,dark,sclera,lip,tie,clipboard,...paperMats];
  const obs=(parent,geo,mat,scale,pos)=>{
    const mesh=new C(geo,mat);mesh.scale.set(...scale);mesh.position.set(...pos);parent.add(mesh);return mesh;
  };
  const box=(p,m,x,y,z,a,b,c)=>obs(p,boxGeo,m,[x,y,z],[a,b,c]);
  const oval=(p,m,x,y,z,a,b,c)=>obs(p,ovalGeo,m,[x,y,z],[a,b,c]);
  const tube=(p,m,x,y,z,a,b,c)=>obs(p,tubeGeo,m,[x,y,z],[a,b,c]);
  teacher.add(body);
  oval(body,red,.36,.38,.17,0,1.34,0);
  oval(body,red,.302,.149,.164,0,1.065,.003);
  tube(body,skirt,.282,.53,.165,0,.755,0);
  box(body,blouse,.160,.301,.032,0,1.45,.158);
  oval(body,tie,.030,.028,.027,0,1.546,.193);
  const tieBlade=oval(body,tie,.038,.094,.023,0,1.445,.189);tieBlade.rotation.z=.035;
  for(const dir of [-1,1]){
    const collar=box(body,lapel,.072,.276,.047,dir*.082,1.445,.166);
    collar.rotation.z=-dir*.37;
  }
  for(let i=0;i<3;i++)oval(body,steel,.024,.024,.010,.05,1.26-i*.089,.17);
  const brooch=oval(body,steel,.044,.033,.014,.19,1.51,.15);brooch.rotation.z=-.28;
  head.position.set(0,1.75,.013);body.add(head);
  tube(head,skin,.088,.17,.088,0,-.115,0);
  const profile=faceGeo.attributes.position;
  for(let i=0;i<profile.count;i++){
    const x=profile.getX(i),y=profile.getY(i),z=profile.getZ(i);
    const jaw=Math.max(0,-y)*.18;
    profile.setXYZ(i,x*(1-jaw),y,z+Math.max(0,-y)*.13);
  }
  faceGeo.computeVertexNormals();
  obs(head,faceGeo,skin,[.221,.282,.201],[0,.076,.021]);
  for(const dir of [-1,1]){
    oval(head,skin,.050,.077,.040,dir*.216,.066,.005);
    oval(head,steel,.019,.031,.010,dir*.239,.015,.035);
  }
  // One continuous shell, with the forehead point and swept ridges cut into it.
  const capGeo=new w(1,64,32,0,Math.PI*2,0,Math.PI*.53);
  const roots=capGeo.attributes.position,tones=roots.clone();
  const yLow=Math.cos(Math.PI*.53);
  for(let i=0;i<roots.count;i++){
    const sx=roots.getX(i),sy=roots.getY(i),sz=roots.getZ(i);
    const q=(sy-yLow)/(1-yLow),az=Math.atan2(sx,sz),front=Math.max(0,Math.cos(az)),back=Math.max(0,-Math.cos(az));
    const flare=Math.pow(Math.max(0,Math.sin(Math.PI*q)),.72);
    const strand=Math.cos(az*12+(1-q)*Math.sign(sx)*3.9);
    const ridge=.021*flare*(strand+.28*Math.cos(az*26+q*2));
    const shine=.018+.030*Math.pow(Math.max(0,strand),2.0)*flare+.007*front*q;
    tones.setXYZ(i,shine*.84,shine*.96,shine);
    const center=Math.pow(front,18);
    const hairline=.159+.105*front-.030*back-.082*center;
    roots.setXYZ(i,sx*(.238+.067*flare+ridge),
      hairline+(.438-hairline)*q+.024*flare*Math.abs(Math.sin(az)),
      sz*(.222+.057*flare+ridge)-.023-.074*q);
  }
  capGeo.setAttribute('color',tones);capGeo.computeVertexNormals();
  obs(head,capGeo,hair,[1,1,1],[0,0,0]);
  oval(head,dark,.205,.19,.122,0,.112,-.112);
  oval(head,dark,.156,.142,.126,0,.30,-.204);
  const brows=[];
  for(const dir of [-1,1]){
    oval(head,sclera,.063,.034,.026,dir*.095,.105,.199).rotation.z=dir*.20;
    oval(head,dark,.022,.023,.013,dir*.087,.107,.224);
    oval(head,sclera,.008,.008,.005,dir*.085+.007,.116,.237);
    const brow=oval(head,dark,.075,.023,.025,dir*.087,.153,.210);brow.rotation.z=dir*.32;
    brows.push(brow);
    const upperLid=oval(head,dark,.064,.012,.014,dir*.095,.126,.226);upperLid.rotation.z=dir*.25;
  }
  const bridge=oval(head,skin,.055,.081,.069,0,.050,.213);bridge.rotation.x=.14;
  oval(head,skin,.034,.029,.047,0,.011,.254);
  oval(head,lip,.055,.017,.018,0,-.053,.217).rotation.z=.05;
  oval(head,dark,.041,.006,.010,0,-.047,.232);
  for(const [side,arm,elbow] of [[1,right,rightElbow],[-1,left,leftElbow]]){
    arm.position.set(side*.278,1.53,.01);body.add(arm);
    oval(arm,red,.104,.119,.106,0,-.043,0);
    tube(arm,red,.098,.316,.095,0,-.153,0);
    elbow.position.set(0,-.285,0);arm.add(elbow);
    tube(elbow,red,.075,.24,.079,0,-.107,0);
    tube(elbow,blouse,.076,.045,.08,0,-.212,0);
    oval(elbow,skin,.067,.073,.041,0,-.272,.020);
    oval(elbow,skin,.025,.041,.026,-side*.045,-.258,.052);
  }
  for(const [i,leg] of legs.entries()){
    leg.position.set(i===0?-.124:.124,.55,0);teacher.add(leg);
    tube(leg,skirt,.072,.26,.070,0,-.14,0);
    tube(leg,skin,.053,.20,.055,0,-.35,0);
    oval(leg,shoe,.085,.058,.131,0,-.49,.051);
    box(leg,shoe,.113,.038,.16,0,-.531,.038);
  }
  box(report,clipboard,.363,.478,.028,0,0,0);
  const sheet=box(report,paperMats[0],.336,.448,.012,0,-.008,.018);
  box(report,steel,.154,.036,.031,0,.210,.026);
  const shadowMat=new E({color:0x1a1315,transparent:true,opacity:.28,depthWrite:false});
  materials.push(shadowMat);
  oval(teacher,shadowMat,.39,.006,.23,0,.006,0);
  return {teacher,report,head,body,brows,right,left,rightElbow,leftElbow,legs,sheet,paperMats,papers,materials,geometries:[boxGeo,ovalGeo,faceGeo,tubeGeo,capGeo]};
}

class ComplaintEscalation extends ou{
  constructor(d){
    super(d);
    this.root=new x();this.root.name="complaint-escalation";this.root.visible=false;d.scene.add(this.root);
    Object.assign(this,buildCaseProps());this.root.add(this.teacher,this.report);
    this.dir=d.caster.facing||1;this.home=d.caster.x;this.other=d.target.x;
    // Keep the transfer and swing in reach, including at either arena wall.
    this.mid=Math.max(-5.18,Math.min(5.18,(this.home+this.other)/2));
    this.mark=this.mid+this.dir*1.04;
    this.hit=false;this.page=0;
    this.eye=new O();this.look=new O();this.hand=new O();this.fxAt=new O();this.reader=new O();
    this.grip=new O();this.fingers=new O();this.thumb=new O();
    this.casterTf={x:this.home,y:0,z:0,yaw:this.dir*1.30};
    this.targetTf={x:this.other,y:0,z:0,yaw:-this.dir*1.30};
    this.fileArm=this.dir>0?this.left:this.right;
    this.fileElbow=this.dir>0?this.leftElbow:this.rightElbow;
    this.freeArm=this.dir>0?this.right:this.left;
    this.freeElbow=this.dir>0?this.rightElbow:this.leftElbow;
  }
  parryOpen(){return this.t>=COMPLAINT_CASE.parry&&this.t<COMPLAINT_CASE.hit;}
  step(dt){
    if(this.done)return;
    if(this.parried){this.root.visible=false;this.parryBurst();this.done=true;return;}
    const f=COMPLAINT_CASE,before=this.t,t=this.t=Math.min(f.end,before+dt+1e-10),d=this.d;
    const a=d.caster,o=d.target,dir=this.dir;
    const at=e=>before<e&&t>=e,ease=(a,b)=>caseEase(t,a,b),beat=(a,b,c)=>casePulse(t,a,b,c);
    const ask=beat(.23,f.teacher,1.32),insist=beat(1.46,f.hod,2.35),final=beat(2.47,f.principal,3.56);
    const offer=ease(3.37,f.pass)*(1-ease(f.release,4.79));
    const watch=ease(4.28,4.94)*(1-ease(6.54,7.26));
    const duck=beat(5.72,6.16,6.60),nod=beat(6.68,6.87,7.16);
    const setup=ease(.06,1.19),reset=ease(6.83,7.95);
    this.root.visible=t>.13&&t<f.end;
    this.report.visible=t>.21&&t<7.98;
    this.teacher.visible=t>f.entrance&&t<7.98;
    if(at(f.teacher))d.speech?.("caster","Ma’am, I have a complaint.");
    if(at(f.hod)){this.page=1;d.speech?.("caster","Fine. I’ll ask the HOD.");}
    if(at(f.principal)){this.page=2;d.speech?.("caster","That’s it. Principal’s office.");}
    if(at(f.teacher)||at(f.hod)||at(f.principal)||at(f.pass))d.audio.uiTap?.();
    if(at(4.47))d.speech?.("target","You went to all three?");
    if(at(5.89))d.audio.whoosh();
    if(at(6.74)&&this.resolved)d.speech?.("caster","Case closed.");
    this.sheet.material=this.paperMats[this.page];

    // An open palm, a short jab at the file, then a raised arm to flag the teacher.
    const base=V(t,a.char.id);
    const low=-.08-.025*insist-.035*offer-.065*duck;
    const travel=setup*(1-reset);
    const pace=Math.sin(2*Math.PI*(setup+reset));
    const pose=F(base,{rootY:low,...B(low,.2+.10*pace,-.21-.10*pace,.05*Math.max(0,pace),.05*Math.max(0,-pace)),
      spineF:.11+.15*insist+.18*offer+.24*duck-.12*watch,
      spineT:dir*(-.18*ask-.22*final+.12*offer-.23*watch),
      headF:.08+.18*insist-.24*final-.23*watch+.31*nod,
      headT:dir*(.24*ask-.33*final+.22*watch),
      rShF:.68+.51*ask+.62*offer-.40*watch,rEl:1.34-.69*offer-.51*watch,rShO:.24+.26*ask,rHand:.60,
      lShF:.74+.60*ask+.31*insist+1.68*final+.63*duck-.41*watch,lEl:1.26-.74*ask+.51*insist-.93*final+.40*watch,
      lShO:.34+.40*ask+.34*final+.23*duck,lHand:.48-.36*ask-.30*final});
    if(dir<0)for(const joint of ["ShF","ShO","El","Hand","ThF","Kn","Ank"]){
      const l="l"+joint,r="r"+joint;
      [pose[l],pose[r]]=[pose[r],pose[l]];
    }
    this.casterPose=I(base,pose,ease(.06,.53)*(1-reset));
    this.casterTf.x=this.home+(this.mid-dir*1.04-this.home)*travel+dir*(.07*offer-.12*watch);
    this.casterTf.yaw=dir*(1.30-.40*ask-.25*insist+.25*offer-.22*watch);
    if(!this.hit){
      this.settleTarget(dt);
      const doubt=beat(1.14,2.22,3.64),protest=beat(4.04,4.79,5.52),brace=ease(5.49,f.hit);
      this.targetTf.x=this.other+(this.mark-this.other)*setup;
      this.targetTf.y=o.y||0;
      this.targetTf.yaw=-dir*(1.30-.26*protest+.16*brace);
      this.targetPose=F(V(t,o.char.id),{
        headT:dir*(.32*doubt-.18*protest),headF:-.12*doubt-.16*protest-.22*brace,
        spineF:.10+.10*doubt-.15*protest-.11*brace,
        lShF:.68+.54*doubt+.56*protest+.39*brace,lShO:.30+.41*doubt+.44*protest,lEl:1.47-.62*protest,
        rShF:.73+.50*protest+.38*brace,rShO:.28+.39*protest,rEl:1.38-.42*protest+.12*brace
      });
    }else if(o.state!=="frozen")o.update(et(),a.x);

    this.stageTeacher(t);
    if(at(f.hit)){
      this.hit=true;
      const hp=o.hp;
      this.landSuperHit(hp,dir,3.05,3.70);
      this.resolved=o.hp<hp;
      if(this.resolved){
        o.x=this.mark;
        this.page=3;this.sheet.material=this.paperMats[3];
        this.filePoint(this.fxAt,0,.116,-.015);
        d.fx.hitSpark(this.fxAt,1,true,dir);d.cam.shake(.13,.16);
        d.audio.thud();d.audio.stampSlam?.();
      }else if(this.parried||this.done)this.root.visible=false;
      this.targetTf=null;this.targetPose=null;
    }
    const close=ease(.04,1.28)*(1-ease(2.44,3.54));
    const read=beat(3.56,4.83,5.65),strike=beat(5.53,6.10,6.72);
    const signOff=beat(6.26,6.76,7.39);
    const center=(this.casterTf.x+(this.targetTf?.x??o.x))*.5;
    const focus=center+(this.casterTf.x+dir*.28-center)*close+dir*(.09*read+.55*strike)
      +(this.mid-dir*.34-center)*signOff;
    const wide=Math.max(3.72,2.16+Math.abs(this.casterTf.x-(this.targetTf?.x??o.x))*.69);
    const depth=wide+(1.94-wide)*close-.88*read-.72*strike+(2.73-wide)*signOff;
    d.cam.set(this.eye.set(focus-dir*(.13+.28*close),1.84-.24*read+.33*strike,depth),
      this.look.set(focus,1.34+.11*close+.16*read+.31*strike+.17*signOff,.04),7.8,43);
    if(t>=f.end)this.done=true;
  }
  stageTeacher(t){
    const f=COMPLAINT_CASE,dir=this.dir;
    const ease=(a,b)=>caseEase(t,a,b),beat=(a,b,c)=>casePulse(t,a,b,c);
    const arrive=ease(f.entrance,4.03),leave=ease(6.63,7.98);
    const walk=arrive+leave,step=Math.sin(10*Math.PI*walk);
    const take=ease(3.58,f.pass)*(1-ease(f.release,4.81));
    const read=beat(f.release,4.79,5.28),lookUp=beat(4.91,5.26,5.62);
    const turn=ease(4.86,5.60)*(1-ease(6.40,6.94));
    const wind=beat(5.39,5.85,f.hit),snap=beat(5.85,f.hit,6.36);
    const follow=beat(f.hit,6.36,6.72),show=beat(6.36,6.73,7.29);
    // The shoulders lead the turn. Keep the shoe soles on the floor at rest.
    const march=(1-arrive)+leave,run=step*Math.min(1,5*march);
    this.teacher.position.set(this.mid+dir*(.09-5.45*march+.09*take+.12*turn+.03*snap),
      0,-.09-1.32*march-.11*turn);
    this.teacher.rotation.y=dir*(1.25*(1-ease(3.32,3.96))-.31*take+1.54*turn-1.36*ease(6.82,7.37));
    this.body.position.y=.026*Math.abs(run)-.036*read-.034*wind-.041*follow;
    this.body.rotation.z=dir*(.025*run+.032*wind-.025*follow);
    this.head.rotation.x=.38*read-.14*wind+.13*follow+.10*show;
    this.head.rotation.y=dir*(-.41*take-.46*read+.64*lookUp-.19*wind-.35*show);
    this.head.rotation.z=dir*(-.12*read+.08*lookUp);
    for(const [i,brow] of this.brows.entries()){
      brow.position.y=.153+.022*read+(i===0?.044:0)*lookUp-.012*wind;
      brow.rotation.z=(i?1:-1)*(.24-.30*read+.20*wind);
    }
    for(const [i,leg] of this.legs.entries()){
      const swing=i===0?run:-run;
      leg.rotation.x=.45*swing;
      leg.position.y=.55+.024*Math.max(0,swing);
    }
    this.freeArm.rotation.set(.47*run-.75*read-1.03*lookUp-.24*turn,0,dir*(.12+.32*wind+.31*lookUp));
    this.freeElbow.rotation.x=-.37-.88*read-.24*lookUp;
    const hold=ease(3.57,4.09)*(1-ease(6.85,7.44));
    this.fileArm.rotation.set(-.45*run-1.04*hold+.26*take+.27*read-1.82*wind-.95*snap-.04*follow+.40*show,0,dir*(.22*read-.22*show));
    this.fileElbow.rotation.x=-.37-.60*hold-.60*read-.26*wind+.68*snap+.43*follow;
    // The lower corner remains in the same palm from the handoff to the exit.
    const inspect=ease(f.release,4.76)*(1-ease(5.29,5.70));
    this.placeFile(t,-.16-1.79*inspect+.16*snap,-dir*(1.57*snap+.94*follow),
      dir*(.08+.39*wind-1.65*snap-2.01*follow+.51*(1-hold)));
  }
  filePoint(out,x,y,z){
    return out.set(x,y,z).applyQuaternion(this.report.quaternion).add(this.report.position);
  }
  placeFile(t,pitch,yaw,roll){
    if(!this.root.visible||!this.report.visible)return;
    const f=COMPLAINT_CASE,dir=this.dir;
    const ease=(a,b)=>caseEase(t,a,b),beat=(a,b,c)=>casePulse(t,a,b,c);
    const raise=ease(.21,.70),pass=ease(3.79,f.pass),open=ease(3.15,3.80);
    const tap=beat(1.65,f.hod,2.18),lift=beat(2.62,f.principal,3.45);
    const face=1-open;
    this.report.rotation.set(-.16-.13*tap*face+(pitch+.16)*pass,
      yaw*pass+dir*.14*face,roll*pass+dir*(-.18+.11*tap+.09*lift)*(1-pass),"ZXY");
    this.report.scale.setScalar(.08+.92*raise);
    this.reader.set(0,-.272,.025);this.fileElbow.localToWorld(this.reader);
    this.grip.set(dir*.16,-.14,0).applyQuaternion(this.report.quaternion);
    this.reader.sub(this.grip);
    this.report.position.set(this.casterTf.x+dir*(.24+.13*raise+.10*open),
      .87+.50*raise-.05*tap+.12*lift+.14*open,.29+.07*raise-.13*open).lerp(this.reader,pass);
  }
  afterVisuals(){
    if(!this.root.visible||!this.report.visible)return;
    const t=this.t,f=COMPLAINT_CASE,dir=this.dir,rig=this.d.casterRig;
    const tap=casePulse(t,1.65,f.hod,2.18);
    const weight=caseEase(t,.18,.56)*(1-caseEase(t,f.release,4.62));
    if(weight>0){
      this.filePoint(this.hand,-dir*.163,-.10,.029);
      this.fingers.set(dir,.31,-.18);this.thumb.set(0,1,.14);
      rig.reachGrip(dir>0?"r":"l",this.hand,weight,this.fingers,this.thumb);
    }
    if(tap>0){
      this.filePoint(this.hand,dir*.04,.006,.052);
      rig.reachGrip(dir>0?"l":"r",this.hand,tap);
    }
  }
  dispose(){
    this.root.removeFromParent();
    for(const resource of [...this.geometries,...this.materials,...this.papers])resource.dispose();
  }
}

superMoveRegistry.hrushikesh=ComplaintEscalation;

