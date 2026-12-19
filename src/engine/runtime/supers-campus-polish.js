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
  hetavRead:{headF:.29,headT:-.11,spineF:.12,rEl:1.59,lEl:1.45,rWf:.19},
  kennethGather:{rShF:1.41,rShO:.31,rEl:1.27,rHand:.16,headF:-.19,headT:-.25,spineT:-.18},
  kennethSend:{rShF:1.83,rShO:.02,rEl:.20,rHand:.14,headT:.07,spineT:.27},
  abhishekBow:{headF:.27,spineF:.24,lShF:1.38,lEl:1.51,rEl:1.73},
  abhishekFinish:{headF:.14,spineF:.12,rShF:1.36,rEl:1.12,lEl:1.41},
  aryanConfirm:{rWf:.37,rEl:.94,lEl:1.38,headF:.23,spineF:.14},
  aryanRelease:{rShF:1.62,rShO:.13,rEl:.38,headF:-.15,spineT:.20},
};
const campusHeadlineTilts = [.12,-.14,.065];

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
    this.stackHand = new O();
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
    campusSuperHand(this,"r",this.stackHand);
    for (let i=0;i<this.books.length;i++) {
      const b=this.books[i], leaf=this.flyleaves[i];
      if (b.released && b.book.visible) {
        const u=Math.min(1,(t-b.at)/b.flight);
        const sweep=Math.sin(Math.PI*u);
        // Feathery then heavier throws; covers settle level before contact.
        b.book.position.y += sweep * (i===2 ? .22 : .085);
        b.book.position.z += sweep * (.19-i*.12);
        b.book.rotation.z += dir*sweep*(i===2 ? -.48 : .31+i*.12);
        leaf.rotation.z=sweep * (.20 + .20*i) * (.85+.15*Math.sin(29*u));
      } else {
        leaf.rotation.z=0;
        if (b.book.visible) b.book.rotation.y += dir * check * (.30-i*.11);
      }
    }
  }
  afterVisuals() {
    if(this.done || this.parried) return;
    campusSuperHand(this,"r",this.correctedHand).sub(this.stackHand);
    for (const b of this.books) if (!b.released && b.book.visible) b.book.position.add(this.correctedHand);
    this.stackHand.add(this.correctedHand);
  }
}

class HetavNewsroom extends HetavTechNews {
  constructor(d) {
    super(d);
    const ink=new E({color:0xd3f7ff,roughness:.55,emissive:0x42c3dd,emissiveIntensity:.37});
    const slate=new E({color:0x192f42,roughness:.78});
    this.headlineRules=this.tiles.map(({node})=>{
      campusSuperPart(node,.51,.021,.010,slate,0,-.135,.033);
      return campusSuperPart(node,.50,.012,.013,ink,0,-.135,.041);
    });
    this.phoneHand=new O();
    this.laptopHand=new O();
    this.correctedHand=new O();
  }
  step(dt) {
    super.step(dt);
    if (this.done || this.parried) return;
    const t=this.t,dir=this.d.caster.facing||1;
    campusSuperPose(this,campusSuperBeat(t,.19,.44,.69),
      campusSuperPoses.hetavRead);
    for(let i=0;i<this.tiles.length;i++){
      const b=this.tiles[i];
      const rule=this.headlineRules[i];
      if(!b.node.visible)continue;
      const u=(t-b.launch)/b.fly, travel=campusSuperEase(u,0,.72);
      rule.scale.x=Math.max(.015,travel);
      rule.position.x=-.25*(1-travel);
      b.node.rotation.x += .20*campusSuperBeat(u,0,.25,.70);
      b.node.rotation.z += dir * campusHeadlineTilts[i]*Math.sin(Math.PI*u);
    }
    const check=campusSuperBeat(t,.18,.44,.73);
    this.phone.rotation.z-=dir*check*.21;
    this.laptop.hinge.rotation.x-=check*.16;
    campusSuperHand(this,"r",this.phoneHand);
    campusSuperHand(this,"l",this.laptopHand);
  }
  afterVisuals() {
    if(this.done || this.parried) return;
    campusSuperHand(this,"r",this.correctedHand).sub(this.phoneHand);
    this.phone.position.add(this.correctedHand);
    this.phoneHand.add(this.correctedHand);
    campusSuperHand(this,"l",this.correctedHand).sub(this.laptopHand);
    this.laptop.root.position.add(this.correctedHand);
    this.laptopHand.add(this.correctedHand);
  }
}

