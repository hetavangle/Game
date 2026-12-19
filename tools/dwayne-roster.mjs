import fs from 'node:fs';
export function addDwayne(main,roster,html,one,objectAt){
 const id='dwayne',rev='dwayne-v1520-fit2',q=s=>'\x60'+s+'\x60';
 const profile={id,name:'Dwayne',fullName:'Dwayne',party:'Team Glitch',accent:'#84ffb4',
  look:{scale:1,glasses:false,beardStyle:'none',hair:0x2b242d,top:0x273153,pants:0x262834,shoes:0xf6e9e1},
  modelHeight:.94,headScale:1,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:true,
  moveNames:{jab:'QUICK PATCH!',cross:'BUFFER SWAP!',kick:'SYSTEM KICK!',uppercut:'GLITCH RISE!'},
  superName:'HACK ATTACK',superDesc:'Dwayne opens a fictional terminal and launches three green glitch pulses.',
  introLine:'Poori duniya ko hack kar dunga!',winLine:'Round complete.',facePhoto:'faces/dwayne.webp?v='+rev,
  dance:{label:'ROUND COMPLETE!',colors:[0xf6ad86,0xffdfb5,0x733e53]}};
 const entry=JSON.stringify(profile).replace('"look":{','"look":{...io,');
 const moves=objectAt(main,'ravi:{',main.indexOf('Xm={'));
 const hits=objectAt(main,'ravi:{',main.indexOf('},Zm={'));
 const fx=fs.readFileSync(new URL('./dwayne-hack-attack.js',import.meta.url),'utf8');
 for(const [a,b] of [
   ['r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`,`aryan`,`tushar`)','r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`,`aryan`,`tushar`,`dwayne`)'],
   [',...oo()};function oo()',',dwayne:'+entry+',...oo()};function oo()'],
   ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),dwayne:xp(`dwayne.glb`).split("?")[0]+"?v='+rev+'",'],
   ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),dwayne:up(bp,`dwayne.glb`).split("?")[0]+"?v='+rev+'",'],
   ['},Zm={',',dwayne:'+moves+'},Zm={'],
   ['},Qm={',',dwayne:'+hits+'},Qm={'],
   ['var EC={',fx+'\nvar EC={dwayne:DwayneHackAttack,'],
   ['Qk={tushar:','Qk={dwayne:'+q('/faces/dwayne.webp?v='+rev)+',tushar:'],
   ['var Eh={tushar:','var Eh={dwayne:`DWAYNE`,tushar:'],
   ['},Dh={tushar:','},Dh={dwayne:`Dwayne`,tushar:'],
   ['var Bh={tushar:','var Bh={dwayne:{hype:`HACK ATTACK!`,spin:`That terminal has serious stage presence.`,ticker:`Dwayne launches three glowing arcade glitch pulses.`},tushar:'],
   ['},Vh={tushar:','},Vh={dwayne:[`Fake terminal, real scoreboard.`,`Time for another round.`],tushar:'],
   ['var Uh={tushar:','var Uh={dwayne:[`Terminal ready.`,`Poori duniya ko hack kar dunga!`],tushar:'],
   ['tushar:`TUSHAR IS ON THE LINE!`','dwayne:`DWAYNE OPENS THE TERMINAL!`,tushar:`TUSHAR IS ON THE LINE!`'],
   ['tushar:`TUSHAR ENDS THE CALL!`','dwayne:`DWAYNE GLITCHES TO VICTORY!`,tushar:`TUSHAR ENDS THE CALL!`'],
   ['-softglow1`).catch','-softglow1-'+rev+'`).catch']
 ])main=one(main,a,b);
 roster=one(roster,'`kenneth`,`abhishek`,`aryan`,`tushar`]','`kenneth`,`abhishek`,`aryan`,`tushar`,`dwayne`]');
 const url=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
 if(!url||html.split(url).length!==3)throw Error('Missing shared app URL');
 return {main,roster,html:html.replaceAll(url,url+'-'+rev)};
}
