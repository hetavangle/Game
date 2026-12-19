"""Exercises Kenneth via the actual local character picker and match loop."""
import functools
import http.server
import json
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
ID='kenneth'
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)

probe="""
window.__kennethSmoke=()=>{
 const f=X?.fighters?.find(f=>f.char?.id==='kenneth'),rig=f?X?.rigs?.[f.side]:null, b=Bp.kenneth;
 const m=X?.superMove;
 const prop=rig?.root.getObjectByName('kenneth-transmitter');
 return {phase:X?.phase, elapsed:m instanceof KennethDroneSwarm?m.t:null, state:Rk, fighter:f?.char.id, press:f?.attack?.def?.id,selected:Y,
     held:!!prop?.visible, guardPose:rig?.current?.rEl, moving:f?.state==='walk', radioId:prop?.uuid, transmitting:(prop?.userData?.kennethRadio?.bars?.emissiveIntensity??0)>1, propDistance:prop?.position.length(),
     opponentHp:X?.fighters?.find(f=>f.char.id!=='kenneth')?.hp,
     swarm:m instanceof KennethDroneSwarm, drones:m instanceof KennethDroneSwarm?m.drones.filter(v=>v.g.visible).length:0,
     clips:b?.clips?.length, textured:(()=>{let ok=false;b?.scene.traverse(o=>{if(o.isSkinnedMesh&&o.material?.map)ok=true});return ok})(),
     previewHeld:!!hA.kenneth?.root.getObjectByName('kenneth-transmitter')?.visible};
};
window.__kennethCharge=()=>{const i=X?.fighters?.findIndex(f=>f.char.id==='kenneth');if(i>=0){X.fighters[i].meter=100;X.triggerSuper(i,false)}};
window.__kennethFrames=[];
function kennethFrame(){const s=window.__kennethSmoke();if(s.fighter)window.__kennethFrames.push(s);requestAnimationFrame(kennethFrame)}
requestAnimationFrame(kennethFrame);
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
        print('picker reached',flush=True)
        tile=page.locator('[data-tile="kenneth"]')
        tile.wait_for(timeout=45000)
        assert tile.locator('img').get_attribute('alt')=='Kenneth'
        assert all(page.locator('[data-tile="'+i+'"]').count()==1 for i in ('deepam_schoolboy','shade','hetav','ravi'))
        tile.click()
        page.wait_for_function('window.__kennethSmoke().clips===26 && window.__kennethSmoke().textured && window.__kennethSmoke().previewHeld',timeout=60000)
        print('textured model, clips and transmitter loaded',flush=True)
        page.locator('[data-diff=easy]').dispatch_event('click')
        page.locator('#fight-btn').click(timeout=30000)
        page.wait_for_function("window.__kennethSmoke().fighter==='kenneth' && window.__kennethSmoke().phase==='fight' && window.__kennethSmoke().held",timeout=75000)
        assert 'KENNETH' in page.locator('#hud .side.left .name').inner_text().upper()
        state=page.evaluate('window.__kennethSmoke()')
        assert 0.05<state['propDistance']<3.5,state
        page.wait_for_function('window.__kennethSmoke().guardPose>1.15 && window.__kennethSmoke().guardPose<1.86',timeout=13000)
        page.keyboard.down('ArrowRight')
        page.wait_for_function('window.__kennethFrames.some(f=>f.moving&&f.held)',timeout=11000)
        page.keyboard.up('ArrowRight')
        print('transmitter held in match',flush=True)
        page.evaluate('window.__kennethCharge()')
        page.wait_for_function("window.__kennethFrames.some(x=>x.drones===5&&x.held&&x.transmitting)",timeout=50000)
        page.wait_for_function("!window.__kennethSmoke().swarm && window.__kennethSmoke().phase==='fight'",timeout=50000)
        final=page.evaluate('window.__kennethSmoke()')
        assert state['opponentHp']-final['opponentHp']==30,(state,final)
        assert final['held'] and not final['transmitting'] and final['drones']==0 and final['radioId']==state['radioId'],(state,final)
        page.keyboard.down('j')
        page.wait_for_function("window.__kennethFrames.some(f=>f.press==='jab'&&f.held&&!f.swarm)",timeout=22000)
        page.keyboard.up('j')
        finish=page.evaluate("Math.max(...window.__kennethFrames.map(x=>x.elapsed||0))")
        assert 4.75<finish<=5,finish
        assert all('undefined' not in str(x) for x in errors)
        assert not errors,errors
        assert any(code==200 and url.endswith('/kenneth.glb?v=kenneth-v1424-fit2') for url,code in requests),requests
        print(json.dumps(dict(transmitter=True,visibleDrones=5,damage=30,clips=26,textured=True,browserErrors=errors)),flush=True)
    except Exception:
        print(json.dumps({'mobile':mobile,'body':page.locator('body').inner_text(timeout=5000)[-3500:],'errors':errors,
            'state':page.evaluate('window.__kennethSmoke?.()'),'requests':requests}),flush=True)
        raise
    finally:
        browser.close()
with sync_playwright() as p:
    verify(p)
    if __import__('os').environ.get('KENNETH_TEST_MOBILE')=='1': verify(p,True)
server.shutdown()
