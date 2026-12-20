/* Presentation passes for the campus supers. The existing moves still own
   hit timing, damage, parries, props' lifetime, sound and recovery. */
const campusSuperEase = (t, start, end) => {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
};
const campusSuperBeat = (t, start, peak, end) =>
  campusSuperEase(t, start, peak) * (1 - campusSuperEase(t, peak, end));
const campusSuperPart = (root, w, h, depth, mat, px, py, pz) => {
  const mesh = new C(new T(w, h, depth), mat);
  mesh.position.set(px, py, pz);
  root.add(mesh);
  return mesh;
};
function campusSuperPose(move, timing, direction) {
  if (timing > 0 && move.casterPose) {
    move.casterPose = I(move.casterPose, F(move.casterPose, direction), timing);
  }
}
function campusSuperHand(move, slot, into) {
  const hand = move.d.casterRig.handWorld(slot, into);
  if (hand && hand !== into) into.copy(hand);
  return into;
}

const campusSuperPoses = {
  deepamCheck:{headF:.28,spineF:.12,rEl:1.47,lEl:1.38,rHand:.81},
  deepamRecoil:{rShF:1.10,rEl:.33,spineT:.35,headT:-.17},
  kennethGather:{rShF:1.41,rShO:.31,rEl:1.27,rHand:.16,headF:-.19,headT:-.25,spineT:-.18},
  kennethSend:{rShF:1.83,rShO:.02,rEl:.20,rHand:.14,headT:.07,spineT:.27},
  abhishekBow:{headF:.27,spineF:.24,lShF:1.38,lEl:1.51,rEl:1.73},
  abhishekFinish:{headF:.14,spineF:.12,rShF:1.36,rEl:1.12,lEl:1.41},
  aryanConfirm:{rWf:.37,rEl:.94,lEl:1.38,headF:.23,spineF:.14},
  aryanRelease:{rShF:1.62,rShO:.13,rEl:.38,headF:-.15,spineT:.20},
};

class DeepamLibraryBarrage extends DeepamBookStorm {
  constructor(d) {
    super(d);
    const stock = new E({color:0xffe4b1, roughness:.91});
    const etched = new E({color:0xba8d54, roughness:.86});
    this.flyleaves = this.books.map(({book}) => {
      const fold = new x();
      fold.position.set(-.187, .043, 0);
      book.add(fold);
      campusSuperPart(fold,.318,.008,.244,stock,.161,0,0);
      const line = campusSuperPart(fold,.186,.006,.010,etched,.127,.006,-.037);
      line.castShadow = false;
      return fold;
    });
    this.rightHand=new O();this.leftHand=new O();
    this.correctedHand = new O();
  }
  step(dt) {
    super.step(dt);
    if (this.done || this.parried) return;
    const t = this.t, dir = this.d.caster.facing || 1;
    const check = campusSuperBeat(t,.16,.43,.66);
    campusSuperPose(this,check,campusSuperPoses.deepamCheck);
    campusSuperPose(this,campusSuperBeat(t,1.14,1.29,1.69),
      campusSuperPoses.deepamRecoil);
    campusSuperHand(this,"r",this.rightHand);
    campusSuperHand(this,"l",this.leftHand);
    for (let i=0;i<this.books.length;i++) {
      const b=this.books[i], leaf=this.flyleaves[i];
      if (b.released && b.book.visible) {
        const u=Math.min(1,(t-b.at)/b.flight);
        const speed=Math.min(7,b.speed??3.2);
        const airLift=Math.max(-.18,Math.min(.55,-(b.vy??0)*.095));
        const flutter=Math.sin(t*24+i*1.9)*.055*(speed/4);
        leaf.rotation.z=Math.max(0,.12+airLift*(.6+.25*i)+Math.abs(flutter)+.14*Math.sin(Math.PI*u));
      } else {
        leaf.rotation.z=0;
        if (b.book.visible) b.book.rotation.y += dir * check * (.30-i*.11);
      }
    }
  }
  afterVisuals() {
    if(this.done || this.parried) return;
    campusUpdateHandoff(this,this.books);
  }
}

