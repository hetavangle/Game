import fs from 'node:fs';
import {createHash} from 'node:crypto';

// The room protocol only knows the three stock arenas. Keep its stage IDs intact.
export function addCampus(main,html,one){
  const campus=fs.readFileSync(new URL('./pcce-stage.js',import.meta.url),'utf8');
  const rev='pcce-'+createHash('sha256').update(campus).digest('hex').slice(0,10);
  const entry=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
  if(!entry||html.split(entry).length!==3)throw Error('Unexpected shared entry URL');
  html=html.replaceAll(entry,entry+'-'+rev);
  html=one(html,'<button data-stage="sansad">','<button data-stage="pcce">PCCE GOA</button>\n            <button data-stage="sansad">');
  html=one(html,'</head>',`<style>
      /* Stage picker is a local test tool: hidden everywhere except local dev/preview hosts. */
      #select .cs-panel .options .stage-pick { display:none }
      html.dev-stages #select .cs-panel .options .stage-pick { display:flex; gap:4px; max-width:100% }
      html.dev-stages #select .cs-panel .options .stage-pick button { white-space:nowrap; padding-inline:6px; letter-spacing:1px }
      body.online [data-stage="pcce"] { display:none }
      @media (max-width: 780px), (max-height:520px) {
        #select .cs-panel .options .stage-pick { gap:3px }
        #select .cs-panel .options .stage-pick button { padding-inline:4px; letter-spacing:.5px }
      }
      @media (max-width: 580px) {
        #select .cs-panel .options .stage-pick>span { display:none }
      }
    </style>
    <script>
      // Reveal the stage picker only on localhost / LAN dev hosts; never on the deployed site.
      (function () {
        var h = location.hostname;
        if (h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1' || /\\.local$/.test(h) || /^192\\.168\\./.test(h) || /^10\\./.test(h) || /^172\\.(1[6-9]|2\\d|3[01])\\./.test(h)) document.documentElement.classList.add('dev-stages');
      })();
    </script>
  </head>`);
  const sw=main.match(/sw\.js\?b=[\w-]+/)[0];
  for(const [from,to] of [
    [sw,sw+'-'+rev],
    ['var Kt={sansad:',campus+'\nvar Kt={pcce:{name:"PCCE GOA",subtitle:"Campus courtyard · Verna, Goa"},sansad:'],
    ['Yt={sansad:{skyTop:', 'Yt={pcce:pcceLight(),sansad:{skyTop:'],
    ['`themeGroups`,{sansad:new x,','`themeGroups`,{pcce:new x,sansad:new x,'],
    ['this.group.add(this.themeGroups.sansad,','this.group.add(this.themeGroups.pcce,this.themeGroups.sansad,'],
    ['this.floorTextures={sansad:en()', 'this.floorTextures={pcce:pccePaving(),sansad:en()'],
    ['this.group.add(l),this.buildSansad(', 'this.flowerTrim=l,this.group.add(l),pcceCampus(this.themeGroups.pcce),this.buildSansad('],
    ['let g=rn();for(let[e,t]of', 'this.flagGroup=new x;this.group.add(this.flagGroup);let g=rn();for(let[e,t]of'],
    ['n.castShadow=!0,this.group.add(n);let r=new S(1.8,1.2,16,8)', 'n.castShadow=!0,this.flagGroup.add(n);let r=new S(1.8,1.2,16,8)'],
    ['this.group.add(i),this.flags.push', 'this.flagGroup.add(i),this.flags.push'],
    ['this.setStage(`sansad`)}theme(e)', 'this.setStage("pcce")}theme(e)'],
    ['this.stage=e,N&&this.renderer', 'this.stage=e,this.flowerTrim.visible=this.flagGroup.visible=e!=="pcce",N&&this.renderer'],
    ['update(e,t){if(this.excitement=Math.max','update(e,t){if(this.stage==="pcce")this.themeGroups.pcce.userData.wind.value=e;if(this.excitement=Math.max'],
    ['Vk=`sansad`,Hk=', 'Vk="pcce",Hk='],
    ['qk=e=>Kk[(Kk.indexOf(e)+1)%Kk.length]', 'qk=e=>!Z&&e==="road"?"pcce":Kk[(Kk.indexOf(e)+1)%Kk.length]'],
    ['function RM(e){Z=e,','function RM(e){if(Vk==="pcce")Vk="sansad";Z=e,'],
    ['Vk=Pj[t.char]??(Ta(t.char)?Ea[t.char].arena:`sansad`)','Vk=Pj[t.char]??(Ta(t.char)?Ea[t.char].arena:"pcce")']
  ])main=one(main,from,to);
  return {main,html};
}
