"""Interactive headline, native controls, season scope and reduced motion."""
import os
from playwright.sync_api import sync_playwright, expect

base = os.environ.get('BFSU_URL', 'http://127.0.0.1:4193')
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    context = b.new_context(viewport={'width':1366, 'height':850})
    p = context.new_page()
    p.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    p.add_init_script("sessionStorage.setItem('bfsu-welcome-shown','1')")
    p.clock.set_fixed_time('2026-12-15T10:55:00Z')
    p.goto(base+'/')
    title = p.get_by_role('heading',name='Business Faculty Students’ Union', exact=True)
    expect(title).to_be_visible()
    p.locator('.campus').evaluate('i=>i.decode()')
    p.evaluate('document.fonts.ready')
    p.wait_for_timeout(1400)
    word = title.locator('.title-word').last
    bounds = title.bounding_box()
    box = word.bounding_box()
    before = word.evaluate('w=>getComputedStyle(w).color')
    word.hover()
    p.wait_for_timeout(500)
    assert before != word.evaluate('w=>getComputedStyle(w).color')
    assert bounds == title.bounding_box()
    assert box == word.bounding_box()
    p.mouse.move(5,150)
    p.wait_for_timeout(540)
    assert before == word.evaluate('w=>getComputedStyle(w).color')
    text = title.evaluate("""n=>{ const selection=getSelection();selection.selectAllChildren(n);
        const text=selection.toString();selection.removeAllRanges();return text; }""")
    assert ' '.join(text.split())=='Business Faculty Students’ Union'
    p.emulate_media(reduced_motion='reduce')
    word.hover()
    assert before == word.evaluate('w=>getComputedStyle(w).color')
    for width in (320,360,390,600,768,820,1023,1024,1100,1280,1440,1920):
        p.set_viewport_size({'width':width,'height':850})
        assert title.evaluate("""n=>{
            const words=Array.from(n.querySelectorAll('.title-word'),w=>w.getBoundingClientRect())
            return words.every(b=>b.left>=0 && b.right<=innerWidth)
              && words[0].top===words[1].top && words[2].top===words[3].top
              && words[2].top>=words[0].bottom-1
        }"""),width
    assert not p.locator('.preview-weather').count()
    assert p.locator('footer .explore-seasons').count()==1
    assert p.locator('.theme-switch').count()==1
    assert not p.locator('.season-album img').count()
    p.goto(base+'/#about')
    p.wait_for_function("scrollY>300")
    p.locator('.explore-seasons').click()
    p.locator('.season-name',has_text='Poson').click()
    expect(p.locator('[data-season]')).to_have_attribute('data-season','poson')
    p.wait_for_function("scrollY===0 && !location.hash")
    p.locator('.theme-switch').click()
    p.reload()
    expect(p.locator('html')).to_have_attribute('data-theme','light')
    expect(p.locator('[data-season]')).to_have_attribute('data-season','poson')
    fresh=p.context.new_page()
    fresh.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    fresh.clock.set_fixed_time('2026-12-15T10:55:00Z')
    fresh.goto(base+'/')
    expect(fresh.locator('html')).to_have_attribute('data-theme','light')
    expect(fresh.locator('[data-season]')).to_have_attribute('data-season','christmas')
    fresh.close()
    p.close()
    b.close()
    print('PASS selectable type, hover illumination, stable layout, reduced motion and tab-scoped season')
