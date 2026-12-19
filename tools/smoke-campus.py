"""Verify PCCE, all original stage choices and the local match camera."""
import functools
import http.server
import sys
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
OUT=ROOT.parent/'_archive'/'pcce-stage'
OUT.mkdir(parents=True,exist_ok=True)
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)
probe='''
window.campusTest=()=>({screen:Rk,stage:Vk,arena:fk.stage,visible:Object.entries(fk.themeGroups).filter(([id,g])=>g.visible).map(([id])=>id),
  phase:X?.phase, flags:fk.flagGroup.visible, draws:ok.info.render.calls, count:ok.info.render.triangles,
  textures:ok.info.memory.textures,geo:ok.info.memory.geometries,cam:dk.camera.position.toArray()});
window.campusFreeze=()=>{X.bot.think=()=>et()};
'''
def verify(p,mobile=False):
    browser=p.chromium.launch(executable_path=str(CHROME) if CHROME.is_file() else None,headless=True,
        args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--mute-audio'])
    context=browser.new_context(viewport={'width':1280 if not mobile else 880,'height':760 if not mobile else 410},
        is_mobile=mobile, has_touch=mobile, service_workers='block')
    page=context.new_page()
    errors=[]
    page.on('pageerror', lambda e: errors.append(e.stack or str(e)))
    page.on('console',lambda msg: errors.append(msg.text) if 'Shader Error' in msg.text else None)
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
        prefix='touch' if mobile else 'desktop'
        def state():
            return page.evaluate('window.campusTest()')
        def capture(name):
            print(prefix,name,state(),flush=True)
            page.screenshot(path=str(OUT/(prefix+'-'+name+'.png')))
        page.locator('[data-stage=pcce].selected').wait_for(timeout=40000)
        assert state()['visible']==['pcce'] and not state()['flags']
        page.locator('[data-tile="shade"]').dispatch_event('click')
        page.wait_for_timeout(1100)
        capture('select')
        assert page.locator('[data-tile="tushar"]').count()==1
        assert page.locator('[data-stage]').count()==4
        assert page.evaluate('''Array.from(document.querySelectorAll('[data-stage]')).every(el=>{
          const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight
        })''')
        for stage in ['sansad','jantar','road','pcce']:
            page.locator('[data-stage="'+stage+'"]').click(timeout=5000)
            assert state()['visible']==[stage] and state()['flags']==(stage!='pcce'), state()
        if not mobile:
            page.keyboard.press('t')
            assert state()['arena']=='sansad'
            page.locator('[data-stage=pcce]').click()
        page.locator('[data-diff=easy]').dispatch_event('click')
        page.locator('#fight-btn').dispatch_event('click')
        page.wait_for_function("window.campusTest().phase==='fight'",timeout=75000)
        page.evaluate('window.campusFreeze()')
        page.wait_for_timeout(1300)
        capture('fight')
        assert state()['arena']=='pcce'
        if not mobile:
            page.keyboard.down('ArrowRight')
            page.wait_for_timeout(1050)
            page.keyboard.up('ArrowRight')
            page.wait_for_timeout(720)
            capture('close')
        assert not errors,errors
    except Exception:
        print(errors,flush=True)
        page.screenshot(path=str(OUT/'error.png'))
        raise
    finally: browser.close()
with sync_playwright() as p:
    if '--mobile' not in sys.argv:verify(p)
    if '--desktop' not in sys.argv:verify(p,True)
server.shutdown()