class KennethFormationPass extends KennethDroneSwarm {
  step(dt) {
    super.step(dt);
    if (this.done || this.parried) return;
    const t=this.t, dir=this.dir;
    const sweep=campusSuperBeat(t,1.43,1.96,2.48);
    const signal=campusSuperBeat(t,2.07,2.35,2.86);
    campusSuperPose(this,sweep,campusSuperPoses.kennethGather);
    campusSuperPose(this,signal,campusSuperPoses.kennethSend);
    const gather=campusSuperBeat(t,1.03,1.54,2.25);
    for(let i=0;i<this.drones.length;i++){
      const {g}=this.drones[i],lane=i-2;
      if(!g.visible)continue;
      const turn=campusSuperBeat(t,2.15+Math.abs(lane)*.09,2.70+Math.abs(lane)*.10,3.73);
      // The formation stacks into a clean chevron and rolls through the pass.
      g.position.y+=gather*(.32-.11*Math.abs(lane))+.15*turn*Math.abs(lane);
      g.position.z+=gather*lane*.075+.19*turn;
      g.rotation.x+=.14*gather-.11*turn;
      g.rotation.z+=dir*(lane*.040*gather+(i%2?-.13:.10)*turn);
    }
  }
}

class AbhishekCeremonialDelivery extends AbhishekAmbassador {
  constructor(d) {
    super(d);
    this.streamers=this.goods.map(b=>{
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
    this.heldSide=[-1,-1,-1,-1];
  }
  step(dt) {
    const next=Math.min(6,this.t+dt+1e-10);
    const first=this.goods.findIndex(g=>next<g.at);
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
      const b=this.goods[i], slot=i-first;
      this.heldSide[i]=!b.released && b.model.visible ? (slot===0 ? 0 : 1) : -1;
      const u=(t-b.at)/b.flight;
      const flight=b.released && b.model.visible ? Math.sin(Math.PI*u) : 0;
      for(let j=0;j<2;j++){
        const ribbon=this.streamers[i][j], side=j===0?-1:1;
        ribbon.rotation.x=-.22-flight*(.73+.28*Math.sin(21*u+i));
        ribbon.rotation.y=side*(.30+flight*.60);
        ribbon.rotation.z=side*.12;
      }
      if(flight>0){
        b.model.position.y+=i===3 ? .20*flight : -.05*flight;
        b.model.rotation.z+=flight*.11*(i%2?1:-1);
      }
    }
  }
  afterVisuals() {
    if(this.done || this.parried) return;
    for(let slot=0;slot<2;slot++){
      const prior=slot===0?this.rightHand:this.leftHand;
      campusSuperHand(this,slot===0?"r":"l",this.correctedHand).sub(prior);
      for(let i=0;i<this.goods.length;i++) if(this.heldSide[i]===slot) this.goods[i].model.position.add(this.correctedHand);
      prior.add(this.correctedHand);
    }
  }
}

class AryanCompileAndSend extends AryanClaudeMax {
  constructor(d) {
    super(d);
    const graphite=new E({color:0x704b4b,roughness:.76});
    const copper=new E({color:0xffb085,emissive:0xcc623e,emissiveIntensity:.46,roughness:.52});
    campusSuperPart(this.laptop.lid,.18,.014,.008,graphite,-.086,.060,.034);
    this.compileBar=campusSuperPart(this.laptop.lid,.173,.008,.012,copper,-.086,.060,.040);
    this.anchorR=new O(); this.anchorL=new O(); this.correctedHand=new O();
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
      this.mark.g.position.y += .12*Math.sin(Math.PI*u);
      for(let i=0;i<this.mark.arms.length;i++){
        const arm=this.mark.arms[i];
        arm.scale.x*=.83+.17*campusSuperEase(u,(i%4)*.06,.48);
      }
    }
    campusSuperHand(this,"r",this.anchorR);
    campusSuperHand(this,"l",this.anchorL);
  }
  afterVisuals() {
    if(this.done || this.parried) return;
    const prop=this.laptop.g;
    if(!prop.visible)return;
    campusSuperHand(this,"r",this.correctedHand).sub(this.anchorR);
    prop.position.addScaledVector(this.correctedHand,.5);
    this.anchorR.add(this.correctedHand);
    campusSuperHand(this,"l",this.correctedHand).sub(this.anchorL);
    prop.position.addScaledVector(this.correctedHand,.5);
    this.anchorL.add(this.correctedHand);
  }
}

Object.assign(superMoveRegistry, {
  deepam_schoolboy: DeepamLibraryBarrage,
  hetav: HetavNewsroom,
  kenneth: KennethFormationPass,
  abhishek: AbhishekCeremonialDelivery,
  aryan: AryanCompileAndSend
});
