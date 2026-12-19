/** Add the local Shade slot after Deepam and retain the original online roster. */
export function addShade(main, roster, html, one, objectAt) {
  const moves = objectAt(main, 'ravi:{', main.indexOf('Xm={'))
    .replace('Aath Mukke Dhishoom', 'Eight Count')
    .replace('Hero Twirl', 'Night Spin')
    .replace('Climax Flip Kick', 'Blackout Flip')
    .replace('Hurricane Entry', 'After Hours')
  const hits = objectAt(main, 'ravi:{', main.indexOf('},Zm={'))
  const profile = {
    id:'shade', name:'Shade', fullName:'Shade', party:'Night Shift', accent:'#46c9ff',
    look:{scale:1, glasses:true, beardStyle:'none', hair:0x16151c, top:0x15161c,
          jacket:0x15161c, pants:0x2e2f36, shoes:0xffffff},
    modelHeight:.95, headScale:1.1, walkFwd:2.25, walkBack:1.75, jumpV:7.6,
    jumpVx:2.5, damageMul:1, fightClips:true,
    moveNames:{jab:'QUICK JAB!',kick:'HIGH KICK!',finisher:'BLACKOUT FLIP!',
      special1:'EIGHT COUNT!',special2:'AFTER HOURS!',sweep:'LOW SWEEP!',
      uppercut:'UPPERCUT!',roundhouse:'NIGHT SPIN!',grab:'CLUTCH GRAB!'},
    superName:'MIDNIGHT STRIKE', superDesc:'Freezes time and unleashes a dragon of coins for three strikes and a rolling finish.',
    introLine:'Lights out.', winLine:'Right on time.',
    facePhoto:'faces/shade.webp?v=shade-1',
    dance:{label:'AFTER DARK!',colors:[0x46c9ff,0xb8efff,0x7650ff]}
  }
  const entry = JSON.stringify(profile).replace('"look":{','"look":{...io,')
  const edits = [
    ['r.splice(2,0,`deepam_schoolboy`)', 'r.splice(2,0,`deepam_schoolboy`,`shade`)'],
    [',...oo()};function oo()', ',shade:'+entry+',...oo()};function oo()'],
    ['ravi:xp(`ravi.glb`),','ravi:xp(`ravi.glb`),shade:xp(`shade.glb`),'],
    ['ravi:up(bp,`ravi.glb`),','ravi:up(bp,`ravi.glb`),shade:up(bp,`shade.glb`),'],
    ['},Zm={',',shade:'+moves+'},Zm={'],
    ['},Qm={',',shade:'+hits+'},Qm={'],
    ['ravi:mv,deepam_schoolboy:', 'ravi:mv,shade:mv,deepam_schoolboy:'],
    ['Qk={deepam_schoolboy:', 'Qk={shade:`/faces/shade.webp?v=shade-1`,deepam_schoolboy:'],
    ['var Eh={deepam_schoolboy:', 'var Eh={shade:`SHADE`,deepam_schoolboy:'],
    ['},Dh={deepam_schoolboy:', '},Dh={shade:`Shade`,deepam_schoolboy:'],
    ['var Bh={deepam_schoolboy:', 'var Bh={shade:{hype:`MIDNIGHT STRIKE!`,spin:`The clock stops for Shade.`,ticker:`Coin dragon takes over the arena.`},deepam_schoolboy:'],
    ['},Vh={deepam_schoolboy:', '},Vh={shade:[`Too bright in here.`,`Give me one more round.`],deepam_schoolboy:'],
    ['var Uh={deepam_schoolboy:', 'var Uh={shade:[`Lights out.`,`Your time is up.`],deepam_schoolboy:'],
    ['deepam_schoolboy:`DEEPAM EARNS TOP MARKS!`','shade:`SHADE RULES THE NIGHT!`,deepam_schoolboy:`DEEPAM EARNS TOP MARKS!`'],
    ['deepam_schoolboy:`DEEPAM WINS AT THE FINAL BELL!`','shade:`SHADE WINS AT MIDNIGHT!`,deepam_schoolboy:`DEEPAM WINS AT THE FINAL BELL!`'],
    ['sw.js?b=20261217a-deepam-1-books','sw.js?b=20261217a-deepam-1-books-shade-1']
  ]
  for (const [a,b] of edits) main=one(main,a,b)
  roster=one(roster,'`deepam_schoolboy`]','`deepam_schoolboy`,`shade`]')
  html=one(html,'/assets/main-_enmwo5C.js?v=2','/assets/main-_enmwo5C.js?v=shade-1')
  // Lazy chunks statically import ?v=2. Alias that URL to avoid booting a second game.
  const moduleTag='<script type="module" crossorigin src="/assets/main-_enmwo5C.js?v=shade-1">'
  const imports={'/assets/main-_enmwo5C.js?v=2':'/assets/main-_enmwo5C.js?v=shade-1'}
  html=one(html,moduleTag,'<script type="importmap">'+JSON.stringify({imports})+'</script>\n    '+moduleTag)
  return {main,roster,html}
}
