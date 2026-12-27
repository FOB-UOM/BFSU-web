"""Run against a loopback review build with local, unapproved photography."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

base = os.environ.get('BFSU_REVIEW', 'http://127.0.0.1:5438')
assert urlparse(base).hostname in ('localhost', '127.0.0.1')
shots = os.getenv('BFSU_PRIVATE_SHOTS')
teams = {'soba': 12, 'fss': 14, 'bpmss': 8}
sizes = [(1366, 768), (1536, 864), (1920, 1080), (820, 1180), (390, 844), (320, 640)]


def visit(path):
    page.goto(base + path)
    page.locator('main h1').first.wait_for()
    page.evaluate('document.fonts.ready')


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for theme in ['dark', 'light']:
        page = browser.new_page(reduced_motion='reduce')
        page.set_default_timeout(9000)
        page.add_init_script(f"""localStorage.setItem('bfsu-theme','{theme}');
            sessionStorage.setItem('bfsu-welcome-shown','1');
            sessionStorage.setItem('bfsu-notice-seen','1')""")
        for width, height in sizes:
            page.set_viewport_size(dict(width=width, height=height))
            for org, count in teams.items():
                visit('/societies/' + org)
                listing = page.locator('.leaders .directory').first
                expect(listing.locator('button')).to_have_count(count)
                page.evaluate('document.fonts.ready')
                box = listing.bounding_box()
                bottom = round(box['y'] + box['height'])
                print(theme, width, org, count, bottom, flush=True)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert listing.locator('li').evaluate_all(
                    'els=>els.every(el=>el.scrollWidth<=el.clientWidth+1)')
                if width >= 1366:
                    listing.evaluate('el=>Promise.all([...el.querySelectorAll("img")].map(i=>i.decode()))')
                    assert 0 < box['y'] and bottom <= height, (width, org, bottom)
                if shots and width in (1366, 390):
                    page.screenshot(path=Path(shots) / f'{theme}-{org}-{width}.png')
                if width == 390:
                    toggle = page.locator('.society-channels button')
                    expect(page.locator('#official-links')).to_be_hidden()
                    toggle.click()
                    expect(page.locator('#official-links a').first).to_be_visible()
                    toggle.click()
                if width == 1366:
                    first = listing.locator('button').first
                    first.focus()
                    page.keyboard.press('Enter')
                    photo = page.locator('.viewer[open] img')
                    src = photo.get_attribute('src')
                    page.keyboard.press('ArrowRight')
                    expect(photo).not_to_have_attribute('src', src)
                    page.keyboard.press('Escape')
                    expect(first).to_be_focused()
            if width >= 1366:
                visit('/about#committee')
                expect(page.locator('.roster button')).to_have_count(11)
                expect(page.locator('.roster li').last).to_be_in_viewport(ratio=.99)
        page.set_viewport_size(dict(width=1366, height=768))
        for org in teams:
            visit('/societies')
            entry = page.locator(f'#{org} a.society-entry')
            expect(entry).to_have_attribute('href', '/societies/' + org)
            assert entry.locator('a').count() == 0
            if theme == 'dark':
                entry.locator('img').click()
            else:
                entry.focus()
                page.keyboard.press('Enter')
            expect(page).to_have_url(base + '/societies/' + org)
            page.locator('.society-intro .org-mark').click()
            expect(page).to_have_url(base + '/societies/' + org + '#leadership')
            page.get_by_role('link', name='All departmental societies', exact=True).first.click()
            expect(page).to_have_url(base + '/societies#' + org)
            expect(page.locator('#' + org)).to_be_in_viewport()
        visit('/societies/bfsu')
        expect(page).to_have_url(base + '/about#committee')
        for path in ['/', '/academics/ds', '/academics/im', '/academics/mot',
                     '/academics', '/events', '/news', '/contact']:
            visit(path)
            link = page.locator('main a.society-entry,main a.society-credit,main a[href^="/societies/"]').first
            href = link.get_attribute('href')
            link.click()
            expect(page).to_have_url(base + href)
            expect(page.locator('.leaders, #committee').first).to_be_visible()
        page.close()
    # Observe computed values after easing settles, independent of React state.
    page = browser.new_page(viewport={'width': 1366, 'height': 768})
    page.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    visit('/societies')
    layer = page.locator('.atmosphere div')
    page.mouse.move(140, 380)
    page.wait_for_timeout(950)
    left = layer.evaluate('el=>getComputedStyle(el).transform')
    page.mouse.move(1150, 460)
    page.wait_for_timeout(950)
    assert left != layer.evaluate('el=>getComputedStyle(el).transform')
    if page.evaluate("CSS.supports('animation-timeline:scroll()')"):
        before = layer.evaluate('el=>getComputedStyle(el).translate')
        page.evaluate("scrollTo({top:700,behavior:'instant'})")
        page.wait_for_function("initial=>getComputedStyle(document.querySelector('.atmosphere div')).translate!==initial", arg=before)
    page.emulate_media(reduced_motion='reduce')
    assert layer.evaluate("el=>getComputedStyle(el).animationName === 'none'")
    paused = layer.evaluate('el=>el.style.transform')
    page.mouse.move(120, 390)
    page.wait_for_timeout(120)
    assert layer.evaluate('el=>el.style.transform') == paused
    browser.close()
    print('PASS team dimensions, portraits, focus return and navigation')
