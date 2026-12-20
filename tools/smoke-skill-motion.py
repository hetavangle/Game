"""Run after npm run build with Python Playwright. Isolated offline Chromium."""
import functools
import http.server
import pathlib
import threading
import sys
from playwright.sync_api import sync_playwright

WEB = pathlib.Path(__file__).resolve().parents[1] / 'dist'
SHOTS = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
if SHOTS:
    SHOTS.mkdir(exist_ok=True, parents=True)
FIGHTERS = {
    'deepam_schoolboy': 1.19, 'shade': 1.85,
    'hetav': 3.29, 'kenneth': 2.91,
    'abhishek': 4.22, 'aryan': 4.73, 'shaurya': 1.85,
    'tushar': 2.97, 'dwayne': 1.74, 'dhruv_singer': 3.37, 'nikhil': 2.48, 'ayush': 3.56, 'sarthak': 2.30, 'rishi': 2.65, 'akash': 3.83, 'taksh': 4.26, 'shishir': 3.39
}

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

# Call the game's own local versus launcher. Pause the real-time clock while
# stepping the move and the same rig/camera update used in live play.
PROBE = """
window.skillLaunch = async (a,b) => {
  await gP(a,b);
  if (!X) throw Error('Failed to launch ' + a);
  X.paused = true;
  X.endEntry();
  X.ctx.hud.setSuperView(true);
};
window.skillCheck = (side, capture) => {
  const rig = X.rigs[side];
  const caster = X.fighters[side], target = X.fighters[1-side];
  const check = (ok,msg) => {if(!ok) throw Error(caster.char.id + ' ' + msg)};
  const reset = () => {
    X.setPhase('fight');
    for (const f of X.fighters) {
      f.x = f.side ? 1.48 : -1.48;
      f.facing = f.side ? -1 : 1;
      f.hp = f.meter = 100;
      f.grounded = true;
      f.y = f.vx = f.vy = 0;
      f.attack = null;
      f.forceState('idle');
    }
    X.updateVisuals(st, st);
  };
  // Exercise movement, a direction change, a jump and a wall impact.
  reset();
  for(let i=0;i<5;i++) caster.update({...et(),moveX:1},target.x);
  check(caster.vx>0 && caster.x>-1.49, 'walk');
  for(let i=0;i<5;i++) caster.update({...et(),moveX:-1},target.x);
  check(caster.vx<0, 'reverse');
  reset();
  caster.update({...et(),up:true,moveX:0},target.x);
  let peak=0, steps=0;
  while(!caster.grounded && steps++<80) {
    caster.update(et(),target.x);
    peak=Math.max(peak,caster.y);
  }
  check(peak>1 && caster.y===0 && caster.grounded, 'jump');
  caster.x=6.49;
  caster.applyHit({height:'mid',push:3,knockdown:true,launch:5},5,1);
  for(let i=0;i<40;i++) {
    caster.update(et(),target.x);
    check(caster.x<=6.5&&caster.y>=0,'wall bounds');
  }
  check(caster.grounded && caster.x<6.49,'wall bounce');
  for (const id of ['special1','special2']) {
    reset();
    X.triggerAttack(side,id);
    let visible = false;
    for(let n=0;n<qm(caster.attack.def);n++) {
      caster.attack.frame=n;
      X.updateVisuals(st,st);
      visible ||= !!rig.skillTrails?.left.mesh.visible;
    }
    check(visible,id + ' trail not shown');
  }
  const run = (parry, grab) => {
    reset();
    check(!rig.skillTrails.left.mesh.visible, 'stale trail');
    X.triggerSuper(side,false);
    const move=X.superMove;
    let frames=0, hits=0;
    const tick = () => {
      if(parry && move.parryOpen()) move.tryParry();
      const hp=target.hp;
      move.step(st);
      if(target.hp<hp) hits++;
      X.updateVisuals(st,st);
      for (const pose of [move.targetPose,move.casterPose])
        if(pose) check(Object.values(pose).every(Number.isFinite),'bad pose at '+move.t);
      check(++frames<490,'timeout');
    };
    while(!move.done && (!grab || move.t < capture)) tick();
    const finish = () => {
      while(!move.done) tick();
      check(move.parried===parry, 'parry status');
      check(target.hp===(parry?100:70) && hits===(parry?0:1),'hp '+target.hp+' hits '+hits);
      check(parry || frames===(caster.char.id==='aryan'?465:['abhishek','rishi'].includes(caster.char.id)?360:['nikhil','akash'].includes(caster.char.id)?444:caster.char.id==='taksh'?378:caster.char.id==='shishir'?390:300),'duration '+frames);
      X.finishSuper();
      check(!move.root.parent,'move remained in scene');
      return frames;
    };
    if(grab) {
      window.skillFinish=finish;
      move.root.traverse(o=>{
        if(o.name==='skill-ribbon') check(o.geometry.attributes.position.array.every(Number.isFinite),'invalid strip');
      });
      QN();
      return move.t;
    }
    return finish();
  };
  window.skillParry=()=>run(true,false);
  return {fighter:caster.char.id,at:run(false,true)};
};
"""

def main():
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0),
            functools.partial(Quiet, directory=str(WEB))) as server, sync_playwright() as p:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        base = 'http://127.0.0.1:' + str(server.server_port)
        browser = p.chromium.launch(args=['--enable-unsafe-swiftshader','--mute-audio'])
        context = browser.new_context(viewport={'width': 960, 'height': 540}, service_workers='block')
        errors = []
        def routes(route):
            url = route.request.url
            if not url.startswith(base + '/'):
                return route.abort()
            if '/api/' in url:
                return route.fulfill(status=404, content_type='application/json', body='{}')
            if '/assets/main-_enmwo5C.js' in url:
                src = (WEB/'assets/main-_enmwo5C.js').read_text(encoding='utf-8')
                return route.fulfill(content_type='application/javascript',body=src+'\n'+PROBE)
            return route.continue_()
        context.route('**/*',routes)
        page = context.new_page()
        page.on('pageerror', lambda error: (errors.append(str(error)),print(str(error),flush=True)))
        page.goto(base+'/?cine=0', wait_until='domcontentloaded')
        page.wait_for_function('!!window.skillLaunch && !!window.__game')
        for _ in range(45):
            for selector in ['text=Play as a guest', '#cine-skip', '#title .logo']:
                if page.locator(selector).last.is_visible():
                    page.locator(selector).last.dispatch_event('click')
            if page.locator('[data-tile="shade"]').first.is_visible():
                break
            page.wait_for_timeout(230)
        ids = list(FIGHTERS)
        for start in range(0, len(ids), 2):
            pair = ids[start:start+2]
            print('Testing', pair, flush=True)
            page.evaluate('p=>skillLaunch(...p)',pair if len(pair)==2 else pair+[ids[0]])
            for side, fighter in enumerate(pair):
                result = page.evaluate('args=>skillCheck(...args)',[side,FIGHTERS[fighter]])
                assert result['fighter'] == fighter, result
                if SHOTS:
                    page.wait_for_timeout(2150)
                    page.screenshot(path=SHOTS/(fighter+'.png'))
                result['frames'] = page.evaluate('skillFinish()')
                result['parryFrames'] = page.evaluate('skillParry()')
                print(result, flush=True)
        browser.close()
        server.shutdown()
        assert not errors, errors

if __name__ == '__main__':
    main()
