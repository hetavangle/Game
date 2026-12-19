import fs from 'node:fs';

export function addAbhishek(main,roster,html,one,objectAt){
 const id='abhishek', rev='abhishek-v1435', q=x=>'\x60'+x+'\x60';
 const profile={
   id,name:'Abhishek',fullName:'Abhishek',party:'Goodies Delegation',accent:'#ffd189',
   look:{scale:1,glasses:false,beardStyle:'none',hair:0x251f23,top:0x394761,pants:0x282b3a,shoes:0xefebe7},
   modelHeight:1.01,headScale:1,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:true,
   moveNames:{jab:'QUICK GREETING!',cross:'FIRM HANDSHAKE!',kick:'RED CARPET KICK!',uppercut:'SPECIAL DELIVERY!'},
   superName:'AMBASSADOR KE SAMNE',superDesc:'Pehle greeting, phir goodies! Abhishek presents and tosses four ribbon-wrapped gift boxes in a six-second super.',
   introLine:'Ambassador ke samne, zara tameez se!',winLine:'Goodies sabke liye!',
   facePhoto:'faces/abhishek.webp?v='+rev,dance:{label:'GOODIES SABKE LIYE!',colors:[0xffcd75,0x72fcc3,0xf07589]}
 };
 const entry=JSON.stringify(profile).replace('"look":{','"look":{...io,');
 const moves=objectAt(main,'ravi:{',main.indexOf('Xm={'));
 const hits=objectAt(main,'ravi:{',main.indexOf('},Zm={'));
 const skill=fs.readFileSync(new URL('./abhishek-ambassador.js',import.meta.url),'utf8');
 for(const [a,b] of [
  ['r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`)','r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`)'],
  [',...oo()};function oo()',',abhishek:'+entry+',...oo()};function oo()'],
  ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),abhishek:xp(`abhishek.glb`).split("?")[0]+"?v='+rev+'-fit2",'],
  ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),abhishek:up(bp,`abhishek.glb`).split("?")[0]+"?v='+rev+'-fit2",'],
  ['},Zm={',',abhishek:'+moves+'},Zm={'],
  ['},Qm={',',abhishek:'+hits+'},Qm={'],
  ['var EC={',skill+'\nvar EC={abhishek:AbhishekAmbassador,'],
  ['Qk={kenneth:','Qk={abhishek:'+q('/faces/abhishek.webp?v='+rev)+',kenneth:'],
  ['var Eh={kenneth:','var Eh={abhishek:`ABHISHEK`,kenneth:'],
  ['},Dh={kenneth:','},Dh={abhishek:`Abhishek`,kenneth:'],
  ['var Bh={kenneth:','var Bh={abhishek:{hype:`AMBASSADOR KE SAMNE! Goodies sabke liye!`,spin:`That is one generous delegation.`,ticker:`Abhishek turns the arena into a gift reception.`},kenneth:'],
  ['},Vh={kenneth:','},Vh={abhishek:[`Next time, gift receipt bhi lana.`,`That one was not on the guest list.`],kenneth:'],
  ['var Uh={kenneth:','var Uh={abhishek:[`Sabko goodies milenge.`,`Ambassador ke samne, zara tameez se!`],kenneth:'],
  ['kenneth:`KENNETH TAKES THE SKY!`','abhishek:`ABHISHEK DELIVERS IN STYLE!`,kenneth:`KENNETH TAKES THE SKY!`'],
  ['kenneth:`KENNETH CLEARED FOR VICTORY!`','abhishek:`ABHISHEK WINS AT THE RECEPTION!`,kenneth:`KENNETH CLEARED FOR VICTORY!`'],
  ['kenneth-v1424-tx2-supers5-pose1`','kenneth-v1424-tx2-supers5-pose1-'+rev+'`']
 ]) main=one(main,a,b);
 roster=one(roster,'`kenneth`]','`kenneth`,`abhishek`]');
 const url=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
 if(!url||html.split(url).length!==3)throw Error('Missing shared URL in import map');
 html=html.replaceAll(url,url+'-'+rev);
 return {main,roster,html};
}
