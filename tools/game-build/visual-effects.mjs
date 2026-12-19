import { one } from './patch-utils.mjs';

export function addWarmKo(main, html) {
  // Keep the KO cue warm and translucent so the fighters remain visible.
  main=one(main,'this.timeUp||this.ctx.arena.paparazzi(14)}),this.cue(`call`','this.timeUp||this.ctx.arena.paparazzi(6)}),this.cue(`call`');
  main=one(main,'t.announce(`ko`),e.flash(`rgba(255,255,255,0.8)`,300)','t.announce(`ko`),e.flash(`rgba(245,238,223,0.24)`,190)');
  main=one(main,'abhishek-v1435`).catch','abhishek-v1435-creamko-fit2`).catch');
  const localEntry=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
  if(!localEntry||html.split(localEntry).length!==3)throw Error('Missing local entry aliases for visual revision');
  html=html.replaceAll(localEntry,localEntry+'-creamko-fit2');
  return {main, html};
}

export function addSoftGlow(main, html) {
  // Tone down the additive white halos, not the stage lights or textures.
  for(const [from,to] of [
   ['let e=M(16777215,.9,0);e.visible=!1,this.group.add(e),this.flashes.push({s:e,life:0})',
    'let e=M(0xede3d5,.64,0);e.visible=!1,this.group.add(e),this.flashes.push({s:e,life:0})'],
   ['e.life=.08+Math.random()*.25+t*.03','e.life=.055+Math.random()*.10+t*.006'],
   ['t.s.material.opacity=n,t.s.scale.setScalar(.5+n*.6)','t.s.material.opacity=n*.28,t.s.scale.setScalar(.34+n*.30)'],
   ['this.particles.emit(e,{count:4,speed:.3,color:16777215,life:.12,size:.6+t*.4,drag:6})',
    'this.particles.emit(e,{count:2,speed:.3,color:0xe9dfcf,life:.09,size:.29+t*.22,drag:6})'],
   ['new He(new _e(window.innerWidth,window.innerHeight),.45,.4,1.2)',
    'new He(new _e(window.innerWidth,window.innerHeight),.23,.26,1.4)'],
   ['glowGain:vk?.4:1','glowGain:vk?.20:.45']
  ])main=one(main,from,to);
  const softEntry=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)?.[1];
  if(!softEntry||html.split(softEntry).length!==3)throw Error('Missing shared entry URL for soft glow');
  html=html.replaceAll(softEntry,softEntry+'-softglow1');
  const softSW=main.match(/sw\.js\?b=[\w-]+/)[0];
  main=one(main,softSW,softSW+'-softglow1');
  return {main, html};
}
