/* Recovered game source. Shared bindings follow files.json order. */
// Injected into the local game module by install-deepam.mjs.
// Uses the existing cinematic-super interface and Three aliases from the local bundle.
class DeepamBookStorm extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "deepam-book-barrage";
    this.camPos = new O();
    this.camLook = new O();
    this.covers = [0x167f72, 0xce5932, 0x365ca3];
    this.impact = false;
    this.books = this.covers.map((cover, i) => {
      const book = new x();
      book.name = "deepam-book-" + i;
      const shade = new E({
        color: cover,
        roughness: .66
      });
      const paper = new E({
        color: 0xffefcf,
        roughness: .96
      });
      const foil = new E({
        color: 0xffd878,
        roughness: .42,
        metalness: .32
      });
      const mesh = (w, h, z, mat, px, py, pz) => {
        const m = new C(new T(w, h, z), mat);
        m.position.set(px, py, pz);
        m.castShadow = true;
        book.add(m);
      };
      mesh(.37, .065, .28, paper, 0, 0, 0);
      mesh(.40, .018, .31, shade, 0, .042, 0);
      mesh(.40, .018, .31, shade, 0, -.042, 0);
      mesh(.029, .10, .31, shade, -.195, 0, 0);
      mesh(.135, .007, .025, foil, .022, .054, -.035);
      mesh(.095, .007, .013, foil, .022, .054, .010);
      book.visible = false;
      this.root.add(book);
      return {
        book,
        trail: new SkillRibbon(this.root, 0xffd875, .074, .20),
        from: new O(),
        to: new O(),
        at: .72 + i * .19,
        flight: .58 + i * .10,
        released: false
      };
    });
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t > 1.86 - .43 * 2.62 / 5 && this.t < 1.86;
  }
  pose(s, extend) {
    const base = V(s, this.d.caster.char.id);
    return extend ? F(base, {
      rShF: 1.50,
      rShO: -.16,
      rShT: .21,
      rEl: .07,
      rHand: .10,
      lShF: .60,
      lShO: .27,
      lEl: 1.19,
      lHand: .84,
      spineT: .35,
      spineF: .17,
      headT: -.04
    }) : F(base, {
      rShF: 2.14,
      rShO: .43,
      rShT: .49,
      rEl: 1.22,
      rHand: .9,
      lShF: .72,
      lShO: .22,
      lEl: 1.28,
      lHand: .89,
      spineT: -.32,
      spineF: -.09,
      headT: .08
    });
  }
  step(dt) {
    const d = this.d;
    this.t = Math.min(2.62, this.t + dt * 2.62 / 5 + 1e-10);
    const t = this.t,
      s = d.caster,
      target = d.target,
      dir = s.facing || 1;
    const smooth = x => {
      x = Math.min(1, Math.max(0, x));
      return x * x * (3 - 2 * x);
    };
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const guard = V(t, s.char.id);
    const wind = this.pose(t, false),
      release = this.pose(t, true);
    // Three overarm throws. The last throw carries the shoulder through.
    const throwBeat = Math.max(...this.books.map(b => skillBeat(t, b.at - .022, .082, .113)));
    const finish = smooth((t - 1.025) / .082);
    const extend = Math.max(throwBeat, finish);
    const follow = Math.max(...this.books.map(b=>skillBeat(t,b.at+.048,.055,.116)));
    release.spineT += .16*follow;
    release.headF += .065*follow;
    release.rEl += .18*follow;
    release.rShO -= .17*follow;
    const ready = smooth(t / .54) * (1 - smooth((t - 1.27) / .54));
    release.rWf = -.38 * extend;
    release.rShF += .26 * finish;
    wind.lShF += .27 * (1 - finish);
    this.casterPose = I(guard, I(wind, release, extend), ready);
    skillStance(this.casterPose, ready * (.16 * extend - .07),
      ready * (.092 - .075 * extend), ready * (.27 * extend - .135));
    if (!this.impact) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, target.char.id, this.books, 2.62 / 5);
    } else {
      this.targetPose = null;
      if (target.state !== "frozen") target.update(et(), s.x);
    }
    const hand = d.casterRig.handWorld("r", this.v1);
    const chest = d.targetRig.chestWorld(this.v2);
    for (let i = 0; i < this.books.length; i++) {
      const b = this.books[i],
        o = b.book;
      if (t < b.at) {
        const reveal = smooth((t - .18 - i * .055) / .18);
        const pass=smooth((t-b.at+.188)/.112);
        b.pass=pass;
        o.visible = reveal > 0;
        d.casterRig.handWorld("l",o.position);
        o.position.lerp(hand,pass);
        o.position.y+=.082+.075*Math.sin(Math.PI*pass)+(2-i)*.108*(1-pass);
        o.position.x+=dir*.05;
        o.rotation.set(.1,dir*.38,dir*(-.12*pass));
        o.scale.setScalar(reveal);
        continue;
      }
      if (!b.released) {
        b.released = true;
        b.from.copy(o.visible?o.position:hand);
        b.to.copy(chest);
        b.to.y += (i - 1) * .11;
        b.to.z += .10;
        d.audio.whoosh();
        d.fx.particles.emit(b.from, {
          count: 9,
          speed: 1.9,
          color: 0xffebba,
          life: .34,
          size: .035,
          gravity: 1.5,
          drag: 1.0
        });
      }
      const u = (t - b.at) / b.flight;
      const bounceAge = t - b.at - b.flight;
      const gravity=7.2+i*.9;
      o.visible = bounceAge < .46;
      if (u < 1) {
        const arc = skillBallistic(b.from, b.to, b.flight, u, gravity);
        const zSway = Math.sin(Math.PI * u) * (i === 1 ? -.18 : .24);
        o.position.set(arc.x, arc.y, arc.z + zSway);
        b.vy = arc.vy;
        b.speed = Math.hypot(arc.vx, arc.vy, arc.vz);
        const pitch = Math.atan2(arc.vy, Math.max(.4, Math.abs(arc.vx)));
        o.rotation.set(.12 + .18 * Math.sin(Math.PI * u), dir * (.38 + u * Math.PI * (i === 2 ? 2 : 1)), dir * (pitch * .36 * skillEase(u/.18) - .12 - u * (i === 1 ? -.84 : .72)));
        o.scale.setScalar(1);
      } else {
        if (!b.landed) {
          b.landed = true;
          b.rebound = {
            x: -dir * (1.35 + i * .32),
            y: 2.3 + i * .55,
            z: (i === 1 ? -.95 : 1.05) * (1 + i * .15)
          };
          d.fx.particles.emit(b.to, {
            count: i === 2 ? 33 : 15,
            speed: i === 2 ? 4 : 2.1,
            color: i === 2 ? 0xffd878 : 0xffebba,
            life: .48,
            size: .06,
            gravity: 4.0,
            drag: 1.3
          });
          if (i === 2 && !this.impact) {
            this.impact = true;
            d.audio.thud();
            d.fx.shockwave(b.to, 0xffd878, .38, 1.15, true);
            d.cam.shake(.23, .27);
            d.popup("BOOK BARRAGE!", this.v3.set(target.x, 2.7, .35), "#ffda85");
            this.landSuperHit(target.hp, dir, 3.0, 4.3);
          }
        }
        const hit = skillRicochet(b.to, b.rebound.x, b.rebound.y, b.rebound.z, bounceAge, 11.8, .06, .32, 1.8);
        o.position.set(hit.x, hit.y, hit.z);
        b.vy = hit.vy;
        b.speed = Math.hypot(hit.vx, hit.vy, hit.vz);
        const pitch = b.contactPitch ??= skillContactPitch(b,gravity);
        skillTumble(o,hit,bounceAge,dir,.12,.38+Math.PI*(i===2?2:1),
          pitch*.36-.12-(i===1?-.84:.72), i===1?-5.8:5.2+i);
        o.scale.setScalar(Math.max(.001, 1 - smooth((bounceAge - .30) / .16)));
      }
    }
    for (const b of this.books) b.trail.sample(t, b.released && !b.landed && b.book.visible ? b.book.position : null);
    const middle = (s.x + target.x) / 2,
      spread = Math.abs(s.x - target.x);
    this.camLook.set(middle, 1.36, .18);
    this.camPos.set(middle - dir * .32, 2.13, Math.max(4.6, spread * .93 + 3.35));
    d.cam.set(this.camPos, this.camLook, 3, 45);
    if (t >= 2.62) this.done = true;
  }
  dispose() {
    this.d.scene.remove(this.root);
    const geos = new Set(),
      mats = new Set();
    this.root.traverse(o => {
      if (o.geometry) geos.add(o.geometry);
      if (o.material) mats.add(o.material);
    });
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
  }
}

// Hetav's props and fictional headline-card super. Injected by hetav-roster.mjs.
function HetavPart(root, w, h, d, mat, x0 = 0, y0 = 0, z0 = 0) {
  const mesh = new C(new T(w, h, d), mat);
  mesh.position.set(x0, y0, z0);
  mesh.castShadow = true;
  root.add(mesh);
  return mesh;
}
function HetavPhone() {
  const root = new x();
  root.name = "hetav-phone";
  const shell = new E({
    color: 0x1c263d,
    metalness: .24,
    roughness: .45
  });
  const screen = new E({
    color: 0x52edff,
    emissive: 0x228eb6,
    emissiveIntensity: .6,
    roughness: .42
  });
  const key = new E({
    color: 0xe5fbff,
    roughness: .5
  });
  HetavPart(root, .105, .205, .024, shell, 0, .065, 0);
  HetavPart(root, .083, .164, .006, screen, 0, .067, .014);
  for (let i = 0; i < 3; i++) HetavPart(root, .046, .009, .006, key, 0, .10 - i * .029, .019);
  return root;
}
const hetavGadgetRigs = new WeakMap();
function HetavTrackAttack(fighter, rig, phase) {
  if (fighter.char.id !== "hetav" || !rig?.root || !rig.hands) return;
  let p = hetavGadgetRigs.get(rig);
  if (!p) {
    const phone = HetavPhone();
    p = {
      phone,
      v: new O(),
      worldQ: new Ve(),
      invRootQ: new Ve(),
      offset: new Ve()
    };
    phone.visible = false;
    rig.root.add(phone);
    hetavGadgetRigs.set(rig, p);
  }
  const move = fighter.attack?.def?.id;
  const has = !!move && phase === "fight" && (fighter.state === "attack" || fighter.state === "jump") && move !== "landing";
  const emptyHanded = /^(kick|uppercut|roundhouse|finisher|special2|sweep|airKick)$/.test(move);
  p.phone.visible = has && !emptyHanded;
  if (!p.phone.visible) return;
  const hand = rig.hands.r;
  if (!hand) {
    p.phone.visible = false;
    return;
  }
  const prop = p.phone;
  rig.root.updateWorldMatrix(true, false);
  hand.getWorldPosition(p.v);
  hand.getWorldQuaternion(p.worldQ);
  rig.root.worldToLocal(p.v);
  rig.root.getWorldQuaternion(p.invRootQ).invert();
  prop.position.copy(p.v);
  p.offset.setFromAxisAngle(new O(0, 1, 0), -.22);
  prop.quaternion.copy(p.invRootQ).multiply(p.worldQ).multiply(p.offset);
}
// A folded paper dart with a deep centre keel, contrasting wing tips and a printed stripe.
function hetavDart() {
  const dart = new x();
  dart.name = "hetav-paper-plane";
  const vertices = [], colors = [];
  function facet(a,b,c,r,g,blue) {
    vertices.push(...a,...b,...c);
    for (let i=0;i<3;i++) colors.push(r,g,blue);
  }
  const nose = [.35,0,0], tail = [-.24,0,0];
  for (const side of [-1,1]) {
    const tip = [-.32,.095,side*.27], fold = [-.28,-.135,side*.014];
    facet(nose,tail,fold,.19,.20,.21);
    facet(nose,tail,tip,1,.91,.71);
    facet(nose,[-.265,.048,side*.12],tip,.85,.09,.015);
    facet([.17,.014,side*.021],[-.245,.015,side*.033],[-.25,.023,side*.053],.09,.065,.04);
  }
  const geo = new we();
  geo.setAttribute("position",new Ee(new Float32Array(vertices),3));
  geo.setAttribute("color",new Ee(new Float32Array(colors),3));
  dart.add(new C(geo,new h({vertexColors:true,side:2,toneMapped:false})));
  return dart;
}

