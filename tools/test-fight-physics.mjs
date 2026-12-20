import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const source=readFileSync(new URL("../src/engine/runtime/fight-physics.js",import.meta.url),"utf8");
const {approachFightSpeed,strikeDrive,integrateFightBody,separateFighters}=
  new Function(source+"\nreturn {approachFightSpeed,strikeDrive,integrateFightBody,separateFighters}")();
const dt=1/60;
const body=(x,vx=0)=>({
  x,y:0,vx,vy:0,grounded:true,landings:0,walkDistance:0,state:"walk",facing:x>0?-1:1,
  onLand(){this.grounded=true;this.landings++;}
});

test("ground speed ramps without overshoot and brakes to rest",()=>{
  let speed=0;
  for(let i=0;i<3;i++) {
    const next=approachFightSpeed(speed,2.25,46,dt);
    assert(next>speed && next<=2.25);
    speed=next;
  }
  assert.equal(speed,2.25);
  for(let i=0;i<3;i++)speed=approachFightSpeed(speed,0,55,dt);
  assert.equal(speed,0);
});
test("extension keeps total startup travel and first active frame",()=>{
  for(let startup=0;startup<=45;startup++) {
    let sum=0;
    for(let i=1;i<=startup+1;i++)sum+=strikeDrive(i,startup);
    assert(Math.abs(sum-startup-1)<1e-9);
    assert.equal(strikeDrive(startup+2,startup),1);
  }
});
test("jump rises and lands once at the same height",()=>{
  const f=Object.assign(body(0),{grounded:false,state:"jump",vy:7.6});
  let top=0;
  for(let i=0;i<60;i++){
    integrateFightBody(f,dt,6.5);
    top=Math.max(top,f.y);
    assert(f.y>=0);
  }
  assert(Math.abs(top-7.6*7.6/48)<.001);
  assert.equal(f.landings,1);
  assert.equal(f.y,0);
  assert.equal(f.vy,0);
});
for(const dir of [-1,1]) {
  test("wall, grounded contact and airborne rebound "+dir,()=>{
    const a=body(dir*6.5,dir*2), b=body(dir*6.3,dir*2);
    integrateFightBody(a,dt,6.5);
    assert.equal(a.vx,0);
    assert.equal(a.walkDistance,0);
    separateFighters(a,b,.72,6.5);
    assert(Math.abs(Math.abs(a.x-b.x)-.72)<1e-9);
    assert(Math.max(Math.abs(a.x),Math.abs(b.x))<=6.5);
    Object.assign(a,{state:"knockdown",grounded:false,y:.8,vy:1,vx:dir*4});
    integrateFightBody(a,dt,6.5);
    assert(a.vx*dir<0 && Math.abs(a.vx)<1);
    for(let i=0;i<40&&!a.grounded;i++)integrateFightBody(a,dt,6.5);
    assert.equal(a.landings,1);
    assert(Math.abs(a.vx)<.7);
  });
}
test("jump-over clearance is gradual and symmetric",()=>{
  const gap=(height,swap)=>{
    const a=body(0), b=Object.assign(body(.01),{y:height,grounded:false});
    separateFighters(swap?b:a,swap?a:b,.72,6.5);
    return b.x-a.x;
  };
  const partial=gap(.77,false);
  assert(partial>.01 && partial<.72);
  assert.equal(partial,gap(.77,true));
  assert.equal(gap(1.1,false),.01);
});
