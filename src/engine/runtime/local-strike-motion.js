/* Presentation only: never changes the combat timeline, hitbox, movement,
   startup frames, damage, block state, or cost of any attack. */
const localStrikeStyles = Object.freeze({
  // load, follow, dip, turn, guard, pace
  deepam_schoolboy: [.27,.13,.034,.12,.12,.23], // compact, quick recoil
  hetav:            [.19,.13,.024,.11,.07,.15], // short gadget swings
  kenneth:          [.29,.23,.050,.19,.16,.21], // braced and deliberate
  abhishek:         [.20,.28,.043,.22,.10,.17], // sweeping shoulder finish
  aryan:            [.31,.11,.026,.15,.14,.24], // sharp release and reset
  tushar:           [.16,.25,.039,.20,.09,.14], // loose shoulder snap
  dwayne:           [.25,.20,.048,.22,.11,.20], // lower, diagonal entry
  dhruv_singer:     [.23,.28,.038,.18,.12,.18], // rolling weight transfer
  sarthak:          [.30,.26,.051,.20,.17,.23], // planted heavy strikes
  nikhil:           [.17,.12,.023,.12,.16,.16], // upright and economical
  rishi:            [.21,.23,.033,.17,.13,.19], // short windup, brisk follow-through
  shaurya:          [.22,.24,.035,.24,.21,.23], // quick reset to guard
  hrushikesh:       [.21,.26,.037,.21,.23,.20], // guarded follow-through
  shishir:          [.28,.20,.031,.27,.16,.17], // turn through the shoulders
  taksh:            [.18,.24,.030,.19,.20,.20], // short guard and quick snap
  akash:            [.25,.24,.042,.24,.14,.21], // coil and drive through the front foot
  ayush:            [.30,.17,.036,.15,.10,.26], // late commitment
  siddhant:         [.23,.21,.034,.20,.15,.20], // balanced speaker/coder cadence
  dhiraj:           [.18,.22,.045,.28,.24,.16]  // boxer: full hip turn, straight back to guard
});
const localStrikeLeg = /kick|sweep|roundhouse|stomp|special2|finisher/i;
const localStrikeLow = /low|sweep|stomp/i;
const localStrikeAir = /^air/i;
const localStrikeClamp = n => Math.max(0,Math.min(1,n));
const localStrikeEase = n => {
  const x=localStrikeClamp(n);
  return x*x*(3-2*x);
};
function localStrikeCue(id, attack, clip) {
  const profile=localStrikeStyles[id];
  const def=attack?.def;
  if(!profile || !def || def.grab || def.id==="grab" || def.id==="landing") return null;
  const frame=Math.max(0,attack.frame);
  const begin=def.startup, active=def.active, recovery=def.recovery;
  if(!Number.isFinite(frame) || ![begin,active,recovery].every(n=>Number.isFinite(n)&&n>=0) ||
     ![clip.start,clip.hit,clip.end].every(Number.isFinite)) return null;
  const [load,follow,dip,turn,guard,pace]=profile;
  const leg=localStrikeLeg.test(def.id),low=localStrikeLow.test(def.id),air=localStrikeAir.test(def.id);
  const special=def.id==="special1"||def.id==="special2";
  const heavy=leg || def.id==="uppercut" || def.id==="cross" || def.id==="special1";
  const stride=special?1.12:heavy?1:.70;
  const tail=Math.max(0,clip.end-clip.hit);
  // Contact still samples the authored contact key. Move only a few
  // milliseconds off that key near the end of the active window.
  const holdAdvance=Math.min(.045,tail*.09);
  let sample=clip.hit, coil=0, coast=0, lag=0;
  if(frame<begin && begin>0) {
    const u=localStrikeClamp(frame/begin);
    const timing=u-pace*Math.sin(Math.PI*u);
    sample=clip.start+(clip.hit-clip.start)*timing;
    coil=localStrikeEase(u/.48)*(1-localStrikeEase((u-.49)/.36));
    // Hips initiate the turn while the chest briefly lags behind.
    lag=localStrikeEase(u/.35)*(1-localStrikeEase((u-.35)/.42))*coil;
  } else if(frame<begin+active) {
    sample=clip.hit+holdAdvance*localStrikeEase((frame-begin-1)/Math.max(1,active-1));
  } else {
    const u=localStrikeClamp((frame-begin-active)/Math.max(.0001,recovery));
    const easing=u+pace*Math.sin(Math.PI*u)*.5;
    sample=clip.hit+holdAdvance+(tail-holdAdvance)*easing;
    // Underdamped follow-through settles smoothly back to zero at recovery end.
    const env=localStrikeEase(u/.20)*(1-localStrikeEase((u-.34)/.66));
    coast=env*(1+.28*Math.exp(-3.4*u)*Math.sin(u*Math.PI*2.2));
  }
  // Leave bones exactly at their contact key; accents only bookend it.
  const pitch=(coil*load-coast*follow)*stride;
  const yaw=(-coil*turn+coast*turn*.72)*(leg?1.12:1);
  return {
    sample,
    fade: heavy?.066:.042,
    hipsY:air?0:-dip*(coil+(low?.55:.20)*coast),
    hipsPitch:pitch*.35,
    hipsYaw:(yaw*.62)-lag*turn*.22,
    torsoPitch:pitch*.52+lag*load*.18,
    torsoYaw:yaw*.60+lag*turn*.24,
    torsoRoll:(coil*.045-coast*.052)*(leg?1.5:1),
    headPitch:-(pitch*.34),
    guard:(coil-coast*.47)*guard*(leg?1.16:1)
  };
}
function restoreLocalStrikeRig(rig) {
  const state=rig.localStrikeRig;
  if(!state?.active)return;
  state.active=false;
  for(const part of state.parts)part.bone.quaternion.copy(part.rotation);
  if(state.hips)state.hips.position.y=state.hipsY;
}
function poseLocalStrikeRig(rig,cue) {
  if(!cue)return;
  let state=rig.localStrikeRig;
  if(!state){
    const parts=[];
    for(const key of ["Hips","Spine","Spine1","Head","LeftArm","RightArm"]){
      const bone=rig.j?.[key]?.bone;
      if(bone)parts.push({key,bone,rotation:bone.quaternion.clone()});
    }
    state=rig.localStrikeRig={active:false,parts,hips:rig.j?.Hips?.bone,hipsY:0};
  }
  state.active=true;
  if(state.hips){
    state.hipsY=state.hips.position.y;
    state.hips.position.y += cue.hipsY / Math.max(.01,rig.scale);
  }
  for(const p of state.parts){
    p.rotation.copy(p.bone.quaternion);
    let x=0,y=0,z=0;
    switch(p.key){
      case "Hips": x=cue.hipsPitch;y=cue.hipsYaw;break;
      case "Spine":
      case "Spine1": x=cue.torsoPitch*.5;y=cue.torsoYaw*.5;z=cue.torsoRoll*.5;break;
      case "Head": x=cue.headPitch;break;
      case "LeftArm": x=cue.guard*.24;z=cue.guard*.42;break;
      case "RightArm": x=cue.guard*.14;z=-cue.guard*.25;break;
    }
    if(x||y||z)p.bone.quaternion.multiply(rig.fromEuler(x,y,z));
  }
}