// The two pages share one print texture. Each pivots on the spine.
function hetavEdition() {
  const paper = new x();
  paper.name = "hetav-campus-edition";
  let map = null;
  if (typeof document !== "undefined") {
    const canvas = document.createElement("canvas");
    canvas.width=1024;
    canvas.height=768;
    const ctx=canvas.getContext("2d");
    const ink="#211e19", red="#cb361d", ivory="#fff3d6";
    function box(x,y,w,h,c=ink) {
      ctx.fillStyle=c;
      ctx.fillRect(x,y,w,h);
    }
    box(0,0,1024,768,ivory);
    box(32,28,960,105,red);
    ctx.fillStyle=ivory;
    ctx.font="900 88px Georgia,serif";
    ctx.fillText("PCCE PRESS",47,112,682);
    ctx.font="bold 31px Arial";
    ctx.fillText("VERNA, GOA",769,76);
    ctx.fillText("TECH DESK",769,112);
    ctx.fillStyle=ink;
    ctx.font="900 168px Impact,Arial Black,sans-serif";
    ctx.textAlign="center";
    ctx.fillText("WI-FI DOWN",512,301,960);
    box(32,327,960,9);
    box(32,358,465,370,ink);
    ctx.strokeStyle=ivory;
    ctx.lineWidth=30;
    for (const r of [73,133,193]) {
      ctx.beginPath();
      ctx.arc(265,626,r,-2.36,-.78);
      ctx.stroke();
    }
    ctx.fillStyle=ivory;
    ctx.beginPath();ctx.arc(265,626,22,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=red;
    ctx.beginPath();ctx.moveTo(120,681);ctx.lineTo(409,401);ctx.stroke();
    for (let col=0;col<2;col++) {
      const x=534+col*235;
      box(x,360,215,24);
      for(let n=0;n<15;n++) box(x,403+n*22,n%5===4?128:215,9,"#756e5e");
    }
    box(506,0,12,768,"rgba(77,48,27,.18)");
    map=new fe(canvas);
    map.colorSpace=Le;
  }
  const mat=new h({map,side:2,toneMapped:false});
  for(const side of [-1,1]) {
    const geo=new we(), edge=side<0?0:1;
    geo.setAttribute("position",new Ee(new Float32Array([
      0,-.375,0,side*.5,-.375,0,side*.5,.375,0,0,.375,0
    ]),3));
    geo.setAttribute("uv",new Ee(new Float32Array([.5,0,edge,0,edge,1,.5,1]),2));
    geo.setIndex([0,1,2,0,2,3]);
    paper.add(new C(geo,mat));
  }
  return paper;
}

class HetavTechNews extends ou {
  constructor(d) {
    super(d);
    this.root=new x();
    this.root.name="hetav-latest-tech-news";
    this.phone=HetavPhone();
    this.paper=hetavEdition();
    this.paper.visible=false;
    this.root.add(this.phone,this.paper);
    // Seconds from the opening buzz. The first two hits are visual flinches.
    this.tiles=[[1.02,.59],[1.66,.55],[2.57,1.06]].map(([launch,fly])=>{
      const node=hetavDart();
      node.visible=false;
      this.root.add(node);
      return {launch,fly,node,from:new O(),to:new O(),released:false,landed:false,
        trail:new SkillRibbon(this.root,0xffcc82,.028,.108)};
    });
    this.pos=new O();
    this.look=new O();
    this.impact=false;
    d.scene.add(this.root);
  }
  parryOpen() { return this.t>=3.36 && this.t<3.63; }
  afterVisuals() {
    if(this.phone.visible) this.d.casterRig.handWorld("r",this.phone.position);
  }
  step(dt) {
    const d=this.d, s=d.caster, target=d.target, dir=s.facing||1;
    const old=this.t, t=this.t=Math.min(5,old+dt+1e-10);
    if(this.parried) {
      this.parryBurst();
      this.done=true;
      return;
    }
    if(old<.32 && t>=.32) d.audio.sfx?.("beep",.24,1.27);
    const idle=V(t,s.char.id);
    const read=skillBeat(t,.56,.42,.36);
    const ready=skillEase(t/.43)*(1-skillEase((t-2.91)/.65));
    const load=skillBeat(t,2.34,.37,.22);
    const high=skillBeat(t,1.02,.16,.29);
    const low=skillBeat(t,1.66,.15,.25);
    const finish=skillBeat(t,2.57,.23,.51);
    const snap=high+low+finish;
    const follow=skillBeat(t,2.77,.19,.43);
    const pose=F(idle,{
      rShF:1.06+.63*high+.25*low+.54*finish-.51*load,
      rShO:.18-.36*snap+.49*load+.38*follow,
      rEl:1.41+.23*read-1.24*snap+.29*load,
      rWr:.32*load-.63*snap,rWf:.27*read-.31*snap,rHand:.42,
      lShF:.89+.32*read-.54*snap+.38*load,lEl:1.61-.43*finish,lHand:.68,
      spineF:.05+.15*read+.16*finish-.11*load,spineT:.39*snap-.32*load,
      headF:.32*read-.07*high+.10*low,headT:-.18*snap+.16*load
    });
    this.casterPose=I(idle,pose,ready);
    skillStance(this.casterPose,.074*snap+.065*finish-.094*load,
      .082*load+.052*low+.044*follow,.17*snap-.21*load);
    this.phone.visible=t<3.2;
    const flickKick=this.tiles.reduce((acc,b)=>acc+skillSpring(t-b.launch,34,11),0);
    this.phone.scale.setScalar(skillEase(t/.27)*(1-skillEase((t-2.88)/.32)));
    this.phone.rotation.set(.08-.28*snap-.22*flickKick,dir*(.25+.18*snap),dir*(.25*snap-.25-.14*read+.11*flickKick));
    this.afterVisuals();
    if(!this.impact) {
      this.settleTarget(dt);
      this.targetPose=I(V(t,target.char.id),skillBrace(t,target.char.id,this.tiles),skillEase((t-.92)/.54));
    } else {
      this.targetPose=null;
      if(target.state!=="frozen") target.update(et(),s.x);
    }
    for (let i=0;i<3;i++) {
      const b=this.tiles[i], node=b.node;
      if(t<b.launch) continue;
      if(!b.released) {
        b.released=true;
        b.from.copy(this.phone.position);
        b.from.y+=.08;
        d.targetRig.chestWorld(b.to);
        b.to.y+=[.18,-.14,.14][i];
        b.to.z+=.18;
        d.audio.whoosh();
      }
      const rawU=(t-b.launch)/b.fly;
      const u=Math.min(1,rawU);
      const last=i===2;
      const age=t-b.launch-b.fly;
      const gravity=last?2.1:i===1?1.6:2.6;
      // Subtle aerodynamic drag slows climb and speeds the nose-down dive while keeping exact arrival.
      const progress=last?u*.80+.20*u*u:u;
      const arc=skillBallistic(b.from,b.to,b.fly,progress,gravity);
      const zCurve=Math.sin(Math.PI*progress)*(last?.52:.24);
      const vz=Math.PI*Math.cos(Math.PI*progress)*(last?.52:.24)/b.fly;
      const fold=last ? skillEase((u-.35)/.24) : 0;
      if(u<1) {
        node.position.set(arc.x,arc.y,arc.z+zCurve);
        node.visible=fold<1;
        const speedX=Math.max(.35,Math.abs(arc.vx));
        const pitch=Math.atan2(arc.vy,speedX);
        const bank=Math.max(-.48,Math.min(.48,vz*.24));
        node.rotation.set(bank+(i===1?-1:1)*Math.sin(Math.PI*u)*.18,dir>0?0:Math.PI,pitch,"YZX");
        node.scale.setScalar(skillEase(u/.14)*(1-fold)*(last?1.18:.86));
      } else {
        node.visible=!last && age<.30;
        if(node.visible) {
          const hit=skillRicochet(b.to,-dir*.95,1.2,i===1?-.75:.85,age,5.8,.08,.18,3.6);
          node.position.set(hit.x,hit.y,hit.z);
          node.rotation.set(age*5.4,dir>0?.3:Math.PI-.3,-age*(i===1?4.6:5.8),"YZX");
          node.scale.setScalar(.86*(1-skillEase((age-.14)/.16)));
        }
      }
      b.trail.sample(t,u<1 && node.visible?node.position:null);
      if(last) {
        this.paper.visible=fold>0 && age<.48;
        const retreat=skillEase(age/.48);
        const flutter=age>0?Math.sin(age*15)*.11*Math.exp(-age*2.2):0;
        const dragDrop=age>0?Math.min(1.15,.55*age+.95*age*age):0;
        this.paper.position.set(
          (u<1?node.position.x:b.to.x)+dir*flutter*.42,
          Math.max(.18,(u<1?node.position.y:b.to.y)-dragDrop),
          (u<1?node.position.z:b.to.z)+.12+.28*skillEase((u-.72)/.27)+Math.abs(flutter)*.35
        );
        this.paper.rotation.z=dir*(.16*Math.sin(Math.PI*u)-.10*u-.48*retreat+flutter*2.1);
        this.paper.scale.setScalar(fold*(.90+.21*Math.sin(Math.PI*u))*(1-skillEase((age-.26)/.22)));
        const bend=(1-fold)*1.49+.12+.08*Math.sin(15*t)*(1+.7*(age>0?1:0));
        this.paper.children.forEach((page,j)=>{
          const sign=j?1:-1;
          page.rotation.y=sign*(bend+retreat*1.6+flutter*1.4);
          page.position.x=sign*retreat*(1.25+.18*Math.sin(age*9));
          page.rotation.z=sign*retreat*(1.9+flutter*2.6);
        });
      }
      if(u===1 && !b.landed) {
        b.landed=true;
        d.fx.particles.emit(b.to,{count:last?22:7,speed:last?3.5:1.8,
          color:0xffe2ac,life:.32,size:.043,gravity:4.3,drag:1.6});
        if(last) {
          this.impact=true;
          this.landSuperHit(target.hp,dir,3,4.2);
          d.audio.thud();
          d.cam.shake(.21,.24);
          d.fx.shockwave(b.to,0xffcc79,.24,1.05,true);
        } else {
          d.audio.sfx?.("button_clunk",.24,1.35-i*.22);
          d.cam.shake(.045,.08);
        }
      }
    }
    const mid=(s.x+target.x)/2, span=Math.abs(s.x-target.x);
    const intro=1-skillEase((t-.57)/.69);
    const track=skillEase((t-2.49)/.76)*(1-skillEase((t-3.65)/.75));
    const wide=Math.max(4.22,span*1.12+2.03);
    const focus=mid+(s.x+dir*.27-mid)*intro+
      (this.tiles[2].node.position.x-mid)*track;
    d.cam.set(this.pos.set(focus-dir*(.31+.91*intro),1.79+.38*intro,
      wide+(2.61-wide)*intro+(3.47-wide)*track),
      this.look.set(focus,1.19+.11*intro+.55*track,.11),8,42);
    if(t>=5) this.done=true;
  }

  dispose() {
    this.d.scene.remove(this.root);
    const geo = new Set(),
      mat = new Set(),
      tex = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    for (const g of geo) g.dispose();
    for (const m of mat) {
      if (m.map) tex.add(m.map);
      m.dispose();
    }
    for (const t of tex) t.dispose();
  }
}

// The installer embeds this class in the game module with its Three.js imports.
// Only the cinematic rig moves across the stage. Keep simulation positions intact.
class ShadeEclipse extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = 'Shade Eclipse Break';
    this.dir = d.caster.facing || 1;
    this.start = d.caster.x;
    this.end = d.target.x;
    this.origin = this.end - this.dir * .91;
    this.casterTf = {
      x: this.start,
      y: 0,
      z: 0,
      yaw: this.dir * (Math.PI / 2 - .14)
    };
    this.casterClip = {
      name: 'eclipse_break',
      time: 0,
      fade: .07,
      open: 0
    };
    this.aim = new O();
    this.eye = new O();
    this.beat = 0;
    this.strikes = [1.38, 1.87, 2.48];
    this.ink = 0x090720;
    this.blue = 0x41eaff;
    this.purple = 0xa265ff;
    this.owned = new Set();
    const paint = (color, opacity = 1) => {
      const mat = new h({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        side: 2,
        toneMapped: false
      });
      this.owned.add(mat);
      return mat;
    };
    const draw = (group, shape, color, alpha, order = 1) => {
      const mesh = new C(shape, paint(color, alpha));
      mesh.renderOrder = order;
      group.add(mesh);
      this.owned.add(shape);
      return mesh;
    };
    // Deep indigo behind the fighters, then an occluded disk and rotating penumbra.
    this.veil = draw(this.root, new ge(49, 32), 0x060421, 0, -10);
    this.veil.position.set(this.end, 1, -1.48);
    this.orbit = new x();
    this.root.add(this.orbit);
    this.disk = draw(this.orbit, new ge(.945, 96), 0x030214, 1, -6);
    // A feathered corona sits behind the disk. Keep the glow in the
    // arena layer so neither the HUD nor nearby fighters get washed out.
    const surface = document.createElement('canvas');
    surface.width = surface.height = 256;
    const ctx = surface.getContext('2d'),
      halo = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (const [at, color] of [[0, '#3525ed00'], [.55, '#502cff88'], [.61, '#ceffff'], [.65, '#20dfffaa'], [.78, '#6439ff66'], [1, '#5422ff00']]) halo.addColorStop(at, color);
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, 256, 256);
    const texture = new fe(surface);
    texture.colorSpace = Le;
    this.owned.add(texture);
    this.corona = draw(this.orbit, new ge(1.55, 96), 0xffffff, .89, -7);
    this.corona.material.map = texture;
    this.halos = [.976, 1.017, 1.075, 1.19].map((r, i) => {
      const ring = draw(this.orbit, new pe(r, [.018, .009, .046, .003][i], 8, 96), i % 2 ? this.purple : this.blue, [.97, .88, .15, .64][i], -5);
      ring.position.z = .015;
      return ring;
    });
    this.arcs = Array.from({
      length: 8
    }, (_, i) => {
      const a = draw(this.orbit, new pe(1.10 + i % 4 * .06, .004 + i % 3 * .005, 5, 52, .34 + i % 3 * .33), i % 2 ? this.blue : this.purple, .83, -4);
      return a;
    });
    this.rays = Array.from({
      length: 32
    }, (_, i) => {
      const ray = draw(this.orbit, new T(1, 1, .002), i % 2 ? this.blue : this.purple, .68, -4);
      ray.rotation.z = i * Math.PI / 16;
      return ray;
    });
    this.slices = this.strikes.map((_, i) => {
      const node = new x();
      this.root.add(node);
      const color = i === 1 ? this.purple : this.blue;
      const meshes = [.088, .035, .008].map((width, j) => {
        const arc = draw(node, new pe(.98 + j * .055, width, 6, 56, 2.53), j === 1 ? 0xf5ffff : color, 0, 5 + j);
        arc.rotation.z = j * .15;
        return arc;
      });
      return {
        node,
        meshes
      };
    });
    // Take snapshots of the actual skinned pose, reusing geometry and textures.
    // Be is SkeletonUtils.clone. Each silhouette owns its bone palette.
    const rig = d.casterRig;
    this.ghosts = Array.from({
      length: N ? 2 : 4
    }, (_, i) => {
      const ghost = Be(rig.model),
        mat = paint(i % 2 ? this.purple : this.blue, 0);
      const bones = [];
      ghost.traverse(o => {
        if (o.isMesh) {
          o.material = mat;
          o.castShadow = false;
          o.receiveShadow = false;
          o.frustumCulled = false;
          o.renderOrder = 2;
        }
        if (o.isBone) bones.push([o, rig.model.getObjectByName(o.name)]);
      });
      mat.side = 0;
      ghost.visible = false;
      this.root.add(ghost);
      return {
        ghost,
        bones,
        mat,
        born: -10
      };
    });
    this.shots = [1.15, 1.23, 1.29, 1.35, 1.69, 1.76, 1.82, 1.86, 2.24, 2.32, 2.39, 2.45];
    this.next = 0;
    this.wakes = [this.blue, this.purple].map(color => {
      const trail = new SkillRibbon(this.root, color, .093, .14);
      this.owned.add(trail.mesh.geometry);
      this.owned.add(trail.mesh.material);
      return trail;
    });
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 2.48 - .35 * 3.28 / 5 && this.t < 2.48;
  }
  sampleEcho(i) {
    const {
      ghost,
      bones,
      mat
    } = this.ghosts[i % this.ghosts.length];
    const rig = this.d.casterRig;
    for (const [dst, src] of bones) {
      dst.quaternion.copy(src.quaternion);
      dst.position.copy(src.position);
      dst.scale.copy(src.scale);
    }
    ghost.scale.copy(rig.body.scale);
    ghost.position.copy(rig.root.position);
    ghost.position.z -= .045;
    ghost.quaternion.copy(rig.root.quaternion);
    this.ghosts[i % this.ghosts.length].born = this.t;
    mat.opacity = .44;
  }
  step(dt) {
    const d = this.d,
      foe = d.target,
      dir = this.dir;
    const t = this.t = Math.min(3.28, this.t + dt * 3.28 / 5 + 1e-10),
      home = this.start,
      dest = this.origin;
    const clamp = x => Math.max(0, Math.min(1, x));
    const ease = (a, b) => {
      const v = clamp((t - a) / (b - a));
      return v * v * (3 - 2 * v);
    };
    const mix = (a, b, u) => a + (b - a) * u;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const inky = ease(.03, .75) * (1 - ease(2.48, 3.12));
    const dash = ease(1.12, 1.38),
      back = ease(2.75, 3.26);
    const wind = .36 * ease(.69, 1.1) * (1 - dash);
    const skip = .78 * ease(1.46, 1.69) * (1 - ease(1.69, 1.87)) + .98 * ease(1.94, 2.21) * (1 - ease(2.21, 2.48));
    this.casterTf.x = mix(mix(home, dest, dash) - dir * (wind + skip), home, back);
    // Zig-zag in depth with low ballistic micro-hops, then spring backwards and cushion on landing.
    const weave = skillBeat(t, 1.68, .28, .19) - skillBeat(t, 2.19, .31, .29);
    const dashHop = .085 * Math.sin(Math.PI * dash) + .055 * (skillBeat(t, 1.69, .18, .19) + skillBeat(t, 2.21, .20, .24));
    const landDip = -.042 * skillSpring(t - 3.16, 28, 12);
    this.casterTf.z = .31 * Math.sin(Math.PI * dash) + .37 * weave;
    this.casterTf.y = Math.max(0, .32 * 4 * back * (1 - back) + dashHop + (t > 3.14 ? landDip : 0));
    this.casterTf.yaw = dir * (Math.PI / 2 - .14 - .27 * weave);
    for (let i = 0; i < this.wakes.length; i++) {
      const active = t > 1.09 && t < 2.53 || t > 2.75 && t < 3.24;
      const point = d.casterRig.handWorld(i ? "l" : "r", this.v2);
      this.wakes[i].sample(t, active ? point : null);
    }
    this.casterClip.time = t;
    this.casterClip.open = ease(.04, .26) * (1 - ease(.63, .92));
    this.veil.material.opacity = .91 * inky;
    const center = mix((home + this.end) / 2, this.end - dir * .42, dash * (1 - back));
    this.orbit.position.set(center, 1.64, -.81);
    const pulse = this.strikes.reduce((s, k) => s + (t >= k ? Math.exp(-14 * (t - k)) : 0), 0);
    this.orbit.scale.setScalar(Math.max(.001, inky * (1.18 + .06 * Math.sin(t * 7) + .21 * pulse)));
    this.arcs.forEach((a, i) => a.rotation.z = i * 2.4 + t * (i % 2 ? -1 : 1) * (1.1 + i * .24));
    this.rays.forEach((r, i) => {
      const a = r.rotation.z,
        length = .042 + .09 * Math.pow(Math.cos(i * 1.9 + t * 3), 4) + pulse * (i % 3 ? .34 : .87);
      r.position.set(Math.cos(a) * (1.22 + length / 2), Math.sin(a) * (1.22 + length / 2), .01);
      r.scale.set(length, i % 4 ? .005 : .016, 1);
    });
    while (this.next < this.shots.length && t >= this.shots[this.next]) this.sampleEcho(this.next++);
    for (const {
      ghost,
      mat,
      born
    } of this.ghosts) {
      const age = (t - born) / .31;
      ghost.visible = age < 1;
      if (ghost.visible) {
        mat.opacity = .46 * (1 - age) ** 2;
        ghost.position.x -= dt * 3.28 / 5 * dir * .64 * Math.exp(-age * 2.6);
      }
    }
    this.slices.forEach(({
      node,
      meshes
    }, i) => {
      const progress = (t - this.strikes[i] + .13) / .38;
      node.visible = progress > 0 && progress < 1;
      if (!node.visible) return;
      node.position.set(this.end - dir * .38, i === 2 ? 1.22 : 1.29, .37);
      node.rotation.set(i === 2 ? .12 : 1.18, dir * .24, (dir < 0 ? Math.PI : 0) + dir * ((i === 1 ? .5 : -1.72) + progress * (i === 1 ? -3.9 : 3.9)));
      node.scale.setScalar((i === 2 ? 1.27 : .89) * (.73 + .54 * progress));
      meshes.forEach((m, j) => m.material.opacity = Math.sin(progress * Math.PI) * [.26, 1, .82][j]);
    });
    if (this.beat < 3 && t >= this.strikes[this.beat]) {
      const i = this.beat++,
        last = i === 2;
      const hit = this.v3.set(this.end, foe.y + (last ? 1.54 : 1.36), .24);
      const color = i === 1 ? this.purple : this.blue;
      if (last) {
        this.landSuperHit(foe.hp, dir, 3.6, 6.15);
        if (this.done || foe.state === 'frozen') return;
      }
      d.fx.particles.emit(hit, {
        count: last ? 47 : 21,
        speed: last ? 6 : 3.8,
        color,
        life: .4,
        size: .056,
        gravity: 3,
        drag: 1.2
      });
      d.fx.shockwave(hit, color, last ? .41 : .22, last ? 1.62 : .75, true);
      d.audio.thud();
      d.cam.shake(last ? .29 : .115, last ? .27 : .105);
      if (last) {
        d.flash('rgba(112,217,255,.46)', 115);
        d.popup('ECLIPSE BREAK!', this.v2.set(this.end, 2.64, .2), '#74edff');
      }
    }
    if (this.beat < 3) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, foe.char.id), {
        spineF: -.49 * pulse,
        spineT: (this.beat === 1 ? .41 : -.39) * pulse,
        headF: -.42 * pulse
      });
    } else {
      this.targetPose = null;
      if (foe.state !== 'frozen') foe.update(et(), d.caster.x);
    }
    for (const at of [1.13, 1.68, 2.23]) if (t >= at && t - dt * 3.28 / 5 < at) d.audio.whoosh();
    const mid = (this.casterTf.x + foe.x) * .5;
    this.aim.set(mid, 1.16 + .62 * ease(2.47, 2.78) * (1 - back), .04);
    this.eye.set(mid - dir * .34, 1.62 - .54 * ease(1, 1.38) + .9 * back, 3.23 + Math.abs(foe.x - this.casterTf.x) * .84 + .82 * ease(2.44, 2.76));
    d.cam.set(this.eye, this.aim, 6, 44);
    if (t >= 3.28) this.done = true;
  }
  dispose() {
    this.d.scene.remove(this.root);
    for (const {
      ghost
    } of this.ghosts) ghost.traverse(o => o.skeleton?.dispose());
    for (const obj of this.owned) obj.dispose();
  }
}

