// Taksh's half-court finish. All cues run on the combat clock.
const TAKSH_DUNK=Object.freeze({duration:6.30, takeoff:3.47, slam:4.39, impact:4.72, land:5.07, height:2.68});
function takshEase(t,a,b){
  const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return u*u*(3-2*u);
}
function takshBeat(t,a,b,c){return takshEase(t,a,b)*(1-takshEase(t,b,c));}

function takshCourt(dir){
  const root=new x(),ball=new x(),stand=new x(),rim=new x(),net=new x();
  root.name="taksh-poster-dunk";
  root.add(stand,ball);stand.add(rim);rim.add(net);
  const materials=[], geometries=[];
  function material(color,options={}){
    const m=new E({color,roughness:.64,...options});
    materials.push(m);return m;
  }
  function mesh(parent,geometry,mat){
    const object=new C(geometry,mat);
    parent.add(object);return object;
  }
  const steel=material(0x192a3b),teal=material(0x087f71),ivory=material(0xfff5df);
  const glass=material(0x92caca,{transparent:true,opacity:.22,depthWrite:false});
  const orange=material(0xf34e16,{emissive:0x681507,emissiveIntensity:.6});
  const leather=material(0xeb691e,{roughness:.92}), channel=material(0x301b16);
  const cube=new T(1,1,1), cord=new D(.0048,.0048,1,5);
  const radius=.142;
  const sphere=new w(radius,32,22),seam=new pe(radius,.005,5,44);
  const ring=new pe(.264,.019,8,44),hem=new pe(.17,.006,5,24);
  geometries.push(cube,cord,sphere,seam,ring,hem);
  function box(parent,mat,sx,sy,sz,px,py,pz){
    const part=mesh(parent,cube,mat);
    part.scale.set(sx,sy,sz);part.position.set(px,py,pz);
    return part;
  }
  const shadow=mesh(root,sphere,material(0x291809,{transparent:true,opacity:.23,depthWrite:false}));
  mesh(ball,sphere,leather);
  mesh(ball,seam,channel);
  mesh(ball,seam,channel).rotation.x=Math.PI/2;
  // Two inset channels on the leather panels.
  for(const side of [-1,1]){
    const stripe=mesh(ball,seam,channel);
    stripe.scale.setScalar(.88);
    stripe.rotation.y=Math.PI/2;
    stripe.position.x=side*.067;
  }
  const H=TAKSH_DUNK.height;
  const board=new x();
  board.position.set(dir*.43,H+.30,-.27);
  board.rotation.y=-dir*.91;
  stand.add(board);
  box(stand,steel,.82,.12,.70,dir*.92,.14,-.64);
  const wheel=new D(.078,.078,.08,16);
  geometries.push(wheel);
  for(const offset of [-.31,.31])for(const side of [-1,1]){
    const caster=mesh(stand,wheel,steel);
    caster.position.set(dir*.92+offset,.079,-.64+.26*side);
    caster.rotation.x=Math.PI/2;
  }
  box(stand,steel,.093,H,.095,dir*.88,H/2,-.61);
  box(stand,teal,.246,1.37,.24,dir*.88,.77,-.61);
  box(stand,ivory,.25,.045,.245,dir*.88,1.32,-.61);
  box(board,steel,.10,.12,.62,0,-.22,-.28);
  box(board,glass,1.49,.88,.04,0,0,0);
  for(const side of [-1,1]){
    box(board,steel,1.54,.047,.068,0,side*.45,0);
    box(board,steel,.048,.92,.068,side*.75,0,0);
    box(board,ivory,.59,.032,.014,0,-.09+side*.197,.03);
    box(board,ivory,.032,.41,.014,side*.278,-.09,.03);
  }
  box(board,teal,1.55,.085,.084,0,-.46,0);
  box(board,orange,.15,.05,.26,0,-.30,.36);
  rim.position.y=H;
  mesh(rim,ring,orange).rotation.x=Math.PI/2;
  const edge=mesh(net,hem,ivory);edge.rotation.x=Math.PI/2;edge.position.y=-.362;
  // Intersecting cords, with the top ring held fixed when the net stretches.
  const up=new O(0,1,0),start=new O(),end=new O(),axis=new O();
  for(let i=0;i<12;i++)for(const sign of [-1,1]){
    const a=i*Math.PI/6,b=a+sign*Math.PI/3;
    start.set(.264*Math.cos(a),0,.264*Math.sin(a));
    end.set(.17*Math.cos(b),-.362,.17*Math.sin(b));
    const strand=mesh(net,cord,ivory);
    strand.position.copy(start).lerp(end,.5);
    axis.subVectors(end,start);
    strand.scale.y=axis.length();
    strand.quaternion.setFromUnitVectors(up,axis.normalize());
  }
  return {root,stand,rim,net,ball,shadow,materials,geometries};
}

