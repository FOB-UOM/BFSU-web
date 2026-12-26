"""Run against built and development servers. No external links are opened."""
import os
from playwright.sync_api import sync_playwright, expect

dev = os.getenv('BFSU_DEV','http://127.0.0.1:5233')
base = os.getenv('BFSU_URL','http://127.0.0.1:4234')
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    p = browser.new_page(viewport={'width':1366,'height':820}, reduced_motion='reduce')
    p.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    p.goto(dev+'/type-lab')
    f = p.frame_locator('iframe')
    expect(f.locator('h1')).to_be_visible()
    fonts = set()
    for kind in ['Desktop','Mobile']:
        p.get_by_role('button',name=kind).click()
        for i,design in enumerate('ABCD'):
            p.locator('header button').nth(i).click()
            expect(f.locator('html')).to_have_attribute('data-study',design)
            f.locator('.title-word').last.evaluate('w=>w.offsetWidth')
            f.locator('.campus').evaluate('i=>i.decode()')
            f.locator('h1').evaluate('()=>document.fonts.ready')
            fonts.add(f.locator('.title-line').last.evaluate('el=>getComputedStyle(el).fontFamily'))
            assert f.locator('.title-word').evaluate_all("""ws=>ws.every(w=>{
                const r=w.getBoundingClientRect()
                return r.left>=0 && r.right<=w.ownerDocument.defaultView.innerWidth
            })""")
    assert len(fonts)==4,fonts
    p.get_by_role('button',name='Light').click()
    expect(f.locator('html')).to_have_attribute('data-theme','light')
    for scene in ['rain','valentines','new-year','vesak','poson','halloween','christmas']:
        p.locator('select').select_option(scene)
        expect(f.locator('[data-season]')).to_have_attribute('data-season',scene)
        expect(f.locator('html')).to_have_attribute('data-study','D')
        f.locator('.campus').evaluate('i=>i.decode()')
    assert p.evaluate("sessionStorage.getItem('bfsu-season')===null && localStorage.getItem('bfsu-theme')!=='light'")
    print('PASS four types, seven scenes, mobile, desktop and independent preferences')
    p.goto(base+'/type-lab')
    expect(p.locator('main h1')).to_be_visible()
    assert not p.locator('.type-lab').count()
    p.goto(base+'/?study=D&mode=light&scene=poson')
    expect(p.locator('html')).to_have_attribute('data-theme','dark')
    expect(p.locator('html')).not_to_have_attribute('data-study','D')
    assert not p.evaluate("performance.getEntriesByType('resource').some(r=>/Bodoni|typeLab|fraunces|source-serif/i.test(r.name))")
    links = p.locator('.hero-socials a')
    expect(links).to_have_count(2)
    p.locator('.discover').focus()
    for url in ['https://www.facebook.com/BfacMora','https://www.linkedin.com/company/business-faculty-students-union-university-of-moratuwa/']:
        p.keyboard.press('Tab')
        link = p.locator('.hero-socials a:focus-visible')
        expect(link).to_have_attribute('href',url)
        expect(link).to_have_attribute('target','_blank')
        expect(link).to_have_attribute('rel','noopener noreferrer')
        assert 'BFSU' in link.get_attribute('aria-label')
        assert link.bounding_box()['width']>=44 and link.bounding_box()['height']>=44
    # Compare the same top-of-page composition after each viewport change.
    # A focused social link can cause browser scroll anchoring during rotation.
    p.evaluate("document.activeElement.blur()")
    for w,h in [(320,568),(360,640),(390,844),(480,320),(568,320),(667,375),(768,1024),(1024,768),(1280,720),(1440,900),(1920,1080)]:
        p.set_viewport_size({'width':w,'height':h})
        p.wait_for_function("size=>innerWidth===size[0] && innerHeight===size[1]",arg=[w,h])
        p.locator('.campus').evaluate('i=>i.decode()')
        p.evaluate('document.fonts.ready')
        p.evaluate("scrollTo({top:0,behavior:'instant'})")
        p.wait_for_function("()=>document.documentElement.scrollWidth===innerWidth")
        p.evaluate('new Promise(resolve => requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))')
        assert p.evaluate("""()=>{
            const b=sel=>document.querySelector(sel).getBoundingClientRect()
            return b('.window-copy p').top>=b('.mast-inner').bottom &&
                (b('.hero-socials').bottom < b('.scroll-cue').top || b('.hero-socials').right < b('.scroll-cue').left) &&
                b('.hero-socials').bottom <= innerHeight &&
                document.documentElement.scrollWidth===innerWidth
        }"""),(w,h,p.evaluate("[scrollY, ...Array.from(document.querySelectorAll('.mast-inner,.window-copy p,.hero-socials,.scroll-cue'),e=>e.getBoundingClientRect().toJSON())]"))
    assert p.locator('.window').evaluate("w=>getComputedStyle(w,'::after').animationName")=='none'
    p.emulate_media(reduced_motion='no-preference')
    p.set_viewport_size({'width':1366,'height':850})
    p.mouse.wheel(0,380)
    p.wait_for_function('scrollY>300')
    p.wait_for_timeout(350)
    assert p.locator('.window').evaluate("w=>+getComputedStyle(w,'::after').opacity")>.95
    assert p.locator('.window picture').evaluate('n=>parseFloat(getComputedStyle(n).scale)')>1
    p.locator('#anniversary').scroll_into_view_if_needed()
    expect(p.locator('.anniversary-numeral')).to_be_visible()
    p.locator('.anniversary-stage').hover()
    p.wait_for_timeout(260)
    assert p.locator('.anniversary-stage').evaluate("el=>parseFloat(el.style.getPropertyValue('--glow-o'))")>0
    print('PASS production isolation, social links, keyboard, responsive fit, reduced motion, scroll and crest')
    browser.close()
