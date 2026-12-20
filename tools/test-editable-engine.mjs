import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {parse} from '@babel/parser';
import {compileGameSource, projectRoot, engineDirectory} from './compile-runtime.mjs';

test('runtime is generated from editable sections with opt-in debugger mappings',()=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(projectRoot,engineDirectory,'files.json')));
  const pathName='public/assets/'+manifest.entry;
  const {outputs}=compileGameSource(projectRoot,{sourceMaps:true});
  const map=JSON.parse(outputs.get(pathName+'.map').toString('utf8'));
  assert.equal(map.sources.length,manifest.runtimeOrder.length);
  assert(map.sources.some(source=>source.endsWith('06-move-clips-and-hit-timing.js')));
  assert(map.sourcesContent.some(source=>source.includes('fighterMoveClips')));
  assert.equal(fs.existsSync(path.join(projectRoot,pathName+'.map')),false);
  assert.doesNotThrow(()=>parse(fs.readFileSync(path.join(projectRoot,pathName),'utf8'),{sourceType:'module'}));
});

test('a fighter source edit changes the built engine and versioned browser entry',()=>{
  const name='runtime/02-audio-stage-and-character-setup.js';
  const original=fs.readFileSync(path.join(projectRoot,engineDirectory,name),'utf8');
  const before='Team Recess', after='Team Recess QA Editable Source';
  assert(original.includes(before));
  const {outputs,version}=compileGameSource(projectRoot,{overrides:new Map([[name,original.replace(before,after)]])});
  const engine=outputs.get('public/assets/main-_enmwo5C.js').toString('utf8');
  const html=outputs.get('index.html').toString('utf8');
  const live=fs.readFileSync(path.join(projectRoot,'public/assets/main-_enmwo5C.js'),'utf8');
  assert(engine.includes(after));
  assert(!live.includes(after));
  assert.equal(html.split('-source-'+version).length,4);
  assert(!fs.readFileSync(path.join(projectRoot,'index.html'),'utf8').includes(version));
});
