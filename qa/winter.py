"""Physical motion checks for the built app. Set BFSU_URL to the preview origin."""
import os
from playwright.sync_api import sync_playwright, expect

origin = os.getenv('BFSU_URL', 'http://127.0.0.1:4334')
scenes = ['christmas', 'valentines', 'new-year', 'vesak', 'poson', 'halloween', 'rain']
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':1366, 'height':850})
    page.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("""
        sessionStorage.setItem('bfsu-welcome-shown','1');
        window.offsetXGL = 0;
        const gl = WebGL2RenderingContext.prototype;
        const uniform = gl.uniform2f;
        gl.uniform2f = function(location, a, b) {
            if (a<0 && Math.abs(a)<.012 || a===0) window.offsetXGL=a;
            return uniform.call(this, location, a, b);
        };
    """)
    page.goto(origin)
    for theme in ['dark','light']:
        for scene in scenes:
            page.evaluate("""([theme,scene])=>{
                localStorage.setItem('bfsu-theme',theme);
                sessionStorage.setItem('bfsu-season',scene)
            }""",[theme,scene])
            page.mouse.move(350,40)
            page.reload()
            page.locator('.campus').evaluate('i=>i.decode()')
            expect(page.locator('html')).to_have_attribute('data-theme',theme)
            expect(page.locator('[data-season]')).to_have_attribute('data-season',scene)
            page.evaluate('document.fonts.ready')
            if scene=='rain':
                page.locator('.glass.active').wait_for()
            page.wait_for_timeout(1500)
            title = page.locator('.window h1')
            header = page.locator('.mast-inner')
            bounds = [title.bounding_box(),header.bounding_box()]
            page.mouse.move(32,725)
            if scene=='rain':
                page.wait_for_function('offsetXGL < -.003')
            else:
                page.wait_for_function("new DOMMatrix(getComputedStyle(document.querySelector('.campus')).transform).m41>5")
                page.mouse.move(1320,125)
                page.wait_for_function("new DOMMatrix(getComputedStyle(document.querySelector('.campus')).transform).m41< -8")
                assert page.locator('.campus').evaluate("""i=>{
                    const b=i.getBoundingClientRect();
                    return b.left<0 && b.right>innerWidth && b.top<0 && b.bottom>innerHeight;
                }""")
            assert bounds==[title.bounding_box(),header.bounding_box()],(theme,scene)
            page.mouse.move(72,30)
            if scene=='rain':
                page.wait_for_function("Math.abs(offsetXGL)<.0002")
            else:
                page.wait_for_function("!document.querySelector('.campus').style.transform")
            print('PASS',theme,scene)
    page.evaluate("sessionStorage.setItem('bfsu-season','christmas')")
    page.reload()
    page.locator('.snow-hero').wait_for()
    page.locator('.effects-toggle').click()
    page.mouse.move(1200,650)
    page.wait_for_timeout(180)
    assert not page.locator('.campus').evaluate('i=>i.style.transform')
    page.locator('.effects-toggle').click()
    page.mouse.move(100,300)
    page.wait_for_function("document.querySelector('.campus').style.transform")
    page.emulate_media(reduced_motion='reduce')
    page.mouse.move(1300,400)
    page.wait_for_function("!document.querySelector('.campus').style.transform")
    assert not errors, errors
    print('PASS pause, resume, reduced motion and return to rest')
    browser.close()
