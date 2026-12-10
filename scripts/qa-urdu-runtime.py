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
    expect(page.locator(".rabbit-toggle-text")).to_be_visible()
    assert page.locator(".rabbit-volume-label").evaluate("el=>getComputedStyle(el).clipPath !== 'none' && el.getBoundingClientRect().width<=1")
    expect(page.locator("#musicToggle")).to_have_attribute("aria-label","Turn music off")
    expect(page.locator("#musicVolume")).to_be_visible()
    expect(page.locator("#lvl")).to_have_text("Level 1")
    expect(page.locator("#action")).to_have_text("Begin practice")
    transport=page.locator("#deviceStage > #action.amber-transport")
    expect(transport).to_be_visible()
    assert transport.evaluate("""async b => {
      const r=b.getBoundingClientRect(),s=document.querySelector('.device-screen').getBoundingClientRect();
      const i=new Image();i.src='/assets/materials/nazar-photo/devices/language-learner-2000/amber-transport-crop.png';await i.decode();
      return r.right<=s.left && r.width>=44 && r.height>=44 && i.naturalWidth===265 && i.naturalHeight===292;
    }"""),"Approved amber play/pause control must be left of the screen and load its exact crop"
    page.wait_for_function("document.documentElement.dataset.alphaProps==='ready'")
    starter=page.locator("#guessingStart")
    expect(starter).to_be_visible()
    assert starter.evaluate("""async b => {
      const s=document.querySelector('.device-screen').getBoundingClientRect(),r=document.querySelector('#guessingPatch').getBoundingClientRect(),i=document.querySelector('#guessingPatch img'),hit=b.getBoundingClientRect();await i.decode();
      return Math.abs(r.x+r.width/2-s.x-s.width/2)<2 && Math.abs(r.y+r.height/2-s.y-s.height/2)<2 && i.naturalWidth===530 && i.naturalHeight===500 && hit.width<r.width*.65 && hit.height>=44 && hit.top>r.top+r.height*.6;
    }"""),"Approved sunshine patch centered with separate START hit area"
    assert page.evaluate("mode==='idle' && data.turn===0")
    # Sample actual raster output, not merely presence of the canvas element.
    page.wait_for_function("""() => {
      const c=document.querySelector('#window-rain'),p=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      return p.some((x,i)=>i%4===3 && x>0);
    }""")
    assert page.evaluate("""async () => {
      const c=document.querySelector('#window-rain'),s=getComputedStyle(c);
      const a=c.toDataURL();await new Promise(r=>setTimeout(r,350));
      return a!==c.toDataURL() && s.pointerEvents==='none' && s.position==='fixed';
    }"""),"Rain must render changing pixels and be pointer transparent"
    expect(page.locator("#mug-steam")).to_be_hidden()
    starter.click()
    expect(page.locator("#guessingOverlay")).to_be_hidden()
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
    expect(page.locator(".device-key")).to_have_count(2)
    expect(page.locator("#deviceStage")).to_have_class("device-stage photo-ready")
    assert page.evaluate("""() => {
        const p=document.querySelector('.device-photo'),s=document.querySelector('.device-screen'),r=s.getBoundingClientRect(),a=document.querySelector('.picture-row').getBoundingClientRect(),o=document.querySelector('.options').getBoundingClientRect();
        return p.complete && p.naturalWidth===1448 && p.naturalHeight===1086 && o.top>=a.bottom-1 && o.bottom<=r.bottom+1 && s.scrollHeight<=s.clientHeight+2;
    }"""),"The exact photo and live content must fit the aperture"
    for key in page.locator(".device-key").all():
        key.hover()
        assert page.evaluate("data.turn")==0
    keyname="f" if side==0 else "j"
    physical=page.locator(".device-key").nth(side)
    page.keyboard.down(keyname)
    expect(physical).to_have_attribute("data-tactile-down","")
    expect(page.locator(".choice").nth(side)).to_have_class("choice good sibling-pressed")
    page.wait_for_timeout(80)
    assert physical.locator(".key-face").evaluate("el=>getComputedStyle(el).transform!=='none'")
    assert page.evaluate("audio && audio.state === 'running'"),"Trusted key press unlocks audio"
    turn=page.evaluate("data.turn")
    page.wait_for_function("mode === 'play'")
    page.keyboard.down(keyname)
    assert page.evaluate("data.turn")==turn,"Holding a key across rounds must not submit again"
    page.keyboard.up(keyname)
    expect(physical).not_to_have_attribute("data-tactile-down","")
    side=page.evaluate("round.side")
    physical=page.locator(".device-key").nth(side)
    bounds=physical.bounding_box()
    page.mouse.move(bounds["x"]+bounds["width"]/2,bounds["y"]+bounds["height"]/2)
    page.mouse.down()
    expect(physical).to_have_attribute("data-tactile-down","")
    page.mouse.up()
    expect(page.locator(".choice").nth(side)).to_have_class("choice good sibling-pressed")
    assert page.evaluate("data.turn")==turn+1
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
    # Exercise BOTH keys in BOTH input modes, independent of random correct side.
    explicit=browser.new_page(viewport={"width":1280,"height":800})
    explicit.on("pageerror",lambda e:errors.append(str(e)))
    explicit.goto(URL,wait_until="networkidle")
    explicit.locator("#action").click()
    for mechanism in ["keyboard","illustrated"]:
        for side,keyname in enumerate(["f","j"]):
            explicit.wait_for_function("mode === 'play'")
            physical=explicit.locator(".device-key").nth(side)
            turn=explicit.evaluate("data.turn")
            correct=explicit.evaluate("round.side") == side
            if mechanism=="keyboard":
                explicit.keyboard.down(keyname)
                expect(physical).to_have_attribute("data-tactile-down","")
                explicit.keyboard.up(keyname)
            else:
                physical.click()
            expect(explicit.locator(".choice").nth(side)).to_have_class("choice "+("good" if correct else "bad")+" sibling-pressed")
            assert explicit.evaluate("data.turn")==turn+1, f"{mechanism} {keyname} must submit exactly once"
    explicit.close()
    print("PASS: both F and J independently submit exactly once via keyboard and illustrated buttons.")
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
        mobile=browser.new_page(viewport={"width":width,"height":800},has_touch=True,is_mobile=True)
        mobile.on("pageerror",lambda e:errors.append(str(e)))
        mobile.goto(URL,wait_until="networkidle")
        expect(mobile.locator("#action")).to_be_visible()
        assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth"),f"Horizontal overflow at {width}"
        expect(mobile.locator("#guessingStart")).to_be_visible()
        mobile.locator("#guessingStart").tap()
        expect(mobile.locator("#guessingOverlay")).to_be_hidden()
        assert mobile.evaluate("semanticCardRenderer instanceof CardCompositor && semanticCardRenderer.cache.size > 0"),"Mobile must use the semantic renderer"
        side=mobile.evaluate("round.side")
        keys=mobile.locator(".device-key")
        assert keys.count()==2
        for key in keys.all():
            box=key.bounding_box()
            assert box and box["width"]>=44 and box["height"]>=44
        keys.nth(side).tap()
        expect(mobile.locator("#status")).to_contain_text("Correct")
        expect(mobile.locator(".choice").nth(side)).to_have_class("choice good sibling-pressed")
        assert mobile.evaluate("data.turn")==1
        mobile.close()
    # Fresh contexts isolate all test-only state from real learner data.
    timed=browser.new_page(viewport={"width":1024,"height":768})
    timed.on("pageerror",lambda e:errors.append(str(e)))
    timed.goto(URL,wait_until="networkidle")
    expect(timed.locator("#timerMode")).to_have_count(0)
    timed.locator("#action").click()
    expect(timed.locator("#clock")).to_have_text("◷　5 s")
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
    expect(timed.locator("#timerMode")).to_have_count(0)
    timed.locator("#guessingStart").click()
    expect(timed.locator("#clock")).to_have_text("◷　4 s",timeout=2500)
    assert timed.locator("#bar").evaluate("el=>parseFloat(el.style.transform.slice(7))<0.95")
    timed.locator("#action").click()
    expect(timed.locator("#clock")).to_have_text("Paused")
    remaining=timed.evaluate("paused.remaining")
    timed.wait_for_timeout(350)
    assert timed.evaluate("paused.remaining")==remaining
    timed.locator("#action").click()
    expect(timed.locator("#status")).to_contain_text("Time up",timeout=7000)
    assert timed.evaluate("data.turn")==turn+1
    timed.close()

    migrated=browser.new_page(viewport={"width":1024,"height":768})
    migrated.on("pageerror",lambda e:errors.append(str(e)))
    migrated.add_init_script("""localStorage.setItem('nazar-practice-v1',JSON.stringify({turn:7,seen:{},record:{},untimed:true,timerPreferenceVersion:1,mute:false}))""")
    migrated.goto(URL,wait_until="networkidle")
    expect(migrated.locator("#timerMode")).to_have_count(0)
    assert migrated.evaluate("data.turn===7 && !('untimed' in data) && !('timerPreferenceVersion' in data)")
    migrated.locator("#guessingStart").click()
    expect(migrated.locator("#clock")).to_have_text("◷　4 s",timeout=2500)
    migrated.close()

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
    expect(narrow.locator("#timerMode")).to_have_count(0)
    assert narrow.evaluate("getComputedStyle(document.querySelector('.track i')).transitionDuration")=="0s"
    expect(narrow.locator("#window-rain")).to_be_hidden()
    expect(narrow.locator("#mug-steam")).to_be_hidden()
    assert narrow.locator("#guessingStart").evaluate("el=>getComputedStyle(el).animationName")=="none"
    narrow.close()
    art=browser.new_page(viewport={"width":1280,"height":800})
    art.on("pageerror",lambda e:errors.append(str(e)))
    art.goto(URL,wait_until="networkidle")
    expect(art.locator("#devicePhoto")).to_be_visible()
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

    assert art.evaluate("""() => {const s=getComputedStyle(document.body,'::after');return s.backgroundImage.includes('dads-kitchen-1987/master.png') && s.position==='fixed' && s.pointerEvents==='none'}""")
    assert art.evaluate("""async () => {const i=new Image();i.src='/assets/materials/nazar-photo/environments/dads-kitchen-1987/master.png';await i.decode();return i.naturalWidth===1672 && i.naturalHeight===941}""")
    assert art.evaluate("""() => {const i=document.querySelector('.device-photo'),s=document.querySelector('.device-screen');return i && i.complete && i.naturalWidth===1448 && i.naturalHeight===1086 && getComputedStyle(i).pointerEvents==='none' && s.contains(document.querySelector('.picture-row')) && s.contains(document.querySelector('.options'))}""")
    print("PASS: bounded material atlas, cached card substrate, archive swatches, material state restoration.")
    art.close()

    # Toy sharing uses the existing native action and its approved photograph.
    pony=browser.new_page(viewport={"width":1280,"height":800},reduced_motion="reduce")
    pony.on("pageerror",lambda e:errors.append(str(e)))
    pony.add_init_script("""Object.defineProperty(navigator, 'share', {configurable:true,value:async p=>{window.sharedGame=p;}})""")
    pony.goto(URL,wait_until="networkidle")
    expect(pony.locator(".pony-peripheral")).to_have_attribute("data-pony-ready","")
    expect(pony.locator("#shareGame")).to_be_visible()
    assert pony.locator("#approvedPonyPhoto").evaluate("i=>i.complete && i.naturalWidth===438 && i.naturalHeight===661 && !i.hidden")
    expect(pony.locator("#layoutAPonyCanvas")).to_be_hidden()
    assert pony.locator(".jelly-decal").evaluate("i=>i.complete && i.naturalWidth===335 && i.naturalHeight===229")
    assert pony.locator("#ponyCanvas").count()==0
    pony.wait_for_timeout(2500)
    assert pony.locator("#approvedPonyPhoto").evaluate("i=>!i.hidden && i.src.endsWith('/approved-layout-a.png')")
    expect(pony.locator(".pony-peripheral")).to_have_attribute("data-pony-approved","")
    pony.locator("#shareGame").click()
    assert pony.evaluate("window.sharedGame.url===document.querySelector('link[rel=canonical]').href")
    pony.close()
    delayed=browser.new_page(viewport={"width":1280,"height":800})
    delayed.on("pageerror",lambda e:errors.append(str(e)))
    def delay_atlas(route):
        import time
        time.sleep(1.5)
        route.continue_()
    delayed.route("**/tabletop-alpha-remake-20261209.png",delay_atlas)
    delayed.goto(URL,wait_until="domcontentloaded")
    expect(delayed.locator(".pony-peripheral")).to_have_attribute("data-pony-approved","")
    delayed.wait_for_function("document.documentElement.dataset.alphaProps==='ready'")
    delayed.wait_for_timeout(2000)
    assert delayed.evaluate("""() => {const p=document.querySelector('#approvedPonyPhoto'),c=document.querySelector('#layoutAPonyCanvas'),h=document.querySelector('.pony-peripheral');return p.naturalWidth===438&&p.naturalHeight===661&&h.hasAttribute('data-pony-approved')&&!document.querySelector('#ponyCanvas')&&(!c.hidden||!p.hidden)}""")
    delayed.reload(wait_until="networkidle")
    expect(delayed.locator(".pony-peripheral")).to_have_attribute("data-pony-approved","")
    delayed.close()
    # Compact rewind uses the real level and never blocks the mug or tablet.
    rewind=browser.new_page(viewport={"width":1280,"height":800})
    rewind.on("pageerror",lambda e:errors.append(str(e)))
    rewind.goto(URL,wait_until="networkidle")
    expect(rewind.locator("#easier")).to_be_disabled()
    expect(rewind.locator(".rewind-peripheral")).to_have_attribute("data-cutout-ready","")
    expect(rewind.locator(".rewind-label")).to_be_hidden()
    rewind.locator(".rewind-peripheral").hover()
    expect(rewind.locator(".rewind-label")).to_be_visible()
    assert rewind.evaluate("""async () => {
      const i=new Image();i.src='/assets/materials/nazar-photo/devices/rewind-1987/approved-compact-reference.png';await i.decode();
      const a=document.querySelector('.cassette-player').getBoundingClientRect(),d=document.querySelector('.device-stage').getBoundingClientRect(),r=document.querySelector('.rewind-peripheral').getBoundingClientRect();
      const s=Math.max(innerWidth/1672,innerHeight/941),x=(innerWidth-1672*s)/2,y=(innerHeight-941*s)/2;
      const mug={left:x+185*s,right:x+387*s,top:y+445*s,bottom:y+605*s};
      const clear=(a,b)=>a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom;
      return i.naturalWidth===1536&&i.naturalHeight===1024&&a.right<d.left&&d.right<r.left&&clear(mug,a)&&clear(mug,d)&&clear(mug,r)&&r.width<a.width;
    }"""),"Desktop objects must not overlap the original mug or each other"
    rewind.evaluate("data.path.levelOffset=7;progress()")
    expect(rewind.locator("#rewindDigits")).to_have_text("8")
    before_known=rewind.evaluate("Object.keys(data.discovery.known).sort()")
    rewind.locator("#easier").click()
    expect(rewind.locator("#lvl")).to_have_text("Level 3")
    expect(rewind.locator("#rewindDigits")).to_have_text("3")
    assert rewind.evaluate("Object.keys(data.discovery.known).sort()")==before_known
    rewind.close()

    # Living Themes is optional, gesture-started and independent of gameplay.
    music=browser.new_page(viewport={"width":1280,"height":800})
    music.on("pageerror",lambda e:errors.append(str(e)))
    music.goto(URL,wait_until="networkidle")
    assert music.evaluate("urduMusic.stream === null")
    expect(music.locator("#musicToggle")).to_have_text("Music on")
    expect(music.locator(".cassette-photo img")).to_be_visible()
    assert music.locator(".cassette-photo img").evaluate("im=>im.complete && im.naturalWidth===700")
    expect(music.locator("#musicVolume")).to_be_visible()
    assert music.evaluate("document.querySelector('.rabbit-apparatus').dataset.music==='on'")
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

    music.locator("#action").click()
    music.wait_for_function("urduMusic.stream?.running === true")
    expect(music.locator(".cassette-player")).to_have_attribute("data-playing","true")
    assert music.locator(".reel-a i").evaluate("el=>getComputedStyle(el).animationPlayState==='running'")
    music.evaluate("window.testStream=urduMusic.stream")
    music.wait_for_function("urduMusic.stream.score.step >= 4")
    music.wait_for_function("mode === 'play' && deadline-performance.now()>1200")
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
    expect(music.locator(".cassette-player")).to_have_attribute("data-playing","false")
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
    if music.locator("#collection").is_visible(): music.locator("#back").click()
    music.locator("#restart").click()
    music.wait_for_url("**?run=*")
    assert music.evaluate("urduMusic.stream === null && data.turn === 0")
    assert music.evaluate("urduMusic.volume === 0.31 && urduMusic.enabled")
    music.close()
    print("PASS: music gesture unlock, same score through pause and collection, independent volume, mute/suspend/resume, preference persistence, restart isolation.")
    assert not errors,errors
    browser.close()
print("PASS: always-on countdown, timeout, wrong choice, duplicate-input prevention, legacy timer preference migration, six collection pages, corrupted-save recovery, blocked storage, 320px and reduced motion.")
print("PASS: renamed game, script initialization, canvas, keyboard, click, timer pause, collection, reload persistence, new-run restart, desktop and mobile.")