// Fictional quadcopter props for the game's cinematic. No device controls.
const kennethFinishedRigs = new WeakSet();
function KennethFinishRig(rig) {
  if(!rig?.model||kennethFinishedRigs.has(rig))return;
  kennethFinishedRigs.add(rig);
  rig.model.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const soften=m=>{
      if(!m?.isMeshStandardMaterial)return m;
      const out=m.clone();
      out.roughness=Math.max(.69,m.roughness);out.metalness=Math.min(.12,m.metalness);
      out.normalScale?.multiplyScalar(.80);return out;
    };
    o.material=Array.isArray(o.material)?o.material.map(soften):soften(o.material);
  });
}
const kennethColors=[0x68d4d7,0xffb353,0x79aaff,0xff9673,0x73ceb4];
function KennethToyDrone(accent,index) {
  const g=new x();g.name="kenneth-quadcopter-"+(index+1);
  const mat=(color,opts={})=>new E({color,roughness:.59,...opts});
  const hull=mat(0xf4e7d1),frame=mat(0x242d3a),ridge=mat(0x3c4a5c),lens=mat(0x263948,{roughness:.27,metalness:.12});
  const tip=mat(accent),nav=mat(accent,{emissive:accent,emissiveIntensity:.52});
  const blur=mat(accent,{transparent:true,opacity:.13,depthWrite:false,side:2});
  const box=(parent,w,h,z,material,px,py,pz)=>{
    const m=new C(new T(w,h,z),material);m.position.set(px,py,pz);parent.add(m);return m;
  };
  const cyl=(radius,h,material,px,py,pz)=>{
    const m=new C(new D(radius,radius,h,14),material);m.position.set(px,py,pz);g.add(m);return m;
  };
  box(g,.29,.112,.44,frame,0,0,.014);
  box(g,.276,.081,.383,hull,0,.055,.026);
  box(g,.081,.015,.319,tip,0,.103,.037);
  box(g,.210,.066,.081,hull,0,.021,.246);
  box(g,.162,.058,.027,frame,0,.038,.289);
  box(g,.051,.025,.014,nav,0,.044,.308);
  const eye=cyl(.053,.051,lens,0,-.043,.247);eye.rotation.x=Math.PI/2;
  box(g,.043,.038,.071,frame,0,-.041,.213);
  for(const side of [-1,1]){
    box(g,.031,.106,.036,ridge,side*.106,-.088,-.074);
    box(g,.031,.106,.036,ridge,side*.106,-.088,.127);
    box(g,.051,.024,.258,frame,side*.106,-.147,.027);
    box(g,.076,.019,.026,tip,side*.098,.099,.138);
  }
  const rotors=[];
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const px=sx*.308,pz=sz*.303;
    const arm=box(g,.346,.043,.060,ridge,sx*.200,.014,sz*.201);
    arm.rotation.y=-sx*sz*.73;
    box(g,.073,.045,.064,hull,px*.77,.038,pz*.78).rotation.y=-sx*sz*.73;
    cyl(.077,.074,frame,px,.039,pz);
    cyl(.046,.021,tip,px,.083,pz);
    // Fixed outer guards make it obvious these are four separate rotors.
    const guard=new C(new pe(.156,.011,5,22),frame);
    guard.name="quad-guard";guard.rotation.x=Math.PI/2;guard.position.set(px,.097,pz);g.add(guard);
    const r=new x();r.name="quad-rotor";r.position.set(px,.104,pz);g.add(r);rotors.push(r);
    box(r,.273,.008,.028,frame,0,0,0).rotation.y=.09;
    for(const sign of [-1,1])box(r,.048,.010,.030,tip,sign*.112,.002,sign*.011).rotation.y=.09;
    const smear=new C(new pe(.104,.005,4,19,Math.PI*1.33),blur);
    smear.rotation.x=Math.PI/2;smear.position.set(0,.003,0);r.add(smear);
    box(g,.042,.031,.036,nav,px,.026,pz+sz*.068);
  }
  return {g,rotors};
}
class KennethDroneSwarm extends ou {
  constructor(d){
    super(d);
    this.root=new x();this.root.name="kenneth-drone-swarm";
    this.drones=kennethColors.map((color,i)=>{
      const b=KennethToyDrone(color,i);this.root.add(b.g);b.g.visible=false;
      return {...b,color};
    });
    this.focus=new O();this.camPos=new O();this.camLook=new O();
    this.hit=false;this.called=false;this.staged=false;
    this.origin=d.caster.x;this.targetX=d.target.x;this.dir=d.caster.facing||1;
    d.scene.add(this.root);
  }
  parryOpen(){return this.t>=3.58&&this.t<3.89;}
  step(dt){
    if(this.parried){this.parryBurst();this.done=true;return;}
    const before=this.t,t=this.t=Math.min(5,before+dt+1e-10);
    const d=this.d,s=d.caster,o=d.target,dir=this.dir;
    const clamp=v=>Math.max(0,Math.min(1,v));
    const ease=(a,b)=>{const p=clamp((t-a)/(b-a));return p*p*(3-2*p);};
    const rise=ease(.12,.62),point=ease(1.66,2.19),recover=ease(4.11,4.85);
    const base=V(t,s.char.id);
    const gesture=F(base,{rShF:.85+1.01*point,rShO:.19,rEl:1.36-.95*point,rWf:-.09,rHand:.27,
      lShF:.79-.20*point,lShO:.25,lEl:1.29,lHand:.56,headF:-.14*rise,headT:.18,spineF:.08+.15*point});
    this.casterPose=I(base,gesture,rise*(1-recover));
    if(!this.called&&t>.34){this.called=true;d.speech?.("caster","Sky Circuit, go!");}
    if(!this.staged&&t>2.27){this.staged=true;d.audio.whoosh();}
    if(!this.hit){
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,o.char.id),{headF:-.19,spineF:-.08-.10*point,lEl:1.53,rEl:1.56});
    }else{
      this.targetPose=null;
      if(o.state!=="frozen")o.update(et(),s.x);
    }
    // Accelerate through contact. Continue at the same speed into the climb-out.
    const span=Math.abs(this.targetX-this.origin);
    const dronePos=(lane,pair,atT)=>{
      const runAt=clamp((atT-2.27)/1.62);
      const afterAt=Math.max(0,atT-3.89);
      const travelAt=span*(runAt*runAt+2*afterAt/1.62)+6*afterAt*afterAt;
      const pullAt=clamp((atT-3.89)/.75), pullS=pullAt*pullAt*(3-2*pullAt);
      const launchAt=.18+.16*pair, appAt=clamp((atT-launchAt)/1.02), appS=appAt*appAt*(3-2*appAt);
      const pitAt=clamp((atT-2.08-.07*pair)/.49), pitS=pitAt*pitAt*(3-2*pitAt);
      const dvAt=clamp((atT-2.80-.09*pair)/(1.09-.09*pair)), dvS=dvAt*dvAt*(3-2*dvAt);
      const hoverAt=.032*Math.sin(5*atT+(lane+2)*1.85)*(1-dvS);
      const altAt=2.40-.14*pair*pair+hoverAt;
      const pY=pair===0?this.focus.y:pair===1?2.16:.92;
      const pZ=pair===0?this.focus.z+.22:pair===1?-.55:.57;
      const cX=pair===0?(this.focus.x-this.targetX)*dvS:0;
      return {
        x:this.origin+dir*(travelAt+lane*(.77+.36*(1-appS)))+cX,
        y:altAt+2.5*(1-appS)+.24*Math.sin(Math.PI*pitS)+(pY-altAt)*dvS+(2.8+.38*pair)*pullS,
        z:-.18-1.25*(1-appS)+(pZ+.18)*dvS,
        hover:hoverAt,pull:pullS
      };
    };
    const pullUp=ease(3.89,4.64);
    const run=clamp((t-2.27)/1.62);
    if(!this.hit&&t>=2.8)d.targetRig.chestWorld(this.focus);
    const dtVel=.04;
    for(let i=0;i<this.drones.length;i++){
      const {g,rotors}=this.drones[i],lane=i-2,pair=Math.abs(lane);
      const launch=.18+.16*pair;
      g.visible=t>launch&&t<4.95;
      if(!g.visible)continue;
      const cur=dronePos(lane,pair,t);
      const prev=dronePos(lane,pair,t-dtVel);
      const prev2=dronePos(lane,pair,t-dtVel*2);
      const vx=(cur.x-prev.x)/dtVel, vz=(cur.z-prev.z)/dtVel;
      const ax=((cur.x-prev.x)-(prev.x-prev2.x))/(dtVel*dtVel);
      const az=((cur.z-prev.z)-(prev.z-prev2.z))/(dtVel*dtVel);
      // Multirotors pitch into acceleration, bank into turns, and wobble briefly after grazing the target.
      const gyroBump=pair===0?skillSpring(t-3.89,22,7.5):0;
      const fwdPitch=Math.max(-.68,Math.min(.55,(ax*dir*.028)-.16*pullUp+.14*ease(2.18,2.38)*(1-ease(3.75,3.99))));
      const latBank=Math.max(-.52,Math.min(.52,-az*.032+lane*.10*Math.sin(Math.PI*clamp((t-2.8)/1.1))));
      const yawDir=Math.atan2(dir*vx*.15+dir*.9,vz*.45+.2);
      g.position.set(cur.x,cur.y+.05*gyroBump,cur.z);
      g.rotation.set(latBank+.22*gyroBump,dir*(.28+.85*ease(2.08+.07*pair,2.57+.07*pair))+yawDir*.08,dir*(fwdPitch-.30*gyroBump),"YXZ");
      g.scale.setScalar(pair===0?.63:.54);
      // Integrate the throttle ramp so the propellers never jump phase.
      const ramp=clamp((t-2.10)/.34);
      const spinTime=t+.35*(.34*ramp*ramp*ramp*(1-.5*ramp)+Math.max(0,t-2.44))
        +.35*(.75*cur.pull*cur.pull*.5+Math.max(0,t-4.64));
      for(let k=0;k<rotors.length;k++){
        const spin=k===0||k===3?1:-1;
        rotors[k].rotation.y=spin*(spinTime*43+run*run*12+i*.48+k*.87);
      }
    }
    if(!this.hit&&before<3.89&&t>=3.89){
      this.hit=true;
      d.audio.thud();d.fx.shockwave(this.focus,0x79e0d7,.35,1.35,true);
      d.fx.particles.emit(this.focus,{count:31,speed:4.1,color:0xffce88,life:.46,size:.040,gravity:2.4,drag:1.3});
      d.cam.shake(.20,.24);d.popup("DRONE SWARM!",this.focus.clone().set(o.x,2.65,.38),"#b4f2e3");
      this.landSuperHit(o.hp,dir,3,4.2);
    }
    const mid=(this.origin+this.targetX)*.5,reveal=ease(1.48,2.52);
    const shot=this.origin+(mid-this.origin)*reveal;
    d.cam.set(this.camPos.set(shot-dir*(.44-.13*point),2.86-.42*reveal,
      3.84+reveal*Math.max(.97,span*.75)),this.camLook.set(shot,1.79-.28*reveal,.08),4,43);
    if(t>=5)this.done=true;
  }
  dispose(){
    this.root.removeFromParent();
    const geos=new Set(),mats=new Set();
    this.root.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)mats.add(o.material);});
    geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
  }
}

