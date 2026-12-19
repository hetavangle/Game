import fs from 'node:fs';
export function addTushar(main,roster,html,one,objectAt){
 const id='tushar',rev='tushar-v1454',q=s=>'\x60'+s+'\x60';
 const profile={id,name:'Tushar',fullName:'Tushar',party:'Team On Call',accent:'#a795ff',
  look:{scale:1,glasses:false,beardStyle:'none',hair:0x2b242d,top:0x273153,pants:0x262834,shoes:0xf6e9e1},
  modelHeight:1.01,headScale:1,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:true,
  moveNames:{jab:'QUICK RING!',cross:'CALL BACK!',kick:'DROP CALL!',uppercut:'SPEAKER MODE!'},
  superName:'JOSHUA ATTACK',superDesc:'Tushar takes a call, then sends two huge JOSHUA! bursts across the arena.',
  introLine:'Hello? Joshua?',winLine:'Call ended.',facePhoto:'faces/tushar.webp?v='+rev,
  dance:{label:'CALL COMPLETE!',colors:[0xf6ad86,0xffdfb5,0x733e53]}};
 const entry=JSON.stringify(profile).replace('"look":{','"look":{...io,');
 const moves=objectAt(main,'ravi:{',main.indexOf('Xm={'));
 const hits=objectAt(main,'ravi:{',main.indexOf('},Zm={'));
 const fx=fs.readFileSync(new URL('./tushar-joshua-attack.js',import.meta.url),'utf8');
 for(const [a,b] of [
   ['r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`,`aryan`)','r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`,`aryan`,`tushar`)'],
   [',...oo()};function oo()',',tushar:'+entry+',...oo()};function oo()'],
   ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),tushar:xp(`tushar.glb`).split("?")[0]+"?v='+rev+'",'],
   ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),tushar:up(bp,`tushar.glb`).split("?")[0]+"?v='+rev+'",'],
   ['},Zm={',',tushar:'+moves+'},Zm={'],
   ['},Qm={',',tushar:'+hits+'},Qm={'],
   ['var EC={',fx+'\nvar EC={tushar:TusharJoshuaAttack,'],
   ['Qk={aryan:','Qk={tushar:'+q('/faces/tushar.webp?v='+rev)+',aryan:'],
   ['var Eh={aryan:','var Eh={tushar:`TUSHAR`,aryan:'],
   ['},Dh={aryan:','},Dh={tushar:`Tushar`,aryan:'],
   ['var Bh={aryan:','var Bh={tushar:{hype:`JOSHUA ATTACK!`,spin:`That call really carried.`,ticker:`Tushar turns two JOSHUA shouts into comic-book knockback.`},aryan:'],
   ['},Vh={aryan:','},Vh={tushar:[`That call went to voicemail.`,`Must be a bad line.`],aryan:'],
   ['var Uh={aryan:','var Uh={tushar:[`Phone ready.`,`Hello? Joshua?`],aryan:'],
   ['aryan:`ARYAN HITS ENTER!`','tushar:`TUSHAR IS ON THE LINE!`,aryan:`ARYAN HITS ENTER!`'],
   ['aryan:`ARYAN COMPLETES THE PROMPT!`','tushar:`TUSHAR ENDS THE CALL!`,aryan:`ARYAN COMPLETES THE PROMPT!`'],
   ['abhishek-v1435-creamko-fit2-aryan-v1443`).catch','abhishek-v1435-creamko-fit2-aryan-v1443-'+rev+'`).catch']
 ])main=one(main,a,b);
 roster=one(roster,'`kenneth`,`abhishek`,`aryan`]','`kenneth`,`abhishek`,`aryan`,`tushar`]');
 const url=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
 if(!url||html.split(url).length!==3)throw Error('Missing shared app URL');
 return {main,roster,html:html.replaceAll(url,url+'-'+rev)};
}
