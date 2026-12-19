import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {LOCAL_FIGHTERS,LOCAL_STAGE,isLocalFighter,nextLocalFighter} from '../src/engine/rules/local-lineup.js';
test('local picker contains only the intended twelve fighters in order',()=>{
 assert.deepEqual(LOCAL_FIGHTERS,['deepam_schoolboy','shade','hetav','kenneth','abhishek','aryan','tushar','dwayne','dhruv_singer','sarthak','nikhil','ayush']);
 assert.equal(nextLocalFighter('deepam_schoolboy'),'shade');
 assert.equal(nextLocalFighter('dhruv_singer'),'sarthak');
 assert.equal(nextLocalFighter('sarthak'),'nikhil');
 assert.equal(nextLocalFighter('nikhil'),'ayush');
 assert.equal(nextLocalFighter('ayush'),'deepam_schoolboy');
 assert.equal(isLocalFighter('modi'),false);
 assert.equal(isLocalFighter('mbapu'),false);
 assert.equal(LOCAL_STAGE,'pcce');
});
test('the document, engine, and roster use the same cache revision',()=>{
 const load=file=>readFileSync(new URL(file,import.meta.url),'utf8');
 const html=load('../index.html');
 const v=html.match(/-source-([0-9a-f]{12})/)[1];
 assert.ok(html.includes('/assets/main-DMmy6fBF.css?v='+v));
 const js=load('../public/assets/main-_enmwo5C.js');
 assert.ok(js.includes('./local-lineup.js?v='+v));
});
