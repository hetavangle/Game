"""Exercises Deepam via the actual local character picker and match loop."""
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
ID='deepam_schoolboy'
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)
probe="""
window.__deepamSmoke = () => {
 const b=Bp.deepam_schoolboy;
 const f=X?.fighters?.find(f=>f.char?.id==='deepam_schoolboy');
 const rig=f?.rig;
 const bookMove=X?.superMove;
 const opponent=X?.fighters?.find(f=>f.char?.id!=='deepam_schoolboy');
 return {bookSuper:bookMove instanceof DeepamBookStorm,visibleBooks:bookMove instanceof DeepamBookStorm?bookMove.books.filter(b=>b.book.visible).length:0, opponentHp:opponent?.hp, state:Rk, phase:X?.phase, selected:Y, fighter:f?.char.id, x:f?.x,
  attack:f?.attack?.def?.id, clip:rig?.activeClip?.getClip()?.name,
  clips:b?.clips?.map(c=>c.name), skinned:(()=>{let n=0;b?.scene.traverse(o=>{if(o.isSkinnedMesh)n++});return n})(),
  attacks:rh('deepam_schoolboy')?.strikes && Object.fromEntries(Object.entries(rh('deepam_schoolboy').strikes).map(([k,v])=>[k,v.clip]))};
};
window.__deepamTestCharge=()=>{const i=X?.fighters?.findIndex(f=>f.char?.id==='deepam_schoolboy');if(i>=0){X.fighters[i].meter=100;X.triggerSuper(i,false);}};
window.__deepamFrames=[];
let deepamTicks=0;
function deepamSmokeFrame(){ let d=window.__deepamSmoke(); if(d.fighter && deepamTicks++%3===0) window.__deepamFrames.push(d); requestAnimationFrame(deepamSmokeFrame); }
requestAnimationFrame(deepamSmokeFrame);
"""
def verify(p,mobile=False):
    browser=p.chromium.launch(executable_path=str(CHROME) if CHROME.is_file() else None,headless=True,
        args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--mute-audio'])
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
        for _ in range(35):
            guest=page.get_by_text('Play as a guest',exact=True).filter(visible=True)
            if guest.count():
                guest.last.dispatch_event('click')
                page.wait_for_timeout(350)
                continue
            if page.locator('#cine-skip').is_visible(): page.locator('#cine-skip').dispatch_event('click')
            if page.locator('#select:not(.hidden)').is_visible(): break
            if page.locator('#title:not(.hidden) .logo').is_visible():
                page.locator('#title .logo').dispatch_event('click')
                page.wait_for_timeout(300)
            else: page.wait_for_timeout(350)
        print('entry reached',mobile,page.evaluate('window.__deepamSmoke?.().state'),flush=True)
        tile=page.locator('[data-tile="'+ID+'"]')
        tile.wait_for(timeout=45000)
        assert tile.locator('img').get_attribute('alt')=='Deepam SchoolBoy',tile.locator('img').get_attribute('alt')
        assert page.locator('[data-tile="ravi"]').count()==1
        tile.click()
        print('fighter selected',mobile,flush=True)
        page.wait_for_function("window.__deepamSmoke?.().clips?.length===26",timeout=60000)
        stats=page.evaluate('window.__deepamSmoke()')
        assert stats['skinned']==1 and stats['selected']==ID,stats
        assert stats['attacks']['jab']=='jab' and stats['attacks']['kick']=='pushkick' and stats['attacks']['uppercut']=='g_bigupper',stats
        print('model and clips loaded',mobile,flush=True)
        page.locator('[data-diff=easy]').dispatch_event('click')
        page.locator('#fight-btn').click(timeout=30000)
        page.locator('#hud:not(.hidden) .side.left .name').wait_for(timeout=60000)
        assert 'DEEPAM SCHOOLBOY' in page.locator('#hud .side.left .name').inner_text().upper()
        page.wait_for_function("window.__deepamSmoke?.().fighter==='deepam_schoolboy' && window.__deepamSmoke?.().phase==='fight'",timeout=60000)
        before=page.evaluate('window.__deepamSmoke().x')
        super_state=None
        if not mobile:
            start_hp=page.evaluate('window.__deepamSmoke().opponentHp')
            page.evaluate('window.__deepamTestCharge()')
            print('test super activated',flush=True)
            page.wait_for_function("window.__deepamSmoke?.().bookSuper && window.__deepamSmoke?.().visibleBooks>0",timeout=22000)
            page.wait_for_function("!window.__deepamSmoke?.().bookSuper && window.__deepamSmoke?.().phase==='fight'",timeout=30000)
            end_hp=page.evaluate('window.__deepamSmoke().opponentHp')
            frames=page.evaluate('window.__deepamFrames')
            assert any(f.get('visibleBooks',0)>0 for f in frames),'No book props rendered'
            assert end_hp < start_hp, (start_hp,end_hp,frames[-1])
            super_state={'damage':start_hp-end_hp,'maxVisibleBooks':max(f.get('visibleBooks',0) for f in frames)}
            print('book barrage verified',super_state,flush=True)
            before=page.evaluate('window.__deepamSmoke().x')
            page.keyboard.down('ArrowRight'); page.wait_for_timeout(820); page.keyboard.up('ArrowRight')
            page.wait_for_timeout(200)
            for key in ('j','k','j','k'):
                page.keyboard.down(key);page.wait_for_timeout(150);page.keyboard.up(key);page.wait_for_timeout(1080)
            frames=page.evaluate('window.__deepamFrames')
            assert any(abs(float(x['x'])-float(before))>.045 for x in frames if x.get('x') is not None), 'No player movement observed'
            observed=set(x.get('clip') for x in frames if x.get('clip')) | set(x.get('attack') for x in frames if x.get('attack'))
            assert observed & {'jab','cross','kick','pushkick','palm_m','twirl'}, repr(observed)
        else: observed=set()
        assert not errors,errors
        assert any(s==200 and (('/models/mobile/' in u)==mobile) and u.split('?')[0].endswith(ID+'.glb') for u,s in requests),requests
        print(json.dumps({'mobile':mobile,'name':tile.inner_text() if tile.is_visible() else 'Deepam SchoolBoy',
          'bookBarrage':super_state,'skinned':stats['skinned'],'clipCount':len(stats['clips']),'observedActions':sorted(observed),
          'resolvedAssets':requests,'browserErrors':errors}),flush=True)
    except Exception:
        print(json.dumps({'mobile':mobile,'body':page.locator('body').inner_text(timeout=5000)[-3500:],'errors':errors,
            'state':page.evaluate('window.__deepamSmoke?.()'),'requests':requests}),flush=True)
        raise
    finally:
        browser.close()
with sync_playwright() as p:
    verify(p)
    if __import__('os').environ.get('DEEPAM_TEST_MOBILE')=='1': verify(p,True)
server.shutdown()
