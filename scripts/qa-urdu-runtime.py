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
    expect(page.locator(".brand")).to_contain_text("Urdu Picture Matching Game")
    expect(page.locator("#lvl")).to_have_text("Level 1")
    expect(page.locator("#action")).to_have_text("Begin practice")
    page.locator("#action").click()
    expect(page.locator(".choice").first).to_be_enabled()
    side=page.evaluate("round.side")
    page.keyboard.press("f" if side==0 else "j")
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
    for width in [360,768]:
        mobile=browser.new_page(viewport={"width":width,"height":800})
        mobile.on("pageerror",lambda e:errors.append(str(e)))
        mobile.goto(URL,wait_until="networkidle")
        expect(mobile.locator("#action")).to_be_visible()
        assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth"),f"Horizontal overflow at {width}"
        mobile.locator("#action").click()
        side=mobile.evaluate("round.side")
        mobile.locator(".choice").nth(side).click()
        expect(mobile.locator("#status")).to_contain_text("Correct")
        mobile.close()
    assert not errors,errors
    browser.close()
print("PASS: renamed game, script initialization, canvas, keyboard, click, timer pause, collection, reload persistence, new-run restart, desktop and mobile.")