// Original gift-box props and a six-second, game-only cinematic.
function AbhishekGift(color, ribbon, index) {
  const box = new x();
  box.name = "abhishek-goodie";
  const paper = new E({
    color,
    roughness: .76
  });
  const trim = new E({
    color: ribbon,
    roughness: .43,
    emissive: ribbon,
    emissiveIntensity: .12
  });
  const tag = new E({
    color: 0xfff4ca,
    roughness: .60
  });
  if(index===1 || index===3){
    box.name="abhishek-gift-phone";
    const glass=new E({color:0x10203a,roughness:.26});
    HetavPart(box,.195,.365,.031,paper);
    HetavPart(box,.18,.35,.01,glass,0,0,.018);
    HetavPart(box,.162,.315,.006,new E({color:index===1?0x47caca:0xff9572,emissive:index===1?0x103638:0x45150b}),0,0,.025);
    HetavPart(box,.057,.012,.004,glass,0,.144,.03);
    for(let j=0;j<6;j++)HetavPart(box,.034,.034,.004,j%2?paper:tag,(j%3-1)*.049,-.044-.048*Math.floor(j/3),.03);
    HetavPart(box,.069,.006,.004,glass,0,-.14,.03);
    for(let j=0;j<2;j++)HetavPart(box,.039,.039,.012,glass,-.06,.137-.05*j,-.02);
    return box;
  }
  if(index===2){
    box.name="abhishek-gift-headphones";
    const band=new C(new pe(.148,.021,8,32,Math.PI),paper);
    box.add(band);
    for(const side of [-1,1]){
      HetavPart(box,.034,.107,.037,trim,side*.148,-.038,0);
      HetavPart(box,.08,.15,.108,paper,side*.134,-.085,0).rotation.z=-side*.19;
      HetavPart(box,.035,.127,.109,trim,side*.091,-.083,0).rotation.z=-side*.19;
    }
    return box;
  }
  HetavPart(box, .285, .243, .242, paper, 0, -.023, 0);
  HetavPart(box, .307, .058, .259, paper, 0, .119, 0);
  HetavPart(box, .061, .273, .010, trim, 0, .007, .124);
  HetavPart(box, .061, .273, .010, trim, 0, .007, -.124);
  HetavPart(box, .012, .271, .059, trim, .148, .007, 0);
  HetavPart(box, .012, .271, .059, trim, -.148, .007, 0);
  HetavPart(box, .302, .010, .057, trim, 0, .152, 0);
  HetavPart(box, .059, .010, .261, trim, 0, .152, 0);
  for (const side of [-1, 1]) HetavPart(box, .102, .017, .053, trim, side * .042, .177, 0).rotation.z = side * .5;
  HetavPart(box, .085, .057, .013, tag, .086, .087, .134).rotation.z = -.24;
  return box;
}
class AbhishekAmbassador extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "abhishek-ambassador";
    const slots = [[0xa63944, 0xffd879], [0x15765f, 0xffe7a0], [0x323a81, 0x87e6ff], [0xe4852b, 0xffedb0]];
    this.goods = slots.map(([color, ribbon], i) => {
      const model = AbhishekGift(color, ribbon,i);
      model.visible = false;
      this.root.add(model);
      return {
        model,
        trail: new SkillRibbon(this.root, ribbon, .079, .31),
        ribbon,
        at: [1.24, 2.04, 2.86, 3.69][i],
        flight: [.76, .85, .85, 1.10][i],
        from: new O(),
        to: new O(),
        released: false,
        landed: false
      };
    });
    this.pos = new O();
    this.look = new O();
    this.hit = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 4.46 && this.t < 4.79;
  }
  step(dt) {
    this.t = Math.min(6, this.t + dt + 1e-10);
    const d = this.d,
      t = this.t,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const clamp = v => Math.min(1, Math.max(0, v)),
      smooth = v => {
        const a = clamp(v);
        return a * a * (3 - 2 * a);
      };
    const idle = V(t, s.char.id);
    const present = F(idle, {
      rShF: 1.06,
      rShO: .23,
      rEl: 1.23,
      rHand: .64,
      lShF: .81,
      lShO: .20,
      lEl: 1.14,
      lHand: .53,
      spineF: .05,
      headF: .02
    });
    const toss = F(idle, {
      rShF: 1.78,
      rShO: -.12,
      rEl: .17,
      rHand: .13,
      lShF: 1.22,
      lShO: .24,
      lEl: 1.42,
      lHand: .55,
      spineF: .18,
      spineT: .28,
      headF: -.08
    });
    const flourish = F(idle, {
      lShF: 1.33,
      lShO: .50,
      lEl: .68,
      rShF: 1.62,
      rShO: .58,
      rEl: .44,
      spineF: .15,
      headF: .15
    });
    const pulse = Math.max(...this.goods.map(g => skillBeat(t, g.at - .045, .18, .37)));
    const load = Math.max(...this.goods.map(g => skillBeat(t, g.at - .26, .24, .21)));
    const finale = skillBeat(t, 4.92, .72, .90);
    present.rShO += .42 * load;
    present.spineT -= .31 * load;
    const follow = Math.max(...this.goods.map(b=>skillBeat(t,b.at+.09,.12,.22)));
    toss.rWf = -.39-.21*follow;
    toss.spineT += .16*follow;
    toss.rShO -= .19*follow;
    toss.rEl += .14*follow;
    toss.rShF += .33 * smooth((t - 3.20) / .44);
    flourish.lShF += .55 * finale;
    flourish.rShF += .37 * finale;
    const display = I(I(present, toss, pulse), flourish, finale);
    this.casterPose = I(idle, display, smooth(t / .64) * (1 - smooth((t - 5.15) / .72)));
    skillStance(this.casterPose, .12 * pulse - .078 * load, .097 * load + .035 * pulse, .19 * pulse - .13 * load);
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, o.char.id, this.goods);
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    d.casterRig.handWorld("r", this.v1);
    d.casterRig.handWorld("l", this.v2);
    for (let i = 0; i < this.goods.length; i++) {
      const b = this.goods[i],
        g = b.model,
        last = i === this.goods.length - 1;
      if (t < b.at) {
        // A continuous hand-off replaces the old one-frame teleport.
        const previous = this.goods[i - 1];
        const pass = previous ? smooth((t - previous.at - .22) / .32) : 1;
        b.pass=pass;
        const reveal = smooth((t - (previous?previous.at-.05:.21)) / .22);
        g.visible = reveal > 0;
        if (g.visible) {
          g.position.copy(this.v2).lerp(this.v1, pass);
          g.position.y += .145 + .105*Math.sin(Math.PI*pass);
          g.position.x+=dir*.055;
          g.rotation.set(.06, dir * .19, -dir*.11);
          g.scale.setScalar(reveal*.92);
        }
        continue;
      }
      if (!b.released) {
        b.released = true;
        b.from.copy(g.visible?g.position:this.v1);
        d.targetRig.chestWorld(b.to);
        b.to.y += i % 2 * .20 - .06;
        b.to.z += .14;
        d.audio.whoosh();
        d.fx.particles.emit(b.from, {
          count: 10,
          speed: 1.8,
          color: b.ribbon,
          life: .42,
          size: .035,
          gravity: 1.2,
          drag: 1.2
        });
      }
      const u = clamp((t - b.at) / b.flight);
      const bounceAge = t - b.at - b.flight;
      const gravity=[5.2,6,5.6,4.4][i];
      g.visible = bounceAge < .46;
      if (u < 1) {
        const arc = skillBallistic(b.from, b.to, b.flight, u, gravity);
        const zWave = Math.sin(Math.PI * u) * (i % 2 ? .28 : -.17);
        const vz = Math.PI * Math.cos(Math.PI * u) * (i % 2 ? .28 : -.17) / b.flight;
        b.vx = arc.vx; b.vy = arc.vy; b.vz = arc.vz + vz;
        b.speed = Math.hypot(b.vx, b.vy, b.vz);
        g.position.set(arc.x, arc.y, arc.z + zWave);
        const pitch = Math.atan2(arc.vy, Math.max(.4, Math.abs(arc.vx)));
        g.rotation.set(.06 + .16 * Math.sin(Math.PI * u), dir * (.19 + .42 * Math.sin(2 * Math.PI * u)), dir * (pitch * .28 * skillEase(u/.18) - .11 - u * (i === 0 ? Math.PI * 1.9 : .69)));
        g.scale.setScalar(.92 + smooth(u / .65) * (last ? .63 : .24));
      } else {
        if (!b.landed) {
          b.landed = true;
          b.rebound = {
            x: -dir * (1.15 + i * .26),
            y: 2.2 + i * .45,
            z: (i % 2 ? 1.15 : -.85)
          };
          d.fx.particles.emit(b.to, {
            count: last ? 55 : 21,
            speed: last ? 4.8 : 2.5,
            color: b.ribbon,
            life: last ? .80 : .55,
            size: .058,
            gravity: 3.0,
            drag: 1.2
          });
          d.fx.shockwave(b.to, b.ribbon, last ? .36 : .15, last ? 1.45 : .62, true);
          if (last && !this.hit) {
            this.hit = true;
            d.audio.thud();
            d.cam.shake(.23, .29);
            d.popup("AMBASSADOR KE SAMNE!", this.v3.set(o.x, 2.65, .41), "#ffe09e");
            this.landSuperHit(o.hp, dir, 3.0, 4.25);
          }
        }
        const hit = skillRicochet(b.to, b.rebound.x, b.rebound.y, b.rebound.z, bounceAge, 11.4, .09, .30, 1.9);
        g.position.set(hit.x, hit.y, hit.z);
        b.vx = hit.vx; b.vy = hit.vy; b.vz = hit.vz;
        b.speed = Math.hypot(hit.vx, hit.vy, hit.vz);
        const pitch = b.contactPitch ??= skillContactPitch(b,gravity);
        skillTumble(g,hit,bounceAge,dir,.06,.19,pitch*.28-.11-(i===0?Math.PI*1.9:.69),4.4+i*.7);
        g.scale.setScalar((last ? 1.55 : 1.16) * Math.max(.001, 1 - smooth((bounceAge - .30) / .16)));
      }
    }
    for (const b of this.goods) b.trail.sample(t, b.released && !b.landed && b.model.visible ? b.model.position : null);
    const mid = (s.x + o.x) / 2,
      span = Math.abs(s.x - o.x),
      intro = 1 - smooth(t / 1.1);
    d.cam.set(this.pos.set(mid - dir * (.26 + intro * .69), 2.13 + intro * .19, Math.max(4.65, span * .94 + 3.2) - intro * .27), this.look.set(mid - dir * intro * .34, 1.44, .15), 3, 44);
    if (t >= 6) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(o => o.dispose());
    mat.forEach(o => o.dispose());
  }
}

