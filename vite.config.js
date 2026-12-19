import path from 'node:path';
import {defineConfig} from 'vite';
import {compressedPreview} from './tools/compressed-preview.mjs';
import {projectRoot,writeGameSource} from './tools/compile-runtime.mjs';

function rebuildEditableEngine(){
  const source=path.resolve(projectRoot,'src/engine')+path.sep;
  const watch=(server)=>{
    let timer;
    const rebuild=(file)=>{
      if(!path.resolve(file).startsWith(source))return;
      clearTimeout(timer);
      timer=setTimeout(()=>{
        try{
          const next=writeGameSource();
          server.config.logger.info('Rebuilt game source '+next.version);
          server.ws.send({type:'full-reload',path:'/'});
        }catch(error){
          server.config.logger.error(String(error));
          server.ws.send({type:'error',err:{message:String(error),stack:error.stack||''}});
        }
      },100);
    };
    server.watcher.on('add',rebuild).on('change',rebuild).on('unlink',rebuild);
  };
  return {name:'editable-browser-engine',configureServer:watch};
}

export default defineConfig({
  base:'/',
  plugins:[rebuildEditableEngine(),compressedPreview()],
  build:{
    modulePreload:{polyfill:false},
    // Three.js and the decoder stay independently versioned.
    chunkSizeWarningLimit:2000,
  },
});
