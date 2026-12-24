"""Browser smoke test for every interactive element on the built site.

Usage: npm run build && npx serve out -l 4173 &  python3 scripts/e2e_smoke.py [base_url]
Needs Playwright for Python and its browsers. Network calls to FormSubmit are
intercepted, so the test never sends a real message.
"""
import re, sys
from playwright.sync_api import expect, sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173").rstrip("/")
failures, passed = [], 0

def check(name, fn):
    global passed
    try:
        fn()
        passed += 1
        print(f"PASS {name}")
    except Exception as e:  # noqa: BLE001 - report every failure, keep going
        failures.append(name)
        print(f"FAIL {name}: {str(e).splitlines()[0]}")

with sync_playwright() as p:
    browser = p.chromium.launch()

    def page(width=1280, height=900):
        ctx = browser.new_context(viewport={"width": width, "height": height}, permissions=["clipboard-read", "clipboard-write"])
        pg = ctx.new_page()
        pg.goto(BASE + "/", wait_until="networkidle")
        return pg

    def logo_returns_home():
        pg = page(); pg.goto(BASE + "/work/"); pg.get_by_role("link", name=re.compile("Anurag Singh")).first.click()
        expect(pg).to_have_url(re.compile(r"/$"))

    def nav_links_scroll():
        pg = page()
        for label, section in [("Work", "work"), ("Skills", "skills"), ("How I lead", "lead"), ("Launches", "launches"), ("About", "about")]:
            pg.locator("header nav[aria-label='Sections']").get_by_role("link", name=label).click()
            pg.wait_for_function(f"location.hash === '#{section}'")
            expect(pg.locator(f"#{section}")).to_be_in_viewport()
        pg.locator("header nav[aria-label='Sections']").get_by_role("link", name="Experience").click()
        pg.wait_for_url("**/experience/")
        expect(pg.get_by_role("heading", level=1)).to_be_visible()

    def mobile_menu():
        pg = page(375, 800)
        btn = pg.get_by_role("button", name="Menu")
        expect(btn).to_have_attribute("aria-expanded", "false")
        btn.click()
        expect(pg.get_by_role("button", name="Close")).to_have_attribute("aria-expanded", "true")
        pg.keyboard.press("Escape")
        expect(pg.get_by_role("button", name="Menu")).to_be_focused()
        pg.get_by_role("button", name="Menu").click()
        pg.locator("#mobile-nav").get_by_role("link", name="Experience").click()
        expect(pg.locator("#mobile-nav")).to_have_count(0)
        pg.wait_for_url("**/experience/")

    def hero_ctas():
        pg = page()
        pg.get_by_role("link", name="Get in touch").first.click()
        pg.wait_for_function("location.hash === '#contact'")
        pg.goto(BASE + "/"); pg.get_by_role("link", name="Selected work").click()
        pg.wait_for_function("location.hash === '#work'")

    def copy_email():
        pg = page(); pg.locator("#contact").scroll_into_view_if_needed()
        pg.get_by_role("button", name="Copy email").click()
        expect(pg.get_by_role("button", name="Copied")).to_be_visible()
        assert "@" in pg.evaluate("navigator.clipboard.readText()")

    def contact_links():
        pg = page()
        mail = pg.locator("#contact a[href^='mailto:']").first.get_attribute("href")
        assert mail and "@" in mail
        for text in ["LinkedIn", "GitHub", "WhatsApp"]:
            a = pg.locator("#contact").get_by_role("link", name=text)
            expect(a).to_have_attribute("rel", re.compile("noreferrer"))
            expect(a).to_have_attribute("target", "_blank")

    def case_card_opens_case_page():
        pg = page(); pg.locator("#work article a").first.click()
        expect(pg).to_have_url(re.compile(r"/work/[a-z0-9-]+/$")); expect(pg.locator("h1")).to_be_visible()

    def skip_link():
        pg = page(); pg.keyboard.press("Tab")
        expect(pg.get_by_role("link", name="Skip to content")).to_be_focused()
        pg.keyboard.press("Enter"); pg.wait_for_function("location.hash === '#main'")

    def faq_toggles():
        pg = page(); d = pg.locator("#about details").first; d.locator("summary").click()
        assert d.evaluate("e => e.open")

    def hire_form_validation_and_failure_path():
        pg = page(); pg.goto(BASE + "/work-with-me/#brief", wait_until="networkidle")
        pg.route("https://formsubmit.co/**", lambda r: r.abort())
        pg.get_by_role("button", name="Send project brief").click()
        assert pg.evaluate("document.querySelector('form').checkValidity()") is False
        pg.fill("input[name=name]", "Test Recruiter"); pg.fill("input[name=email]", "test@example.com")
        pg.fill("textarea[name=message]", "Smoke test brief.")
        pg.get_by_role("button", name="Send project brief").click()
        expect(pg.locator("[role=alert]").filter(has_text="couldn't send")).to_be_visible()
        expect(pg.get_by_role("link", name="Send on WhatsApp")).to_be_visible()

    def custom_select_keyboard():
        pg = page(); pg.goto(BASE + "/work-with-me/#brief", wait_until="networkidle")
        trigger = pg.locator("button[aria-haspopup=listbox]").first; before = trigger.inner_text(); trigger.focus(); pg.keyboard.press("ArrowDown"); pg.keyboard.press("Enter")
        expect(pg.locator("[role=listbox]")).to_have_count(0); assert trigger.inner_text() != before

    def not_found():
        pg = page(); resp = pg.goto(BASE + "/does-not-exist/")
        assert resp.status == 404; expect(pg.get_by_role("link", name="Back to the portfolio")).to_be_visible()

    def reduced_motion_has_no_animation():
        ctx = browser.new_context(reduced_motion="reduce"); pg = ctx.new_page(); pg.goto(BASE + "/", wait_until="networkidle")
        assert pg.evaluate("[...document.getAnimations()].filter(a => a.playState === 'running').length") == 0

    for name, fn in list(locals().items()):
        if callable(fn) and name not in ("page", "check", "expect") and fn.__module__ == "__main__" and name[0].islower() and name not in ("sync_playwright",):
            if fn.__code__.co_argcount == 0:
                check(name, fn)
    browser.close()

print(f"\n{passed} passed, {len(failures)} failed")
sys.exit(1 if failures else 0)