// Fictional, fully offline laptop and stylized Claude-inspired sunburst.
function AryanBurst(scale = 1) {
  const g = new x();
  g.name = "aryan-claude-sunburst";
  g.scale.setScalar(scale);
  const bright = new E({
    color: 0xe29371,
    emissive: 0xae492d,
    emissiveIntensity: .92,
    roughness: .58
  });
  const sand = new E({
    color: 0xffd4a8,
    emissive: 0xc46840,
    emissiveIntensity: .47,
    roughness: .60
  });
  const rays = [[.05, .31, .063], [.52, .25, .059], [1.02, .35, .065], [1.62, .36, .060], [2.14, .29, .064], [2.67, .34, .061], [3.14, .28, .064], [3.68, .34, .057], [4.21, .30, .063], [4.73, .37, .065], [5.27, .30, .061], [5.84, .32, .060]];
  const arms = rays.map(([a, len, w], i) => {
    const joint = new x();
    joint.rotation.z = a;
    g.add(joint);
    const mid = .063 + len * .5;
    HetavPart(joint, len, w, .057, i % 4 === 1 ? sand : bright, mid, 0, 0);
    HetavPart(joint, .043, w * .81, .052, bright, .063 + len, 0, 0).rotation.z = i % 2 ? .21 : -.21;
    return joint;
  });
  HetavPart(g, .17, .165, .068, bright).rotation.z = .31;
  return {
    g,
    arms
  };
}
function AryanLaptop() {
  const g = new x();
  g.name = "aryan-work-laptop";
  const shell = new E({
    color: 0x414962,
    roughness: .49,
    metalness: .32
  });
  const keycap = new E({
    color: 0x252232,
    roughness: .69
  });
  const active = new E({
    color: 0xffaa83,
    emissive: 0xbe4d24,
    emissiveIntensity: .83
  });
  const board = new E({
    color: 0x210e1b,
    roughness: .66
  });
  HetavPart(g, .48, .047, .297, shell, 0, 0, .058);
  const lid = new x();
  HetavPart(g,.43,.048,.032,shell,0,.046,-.083);
  lid.position.set(0, .079, -.083);
  g.add(lid);
  HetavPart(lid, .478, .275, .029, shell, 0, .131, 0);
  HetavPart(lid, .430, .231, .012, board, 0, .132, .021);
  for (let i = 0; i < 4; i++) HetavPart(lid, .126 - i * .021, .013, .010, i === 0 ? active : shell, -.088, .182 - i * .033, .030);
  const mark = AryanBurst(.20);
  mark.g.position.set(.119, .130, .035);
  lid.add(mark.g);
  const keys = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 7; col++) {
    const k = HetavPart(g, .041, .009, .022, keycap, (col - 3) * .052, .028, .004 + row * .040);
    keys.push(k);
  }
  HetavPart(g, .137, .007, .050, board, 0, .027, .169);
  return {
    g,
    lid,
    mark,
    keys,
    keycap,
    active
  };
}
class AryanClaudeMax extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "aryan-claude-max";
    this.laptop = AryanLaptop();
    this.root.add(this.laptop.g);
    this.mark = AryanBurst();
    this.trail = new SkillRibbon(this.root, 0xff9166, .11, .23);
    this.mark.g.visible = false;
    this.root.add(this.mark.g);
    this.ghosts = [AryanBurst(), AryanBurst()];
    for (const v of this.ghosts) {
      v.g.visible = false;
      this.root.add(v.g);
    }
    this.from = new O();
    this.to = new O();
    this.eye = new O();
    this.aim = new O();
    this.released = false;
    this.hit = false;
    this.typed = false;
    this.keyBeat = -1;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.42 && this.t < 3.75;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const clip = x => Math.max(0, Math.min(1, x)),
      ease = x => {
        const v = clip(x);
        return v * v * (3 - 2 * v);
      };
    const rest = V(t, s.char.id),
      tap = Math.sin(t * 31),
      tap2 = Math.sin(t * 29 + 1.5);
    const typing = t > .56 && t < 2.40;
    // Carry the keyboard at rib height, below the face on either side.
    const work = F(rest, {
      lShF: .82,
      lShO: .17,
      lEl: 1.17 + (typing ? .07 * tap : 0),
      lWf: .22,
      lHand: .49,
      rShF: .84,
      rShO: .18,
      rEl: 1.19 + (typing ? .11 * tap2 : 0),
      rWf: .24,
      rHand: .5,
      spineF: .13,
      headF: .27
    });
    const send = F(rest, {
      rShF: 1.60,
      rShO: .08,
      rEl: .45,
      rHand: .42,
      lShF: .71,
      lShO: .14,
      lEl: 1.18,
      lHand: .88,
      spineF: .10,
      spineT: .19,
      headF: -.06
    });
    const charge = skillBeat(t, 2.21, .92, .28);
    const cast = ease((t - 2.21) / .25) * (1 - ease((t - 3.51) / .82));
    const ready = ease(t / .52) * (1 - ease((t - 3.84) / .89));
    work.rShO += .12 * charge;
    work.rEl += .16 * charge;
    work.spineT -= .13 * charge;
    work.headF -= .09 * charge;
    send.rEl -= .31 * skillBeat(t, 2.48, .21, .35);
    send.rWr = -.49;
    send.rShF += .31 * skillBeat(t, 3.07, .59, .62);
    send.spineF += .13 * skillBeat(t, 2.51, .16, .47);
    this.casterPose = I(rest, I(work, send, cast), ready);
    skillStance(this.casterPose, .106 * cast - .079 * charge, .11 * charge + .037 * cast, .19 * cast - .13 * charge);
    const l = this.laptop;
    // Support the base with one palm. Give the hinge a crisp spring settle and kick back on launch.
    const carry=.49-.09*cast;
    const launchRecoil=skillSpring(t-2.48,26,9.5);
    l.g.position.set(s.x+dir*(carry-.036*launchRecoil),1.15-.09*charge-.17*cast-.016*Math.abs(launchRecoil),.13);
    l.g.rotation.set(-.04+.11*launchRecoil,-dir*(Math.PI/2+.25),0,"YXZ");
    l.g.scale.setScalar(Math.max(.001, ease(t / .43) * (1 - ease((t - 4.19) / .57))));
    l.g.visible = t < 4.76;
    const openSpring=skillSettle(t-.17,15,6.8);
    const closeEase=1-ease((t-4.02)/.47);
    l.lid.rotation.x = Math.PI/2-(Math.PI/2+.22)*openSpring*closeEase-.09*launchRecoil;
    l.mark.g.rotation.z = t * .32 + 3.4 * ease((t - 1.32) / 1.16);
    l.mark.g.scale.setScalar(.19 + .13 * charge + (typing ? Math.max(0, tap) * .027 : 0));
    const beat = Math.floor((t - .56) * 7);
    if (typing && beat !== this.keyBeat) {
      this.typed = true;
      this.keyBeat = beat;
    }
    this.press=typing?Math.pow(Math.sin(Math.PI*(t-.56)*7),2)*(1+.18*skillSpring((t-.56)*7-beat,18,6)):0;
    const keyAt=n=>7*(1+n%2)+[3,4,3,2,3,2][n%6];
    this.keyIndex=keyAt(Math.max(0,beat));
    const phase=(t-.56)*7-beat;
    this.neighborKey=keyAt(Math.max(0,beat+(phase<.5?-1:1)));
    this.keyTravel=.5*ease(Math.abs(phase-.5)*2);
    for (let i=0;i<l.keys.length;i++) {
      const depth=i===this.keyIndex?this.press:0;
      l.keys[i].material=depth>.45?l.active:l.keycap;
      l.keys[i].position.y=.028-.004*depth;
    }
    if (!this.hit) {
      this.settleTarget(dt);
      const shield = skillBeat(t, 3.68, .67, .17);
      this.targetPose = skillStance(F(Kl(t, o.char.id), {
        headF: -.17 - .21 * cast, spineT: -.12 - .25 * shield,
        lShF: .8 + .86 * shield, rShF: .9 + .57 * shield
      }), -.074 * shield, .065 * shield, -.11 * shield);
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    if (t >= 2.48 && !this.released) {
      this.released = true;
      l.mark.g.getWorldPosition(this.from);
      d.targetRig.chestWorld(this.to);
      this.to.y += .08;
      this.to.z += .17;
      d.audio.whoosh();
      d.fx.particles.emit(this.from, {
        count: 18,
        speed: 1.8,
        color: 0xe59770,
        life: .46,
        size: .041,
        gravity: .55,
        drag: 1.3
      });
    }
    if (this.released) {
      const show = (v, lag, shrink) => {
        const raw = (t - 2.48 - lag) / 1.27,
          u = clip(raw),
          p = ease(u);
        v.g.visible = raw >= 0 && raw < 1;
        if (!v.g.visible) return;
        const arc = skillBallistic(this.from, this.to, 1.27, p, 3.2);
        const orbit = lag ? (lag > .15 ? -1 : 1) * Math.sin(Math.PI * u) * .34 : 0;
        v.g.position.set(arc.x, arc.y + orbit * Math.sin(u * 8), arc.z + Math.sin(Math.PI * u) * .22 + orbit * Math.cos(u * 8));
        const tilt = Math.atan2(arc.vy, Math.max(.4, Math.abs(arc.vx))) * .22;
        v.g.rotation.set(.13 * Math.sin(p * 7) + tilt, dir * .35 * Math.sin(p * 7), dir * (u * 2.4 + 4.4 * u * u + lag));
        v.g.scale.setScalar((.20 + .84 * ease(u / .39)) * shrink * (1 - .61 * ease((u - .88) / .12)));
        v.arms.forEach((a, i) => a.scale.x = .90 + .20 * Math.sin(t * 11 + i * .65) + .41 * skillBeat(u, .81, .32, .17));
      };
      show(this.mark, 0, 1.04);
      this.ghosts.forEach((v, i) => show(v, .10 + i * .12, .61 - i * .19));
    }
    this.trail.sample(t, this.mark.g.visible ? this.mark.g.position : null);
    if (!this.hit && t >= 3.75) {
      this.hit = true;
      d.audio.thud();
      d.cam.shake(.19, .23);
      for (const color of [0xfab486, 0xe9936a]) d.fx.particles.emit(this.to, {
        count: 19,
        speed: 4,
        color,
        life: .59,
        size: .056,
        gravity: 2.1,
        drag: 1.3
      });
      d.fx.shockwave(this.to, 0xe89d78, .36, 1.28, true);
      d.popup("MERE PAAS CLAUDE PRO MAX HAI!", this.v3.set(o.x, 2.68, .4), "#ffbf9b");
      this.landSuperHit(o.hp, dir, 3, 4.15);
    }
    const mid = (s.x + o.x) / 2,
      span = Math.abs(o.x - s.x),
      zoom = 1 - ease((t - 1.90) / .88);
    const focus=mid+(s.x+dir*.26-mid)*zoom;
    d.cam.set(this.eye.set(focus-dir*(.25+1.36*zoom),2.27,2.85+(1-zoom)*Math.max(1.7,span*.94)),this.aim.set(focus,1.32,.10),6,43);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    mat.add(this.laptop.active);
    mat.add(this.laptop.keycap);
    geo.forEach(o => o.dispose());
    mat.forEach(o => o.dispose());
  }
}

// Fictional off-network phone call and in-arena comic text.
function TusharCallPhone() {
  const g = new x();
  g.name = "tushar-call-phone";
  const dark = new E({
    color: 0x27223a,
    roughness: .48,
    metalness: .24
  });
  const edge = new E({
    color: 0x7050bf,
    roughness: .55
  });
  const screen = new E({
    color: 0x233065,
    emissive: 0x231858,
    emissiveIntensity: .54
  });
  const led = new E({
    color: 0x95fbbb,
    emissive: 0x3be99a,
    emissiveIntensity: .90
  });
  HetavPart(g, .105, .199, .030, dark);
  HetavPart(g,.109,.203,.009,edge,0,0,-.018);
  HetavPart(g,.044,.055,.006,dark,.026,.065,-.025);
  for(const y of [.054,.076])HetavPart(g,.014,.014,.005,screen,.027,y,-.031);
  HetavPart(g, .093, .183, .013, edge, 0, 0, .015);
  HetavPart(g, .083, .164, .009, screen, 0, 0, .024);
  HetavPart(g, .054, .014, .006, led, 0, .037, .031);
  for (let j = 0; j < 3; j++) HetavPart(g, .008, .017 + j * .010, .008, led, (j - 1) * .014, -.032, .031);
  return {
    g,
    led
  };
}
function TusharWord(palette) {
  const g = new x();
  g.name = "tushar-joshua-word";
  if (typeof document !== "undefined") {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 360;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.save();
      ctx.translate(512, 190);
      ctx.transform(1, -.065, -.14, 1, 0, 0);
      const color = ctx.createLinearGradient(0, -105, 0, 90);
      color.addColorStop(0, "#fff3d6");
      color.addColorStop(.50, palette[0]);
      color.addColorStop(1, palette[1]);
      ctx.font = "900 213px Impact, 'Arial Black', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#201438";
      ctx.lineWidth = 45;
      ctx.strokeText("JOSHUA!", 0, 16, 870);
      ctx.strokeStyle = palette[1];
      ctx.lineWidth = 29;
      ctx.strokeText("JOSHUA!", 0, -2, 870);
      ctx.strokeStyle = "#211239";
      ctx.lineWidth = 16;
      ctx.strokeText("JOSHUA!", 0, -4, 870);
      ctx.fillStyle = color;
      ctx.fillText("JOSHUA!", 0, -4, 870);
      ctx.restore();
      const texture = new fe(c);
      texture.colorSpace = Le;
      const mat = new E({
        map: texture,
        emissiveMap: texture,
        emissive: 0x573168,
        emissiveIntensity: .42,
        transparent: true,
        alphaTest: .12,
        depthWrite: false,
        roughness: .65
      });
      HetavPart(g, 1.40, .49, .007, mat).castShadow = false;
    }
  }
  return g;
}
class TusharJoshuaAttack extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "tushar-joshua-attack";
    this.phone = TusharCallPhone();
    this.root.add(this.phone.g);
    this.rings = [0xa383ff, 0x9bfbea, 0xffd079].map((color, i) => {
      const m = new E({
        color,
        emissive: color,
        emissiveIntensity: .45,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const g = new C(new pe(.14, .013, 6, 26), m);
      g.visible = false;
      this.root.add(g);
      return {
        g,
        m,
        i
      };
    });
    this.words = [["#a9fff1", "#5da9ff"], ["#ffe899", "#f18cff"]].map((palette, i) => {
      const g = TusharWord(palette);
      g.visible = false;
      this.root.add(g);
      return {
        g,
        at: [1.64, 2.59][i],
        flight: [1.00, 1.17][i],
        from: new O(),
        to: new O(),
        released: false,
        landed: false
      };
    });
    this.head = new O();
    this.camera = new O();
    this.look = new O();
    this.hit = false;
    this.calling = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.41 && this.t < 3.76;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const clamp = x => Math.max(0, Math.min(1, x)),
      ease = x => {
        const y = clamp(x);
        return y * y * (3 - 2 * y);
      };
    const idle = V(t, s.char.id),
      talk = Math.sin(t * 14);
    const call = F(idle, {
      rShF: 1.41,
      rShO: -.02,
      rShT: -.72,
      rEl: 2.23,
      rHand: .67,
      rWf: -.48,
      lShF: .62,
      lShO: .24,
      lEl: 1.58,
      lHand: .55,
      headS: -.12,
      headT: .26,
      headF: -.05,
      spineF: .075
    });
    const shout = F(call, {
      lShF: 1.53,
      lShO: -.13,
      lEl: .36,
      lHand: .22,
      spineT: .30,
      spineF: .17,
      headF: -.10
    });
    const first = skillBeat(t, 1.61, .20, .41);
    const second = skillBeat(t, 2.56, .22, .67);
    const inhale = skillBeat(t, 1.35, .46, .26) + skillBeat(t, 2.29, .28, .27);
    const recoil = skillSpring(t - 1.64, 24, 9.5) + 1.25 * skillSpring(t - 2.59, 22, 8.5);
    const pulse = first + second;
    const liveCall = I(call, shout, pulse);
    liveCall.spineF += .13 * second - .24 * inhale - .07 * recoil;
    liveCall.headS -= .19 * inhale;
    liveCall.lShO += .56 * second + .25 * inhale;
    liveCall.lShF += .35 * second;
    liveCall.lWr = .52 * pulse;
    liveCall.rShF += talk * .045 + .035 * recoil;
    liveCall.headF += talk * .031 - .06 * recoil;
    this.calling = t >= .46 && t < 3.62;
    this.casterPose = I(idle, liveCall, ease(t / .58) * (1 - ease((t - 3.66) / 1.03)));
    skillStance(this.casterPose, .09 * first + .137 * second - .07 * inhale - .03 * recoil,
      .07 * inhale + .044 * pulse, .14 * pulse - .10 * inhale);
    d.casterRig.handWorld("r", this.v1);
    if (d.casterRig.headWorld) d.casterRig.headWorld(this.head);else this.head.copy(this.v1).add(new O(-dir * .08, .19, 0));
    const phone = this.phone.g;
    phone.position.copy(this.v1);
    phone.position.x += .011 * recoil;
    phone.position.y += .048;
    phone.position.z += dir * .025;
    phone.rotation.set(-.09 + .08 * recoil, dir * .24, -dir * (.26 - .12 * ease(t / .63) - .07 * recoil));
    phone.visible = t < 4.34;
    phone.scale.setScalar(Math.max(.001, ease(t / .26) * (1 - ease((t - 3.88) / .46))));
    this.phone.led.emissiveIntensity = this.calling ? .67 + Math.abs(talk) * .72 : .38;
    for (const r of this.rings) {
      // The phone rings become pressure waves on each shout.
      const voice = t >= 1.64;
      const age = t - (t >= 2.59 ? 2.59 : 1.64) - r.i * .095;
      const u = voice ? clamp(age / .79) : ((t - .46 + r.i * .24) % 1.05) / 1.05;
      r.g.visible = this.calling && (!voice || age > 0 && u < 1);
      r.g.position.copy(voice ? this.head : phone.position);
      r.g.position.x += voice ? dir * (.13 + u * .68) : 0;
      r.g.position.y += voice ? -.06 : .10;
      r.g.position.z += .06;
      r.g.rotation.y = voice ? dir * 1.08 : 0;
      r.g.scale.setScalar(voice ? .62 + u * 4.65 : .75 + u * 1.56);
      r.m.opacity = voice ? .71 * Math.sin(Math.PI * u) : (1 - u) * .47;
    }
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, o.char.id, this.words);
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    for (let i = 0; i < this.words.length; i++) {
      const b = this.words[i],
        last = i === 1;
      if (t < b.at) continue;
      if (!b.released) {
        b.released = true;
        b.from.copy(this.head);
        b.from.x += dir * .16;
        b.from.z += .20;
        b.from.y -= .07;
        d.targetRig.chestWorld(b.to);
        b.to.y += i * .11;
        b.to.z += .21;
        d.audio.whoosh();
        d.fx.particles.emit(b.from, {
          count: 11,
          speed: 1.4,
          color: i ? 0xfbd085 : 0x98f5eb,
          life: .33,
          size: .044,
          gravity: 1.1,
          drag: 1.1
        });
      }
      const u = clamp((t - b.at) / b.flight),
        age = t - b.at - b.flight,
        g = b.g;
      g.visible = age < .28;
      if (u < 1) {
        const arc = skillBallistic(b.from, b.to, b.flight, u, 3.2 + i * .4);
        g.position.set(arc.x, arc.y, arc.z + Math.sin(Math.PI * u) * (.23 + i * .08));
        const tilt = Math.atan2(arc.vy, Math.max(.4, Math.abs(arc.vx))) * .22;
        g.rotation.set(.03, dir * .14 * Math.sin(u * 6), dir * (tilt - .14 * u) + Math.sin(t * 11) * .03);
        const speedPop = Math.min(.24, Math.abs(arc.vy) * .05);
        const size = (.16 + skillSettle(u * 4.5, 14, 6) * (.74 + i * .18));
        g.scale.set(size * (1 + speedPop), size * (1 - speedPop * .5 + .16 * skillBeat(u, .26, .15, .28)), size);
      } else {
        if (!b.landed) {
          b.landed = true;
          const color = i ? 0xffd393 : 0x89f8e9;
          d.fx.particles.emit(b.to, {
            count: i ? 38 : 17,
            speed: i ? 4.2 : 2.4,
            color,
            life: .53,
            size: .058,
            gravity: 2.6,
            drag: 1.4
          });
          d.fx.shockwave(b.to, color, last ? .32 : .17, last ? 1.35 : .72, true);
          if (last && !this.hit) {
            this.hit = true;
            d.audio.thud();
            d.cam.shake(.2, .25);
            d.popup("JOSHUA ATTACK!", this.v3.set(o.x, 2.68, .4), "#ffeead");
            this.landSuperHit(o.hp, dir, 3, 4.15);
          }
        }
        const hit = skillRicochet(b.to, -dir * .75, 1.35, .65, age, 9.5, .22, .25, 2.8);
        g.position.set(hit.x, hit.y, hit.z);
        g.rotation.set(age * 2.2, dir * .3 * age, -dir * age * 1.9);
        const fade = Math.max(.001, 1 - ease(age / .28));
        g.scale.set((.9 + i * .18) * (1 + .28 * age), (.9 + i * .18) * fade, (.9 + i * .18) * fade);
      }
    }
    const mid = (s.x + o.x) / 2,
      span = Math.abs(s.x - o.x),
      focus = 1 - ease((t - .97) / 1.31);
    const center=mid+(s.x+dir*.19-mid)*focus;
    d.cam.set(this.camera.set(center+dir*(.84*focus-.2),2.11-.28*focus,2.61+(1-focus)*Math.max(2.03,span*.97)),this.look.set(center,1.46,.16),6,44);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set(),
      tex = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(g => g.dispose());
    mat.forEach(m => {
      if (m.map) tex.add(m.map);
      m.dispose();
    });
    tex.forEach(v => v.dispose());
  }
}

