"""Exercise the first visit, all entrance palettes and the optional local photo server."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base = os.environ.get('BFSU_URL', 'http://127.0.0.1:5436')
review = os.environ.get('BFSU_REVIEW')
shots = os.environ.get('BFSU_REFINEMENT_SHOTS')
axe = Path(os.environ['AXE_PATH']).read_text(encoding='utf8') if os.getenv('AXE_PATH') else None

def capture(p, name):
    if shots:
        p.screenshot(path=Path(shots)/(name+'.png'))

def audit(p):
    if not axe:
        return
    p.add_script_tag(content=axe)
    violations = p.evaluate("""async()=> (await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])""")
    assert not violations, violations

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for width, theme, method in [(1366,'dark','button'),(390,'light','Escape'),(820,'dark','close')]:
        p = browser.new_page(viewport=dict(width=width,height=850),reduced_motion='no-preference' if method=='button' else 'reduce')
        p.add_init_script(f"localStorage.setItem('bfsu-theme','{theme}')")
        p.goto(base+'/')
        notice = p.locator('dialog.development[open]')
        notice.wait_for()
        assert not p.locator('.welcome-overlay').count()
        expect(notice.locator('.continue')).to_be_focused()
        contribute = notice.get_by_role('link',name='Contribute')
        assert contribute.get_attribute('href') == 'https://forms.gle/BWoWNeE9YsjeSkKM9'
        assert contribute.get_attribute('target') == '_blank' and 'noopener' in contribute.get_attribute('rel')
        assert notice.locator('img').evaluate('async i=>{await i.decode();return i.naturalWidth===i.naturalHeight && getComputedStyle(i).objectFit==="contain"}')
        assert notice.evaluate('el=>el.scrollWidth<=el.clientWidth')
        p.wait_for_timeout(500)
        capture(p, 'notice-'+str(width))
        audit(p)
        if method=='Escape':
            p.keyboard.press(method)
        elif method=='close':
            notice.locator('.development-close').click()
        else:
            p.keyboard.press('Enter')
        notice.wait_for(state='detached')
        expect(p.locator('main')).to_be_focused()
        p.reload()
        p.wait_for_selector('#anniversary + .life + section')
        assert 'union news' in p.locator('.life + section').inner_text().lower()
        assert not p.locator('dialog.development').count()
        assert p.locator('.life-print').count() == 12
        print('First visit', width, method)
        p.close()
    for theme in ('dark','light'):
        p = browser.new_page(viewport=dict(width=390 if theme=='light' else 1366,height=850),reduced_motion='reduce')
        p.add_init_script(f"""localStorage.setItem('bfsu-theme','{theme}');sessionStorage.setItem('bfsu-notice-seen','1')""")
        for season in ('christmas','rain','valentines','new-year','vesak','poson','halloween'):
            p.goto(base+'/')
            p.evaluate("s=>sessionStorage.setItem('bfsu-season',s)",season)
            p.reload()
            p.wait_for_selector('.hero-socials')
            expect(p.locator('[data-season]').first).to_have_attribute('data-season',season)
            for mark in ('Facebook','LinkedIn'):
                icon=p.locator('.hero-socials a[title="'+mark+'"]')
                expect(icon).to_be_visible()
                assert icon.bounding_box()['height']>=44 and icon.get_attribute('aria-label')
            assert p.evaluate('document.documentElement.scrollWidth===innerWidth')
            print(theme,season)
        p.close()
    for url in [base]+([review] if review else []):
        private = url!=base
        for width,theme in [(390,'light'),(1366,'dark')]:
            p=browser.new_page(viewport=dict(width=width,height=850),reduced_motion='reduce')
            p.add_init_script(f"""localStorage.setItem('bfsu-theme','{theme}');sessionStorage.setItem('bfsu-notice-seen','1')""")
            for org, count in [('soba',12),('fss',14),('bpmss',8)]:
                p.goto(url+'/societies/'+org)
                area=p.locator('.leaders')
                area.wait_for()
                photos=area.locator('.office-photo img')
                assert photos.count()==count,org
                if not private:
                    assert not p.evaluate("Boolean(window.__leadershipReview)")
                    assert all(s.startswith('/committee/'+org+'/') for s in photos.evaluate_all('a=>a.map(i=>i.getAttribute("src"))')),org
                    for photo in photos.all():
                        photo.scroll_into_view_if_needed()
                        assert photo.evaluate('async el=>{await el.decode();return el.naturalWidth>=232}'),org
                else:
                    for photo in photos.all():
                        photo.scroll_into_view_if_needed()
                        photo.evaluate('el=>el.decode()')
                    area.evaluate("el=>scrollTo(0,scrollY+el.getBoundingClientRect().top-82)")
                    p.evaluate('document.fonts.ready')
                    capture(p,org+'-'+str(width))
                    if count:
                        photos.first.click()
                        p.locator('.viewer[open] img').evaluate('i=>i.decode()')
                        p.keyboard.press('Escape')
                    audit(p)
                assert p.evaluate('document.documentElement.scrollWidth===innerWidth')
                print(url,width,org,photos.count())
            p.close()
    browser.close()
