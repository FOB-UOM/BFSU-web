"""Run against a production build with BFSU_URL set to its loopback URL."""
from os import getenv
from playwright.sync_api import sync_playwright

base = getenv("BFSU_URL", "http://127.0.0.1:5335")
drive = "https://drive.google.com/file/d/1KxsYzYqMDcMbpw8Tqw0nTifkP2F2PUtc/view?usp=sharing"

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for theme in ("dark", "light"):
        page = browser.new_page(viewport={"width": 1366, "height": 850})
        page.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
        page.add_init_script(f"""sessionStorage.setItem('bfsu-welcome-shown','1');
            localStorage.setItem('bfsu-theme','{theme}')""")
        external = []
        page.on("request", lambda r: external.append(r.url) if "drive.google.com" in r.url else None)
        page.goto(base)
        page.wait_for_selector(".life")
        page.evaluate("document.fonts.ready")
        rail = page.locator(".life-window")
        assert page.locator(".life-print").count() == 12
        assert not page.locator(".life-print:not(:has(picture)):is(button, a, [tabindex])").count()
        assert page.locator(".life-link").get_attribute("href") == "/gallery"
        assert page.locator(".life img").count() == 0
        positions = []
        for progress in (0, .5, 1, .5, 0):
            page.locator(".life").evaluate("""(el, p) => scrollTo({
                top: scrollY + el.getBoundingClientRect().top + p*(el.offsetHeight-innerHeight),
                behavior:'instant'})""", progress)
            page.wait_for_timeout(180)
            positions.append(round(page.locator(".life-track").bounding_box()["x"]))
        assert positions[0] > positions[1] > positions[2]
        assert abs(positions[1] - positions[3]) < 4 and abs(positions[0] - positions[4]) < 4
        page.emulate_media(reduced_motion="reduce")
        rail.focus()
        page.keyboard.press("ArrowRight")
        page.wait_for_function("document.querySelector('.life-window').scrollLeft > 0")
        assert page.locator(".life-stage").evaluate("el=>getComputedStyle(el).position") != "sticky"
        for width in (320, 390, 820, 1024, 1440):
            page.set_viewport_size({"width": width, "height": 820})
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
        page.goto(base + "/societies")
        page.locator("#bpmss").wait_for()
        assert not page.locator('a[href*="drive.google.com"]').count()
        for route in ("/societies/bpmss", "/events/abhimantra-2026"):
            page.goto(base + route)
            link = page.get_by_role("link", name="Watch aftermovie", exact=False)
            link.wait_for()
            assert link.get_attribute("href") == drive
            assert link.get_attribute("target") == "_blank"
            assert "noopener" in link.get_attribute("rel")
            assert not page.locator('iframe[src*="drive.google.com"],video').count()
        assert not external
        page.goto(base + "/societies/fss")
        page.locator(".office-list").first.wait_for()
        assert page.locator(".office-list").first.locator("li").count() == 14
        page.locator(".leaders summary").click()
        assert page.locator(".office-list").last.locator("li").count() == 15
        page.close()
        print("PASS", theme, "scroll, reverse, reduced motion, resize, links and committee archive")
    touch = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    touch.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    touch.goto(base)
    touch.locator(".welcome-overlay").wait_for(state="detached")
    rail = touch.locator(".life-window")
    rail.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    cdp = touch.context.new_cdp_session(touch)
    for x in range(340, 50, -20):
        cdp.send("Input.dispatchTouchEvent", {"type": "touchStart" if x == 340 else "touchMove",
                                              "touchPoints": [{"x": x, "y": 430}]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    assert rail.evaluate("el=>el.scrollLeft") > 80
    print("PASS native touch pan")
    browser.close()
