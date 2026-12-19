import fs from 'node:fs';
export function addKenneth(main,roster,html,one,objectAt){
  const id='kenneth', tag='kenneth-v1424', q=x=>'\x60'+x+'\x60';
  const profile={
    id,name:'Kenneth',fullName:'Kenneth',party:'Team Sky Circuit',accent:'#6dffdf',
    look:{scale:1,glasses:false,beardStyle:'none',hair:0x221e27,top:0x223c4a,pants:0x222939,shoes:0xe8eef7},
    modelHeight:1.01,headScale:1,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:true,
    moveNames:{jab:'QUICK INPUT!',cross:'HARD RESET!',kick:'SKY KICK!',uppercut:'LIFT OFF!',roundhouse:'ROTOR SWEEP!',finisher:'FULL THROTTLE!'},
    superName:'DRONE SWARM',superDesc:'Kenneth raises his transmitter and sends five glowing toy drones sweeping across the arena.',
    introLine:'Kenneth here. Transmitter ready.',winLine:'Back to the hangar.',
    facePhoto:'faces/kenneth.webp?v='+tag,dance:{label:'CLEARED FOR TAKEOFF!',colors:[0x69ffe3,0xffb849,0x51bbff]}
  };
  const moves=objectAt(main,'ravi:{',main.indexOf('Xm={'));
  const hits=objectAt(main,'ravi:{',main.indexOf('},Zm={'));
  const code=fs.readFileSync(new URL('./kenneth-drone-swarm.js',import.meta.url),'utf8');
  const entry=JSON.stringify(profile).replace('"look":{','"look":{...io,');
  for(const [from,to] of [
    ['r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`)','r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`)'],
    [',...oo()};function oo()',',kenneth:'+entry+',...oo()};function oo()'],
    ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),kenneth:xp(`kenneth.glb`).split("?")[0]+"?v='+tag+'-fit2",'],
    ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),kenneth:up(bp,`kenneth.glb`).split("?")[0]+"?v='+tag+'-fit2",'],
    ['},Zm={',',kenneth:'+moves+'},Zm={'],
    ['},Qm={',',kenneth:'+hits+'},Qm={'],
    ['var EC={',code+'\nvar EC={kenneth:KennethDroneSwarm,'],
    ['Qk={hetav:','Qk={kenneth:'+q('/faces/kenneth.webp?v='+tag)+',hetav:'],
    ['var Eh={hetav:','var Eh={kenneth:`KENNETH`,hetav:'],
    ['},Dh={hetav:','},Dh={kenneth:`Kenneth`,hetav:'],
    ['var Bh={hetav:','var Bh={kenneth:{hype:`DRONE SWARM! Kenneth is live on the sticks!`,spin:`That is a whole sky full of trouble.`,ticker:`Kenneth brings the swarm to the arena.`},hetav:'],
    ['},Vh={hetav:','},Vh={kenneth:[`Back to the hangar.`,`We will be back in the air.`],hetav:'],
    ['var Uh={hetav:','var Uh={kenneth:[`Transmitter ready.`,`Bring on the swarm.`],hetav:'],
    ['hetav:`HETAV MAKES HEADLINES!`','kenneth:`KENNETH TAKES THE SKY!`,hetav:`HETAV MAKES HEADLINES!`'],
    ['hetav:`HETAV WINS THE NEWS CYCLE!`','kenneth:`KENNETH CLEARED FOR VICTORY!`,hetav:`HETAV WINS THE NEWS CYCLE!`'],
    ['this.fighters.forEach((f,j)=>HetavTrackAttack(f,this.rigs[j],this.phase))','this.fighters.forEach((f,j)=>{const rig=this.rigs[j];HetavTrackAttack(f,rig,this.phase);if(f.char.id==="kenneth")KennethHold(rig,this.phase==="super"&&this.superCaster===j)})'],
    ['showsClip(e){let t=this.fighters[e];','showsClip(e){let t=this.fighters[e];if(t.char.id==="kenneth"&&this.phase==="fight"&&["idle","walk","crouch","blockstun"].includes(t.state))return false;'],
    ['a=iu(t,{time:this.time,threatened:i}),o=14;','a=iu(t,{time:this.time,threatened:i}),o=14;if(t.char.id==="kenneth"&&this.phase==="fight"&&["idle","walk","crouch","blockstun"].includes(t.state))return{pose:KennethReady(a,this.time,t.state==="blockstun"||t.holdingBack&&i?"guard":t.state),rate:t.state==="walk"?19:16};'],
    ['r.blendTo(i?ql(zN,t):nu(zN+n*1.9,t),6,e)','r.blendTo(t==="kenneth"?KennethReady(ql(zN,t),zN):i?ql(zN,t):nu(zN+n*1.9,t),6,e);if(t==="kenneth")KennethHold(r)'],
    ['sw.js?b=20261217a-deepam-1-books-shade-1-eclipse2-hair1-hetav-v1413','sw.js?b=20261217a-deepam-1-books-shade-1-eclipse2-hair1-hetav-v1413-'+tag+'-tx2-supers5-pose1']
  ])main=one(main,from,to);
  roster=one(roster,'`deepam_schoolboy`,`shade`,`hetav`]','`deepam_schoolboy`,`shade`,`hetav`,`kenneth`]');
  const url=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
  if(!url||html.split(url).length!==3)throw Error('Missing shared URL in import map');
  html=html.replaceAll(url,url+'-'+tag+'-tx2-supers5-pose1');
  return {main,roster,html};
}
