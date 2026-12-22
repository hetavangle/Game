import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {CHAPTERS,chapterOpponent,isChapterDone,isChapterOpen,nextChapterFight,readChapterProgress,recordChapterWin} from '../src/engine/rules/campus-chapters.js';
import {LOCAL_FIGHTERS,LOCAL_STAGE,LOCAL_STAGES} from '../src/engine/rules/local-lineup.js';
const read=file=>readFileSync(new URL('../src/'+file,import.meta.url),'utf8');

test('the campaign features every fighter once and uses both arenas',()=>{
 assert.deepEqual(CHAPTERS.flatMap(c=>c.fights.map(f=>f.id)).sort(),[...LOCAL_FIGHTERS].sort());
 assert.deepEqual([...new Set(CHAPTERS.map(c=>c.stage))].sort(),[...LOCAL_STAGES].sort());
 assert.equal(new Set(CHAPTERS.map(c=>c.id)).size,CHAPTERS.length);
 for(const c of CHAPTERS)for(const f of c.fights){
  assert(['easy','normal','hard'].includes(f.level));
  assert(f.line&&c.intro&&c.outro);
 }
});
test('no player ever faces themselves or the same rival twice in a chapter',()=>{
 for(const player of LOCAL_FIGHTERS)CHAPTERS.forEach((c,i)=>{
  const rivals=c.fights.map((_,f)=>chapterOpponent(i,f,player));
  assert(!rivals.includes(player),c.id+' '+player);
  assert.equal(new Set(rivals).size,rivals.length,c.id+' '+player);
  assert(rivals.every(id=>LOCAL_FIGHTERS.includes(id)));
 });
});
test('winning in order unlocks each chapter and replays keep progress',()=>{
 let p=readChapterProgress(null);
 CHAPTERS.forEach((c,i)=>{
  assert(isChapterOpen(p,i));
  if(i+1<CHAPTERS.length)assert(!isChapterOpen(p,i+1));
  c.fights.forEach((_,f)=>{
   assert.equal(nextChapterFight(p,i),f);
   p=recordChapterWin(p,i,f);
  });
  assert(isChapterDone(p,i));
 });
 assert.equal(nextChapterFight(p,0),0);
 assert.deepEqual(recordChapterWin(p,0,0),p);
 assert.deepEqual(readChapterProgress(JSON.stringify(p)),p);
});
test('damaged saves fall back to safe values',()=>{
 const fresh=readChapterProgress(null);
 for(const text of ['','{','[]','5','null','{"first-bell":"x"}','{"first-bell":-4}'])assert.deepEqual(readChapterProgress(text),fresh);
 assert.equal(readChapterProgress('{"first-bell":99}')['first-bell'],3);
 assert.equal(readChapterProgress('{"first-bell":1.9}')['first-bell'],1);
});
test('every arena has a button, a label, lighting and a scene',()=>{
 const ui=read('ui/CharacterSelect.jsx'),arena=read('engine/runtime/01-arena-layout-and-stage-effects.js');
 assert.equal(LOCAL_STAGES[0],LOCAL_STAGE);
 assert.deepEqual([...ui.matchAll(/data-stage="(\w+)"/g)].map(m=>m[1]),[...LOCAL_STAGES]);
 for(const id of LOCAL_STAGES)assert.equal([...arena.matchAll(new RegExp('^\\s+'+id+': (\\{|\\w+Light\\(\\)|new x\\(\\))','gm'))].length,3,id);
 assert.doesNotMatch(read('engine/document.html'),/dev-stages/);
});
