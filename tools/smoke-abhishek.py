"""Exercises Abhishek via the actual local character picker and match loop."""
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
ID='abhishek'
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)


probe="""
window.__abhishekSmoke=()=>{
 const f=X?.fighters?.find(f=>f.char?.id==='abhishek'), b=Bp.abhishek, m=X?.superMove;
 return {phase:X?.phase,state:Rk,active:m instanceof AbhishekAmbassador, t:m instanceof AbhishekAmbassador?m.t:0, fighter:f?.char.id,
   hp:X?.fighters?.find(a=>a.char?.id!=='abhishek')?.hp, released:m instanceof AbhishekAmbassador?m.goods.filter(v=>v.released).length:0,
   visible:m instanceof AbhishekAmbassador?m.goods.filter(v=>v.model.visible).length:0,
   clips:b?.clips?.length, textured:(()=>{let ok=false;b?.scene.traverse(o=>{if(o.isSkinnedMesh&&o.material?.map)ok=true});return ok})()};
};
window.__abhishekCharge=()=>{const i=X?.fighters?.findIndex(f=>f.char.id==='abhishek');if(i>=0){X.fighters[i].meter=100;X.triggerSuper(i,false)}};
window.__abhishekKo=()=>{const target=X.fighters.find(f=>f.char.id!=='abhishek');target.knockOut(1,0,0);};
window.__abhishekFrames=[];
function abhishekFrame(){const s=window.__abhishekSmoke();if(s.fighter)window.__abhishekFrames.push(s);requestAnimationFrame(abhishekFrame)}
requestAnimationFrame(abhishekFrame);
"""
def verify(p,mobile=False):
    browser=p.chromium.launch(executable_path=str(CHROME) if CHROME.is_file() else None,headless=True,
        args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--mute-audio'])
    context=browser.new_context(viewport={'width':900 if not mobile else 900,'height':570 if not mobile else 430},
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
        if page.locator('#legal-ok').is_visible(): page.locator('#legal-ok').dispatch_event('click')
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
        print('picker reached',flush=True)
        tile=page.locator('[data-tile="abhishek"]')
        tile.wait_for(timeout=45000)
        assert tile.locator('img').get_attribute('alt')=='Abhishek'
        assert all(page.locator('[data-tile="'+x+'"]').count()==1 for x in ('deepam_schoolboy','shade','hetav','kenneth'))
        tile.click()
        page.wait_for_function('window.__abhishekSmoke().clips===26 && window.__abhishekSmoke().textured',timeout=60000)
        print('textured model and full clips loaded',flush=True)
        page.locator('[data-diff=easy]').dispatch_event('click')
        page.locator('#fight-btn').dispatch_event('click')
        page.wait_for_function("window.__abhishekSmoke().fighter==='abhishek' && window.__abhishekSmoke().phase==='fight'",timeout=80000)
        assert 'ABHISHEK' in page.locator('#hud .side.left .name').inner_text().upper()
        before=page.evaluate('window.__abhishekSmoke().hp')
        page.evaluate('window.__abhishekCharge()')
        page.wait_for_function("window.__abhishekFrames.some(x=>x.released===4 && x.visible>0)",timeout=50000)
        page.wait_for_function("!window.__abhishekSmoke().active && window.__abhishekSmoke().phase==='fight'",timeout=50000)
        after=page.evaluate('window.__abhishekSmoke().hp')
        t=page.evaluate('Math.max(...window.__abhishekFrames.map(x=>x.t))')
        assert before-after==30,(before,after)
        assert 5.75<t<=6,t
        print('all four gifts visible and super completed',round(t,3),flush=True)
        page.evaluate('window.__abhishekKo()')
        page.wait_for_function("document.querySelector('#flash')?.style.background.includes('245, 238, 223')",timeout=40000)
        assert not errors, errors
        assert any(code==200 and '/abhishek.glb?v=abhishek-v1435' in url for url,code in requests),requests
        print(json.dumps(dict(duration=t,projectiles=4,damage=30,koFlash=page.locator('#flash').evaluate('e=>e.style.background'),browserErrors=errors)),flush=True)
    except Exception:
        print(json.dumps({'mobile':mobile,'body':page.locator('body').inner_text(timeout=5000)[-3500:],'errors':errors,
            'state':page.evaluate('window.__abhishekSmoke?.()'),'requests':requests}),flush=True)
        raise
    finally:
        browser.close()
with sync_playwright() as p:
    verify(p)
    if __import__('os').environ.get('ABHISHEK_TEST_MOBILE')=='1': verify(p,True)
server.shutdown()
