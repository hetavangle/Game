import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {N as Group, xt as Vec, rt as Quaternion} from "../public/assets/three-JO4bes34.js";

const source=readFileSync(new URL("../src/engine/runtime/04-local-profile-and-fighter-assets.js", import.meta.url),"utf8");
const method=source.slice(source.indexOf("    reachGrip("),source.indexOf("    headWorld("));
const reach=new Function("O","Ve","return ({"+method+"}).reachGrip")(Vec,Quaternion);
for(const dir of [-1,1])for(const side of ["l","r"]){
  test("Prop grip preserves arm lengths and palm direction "+dir+" "+side,()=>{
    const root=new Group(),upper=new Group(),lower=new Group(),wrist=new Group();
    root.add(upper);upper.add(lower);lower.add(wrist);
    root.rotation.y=dir*1.32;
    root.position.set(dir*1.6,1.3,0);
    lower.position.y=-.31;
    wrist.position.z=.29;
    const prefix=side==="l"?"Left":"Right";
    const rig={root,hands:{[side]:wrist},handWorld:(_,v)=>wrist.getWorldPosition(v),
      j:{[prefix+"Arm"]:{bone:upper},[prefix+"ForeArm"]:{bone:lower}}};
    const goal=new Vec(dir*1.91,1.17,.12),aim=new Vec(dir,.3,0).normalize();
    reach.call(rig,side,goal,1,aim);
    const point=wrist.getWorldPosition(new Vec());
    assert.ok(point.distanceTo(goal)<1e-6);
    assert.ok(new Vec(0,1,0).applyQuaternion(wrist.getWorldQuaternion(new Quaternion())).distanceTo(aim)<1e-6);
    // Real models have a knuckle offset from the wrist pivot.
    const knuckle=new Group();
    knuckle.position.set(.01,.086,.005);
    wrist.add(knuckle);
    rig.handWorld=(_,v)=>knuckle.getWorldPosition(v);
    reach.call(rig,side,goal,1,aim);
    assert.ok(knuckle.getWorldPosition(point).distanceTo(goal)<1e-6);
    const thumb=new Vec(0,0,dir);
    rig.handWorld=(_,v)=>wrist.getWorldPosition(v);
    reach.call(rig,side,goal,1,aim,thumb);
    const rigidThumb=new Vec(side==="l"?-1:1,0,0).applyQuaternion(wrist.getWorldQuaternion(new Quaternion()));
    assert.ok(rigidThumb.dot(thumb)>.999);
    assert.ok(wrist.getWorldPosition(point).distanceTo(goal)<1e-6);
    rig.handWorld=(_,v)=>knuckle.getWorldPosition(v);
    const index=new Group(),pinky=new Group();
    wrist.add(index,pinky);
    index.position.copy(knuckle.position).add(new Vec(.02,0,0));
    pinky.position.copy(knuckle.position).sub(new Vec(.04,0,0));
    rig.fingers={[side]:[[{bone:index}],[],[],[{bone:pinky}]]};
    reach.call(rig,side,goal,1,aim,thumb);
    const across=index.getWorldPosition(new Vec()).sub(pinky.getWorldPosition(new Vec()));
    assert.ok(across.projectOnPlane(aim).normalize().dot(thumb)>.999);
    assert.ok(knuckle.getWorldPosition(point).distanceTo(goal)<1e-6);
    reach.call(rig,side,new Vec(20,1.3,0));
    assert.ok(wrist.getWorldPosition(point).distanceTo(root.position)<.6);
    assert.equal(lower.position.length(),.31);
    assert.equal(wrist.position.length(),.29);
  });
}
