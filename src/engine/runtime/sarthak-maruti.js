// Maruti 800. Car-local +X points forward, +Y up, Z runs across the axles.
// Batch the detail into a handful of meshes, shared by all four wheels.
function sarthakHatchback() {
  const car = new x(), body = new x(), wheels = [];
  car.name = "sarthak-maruti-800";
  body.name = "painted-shell";
  car.add(body);
  const rubber = 0x151a21, seal = 0x0a1118, steel = 0xa5b0bc, chrome = 0xe5eced;
  const teal = 0x48a399, top = 0x8ad4c0, deep = 0x23665e, edge = 0x307e77;
  const palette = new Map();
  function batch(parent, name, options) {
    const xyz = [], rgb = [];
    function point(v, color) {
      if (!palette.has(color)) palette.set(color, new Xe(color));
      const c = palette.get(color);
      xyz.push(...v);
      rgb.push(c.r, c.g, c.b);
    }
    function quad(a,b,c,d, color, upper=color) {
      point(a,color); point(b,color); point(c,upper);
      point(a,color); point(c,upper); point(d,upper);
    }
    function box(cx,cy,cz,dx,dy,dz,color) {
      const x0=cx-dx/2, x1=cx+dx/2, y0=cy-dy/2, y1=cy+dy/2, z0=cz-dz/2, z1=cz+dz/2;
      const a=[x0,y0,z0], b=[x1,y0,z0], c=[x1,y0,z1], d=[x0,y0,z1];
      const e=[x0,y1,z0], f=[x1,y1,z0], g=[x1,y1,z1], h=[x0,y1,z1];
      for (const face of [[a,b,f,e],[b,c,g,f],[c,d,h,g],[d,a,e,h],[a,b,c,d],[e,f,g,h]]) quad(...face,color);
    }
    function finish() {
      const geo = new we();
      geo.setAttribute("position",new Ee(new Float32Array(xyz),3));
      geo.setAttribute("color",new Ee(new Float32Array(rgb),3));
      geo.computeVertexNormals();
      const mesh = new C(geo,new E({side:2, vertexColors:true, ...options}));
      mesh.name = name;
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    }
    return {quad,box,finish};
  }
  const paint=batch(body,"sea-green enamel",{roughness:.27,metalness:.24});
  const trim=batch(body,"gaskets and trim",{roughness:.59,metalness:.14});
  const glass=batch(body,"smoked glazing",{roughness:.14,metalness:.21});
  const lamps=batch(body,"headlight lenses",{roughness:.2,emissive:0xffdfa0,emissiveIntensity:.61});
  const axles = [-1.055,1.065], radius=.271;
  // Side pressings and rolled lips around real openings in the fenders.
  const belt = u => .87 - .08*Math.max(0,(u-.83)/.78);
  const halfWidth = u => .713 - Math.max(0,Math.abs(u)-1.45)*.25;
  const profile = [[-1.60,.23],[-1.46,.22]];
  for (const axle of axles) {
    profile.push([axle-.334,.22]);
    for (let i=0;i<=18;i++) {
      const a=Math.PI*(1-i/18);
      profile.push([axle+.334*Math.cos(a),.295+.332*Math.sin(a)]);
    }
    profile.push([axle+.334,.22]);
  }
  profile.push([1.46,.22],[1.60,.24]);
  trim.box(0,.235,0,3.13,.082,1.04,rubber);
  for (const side of [-1,1]) {
    const p=(u,v,depth)=>[u,v,depth*side];
    for (let i=1;i<profile.length;i++) {
      const [a,ay]=profile[i-1], [b,by]=profile[i];
      const aw=halfWidth(a), bw=halfWidth(b);
      // Vertical returns enclose both ends of each wheel opening.
      if (b!==a) {
        paint.quad(p(a,ay,aw-.012),p(b,by,bw-.012),p(b,.681,bw),p(a,.681,aw),ay<.28?deep:edge,teal);
        paint.quad(p(a,.681,aw),p(b,.681,bw),p(b,belt(b)-.03,bw-.008),p(a,belt(a)-.03,aw-.008),0x66bfaf,teal);
        paint.quad(p(a,belt(a)-.03,aw-.008),p(b,belt(b)-.03,bw-.008),p(b,belt(b),bw-.036),p(a,belt(a),aw-.036),teal,top);
      }
      trim.quad(p(a,ay,aw-.012),p(b,by,bw-.012),p(b,by,.50),p(a,ay,.50),rubber);
      if (ay>.24 && by>.24) {
        paint.quad(p(a,ay,aw),p(b,by,bw),p(b,by+.024,bw+.006),p(a,ay+.024,aw+.006),deep,top);
      }
    }
    trim.box(0,.252,.705*side,1.42,.044,.032,edge);
    trim.box(0,.486,.714*side,1.41,.044,.016,rubber);
    trim.box(0,.503,.724*side,1.41,.006,.005,steel);
    // Door shut lines, handles, locks, fender repeaters and fuel filler.
    for (const u of [-.69,-.16,.704]) {
      const v=u<-.5?-.995:u;
      trim.quad(p(u,.265,.714),p(u+.009,.265,.714),p(u+.009,.635,.717),p(u,.635,.717),deep);
      trim.quad(p(u,.635,.717),p(u+.009,.635,.717),p(v+.009,.862,.717),p(v,.862,.717),deep);
    }
    for (const u of [-.69,-.04]) {
      trim.box(u,.778,.711*side,.144,.039,.025,rubber);
      trim.box(u,.787,.727*side,.114,.009,.009,steel);
      trim.box(u-.039,.737,.712*side,.018,.018,.014,chrome);
    }
    trim.box(.88,.731,.715*side,.098,.039,.019,seal);
    trim.box(.88,.732,.726*side,.08,.025,.009,0xff972c);
    if (side===1) {
      trim.box(-1.33,.732,.714,.163,.126,.009,deep);
      paint.box(-1.33,.732,.721,.15,.115,.007,teal);
    }
    // Raked glass, painted A/B/C pillars, window rubbers and reflected sky.
    const windowPoint = (u,v,offset=0)=>p(u,v,.675-(v-.87)*.183+offset);
    const panel = (mat, left, right, roofLeft, roofRight, bottom, high, z, lowColor, highColor) =>
      mat.quad(windowPoint(left,bottom,z),windowPoint(right,bottom,z),
        windowPoint(roofRight,high,z),windowPoint(roofLeft,high,z),lowColor,highColor);
    panel(paint,-1.546,.836,-1.337,.30,.87,1.368,0,teal,top);
    for (const [a,b,c,d] of [[-1.452,-.23,-1.276,-.23],[-.153,.752,-.153,.269]]) {
      panel(trim,a,b,c,d,.883,1.337,.008,seal,seal);
      panel(glass,a+.029,b-.042,c+.026,d-.014,.914,1.305,.015,0x112432,0x62859b);
      panel(glass,a+.046,b-.077,a+.074,b-.14,.955,1.018,.017,0x162831,0x294351);
      panel(glass,a+.16,a+.215,a+.317,a+.37,.922,1.297,.018,0x253f4c,0x85a8bc);
      panel(glass,a+.235,a+.25,a+.39,a+.405,.922,1.297,.019,0x304955,0x7995a8);
    }
    panel(trim,-.986,-.959,-.875,-.848,.90,1.326,.024,rubber,rubber);
    panel(trim,-1.47,.758,-1.464,.74,.877,.899,.022,rubber,rubber);
    panel(paint,-1.35,.315,-1.34,.30,1.354,1.389,.018,edge,top);
    trim.box(.62,.936,side*.716,.09,.051,.159,rubber);
    trim.box(.62,.983,side*.825,.107,.10,.149,rubber);
    glass.box(.563,.986,side*.825,.012,.071,.119,steel);
  }
  // Crown the roof and bonnet across their width.
  function deck(rows) {
    for (let i=1;i<rows.length;i++) {
      const [a,y,w]=rows[i-1], [b,h,v]=rows[i];
      for(const s of [-1,1]) {
        paint.quad([a,y,s*w],[b,h,s*v],[b,h+.022,s*v*.89],[a,y+.022,s*w*.89],teal,top);
        paint.quad([a,y+.022,s*w*.89],[b,h+.022,s*v*.89],[b,h+.033,0],[a,y+.033,0],top,0x99d6c6);
      }
    }
  }
  deck([[-1.34,1.365,.59],[-1.21,1.386,.59],[.19,1.386,.59],[.30,1.365,.59]]);
  deck([[.816,.869,.68],[1.40,.811,.674],[1.60,.789,.638]]);
  for (const s of [-1,1]) {
    const a=s>0?.836:-1.546, b=s>0?.30:-1.337;
    const screen=(u,v,offset)=>[a+(b-a)*v+s*offset,.87+.498*v,u*(.68-.09*v)];
    const pane=(mat,u,v,w,h,z,c,d=c)=>mat.quad(screen(u,v,z),screen(w,v,z),screen(w,h,z),screen(u,h,z),c,d);
    pane(paint,-1,0,1,1,0,teal,top);
    pane(trim,-.947,.024,.947,.97,.009,seal);
    pane(glass,-.907,.083,.907,.924,.016,0x122530,0x81a1b2);
    glass.quad(screen(-.91,.45,.022),screen(.906,.27,.022),screen(.906,.37,.022),screen(-.91,.55,.022),0x405f71,0x587586);
    if(s===1) for (const c of [-.45,.37]) {
      trim.quad(screen(c-.27,.095,.036),screen(c+.36,.16,.036),screen(c+.36,.189,.036),screen(c-.27,.124,.036),rubber);
    }
    else for(let i=0;i<6;i++) pane(trim,-.86,.16+.10*i,.86,.166+.10*i,.025,0x39434a);
  }
  // Square sealed beams, amber corners, slatted grille and wraparound bumpers.
  paint.box(1.565,.508,0,.078,.567,1.30,teal);
  paint.box(-1.553,.55,0,.105,.647,1.31,teal);
  trim.box(1.61,.661,0,.032,.195,1.29,seal);
  for(let j=0;j<4;j++) trim.box(1.631,.59+j*.044,0,.022,.014,.69,0x525e66);
  trim.box(1.647,.657,0,.019,.082,.107,chrome);
  trim.box(1.658,.657,0,.007,.054,.077,0x496574);
  trim.box(-1.618,.644,0,.03,.23,.666,edge);
  trim.box(-1.638,.788,0,.022,.033,.26,rubber);
  for(const s of [-1,1]) {
    trim.box(s*1.616,.403,0,.145,.178,1.38,rubber);
    trim.box(s*1.687,.467,0,.018,.018,1.34,0x606975);
    trim.box(s*1.632,.311,0,.092,.041,1.296,seal);
    for (const f of [-1,1]) {
      trim.box(f*1.551,.402,s*.685,.213,.173,.059,rubber);
      trim.box(f*1.544,.465,s*.716,.217,.016,.008,0x525e66);
    }
    lamps.box(1.637,.664,s*.465,.033,.145,.221,0xfff2cd);
    trim.box(1.638,.664,s*.61,.034,.146,.065,0xff8d25);
    for(let i=0;i<5;i++) lamps.box(1.657,.662,s*(.37+.046*i),.012,.129,.01,0xdbc894);
    trim.box(1.692,.40,s*.44,.016,.057,.191,seal);
    trim.box(1.704,.40,s*.44,.01,.036,.158,0xffa235);
    trim.box(-1.617,.663,s*.537,.038,.273,.181,seal);
    trim.box(-1.64,.733,s*.537,.022,.09,.162,0xff912e);
    trim.box(-1.64,.606,s*.537,.022,.149,.162,0xca2924);
    trim.box(-1.654,.591,s*.537,.01,.035,.143,0xf05945);
  }
  // One shared local registration texture. No image requests during a match.
  const plateMap = typeof document === "undefined" ? null : (() => {
    const canvas=document.createElement("canvas");
    canvas.width=512; canvas.height=112;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#fffef2"; ctx.fillRect(0,0,512,112);
    ctx.fillStyle="#29508a"; ctx.fillRect(0,0,45,112);
    ctx.fillStyle="#101824"; ctx.font="bold 79px Arial"; ctx.textAlign="center";
    ctx.fillText("GA 08  0800",277,84,435);
    const map=new fe(canvas);
    map.colorSpace=Le;
    return map;
  })();
  const plateMat=new h({map:plateMap, color:0xffffff, toneMapped:false});
  for(const s of [-1,1]) {
    const plate=new C(new S(.435,.10),plateMat);
    plate.position.set(s>0?1.697:-1.639,s>0?.418:.64,0);
    plate.rotation.y=s*Math.PI/2;
    body.add(plate);
  }
  paint.finish(); trim.finish(); glass.finish(); lamps.finish();

  // Lathed tyres, grooved tread, pressed steel rims, vents and lug nuts.
  const wheelBatch=batch(new x(),"radial and steel rim",{roughness:.51,metalness:.19});
  function ring(r0,z0,r1,z1,c0,c1=c0,segments=36,offsetX=0,offsetY=0) {
    const point=(r,z,i)=>[offsetX+r*Math.cos(2*Math.PI*i/segments),offsetY+r*Math.sin(2*Math.PI*i/segments),z];
    for(let i=0;i<segments;i++) wheelBatch.quad(point(r0,z0,i),point(r0,z0,i+1),point(r1,z1,i+1),point(r1,z1,i),c0,c1);
  }
  ring(.001,-.084,.239,-.084,seal);
  ring(.239,-.084,radius,-.054,rubber);
  for(let i=0;i<3;i++) ring(radius,-.054+.038*i,radius,-.022+.038*i,0x25282c);
  ring(.265,-.05,.265,.05,seal);
  ring(radius,.054,.246,.084,0x272b32,rubber);
  ring(.246,.084,.211,.094,rubber,0x34363b);
  ring(.211,.094,.166,.082,0x25282e,seal);
  ring(.166,.083,.150,.092,steel,chrome);
  ring(.15,.092,.128,.078,steel,0x657480);
  ring(.128,.078,.068,.093,0x839099,chrome);
  ring(.068,.093,.001,.103,steel);
  ring(.039,.104,.001,.11,rubber);
  for(let i=0;i<10;i++) {
    const a=Math.PI*i/5;
    ring(.021,.09,.001,.091,seal,seal,9,.11*Math.cos(a),.11*Math.sin(a));
  }
  for(let i=0;i<4;i++) {
    const a=Math.PI*i/2;
    ring(.011,.103,.001,.105,0x384451,seal,6,.053*Math.cos(a),.053*Math.sin(a));
  }
  const wheelMesh=wheelBatch.finish();
  for(const axle of axles) for(const side of [-1,1]) {
    const wheel=new x();
    const rim=wheelMesh.clone();
    rim.rotation.y=side<0?Math.PI:0;
    wheel.position.set(axle,radius,side*.637);
    wheel.add(rim);
    car.add(wheel);
    wheels.push(wheel);
  }
  // A soft contact patch stays on the court while the car leaves the ground.
  const vertices=[], colors=[];
  for(let i=0;i<40;i++) {
    for(const [r,opacity,next] of [[.001,.84,0],[1,0,0],[1,0,1]]) {
      const a=2*Math.PI*(i+next)/40;
      vertices.push(2.22*r*Math.cos(a),0,1.13*r*Math.sin(a));
      colors.push(0,0,0,opacity);
    }
  }
  const shadowGeo=new we();
  shadowGeo.setAttribute("position",new Ee(new Float32Array(vertices),3));
  shadowGeo.setAttribute("color",new Ee(new Float32Array(colors),4));
  const shadow=new C(shadowGeo,new h({vertexColors:true,transparent:true,depthWrite:false,side:2}));
  return {car,body,wheels,radius,shadow,plateMap};
}

