from playwright.sync_api import sync_playwright
import re
import os
from urllib.parse import urlsplit
B=os.getenv('BFSU_URL','http://localhost:4174')
def ok(condition, message):
    assert condition, message
    print('PASS ' + message)
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':1366,'height':850},permissions=['clipboard-read','clipboard-write'])
    pg=ctx.new_page()
    pg.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    for code in ('BA', 'BPM', 'FSM'):
        pg.goto(B+'/careers?track='+code+'&location=Colombo')
        pg.locator('main h2#'+code).wait_for()
        ok(pg.locator('main dl').count()==1 and 'Skills to develop' in pg.locator('main').inner_text(), code+' guidance')
    pg.get_by_role('link',name='All specialisations').click()
    pg.locator('main dl').nth(2).wait_for()
    ok(not re.search(r'apply now|open listing|vacanc|current opportunities',pg.locator('main').inner_text(),re.I),'guidance only')
    # --- department page related events & resources
    pg.goto(B+'/academics/ds'); pg.locator('main h1').wait_for()
    ok(pg.get_by_role('heading',name='Related events').is_visible(),'department page shows related events')
    ok(pg.get_by_role('heading',name=re.compile('Department resources')).is_visible(),'department page shows resources')
    # --- news/events filters
    pg.goto(B+'/events'); pg.wait_for_timeout(300); pg.get_by_role('combobox',name='Department').click(); pg.get_by_role('option',name=re.compile('Decision Sciences')).click(); pg.wait_for_timeout(300)
    ok('dept=DS' in pg.url and pg.locator('article').count()>=3,'events dept filter -> %d'%pg.locator('article').count())
    pg.get_by_role('combobox',name='Year').click(); pg.get_by_role('option',name='2026').click(); pg.wait_for_timeout(300); ok(pg.locator('article').count()==2,'events DS+2026 = %d'%pg.locator('article').count())
    pg.goto(B+'/events?year=2017'); pg.wait_for_timeout(300); ok(pg.locator('article').count()==1,'events 2017 historical preserved')
    pg.goto(B+'/news?dept=IM'); pg.locator('main article').first.wait_for()
    ok('Financial Services' in pg.locator('main').inner_text(),'news IM filter')
    # preserved historical content
    pg.goto(B+'/events/wasath-hiru-mangalyaya-2025'); pg.locator('main h1').wait_for()
    ok('වසත් හිරු' in pg.locator('main').inner_text(),'old event URL resolves')
    for u in ['/events/hanthana-trip-batch-24','/events/kodu-heena','/news/urgent-safety-alert','/news/student-feedback-form','/news/colours-award-winners-2025']:
        pg.goto(B+u); ok(pg.locator('h1').inner_text().strip()!='' and '404' not in pg.locator('h1').inner_text(),'preserved URL '+u)
    # --- contact copy
    pg.goto(B+'/contact'); pg.get_by_role('button',name=re.compile('Copy email')).click(); pg.wait_for_timeout(300)
    ok(pg.evaluate('navigator.clipboard.readText()')=='bfsu.uom@gmail.com','copy email puts address on clipboard')
    ok(pg.get_by_role('button',name='Copied').is_visible(),'"Copied" state shown'); ok(pg.locator('a[href="mailto:bfsu.uom@gmail.com"]').count()>=1,'mailto link present')
    ok(pg.locator('form,input,textarea').count()==0,'no form on /contact')
    # --- External links only, including the separate drama recording
    for url in ['/events/sobha-26', '/societies/soba']:
        pg.goto(B+url)
        pg.locator('.recordings').wait_for()
        for video in ['NnEjv0584XM','xS_JkaRCdCg']:
            ok(pg.locator(f'a[target="_blank"][href$="{video}"]').count()==1,'SOBHA recording '+video)
        ok(pg.locator('iframe, video').count()==0,'no embedded players')
    # --- More menu keyboard
    pg.goto(B+'/'); pg.get_by_role('button',name=re.compile('More')).focus(); pg.keyboard.press('Enter'); ok(pg.locator('#more-menu').is_visible(),'More opens via keyboard')
    pg.keyboard.press('Escape'); ok(not pg.locator('#more-menu').is_visible(),'Escape closes More')
    # --- theme persistence
    if pg.locator('html').get_attribute('data-theme')=='dark':
        pg.locator('.theme-switch').click()
        pg.wait_for_selector('html[data-theme=light]')
        pg.wait_for_timeout(660)
    pg.get_by_role('button',name='Switch to dark mode').click()
    pg.wait_for_selector('html[data-theme=dark]')
    pg.reload(); ok(pg.evaluate("document.documentElement.classList.contains('dark')"),'dark theme persists')
    # --- committee archive (outdated poster never presented as current)
    pg.goto(B+'/about'); pg.locator('#committee').wait_for()
    ok('6 October 2026' in pg.locator('main').inner_text() and pg.locator('a[href*="1525222412742261"]').count()==1,'October announcement links the incoming artwork')
    ok(pg.locator('details summary',has_text='Archive').is_visible(),'archived posters toggle visible')
    portraits = pg.locator('#committee .roster img')
    ok(portraits.count() == 11 and portraits.evaluate_all("""async photos => {
        await Promise.all(photos.map(p => { p.loading='eager'; return p.decode() }))
        return new Set(photos.map(p=>p.src)).size === 11 && photos.every(p=>p.naturalWidth===116 && p.naturalHeight===128)
    }"""), '11 unique original-size portrait crops load')
    pg.locator('.zoom:has(img[src="/committee/incoming.jpg"])').click()
    pg.get_by_role('dialog').locator('img').evaluate('p=>p.decode()')
    ok(pg.get_by_role('dialog').locator('img').get_attribute('src')=='/committee/incoming.jpg','incoming poster enlarges')
    pg.keyboard.press('Escape')
    pg.locator('details summary',has_text='Archive').click(); pg.wait_for_timeout(400)
    img=pg.locator('details img[src*="committee/poster"]'); img.scroll_into_view_if_needed(); pg.wait_for_timeout(400)
    ok(img.evaluate('i=>i.naturalWidth')>0,'archived committee poster renders inside archive'); ok(pg.locator('#committee .roster .member-name[lang=en]').count()==11,'eleven English-named committee members')
    ok(pg.locator('main img[src*="fob-students"]').count()==0,'incorrect introductory photo absent')
    pg.locator('details .zoom').click()
    ok(pg.get_by_role('dialog').is_visible(),'archived poster enlarges')
    pg.keyboard.press('Escape')
    # --- external requests only to allowed hosts
    hosts=set(); pg2=ctx.new_page(); pg2.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')"); pg2.on('request',lambda r: hosts.add(re.sub(r'https?://([^/]+).*',r'\1',r.url)))
    for u in ['/','/careers','/societies','/academics/mot','/10-years','/resources']: pg2.goto(B+u); pg2.wait_for_timeout(300)
    print('  hosts contacted:',hosts); ok(hosts<={urlsplit(B).netloc},'no third-party requests on load')
    # --- mobile menu
    m=b.new_context(viewport={'width':390,'height':844}).new_page(); m.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')"); m.goto(B+'/'); m.get_by_role('button',name='Open menu').click(); m.locator('#mobile-menu summary').click(); res_link=m.locator('#mobile-menu').get_by_role('link',name='Resources'); res_link.scroll_into_view_if_needed(); ok(m.locator('#mobile-menu').get_by_role('link',name='Careers').is_visible() and res_link.is_visible(),'mobile menu lists all sections')
    b.close()
