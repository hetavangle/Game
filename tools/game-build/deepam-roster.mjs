import fs from 'node:fs';
import { one, objectAt } from './patch-utils.mjs';

export function addDeepam(main, roster, html) {
  const original=main;
  const fighter='deepam_schoolboy';
  const name='Deepam SchoolBoy';
  const rev='deepam-1';
  const moveStart=original.indexOf('Xm={'), hitStart=original.indexOf('},Zm={');
  let moves=objectAt(original,'ravi:{',moveStart);

  moves=one(moves,'kick:U(`highkick`)','kick:U(`pushkick`)');
  moves=one(moves,'uppercut:U(`uppercut`)','uppercut:U(`g_bigupper`)');
  for(const [a,b] of [['Aath Mukke Dhishoom','Rapid Roll Call'],['Hero Twirl','Hallway Spin'],['Climax Flip Kick','Final Bell Flip'],['Hurricane Entry','Recess Rush']]) moves=one(moves,a,b);
  let hits=objectAt(original,'ravi:{',hitStart);
  const extra=objectAt(original,'amitabh:{',hitStart);
  for(const k of ['kick','uppercut']){
   const rx=new RegExp('\\b'+k+':\\[[^\\]]+\\]');
   const before=hits.match(rx)?.[0], after=extra.match(rx)?.[0];
   if(!before||!after)throw Error('Missing timed hit zones: '+k);
   hits=one(hits,before,after);
  }
  const q=x=>'`'+x+'`';
  const char='{id:'+q(fighter)+',name:'+q(name)+',fullName:'+q(name)+',party:'+q('Team Recess')+',accent:'+q('#23bfa4')+
   ',look:{...io,scale:1,glasses:!1,beardStyle:'+q('none')+'},modelHeight:.94,walkFwd:2.25,walkBack:1.75,jumpV:7.6,jumpVx:2.5,damageMul:1,fightClips:!0,'+
   'moveNames:{jab:'+q('QUICK JAB!')+',special1:'+q('RAPID ROLL CALL!')+',special2:'+q('RECESS RUSH!')+',finisher:'+q('FINAL BELL FLIP!')+
   ',sweep:'+q('LOW SWEEP!')+',uppercut:'+q('RISING STRIKE!')+',grab:'+q('CLUTCH GRAB!')+',roundhouse:'+q('HALLWAY SPIN!')+'},'+
   'superName:'+q('FINAL BELL')+',superDesc:'+q('Launches a cinematic flurry to close out the round.')+',introLine:'+q('Class is in session!')+
   ',winLine:'+q('That was the final bell.')+',facePhoto:'+q('faces/'+fighter+'.webp?v='+rev)+',dance:{label:'+q('SCHOOL IS OUT!')+',colors:[2342820,16777215,16766031]}}';
  main=one(main,',...oo()};function oo()',','+fighter+':'+char+',...oo()};function oo()');
  main=one(main,'ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),'+fighter+':xp('+q(fighter+'.glb')+'),');
  main=one(main,'ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),'+fighter+':up(bp,'+q(fighter+'.glb')+'),');
  main=one(main,'},Zm={',','+fighter+':'+moves+'},Zm={');
  main=one(main,'},Qm={',','+fighter+':'+hits+'},Qm={');
  main=one(main,'ravi:mv,lalu:Ov','ravi:mv,'+fighter+':mv,lalu:Ov');
  main=one(main,'Qk={modi:','Qk={'+fighter+':'+q('/faces/'+fighter+'.webp?v='+rev)+',modi:');
  main=one(main,'sw.js?b=20261217a','sw.js?b=20261217a-'+rev);
  main=one(main,'l as r,o as i','l as deepamBaseRoster,o as i');
  main=one(main,'from"./rooms-gTsKdpkn.js";','from"./rooms-gTsKdpkn.js";const r=[...deepamBaseRoster];r.splice(2,0,'+q(fighter)+');');
  const bookSkill=fs.readFileSync(new URL('../deepam-book-barrage.js', import.meta.url),'utf8');
  main=one(main,'var EC={',bookSkill+'\nvar EC={');
  main=one(main,fighter+':mv,lalu:Ov',fighter+':DeepamBookStorm,lalu:Ov');
  main=one(main,'superName:'+q('FINAL BELL')+',superDesc:'+q('Launches a cinematic flurry to close out the round.'),'superName:'+q('BOOK BARRAGE')+',superDesc:'+q('Winds up and throws three spinning schoolbooks in quick succession.'));

  main=one(main,'var Eh={modi:', 'var Eh={'+fighter+':'+q(name)+',modi:');
  main=one(main,'},Dh={modi:', '},Dh={'+fighter+':'+q('Deepam')+',modi:');
  main=one(main,'var Bh={modi:', 'var Bh={'+fighter+':{hype:'+q('BOOK BARRAGE! Class is in session!')+',spin:'+q('That is one way to hit the books.')+',ticker:'+q('Three books fly across the arena.')+'},modi:');
  main=one(main,'},Vh={modi:', '},Vh={'+fighter+':['+q('Time to hit the books again.')+','+q('I left that chapter at home.')+'],modi:');
  main=one(main,'var Uh={modi:', 'var Uh={'+fighter+':['+q('Ready for a pop quiz?')+','+q('Class is in session!')+'],modi:');
  main=one(main,'ravi:`SUTTI BABU STEALS THE SHOW!`,',fighter+':'+q('DEEPAM EARNS TOP MARKS!')+',ravi:`SUTTI BABU STEALS THE SHOW!`,');
  main=one(main,'ravi:`SUTTI BABU WINS IN THE LAST REEL!`,',fighter+':'+q('DEEPAM WINS AT THE FINAL BELL!')+',ravi:`SUTTI BABU WINS IN THE LAST REEL!`,');
  main=one(main,'sw.js?b=20261217a-'+rev,'sw.js?b=20261217a-'+rev+'-books');

  roster=one(roster,'`amitabh`,`samay`]','`amitabh`,`samay`,'+q(fighter)+']');
  return {main, roster, html};
}
