from playwright.sync_api import sync_playwright
from pathlib import Path
import os, tempfile
p=Path(__file__).with_name('index.html')
output=Path(tempfile.mkdtemp(prefix='snugcraft-smoke-'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1,accept_downloads=True,reduced_motion='reduce')
 errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 page.set_content(p.read_text());page.wait_for_function("document.querySelector('#status').classList.contains('good')",timeout=10000)
 page.screenshot(path=str(output/'desktop.png'),full_page=True)
 # All nine swatches must modify the actual canvas and scene while preserving framing.
 import json, hashlib
 images=set(); geometry=None
 for button in page.locator('#materials button').all():
  material=button.get_attribute('data-material');button.click()
  assert button.get_attribute('aria-pressed')=='true'
  scene=json.loads(page.locator('#sceneJSON').input_value());entity=scene['panels'][0]['entities'][0]
  assert entity['type']=='apple' and entity['material']==material
  current=(entity['x'],entity['y'],entity['scale'],scene['panels'][0]['background'])
  if geometry is None:geometry=current
  assert current==geometry
  images.add(hashlib.sha256(page.locator('#canvas').screenshot()).hexdigest())
 assert len(images)==9, 'Each material must visibly change the canvas'
 page.locator('#returnPattern').click();assert page.locator('#sceneTitle').inner_text()=='Apple'
 assert page.locator('#materials button[aria-pressed=true]').count()==0
 print('Material drawer: 9 distinct canvas previews, stable framing, reset passed')
 print('INITIAL',page.locator('#status').inner_text(),page.locator('#renderTime').inner_text())
 for k in ['Giving','Regret','Walking slowly','Cereal in a bowl','Drinking tea','Sleeping']:
  page.locator('#search').fill(k);page.locator('.concept').first.click();print(k,page.locator('#status').inner_text(),page.locator('#renderTime').inner_text());
  if k in ['Regret','Drinking tea','Sleeping']:page.locator('#canvas').screenshot(path=str(output/(k.split()[0]+'.png')))
 page.locator('#search').fill('small');page.locator('.concept').first.click();page.locator('#contrast').click();assert page.locator('#contrastBox').is_visible()
 page.locator('#example').select_option('4');page.locator('#compose').click();assert 'successfully' in page.locator('#composeStatus').inner_text();page.locator('#motionRange').fill('650');page.locator('#motionRange').dispatch_event('input');print('compose',page.locator('#status').inner_text())
 page.locator('#example').select_option('8');page.locator('#compose').click();assert 'UNSUPPORTED_ACTION' in page.locator('#composeStatus').inner_text()
 with page.expect_download() as d:page.locator('#png').click()
 print('download',d.value.suggested_filename)
 page.locator('#test').click();page.wait_for_function("document.querySelector('#results').textContent.includes('checks')");print(page.locator('#results').inner_text())
 # Browser batch: exercise every object drawing recipe, check performance; no canvas exceptions.
 print(page.evaluate('''async()=>{const cv=document.createElement('canvas');cv.width=720;cv.height=460;const r=new Snugcraft.Renderer(cv,SnugcraftTextures);await r.ready;const times=[];let n=0;for(const c of Snugcraft.describe().concepts){const s=Snugcraft.compose(c.key,'browser').scene;let t=performance.now();r.render(s,s.duration*.5);times.push(performance.now()-t);n++}times.sort((a,b)=>a-b);return {n,median:times[Math.floor(n*.5)],p95:times[Math.floor(n*.95)],max:times.at(-1),textures:Object.keys(r.tiles).length}}'''))
 page.set_viewport_size({'width':390,'height':844});page.locator('#search').fill('apple');page.locator('.concept').first.click();page.screenshot(path=str(output/'mobile.png'),full_page=True);print('mobile width',page.evaluate('document.documentElement.scrollWidth'), 'errors',errors);assert not errors
 b.close()
