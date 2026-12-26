"""Run against a built review preview. Exercise live motion as well as the fallbacks."""
import os
from playwright.sync_api import sync_playwright

BASE = os.getenv("BFSU_URL", "http://127.0.0.1:4176")
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--enable-unsafe-swiftshader"])
    for width, height, motion in [(1280, 800, True), (390, 844, True), (1366, 850, False)]:
        page = browser.new_page(viewport={"width": width, "height": height},
                                reduced_motion="no-preference" if motion else "reduce")
        page.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.add_init_script("""
            window.renders = 0;
            const original = WebGL2RenderingContext.prototype.drawArrays;
            WebGL2RenderingContext.prototype.drawArrays = function(...args) {
                window.renders++;
                return original.apply(this,args);
            };
        """)
        page.clock.set_fixed_time("2027-01-03T00:00:00Z")  # Exercise ordinary rain in any month.
        page.goto(BASE + "/")
        page.locator(".campus").wait_for()
        if not motion:
            assert not page.locator(".welcome-overlay").count()
        page.locator(".welcome-overlay").wait_for(state="detached")
        page.evaluate("document.fonts.ready")
        bounds = page.locator(".window-copy").bounding_box()
        assert abs(bounds["y"] + bounds["height"]/2 - height/2) < height*.07, bounds
        if motion and width > 760:
            page.locator(".glass.active").wait_for()
            page.wait_for_function("renders > 2")
            px = page.locator("canvas").evaluate("c=>c.width*c.height")
            assert px < 1410000
            page.mouse.move(200, 200)
            page.mouse.move(550, 470, steps=8)
            page.get_by_role("button", name="Pause rain").click()
            frozen = page.evaluate("renders")
            page.wait_for_timeout(340)
            assert page.evaluate("renders") == frozen
            page.get_by_role("button", name="Resume rain").click()
            page.wait_for_function("count=>renders>count", arg=frozen)
            page.evaluate("window.scrollTo({top: 1300,behavior:'instant'})")
            page.wait_for_timeout(550)
            frozen = page.evaluate("renders")
            page.wait_for_timeout(340)
            assert page.evaluate("renders") == frozen
            page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
            for target, image_url in [("Switch to light mode","/images/campus/faculty-light.avif"),("Switch to dark mode","/images/campus/faculty-dark.avif")]:
                page.get_by_role("button", name=target).click()
                page.wait_for_function("url => document.querySelector('.campus').currentSrc.endsWith(url)", arg=image_url)
                page.locator(".glass.active").wait_for()
                page.wait_for_function("count=>renders>count", arg=page.evaluate("renders"))
                page.wait_for_timeout(500)
            print("PASS WebGL, pointer, pause/resume and offscreen suspension", px)
        else:
            assert not page.locator(".glass.active").count()
            assert page.evaluate("renders") == 0
            assert "-rain" in page.locator(".campus").evaluate("el=>el.currentSrc")
            assert not page.evaluate("performance.getEntriesByType('resource').some(r=>r.name.includes('/assets/rain-'))")
            print("PASS static campus", width, motion)
        print("Local resource bytes by type", page.evaluate("""() => performance.getEntriesByType('resource')
            .reduce((result,r)=>{const k = r.name.split('?')[0].split('.').pop(); result[k]=(result[k]||0)+r.encodedBodySize; return result}, {})"""))
        page.goto(BASE + "/gallery")
        assert not page.locator(".welcome-overlay").count()
        if width < 760:
            page.get_by_role("button", name="Open menu").click()
            page.wait_for_function("document.querySelector('main').inert")
            page.keyboard.press("Escape")
            page.wait_for_function("!document.querySelector('main').inert")
        photo = page.locator(".gallery-spread button").first
        photo.click()
        dialog = page.get_by_role("dialog")
        dialog.wait_for()
        first = dialog.locator("img").get_attribute("src")
        page.keyboard.press("ArrowRight")
        assert dialog.locator("img").get_attribute("src") != first
        dialog.locator("img").evaluate("i=>i.decode()")
        page.keyboard.press("ArrowLeft")
        assert dialog.locator("img").get_attribute("src") == first
        page.keyboard.press("Escape")
        assert not dialog.is_visible()
        assert photo.evaluate("i => i===document.activeElement")
        print("PASS gallery keyboard and focus return", width)
        page.close()
    browser.close()
assert not errors, errors