// Fictional arcade VFX. The panels draw decorative text only.
const DWAYNE_BARK = "Poori duniya ko hack kar dunga!";
const DWAYNE_VOICE = "/assets/dwayne-hack-line.mp3";
function DwaynePanel(title, rows, scale = 1) {
  const group = new x();
  group.name = "dwayne-terminal-panel";
  const edge = new E({
    color: 0x3ad78d,
    emissive: 0x135d42,
    emissiveIntensity: .65,
    roughness: .58
  });
  const back = new E({
    color: 0x091b19,
    transparent: true,
    opacity: .92,
    roughness: .8
  });
  HetavPart(group, .95, .55, .038, back);
  HetavPart(group, .95, .018, .049, edge, 0, .268, 0);
  HetavPart(group, .95, .018, .049, edge, 0, -.268, 0);
  for (const side of [-1, 1]) HetavPart(group, .017, .55, .041, edge, side * .466, 0, 0);
  if (typeof document !== "undefined") {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 440;
    const q = c.getContext("2d");
    if (q) {
      q.fillStyle = "#0c221f";
      q.fillRect(0, 0, 768, 440);
      q.fillStyle = "#15483a";
      q.fillRect(0, 0, 768, 88);
      q.font = "bold 44px Consolas, monospace";
      q.fillStyle = "#d9ffe7";
      q.fillText(title, 25, 60, 680);
      q.fillStyle = "#69ffb3";
      q.fillRect(702, 37, 33, 10);
      q.font = "bold 34px Consolas, monospace";
      q.fillStyle = "#91efbb";
      rows.forEach((line, i) => q.fillText(line, 26, 153 + i * 65, 718));
      q.fillStyle = "#2bbd79";
      q.fillRect(24, 391, 707, 8);
      const tex = new fe(c);
      tex.colorSpace = Le;
      const mat = new E({
        map: tex,
        emissiveMap: tex,
        emissive: 0x206146,
        emissiveIntensity: .65,
        roughness: .7
      });
      HetavPart(group, .920, .519, .006, mat, 0, 0, .026);
    }
  }
  group.scale.setScalar(scale);
  return group;
}
class DwayneHackAttack extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "dwayne-hack-attack";
    this.console = DwaynePanel("DWAYNE // TERMINAL", ["> ARCADE MODE", "[ READY ]", "0010 1011 0101"]);
    this.console.visible = false;
    this.root.add(this.console);
    const bar = new E({
      color: 0x76ffae,
      emissive: 0x247450,
      emissiveIntensity: .56,
      roughness: .64
    });
    this.cursor = HetavPart(this.console, .051, .020, .012, bar, .332, -.187, .035);
    this.packets = [["01 // PULSE", ["0101 1010", "// GLITCH WAVE", "[ FICTIONAL FX ]"], 1.60, .85], ["02 // PULSE", ["1001 0011", "// SIGNAL SPIKE", "[ FICTIONAL FX ]"], 2.22, .90], ["03 // OVERLOAD", ["1111 0000", "// FINAL BURST", "[ ROUND EFFECT ]"], 2.94, 1.03]].map(([title, rows, at, flight]) => {
      const node = DwaynePanel(title, rows, .69);
      node.visible = false;
      this.root.add(node);
      return {
        node,
        at,
        flight,
        from: new O(),
        to: new O(),
        sent: false,
        done: false
      };
    });
    this.fragments = Array.from({
      length: 9
    }, (_, i) => {
      const m = HetavPart(this.root, .072 + i % 3 * .019, .16 + i % 4 * .051, .024, bar);
      m.visible = false;
      return m;
    });
    this.eye = new O();
    this.aim = new O();
    this.focus = new O();
    this.hit = false;
    this.spoke = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.63 && this.t < 3.97;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    const cap = k => Math.max(0, Math.min(1, k)),
      ease = k => {
        const a = cap(k);
        return a * a * (3 - 2 * a);
      };
    if (!this.spoke && t >= .20) {
      this.spoke = true;
      d.audio.playClip(DWAYNE_VOICE, 1.0);
      d.speech?.("caster", DWAYNE_BARK);
    }
    const idle = V(t, s.char.id),
      swing = t >= .52 && t < 2.57 ? .09 * Math.sin(t * 32) : 0;
    const type = F(idle, {
      lShF: 1.14,
      lShO: .17,
      lEl: 1.42 + swing,
      lWf: .18,
      lHand: .46,
      rShF: 1.16,
      rShO: .17,
      rEl: 1.44 - swing,
      rWf: .18,
      rHand: .44,
      headF: .19,
      spineF: .15
    });
    const swipe = F(idle, {
      lShF: 1.35,
      lShO: .18,
      lEl: 1.36,
      lHand: .57,
      rShF: 1.72,
      rShO: -.28,
      rEl: .22,
      rHand: .19,
      spineT: .37,
      spineF: .15,
      headF: .02
    });
    const accent = Math.max(0, ...this.packets.map(b => ease(1 - Math.abs(t - b.at) / .25)));
    this.casterPose = t < .62 ? I(idle, type, ease(t / .61)) : t < 3.52 ? I(type, swipe, accent) : I(swipe, idle, ease((t - 3.52) / 1.24));
    d.casterRig.handWorld("r", this.v1);
    d.casterRig.handWorld("l", this.v2);
    const main = this.console;
    main.position.copy(this.v1).lerp(this.v2, .55);
    main.position.y += .21;
    main.position.z += .21;
    main.rotation.set(-.19, dir * .25, dir * .055 * Math.sin(t * 4));
    main.scale.setScalar(Math.max(.001, ease((t - .29) / .42) * (1 - ease((t - 3.25) / .39))));
    main.visible = t > .29 && t < 3.65;
    this.cursor.visible = Math.floor(t * 8) % 2 === 0;
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = F(Kl(t, o.char.id), {
        headF: -.16,
        spineT: -.11
      });
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    for (let i = 0; i < this.packets.length; i++) {
      const b = this.packets[i],
        last = i === 2;
      if (t < b.at) continue;
      if (!b.sent) {
        b.sent = true;
        b.from.copy(main.position);
        b.from.x += dir * .15;
        b.from.z += .05;
        d.targetRig.chestWorld(b.to);
        b.to.y += (i - 1) * .16;
        b.to.z += .20;
        d.audio.whoosh();
      }
      const u = cap((t - b.at) / b.flight),
        x = ease(u),
        n = b.node;
      n.visible = u < 1;
      if (n.visible) {
        n.position.copy(b.from).lerp(b.to, x);
        n.position.y += Math.sin(Math.PI * x) * (.25 + i * .12);
        n.position.z += Math.sin(Math.PI * x) * .17;
        n.rotation.set(-.12 + .09 * Math.sin(t * 12 + i), dir * .31 * Math.sin(u * 5), dir * (.21 - i * .16) * (1 - u));
        n.scale.setScalar(.50 + ease(x / .55) * (.37 + i * .18));
      } else if (!b.done) {
        b.done = true;
        this.focus.copy(b.to);
        d.fx.particles.emit(b.to, {
          count: last ? 38 : 15,
          speed: last ? 4.1 : 2.1,
          color: last ? 0xb5ff91 : 0x66f6b1,
          life: .50,
          size: .049,
          gravity: 2.6,
          drag: 1.3
        });
        if (last && !this.hit) {
          this.hit = true;
          d.audio.thud();
          d.cam.shake(.19, .23);
          d.fx.shockwave(b.to, 0x71efa6, .35, 1.25, true);
          d.popup("HACK ATTACK!", this.v3.set(o.x, 2.65, .42), "#afffc3");
          this.landSuperHit(o.hp, dir, 3, 4.15);
        }
      }
    }
    const scatter = ease((t - 3.97) / .64);
    this.fragments.forEach((v, i) => {
      v.visible = this.hit && t < 4.62;
      if (!v.visible) return;
      const angle = i * 2.4;
      v.position.copy(this.focus);
      v.position.x += Math.cos(angle) * scatter * (.62 + i * .06);
      v.position.y += Math.sin(angle) * scatter * (.66 + i * .053);
      v.position.z += .14 + scatter * .31;
      v.rotation.z = angle + scatter * 2.3;
      v.scale.setScalar(Math.max(.005, 1 - scatter));
    });
    const middle = (s.x + o.x) / 2,
      span = Math.abs(s.x - o.x),
      zoom = 1 - ease((t - 1.0) / 1.40);
    d.cam.set(this.eye.set(middle - dir * (.25 + zoom * .49), 2.18 + zoom * .14, Math.max(4.6, span * .94 + 3.25) - zoom * .33), this.aim.set(middle - dir * zoom * .38, 1.43, .17), 3, 43);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    const geo = new Set(),
      mat = new Set(),
      tex = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(g => g.dispose());
    mat.forEach(m => {
      if (m.map) tex.add(m.map);
      m.dispose();
    });
    tex.forEach(v => v.dispose());
  }
}

