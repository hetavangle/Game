
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {parse} from '@babel/parser';
import traverseModule from '@babel/traverse';
import generateModule from '@babel/generator';
import prettier from 'prettier';

const traverse=traverseModule.default, generate=generateModule.default;
const root=process.cwd(),publicDir='public/assets',engine='src/engine';
const entry='main-_enmwo5C.js', css='main-DMmy6fBF.css';
const read=(file)=>fs.readFileSync(path.join(root,file),'utf8');
function write(file,data){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);}
const parseCode=source=>parse(source,{sourceType:'module',allowUndeclaredExports:true});
const pretty=ast=>generate(ast,{comments:true,retainLines:false,jsescOption:{minimal:true}}).code+'\n';
const canonical=ast=>generate(ast,{comments:false,compact:true,minified:true,jsescOption:{minimal:true}}).code;
const sha=(data)=>createHash('sha256').update(data).digest('hex');
const renamed={
 ao:'fighterProfiles', Xm:'fighterMoveClips', Zm:'fighterHitTimings', Bh:'superCommentary',
 Eh:'fighterDisplayNames', Dh:'fighterShortNames', Kt:'arenaLabels',
 EC:'superMoveRegistry', Qk:'fighterPortraits'
};
function rename(ast,map){
 traverse(ast,{Program(p){
  for(const [old,next] of Object.entries(map)){
   if(!p.scope.hasOwnBinding(old)||p.scope.hasBinding(next))throw Error('Unexpected binding: '+old+' or '+next);
   p.scope.rename(old,next);
  }
  p.stop();
 }});
}
const original=read(publicDir+'/'+entry);
const baseline=sha(canonical(parseCode(original)));
const versioned=original.replace(/(sw\.js\?b=[\w-]+?)-build-[a-f0-9]{12}/,'$1-source-__ENGINE_REV__');
if(versioned===original)throw Error('Original service-worker revision not found');
const ast=parseCode(versioned);rename(ast,renamed);
const groups=[
 [0,'00-bootstrap-and-campus.js'],
 [30999,'01-arena-layout-and-stage-effects.js'],
 [60292,'02-audio-stage-and-character-setup.js'],
 [255442,'03-mode-data-and-rig-pose.js'],
 [345999,'04-local-profile-and-fighter-assets.js'],
 [390967,'05-fighter-rendering.js'],
 [425009,'06-move-clips-and-hit-timing.js'],
 [452684,'07-commentary-and-effects.js'],
 [503848,'08-core-super-moves.js'],
 [631621,'09-core-super-moves-continued.js'],
 [753083,'10-core-super-finales.js'],
 [900455,'11-custom-fighter-supers.js'],
 [973352,'12-game-dialogs-and-settings.js'],
 [1033730,'13-combat-movement-and-scene.js'],
 [1095859,'14-combat-loop-and-cpu.js'],
 [1145359,'15-unlock-and-story.js'],
 [1182391,'16-input-and-match-ui.js'],
 [1226859,'17-results-and-frame-loop.js'],
];
const parts=groups.map(()=>[]);
const fileOf=n=>groups.findLastIndex(([offset])=>n.start>=offset);
for(const n of ast.program.body){const i=fileOf(n);if(i<0)throw Error('No source file');parts[i].push(n);}
const runtimeOrder=groups.map(([,name],i)=>{
 const file='runtime/'+name;
 if(!parts[i].length)throw Error('Empty runtime file: '+file);
 // Concatenating maintains the original ESM binding scope and initialization order.
 write(engine+'/'+file,'/* Recovered game source. Shared bindings follow files.json order. */\n'+pretty({type:'Program',sourceType:'module',body:parts[i],directives:i===0?ast.program.directives:[]}));
 return file;
});
const recovered=runtimeOrder.map(file=>read(engine+'/'+file)).join('\n');
const normalized=recovered.replace('source-__ENGINE_REV__',original.match(/sw\.js\?b=[\w-]+(-build-[a-f0-9]{12})/)?.[1]?.slice(1)??'UNRECOGNIZED');
const backwards=parseCode(normalized);rename(backwards,Object.fromEntries(Object.entries(renamed).map(([a,b])=>[b,a])));
if(sha(canonical(backwards))!==baseline)throw Error('Engine parity failed during recovery');
const chunks={};
for(const file of fs.readdirSync(publicDir).filter(name=>name.endsWith('.js')&&name!==entry&&!/^three-|^draco_/.test(name)).sort()){
 const readable='chunks/'+file.replace(/-[A-Za-z0-9_-]{8}\.js$/,'.js');
 const input=read(publicDir+'/'+file);
 const program=parseCode(input);const output=pretty(program);
 if(sha(canonical(parseCode(output)))!==sha(canonical(program)))throw Error('Chunk parity failed: '+file);
 write(engine+'/'+readable,output);chunks[readable]=file;
}
const cssSource='styles/game.css';
write(engine+'/'+cssSource,await prettier.format(read(publicDir+'/'+css),{parser:'css'}));
const template=read('index.html').replaceAll(/-build-[a-f0-9]{12}/g,'-source-__ENGINE_REV__');
if(template.split('__ENGINE_REV__').length!==3)throw Error('Matching import map and engine URL not found');
write(engine+'/document.html',template);
write(engine+'/files.json',JSON.stringify({entry,runtimeOrder,chunks,css:{[cssSource]:css},renamed},null,2)+'\n');
write(engine+'/recovery.json',JSON.stringify({reference:'e902963',canonicalEngineSHA256:baseline,sections:runtimeOrder.length,gameChunks:Object.keys(chunks).length},null,2)+'\n');
console.log('Verified AST recovery:',runtimeOrder.length,'engine sections and',Object.keys(chunks).length,'game chunks.');