function campusUpdateHandoff(move,items){
  const rig=move.d.casterRig,dir=move.d.caster.facing||1;
  const books=!!items[0].book;
  const next=items.findIndex(item=>!item.released);
  const t=move.t;
  const hold=campusSuperEase(t,.15,.42)*(1-campusSuperEase(t,items.at(-1).at,items.at(-1).at+.27));
  const x=move.d.caster.x+dir*.37,y=books?1.06:1.19;
  rig.reachGrip?.("l",move.v1.set(x,y,.08-dir*.095),hold,move.v2.set(dir,.05,0));
  // Bring the throwing palm to the top of the stack before taking the weight.
  if(next>=0){
    const pass=items[next].pass;
    const take=Math.sin(Math.PI*pass)**2;
    rig.reachGrip?.("r",move.v1.set(x,y+.072*take+(books?(2-next)*.108:0),.08+dir*.04),take,move.v2.set(dir,.05,0));
  }
  for(const side of ["l","r"]){
    const previous=side==="r"?move.rightHand:move.leftHand;
    const delta=campusSuperHand(move,side,move.correctedHand).sub(previous);
    for(const item of items){
      const prop=item.book??item.model;
      if(!item.released&&prop.visible)prop.position.addScaledVector(delta,side==="r"?item.pass:1-item.pass);
    }
    previous.add(delta);
  }
}

class KennethFormationPass extends KennethDroneSwarm {
  constructor(d) {
    super(d);
    for (const drone of this.drones) drone.wake=new SkillRibbon(this.root,drone.color,.033,.18);
  }
  step(dt) {
    super.step(dt);
    if (this.done || this.parried) return;
    const t=this.t;
    const sweep=campusSuperBeat(t,1.43,1.96,2.48);
    const signal=campusSuperBeat(t,2.07,2.35,2.86);
    campusSuperPose(this,sweep,campusSuperPoses.kennethGather);
    campusSuperPose(this,signal,campusSuperPoses.kennethSend);
    const gather=campusSuperBeat(t,1.03,1.54,2.25);
    for(const {g,wake} of this.drones){
      if(!g.visible){wake.clear();continue;}
      wake.sample(t,t>2.85 ? g.position : null);
    }
    const dive=campusSuperBeat(t,3.21,3.78,4.36);
    skillStance(this.casterPose,.095*dive-.06*gather,.09*dive+.035*gather,.16*signal);
    if(this.targetPose)skillStance(this.targetPose,-.07*dive,.11*dive,.13*campusSuperBeat(t,3.30,3.81,4.0));
  }
}

class AbhishekCeremonialDelivery extends AbhishekAmbassador {
  constructor(d) {
    super(d);
    this.streamers=this.goods.map((b,i)=>{
      if(i!==0)return [];
      const ribbon=new E({color:b.ribbon,roughness:.70,side:2});
      return [-1,1].map(side=>{
        const root=new x();
        root.position.set(side*.04,.179,.001);
        b.model.add(root);
        campusSuperPart(root,.055,.010,.111,ribbon,side*.009,0,.048);
        return root;
      });
    });
    this.rightHand=new O(); this.leftHand=new O(); this.correctedHand=new O();
  }
  step(dt) {
    super.step(dt);
    if(this.done||this.parried)return;
    const t=this.t;
    campusSuperPose(this,campusSuperBeat(t,.26,.73,1.19),
      campusSuperPoses.abhishekBow);
    campusSuperPose(this,campusSuperBeat(t,4.92,5.24,5.78),
      campusSuperPoses.abhishekFinish);
    campusSuperHand(this,"r",this.rightHand);
    campusSuperHand(this,"l",this.leftHand);
    for(let i=0;i<this.goods.length;i++){
      const b=this.goods[i];
      const u=(t-b.at)/b.flight;
      const inAir=b.released && b.model.visible;
      const speed=inAir?Math.min(8,b.speed??0):0;
      const trailPitch=inAir?Math.atan2(b.vy??0,Math.max(.5,Math.abs(b.vx??1))):0;
      const drag=Math.min(1,speed/4.8);
      for(let j=0;j<this.streamers[i].length;j++){
        const ribbon=this.streamers[i][j], side=j===0?-1:1;
        ribbon.rotation.x=-.22-drag*(.70+.24*Math.sin(t*22+i+j*.7));
        ribbon.rotation.y=side*(.28+drag*.54);
        ribbon.rotation.z=side*.12-trailPitch*.28;
      }
    }
  }
  afterVisuals() {
    if(this.done || this.parried) return;
    campusUpdateHandoff(this,this.goods);
  }
}

