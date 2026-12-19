"""Exercises Tushar via the actual local character picker and match loop."""
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
ID='tushar'
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)




probe="""
window.__tusharSmoke=()=>{
 const f=X?.fighters?.find(f=>f.char?.id==='tushar'), b=Bp.tushar, m=X?.superMove;
 return {phase:X?.phase,state:Rk,fighter:f?.char.id,active:m instanceof TusharJoshuaAttack,t:m instanceof TusharJoshuaAttack?m.t:0,
  hp:X?.fighters?.find(a=>a.char.id!=='tushar')?.hp, phone:m instanceof TusharJoshuaAttack&&m.phone.g.visible,
  call:m instanceof TusharJoshuaAttack&&m.calling, rings:m instanceof TusharJoshuaAttack&&m.rings.some(r=>r.g.visible),
  released:m instanceof TusharJoshuaAttack?m.words.filter(w=>w.released).length:0,
  words:m instanceof TusharJoshuaAttack?m.words.filter(w=>w.g.visible&&w.g.children.some(c=>c.material?.map)).length:0,
  clips:b?.clips?.length,textured:(()=>{let ok=false;b?.scene.traverse(o=>{if(o.isSkinnedMesh&&o.material?.map)ok=true});return ok})()};
};
window.__tusharCharge=()=>{const i=X?.fighters?.findIndex(f=>f.char.id==='tushar');if(i>=0){X.fighters[i].meter=100;X.triggerSuper(i,false)}};
window.__tusharFrames=[];
function tusharFrame(){const s=window.__tusharSmoke();if(s.fighter)window.__tusharFrames.push(s);requestAnimationFrame(tusharFrame)}
requestAnimationFrame(tusharFrame);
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
        tile=page.locator('[data-tile="tushar"]')
        tile.wait_for(timeout=45000)
        assert tile.locator('img').get_attribute('alt')=='Tushar'
        assert all(page.locator('[data-tile="'+i+'"]').count()==1 for i in ('deepam_schoolboy','shade','hetav','kenneth','abhishek','aryan'))
        tile.dispatch_event('click')
        page.wait_for_function('window.__tusharSmoke().clips===26 && window.__tusharSmoke().textured',timeout=65000)
        print('textured model and full clips loaded',flush=True)
        page.locator('[data-diff=easy]').dispatch_event('click')
        page.locator('#fight-btn').dispatch_event('click')
        page.wait_for_function("window.__tusharSmoke().fighter==='tushar' && window.__tusharSmoke().phase==='fight'",timeout=90000)
        assert 'TUSHAR' in page.locator('#hud .side.left .name').inner_text().upper()
        before=page.evaluate('window.__tusharSmoke().hp')
        page.evaluate('window.__tusharCharge()')
        page.wait_for_function("window.__tusharFrames.some(x=>x.phone && x.call && x.rings)",timeout=50000)
        assert 'JOSHUA ATTACK' in page.locator('#super-banner').inner_text().upper()
        page.wait_for_function("window.__tusharFrames.some(x=>x.released===1 && x.words>0) && window.__tusharFrames.some(x=>x.released===2 && x.words>0)",timeout=50000)
        page.wait_for_function("!window.__tusharSmoke().active && window.__tusharSmoke().phase==='fight'",timeout=50000)
        after=page.evaluate('window.__tusharSmoke().hp')
        duration=page.evaluate('Math.max(...window.__tusharFrames.map(x=>x.t))')
        assert before-after==30,(before,after)
        assert 4.75<duration<=5,duration
        assert not errors,errors
        assert any(code==200 and url.endswith('/tushar.glb?v=tushar-v1454') for url,code in requests),requests
        print(json.dumps(dict(duration=duration,callPose=True,words=2,damage=30,browserErrors=errors)),flush=True)
    except Exception:
        print(json.dumps({'mobile':mobile,'body':page.locator('body').inner_text(timeout=5000)[-3500:],'errors':errors,
            'state':page.evaluate('window.__tusharSmoke?.()'),'requests':requests}),flush=True)
        raise
    finally:
        browser.close()
with sync_playwright() as p:
    verify(p)
    if __import__('os').environ.get('TUSHAR_TEST_MOBILE')=='1': verify(p,True)
server.shutdown()