// Dhruv's original concert-style singing super, timed with its local audio cue.
const DHRUV_SCORE = "/assets/dhruv-finale.mp3";
function DhruvMic() {
  const g = new x();
  g.name = "dhruv-stage-mic";
  const handle = new E({
    color: 0x332445,
    roughness: .53,
    metalness: .32
  });
  const grille = new E({
    color: 0xb8a9ce,
    roughness: .48,
    metalness: .38
  });
  const accent = new E({
    color: 0xe9aa5d,
    emissive: 0x96552a,
    emissiveIntensity: .43
  });
  const stem = new C(new D(.021, .018, .139, 12), handle);
  g.add(stem);
  const capsule = new C(new D(.032, .037, .056, 16), grille);
  capsule.position.y = .082;
  g.add(capsule);
  const dome = new C(new pe(.022, .011, 7, 17), grille);
  dome.rotation.x = -Math.PI / 2;
  dome.position.y = .111;
  g.add(dome);
  const trim = new C(new D(.028, .023, .014, 12), accent);
  trim.position.y = .052;
  g.add(trim);
  HetavPart(g, .013, .024, .007, accent, 0, -.021, .021);
  return g;
}
function DhruvNote(color) {
  const g = new x();
  const m = new E({
    color,
    emissive: color,
    emissiveIntensity: .37,
    roughness: .67
  });
  const o = new C(new ge(.063, 18), m);
  o.position.set(-.031, -.076, 0);
  o.scale.y = .71;
  g.add(o);
  HetavPart(g, .024, .19, .026, m, .019, -.008, 0);
  HetavPart(g, .085, .026, .027, m, .051, .084, 0).rotation.z = -.28;
  return g;
}
function DhruvWave(color, strength) {
  const g = new x();
  g.name = "dhruv-vocal-wave";
  const m = new E({
    color,
    emissive: color,
    emissiveIntensity: .38,
    transparent: true,
    opacity: .83,
    roughness: .55,
    depthWrite: false
  });
  const rim = new C(new pe(.36, .018, 7, 38), m);
  g.add(rim);
  const thin = m.clone();
  thin.opacity = .5;
  const inside = new C(new pe(.284, .009, 6, 32), thin);
  g.add(inside);
  const note = DhruvNote(color);
  g.add(note);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    HetavPart(g, i % 2 ? .047 : .075, .014, .015, m, Math.cos(a) * .43, Math.sin(a) * .43, 0).rotation.z = a;
  }
  return {
    g,
    m,
    thin,
    note,
    strength
  };
}
class DhruvEncore extends ou {
  constructor(d) {
    super(d);
    this.root = new x();
    this.root.name = "dhruv-encore";
    this.mic = DhruvMic();
    this.micUp = new O(0, 1, 0);
    this.micAim = new O();
    this.root.add(this.mic);
    this.floor = new x();
    this.floor.name = "dhruv-concert-floor";
    this.root.add(this.floor);
    this.floorRings = [0x815def, 0xfbb361, 0xa984ff].map((color, i) => {
      const mat = new E({
        color,
        emissive: color,
        emissiveIntensity: .28,
        transparent: true,
        opacity: .0,
        depthWrite: false
      });
      const rim = new C(new pe(.66 + i * .21, .012, 5, 44), mat);
      rim.rotation.x = -Math.PI / 2;
      this.floor.add(rim);
      return {
        rim,
        mat
      };
    });
    this.equalizer = new x();
    this.root.add(this.equalizer);
    this.bars = Array.from({
      length: 13
    }, (_, i) => {
      const color = i % 4 === 0 ? 0xffbc77 : 0x9e7dff,
        m = new E({
          color,
          emissive: color,
          emissiveIntensity: .28,
          transparent: true,
          opacity: .0,
          depthWrite: false
        });
      const g = HetavPart(this.equalizer, .040, .18, .033, m, (i - 6) * .145, 0, 0);
      g.castShadow = false;
      return {
        g,
        m
      };
    });
    const specs = [[0x9e7dff, 1.13, 1.02, .78], [0xd58cff, 1.87, 1.05, .99], [0xf6ad74, 2.74, 1.17, 1.42]];
    this.waves = specs.map(([color, at, flight, strength]) => {
      const wave = DhruvWave(color, strength);
      wave.g.visible = false;
      this.root.add(wave.g);
      return {
        ...wave,
        color,
        at,
        flight,
        from: new O(),
        to: new O(),
        launched: false,
        landed: false
      };
    });
    this.notes = Array.from({
      length: 6
    }, (_, i) => {
      const v = DhruvNote(i % 2 ? 0xffc38b : 0xa489ff);
      v.visible = false;
      this.root.add(v);
      return v;
    });
    this.pos = new O();
    this.look = new O();
    this.head = new O();
    this.score = false;
    this.hit = false;
    d.scene.add(this.root);
  }
  parryOpen() {
    return this.t >= 3.58 && this.t < 3.91;
  }
  step(dt) {
    const t = this.t = Math.min(5, this.t + dt + 1e-10),
      d = this.d,
      s = d.caster,
      o = d.target,
      dir = s.facing || 1;
    if (this.parried) {
      this.parryBurst();
      this.done = true;
      return;
    }
    if (!this.score) {
      this.score = true;
      d.audio.playClip(DHRUV_SCORE, 1);
    }
    const cap = v => Math.max(0, Math.min(1, v)),
      ease = v => {
        const p = cap(v);
        return p * p * (3 - 2 * p);
      };
    const idle = V(t, s.char.id),
      crescendo = ease((t - 2.77) / .89),
      lift = ease(t / .54),
      fall = ease((t - 4.07) / .86);
    const singing = F(idle, {
      rShF: 1.14,
      rShO: -.24,
      rShT: -.82,
      rEl: 1.64,
      rHand: .32,
      rWf: -.37,
      lShF: .81 + .62 * crescendo,
      lShO: .46,
      lEl: 1.46 - .92 * crescendo,
      lHand: .23,
      spineF: .11 - .15 * crescendo,
      spineT: .16 * Math.sin(t * 3.1),
      headF: .07 - .23 * crescendo,
      headT: .20,
      headS: -.09 + .027 * Math.sin(t * 12)
    });
    const sway = Math.sin((t - .35) * Math.PI * 2.5);
    const sing = lift * (1 - fall);
    const accent = Math.max(...this.waves.map(b => skillBeat(t, b.at, .21, .40)));
    const high = skillBeat(t, 3.79, .94, .59);
    singing.lShF += .47 * accent + .72 * high;
    singing.lShO += .26 * sway + .31 * high;
    singing.lWr = -.38 * accent;
    singing.headF -= .15 * high;
    singing.spineS = .13 * sway;
    singing.spineF += .13 * accent - .14 * high;
    this.casterPose = I(idle, singing, sing);
    skillStance(this.casterPose, sing * (.071 * sway - .075 * high),
      sing * (.038 * (1 - sway) + .043 * accent), .14 * sway * sing);
    d.casterRig.handWorld("r", this.v1);
    if (d.casterRig.headWorld) d.casterRig.headWorld(this.head);else this.head.copy(this.v1).add(new O(-dir * .07, .14, 0));
    // Anchor the grip to the hand, steering the grille toward the mouth
    // through the singer's head tilts and side-to-side weight transfers.
    this.mic.position.copy(this.v1);
    this.micAim.copy(this.head);
    this.micAim.x += dir * .115;
    this.micAim.y -= .045;
    this.micAim.sub(this.mic.position).normalize();
    this.mic.quaternion.setFromUnitVectors(this.micUp, this.micAim);
    this.mic.scale.setScalar(Math.max(.001, 1.32 * ease(t / .23) * (1 - ease((t - 4.46) / .44))));
    this.mic.visible = t < 4.90;
    const show = ease(t / .63) * (1 - ease((t - 4.34) / .56));
    this.floor.position.set(s.x, .022, .06);
    this.floorRings.forEach(({
      rim,
      mat
    }, i) => {
      mat.opacity = show * (.31 + .13 * Math.sin(t * 9 - i * .78) + .21 * accent);
      rim.scale.setScalar(1 + .08 * Math.sin(t * 6 + i) + crescendo * .24 + .19 * accent);
    });
    const center = (s.x + o.x) * .5;
    this.equalizer.position.set(center, .40, -.74);
    this.barLevels ??= new Float32Array(this.bars.length).fill(.54);
    this.barVel ??= new Float32Array(this.bars.length);
    this.bars.forEach(({
      g,
      m
    }, i) => {
      const targetH = .48 + Math.abs(Math.sin(t * (7 + i % 3) + i * .68)) * (1.35 + crescendo * 1.04 + accent * .98);
      if (targetH > this.barLevels[i]) {
        // Fast attack upward on audio peaks, smooth gravity decay downward.
        this.barLevels[i] += (targetH - this.barLevels[i]) * Math.min(1, dt * 18);
        this.barVel[i] = 0;
      } else {
        this.barVel[i] += dt * 7.8;
        this.barLevels[i] = Math.max(targetH, this.barLevels[i] - this.barVel[i] * dt);
      }
      const h = this.barLevels[i];
      g.scale.y = h;
      g.position.y = h * .087;
      m.opacity = show * (.40 + crescendo * .19);
    });
    this.notes.forEach((n, i) => {
      const p = (t * .57 + i / 6) % 1;
      const drift = ease((t - .47) / .34) * (1 - ease((t - 4.02) / .45));
      n.visible = drift > 0;
      const swirl = p * 7.2 + i * 1.3;
      const radius = .16 + .24 * p + .14 * accent;
      n.position.set(s.x + dir * (.14 + p * .82 + .34 * high) + Math.cos(swirl) * radius,
        1.25 + p * 1.28 + .16 * accent + .06 * Math.sin(swirl * 2), .25 + Math.sin(swirl) * radius * .72);
      n.rotation.z = Math.sin(swirl) * .35;
      n.scale.setScalar(drift * Math.sin(Math.PI * p) * (.74 + .24 * accent));
    });
    if (!this.hit) {
      this.settleTarget(dt);
      this.targetPose = skillBrace(t, o.char.id, this.waves);
    } else {
      this.targetPose = null;
      if (o.state !== "frozen") o.update(et(), s.x);
    }
    for (let i = 0; i < this.waves.length; i++) {
      const b = this.waves[i],
        last = i === 2;
      if (t < b.at) continue;
      if (!b.launched) {
        b.launched = true;
        b.from.copy(this.head);
        b.from.x += dir * .15;
        b.from.y -= .14;
        b.from.z += .18;
        d.targetRig.chestWorld(b.to);
        b.to.y += (i - 1) * .13;
        b.to.z += .18;
      }
      const u = cap((t - b.at) / b.flight),
        age = t - b.at - b.flight,
        p = ease(u);
      b.g.visible = age < .34;
      if (u < 1) {
        const arc = skillBallistic(b.from, b.to, b.flight, p, 3.0 + i * .5);
        b.g.position.set(arc.x, arc.y, arc.z + Math.sin(Math.PI * p) * .20);
        b.g.rotation.set(.1 * Math.sin(t * 5), dir * (.45 + .41 * p), dir * (.10 + .26 * p + i * .20));
        b.g.scale.setScalar((.56 + 1.3 * ease(p / .62)) * b.strength);
        b.m.opacity = .84 * (1 - .25 * p);
        b.thin.opacity = .53 * (1 - .30 * p);
        b.note.rotation.z = dir * .47 * Math.sin(t * 4);
      } else {
        if (!b.landed) {
          b.landed = true;
          d.fx.particles.emit(b.to, {
            count: last ? 38 : 13,
            speed: last ? 4 : 1.8,
            color: b.color,
            life: .55,
            size: .052,
            gravity: 1.8,
            drag: 1.4
          });
          d.fx.shockwave(b.to, b.color, last ? .31 : .15, last ? 1.47 : .67, true);
          if (last && !this.hit) {
            this.hit = true;
            d.audio.thud();
            d.cam.shake(.20, .25);
            d.popup("HIGH NOTE ENCORE!", this.v3.set(o.x, 2.65, .42), "#ffd098");
            this.landSuperHit(o.hp, dir, 3.0, 4.22);
          }
        }
        const expand = ease(age / .34);
        b.g.position.copy(b.to);
        b.g.scale.setScalar(b.strength * (1.86 + expand * 1.15));
        b.m.opacity = .63 * (1 - expand) ** 2;
        b.thin.opacity = .37 * (1 - expand) ** 2;
      }
    }
    const span = Math.abs(s.x - o.x),
      close = 1 - ease((t - .85) / 1.50);
    d.cam.set(this.pos.set(center - dir * (.30 + close * .82), 2.11 + close * .15, Math.max(4.68, span * .94 + 3.22) - close * .59), this.look.set(center - dir * close * .66, 1.45, .14), 3, 44);
    if (t >= 5) this.done = true;
  }
  dispose() {
    this.root.removeFromParent();
    if (this.parried) dHrStop(this.d.audio);
    const geo = new Set(),
      mat = new Set();
    this.root.traverse(o => {
      if (o.geometry) geo.add(o.geometry);
      if (o.material) mat.add(o.material);
    });
    geo.forEach(g => g.dispose());
    mat.forEach(m => m.dispose());
  }
}
function dHrStop(audio) {
  const decoded = audio.clipBuffers?.get(DHRUV_SCORE);
  if (audio.clip?.src?.includes(DHRUV_SCORE) || decoded && audio.bufClip?.src?.buffer === decoded) audio.stopClip?.(.16);
}
var superMoveRegistry = {
  nikhil: NikhilCanteenChaos,
  sarthak: SarthakCampusCruise,
  dhruv_singer: DhruvEncore,
  dwayne: DwayneHackAttack,
  tushar: TusharJoshuaAttack,
  aryan: AryanClaudeMax,
  abhishek: AbhishekAmbassador,
  kenneth: KennethDroneSwarm,
  modi: cu,
  didi: Og,
  mbapu: TC,
  hitler: p_,
  rahul: S_,
  trump: V_,
  yogi: rv,
  nitin: ov,
  ravi: mv,
  shade: ShadeEclipse,
  deepam_schoolboy: DeepamBookStorm,
  hetav: HetavTechNews,
  lalu: Ov,
  amit: wy,
  dhruv: Ky,
  akhilesh: Kb,
  vijay: xx,
  amitabh: Zx,
  samay: AS,
  putin: KS,
  kim_jong_un: rC,
  melodi: gC,
  queen_elizabeth: xC
};
function DC(e) {
  return Promise.resolve();
}
function OC(e, t = null) {
  return new ((t && es(t)) ?? superMoveRegistry[e.caster.char.id])(e);
}
var kC = class {
    constructor(e, t = 4) {
      k(this, `scene`, void 0), k(this, `spares`, []), k(this, `total`, void 0), k(this, `found`, []), this.scene = e;
      let n = 0;
      if (e.traverse(e => {
        e.isPointLight && e.userData.keepLight && n++;
      }), this.total = N ? 0 : n + t, !N) for (let t = 0; t < this.total; t++) {
        let t = new c(0, 0, .001);
        t.position.set(0, -100, 0), t.userData.spare = !0, t.visible = !1, e.add(t), this.spares.push(t);
      }
    }
    balance(...e) {
      let t = this.found;
      t.length = 0;
      let n = e => {
        let n = e;
        n.isPointLight && !n.userData.spare && (N && !n.userData.keepLight ? n.visible = !1 : t.push(n));
      };
      this.scene.traverseVisible(n);
      for (let t of e) t.traverseVisible(n);
      if (N) return;
      if (t.length > this.total) {
        for (let e = this.total; e < t.length; e++) {
          let e = new c(0, 0, .001);
          e.position.set(0, -100, 0), e.userData.spare = !0, this.scene.add(e), this.spares.push(e);
        }
        this.total = t.length;
      }
      let r = this.total - t.length;
      for (let e = 0; e < this.spares.length; e++) this.spares[e].visible = e < r;
    }
  },
  AC = () => void 0,
  jC = new Proxy({}, {
    get: (e, t) => t === `clipTime` ? () => null : AC
  });
function MC() {
  let e = new x(),
    t = e => t => t.set(0, e, 0);
  return {
    root: e,
    current: Al(),
    yaw: 0,
    applyPose: AC,
    blendTo: AC,
    snapTo: AC,
    setTransform: AC,
    setFree: AC,
    wink: AC,
    handWorld: (e, t) => t.set(.4, 1.2, 0),
    headWorld: t(1.65),
    chestWorld: t(1.3),
    setFacePhoto: AC
  };
}
async function NC(e, t, n, r, i, a) {
  let o = new x();
  o.visible = !1, n.add(o);
  let s = new ae(64, 64),
    c = new Set(),
    l = new Set(),
    u = new Set(),
    d = () => o.traverse(e => {
      let t = e.geometry;
      t && !t.userData.shared && u.add(t);
      let n = e.material;
      if (n) for (let e of Array.isArray(n) ? n : [n]) for (let t of Object.values(e)) {
        let n = t;
        n?.isTexture && !n.isRenderTargetTexture && (e.userData.shared || n.userData.shared ? l : c).add(n);
      }
    }),
    f = [],
    p = async () => {
      d(), f.length = 0, o.traverse(e => {
        f.push([e, e.visible, e.frustumCulled]), e.visible = !e.isLight, e.frustumCulled = !1;
      }), r.balance();
      let i = e.getRenderTarget();
      e.setRenderTarget(s), e.render(n, t), e.setRenderTarget(i), N && i === null && e.compile(n, t);
      for (let [e, t, n] of f) e.visible = t, e.frustumCulled = n;
      o.visible = !1, await new Promise(e => setTimeout(e, 0));
    },
    m = () => {
      d();
      for (let e of [...o.children]) e.userData.keepWarm || o.remove(e);
    },
    g = new C(new he(.6, .8, 8), new h({
      transparent: !0,
      blending: 2,
      depthWrite: !1,
      side: 2
    }));
  g.userData.keepWarm = !0, o.add(g);
  let _ = o,
    v = async (e, n, r) => {
      let i = {
          particles: {
            emit: AC
          },
          dust: AC,
          shockwave: AC,
          hitSpark: AC
        },
        a = {
          set: AC,
          shake: AC,
          snap: AC,
          tilt: AC,
          punch: AC,
          camera: t
        },
        o = {
          cheer: AC,
          paparazzi: AC,
          setMood: AC
        };
      try {
        let t = new xh(0, fighterProfiles[e], -1.5),
          s = new xh(1, fighterProfiles[n], 1.5);
        t.forceState(`super`), s.forceState(`frozen`);
        let c = OC({
            scene: _,
            caster: t,
            target: s,
            casterRig: MC(),
            targetRig: MC(),
            fx: i,
            audio: jC,
            cam: a,
            arena: o,
            flash: AC,
            clipTime: () => null,
            popup: AC,
            speech: AC
          }, r),
          l = 0,
          u = 0;
        for (; !c.done && l < 600;) c.step(1 / 30), l++, l >= u && (await p(), u += 8);
        await p(), r && m();
      } catch (t) {
        console.warn(`[prewarm] super`, e, r?.id ?? ``, t);
      }
    };
  if (a) for (let e of a) es(e) && (await v(e.char, e.char === `modi` ? `rahul` : `modi`, e), m());
  for (let e of a ? [] : i) {
    let n = i.find(t => t !== e) ?? (e === `modi` ? `rahul` : `modi`),
      r = {
        particles: {
          emit: AC
        },
        dust: AC,
        shockwave: AC,
        hitSpark: AC
      },
      a = {
        set: AC,
        shake: AC,
        snap: AC,
        tilt: AC,
        punch: AC,
        camera: t
      },
      o = {
        cheer: AC,
        paparazzi: AC,
        setMood: AC
      };
    await v(e, n, null), m();
    try {
      let t = Yg({
          scene: _,
          attacker: new xh(0, fighterProfiles[e], -.4),
          defender: new xh(1, fighterProfiles[n], .4),
          attRig: MC(),
          defRig: MC(),
          fx: r,
          audio: jC,
          arena: o,
          cam: a,
          popup: AC,
          speech: AC,
          onImpact: AC
        }),
        i = 0;
      for (; !t.done && i < 180;) t.step(1 / 30), i++, i === 20 && (await p());
    } catch (t) {
      console.warn(`[prewarm] grapple`, e, t);
    }
    m();
  }
  if (!a && i.includes(`mbapu`)) {
    m();
    try {
      yu();
      let e = {
          particles: {
            emit: AC
          },
          dust: AC,
          shockwave: AC,
          hitSpark: AC
        },
        n = {
          set: AC,
          shake: AC,
          snap: AC,
          tilt: AC,
          punch: AC,
          camera: t
        },
        r = {
          cheer: AC,
          paparazzi: AC,
          setMood: AC
        },
        i = new xh(0, fighterProfiles.modi, -1.5),
        a = new xh(1, fighterProfiles.mbapu, 1.5);
      a.boss = !0, a.hp = a.maxHp;
      let o = new Eu({
          scene: _,
          caster: i,
          target: a,
          casterRig: MC(),
          targetRig: MC(),
          fx: e,
          audio: jC,
          cam: n,
          arena: r,
          flash: AC,
          clipTime: () => null,
          popup: AC,
          speech: AC
        }),
        s = 0;
      for (; !o.done && s < 240;) o.step(1 / 30), s++, s % 8 == 0 && (await p());
      await p();
    } catch (e) {
      console.warn(`[prewarm] budget`, e);
    }
    m();
  }
  if (!a) try {
    new tg(_), new og(_, -1, 1);
  } catch (e) {
    console.warn(`[prewarm] extras`, e);
  }
  await p(), m(), n.remove(o), s.dispose();
  for (let e of u) e.dispose();
  for (let e of c) l.has(e) || e.dispose();
  r.balance();
  try {
    await e.compileAsync(n, t);
  } catch {
    e.compile(n, t);
  }
  let y = new Set();
  n.traverseVisible(e => {
    e.isLight && y.add(e);
  });
  let b = [];
  n.traverse(e => {
    !e.visible && !e.isLight && (b.push(e), e.visible = !0);
  });
  let ee = [];
  n.traverseVisible(e => {
    e.isLight && !y.has(e) && ee.push(e);
  });
  for (let e of ee) e.visible = !1;
  r.balance();
  let te = new ae(64, 64),
    ne = e.getRenderTarget();
  e.setRenderTarget(te), e.render(n, t), e.setRenderTarget(ne), te.dispose();
  for (let e of ee) e.visible = !0;
  for (let e of b) e.visible = !1;
  r.balance();
  for (let t of l) e.initTexture(t);
  n.traverse(t => {
    let n = t.material;
    if (n) for (let t of Array.isArray(n) ? n : [n]) {
      let n = t.map;
      n && e.initTexture(n);
    }
  });
}
var PC = `sansad-showdown:gfx`,
  FC = [`auto`, `smooth`, `saver`];
