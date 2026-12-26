"""Exercise the actual select popovers, including collision handling and keyboard focus."""
from pathlib import Path
import os
from playwright.sync_api import expect, sync_playwright

base = os.getenv("BFSU_URL", "http://127.0.0.1:4186")
axe = Path(os.environ["AXE_PATH"]).read_text(encoding="utf8") if os.getenv("AXE_PATH") else None
with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height, theme in [(1280, 768, "light"), (360, 680, "dark"), (820, 540, "light")]:
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 900,
                                color_scheme=theme, reduced_motion="reduce")
        page.add_init_script("sessionStorage.setItem('bfsu-notice-seen','1')")
        page.add_init_script(f"localStorage.setItem('bfsu-theme','{theme}')")
        for route, count in [("/news", 4), ("/events", 4), ("/resources", 3)]:
            page.goto(base + route)
            controls = page.get_by_role("combobox")
            controls.nth(count - 1).wait_for()
            assert controls.count() == count, (route, controls.count())
            if axe:
                page.add_script_tag(content=axe)
            for i, trigger in enumerate(controls.all()):
                trigger.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
                trigger.focus()
                page.keyboard.press("ArrowDown")
                menu = page.get_by_role("listbox")
                menu.wait_for()
                page.wait_for_timeout(140)
                box = menu.bounding_box()
                assert box["x"] >= 0 and box["x"] + box["width"] <= width + 1, box
                assert box["y"] >= 0 and box["y"] + box["height"] <= height + 1, box
                if axe and i == 0:
                    errors = page.evaluate("""axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})
                        .then(r=>r.violations.map(v=>[v.id,v.nodes[0].target]))""")
                    assert not errors, (route, errors)
                page.keyboard.press("End")
                assert page.get_by_role("option").last.evaluate("e=>e===document.activeElement")
                page.keyboard.press("Escape")
                menu.wait_for(state="hidden")
                # The portal closes before the focus scope restores the trigger.
                expect(trigger).to_be_focused(timeout=1000)
            trigger = controls.first
            trigger.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
            if width < 900:
                trigger.tap()
            else:
                trigger.click()
            menu.wait_for()
            page.mouse.click(2, 2)
            menu.wait_for(state="hidden")
            print("PASS", width, route, count, "filters")
        page.close()
    browser.close()