class SarthakCampusCruise extends ou {
  constructor(d) {
    super(d);
    this.root=new x();
    this.root.name="sarthak-campus-cruise";
    Object.assign(this,sarthakHatchback());
    this.car.visible=this.shadow.visible=false;
    this.root.add(this.shadow,this.car);
    d.scene.add(this.root);
    this.eye=new O(); this.look=new O(); this.point=new O();
    this.hit=false; this.called=false; this.rolling=false; this.landed=false;
    this.finishX=d.target.x;
    this.dir=d.caster.x<=this.finishX?1:-1;
    this.span=Math.abs(this.finishX-d.caster.x);
    this.retreat=Math.max(0,Math.min(2.85,5.64-this.span,6.20+this.dir*d.caster.x));
    this.casterTf={x:d.caster.x,y:0,z:0,yaw:this.dir*(Math.PI/2-.22)};
  }
  parryOpen() { return this.t>=2.10 && this.t<2.42; }
  step(dt) {
    const t=this.t=Math.min(5,this.t+dt+1e-10), d=this.d, s=d.caster, o=d.target, dir=this.dir;
    if (this.parried) {
      this.parryBurst();
      this.done=true;
      return;
    }
    const cap=v=>Math.max(0,Math.min(1,v));
    const ease=v=>{const p=cap(v);return p*p*(3-2*p);};
    const mid=(s.x+this.finishX)*.5;
    // A few steps clear of the lane, then back to the simulation's mark.
    // Drive the walk cycle by distance so it plants even near a stage edge.
    const out=ease((t-.77)/1.37), back=ease((t-3.17)/1.75);
    const distance=this.retreat*(out-back);
    this.casterTf.x=s.x-dir*distance;
    this.casterTf.z=distance*.115;
    const stride=Math.min(1,this.retreat*1.5)*
      (Math.sin(Math.PI*out)+Math.sin(Math.PI*back));
    const idle=I(V(t,s.char.id),Pl(t,distance*.98,-1,s.char.id),Math.sqrt(Math.max(0,stride)));
    const windup=F(idle,{rShF:1.05,rShT:.23,rEl:.56,lShF:.62,lEl:1.14,headT:.22,spineF:.095});
    const flag=F(idle,{rShF:1.53,rShO:.18,rEl:.22,lShF:.59,lEl:1.28,headF:-.13,spineT:.18});
    this.casterPose=I(idle,I(windup,flag,ease((t-1.22)/.58)),ease(t/.40)*(1-ease((t-3.12)/.61)));
    if(t>.38&&!this.called){this.called=true;d.speech("caster","Gaddi se udha dunga!");}
    if(t>1.10&&!this.rolling){this.rolling=true;d.audio.whoosh();}

    // Match the bumper to contact and preserve speed across the launch.
    // Yaw turns the entire car, including its local pitch and wheel axes.
    const roll=cap((t-.80)/1.62);
    const approach=Math.max(6.9,this.span+4.1);
    const speed=approach*1.10/1.62;
    const dx=-1.68+(t<2.42?approach*(roll*(.90+.10*roll)-1):speed*(t-2.42));
    const flight=cap((t-1.98)/1.08);
    const lift=.80*4*flight*(1-flight);
    const settle=Math.max(0,t-3.06);
    const bounce=Math.sin(settle*22)*Math.exp(-settle*8);
    const hitAge=Math.max(0,t-2.42);
    const hitShock=t>=2.42?Math.sin(hitAge*28)*Math.exp(-hitAge*11):0;
    // Acceleration squat on launch, velocity-coupled nose pitch through jump, then chassis bounce.
    const launchSquat=Math.sin(Math.PI*cap((t-.80)/1.18))*(1-cap((t-1.98)/.15));
    const airPitch=flight>0&&flight<1?.21*(1-2*flight):0;
    const pitch=airPitch+.042*launchSquat-.052*hitShock;
    const steer=.19*(1-ease((t-1.73)/.89));
    this.car.visible=this.shadow.visible=t>=.80&&t<4.35;
    this.car.position.set(this.finishX+dir*dx,.006+lift,.91-.44*(1-roll));
    this.car.rotation.set(0,dir>0?-steer:Math.PI+steer,pitch,"YXZ");
    this.body.position.y=-.068*bounce-.036*Math.sin(Math.PI*cap((t-1.71)/.27))-.024*Math.abs(hitShock);
    this.body.rotation.z=-.024*bounce+.034*launchSquat-.058*hitShock;
    const airOverspin=flight>0&&flight<1?.85*Math.sin(Math.PI*flight):0;
    for(const wheel of this.wheels) wheel.rotation.z=-(dx+1.68+approach)/this.radius-airOverspin;
    this.shadow.position.set(this.car.position.x,.019,this.car.position.z);
    this.shadow.material.opacity=.93-.68*lift;
    this.shadow.scale.setScalar(1+.19*lift);
    if(!this.hit) {
      this.settleTarget(dt);
      const brace=ease((t-1.63)/.72);
      this.targetPose=F(Kl(t,o.char.id),{headF:-.13,spineF:-.12-.18*brace,
        lShF:.83+.7*brace,rShF:.85+.63*brace,lEl:1.45,rEl:1.40});
      if(t>=2.42) {
        this.hit=true;
        this.landSuperHit(o.hp,dir,3.1,5.4);
        if (this.done || this.parried) return;
        this.point.set(this.finishX,1.27,.98);
        d.fx.hitSpark(this.point,2,false,dir);
        d.fx.particles.emit(this.point,{count:30,speed:3.7,color:0xffce78,life:.56,size:.045,gravity:3,drag:1.6});
        d.fx.shockwave(this.point,0xffce78,.26,1.22,true);
        d.cam.shake(.21,.27);d.audio.thud();
        d.popup("GADDI SE UDHA DUNGA!",this.point.set(this.finishX,2.58,.42),"#fff0a8");
      }
    } else {
      this.targetPose=null;
      if (o.state!=="frozen") o.update(et(),s.x);
    }
    if(!this.landed&&t>=3.06){
      this.landed=true;
      for(const axle of [-1.055,1.065]) d.fx.dust(this.point.set(this.car.position.x+dir*axle,.05,1.51),.62);
      d.audio.thud();
    }
    // Track the approach from a front three-quarter view, then follow the
    // launched fighter before smoothly returning to the normal fight frame.
    const follow=ease((t-1.77)/1.39), reset=ease((t-3.55)/1.30);
    const action=ease((t-.55)/.88)*(1-reset);
    const focus=mid+dir*(action*(-.52+follow*1.56)-distance*.21);
    const height=1.22+action*(-.19+.45*follow);
    const zoom=Math.max(5.30,this.span*.78+3.42)+action*.91+distance*.104;
    d.cam.set(this.eye.set(focus+dir*action*(2.62-1.91*follow),2.14-.47*action,zoom),
      this.look.set(focus,height,.16+.36*action),4.8,44);
    if(t>=5)this.done=true;
  }
  dispose() {
    this.root.removeFromParent();
    const geometry=new Set(), materials=new Set();
    this.root.traverse(o=>{if(o.geometry) geometry.add(o.geometry);if(o.material) materials.add(o.material);});
    geometry.forEach(g=>g.dispose());
    materials.forEach(m=>m.dispose());
    this.plateMap?.dispose();
  }
}
