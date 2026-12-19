import fs from 'node:fs';
export function addDhruvSinger(main,roster,html,one,objectAt){
 const id='dhruv_singer',rev='dhruv_singer-v1524-mic2',q=s=>'\x60'+s+'\x60';
 const profile={id,name:'Dhruv',fullName:'Dhruv',party:'Team Encore',accent:'#c7a5ff',
  look:{scale:1,glasses:false,beardStyle:'none',hair:0x2b242d,top:0x273153,pants:0x262834,shoes:0xf6e9e1},
  modelHeight:.99,headScale:1,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:true,
  moveNames:{jab:'QUICK VERSE!',cross:'BACKBEAT!',kick:'STAGE KICK!',uppercut:'KEY CHANGE!'},
  superName:'HIGH NOTE ENCORE',superDesc:'Dhruv raises the mic and sings a rising riff. Three sound waves cross the stage, and the sustained high note lands the hit.',
  introLine:'Mic check.',winLine:'That was the encore.',facePhoto:'faces/dhruv_singer.webp?v='+rev,
  dance:{label:'ONE MORE SONG!',colors:[0xf6ad86,0xffdfb5,0x733e53]}};
 const entry=JSON.stringify(profile).replace('"look":{','"look":{...io,');
 const moves=objectAt(main,'ravi:{',main.indexOf('Xm={'));
 const hits=objectAt(main,'ravi:{',main.indexOf('},Zm={'));
 const fx=fs.readFileSync(new URL('./dhruv-encore.js',import.meta.url),'utf8');
 for(const [a,b] of [
   ['r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`,`aryan`,`tushar`,`dwayne`)','r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`,`aryan`,`tushar`,`dwayne`,`dhruv_singer`)'],
   [',...oo()};function oo()',',dhruv_singer:'+entry+',...oo()};function oo()'],
   ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),dhruv_singer:xp(`dhruv_singer.glb`).split("?")[0]+"?v='+rev+'",'],
   ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),dhruv_singer:up(bp,`dhruv_singer.glb`).split("?")[0]+"?v='+rev+'",'],
   ['},Zm={',',dhruv_singer:'+moves+'},Zm={'],
   ['},Qm={',',dhruv_singer:'+hits+'},Qm={'],
   ['var EC={',fx+'\nvar EC={dhruv_singer:DhruvEncore,'],
   ['Qk={dwayne:','Qk={dhruv_singer:'+q('/faces/dhruv_singer.webp?v='+rev)+',dwayne:'],
   ['var Eh={dwayne:','var Eh={dhruv_singer:`DHRUV`,dwayne:'],
   ['},Dh={dwayne:','},Dh={dhruv_singer:`Dhruv`,dwayne:'],
   ['var Bh={dwayne:','var Bh={dhruv_singer:{hype:`HIGH NOTE ENCORE!`,spin:`That last note really carried.`,ticker:`Dhruv brings a concert to the arena.`},dwayne:'],
   ['},Vh={dwayne:','},Vh={dhruv_singer:[`The mic still works.`,`One more verse.`],dwayne:'],
   ['var Uh={dwayne:','var Uh={dhruv_singer:[`Mic ready.`,`Mic check.`],dwayne:'],
   ['dwayne:`DWAYNE OPENS THE TERMINAL!`','dhruv_singer:`DHRUV TAKES THE STAGE!`,dwayne:`DWAYNE OPENS THE TERMINAL!`'],
   ['dwayne:`DWAYNE GLITCHES TO VICTORY!`','dhruv_singer:`DHRUV WINS WITH THE ENCORE!`,dwayne:`DWAYNE GLITCHES TO VICTORY!`'],
   ['-softglow1-dwayne-v1520-fit2`).catch','-softglow1-dwayne-v1520-fit2-'+rev+'`).catch']
 ])main=one(main,a,b);
 roster=one(roster,'`kenneth`,`abhishek`,`aryan`,`tushar`,`dwayne`]','`kenneth`,`abhishek`,`aryan`,`tushar`,`dwayne`,`dhruv_singer`]');
 const url=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
 if(!url||html.split(url).length!==3)throw Error('Missing shared app URL');
 return {main,roster,html:html.replaceAll(url,url+'-'+rev)};
}
