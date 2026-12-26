"""Run with BFSU_URL set to a local production preview. Emit JSON records."""
import json
import os
from playwright.sync_api import sync_playwright

BASE = os.getenv('BFSU_URL', 'http://127.0.0.1:4193')
DATES = {
    'rain': '01-21', 'christmas': '12-24', 'valentines': '02-14', 'new-year': '04-14',
    'vesak': '05-18', 'poson': '06-16', 'halloween': '10-31',
}

# Count only the hero, not hidden buffers, card reveals or footer work.
COUNTERS = """
sessionStorage.setItem('bfsu-welcome-shown','1');
window.draws = 0;
for (const [engine, key] of [[WebGL2RenderingContext,'drawArrays'], [CanvasRenderingContext2D,'clearRect']]) {
    const draw = engine.prototype[key];
    engine.prototype[key] = function(...args) {
        if (this.canvas.closest('.window')) draws++;
        return draw.apply(this,args);
    };
}
"""

SAMPLE = """async () => {
    let first = performance.now(), last = 0, frames = [], n = draws;
    await new Promise(resolve => requestAnimationFrame(function loop(t) {
        if (last) frames.push(t-last);
        last = t;
        if (t-first >= 3500) resolve();
        else requestAnimationFrame(loop);
    }));
    frames.sort((a,b) => a-b);
    const missed = frames.reduce((n,dt) => n+Math.max(0,Math.round(dt*.06)-1),0);
    const kb = performance.getEntries()
        .filter(e => ['navigation','resource'].includes(e.entryType))
        .reduce((n,e) => n+e.encodedBodySize,0)/1000;
    return {
        kb: +kb.toFixed(1),
        fps: +((draws-n)*1000/(last-first)).toFixed(1),
        median: +frames[Math.floor(frames.length*.5)].toFixed(1),
        p95: +frames[Math.floor(frames.length*.95)].toFixed(1),
        missed, total: frames.length+missed,
        long: frames.filter(dt => dt>50.1).length
    };
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    for small in [False, True]:
        viewport = {'width': 390, 'height': 844} if small else {'width': 1366, 'height': 850}
        for name, month in DATES.items():
            if name not in os.getenv('BFSU_SEASONS', ' '.join(DATES)).split():
                continue
            page = browser.new_page(viewport=viewport, has_touch=small, is_mobile=small)
            page.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
            # Override only the calendar constructor. Playwright's simulated
            # clock would also replace performance timing and animation frames.
            page.add_init_script("""
                const RealDate = Date;
                const instant = RealDate.parse('2027-%sT12:00Z');
                window.Date = class extends RealDate {
                    constructor(...args) { super(...(args.length ? args : [instant])); }
                };
            """ % month)
            page.add_init_script(COUNTERS)
            page.goto(BASE)
            page.locator('.campus').evaluate('e => e.decode()')
            page.wait_for_timeout(1850)
            assert page.locator('[data-season]').get_attribute('data-season') == name
            result = page.evaluate(SAMPLE)
            result.update(device='mobile' if small else 'desktop', season=name)
            print(json.dumps(result), flush=True)
            page.close()
    browser.close()
