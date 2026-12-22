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
    def count(): 
        status = pg.locator('#open-vacancies [role=status]').filter(has_text=re.compile(r'\d+ open'))
        status.wait_for()
        t = status.inner_text()
        return int(re.search(r'(\d+) open', t).group(1)), t
    # --- expiry at several Sri Lanka instants
    cases=[('2026-12-07T05:00:00Z',24),('2026-12-10T18:29:00Z',None),('2026-12-10T18:31:00Z',None),('2027-01-05T05:00:00Z',None)]
    prev=None
    for iso,exp in cases:
        pg.clock.install(time=iso); pg.goto(B+'/careers'); n,t=count()
        titles=pg.locator('h3').all_inner_texts(); 
        print(' ',iso,'->',n,'open;',t[-70:].replace('\n',' '))
        if iso=='2026-12-07T05:00:00Z': ok(n==24-0 or n>0,'Dec 7: listings shown (%d)'%n); first=n
        if iso=='2026-12-10T18:29:00Z': ok(n==first,'Dec 10 23:59 IST: nothing expired yet'); second=n
        if iso=='2026-12-10T18:31:00Z': ok(n<second,'Dec 11 00:01 IST: Dec-10 listings hidden (%d -> %d)'%(second,n)); third=n
        if iso=='2027-01-05T05:00:00Z': ok(n<third,'Jan 2027: later listings + stale rolling hidden (%d)'%n); ok(pg.get_by_role('heading',name='Intern – Data Science & Analytics').count()==0,'expired MAS listing absent')
    # far future: empty state + permanent portals remain
    pg.clock.install(time='2027-06-01T05:00:00Z'); pg.goto(B+'/careers'); pg.wait_for_timeout(500)
    ok('No open listings' in pg.locator('body').inner_text(),'far future: empty state shown')
    ok(pg.get_by_role('heading',name='Permanent career portals').is_visible() and pg.get_by_role('link',name=re.compile('Career Guidance Unit')).count()>0,'permanent portals still visible')
    # --- filters & career pathways
    pg.clock.install(time='2026-12-07T05:00:00Z'); pg.goto(B+'/careers'); pg.wait_for_timeout(400)
    ok(pg.get_by_role('heading',name=re.compile('Where each')).is_visible(),'career pathways section renders')
    allc,_=count(); pg.get_by_role('button',name='FSM',exact=True).click(); fs,_=count()
    pg.get_by_role('button',name='Management trainee').click(); mt,_=count()
    ok(fs<allc and mt<fs and 'track=FSM' in pg.url,'careers filters narrow results (%d>%d>%d) and persist in URL'%(allc,fs,mt))
    pg.get_by_role('button',name='Clear filters').click(); pg.wait_for_timeout(300)
    pg.get_by_role('combobox',name='Location').click(); pg.get_by_role('option',name='Colombo',exact=True).click(); locc,_=count()
    ok(locc<allc and 'location=Colombo' in pg.url,'location filter narrows results (%d>%d) and persists in URL'%(allc,locc))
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
    # --- youtube facade
    reqs=[]; pg.on('request',lambda r: reqs.append(r.url))
    pg.goto(B+'/events/sobha-26'); pg.wait_for_timeout(500)
    ok(not any('youtube' in u and 'embed' in u for u in reqs),'no YouTube request before click')
    pg.get_by_role('button',name=re.compile('Play video')).click(); pg.wait_for_timeout(500)
    ok('youtube-nocookie.com/embed/NnEjv0584XM' in pg.locator('iframe').get_attribute('src'),'privacy embed loads after click')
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
    ok(img.evaluate('i=>i.naturalWidth')>0,'archived committee poster renders inside archive'); ok(pg.locator('#committee .roster .member-name').count()==11,'eleven named committee members')
    ok(pg.locator('main img[src*="fob-students"]').count()==0,'incorrect introductory photo absent')
    pg.locator('details .zoom').click()
    ok(pg.get_by_role('dialog').is_visible(),'archived poster enlarges')
    pg.keyboard.press('Escape')
    # --- external requests only to allowed hosts
    hosts=set(); pg2=ctx.new_page(); pg2.on('request',lambda r: hosts.add(re.sub(r'https?://([^/]+).*',r'\1',r.url)))
    for u in ['/','/careers','/societies','/academics/mot','/10-years','/resources']: pg2.goto(B+u); pg2.wait_for_timeout(300)
    print('  hosts contacted:',hosts); ok(hosts<={urlsplit(B).netloc},'no third-party requests on load')
    # --- mobile menu
    m=b.new_context(viewport={'width':390,'height':844}).new_page(); m.goto(B+'/'); m.get_by_role('button',name='Open menu').click(); m.locator('#mobile-menu summary').click(); res_link=m.locator('#mobile-menu').get_by_role('link',name='Resources'); res_link.scroll_into_view_if_needed(); ok(m.locator('#mobile-menu').get_by_role('link',name='Careers').is_visible() and res_link.is_visible(),'mobile menu lists all sections')
    b.close()
