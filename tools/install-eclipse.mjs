import fs from 'node:fs'
import {shadeMoves} from './shade-moves.mjs'

export function installEclipse(main,html,one,objectAt){
  const moves={
    stance:'stance',pace:1,getup:[2.9,5.9],
    strikes:{}, chains:{cross:{punch:'special1',kick:'roundhouse'},kick:{kick:'finisher'}},
    combos:[{name:'Razor Elbow',inputs:'J, J, J'},{name:'Halo Kick',inputs:'J, J, K'},
      {name:'Breaker Heel',inputs:'K, K'},{name:'Vault Knee',inputs:'→K'}]
  }
  const hits={}, labels={}
  for(const [id,{clip,name,contact,end,reach,height,open}] of Object.entries(shadeMoves)){
    moves.strikes[id]={clip,start:0,hit:contact,end,open}
    labels[id]=name.toUpperCase()+'!'
    if(id!=='grab')hits[id]=[reach,height,contact]
  }
  const profile=objectAt(main,'shade:{',main.indexOf('r.splice(2,0,'))
  const profileText=profile.replace('"look":{...io,','"look":{')
  const def=JSON.parse(profileText)
  def.moveNames=labels
  def.superName='ECLIPSE BREAK'
  def.superDesc='Shade slips through a trail of afterimages and launches his rival with a rising heel kick.'
  def.winLine='Blink and you miss it.'
  const oldMoves=objectAt(main,'shade:{',main.indexOf('Xm={'))
  const oldHits=objectAt(main,'shade:{',main.indexOf('},Zm={'))
  const source=fs.readFileSync(new URL('./shade-eclipse.js',import.meta.url),'utf8')
  const rev='eclipse2-hair1'
  for(const [before,after] of [
    [profile,JSON.stringify(def).replace('"look":{','"look":{...io,')],
    ['shade:'+oldMoves,'shade:'+JSON.stringify(moves)],
    ['shade:'+oldHits,'shade:'+JSON.stringify(hits)],
    ['shade:mv,','shade:ShadeEclipse,'],
    ['var EC={',source+'\nvar EC={'],
    ['shade:{hype:`MIDNIGHT STRIKE!`,spin:`The clock stops for Shade.`,ticker:`Coin dragon takes over the arena.`}',
     'shade:{hype:`ECLIPSE BREAK!`,spin:`Which one is the real Shade?`,ticker:`Shade leaves a trail of blue and violet across the arena.`}'],
    ['shade:xp(`shade.glb`)','shade:xp(`shade.glb`).split("?")[0]+"?v='+rev+'"'],
    ['shade:up(bp,`shade.glb`)','shade:up(bp,`shade.glb`).split("?")[0]+"?v='+rev+'"'],
    ['n.char.id===`nitin`?1e3:1700','n.char.id==="shade"?910:n.char.id===`nitin`?1e3:1700'],
    ['a.state===`victory`?Math.PI/2-.08:eh','a.state===`victory`?Math.PI/2-.08:a.char.id==="shade"?.14:eh'],
    // Supply the optional caster transform only inside cinematic supers.
    ['h=p?i===this.grappleSide?p.attTf:p.defTf:m?.targetTf??',
     'h=p?i===this.grappleSide?p.attTf:p.defTf:(this.phase===`super`&&i===this.superCaster?this.superMove?.casterTf:m?.targetTf)??'],
    ['showsClip(e){let t=this.fighters[e];return t.state===`crouch`',
     'showsClip(e){let t=this.fighters[e];if(t.char.id==="shade"&&this.phase==="fight"&&(t.state==="crouch"||t.state==="blockstun"&&t.crouching))return true;return t.state===`crouch`'],
    ['sw.js?b=20261217a-deepam-1-books-shade-1','sw.js?b=20261217a-deepam-1-books-shade-1-'+rev]
  ])main=one(main,before,after)
  const url=html.match(/src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"/)[1]
  if(html.split(url).length!==3)throw Error('Missing shared URL in import map')
  html=html.replaceAll(url,url+'-'+rev)
  return {main,html}
}
