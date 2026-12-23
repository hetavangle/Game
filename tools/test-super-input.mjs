import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const read=name=>readFileSync(new URL("../src/engine/runtime/"+name+".js",import.meta.url),"utf8");
const fighter=read("07-commentary-and-effects");
const combat=read("14-combat-loop-and-cpu");
const movement=read("13-combat-movement-and-scene");
const {Fighter,Bot,step,allowed,startSuper,blockSuper,finishSuper}=new Function(`
  const st=1/60,j=6,Gm={},k=(obj,key,value)=>obj[key]=value;
  const wE=()=>[],EE=()=>{},et=()=>({moveX:0,super:false}),BD=()=>{},A=()=>{},OC=()=>({done:false,parried:false,onImpact:null,dispose(){}});
  const localStrikeStyles={},skillAudio=audio=>audio,scoreSkill=()=>()=>{},pushMotion=()=>{},superImpactBurst=()=>{},rs=()=>null,qn={},ir={},Ta=()=>false,YD=150;
  ${read("fight-physics")}
  ${fighter.slice(fighter.indexOf("var superInputFrames ="),fighter.indexOf("  Sh = {"))}
  endOfFighters=null;
  ${movement.slice(movement.indexOf("function _E("),movement.indexOf("var yE ="))}
  ${movement.slice(movement.indexOf("var DE ="),movement.indexOf("function kE("))}
  class Match {
    ${combat.slice(combat.indexOf("    step() {"),combat.indexOf("    emit(e) {"))}
    ${combat.slice(combat.indexOf("    blockSuper("),combat.indexOf("    showSuperWindup("))}
    ${combat.slice(combat.indexOf("    startSuper("),combat.indexOf("    startGrapple("))}
    ${combat.slice(combat.indexOf("    finishSuper("),combat.indexOf("    startS400("))}
    ${combat.slice(combat.indexOf("    superAllowed("),combat.indexOf("    triggerSuper("))}
  }
  return {Fighter:xh,Bot:OE,step:Match.prototype.step,allowed:Match.prototype.superAllowed,
    startSuper:Match.prototype.startSuper,blockSuper:Match.prototype.blockSuper,finishSuper:Match.prototype.finishSuper};
`)();

function setup(side=0){
  const fighters=[0,1].map(i=>new Fighter(i,{walkFwd:3,walkBack:2,jumpV:8,jumpVx:3},i?1:-1));
  const player=fighters[side],other=fighters[1-side],events=[];
  player.meter=100;
  const game={fighters,playerSide:side,phase:"fight",hitStop:0,calm:0,ctx:{input:{}},bot:{},
    match:{tick:()=>false},emit(){},showSuperWindup(){},checkBoredom(){},
    startSuper(i,styled){events.push([i,styled]);fighters[i].meter=0;},
    blockSuper(i){events.push(["blocked",i]);fighters[i].meter=0;}};
  function tick(input={},cpu={}){
    game.ctx.input.poll=()=>({moveX:0,...input});
    game.bot.think=()=>({moveX:0,...cpu});
    step.call(game);
  }
  function advance(n){for(let i=0;i<n;i++)tick();}
  return {player,other,events,tick,advance,ready:()=>allowed.call(game,side)};
}

