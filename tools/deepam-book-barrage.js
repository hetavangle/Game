// Injected into the local game module by install-deepam.mjs.
// Uses the existing cinematic-super interface and Three aliases from the local bundle.
class DeepamBookStorm extends ou {
  constructor(d) {
    super(d);
    this.root=new x();
    this.root.name="deepam-book-barrage";
    this.camPos=new O();
    this.camLook=new O();
    this.covers=[0x167f72,0xce5932,0x365ca3];
    this.impact=false;
    this.books=this.covers.map((cover,i)=>{
      const book=new x();
      book.name="deepam-book-"+i;
      const shade=new E({color:cover,roughness:.66});
      const paper=new E({color:0xffefcf,roughness:.96});
      const foil=new E({color:0xffd878,roughness:.42,metalness:.32});
      const mesh=(w,h,z,mat,px,py,pz)=>{
        const m=new C(new T(w,h,z),mat);
        m.position.set(px,py,pz);
        m.castShadow=true;
        book.add(m);
      };
      mesh(.37,.065,.28,paper,0,0,0);
      mesh(.40,.018,.31,shade,0,.042,0);
      mesh(.40,.018,.31,shade,0,-.042,0);
      mesh(.029,.10,.31,shade,-.195,0,0);
      mesh(.135,.007,.025,foil,.022,.054,-.035);
      mesh(.095,.007,.013,foil,.022,.054,.010);
      book.visible=false;
      this.root.add(book);
      return {book,from:new O(),to:new O(),at:.72+i*.19,flight:.58+i*.10,released:false};
    });
    d.scene.add(this.root);
  }
  parryOpen(){return this.t>1.86-.43*2.62/5&&this.t<1.86}
  pose(s,extend){
    const base=V(s,this.d.caster.char.id);
    return extend
      ? F(base,{rShF:1.50,rShO:-.16,rShT:.21,rEl:.07,rHand:.10,lShF:.60,lShO:.27,lEl:1.19,lHand:.84,spineT:.35,spineF:.17,headT:-.04})
      : F(base,{rShF:2.14,rShO:.43,rShT:.49,rEl:1.22,rHand:.9,lShF:.72,lShO:.22,lEl:1.28,lHand:.89,spineT:-.32,spineF:-.09,headT:.08});
  }
  step(dt) {
    const d=this.d;
    this.t=Math.min(2.62,this.t+dt*2.62/5+1e-10);
    const t=this.t, s=d.caster, target=d.target, dir=s.facing||1;
    const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
    if(this.parried){this.parryBurst();this.done=true;return}
    const guard=V(t,s.char.id);
    const wind=this.pose(t,false), release=this.pose(t,true);
    if(t<.58)this.casterPose=I(guard,wind,smooth(t/.54));
    else if(t<1.28){
      const pulse=Math.max(...this.books.map(b=>Math.max(0,1-Math.abs(t-b.at)/.115)));
      this.casterPose=I(wind,release,smooth(pulse));
    }else this.casterPose=I(release,guard,smooth((t-1.28)/.50));

    if(!this.impact){
      this.settleTarget(dt);
      this.targetPose=F(Kl(t,target.char.id),{headF:-.17,spineT:-.10});
    }else{
      this.targetPose=null;
      if(target.state!=="frozen")target.update(et(),s.x);
    }
    const hand=d.casterRig.handWorld("r",this.v1);
    const chest=d.targetRig.chestWorld(this.v2);
    for(let i=0;i<this.books.length;i++){
      const b=this.books[i],o=b.book;
      if(t<b.at){
        o.visible=t>.22+i*.04;
        o.position.copy(hand);
        o.position.y+=.025+i*.105;
        o.position.z+=.07+i*.033;
        o.rotation.set(.1,.38*dir,-.12*dir+i*.10);
        o.scale.setScalar(.82+.18*smooth((t-.20)/.24));
        continue;
      }
      if(!b.released){
        b.released=true;
        b.from.copy(hand);b.from.z+=.11;
        b.to.copy(chest);b.to.y+=(i-1)*.11;b.to.z+=.10;
        d.audio.whoosh();
        d.fx.particles.emit(b.from,{count:9,speed:1.9,color:0xffebba,life:.34,size:.035,gravity:1.5,drag:1.0});
      }
      const u=(t-b.at)/b.flight;
      o.visible=u<1;
      if(u<1){
        const p=Math.min(1,Math.max(0,u));
        o.position.copy(b.from).lerp(b.to,p);
        o.position.y+=Math.sin(Math.PI*p)*(.26+.115*i);
        o.rotation.set(p*5.1+i*.38,dir*(.32+p*3.9),-dir*p*(6.1+i*.41));
      }else if(!b.landed){
        b.landed=true;
        d.fx.particles.emit(b.to,{count:i===2?33:15,speed:i===2?4:2.1,color:i===2?0xffd878:0xffebba,life:.48,size:.06,gravity:4.0,drag:1.3});
        if(i===2&&!this.impact){
          this.impact=true;
          d.audio.thud();
          d.fx.shockwave(b.to,0xffd878,.38,1.15,true);
          d.cam.shake(.23,.27);
          d.popup("BOOK BARRAGE!",this.v3.set(target.x,2.7,.35),"#ffda85");
          this.landSuperHit(target.hp,dir,3.0,4.3);
        }
      }
    }
    const middle=(s.x+target.x)/2, spread=Math.abs(s.x-target.x);
    this.camLook.set(middle,1.36,.18);
    this.camPos.set(middle-dir*.32,2.13,Math.max(4.6,spread*.93+3.35));
    d.cam.set(this.camPos,this.camLook,3,45);
    if(t>=2.62)this.done=true;
  }
  dispose(){
    this.d.scene.remove(this.root);
    const geos=new Set(),mats=new Set();
    this.root.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)mats.add(o.material)});
    for(const g of geos)g.dispose();
    for(const m of mats)m.dispose();
  }
}