class AryanCompileAndSend extends AryanClaudeMax {
  constructor(d) {
    super(d);
    const graphite=new E({color:0x704b4b,roughness:.76});
    const copper=new E({color:0xffb085,emissive:0xcc623e,emissiveIntensity:.46,roughness:.52});
    campusSuperPart(this.laptop.lid,.18,.014,.008,graphite,-.086,.060,.034);
    this.compileBar=campusSuperPart(this.laptop.lid,.173,.008,.012,copper,-.086,.060,.040);
    this.grip=new O();
  }
  step(dt) {
    super.step(dt);
    if(this.done||this.parried)return;
    const t=this.t,dir=this.d.caster.facing||1;
    const progress=campusSuperEase(t,.83,2.39);
    this.compileBar.scale.x=Math.max(.025,progress);
    this.compileBar.position.x=-.1725+.0865*progress;
    const confirm=campusSuperBeat(t,2.20,2.47,2.76);
    campusSuperPose(this,confirm,campusSuperPoses.aryanConfirm);
    campusSuperPose(this,campusSuperBeat(t,2.61,2.90,3.44),
      campusSuperPoses.aryanRelease);
    if(this.mark.g.visible) {
      const u=Math.min(1,Math.max(0,(t-2.48)/1.27));
      this.mark.g.rotation.z = dir*(.24 + 4.25*campusSuperEase(u,.17,.87));
      for(let i=0;i<this.mark.arms.length;i++){
        const arm=this.mark.arms[i];
        arm.scale.x*=.83+.17*campusSuperEase(u,(i%4)*.06,.48);
      }
    }
    const type=campusSuperEase(t,.35,.62)*(1-campusSuperEase(t,2.29,2.55));
    this.casterPose.rWr=-1.25*type;
    this.casterPose.rWf=-.36*type;
    this.casterPose.lWr=1.15*this.laptop.g.scale.x;
  }
  afterVisuals() {
    if(this.done || this.parried) return;
    const prop=this.laptop.g;
    if(!prop.visible)return;
    const rig=this.d.casterRig,t=this.t;
    rig.reachGrip?.("l",prop.localToWorld(this.grip.set(-.092,-.054,.14)),prop.scale.x,this.v3.set(this.d.caster.facing,.05,.18));
    const key=this.laptop.keys[this.keyIndex];
    const weight=campusSuperEase(t,.34,.64)*(1-campusSuperEase(t,2.30,2.53));
    this.grip.copy(key.position).lerp(this.laptop.keys[this.neighborKey].position,this.keyTravel);
    this.grip.y=.12-.035*this.press;
    this.grip.z+=.09;
    rig.reachGrip?.("r",prop.localToWorld(this.grip),weight,this.v3.set(this.d.caster.facing,-.54,.22));
  }
}

Object.assign(superMoveRegistry, {
  deepam_schoolboy: DeepamLibraryBarrage,
  hetav: HetavTechNews,
  kenneth: KennethFormationPass,
  abhishek: AbhishekCeremonialDelivery,
  aryan: AryanCompileAndSend,
  shaurya: AryanCompileAndSend
});
