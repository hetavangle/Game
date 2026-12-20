
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {parse} from '@babel/parser';
import generateModule from '@babel/generator';
import {collectAssets} from './game-build/fighter-assets.mjs';

const generate=generateModule.default;
export const projectRoot=fileURLToPath(new URL('../',import.meta.url));
export const engineDirectory='src/engine';
const marker='__ENGINE_REV__';
const parseWith=(source,name)=>parse(source,{sourceType:'module',sourceFilename:name,allowUndeclaredExports:true});
const emitSourceMaps=process.env.GAME_SOURCEMAPS==='1';
const options={compact:true,minified:true,comments:true,sourceMaps:emitSourceMaps,jsescOption:{minimal:true}};
const norm=(source)=>source.replaceAll('\r\n','\n');
const sha=(hash, name, content)=>hash.update(name).update('\0').update(content).update('\0');

export function compileGameSource(root=projectRoot,{overrides=new Map(),sourceMaps=emitSourceMaps}={}){
  const read=(relative)=>norm(overrides.get(relative)??fs.readFileSync(path.join(root,engineDirectory,relative),'utf8'));
  const manifest=JSON.parse(read('files.json'));
  const html=read('document.html');
  if(html.split(marker).length!==5)throw new Error('Expected revision markers on the three engine references and stylesheet');
  const gameSections=manifest.runtimeOrder.map(name=>[name,read(name)]);
  const chunkSources=Object.entries(manifest.chunks).map(([name,file])=>[name,file,read(name)]);
  const cssSources=Object.entries(manifest.css).map(([name,file])=>[name,file,read(name)]);
  const outputs=collectAssets(root);
  const fingerprint=createHash('sha256');
  sha(fingerprint,'document.html',html);
  for(const [name,source] of gameSections)sha(fingerprint,name,source);
  for(const [name,,source] of [...chunkSources,...cssSources])sha(fingerprint,name,source);
  for(const [name,bytes] of outputs)sha(fingerprint,name,bytes);
  const version=fingerprint.digest('hex').slice(0,12);
  function emitJS(file, sourceEntries){
    const inputs={}, parts=sourceEntries.map(([name,source])=>{
      if(file===manifest.entry) source=source.replaceAll(marker,version);
      const sourceName=engineDirectory+'/'+name;
      inputs[sourceName]=source;
      return parseWith(source,sourceName);
    });
    // Validate the concatenated program in module scope, then retain each fragment's
    // original locations on the merged AST so the debugger can open the real files.
    parse(Object.values(inputs).join('\n'),{sourceType:'module'});
    const program=parts[0];
    program.program.body=parts.flatMap(part=>part.program.body);
    if(parts.slice(1).some(part=>part.program.directives.length))throw new Error('Unexpected module directive: '+file);
    const compiled=generate(program,{...options,sourceMaps},inputs);
    const suffix=sourceMaps?'\n//# sourceMappingURL='+file+'.map\n':'\n';
    outputs.set('public/assets/'+file,Buffer.from(compiled.code+suffix));
    if(sourceMaps)outputs.set('public/assets/'+file+'.map',Buffer.from(JSON.stringify(compiled.map)+'\n'));
  }
  emitJS(manifest.entry,gameSections);
  for(const [name,file,source] of chunkSources)emitJS(file,[[name,source]]);
  for(const [,file,source] of cssSources)outputs.set('public/assets/'+file,Buffer.from(source));
  outputs.set('index.html',Buffer.from(html.replaceAll(marker,version)));
  return {outputs,version};
}

export function writeGameSource({check=false,root=projectRoot}={}){
  const {outputs,version}=compileGameSource(root);
  const changed=[];
  for(const [relative,data] of outputs){
    const file=path.join(root,relative);
    if(fs.existsSync(file)&&fs.readFileSync(file).equals(data))continue;
    changed.push(relative);
    if(!check){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);}
  }
  if(check&&changed.length)throw new Error('Source outputs are stale. Run npm run game:sync:\n'+changed.join('\n'));
  return {changed,total:outputs.size,version};
}

if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(fileURLToPath(import.meta.url))){
  const flag=process.argv[2]??'--write';
  if(!['--check','--write'].includes(flag)||process.argv.length>3)throw new Error('Usage: node tools/compile-runtime.mjs [--write|--check]');
  const result=writeGameSource({check:flag==='--check'});
  console.log('Game source '+result.version+': '+result.total+' outputs, '+result.changed.length+' regenerated.');
}