function IC() {
  try {
    let e = localStorage.getItem(PC);
    return e && FC.includes(e) ? e : `auto`;
  } catch {
    return `auto`;
  }
}
var LC = class {
  constructor() {
    k(this, `mode`, IC()), k(this, `fightTime`, 0), k(this, `cooled`, !1), k(this, `onChange`, null), k(this, `onSample`, null), k(this, `frames`, 0), k(this, `time`, 0), k(this, `sampled`, 0);
  }
  fightFps(e) {
    return e ? 60 : this.mode === `saver` ? 30 : this.mode === `smooth` ? 60 : this.cooled ? 30 : 60;
  }
  wantsLowerRes() {
    return N && this.mode === `auto` && this.fightTime >= 360;
  }
  tick(e, t, n, r) {
    t && (this.fightTime += e, this.measure(e)), N && !r && this.mode === `auto` && !this.cooled && n && this.fightTime >= 240 && (this.cooled = !0, this.onChange?.());
  }
  cycle() {
    this.mode = FC[(FC.indexOf(this.mode) + 1) % FC.length];
    try {
      localStorage.setItem(PC, this.mode);
    } catch {}
    return this.onChange?.(), this.mode;
  }
  label() {
    return this.mode === `smooth` ? `GRAPHICS: SMOOTH` : this.mode === `saver` ? `GRAPHICS: BATTERY SAVER` : this.cooled ? `GRAPHICS: AUTO (COOL)` : `GRAPHICS: AUTO`;
  }
  measure(e) {
    let t = this.fightTime;
    if (t > 30 && t <= 60 || t > 570 && t <= 600) {
      this.frames++, this.time += e;
      return;
    }
    let n = t > 600 ? 10 : +(t > 60);
    n && this.sampled < n && this.time > 0 && (this.sampled = n, this.onSample?.(n, Math.round(this.frames / this.time)), this.frames = 0, this.time = 0);
  }
};
function RC(e) {
  return (e.super && e.styleSuper ? 3 : e.moveX === -1 ? 1 : e.moveX === 1 ? 2 : 0) | (e.up ? 4 : 0) | (e.down ? 8 : 0) | (e.punch ? 16 : 0) | (e.kick ? 32 : 0) | (e.grab ? 64 : 0) | (e.super ? 128 : 0);
}
function zC(e) {
  let t = e & 3;
  return {
    moveX: t === 1 ? -1 : +(t === 2),
    up: !!(e & 4),
    down: !!(e & 8),
    punch: !!(e & 16),
    kick: !!(e & 32),
    grab: !!(e & 64),
    super: !!(e & 128),
    styleSuper: !!(e & 128) && t === 3
  };
}
function BC(e, t) {
  let n = Math.min(t.length, 8),
    r = new ArrayBuffer(6 + n),
    i = new DataView(r);
  i.setUint8(0, 1), i.setUint32(1, e), i.setUint8(5, n);
  for (let e = 0; e < n; e++) i.setUint8(6 + e, t[t.length - n + e]);
  return r;
}
function VC(e) {
  if (e.byteLength < 6) return null;
  let t = new DataView(e);
  if (t.getUint8(0) !== 1) return null;
  let n = t.getUint8(5);
  if (e.byteLength < 6 + n) return null;
  let r = [];
  for (let e = 0; e < n; e++) r.push(t.getUint8(6 + e));
  return {
    seq: t.getUint32(1),
    frames: r
  };
}
var HC = class e {
  constructor() {
    k(this, `frames`, new Map()), k(this, `next`, -1), k(this, `newest`, -1), k(this, `held`, 0), k(this, `pendingEdges`, 0), k(this, `pendingStyled`, !1), k(this, `leastSpare`, 1 / 0), k(this, `takes`, 0);
  }
  push(e, t) {
    for (let n = 0; n < t.length; n++) {
      let r = e - (t.length - 1 - n);
      r < 0 || this.next >= 0 && r < this.next || this.frames.has(r) || this.frames.set(r, t[n]);
    }
    this.newest = Math.max(this.newest, e), this.next < 0 && this.frames.size && (this.next = Math.min(...this.frames.keys()));
  }
  take() {
    if (this.next < 0) return zC(0);
    for (; this.newest - this.next > e.MAX_BACKLOG;) this.skip();
    if (this.drain(), this.frames.has(this.next)) {
      let e = this.frames.get(this.next);
      this.frames.delete(this.next), this.next++;
      let t = e | this.pendingEdges;
      return this.pendingStyled && t & 128 && (t |= 3), this.pendingEdges = 0, this.pendingStyled = !1, this.held = e & -241 & ((e & 3) == 3 ? -4 : 255), zC(t);
    }
    return this.newest > this.next + 1 ? (this.skip(), this.take()) : zC(this.held);
  }
  drain() {
    if (this.leastSpare = Math.min(this.leastSpare, this.newest - this.next), !(++this.takes < e.DRAIN_EVERY)) {
      for (let e = 0; e < this.leastSpare; e++) this.skip();
      this.takes = 0, this.leastSpare = 1 / 0;
    }
  }
  defer(e) {
    this.pendingEdges |= RC(e) & 240, e.super && e.styleSuper && (this.pendingStyled = !0);
  }
  skip() {
    let e = this.frames.get(this.next);
    e !== void 0 && (this.pendingEdges |= e & 240, e & 128 && (e & 3) == 3 && (this.pendingStyled = !0), this.held = e & -241, this.frames.delete(this.next)), this.next++;
  }
  get backlog() {
    return this.next < 0 ? 0 : Math.max(0, this.newest - this.next + 1);
  }
  get ack() {
    return this.next - 1;
  }
};
k(HC, `MAX_BACKLOG`, 4), k(HC, `DRAIN_EVERY`, 30);
function UC(e) {
  return e === null ? 3 : Math.min(6, Math.round((e / 2 + 33) * (60 / 1e3)));
}
var WC = class {
    constructor() {
      k(this, `held`, []), k(this, `frames`, 0);
    }
    reset(e) {
      this.frames = e, this.held.length = 0;
    }
    pass(e) {
      return this.held.push(e), this.held.length > this.frames ? this.held.shift() : et();
    }
  },
  GC = [`idle`, `walk`, `crouch`, `jump`, `attack`, `hitstun`, `blockstun`, `knockdown`, `getup`, `ko`, `super`, `frozen`, `victory`, `intro`],
  KC = e => Math.round(e * 1e3) / 1e3,
  qC = {
    crouching: 1,
    holdingBack: 2,
    grounded: 4,
    attackHasHit: 8,
    airAttackUsed: 16
  },
  JC = [`punch`, `kick`, `grab`],
  YC = `Your game was away for too long, so your friend won the fight.`,
  XC = class e {
    constructor(e, t, n) {
      k(this, `peer`, void 0), k(this, `code`, void 0), k(this, `ev`, void 0), k(this, `battle`, null), k(this, `ended`, !1), k(this, `friendAway`, !1), k(this, `selfAway`, !1), k(this, `linkDown`, !1), k(this, `linkTimer`, 0), k(this, `log`, () => void 0), this.peer = e, this.code = t, this.ev = n;
    }
    get role() {
      return this.peer.role;
    }
    static async host(t, n, r) {
      let i = null,
        o = e.handlers(() => i, r),
        {
          peer: s,
          code: c,
          connected: l
        } = await a.host(o, n);
      return i = new e(s, c, t), r && (i.log = r), {
        code: c,
        connected: l.then(() => i)
      };
    }
    static async join(t, n, r, u) {
      let i = null,
        o = e.handlers(() => i, r),
        s = await a.join(t, o, u);
      return i = new e(s, t, n), r && (i.log = r), i;
    }
    static handlers(e, t) {
      return {
        log: t,
        onCtrl: t => e()?.onCtrl(t),
        onInput: t => e()?.onInput(t),
        onState: t => e()?.onState(t),
        onLost: () => e()?.end(`The connection to your friend was lost.`)
      };
    }
    battleNet() {
      return {
        role: this.peer.role,
        send: e => this.peer.send(e),
        sendSnapshot: e => this.peer.sendInput(e),
        sendInputs: e => this.peer.sendInput(e),
        roundTrip: () => this.peer.latency()?.median ?? null
      };
    }
    send(e) {
      this.peer.send(e);
    }
    setAway(e) {
      this.selfAway = e, this.peer.send({
        t: `away`,
        on: e
      });
    }
    friendIsHere() {
      this.friendAway && (this.log(`friend back (game data)`), this.friendAway = !1, this.peer.quietOk = !1, this.ev.onAway(this.linkDown));
    }
    latency() {
      return this.peer.latency();
    }
    linkInfo() {
      return this.peer.linkInfo();
    }
    get friendIsAway() {
      return this.friendAway;
    }
    leave(e) {
      this.ended || (this.peer.send(e ? {
        t: `bye`,
        why: e
      } : {
        t: `bye`
      }), setTimeout(() => this.close(), 120), this.ended = !0);
    }
    close() {
      this.ended = !0, clearTimeout(this.linkTimer), this.battle = null, this.peer.close();
    }
    forceRestart() {
      return this.peer.forceRestart();
    }
    onCtrl(e) {
      switch (e.t) {
        case `ev`:
          this.battle?.applyNetEvent(e);
          break;
        case `lobby`:
          this.ev.onLobby(e);
          break;
        case `start`:
          this.ev.onStart(e);
          break;
        case `away`:
          this.log(`friend ${e.on ? `away` : `back`}`), this.friendAway = !!e.on, this.peer.quietOk = this.friendAway, this.ev.onAway(this.friendAway || this.linkDown);
          break;
        case `rematch`:
          this.ev.onRematch?.();
          break;
        case `chat`:
          this.ev.onChat?.(e);
          break;
        case `loaded`:
          this.log(`friend loaded`), this.ev.onLoaded?.();
          break;
        case `bye`:
          this.log(`friend said bye${e.why ? ` (${String(e.why)})` : ``}`), this.end(e.why === `away` ? YC : `Your friend left the room.`);
      }
    }
    onInput(e) {
      let t = this.battle;
      if (!t) return;
      if (this.friendIsHere(), typeof e == `string`) {
        try {
          let n = JSON.parse(e);
          n.t === `s` && t.applySnapshot(n);
        } catch {}
        return;
      }
      let n = VC(e);
      n && t.pushRemoteInputs(n.seq, n.frames);
    }
    onState(e) {
      if (!this.ended) {
        if (e === `disconnected` || e === `failed`) {
          if (e === `failed` && !this.peer.canRecover) {
            this.end(`The connection to your friend was lost.`);
            return;
          }
          this.linkDown || (this.linkDown = !0, this.ev.onAway(!0), clearTimeout(this.linkTimer), this.linkTimer = window.setTimeout(() => this.end(`The connection to your friend was lost.`), this.friendAway ? 12e4 : 45e3));
        } else e === `connected` && this.linkDown ? (this.linkDown = !1, clearTimeout(this.linkTimer), this.peer.send({
          t: `away`,
          on: this.selfAway
        }), this.ev.onAway(this.friendAway)) : e === `closed` && this.end(`The connection to your friend was lost.`);
      }
    }
    end(e) {
      this.ended || (this.log(`end: ${e}`), this.close(), this.ev.onEnd(e));
    }
  },
  ZC = 1e3,
  QC = [6e4, 18e4, 6e5],
  $C = e => QC[Math.max(0, Math.min(QC.length, Math.floor(e)) - 1)] ?? QC[0],
  ew = 15e3,
  tw = [{
    id: `karyakarta`,
    name: `Karyakarta`,
    min: 0,
    color: `#b08d6a`,
    icon: `🪧`
  }, {
    id: `parshad`,
    name: `Parshad`,
    min: 900,
    color: `#9fb4c7`,
    icon: `📣`
  }, {
    id: `vidhayak`,
    name: `Vidhayak`,
    min: 1050,
    color: `#e0b84a`,
    icon: `🎖️`
  }, {
    id: `saansad`,
    name: `Saansad`,
    min: 1200,
    color: `#4fc3a1`,
    icon: `🏛️`
  }, {
    id: `mantri`,
    name: `Mantri`,
    min: 1350,
    color: `#7aa7ff`,
    icon: `💼`
  }, {
    id: `samrat`,
    name: `Kursi Samrat`,
    min: 1500,
    color: `#ff7a59`,
    icon: `👑`
  }];
