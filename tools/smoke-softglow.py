"""Verify softer glare in the real PCCE stage."""
import functools
import http.server
import sys
import pathlib
import threading
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[1]
WEB=ROOT/'dist'
CHROME=pathlib.Path.home()/'AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe'
ENT='main-_enmwo5C.js'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(WEB)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)

probe='''
window.checkSoftGlow=()=>{
  const b=yk?{strength:yk.strength,radius:yk.radius,threshold:yk.threshold}:null;
  for(const f of fk.flashes) f.life=0;
  fk.paparazzi(6);fk.updateFlashes(0);
  const current=fk.flashes.filter(f=>f.s.visible).map(f=>({opacity:f.s.material.opacity,scale:f.s.scale.x,color:f.s.material.color.getHexString()}));
  for(const f of fk.flashes) f.life=0;
  fk.updateFlashes(0);
  return {b,stage:fk.stage,exposure:ok.toneMappingExposure,current,layerGain:bk?.opts?.glowGain,
    cleared:fk.flashes.every(f=>!f.s.visible)};
};
'''
def verify(p,mobile=False):
    browser=p.chromium.launch(executable_path=str(CHROME) if CHROME.is_file() else None,headless=True,
        args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--mute-audio'])
    context=browser.new_context(viewport={'width':900 if not mobile else 880,'height':570 if not mobile else 410},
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
        if page.locator('#legal-ok').is_visible(): page.locator('#legal-ok').dispatch_event('click')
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

        page.locator('[data-stage="pcce"]').dispatch_event('click')
        page.locator('[data-tile="tushar"]').dispatch_event('click')
        data=page.evaluate('window.checkSoftGlow()')
        assert data['stage']=='pcce' and abs(data['exposure']-1.03)<.001,data
        assert len(data['current'])==6 and data['cleared'],data
        assert all(x['opacity']<=.280001 and x['scale']<=.640001 and x['color']=='ede3d5' for x in data['current']),data
        if data['b']:
            assert data['b']=={'strength':.23,'radius':.26,'threshold':1.4},data
        assert not errors,errors
        print(data,flush=True)
    finally: browser.close()
with sync_playwright() as p:
    verify(p)
server.shutdown()