class TakshPosterDunk extends ou {
  constructor(d){
    super(d);
    this.dir=d.caster.facing||1;
    Object.assign(this,takshCourt(this.dir));
    this.root.visible=false;
    d.scene.add(this.root);
    this.start=d.caster.x;
    this.other=d.target.x;
    // Set up one driving lane, including at point blank or against a wall.
    const mid=Math.max(-4.49,Math.min(4.49,(this.start+this.other)*.5));
    this.home=mid-this.dir*1.34;
    this.basket=mid+this.dir*1.23;
    this.casterTf={x:this.start,y:0,z:0,yaw:this.dir*1.3};
    this.targetTf={x:this.other,y:0,z:0,yaw:-this.dir*1.3};
    this.eye=new O();this.look=new O();this.hand=new O();this.fingers=new O();this.thumb=new O();
    this.hitPoint=new O(this.basket,1.66,.14);
    this.hit=false;
  }
  parryOpen(){return this.t>=4.32 && this.t<TAKSH_DUNK.impact;}
  step(dt){
    if(this.done)return;
    if(this.parried){this.root.visible=false;this.parryBurst();this.done=true;return;}
    const f=TAKSH_DUNK,d=this.d,dir=this.dir,prev=this.t;
    const t=this.t=Math.min(f.duration,prev+dt+1e-10);
    const ease=(a,b)=>takshEase(t,a,b),beat=(a,b,c)=>takshBeat(t,a,b,c);
    const cross=at=>prev<at&&t>=at;
    this.root.visible=t>.02&&t<6.29;
    const setup=ease(0,.81),recover=ease(5.33,6.26);
    const ready=ease(.04,.56)*(1-ease(6.04,6.29));
    const feint=beat(.88,1.39,1.84)-beat(1.72,2.13,2.59);
    const gather=beat(2.48,2.97,3.47),plant=beat(3.06,3.34,3.56);
    const drive=ease(2.58,3.67),rise=ease(3.33,4.08);
    const progress=Math.min(1,Math.max(0,(t-f.takeoff)/(f.land-f.takeoff)));
    const air=4*progress*(1-progress);
    const dunk=beat(4.10,4.44,4.92),land=beat(5.035,5.22,5.48);
    const shift=.063*feint+.028*plant+.022*land;
    const travel=.73*drive+1.28*ease(3.37,4.44)-.32*ease(4.54,5.22);
    const origin=this.start+(this.home-this.start)*setup;
    const tf=this.casterTf;
    tf.x=origin+dir*(travel+shift);
    tf.x+=(this.start-tf.x)*recover;
    tf.y=1.105*air;
    tf.z=.13*drive*(1-recover);
    tf.yaw=dir*(1.34+.14*feint-.12*gather+.15*dunk);
    // Advance the lead foot, bring the back foot through, then plant
    // before loading the knees. A planted shoe counters the moving hips.
    const lead=ease(2.56,2.86),rear=ease(2.85,3.18),plantFoot=ease(3.12,3.34);
    const run=.73*drive;
    const takeoff=ease(3.31,3.46);
    const settle=ease(4.78,5.05);
    const extension=takeoff*(1-settle);
    const tuck=ease(3.52,3.99)*(1-ease(4.43,4.98));
    const leadLift=beat(2.56,2.71,2.86)+beat(3.12,3.23,3.34);
    const rearLift=beat(2.85,3.015,3.18);
    // Alternate the feet on the way back. Keep the stride short even if
    // the cinematic started on the far side of the court.
    const steps=Math.sin(4*Math.PI*recover);
    const retreat=.115*Math.sin(2*Math.PI*recover);
    const front=.205-shift+.29*lead+.44*plantFoot-run+retreat;
    const back=-.205-shift+.53*rear+.20*ease(3.32,3.65)-run-retreat;
    const frontY=.058*leadLift+.062*Math.max(0,-steps);
    const backY=.066*rearLift+.062*Math.max(0,steps);
    const loadHeight=-.085-.033*feint*feint-.022*gather-.054*plant-.069*land+.042*extension;
    // Reserve a slight knee bend even at maximum stride.
    const height=Math.min(loadHeight,Math.sqrt(.889**2-Math.max(front*front,back*back))-.9);
    const base=V(t,d.caster.char.id);
    const legs=B(height,front,back,frontY,backY);
    // Let the trailing heel lift slightly instead of folding the ankle
    // under a deep knee bend. Both soles flatten again before touchdown.
    legs.rAnk=Math.max(legs.rAnk,-.85);
    const pose=F(base,{
      rootY:height*(1-tuck),...legs,hipsT:-.11+.11*feint-.16*air+.21*dunk,
      spineF:.23+.14*gather+.24*plant-.36*air+.38*dunk+.33*land,
      spineT:-.39*feint-.37*air+.57*dunk,headT:.21*feint+.15*air-.28*dunk,
      headF:.12-.34*rise+.26*dunk+.29*land,
      rShF:.63+1.95*air+.43*dunk,rShO:.32+.36*air,rEl:1.03-.76*air,rHand:.72,
      lShF:1.08+.42*gather-.96*air+.28*land+.28*steps,lShO:.46+.37*air,lEl:1.2-.51*air,lHand:.54,
      lThO:.095+.10*tuck,rThO:.10+.08*tuck
    });
    for(const [joint,value] of Object.entries({lThF:1.04,lKn:1.19,lAnk:-.15,rThF:-.07,rKn:.93,rAnk:-.55})){
      pose[joint]+=(value-pose[joint])*tuck;
    }
    if(dir<0)for(const key of ["ShF","ShO","El","Hand","ThF","Kn","Ank"]){
      const l="l"+key,r="r"+key;
      [pose[l],pose[r]]=[pose[r],pose[l]];
    }
    this.casterPose=I(base,pose,ready);

    if(!this.hit){
      this.settleTarget(dt);
      const bite=beat(1.04,1.6,2.12),contest=ease(3.23,4.06),flinch=ease(4.23,4.69);
      const low=-.11-.09*bite+.065*contest-.105*flinch;
      const opponent=V(t,d.target.char.id);
      this.targetPose=I(opponent,F(opponent,{
        rootY:low,...B(low,.24,-.25),spineF:.17-.28*contest+.23*flinch,
        spineT:.36*feint,headF:.1-.54*contest+.36*flinch,headT:.24*feint,
        lShF:.98+1.72*contest-.85*flinch,lShO:.65-.36*contest,lEl:.89-.72*contest+1.26*flinch,
        rShF:.86+.61*contest,rEl:1.19+.4*flinch,rShO:.51,lHand:.93,rHand:.85
      }),ease(.16,.67));
      this.targetTf.x=this.other+(this.basket-this.other)*setup+dir*(.28-.16*bite)*setup*(1-flinch);
      this.targetTf.yaw=-dir*(1.21+.24*feint);
    }else if(d.target.state!=="frozen")d.target.update(et(),d.caster.x);

    const roll=1-ease(.05,1.27)+ease(5.21,6.28);
    this.stand.position.set(this.basket+dir*7*roll,0,.14-1.4*roll);
    const age=Math.max(0,t-f.slam);
    const spring=Math.sin(age*26)*Math.exp(-age*7);
    this.rim.position.y=f.height-.054*spring;
    this.net.scale.y=1+.38*beat(4.39,4.56,4.81)+.088*spring;
    this.net.rotation.z=dir*(.14*spring+.11*beat(4.42,4.53,4.70));
    this.moveBall(t,air);
    const p=this.ball.position;
    this.shadow.position.set(p.x,.014,p.z);
    this.shadow.scale.set(1.12+.24*p.y,.027,.87+.20*p.y);
    this.shadow.material.opacity=.29*this.ball.scale.x/(1+1.67*p.y);
    for(const at of [.33,1.04,1.79,2.48,5.32,5.91]){
      if(cross(at))d.audio.thud();
    }
    if(cross(3.47))d.audio.whoosh();
    if(cross(f.slam)){d.audio.stampSlam();d.cam.shake(.072,.15);}
    if(cross(f.impact)){
      this.hit=true;
      this.targetPose=null;this.targetTf=null;
      const hp=d.target.hp;
      this.landSuperHit(hp,dir,3.04,4.15);
      if(d.target.hp<hp){
        d.target.x=this.basket;
        d.fx.hitSpark(this.hitPoint,.84,false,dir);
        d.cam.shake(.16,.19);d.audio.thud();
      }
      if(this.parried)this.root.visible=false;
    }
    const close=beat(.32,1.80,3.15);
    const track=ease(2.33,4.03)*(1-ease(5.10,6.17));
    const center=this.home+dir*(1.22-.61*close+1.02*track);
    const wide=Math.max(0,Math.abs(this.start-this.other)-3);
    const depth=5.16-1.42*close+.38*track+wide*(1-setup+recover);
    const aimY=1.12-.14*close+1.03*track;
    d.cam.set(this.eye.set(center-dir*(.63+1.12*track),aimY+.88-1.45*track,depth),
      this.look.set(center,aimY,.10),7.6,43);
    if(t>=f.duration)this.done=true;
  }
  moveBall(t,air){
    const f=TAKSH_DUNK,p=this.ball.position,dir=this.dir,body=this.casterTf;
    const ease=(a,b)=>takshEase(t,a,b);
    const u=ease(3.13,4.06),extend=ease(3.98,4.39);
    this.ball.visible=t<6.25;
    if(t<.33){
      const inbound=t/.33;
      p.set(body.x+dir*(.42-1.48*(1-inbound)),.15+1.48*(1-inbound*inbound),.42);
    }else if(t<2.84){
      // Each push accelerates down to the floor. The ball crosses the
      // body at the bottom of the dribble, away from either wrist.
      const before=t<1.04?.33:t<1.79?1.04:t<2.48?1.79:2.48;
      const after=t<1.04?1.04:t<1.79?1.79:t<2.48?2.48:3.20;
      const phase=(t-before)/(after-before);
      const side=1-2*ease(.76,1.32)+2*ease(1.49,2.04);
      p.set(body.x+dir*(.42+.065*(1-side)),.15+3.64*phase*(1-phase),.05+.37*side);
    }else if(t<f.slam){
      const dip=takshBeat(t,2.86,3.33,3.62);
      const carry=.42-.32*u+.02*dip;
      const high=1.06-.25*dip+1.105*air+.883*u;
      p.set(body.x+dir*carry,high,.42+.08*u);
      p.x+=(this.basket-p.x)*extend;
      p.z+=(.14-p.z)*extend;
      // Arrive with downward speed, carrying the ball through the hoop.
      const finish=Math.max(0,(t-4.12)/(f.slam-4.12));
      p.y+=(f.height-p.y)*finish*finish;
    }else if(t<f.impact){
      const v=(t-f.slam)/(f.impact-f.slam);
      p.set(this.basket,f.height+(this.hitPoint.y-f.height)*v+.18*v*(1-v),.14);
    }else{
      const dt=t-f.impact;
      // Ricochet off the block, followed by two diminishing floor bounces.
      const h=t<5.32?1.66+1.08*dt-5.99444444*dt*dt
        :t<5.91?.15+5.1*(t-5.32)*(5.91-t):.15+4.6*(t-5.91)*Math.max(0,6.24-t);
      p.set(this.basket+dir*1.9*(1-Math.exp(-1.25*dt)),h,.14+.94*(1-Math.exp(-2*dt)));
    }
    this.ball.rotation.set(t*2.32,dir*(t*1.35+.45),dir*(-5.2*t+10*Math.max(0,t-f.slam)));
    this.ball.scale.setScalar(1-ease(6.09,6.25));
  }
  afterVisuals(){
    if(!this.root.visible)return;
    const rig=this.d.casterRig,t=this.t,dir=this.dir;
    if(!rig.reachGrip||t<.34||t>4.94)return;
    const near=dir>0?"r":"l",far=dir>0?"l":"r";
    const ease=(a,b)=>takshEase(t,a,b);
    const ball=this.ball.position;
    for(const side of [near,far]){
      const front=side===near;
      let weight=front?1-ease(.77,.99)+ease(1.78,2.03):ease(1.04,1.31)*(1-ease(1.47,1.78));
      const gather=ease(2.51,2.87)*(1-ease(3.25,3.68));
      if(!front)weight+=gather;
      const raise=ease(3.37,4.04),finish=ease(4.27,4.42);
      weight*=ease(.35,.61)*(1-ease(4.56,4.94));
      if(weight<=0)continue;
      // Release each low dribble before the arm reaches its limit.
      const press=1-ease(2.51,2.84);
      this.hand.set(ball.x-dir*(.081+.047*raise),Math.max(.96-.18*gather,ball.y+.155*press-.136*raise),
        ball.z+(front?1:-1)*(.058+.10*gather));
      this.fingers.set(dir,.14-press+.54*raise,-.25);
      if(front){
        // Roll the palm from below the ball to its back before snapping down.
        const palm=ease(3.93,4.33);
        this.hand.x-=dir*.051*palm;
        this.hand.y+=.17*palm;
        this.fingers.y-=1.08*palm;
        this.hand.x+=(this.basket-dir*.245-this.hand.x)*finish;
        this.hand.y+=(this.rim.position.y+.033-this.hand.y)*finish;
        this.hand.z+=(.21-this.hand.z)*finish;
        this.fingers.y-=.19*finish;
      }
      this.thumb.set(0,1-press,front?-1:1);
      rig.reachGrip(side,this.hand,weight,this.fingers,this.thumb);
    }
  }
  dispose(){
    this.root.removeFromParent();
    for(const g of this.geometries)g.dispose();
    for(const mat of this.materials)mat.dispose();
  }
}
superMoveRegistry.taksh=TakshPosterDunk;
