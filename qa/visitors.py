"""Run visitor journeys on the production preview with real links, taps and history."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv('BFSU_URL', 'http://127.0.0.1:4181')
with sync_playwright() as p:
    browser = p.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width': 1280, 'height': 800})
    page.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    page.clock.set_fixed_time("2027-01-03T00:00:00Z")  # Exercise ordinary rain in any month.
    page.goto(base + '/')
    page.locator('.welcome-overlay').wait_for(state='detached')
    page.locator('.glass.active').wait_for()
    header = page.locator('.masthead')
    hero_height = header.bounding_box()['height']
    assert 60 <= hero_height <= 68, hero_height
    for y in [0, 55, 125, 0]:
        page.evaluate("y => scrollTo({top:y,behavior:'instant'})", y)
        page.wait_for_timeout(340)
        level = float(header.evaluate("n=>getComputedStyle(n,'::before').opacity"))
        assert abs(level - min(1, y/118)) < .02, level
        h = header.bounding_box()['height']
        if y > 36:
            assert 54 <= h <= 60, (y, h)
        else:
            assert 60 <= h <= 68, (y, h)
    page.get_by_role('button', name='Pause rain').click()
    page.reload()
    page.get_by_role('button', name='Resume rain').wait_for()
    for width in [320, 360, 390, 430, 639, 640, 767, 768, 820, 1023, 1024, 1100, 1101, 1280, 1440]:
        page.set_viewport_size({'width': width, 'height': 820})
        page.evaluate('document.fonts.ready')
        page.wait_for_function('document.documentElement.scrollWidth <= innerWidth')
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
        codes = page.locator('section[aria-labelledby="dept-heading"] ol a > span:first-child')
        assert codes.count() == 3
        for code in codes.all():
            assert code.evaluate("""e=>{
                const r=new Range(); r.selectNodeContents(e);
                return r.getClientRects().length===1 && e.scrollWidth <= e.clientWidth+1;
            }"""), (width, code.inner_text())
    print('PASS continuous masthead, persistent pause, BA/BPM/FSM and viewport widths')
    page.locator('.scroll-cue').click()
    page.wait_for_function("Math.abs(document.querySelector('#about').getBoundingClientRect().top-80)<6")
    page.locator('#about a[href="/about#committee"]').click()
    page.locator('#committee').wait_for()
    page.wait_for_function("Math.abs(document.querySelector('#committee').getBoundingClientRect().top-80)<6")
    assert page.locator('.roster li').count() == 11
    assert page.locator('.roster img').count() == 11
    page.locator('.roster img').first.evaluate('img=>img.decode()')
    assert page.locator('#committee-heading').inner_text() == 'Your Representatives'
    assert page.locator('.roster').evaluate('el=>el.getBoundingClientRect().bottom<=innerHeight')
    portraits = page.locator('.roster button')
    portraits.first.focus()
    page.keyboard.press('Enter')
    viewer = page.locator('.portrait-viewer[open]')
    viewer.wait_for()
    for key, i in [('ArrowLeft', 10), ('ArrowRight', 0), ('ArrowRight', 1)]:
        page.keyboard.press(key)
        viewer.locator('img').evaluate('img=>img.decode()')
        assert viewer.locator('img').get_attribute('src') == portraits.nth(i).locator('img').get_attribute('src')
        for selector in ['.member-name', '.office']:
            assert viewer.locator(selector).inner_text() == portraits.nth(i).locator(selector).inner_text()
    page.keyboard.press('Escape')
    assert portraits.first.evaluate('el=>document.activeElement===el')
    print('PASS portrait wall, arrow keys, wrapping and focus return')
    page.locator('.zoom:has(img[src="/committee/incoming.jpg"])').click()
    page.locator('dialog[open] img').evaluate("img=>img.decode()")
    page.keyboard.press('Escape')
    page.locator('.committee-archive summary').click()
    page.locator('.committee-archive .zoom').click()
    page.locator('dialog[open] img').evaluate("img=>img.decode()")
    page.keyboard.press('Escape')
    page.locator('.masthead a[href="/support"]').click()
    page.locator('main a[href="/contact"]').first.click()
    page.wait_for_url('**/contact')
    page.locator('.masthead a[href="/news"]').click()
    article = page.locator('main a[href^="/news/"]').nth(3)
    article.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(250)
    y = page.evaluate('scrollY')
    article.click()
    page.wait_for_url('**/news/*')
    page.go_back()
    page.wait_for_function("y=>Math.abs(scrollY-y)<5", arg=y)
    for target in ['academics', 'careers', 'resources', 'gallery', '10-years']:
        page.get_by_role('button', name='More', exact=True).click()
        page.locator(f'#more-menu a[href="/{target}"]').click()
        page.wait_for_url('**/'+target)
        if target=='academics':
            page.locator('main a[href="/academics/ds"]').first.click()
            page.wait_for_url('**/academics/ds')
    page.locator('main').get_by_text('8 February 2017', exact=False).first.wait_for()
    assert 'Hypothetical date' not in page.locator('main').inner_text()
    page.set_viewport_size({'width': 320, 'height': 780})
    for route in ['/academics/im', '/academics/mot', '/careers']:
        page.goto(base + route)
        page.locator('main h1').wait_for()
        page.evaluate('document.fonts.ready')
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), route
    print('PASS representatives, archive, support, article history, Faculty pathways and More')
    page.close()
    mobile = browser.new_page(is_mobile=True, has_touch=True, viewport={'width': 375, 'height': 820})
    mobile.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    mobile.clock.set_fixed_time("2027-01-03T00:00:00Z")
    mobile.goto(base + '/')
    mobile.locator('.welcome-overlay').wait_for(state='detached')
    mobile.touchscreen.tap(70, 190)
    mobile.locator('.touch-glass.clear').wait_for(state='attached')
    mobile.get_by_role('button', name='Switch to light mode').tap()
    mobile.wait_for_selector('html[data-theme=light]')
    mobile.get_by_role('button', name='Open menu').tap()
    mobile.locator('#mobile-menu summary').tap()
    mobile.locator('#mobile-menu a[href="/gallery"]').tap()
    mobile.locator('.gallery-spread button').first.tap()
    mobile.locator('dialog[open] img').evaluate('img=>img.decode()')
    mobile.get_by_role('button', name='Close viewer').tap()
    print('PASS native touch fallback, theme, mobile menu and gallery')
    browser.close()
