import fs from 'node:fs';
import path from 'node:path';
import {brotliCompress,constants} from 'node:zlib';
import {promisify} from 'node:util';

const brotli=promisify(brotliCompress);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
export function acceptsBrotli(header=''){
 return header.split(',').some(entry=>{
  const [coding,...parameters]=entry.trim().split(';').map(value=>value.trim());
  const quality=parameters.find(parameter=>/^q=/i.test(parameter));
  return coding.toLowerCase()==='br'&&(!quality||Number(quality.slice(2))>0);
 });
}
async function compressDir(dir){
 const all=await fs.promises.readdir(dir,{withFileTypes:true});
 const eligible=all.filter(file=>file.isFile()&&mime[path.extname(file.name)]);
 for(let i=0;i<eligible.length;i+=6){
  await Promise.all(eligible.slice(i,i+6).map(async file=>{
   const name=path.join(dir,file.name), bytes=await fs.promises.readFile(name);
   if(bytes.length<1024)return;
   const packed=await brotli(bytes,{params:{[constants.BROTLI_PARAM_QUALITY]:5}});
   if(packed.length<bytes.length*.95)await fs.promises.writeFile(name+'.br',packed);
  }));
 }
}
export function compressedPreview(){
 let output, building;
 return {
  name:'compressed-local-preview',
  configResolved(config){output=path.resolve(config.root,config.build.outDir);building=config.command===`build`;},
  async closeBundle(){
   if(!building)return;
   await compressDir(output);
   await compressDir(path.join(output,'assets'));
  },
  configurePreviewServer(server){
   server.middlewares.use((req,res,next)=>{
    if(!['GET','HEAD'].includes(req.method??'')||req.headers.range||!acceptsBrotli(req.headers['accept-encoding']))return next();
    let pathname;
    try{pathname=new URL(req.url??'/','http://localhost').pathname;}catch{return next();}
    const target=pathname==='/'?'/index.html':pathname;
    if(!/^\/(?:assets\/)?[a-zA-Z0-9_.-]+\.(?:html|js|css|svg)$/.test(target))return next();
    const original=path.resolve(output,'.'+target);
    if(!original.startsWith(output+path.sep))return next();
    let stat;
    try{stat=fs.statSync(original+'.br');}catch{return next();}
    if(!stat.isFile())return next();
    res.setHeader('Content-Type',mime[path.extname(original)]);
    res.setHeader('Content-Encoding','br');
    res.setHeader('Content-Length',String(stat.size));
    res.setHeader('Vary','Accept-Encoding');
    res.setHeader('Cache-Control','no-cache');
    if(req.method==='HEAD'){res.end();return;}
    const stream=fs.createReadStream(original+'.br');
    stream.on('error',error=>res.destroy(error));
    res.on('close',()=>stream.destroy());
    stream.pipe(res);
   });
  },
 };
}