for(const side of [0,1]){
  test("super survives a simultaneous jump on side "+side,()=>{
    const {tick,advance,events,ready}=setup(side);
    assert.ok(ready());
    tick({super:true,styleSuper:true},{up:true});
    advance(60);
    assert.deepEqual(events,[[side,true]]);
  });
  test("recovery buffer survives the opponent jumping on side "+side,()=>{
    const {player,tick,advance,events}=setup(side);
    player.state="blockstun";player.stun=6;
    tick({super:true});
    tick({},{up:true});
    advance(65);
    assert.deepEqual(events,[[side,false]]);
  });
  test("same-frame competing super favors player without starting opponent windup on side "+side,()=>{
    const {player,other,tick,advance,events}=setup(side);
    other.meter=100;
    tick({super:true},{super:true});
    assert.ok(player.superWindup>0);
    assert.equal(other.superWindup,0);
    assert.equal(allowed.call({fighters:side?[other,player]:[player,other],playerSide:side,phase:"fight"},1-side),false);
    advance(20);
    assert.deepEqual(events,[[side,false]]);
  });
}
test("a tap during a jump waits for landing",()=>{
  const {tick,advance,events}=setup();
  tick({},{up:true});
  tick({super:true});
  advance(18);
  assert.deepEqual(events,[]);
  advance(50);
  assert.deepEqual(events,[[0,false]]);
});
test("a second press during windup cannot change the selected super",()=>{
  const {tick,advance,events}=setup();
  tick({super:true,styleSuper:true});
  tick({super:true});
  advance(20);
  assert.deepEqual(events,[[0,true]]);
});
test("undercharged taps expire and blocking still beats super",()=>{
  const {tick,advance,player,events}=setup();
  player.meter=99;
  tick({super:true});
  player.meter=100;
  advance(65);
  assert.deepEqual(events,[]);
  tick({super:true});
  for(let i=0;i<15;i++)tick({},{moveX:1});
  assert.deepEqual(events,[["blocked",0]]);
});
test("a stale tap never fires after a long knockdown",()=>{
  const {tick,advance,other,events}=setup();
  other.forceState("knockdown");
  tick({super:true});
  advance(100);
  assert.deepEqual(events,[]);
});
test("round reset clears a pending windup",()=>{
  const {tick,advance,player,events}=setup();
  tick({super:true});
  assert.ok(player.superWindup>0);
  player.reset(-1);
  advance(30);
  assert.deepEqual(events,[]);
});
test("classic super still fires immediately",()=>{
  const {tick,other,events}=setup();
  other.classic=true;
  tick({super:true});
  assert.deepEqual(events,[[0,false]]);
});
test("opponent already winding up prevents a competing windup",()=>{
  const {player,other,tick,ready}=setup(0);
  other.meter=100;
  other.beginSuperWindup(8);
  assert.equal(ready(),false);
  tick({super:true});
  assert.equal(player.superWindup,0);
  assert.equal(other.superWindup,7);
});
test("CPU never counter-supers or re-rolls block during player windup",()=>{
  const player=new Fighter(0,{walkFwd:3,walkBack:2,jumpV:8,jumpVx:3},-1);
  const cpu=new Fighter(1,{walkFwd:3,walkBack:2,jumpV:8,jumpVx:3},1);
  player.meter=100;cpu.meter=100;
  player.beginSuperWindup(15);
  let rolls=0;
  const bot=new Bot("hard",()=>{rolls++;return .99;});
  const first=bot.think(cpu,player,1/60);
  assert.equal(first.super,false);
  assert.notEqual(bot.plan.kind,"super");
  assert.equal(rolls,1);
  bot.sinceDecision=99;
  const second=bot.think(cpu,player,1/60);
  assert.equal(second.super,false);
  assert.equal(rolls,1);
});
test("CPU cancels a queued super plan once the player enters windup",()=>{
  const player=new Fighter(0,{walkFwd:3,walkBack:2,jumpV:8,jumpVx:3},-1);
  const cpu=new Fighter(1,{walkFwd:3,walkBack:2,jumpV:8,jumpVx:3},1);
  player.meter=100;cpu.meter=100;
  const bot=new Bot("hard",()=>0);
  bot.setPlan("super",.1);
  player.beginSuperWindup(15);
  assert.equal(bot.execute(cpu,player).super,false);
  bot.sinceDecision=99;
  bot.decide(cpu,player);
  assert.notEqual(bot.plan.kind,"super");
});
test("expired airborne wait cleans up superWait, superFire, and superWindup",()=>{
  const {player,other,tick,advance,events}=setup(0);
  tick({super:true});
  other.startJump(0);
  for(let i=0;i<80;i++){
    other.y=1.2;other.vy=0;
    tick();
  }
  assert.deepEqual(events,[]);
  assert.equal(player.superWindup,0);
  assert.equal(player.superFire,false);
  assert.equal(player.superWait,0);
  assert.equal(player.superBuffer,0);
  assert.equal(player.meter,100);
  advance(1);
  assert.equal(player.superWait,0);
});
test("tapping super during player knockdown does not buffer a wakeup super",()=>{
  const {player,tick,advance,events}=setup(0);
  player.forceState("knockdown");
  player.downFrames=40;
  tick({super:true});
  assert.equal(player.superBuffer,0);
  advance(40);
  assert.deepEqual(events,[]);
});
test("startSuper, blockSuper, and finishSuper clear stale super state and UI locks",()=>{
  const fighters=[0,1].map(i=>new Fighter(i,{walkFwd:3,walkBack:2,jumpV:8,jumpVx:3},i?1:-1));
  const cleared=[];
  const game={
    fighters,playerSide:0,phase:"fight",styles:[null,null],radars:[null,null],
    ctx:{
      input:{clearEdges:()=>cleared.push("edges"),clearTouchButtons:()=>cleared.push("buttons")},
      hud:{superBanner(){},setVignette(){},setSuperView:v=>cleared.push(["superView",v]),popup(){},say(){}},
      arena:{setMood(){},setLook(){}},
      audio:{playClip(){},stopClip(){}},
      news:{event(){}},
      portraits:{},scene:{},cam:{punch(){}},fx:{},cine:null,toScreen:()=>({x:0,y:0})
    },
    rigs:[{},{}],emit(){},setPhase(p){this.phase=p;},startS400(){},endS400(){},endFinisher(){},screenSide:s=>s
  };
  fighters[0].meter=100;fighters[0].superWindup=5;fighters[0].superBuffer=12;
  fighters[1].meter=100;fighters[1].superWindup=4;fighters[1].superBuffer=10;fighters[1].holdingBack=true;
  startSuper.call(game,0,false);
  assert.equal(fighters[0].superWindup,0);
  assert.equal(fighters[0].superBuffer,0);
  assert.equal(fighters[1].superWindup,0);
  assert.equal(fighters[1].superBuffer,0);
  assert.equal(fighters[1].holdingBack,false);
  assert.equal(game.phase,"super");
  fighters[0].superBuffer=9;fighters[1].superWait=30;
  finishSuper.call(game);
  assert.equal(fighters[0].superBuffer,0);
  assert.equal(fighters[1].superWait,0);
  assert.ok(cleared.includes("edges"));
  assert.ok(cleared.includes("buttons"));
  assert.ok(cleared.some(x=>Array.isArray(x)&&x[0]==="superView"&&x[1]===false));
  fighters[0].meter=100;fighters[0].superWindup=3;fighters[0].superBuffer=15;fighters[0].superFire=true;fighters[0].superWait=8;
  game.showSuperBlocked=()=>{};
  blockSuper.call(game,0);
  assert.equal(fighters[0].meter,0);
  assert.equal(fighters[0].superWindup,0);
  assert.equal(fighters[0].superBuffer,0);
  assert.equal(fighters[0].superFire,false);
  assert.equal(fighters[0].superWait,0);
});
