"""Exercises Shade via the actual local character picker and match loop."""
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
ID='shade'
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)
probe="""
window.__shadeSmoke = () => {
 const b=Bp.shade;
 const f=X?.fighters?.find(f=>f.char?.id==='shade');
 const rig=f && X.rigs[X.fighters.indexOf(f)];
 const move=X?.superMove;
 const opponent=X?.fighters?.find(f=>f.char?.id!=='shade');
 return {eclipse:move instanceof ShadeEclipse,beat:move?.beat??0,elapsed:move?.t??0,
  ghosts:move instanceof ShadeEclipse?move.ghosts.filter(g=>g.ghost.visible).length:0,
  root:!!X?.ctx?.scene.getObjectByName('Shade Eclipse Break'), opponentHp:opponent?.hp, state:Rk, phase:X?.phase, selected:Y, fighter:f?.char.id, x:f?.x,
  attack:f?.attack?.def?.id, clip:rig?.activeClip?.getClip()?.name,
  clips:b?.clips?.map(c=>c.name), skinned:(()=>{let n=0;b?.scene.traverse(o=>{if(o.isSkinnedMesh)n++});return n})(),
  attacks:rh('shade')?.strikes && Object.fromEntries(Object.entries(rh('shade').strikes).map(([k,v])=>[k,v.clip]))};
};
// Isolate input checks from random CPU hit stun. Only the test page receives this hook.
window.__shadeStandStill=()=>{X.bot.think=()=>et();};
window.__shadeTestCharge=()=>{const i=X?.fighters?.findIndex(f=>f.char?.id==='shade');if(i>=0){X.fighters[i].meter=100;X.triggerSuper(i,false);}};
window.__shadeFrames=[];
let shadeTicks=0;
function shadeSmokeFrame(){ let d=window.__shadeSmoke(); if(d.fighter && shadeTicks++%2===0) window.__shadeFrames.push(d); requestAnimationFrame(shadeSmokeFrame); }
requestAnimationFrame(shadeSmokeFrame);
"""
def verify(p,mobile=False):
    browser=p.chromium.launch(executable_path=str(CHROME) if CHROME.is_file() else None,headless=True,
        args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--mute-audio'])
    context=browser.new_context(viewport={'width':1100 if not mobile else 900,'height':730 if not mobile else 430},
        is_mobile=mobile, has_touch=mobile, service_workers='block')
    page=context.new_page()
    errors=[]; requests=[]
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response',lambda r: requests.append((r.url,r.status)) if ID in r.url else None)
    def routes(route):
        url=route.request.url
        if not url.startswith(base+'/'): return route.abort()
        if '/api/' in url: return route.fulfill(status=404,content_type='application/json',body='{}')
        if '/assets/'+ENT in url: return route.fulfill(status=200,content_type='application/javascript',body=(WEB/'assets'/ENT).read_text(encoding='utf-8')+'\n'+probe)
        return route.continue_()
    context.route('**/*',routes)
    try:
        page.goto(base+'/?cine=0',wait_until='domcontentloaded',timeout=30000)
        if page.locator('#legal-ok').is_visible(): page.locator('#legal-ok').click(timeout=12000)
        # The offline mirror shows a real first-run profile prompt. Use its ordinary guest path.
        clicked=False
        for _ in range(50):
            guest=page.get_by_text('Play as a guest',exact=True).filter(visible=True)
            if guest.count() and not clicked:
                clicked=True
                guest.last.dispatch_event('click')
                page.wait_for_timeout(900)
                continue
            if page.locator('#cine-skip').is_visible(): page.locator('#cine-skip').dispatch_event('click')
            if page.locator('#select:not(.hidden)').is_visible(): break
            if page.locator('#title:not(.hidden) .logo').is_visible():
                page.locator('#title .logo').dispatch_event('click')
                page.wait_for_timeout(650)
            else: page.wait_for_timeout(350)
        print('entry reached',mobile,page.evaluate('window.__shadeSmoke?.().state'),flush=True)
        tile=page.locator('[data-tile="'+ID+'"]')
        tile.wait_for(timeout=45000)
        assert tile.locator('img').get_attribute('alt')=='Shade',tile.locator('img').get_attribute('alt')
        assert page.locator('[data-tile="ravi"]').count()==1
        assert page.locator('[data-tile="deepam_schoolboy"]').count()==1
        tile.click()
        print('fighter selected',mobile,flush=True)
        page.wait_for_function("window.__shadeSmoke?.().clips?.length===24",timeout=60000)
        stats=page.evaluate('window.__shadeSmoke()')
        assert stats['skinned']==1 and stats['selected']==ID,stats
        assert stats['attacks']['jab']=='flicker' and stats['attacks']['kick']=='piston_heel' and stats['attacks']['uppercut']=='moonrise'
        assert len(set(stats['attacks'].values()))==13 and set(stats['attacks'].values())<=set(stats['clips'])
        assert 'eclipse_break' in stats['clips'] and 'eightpunch' not in stats['clips'],stats
        print('model and clips loaded',mobile,flush=True)
        page.wait_for_timeout(500)
        page.screenshot(path=f'picker-{mobile}.png')
        page.locator('[data-diff=easy]').dispatch_event('click')
        page.locator('#fight-btn').click(timeout=30000)
        page.locator('#hud:not(.hidden) .side.left .name').wait_for(timeout=60000)
        assert 'SHADE' in page.locator('#hud .side.left .name').inner_text().upper()
        page.wait_for_function("window.__shadeSmoke?.().fighter==='shade' && window.__shadeSmoke?.().phase==='fight'",timeout=60000)
        before=page.evaluate('window.__shadeSmoke().x')
        page.evaluate('window.__shadeStandStill()')
        page.wait_for_timeout(950)
        page.screenshot(path=f'fight-{mobile}.png')
        start_hp=page.evaluate('window.__shadeSmoke().opponentHp')
        page.evaluate('window.__shadeTestCharge()')
        page.wait_for_function("window.__shadeSmoke().ghosts>0 && window.__shadeSmoke().elapsed>1.32",timeout=22000)
        page.screenshot(path=f'eclipse-{mobile}.png')
        page.wait_for_function("window.__shadeSmoke().elapsed>2.435",timeout=22000)
        page.screenshot(path=f'heel-{mobile}.png')
        page.wait_for_function("!window.__shadeSmoke().eclipse && window.__shadeSmoke().phase==='fight'",timeout=65000)
        end_hp=page.evaluate('window.__shadeSmoke().opponentHp')
        frames=page.evaluate('window.__shadeFrames')
        assert not page.evaluate('window.__shadeSmoke().root')
        assert any(f['ghosts'] and f['clip']=='eclipse_break' for f in frames)
        assert {1,2,3}<=set(f['beat'] for f in frames)
        assert start_hp-end_hp==30,(start_hp,end_hp,frames[-1])
        super_state={'damage':start_hp-end_hp,'ghosts':max(f['ghosts'] for f in frames)}
        print('Eclipse Break verified',super_state,flush=True)
        if not mobile:
            before=page.evaluate('window.__shadeSmoke().x')
            page.keyboard.down('ArrowRight'); page.wait_for_timeout(410); page.keyboard.up('ArrowRight')
            page.wait_for_timeout(200)
            for key in ('j','k','j','k'):
                page.keyboard.down(key);page.wait_for_timeout(150);page.keyboard.up(key);page.screenshot(path=f'{key}.png');page.wait_for_timeout(1000)
            frames=page.evaluate('window.__shadeFrames')
            assert any(abs(float(x['x'])-float(before))>.045 for x in frames if x.get('x') is not None), 'No player movement observed'
            observed=set(x.get('clip') for x in frames if x.get('clip')) | set(x.get('attack') for x in frames if x.get('attack'))
            assert 'flicker' in observed and 'piston_heel' in observed, repr(observed)
        else: observed=set()
        assert not errors,errors
        assert any(s==200 and (('/models/mobile/' in u)==mobile) and u.split('?')[0].endswith(ID+'.glb') for u,s in requests),requests
        print(json.dumps({'mobile':mobile,'name':tile.inner_text() if tile.is_visible() else 'Shade',
          'eclipseBreak':super_state,'skinned':stats['skinned'],'clipCount':len(stats['clips']),'observedActions':sorted(observed),
          'resolvedAssets':requests,'browserErrors':errors}),flush=True)
    except Exception:
        page.screenshot(path=f'error-{mobile}.png')
        print(json.dumps({'mobile':mobile,'body':page.locator('body').inner_text(timeout=5000)[-3500:],'errors':errors,
            'state':page.evaluate('window.__shadeSmoke?.()'),'requests':requests}),flush=True)
        raise
    finally:
        browser.close()
with sync_playwright() as p:
    import sys
    if '--mobile' not in sys.argv: verify(p)
    if '--desktop' not in sys.argv: verify(p,True)
server.shutdown()

