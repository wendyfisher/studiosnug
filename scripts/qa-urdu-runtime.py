"""Browser smoke tests for the recovered, renamed runtime."""
import sys
from playwright.sync_api import sync_playwright, expect
URL=sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8765/library/nazar/play/"
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    page=browser.new_page(viewport={"width":1280,"height":800})
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(URL,wait_until="networkidle")
    expect(page).to_have_title("Urdu Picture Matching Game")
    expect(page.locator(".brand")).to_have_count(0)
    expect(page.locator("#sound")).to_have_count(0)
    expect(page.locator("#musicStatus")).to_have_count(0)
    expect(page.locator("#musicToggle")).to_be_visible()
    expect(page.locator("#prompt")).to_have_count(0)
    expect(page.locator("#scene")).to_have_count(0)
    expect(page.locator(".rabbit-toggle-text")).to_be_hidden()
    expect(page.locator(".rabbit-volume-label")).to_be_hidden()
    expect(page.locator("#musicToggle")).to_have_attribute("aria-label","Turn music off")
    expect(page.locator("#musicVolume")).to_be_visible()
    expect(page.locator("#lvl")).to_have_text("Level 1")
    expect(page.locator("#action")).to_have_text("Begin practice")
    page.locator("#action").click()
    expect(page.locator(".choice").first).to_be_enabled()
    assert page.evaluate("semanticCardRenderer instanceof CardCompositor && semanticCardRenderer.style === 'woodland-chibi-v2' && semanticCardRenderer.metrics.ms >= 0"),"Live practice must actually invoke the new compositor"
    assert page.evaluate("document.querySelector('#canvas').dataset.artStyle==='woodland-chibi-v2'")
    assert page.evaluate("semanticCardRenderer.cache.size > 0"),"Live practice must cache the new rendered card"
    assert page.evaluate("""() => {
      const canvas=document.querySelector('#canvas'),c=canvas.getContext('2d');
      // A real v2 frame is drawn at y=14, not merely a version string.
      const pixels=c.getImageData(300,10,1,10).data;
      return Array.from({length:10},(_,i)=>pixels[4*i]<115 && pixels[4*i+1]<100 && pixels[4*i+2]<90).some(Boolean);
    }"""),"V2 ink frame must actually be visible on the live card"
    side=page.evaluate("round.side")
    assert page.evaluate("Array.from(document.querySelectorAll('.sibling-puppet')).every(i=>i.complete && i.naturalWidth>0)"),"Both selected photographic sprites must load"
    expect(page.locator(".sibling-yarn")).to_be_visible()
    assert page.evaluate("""() => [...document.querySelectorAll('.amigurumi-options .choice')].every(b=>{
        const i=b.querySelector('.sibling-puppet'),t=b.querySelector('span[lang]'),a=i.getBoundingClientRect(),s=t.getBoundingClientRect(),p=b.getBoundingClientRect();
        return i.src.includes(b.getAttribute('aria-keyshortcuts')==='F'?'green-girl-f.webp':'orange-boy-j.webp') && a.height>=100 && a.left>=p.left && a.right<=p.right && s.left>=p.left && s.right<=p.right && (a.right<=s.left || s.right<=a.left || a.bottom<=s.top) && getComputedStyle(b).backgroundImage==='none' && getComputedStyle(b).backgroundColor==='rgba(0, 0, 0, 0)' && getComputedStyle(t).backgroundImage.includes('data:image/webp') && getComputedStyle(t).borderTopStyle==='solid' && getComputedStyle(t,'::before').backgroundImage.includes('repeating-linear-gradient') && getComputedStyle(t).color==='rgb(22, 19, 16)';
    })"""),"Selected photographic tag puppets and embroidered sentence scraps must remain separate and legible"
    assert page.evaluate("""() => {
        const s=document.querySelector('.tablet-screen'),r=s.getBoundingClientRect(),p=document.querySelector('.amigurumi-options').getBoundingClientRect(),a=document.querySelector('.picture-row').getBoundingClientRect();
        return p.top>=r.top && p.bottom<=r.bottom-2 && a.bottom<=p.top && s.scrollHeight<=s.clientHeight+2
    }"""),"Entire large F/J assembly must fit above the lower case edge without scrolling"
    for i in [0,1]:
        target=page.locator(".choice").nth(i)
        target.hover()
        assert target.evaluate("""b=>getComputedStyle(b.querySelector('.sibling-puppet')).animationName==='sibling-greeting' && getComputedStyle(b.querySelector('.sibling-art-window'),'::before').animationName==='sibling-amber-fade'"""),"Each letter must greet pointer with a finite amber fade"
        assert page.evaluate("data.turn")==0,"Hover must never answer the question"
        page.mouse.move(0,0)
    assert page.evaluate("""() => {const s=getComputedStyle(document.querySelector('.rabbit-apparatus'),'::before');return s.backgroundImage.includes('46% 43%') && s.backgroundImage.includes('28% 23%') && s.transitionProperty==='opacity'}"""),"Rabbit light must taper within its own bounds"
    page.keyboard.press("f" if side==0 else "j")
    expect(page.locator(".choice").nth(side)).to_have_class("choice good sibling-pressed")
    assert page.locator(".choice").nth(side).evaluate("b=>getComputedStyle(b.querySelector('.sibling-art-window'),'::before').animationName==='sibling-amber-press'"),"Keyboard press must light the amber afterglow"
    expect(page.locator(".amigurumi-options")).to_have_attribute("data-pressed","f" if side==0 else "j")
    assert page.evaluate("getComputedStyle(document.querySelector('.sibling-pressed .sibling-puppet')).animationName==='sibling-squish' && getComputedStyle(document.querySelector('.sibling-thread')).animationName==='sibling-yarn-wiggle'"),"Keyboard press must animate both puppet and yarn"
    expect(page.locator("#status")).to_contain_text("Correct")
    page.wait_for_function("mode === 'play'")
    page.locator("#action").click()
    expect(page.locator("#clock")).to_have_text("Paused")
    expect(page.locator(".choice").first).to_be_disabled()
    page.locator("#action").click()
    expect(page.locator(".choice").first).to_be_enabled()
    page.locator("#wordCount").click()
    expect(page.locator("#collection")).to_be_visible()
    expect(page.locator("#collectionTitle")).to_have_text("Words learned")
    page.locator("#back").click()
    expect(page.locator("#action")).to_have_text("Play")
    page.reload(wait_until="networkidle")
    assert page.evaluate("data.turn")>=1
    assert page.evaluate("saveKey")=="nazar-practice-v1"
    page.locator("#restart").click()
    page.wait_for_url("**?run=*")
    assert page.evaluate("data.turn")==0
    assert page.evaluate("saveKey.startsWith('nazar-practice-v1:')")
    assert page.evaluate("JSON.parse(localStorage.getItem('nazar-practice-v1')).turn")>=1
    page.close()
    lab=browser.new_page(viewport={"width":1000,"height":800})
    lab.on("pageerror",lambda e:errors.append(str(e)))
    lab.goto(URL.rstrip("/")+"/semantic-demo.html",wait_until="networkidle")
    for tier in range(1,5):
        expect(lab.locator("#caption")).to_contain_text("Tier "+str(tier))
        assert lab.evaluate("document.querySelector('#canvas').getContext('2d').getImageData(600,255,1,1).data[3]===255")
        if tier<4: lab.locator("#next").click()
    lab.locator("#metaphors button").nth(1).click()
    expect(lab.locator("#caption")).to_contain_text("Tier 4")
    lab.locator("#bench").click()
    expect(lab.locator("#benchmark")).to_contain_text("Cold p95")
    print(lab.locator("#benchmark").inner_text())
    lab.close()
    gallery=browser.new_page(viewport={"width":1100,"height":850})
    gallery.on("pageerror",lambda e:errors.append(str(e)))
    gallery.goto(URL.rstrip("/")+"/woodland-gallery.html",wait_until="networkidle")
    expect(gallery.locator("#cards figure")).to_have_count(37)
    assert gallery.evaluate("""() => {
      const cards=[...document.querySelectorAll('#cards canvas')];
      const pix=cards.map(c=>c.getContext('2d').getImageData(300,130,1,1).data);
      return pix.every(p=>p[3]===255) && pix[0][0]>pix[0][1] && pix[1][1]>pix[1][0] && wwPaths.size<=320 && !woodlandMode;
    }"""),"Gallery must draw opaque contrasting red/green apples and bounded paths"
    gallery.locator("#gray").check()
    assert gallery.evaluate("""() => {const p=document.querySelector('#cards canvas').getContext('2d').getImageData(300,130,1,1).data;return p[0]===p[1]&&p[1]===p[2]&&p[3]===255}""")
    gallery.close()
    for width in [360,768]:
        mobile=browser.new_page(viewport={"width":width,"height":800})
        mobile.on("pageerror",lambda e:errors.append(str(e)))
        mobile.goto(URL,wait_until="networkidle")
        expect(mobile.locator("#action")).to_be_visible()
        assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth"),f"Horizontal overflow at {width}"
        mobile.locator("#action").click()
        assert mobile.evaluate("semanticCardRenderer instanceof CardCompositor && semanticCardRenderer.cache.size > 0"),"Mobile must use the semantic renderer"
        assert mobile.evaluate("""() => [...document.querySelectorAll('.amigurumi-options .choice')].every(b=>{
          const window=b.querySelector('.sibling-art-window'),a=window.getBoundingClientRect(),s=b.querySelector('span[lang]').getBoundingClientRect();
          return a.height>=100 && getComputedStyle(window).overflow==='hidden' && (a.right<=s.left+1 || s.right<=a.left+1 || a.bottom<=s.top+1);
        })"""),"Mobile puppet and sentence must not overlap"
        side=mobile.evaluate("round.side")
        hit=mobile.locator(".choice").nth(side).locator(".sibling-art-window").bounding_box()
        mobile.mouse.click(hit["x"]+hit["width"]*.5,hit["y"]+hit["height"]*.72)
        expect(mobile.locator("#status")).to_contain_text("Correct")
        expect(mobile.locator(".choice").nth(side)).to_have_class("choice good sibling-pressed")
        assert mobile.locator(".choice").nth(side).evaluate("b=>getComputedStyle(b.querySelector('.sibling-art-window'),'::before').animationName==='sibling-amber-press'"),"Tap/click must light the amber afterglow"
        expect(mobile.locator(".amigurumi-options")).to_have_attribute("data-pressed","f" if side==0 else "j")
        mobile.close()
    # Fresh contexts isolate all test-only state from real learner data.
    timed=browser.new_page(viewport={"width":1024,"height":768})
    timed.on("pageerror",lambda e:errors.append(str(e)))
    timed.goto(URL,wait_until="networkidle")
    expect(timed.locator("#timerMode")).to_have_text("5-second timer")
    timed.locator("#timerMode").click()
    expect(timed.locator("#timerMode")).to_have_text("Untimed practice")
    timed.locator("#action").click()
    expect(timed.locator("#clock")).to_have_text("Untimed")
    timed.wait_for_timeout(5200)
    assert timed.evaluate("data.turn")==0
    timed.locator("#action").click()
    expect(timed.locator("#clock")).to_have_text("Paused")
    timed.locator("#action").click()
    expect(timed.locator("#clock")).to_have_text("Untimed")
    wrong=1-timed.evaluate("round.side")
    timed.locator(".choice").nth(wrong).click()
    expect(timed.locator("#status")).to_contain_text("See the highlighted sentence")
    expect(timed.locator(".choice.good")).to_have_count(1)
    expect(timed.locator(".choice.bad")).to_have_count(1)
    # No duplicate scoring during the feedback interval.
    turn=timed.evaluate("data.turn")
    timed.keyboard.press("f")
    timed.keyboard.press("j")
    assert timed.evaluate("data.turn")==turn
    timed.reload(wait_until="networkidle")
    expect(timed.locator("#timerMode")).to_have_text("Untimed practice")
    timed.locator("#timerMode").click()
    timed.locator("#action").click()
    expect(timed.locator("#status")).to_contain_text("Time up",timeout=7000)
    assert timed.evaluate("data.turn")==turn+1
    timed.close()

    collection=browser.new_page()
    collection.on("pageerror",lambda e:errors.append(str(e)))
    collection.goto(URL,wait_until="networkidle")
    collection.evaluate("data.discovery.known=Object.fromEntries([...concepts.keys()].map(id=>[id,true])); progress()")
    collection.locator("#wordCount").click()
    expect(collection.locator("#cards figure")).to_have_count(24)
    expect(collection.locator("#prev")).to_be_disabled()
    pages=1
    while collection.locator("#next").is_enabled():
        collection.locator("#next").click()
        pages+=1
        assert pages<=10
    assert pages==6
    expect(collection.locator("#next")).to_be_disabled()
    collection.locator("#prev").click()
    expect(collection.locator("#next")).to_be_enabled()
    collection.close()

    broken=browser.new_page()
    broken.on("pageerror",lambda e:errors.append(str(e)))
    broken.add_init_script("localStorage.setItem('nazar-practice-v1', '{broken json')")
    broken.goto(URL,wait_until="networkidle")
    expect(broken.locator("#action")).to_have_text("Begin practice")
    assert broken.evaluate("localStorage.getItem('nazar-practice-v1:invalid-backup')")=="{broken json"
    assert broken.evaluate("data.turn")==0
    broken.close()

    blocked=browser.new_page()
    blocked.on("pageerror",lambda e:errors.append(str(e)))
    blocked.add_init_script("Storage.prototype.setItem=function(){throw new DOMException('Test quota','QuotaExceededError')}")
    blocked.goto(URL,wait_until="networkidle")
    expect(blocked.locator("#saveWarning")).to_be_visible()
    blocked.locator("#action").click()
    blocked.locator(".choice").nth(blocked.evaluate("round.side")).click()
    expect(blocked.locator("#status")).to_contain_text("Correct")
    blocked.close()

    narrow=browser.new_page(viewport={"width":320,"height":640},reduced_motion="reduce")
    narrow.on("pageerror",lambda e:errors.append(str(e)))
    narrow.goto(URL,wait_until="networkidle")
    assert narrow.evaluate("document.documentElement.scrollWidth <= innerWidth"),"Horizontal overflow at 320px"
    expect(narrow.locator("#timerMode")).to_be_visible()
    assert narrow.evaluate("getComputedStyle(document.querySelector('.track i')).transitionDuration")=="0s"
    narrow.close()
    art=browser.new_page(viewport={"width":1280,"height":800})
    art.on("pageerror",lambda e:errors.append(str(e)))
    art.goto(URL,wait_until="networkidle")
    expect(art.locator("#host")).to_be_visible()
    result=art.evaluate("""() => {
      const times=[];
      for(const n of concepts.values()){
        if(!n.icon||n.studyIndex!=null)continue;
        const start=performance.now();craftIcon(n.icon,n.id);times.push(performance.now()-start);
      }
      for(let i=1;i<=craftCast.length;i++)craftHost(i);
      const raw=document.querySelector('#canvas').getContext('2d').getImageData(600,250,1,1).data;
      times.sort((a,b)=>a-b);
      return {count:times.length,p95:times[Math.floor(times.length*.95)],cache:craftPaths.size,pixelAlpha:raw[3]};
    }""")
    assert result["count"]>=70 and result["cache"]<=256 and result["pixelAlpha"]>0,result
    print("Craft rendering measurements (Chromium CI, not a mobile benchmark):",result)
    # Material atlas is bounded, card geometry and controls remain accessible.
    material=art.evaluate("""() => {
      const before=craftPaths.size;
      for(const id of ['cup','bowl','chair','key','book','sock','rabbit','glass']){
        ctx.save();ctx.translate(600,250);craftObject(id);ctx.restore();
      }
      return {tiles:workshopTiles.size,restored:workshopSurface==='felt',backdrop:!!workshopBackdrop,paths:craftPaths.size,background:getComputedStyle(document.body).backgroundImage,choice:getComputedStyle(document.querySelector('.choice')).backgroundImage};
    }""")
    assert material["tiles"]<=8 and material["restored"] and material["backdrop"] and material["paths"]<=256,material
    assert material["choice"]=="none",material
    coverage=art.evaluate("""() => {
      const mapper=new ConceptVisualMapper(),canvas=document.querySelector('#canvas'),renderer=new CardCompositor(canvas),times=[],bad=[];
      for(const n of concepts.values()){
        if(n.studyIndex!=null)continue;
        try{const r=objectVisual(n.id),bp=mapper.fromRound(r);
          if(bp){if(!renderer.render(bp))throw Error('no rendered card');times.push(renderer.metrics.ms);}
          else {const prior=woodlandMode;woodlandMode=true;try{craftIcon(r.icon,r.semantic);}finally{woodlandMode=prior;}}
        }catch(e){bad.push([n.id,String(e)]);}
      }
      times.sort((a,b)=>a-b);return {bad,count:times.length,p95:times[Math.floor(times.length*.95)],cache:renderer.cache.size,paths:wwPaths.size,restored:!woodlandMode};
    }""")
    assert not coverage["bad"] and coverage["count"]>=70 and coverage["cache"]<=12 and coverage["paths"]<=320 and coverage["restored"],coverage
    print("Woodland full curriculum coverage:",coverage)

    assert art.evaluate("""() => {const s=getComputedStyle(document.body,'::after');return s.backgroundImage.includes('/assets/materials/raspberry-dust-truffle/dusty-raspberry-suede.webp') && s.backgroundSize==='cover' && s.backgroundRepeat==='no-repeat' && s.position==='fixed' && s.pointerEvents==='none' && s.zIndex==='-1' && !getComputedStyle(document.querySelector('main')).backgroundImage.includes('dusty-raspberry-suede') && !getComputedStyle(document.querySelector('.rabbit-apparatus')).backgroundImage.includes('dusty-raspberry-suede')}"""),"Selected suede must remain exclusively on the outermost viewport layer"
    assert art.evaluate("""async () => {const i=new Image();i.src='/assets/materials/raspberry-dust-truffle/dusty-raspberry-suede.webp';await i.decode();return i.naturalWidth===1448 && i.naturalHeight===1086}"""),"Approved suede must decode at native resolution"
    assert art.evaluate("""() => {const i=document.querySelector('.tablet-unified'),s=document.querySelector('.tablet-screen');return i && i.complete && i.naturalWidth===1536 && i.naturalHeight===1024 && getComputedStyle(i).objectFit==='contain' && getComputedStyle(i).pointerEvents==='none' && s.contains(document.querySelector('.picture-row')) && s.contains(document.querySelector('.options')) && !document.querySelector('.tablet-binding,.practice-mosaic,.practice-glass,.tablet-inner-binding')}"""),"Single transparent tablet must replace segmented layers and retain live controls"


    print("PASS: bounded material atlas, cached card substrate, archive swatches, material state restoration.")
    art.close()

    # Living Themes is optional, gesture-started and independent of gameplay.
    music=browser.new_page(viewport={"width":1280,"height":800})
    music.on("pageerror",lambda e:errors.append(str(e)))
    music.goto(URL,wait_until="networkidle")
    assert music.evaluate("urduMusic.stream === null")
    expect(music.locator("#musicToggle")).to_have_text("Music on")
    assert music.evaluate("""() => {
        const p=document.querySelector('.rabbit-apparatus'),im=p.querySelector('.rabbit-art'),s=p.querySelector('#musicVolume');
        return im.complete && im.naturalWidth===1774 && im.naturalHeight===887 && p.dataset.music==='on'
            && [...document.styleSheets].some(sheet=>{try{return [...sheet.cssRules].some(rule=>rule.cssText.includes('#musicVolume::-webkit-slider-thumb')&&rule.cssText.includes('rabbit-amber-bead.webp'))}catch{return false}})
            && getComputedStyle(s).pointerEvents==='auto' && getComputedStyle(im).pointerEvents==='none';
    }"""),"Rabbit artwork and live photographic bead must load"
    assert music.evaluate("""async () => {const i=new Image();i.src="/assets/materials/sherbert/listening-apparatus/rabbit-amber-bead.webp";await i.decode();return i.naturalWidth===119 && i.naturalHeight===122}"""),"Amber bead must decode at native dimensions"
    music.locator("#musicVolume").focus()
    music.keyboard.press("End")
    assert music.evaluate("urduMusic.volume === 1")
    expect(music.locator("#musicPercent")).to_have_text("100%")
    music.keyboard.press("Home")
    assert music.evaluate("urduMusic.volume === 0")
    expect(music.locator("#musicPercent")).to_have_text("0%")
    music.locator("#musicVolume").evaluate("(el)=>{el.value=55;el.dispatchEvent(new Event('input',{bubbles:true}))}")
    # Actual pointer drag, not merely dispatching a synthetic input event.
    bead=music.locator("#musicVolume").bounding_box()
    x,y,w=bead["x"],bead["y"],bead["width"]
    music.mouse.move(x+w*.55,y+bead["height"]/2)
    music.mouse.down()
    music.mouse.move(x+w*.82,y+bead["height"]/2,steps=5)
    music.mouse.up()
    assert music.evaluate("urduMusic.volume > 0.65"),"Physical drag must change the real volume"
    music.locator("#musicVolume").evaluate("(el)=>{el.value=55;el.dispatchEvent(new Event('input',{bubbles:true}))}")

    music.locator("#timerMode").click()
    music.locator("#action").click()
    music.wait_for_function("urduMusic.stream?.running === true")
    music.evaluate("window.testStream=urduMusic.stream")
    music.wait_for_function("urduMusic.stream.score.step >= 4")
    before=music.evaluate("urduMusic.stream.score.step")
    music.locator(".choice").nth(music.evaluate("round.side")).click()
    music.wait_for_function("mode === 'play'")
    music.locator("#action").click()
    expect(music.locator("#clock")).to_have_text("Paused")
    assert music.evaluate("urduMusic.stream.running && urduMusic.stream === testStream")
    music.locator("#wordCount").click()
    expect(music.locator("#collection")).to_be_visible()
    music.wait_for_function(f"urduMusic.stream.score.step > {before}")
    music.locator("#musicVolume").evaluate("(el)=>{el.value=31;el.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert music.evaluate("urduMusic.volume === 0.31 && urduMusic.stream.volume === 0.31")
    music.locator("#musicToggle").click()
    expect(music.locator(".rabbit-apparatus")).to_have_attribute("data-music","off")
    music.wait_for_function("!urduMusic.stream.running")
    music.wait_for_function("urduMusic.stream.ctx.state === 'suspended'")
    halted=music.evaluate("urduMusic.stream.score.step")
    music.wait_for_timeout(600)
    assert music.evaluate("urduMusic.stream.score.step")==halted
    music.locator("#musicToggle").click()
    music.wait_for_function("urduMusic.stream.running && urduMusic.stream === testStream")
    music.wait_for_function(f"urduMusic.stream.score.step > {halted}")
    music.locator("#musicToggle").click()
    music.reload(wait_until="networkidle")
    expect(music.locator("#musicToggle")).to_have_text("Music off")
    assert music.evaluate("urduMusic.volume === 0.31 && urduMusic.stream === null")
    music.locator("#musicToggle").click()
    music.wait_for_function("urduMusic.stream?.running === true")
    music.locator("#back").click()
    music.locator("#restart").click()
    music.wait_for_url("**?run=*")
    assert music.evaluate("urduMusic.stream === null && data.turn === 0")
    assert music.evaluate("urduMusic.volume === 0.31 && urduMusic.enabled")
    music.close()
    print("PASS: music gesture unlock, same score through pause and collection, independent volume, mute/suspend/resume, preference persistence, restart isolation.")
    assert not errors,errors
    browser.close()
print("PASS: untimed practice, timeout, wrong choice, duplicate-input prevention, timer persistence, six collection pages, corrupted-save recovery, blocked storage, 320px and reduced motion.")
print("PASS: renamed game, script initialization, canvas, keyboard, click, timer pause, collection, reload persistence, new-run restart, desktop and mobile.")

