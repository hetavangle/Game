import fs from 'node:fs';
export function addAryan(main,roster,html,one,objectAt){
 const id='aryan',rev='aryan-v1443',q=s=>'\x60'+s+'\x60';
 const profile={id,name:'Aryan',fullName:'Aryan',party:'Team Terminal',accent:'#f6ad86',
  look:{scale:1,glasses:false,beardStyle:'none',hair:0x2b242d,top:0x273153,pants:0x262834,shoes:0xf6e9e1},
  modelHeight:1.01,headScale:1,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:true,
  moveNames:{jab:'QUICK KEY!',cross:'DOUBLE TAP!',kick:'HARD RESET!',uppercut:'ENTER KEY!'},
  superName:'MERE PAAS CLAUDE PRO MAX HAI',superDesc:'Aryan flips open his laptop, types a prompt, and sends a terracotta Claude-inspired sunburst across the arena.',
  introLine:'Mere paas Claude Pro Max hai.',winLine:'Prompt complete.',facePhoto:'faces/aryan.webp?v='+rev,
  dance:{label:'PROMPT COMPLETE!',colors:[0xf6ad86,0xffdfb5,0x733e53]}};
 const entry=JSON.stringify(profile).replace('"look":{','"look":{...io,');
 const moves=objectAt(main,'ravi:{',main.indexOf('Xm={'));
 const hits=objectAt(main,'ravi:{',main.indexOf('},Zm={'));
 const fx=fs.readFileSync(new URL('./aryan-claude-max.js',import.meta.url),'utf8');
 for(const [a,b] of [
   ['r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`)','r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`,`kenneth`,`abhishek`,`aryan`)'],
   [',...oo()};function oo()',',aryan:'+entry+',...oo()};function oo()'],
   ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),aryan:xp(`aryan.glb`).split("?")[0]+"?v='+rev+'",'],
   ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),aryan:up(bp,`aryan.glb`).split("?")[0]+"?v='+rev+'",'],
   ['},Zm={',',aryan:'+moves+'},Zm={'],
   ['},Qm={',',aryan:'+hits+'},Qm={'],
   ['var EC={',fx+'\nvar EC={aryan:AryanClaudeMax,'],
   ['Qk={abhishek:','Qk={aryan:'+q('/faces/aryan.webp?v='+rev)+',abhishek:'],
   ['var Eh={abhishek:','var Eh={aryan:`ARYAN`,abhishek:'],
   ['},Dh={abhishek:','},Dh={aryan:`Aryan`,abhishek:'],
   ['var Bh={abhishek:','var Bh={aryan:{hype:`MERE PAAS CLAUDE PRO MAX HAI!`,spin:`He typed all that before the opponent blinked.`,ticker:`Aryan sends a sunburst through the arena.`},abhishek:'],
   ['},Vh={abhishek:','},Vh={aryan:[`Time for a better prompt.`,`That was not in the context window.`],abhishek:'],
   ['var Uh={abhishek:','var Uh={aryan:[`Laptop ready.`,`Mere paas Claude Pro Max hai.`],abhishek:'],
   ['abhishek:`ABHISHEK DELIVERS IN STYLE!`','aryan:`ARYAN HITS ENTER!`,abhishek:`ABHISHEK DELIVERS IN STYLE!`'],
   ['abhishek:`ABHISHEK WINS AT THE RECEPTION!`','aryan:`ARYAN COMPLETES THE PROMPT!`,abhishek:`ABHISHEK WINS AT THE RECEPTION!`'],
   ['abhishek-v1435-creamko-fit2`).catch','abhishek-v1435-creamko-fit2-'+rev+'`).catch']
 ])main=one(main,a,b);
 roster=one(roster,'`kenneth`,`abhishek`]','`kenneth`,`abhishek`,`aryan`]');
 const url=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
 if(!url||html.split(url).length!==3)throw Error('Missing shared app URL');
 return {main,roster,html:html.replaceAll(url,url+'-'+rev)};
}
