import fs from 'node:fs';
/** Add Hetav after the existing local characters. Keep network roster behavior untouched. */
export function addHetav(main,roster,html,one,objectAt) {
  const q=x=>'`'+x+'`';
  let moves=objectAt(main,'ravi:{',main.indexOf('Xm={'));
  moves=one(moves,'kick:U(`highkick`)','kick:U(`g_bigupper`)');
  moves=one(moves,'uppercut:U(`uppercut`)','uppercut:U(`g_bigupper`)');
  for(const [a,b] of [['Aath Mukke Dhishoom','Phone Flash'],['Hero Twirl','Flip Screen'],['Climax Flip Kick','Laptop Launch'],['Hurricane Entry','Refresh Combo']])moves=one(moves,a,b);
  const h=main.indexOf('},Zm={');
  let hits=objectAt(main,'ravi:{',h);
  const donor=objectAt(main,'amitabh:{',h);
  for(const key of ['kick','uppercut']){
    const normal=hits.match(new RegExp('\\b'+key+':\\[[^\\]]+\\]'))[0];
    const heavy=donor.match(/\buppercut:\[[^\]]+\]/)[0].replace('uppercut:',key+':');
    hits=one(hits,normal,heavy);
  }
  const profile={
    id:'hetav',name:'Hetav',fullName:'Hetav',party:'Team Tech Wire',accent:'#58ddff',
    look:{scale:1,glasses:false,beardStyle:'none',hair:0x241b24,top:0x1a2333,pants:0x202736,shoes:0xe8edf8},
    modelHeight:1.01,headScale:1.02,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:true,
    moveNames:{jab:'PHONE FLASH!',cross:'SCREEN SWIPE!',kick:'LAPTOP LAUNCH!',uppercut:'FLIP SCREEN!',
      roundhouse:'SPIN CYCLE!',finisher:'SYSTEM REBOOT!',special1:'NOTIFICATION SPAM!',special2:'REFRESH COMBO!',sweep:'LOW SIGNAL!',grab:'HOLD THAT UPDATE!'},
    superName:'LATEST TECH NEWS',superDesc:'Hetav opens his laptop, checks his phone, and launches three glowing news cards across the arena.',
    introLine:'Hetav here. Time for an update.',winLine:'That is the latest.',
    facePhoto:'faces/hetav.webp?v=hetav-1',
    dance:{label:'LIVE FROM TECH WIRE!',colors:[0x58ddff,0xa57cff,0x61ffb0]}
  };
  const entry=JSON.stringify(profile).replace('"look":{','"look":{...io,');
  const skill=fs.readFileSync(new URL('./hetav-tech-news.js',import.meta.url),'utf8');
  const hud='a.update(this.fighters,this.match.timer,e,[this.superAllowed(0),this.superAllowed(1)])';
  const edits=[
    ['r.splice(2,0,`deepam_schoolboy`,`shade`)','r.splice(2,0,`deepam_schoolboy`,`shade`,`hetav`)'],
    [',...oo()};function oo()',',hetav:'+entry+',...oo()};function oo()'],
    ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),hetav:xp(`hetav.glb`),'],
    ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),hetav:up(bp,`hetav.glb`),'],
    ['},Zm={',',hetav:'+moves+'},Zm={'],
    ['},Qm={',',hetav:'+hits+'},Qm={'],
    ['var EC={',skill+'\nvar EC={'],
    ['deepam_schoolboy:DeepamBookStorm,','deepam_schoolboy:DeepamBookStorm,hetav:HetavTechNews,'],
    ['Qk={shade:','Qk={hetav:`/faces/hetav.webp?v=hetav-1`,shade:'],
    ['var Eh={shade:','var Eh={hetav:`HETAV`,shade:'],
    ['},Dh={shade:','},Dh={hetav:`Hetav`,shade:'],
    ['var Bh={shade:','var Bh={hetav:{hype:`LATEST TECH NEWS! That update just dropped.`,spin:`Those headlines are coming in fast.`,ticker:`Tech Wire goes live from the arena.`},shade:'],
    ['},Vh={shade:','},Vh={hetav:[`Battery saver kicked in.`,`The patch will fix this.`],shade:'],
    ['var Uh={shade:','var Uh={hetav:[`Did you get the notification?`,`Refresh the page.`],shade:'],
    ['shade:`SHADE RULES THE NIGHT!`','hetav:`HETAV MAKES HEADLINES!`,shade:`SHADE RULES THE NIGHT!`'],
    ['shade:`SHADE WINS AT MIDNIGHT!`','hetav:`HETAV WINS THE NEWS CYCLE!`,shade:`SHADE WINS AT MIDNIGHT!`'],
    [hud,'(this.fighters.forEach((f,j)=>HetavTrackAttack(f,this.rigs[j],this.phase)),'+hud+')'],
    ['sw.js?b=20261217a-deepam-1-books-shade-1','sw.js?b=20261217a-deepam-1-books-shade-1-hetav-1']
  ];
  for(const [a,b] of edits)main=one(main,a,b);
  roster=one(roster,'`deepam_schoolboy`,`shade`]','`deepam_schoolboy`,`shade`,`hetav`]');
  const old='/assets/main-_enmwo5C.js?v=shade-1',next='/assets/main-_enmwo5C.js?v=hetav-1';
  if(html.split(old).length!==3)throw Error('Unexpected module version bindings');
  html=html.split(old).join(next);
  return {main,roster,html};
}
