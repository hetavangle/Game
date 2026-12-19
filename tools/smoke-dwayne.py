"""Exercises Dwayne via the actual local character picker and match loop."""
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
ID='dwayne'
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)





probe="""
window.__dwayneSmoke=()=>{
 const f=X?.fighters?.find(f=>f.char?.id==='dwayne'), b=Bp.dwayne, m=X?.superMove;
 const active=m instanceof DwayneHackAttack;
 const a=active?m.d.audio:null;
 const sign=active?a?.clip:null;
 const buf=active?a?.bufClip:null;
 return {phase:X?.phase,state:Rk,fighter:f?.char.id,active,t:active?m.t:0,
  hp:X?.fighters?.find(a=>a.char.id!=='dwayne')?.hp, panel:active&&m.console.visible,
  spoken:active&&m.spoke, voiceTime:sign?.src?.includes('dwayne-hack-line')?sign.currentTime:buf?Math.max(0,a.ctx.currentTime-buf.startedAt):0,
  launched:active?m.packets.filter(x=>x.sent).length:0, visible:active?m.packets.filter(x=>x.node.visible&&x.node.children.some(p=>p.material?.map)).length:0,
  clips:b?.clips?.length,textured:(()=>{let ok=false;b?.scene.traverse(o=>{if(o.isSkinnedMesh&&o.material?.map)ok=true});return ok})()};
};
window.__dwayneCharge=()=>{const i=X?.fighters?.findIndex(f=>f.char.id==='dwayne');if(i>=0){X.fighters[i].meter=100;X.triggerSuper(i,false)}};
window.__dwayneFrames=[];
function dwayneFrame(){const s=window.__dwayneSmoke();if(s.fighter)window.__dwayneFrames.push(s);requestAnimationFrame(dwayneFrame)}
requestAnimationFrame(dwayneFrame);
"""
def verify(p,mobile=False):
    browser=p.chromium.launch(executable_path=str(CHROME) if CHROME.is_file() else None,headless=True,
        args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--mute-audio','--autoplay-policy=no-user-gesture-required'])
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
        tile=page.locator('[data-tile="dwayne"]')
        tile.wait_for(timeout=45000)
        assert tile.locator('img').get_attribute('alt')=='Dwayne'
        assert all(page.locator('[data-tile="'+i+'"]').count()==1 for i in ('deepam_schoolboy','shade','hetav','kenneth','abhishek','aryan','tushar'))
        tile.dispatch_event('click')
        page.wait_for_function('window.__dwayneSmoke().clips===26 && window.__dwayneSmoke().textured',timeout=65000)
        print('textured model loaded',flush=True)
        page.locator('[data-diff=easy]').dispatch_event('click')
        page.locator('#fight-btn').dispatch_event('click')
        page.wait_for_function("window.__dwayneSmoke().fighter==='dwayne' && window.__dwayneSmoke().phase==='fight'",timeout=90000)
        assert 'DWAYNE' in page.locator('#hud .side.left .name').inner_text().upper()
        before=page.evaluate('window.__dwayneSmoke().hp')
        page.evaluate('window.__dwayneCharge()')
        page.wait_for_function("window.__dwayneFrames.some(x=>x.panel&&x.spoken&&x.voiceTime>.06)",timeout=50000)
        assert 'HACK ATTACK' in page.locator('#super-banner').inner_text().upper()
        print('voice playback and terminal visible',flush=True)
        page.wait_for_function("window.__dwayneFrames.some(x=>x.launched===3 && x.visible>0)",timeout=50000)
        page.wait_for_function("!window.__dwayneSmoke().active && window.__dwayneSmoke().phase==='fight'",timeout=50000)
        after=page.evaluate('window.__dwayneSmoke().hp')
        duration=page.evaluate('Math.max(...window.__dwayneFrames.map(x=>x.t))')
        assert before-after==30,(before,after)
        assert 4.75<duration<=5,duration
        assert not errors,errors
        assert any(code==200 and url.endswith('/dwayne.glb?v=dwayne-v1520-fit2') for url,code in requests),requests
        assert any(code in (200,206) and url.endswith('/dwayne-hack-line.mp3') for url,code in requests),requests
        print(json.dumps(dict(duration=duration,voice=True,terminal=True,glitchPulses=3,damage=30,browserErrors=[])),flush=True)
    except Exception:
        print(json.dumps({'mobile':mobile,'body':page.locator('body').inner_text(timeout=5000)[-3500:],'errors':errors,
            'state':page.evaluate('window.__dwayneSmoke?.()'),'requests':requests}),flush=True)
        raise
    finally:
        browser.close()
with sync_playwright() as p:
    verify(p)
    if __import__('os').environ.get('DWAYNE_TEST_MOBILE')=='1': verify(p,True)
server.shutdown()
