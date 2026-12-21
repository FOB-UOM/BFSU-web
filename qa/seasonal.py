"""Run against a local Vite production preview and a Vite development server."""
from playwright.sync_api import sync_playwright, expect
import os

base = os.environ.get('BFSU_URL', 'http://127.0.0.1:4190')
dev = os.environ.get('BFSU_DEV', 'http://127.0.0.1:5190')
errors = []
expect.set_options(timeout=15000)
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])

    def page(**options):
        p = browser.new_page(**options)
        p.on('pageerror', lambda err: errors.append(str(err)))
        p.add_init_script("""sessionStorage.setItem('bfsu-welcome-shown','1');
            window.paints={};
            const draw=CanvasRenderingContext2D.prototype.clearRect;
            CanvasRenderingContext2D.prototype.clearRect=function(...args){
                const key=this.canvas.className;
                paints[key]=(paints[key]||0)+1;
                return draw.apply(this,args)
            }""")
        return p

    for date, start, end in [('2026-11-30','rain','christmas'), ('2026-12-31','christmas','rain')]:
        p = page(timezone_id='America/New_York')
        p.clock.install(time=date+'T18:28:00Z')
        p.clock.pause_at(date+'T18:29:59.500Z')
        p.goto(base+'/?season='+end)
        p.locator('.campus').wait_for()
        assert p.locator('[data-season]').get_attribute('data-season') == start
        assert not p.locator('.preview-weather').count()
        p.clock.run_for(501)
        expect(p.locator('[data-season]')).to_have_attribute('data-season',end)
        assert 'christmas' in p.locator('.campus').evaluate('i=>i.currentSrc') if end=='christmas' else p.locator('.glass').count()
        p.close()
    print('PASS automatic midnight start/end in Colombo, ignored production overrides')

    p = page(viewport={'width':1280,'height':800})
    p.clock.set_fixed_time('2026-12-15T10:55:00Z')
    requests = []
    p.on('request',lambda req: requests.append(req.url))
    p.goto(base+'/')
    expect(p.locator('html')).to_have_attribute('data-theme','dark')
    p.wait_for_function("paints['snow snow-hero']>3")
    assert not any('rain-' in r or 'faculty-' in r or 'christmas-light' in r or 'hero.webp' in r for r in requests)
    p.mouse.move(450,440)
    p.mouse.move(680,530,steps=6)
    p.locator('.discover').hover()
    assert p.locator('.discover').evaluate("e=>e.style.getPropertyValue('--shine')")
    p.mouse.down()
    p.mouse.move(120,630)
    p.mouse.up()
    p.locator('.effects-toggle').focus()
    p.keyboard.press('Space')
    expect(p.locator('.snow-hero')).to_have_count(0)
    p.reload()
    expect(p.locator('.effects-toggle')).to_have_accessible_name('Resume snow effects')
    p.locator('.effects-toggle').click()
    p.wait_for_function("paints['snow snow-hero']>2")
    p.get_by_role('radio',name='Dark theme').focus()
    p.keyboard.press('ArrowLeft')
    expect(p.locator('html')).to_have_attribute('data-theme','light')
    p.reload()
    expect(p.locator('html')).to_have_attribute('data-theme','light')
    p.locator('.gateway').evaluate("el=>el.scrollIntoView({behavior:'instant'})")
    p.wait_for_function("paints['snow snow-footer']>2")
    before = p.evaluate("paints['snow snow-hero']")
    p.wait_for_timeout(450)
    assert before == p.evaluate("paints['snow snow-hero']")
    p.emulate_media(reduced_motion='reduce')
    p.wait_for_timeout(250)
    expect(p.locator('.snow-footer')).not_to_be_visible()
    p.close()
    print('PASS single-theme loads, pointer, keyboard, persistence, footer and offscreen stop')

    p = page(is_mobile=True, has_touch=True, viewport={'width':360,'height':780})
    p.goto(dev+'/?season=christmas')
    p.wait_for_function("paints['snow snow-hero']>3")
    p.touchscreen.tap(100,250)
    p.locator('.preview-weather summary').tap()
    p.locator('.preview-weather button',has_text='Rain').tap()
    expect(p.locator('[data-season]')).to_have_attribute('data-season','rain')
    p.touchscreen.tap(80,180)
    expect(p.locator('.touch-glass')).to_have_class('touch-glass clear')
    p.locator('.preview-weather button',has_text='Christmas').tap()
    expect(p.locator('[data-season]')).to_have_attribute('data-season','christmas')
    p.locator('.preview-weather summary').tap()
    p.locator('.discover').tap()
    p.wait_for_url('**/about')
    p.wait_for_function("paints['snow snow-header']>1")
    p.close()
    print('PASS touch, local season switching, SPA navigation and header snow')

    p = page(reduced_motion='reduce')
    p.clock.set_fixed_time('2026-12-15T10:55:00Z')
    urls = []
    p.on('request',lambda r:urls.append(r.url))
    p.goto(base+'/')
    p.locator('.campus').evaluate('i=>i.decode()')
    assert not any('/assets/snow-' in r or '/assets/rain-' in r for r in urls)
    p.close()
    p = page()
    p.clock.set_fixed_time('2026-12-15T10:55:00Z')
    p.route('**/christmas-*.avif', lambda route: route.abort())
    p.goto(base+'/')
    expect(p.locator('[data-season]')).to_have_attribute('data-season','rain')
    p.locator('.glass.active').wait_for()
    p.close()
    p = page(viewport={'width': 1366, 'height': 850})
    p.goto(dev+'/?season=auto')
    p.locator('.preview-weather summary').click()
    for cycle in range(2):
        for key, label in [('valentines','Valentine’s'), ('new-year','Avurudu'),
                           ('vesak','Vesak'), ('poson','Poson'), ('halloween','Halloween'),
                           ('christmas','Christmas'), ('rain','Rain')]:
            p.locator('.preview-weather button',has_text=label).click()
            expect(p.locator('[data-season]')).to_have_attribute('data-season', key)
            src = p.locator('.campus').evaluate('async i=>{await i.decode();return i.currentSrc}')
            assert (key if key!='rain' else 'faculty') in src
            if key=='rain':
                expect(p.locator('.glass.active')).to_have_count(1)
            elif key=='vesak':
                expect(p.locator('.lanterns.in-view .pendant')).to_have_count(5)
                p.mouse.move(235,200)
                p.wait_for_function("document.querySelector('.lanterns').style.getPropertyValue('--breeze')")
            else:
                p.evaluate("paints['snow snow-hero']=0")
                p.wait_for_function("paints['snow snow-hero']>2")
                p.mouse.move(300,600)
            expect(p.locator('.window :is(canvas,.lanterns)')).to_have_count(1)
    p.locator('.preview-weather button',has_text='Halloween').click()
    p.locator('.preview-weather summary').click()
    p.wait_for_function("paints['snow snow-hero']>3")
    p.locator('.gateway').evaluate("el=>el.scrollIntoView({behavior:'instant'})")
    p.wait_for_timeout(240)
    before = p.evaluate("paints['snow snow-hero']")
    p.wait_for_timeout(400)
    assert before == p.evaluate("paints['snow snow-hero']")
    p.close()
    print('PASS all local previews, repeat switching, separate layers and offscreen suspension')
    p = page(reduced_motion='reduce')
    p.goto(dev+'/about#committee')
    expect(p.locator('.roster .member-name[lang=en]')).to_have_count(11)
    members = p.locator('.roster button')
    members.first.click()
    for i in range(11):
        name = members.nth(i).locator('.member-name').inner_text()
        expect(p.locator('.portrait-viewer .member-name[lang=en]')).to_have_text(name)
        p.keyboard.press('ArrowRight')
    p.keyboard.press('Escape')
    p.close()
    print('PASS English names in the preview roster and all eleven portraits')
    assert not errors, errors
    print('PASS reduced motion and recovery from missing Christmas artwork')
    browser.close()
