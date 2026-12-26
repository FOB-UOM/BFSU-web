from playwright.sync_api import sync_playwright
import os

BASE = os.getenv('BFSU_URL', 'http://127.0.0.1:4174')
AXE_PATH = os.getenv('AXE_PATH', 'node_modules/axe-core/axe.min.js')
AXE = open(AXE_PATH, encoding='utf-8').read() if os.path.exists(AXE_PATH) else None
os.makedirs('qa/shots', exist_ok=True)

routes = [
    '/', '/academics', '/academics/ds', '/academics/im', '/academics/mot',
    '/societies', '/societies/bfsu', '/societies/soba', '/societies/fss', '/societies/bpmss',
    '/news', '/news/colours-award-winners-2025',
    '/news/prof-gayithri-kuruppu-appointed-4th-dean', '/events',
    '/events/sobha-26', '/events/capital-market-video-series-2026',
    '/events/hanthana-trip-batch-24', '/careers', '/resources',
    '/support', '/gallery', '/10-years', '/about', '/contact', '/nope',
]

res = {}
issues = []
checks = 0

with sync_playwright() as p:
    b = p.chromium.launch()
    index = b.new_page(reduced_motion='reduce')
    index.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
    for section in ['events', 'news']:
        index.goto(BASE + '/' + section)
        links = index.locator(f'main a[href^="/{section}/"]')
        links.first.wait_for()
        routes.extend(links.evaluate_all("nodes => nodes.map(n => n.pathname)"))
    routes = list(dict.fromkeys(routes))
    known_routes = set(routes)
    index.close()
    if os.getenv('BFSU_PATHS'):
        requested = os.environ['BFSU_PATHS'].split()
        assert set(requested).issubset(routes)
        routes = requested
    for theme in ['light', 'dark']:
        for name, vp in [('desk', {'width': 1366, 'height': 850}), ('tablet', {'width': 820, 'height': 1180}), ('mob', {'width': 390, 'height': 844})]:
            ctx = b.new_context(viewport=vp, color_scheme=theme, reduced_motion='reduce')
            ctx.add_init_script(f"localStorage.setItem('bfsu-theme', '{theme}')")
            pg = ctx.new_page()
            pg.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
            errs = []
            pg.on('console', lambda m: errs.append(m.text) if m.type in ('error', 'warning') else None)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            for r in routes:
                checks += 1
                pg.goto(BASE + r)
                pg.locator('main h1').first.wait_for()
                assert pg.evaluate("document.documentElement.classList.contains('dark')") == (theme == 'dark')
                if r in ('/news', '/events', '/resources'):
                    pg.locator('.choice-trigger[aria-busy]').first.wait_for(state='detached')
                if r != '/nope':
                    assert 'Error 404' not in pg.locator('main').inner_text(), r
                internal = pg.locator('a[href^="/"]').evaluate_all("els => els.map(el=>el.pathname)")
                unknown = {path for path in internal if path not in known_routes and '.' not in path}
                if unknown:
                    issues.append(f'Unknown links on {r}: {unknown}')
                if r == '/':
                    pg.locator('#events article').last.scroll_into_view_if_needed()
                    pg.locator('#events img').first.wait_for()
                    pg.evaluate('window.scrollTo(0, 0)')
                pg.evaluate("""async () => {
                    await document.fonts.ready;
                    await Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode() }))
                }""")
                ov = pg.evaluate('document.documentElement.scrollWidth - window.innerWidth')
                if ov > 0:
                    msg = f'OVERFLOW {theme} {name} {r} +{ov}px'
                    print(msg)
                    issues.append(msg)
                if errs:
                    msg = f'ERR {theme} {name} {r} {errs[:2]}'
                    print(msg)
                    issues.append(msg)
                    errs.clear()
                # Built-in structural a11y + image check
                if pg.locator("main").count() != 1:
                    raise AssertionError(r)
                audit = pg.evaluate("""() => {
                    const h1 = document.querySelectorAll('h1').length;
                    const main = document.querySelectorAll('main').length;
                    const brokenImgs = [...document.querySelectorAll('img')]
                        .filter(i => {
                            if (i.offsetParent === null) return false;
                            if (i.loading === 'lazy') {
                                const r = i.getBoundingClientRect();
                                if (r.top > window.innerHeight || r.bottom < 0) return false;
                            }
                            return i.complete && i.naturalWidth === 0;
                        })
                        .map(i => i.getAttribute('src'));
                    const missingAlt = [...document.querySelectorAll('img')]
                        .filter(i => !i.hasAttribute('alt'))
                        .map(i => i.getAttribute('src'));
                    return { h1, main, title: document.title.trim(), brokenImgs, missingAlt };
                }""")
                if audit['h1'] != 1 or audit['main'] != 1 or not audit['title'] or audit['brokenImgs'] or audit['missingAlt']:
                    msg = f'A11Y {theme} {name} {r} {audit}'
                    print(msg)
                    issues.append(msg)
                if AXE:
                    pg.add_script_tag(content=AXE)
                    v = pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']}).then(r=>r.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes[0].target.join(' ')]))")
                    for x in v:
                        res.setdefault((theme, name, r), []).extend([x])
                if not os.getenv('BFSU_SKIP_SHOTS'):
                    pg.screenshot(
                        path=f'qa/shots/{theme}-{name}-{r.strip("/").replace("/", "_") or "home"}.png',
                        full_page=True, animations='disabled',
                    )
            print(f'Checked {len(routes)} pages in {theme} on {name}')
            ctx.close()
    b.close()

for issue in set(issues):
    print(issue)
for k, v in res.items():
    print('AXE', k, v)
print(f'done; routes={checks}, issues={len(issues)}, axe_pages_with_violations={len(res)}, axe_enabled={bool(AXE)}')
if issues or res:
    raise SystemExit(1)
