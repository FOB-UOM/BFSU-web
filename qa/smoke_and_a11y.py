from playwright.sync_api import sync_playwright
import os

AXE_PATH = 'node_modules/axe-core/axe.min.js'
AXE = open(AXE_PATH, encoding='utf-8').read() if os.path.exists(AXE_PATH) else None
os.makedirs('qa/shots', exist_ok=True)

routes = [
    '/', '/academics', '/academics/ds', '/academics/im', '/academics/mot',
    '/societies', '/news', '/news/colours-award-winners-2025',
    '/news/prof-gayithri-kuruppu-appointed-4th-dean', '/events',
    '/events/sobha-26', '/events/capital-market-video-series-2026',
    '/events/hanthana-trip-batch-24', '/careers', '/resources',
    '/10-years', '/about', '/contact', '/nope',
]

res = {}
issues = []

with sync_playwright() as p:
    b = p.chromium.launch()
    for theme in ['light', 'dark']:
        for name, vp in [('desk', {'width': 1366, 'height': 850}), ('mob', {'width': 390, 'height': 844})]:
            ctx = b.new_context(viewport=vp, color_scheme=theme)
            pg = ctx.new_page()
            errs = []
            pg.on('console', lambda m: errs.append(m.text) if m.type in ('error', 'warning') else None)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            for r in routes:
                pg.goto('http://localhost:4174' + r)
                pg.wait_for_timeout(350)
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
                if (theme == 'light' and name == 'desk') or (theme == 'dark' and name == 'mob'):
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
                        pg.evaluate(AXE)
                        v = pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']}).then(r=>r.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes[0].target.join(' ')]))")
                        for x in v:
                            res.setdefault((theme, name, r), []).extend([x])
                if r in ('/', '/careers', '/academics/ds', '/societies', '/contact', '/about'):
                    pg.screenshot(
                        path=f'qa/shots/{theme}-{name}-{r.strip("/").replace("/", "_") or "home"}.png',
                        full_page=(name == 'mob' and r == '/'),
                    )
            ctx.close()
    b.close()

for k, v in res.items():
    print('AXE', k, v)
print(f'done; routes={len(routes)*4}, issues={len(issues)}, axe_pages_with_violations={len(res)}, axe_enabled={bool(AXE)}')
if issues or res:
    raise SystemExit(1)
