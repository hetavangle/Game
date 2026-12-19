import assert from 'node:assert/strict';
import test from 'node:test';
import {acceptsBrotli} from './compressed-preview.mjs';
import {setHudText,setHudAttribute,setHudPercent} from '../src/engine/rules/hud-writes.js';

test('preview negotiates compressed files only when Brotli is accepted',()=>{
 assert.equal(acceptsBrotli('gzip, deflate, br, zstd'),true);
 assert.equal(acceptsBrotli('br;q=0, gzip'),false);
 assert.equal(acceptsBrotli('gzip'),false);
 assert.equal(acceptsBrotli('br; q=0.2'),true);
});

test('unchanged fight HUD text, width and ARIA state do not mutate the DOM',()=>{
 let writes=0,text='60',width='100%',attr='true';
 const node={
   get textContent(){return text},set textContent(v){text=v;writes++},
   style:{get width(){return width},set width(v){width=v;writes++}},
   getAttribute(){return attr},setAttribute(_,v){attr=v;writes++},
 };
 for(let f=0;f<60;f++){setHudText(node,'60');setHudPercent(node,100);setHudAttribute(node,'aria-disabled','true');}
 assert.equal(writes,0);
 setHudText(node,'59');setHudPercent(node,70);setHudAttribute(node,'aria-disabled','false');
 assert.equal(writes,3);
 assert.equal(text,'59');assert.equal(width,'70%');assert.equal(attr,'false');
});
