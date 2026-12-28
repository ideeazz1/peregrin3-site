"""Optional review capture: pip install playwright pillow; install Google Chrome."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from threading import Thread
from urllib.parse import parse_qs, urlsplit

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
REVIEW = ROOT / "home" / "review"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def save_capture(page, path, full=False):
    # Trigger lazy loading before a full-page capture.
    page.locator("img").evaluate_all("imgs => imgs.forEach(img => img.loading = 'eager')")
    page.evaluate("Promise.all([...document.images].map(img => img.decode()))")
    page.evaluate("document.fonts.ready")
    image = Image.open(BytesIO(page.screenshot(full_page=full, animations="disabled")))
    image.save(REVIEW / path, quality=85, method=5)


def check_corners(page, selectors, expected_px):
    elements = page.locator(selectors)
    assert elements.count(), selectors
    corners = elements.evaluate_all("""els => els.flatMap(el => {
        const style = getComputedStyle(el);
        return [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomLeftRadius, style.borderBottomRightRadius];
    })""")
    assert all(value.endswith("px") and abs(float(value[:-2]) - expected_px) < .01 for value in corners), (selectors, set(corners))


HEADINGS = {"en": "Your business, made intelligent.", "es": "Tu negocio, ahora inteligente."}
SLUGS = ["transportation", "accounting-tax", "builders-contractors"]


def check_header(page, code, width):
    assert page.locator("html").get_attribute("lang") == code
    assert " ".join(page.locator(".hero h1").inner_text().split()) == HEADINGS[code]
    for target in ("#how", "#try", "#offer"):
        assert page.locator(f'header nav a[href="{target}"]').count() == 1
        assert page.locator(target).is_visible()
    assert page.locator(".login").get_attribute("href") == "https://peregrin3-client-rooms.fly.dev/rooms/"
    page.evaluate("document.fonts.ready")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth && innerWidth === " + str(width))


def check_films(page):
    films = page.locator("#film video")
    assert films.count() == 8
    for video, name in zip(films.all(), ("launch-reel", "ten-years", "sample-customer-scout", "sample-insurance", "sample-restoration", "sample-kitchen", "sample-electrical", "sample-tax")):
        # The samples use preload=none. Decode a frame, not just the poster.
        src = video.evaluate("""async v => {
            v.muted = true;
            await v.play();
            v.pause();
            if (v.error || !v.videoWidth || !(v.duration > 0)) throw Error(v.currentSrc);
            return new URL(v.currentSrc).pathname;
        }""")
        assert src == (f"/social/{name}.mp4" if name == "ten-years" else f"/home/v2/{name}.mp4"), src
    sound = page.locator(".sound")
    assert sound.inner_text() in ("Sound on", "Activar sonido")
    assert sound.get_attribute("aria-pressed") == "false"
    for pressed in (True, False):
        sound.click()
        assert sound.get_attribute("aria-pressed") == str(pressed).lower()
        assert films.first.evaluate("v => v.muted") != pressed


def check_console(page, code, url):
    tabs = page.get_by_role("tab")
    assert tabs.count() == 3
    tabs.first.focus()
    for index, key in [(1, "ArrowRight"), (0, "ArrowLeft"), (2, "ArrowLeft"), (0, "ArrowRight")]:
        page.keyboard.press(key)
        tab = tabs.nth(index)
        assert tab.evaluate("t => t === document.activeElement && t.ariaSelected === 'true'")
        assert page.get_by_role("tabpanel").get_attribute("id") == tab.get_attribute("aria-controls")

    for tab, slug in zip(tabs.all(), SLUGS):
        tab.click()
        panel = page.get_by_role("tabpanel")
        assert panel.get_attribute("id") == tab.get_attribute("aria-controls")
        panel.get_by_role("button", name="Ask" if code == "en" else "Preguntar").click()
        assert panel.locator(".rows li").count() == 3
        label = "Suggested next step" if code == "en" else "Siguiente paso sugerido"
        assert panel.locator(".next small").text_content() == label
        page.wait_for_function("""() => {
            const results = document.querySelectorAll('.case:not([hidden]) :is(.rows li,.next)');
            return results.length === 4 && [...results].every(el =>
                el.checkVisibility({opacityProperty:true}) && getComputedStyle(el).opacity === '1');
        }""")
        example = panel.locator(".more")
        language_path = "/es" if code == "es" else ""
        assert example.evaluate("a => a.href") == f"{url}{language_path}/spaces/{slug}/index.html"
        assert page.evaluate("document.documentElement.scrollWidth === innerWidth")


def intercept_booking(route):
    # Scope a fake location to the original script so mailto never reaches the OS.
    script = (ROOT / "home/v2/v2.js").read_text(encoding="utf-8")
    route.fulfill(content_type="application/javascript",
                  body="(location => {\n" + script + "\n})(window.bookingLocation = {});")


def check_booking(page, code):
    form = page.locator(".book")
    values = {"name": "Test", "business": "Illustrative example", "task": "Review A & B + café"}
    for name, value in values.items():
        field = form.locator(f'[name="{name}"]')
        assert field.evaluate("el => el.required && el.validity.valueMissing")
        field.fill(value)
    assert form.evaluate("f => f.checkValidity()")
    form.locator("button[type=submit]").click()
    mail = urlsplit(page.evaluate("window.bookingLocation.href"))
    assert (mail.scheme, mail.path) == ("mailto", "ivan@ivanadiaz.com")
    params = parse_qs(mail.query)
    assert params["subject"] == ["Book 15 minutes with Ivan" if code == "en" else "Agendar 15 minutos con Ivan"]
    assert all(value in params["body"][0] for value in values.values())


def check_text(page):
    # Playwright's :visible alone considers fully transparent text visible.
    hidden = page.locator("main *").evaluate_all("""els => els.filter(el =>
        [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim())
        && !el.matches('.sound[hidden]')
        && !(document.documentElement.classList.contains('js') && el.closest('.case[hidden],.hero-foot span:last-child'))
        && !el.checkVisibility({opacityProperty:true, visibilityProperty:true})
    ).map(el => el.textContent.trim())""")
    assert not hidden, hidden


def check_palette(page):
    # The three films share a light surface with their own tint in both scroll directions.
    for selector, tone in [("#film", "light"), ("#samples", "samples"), ("#sample-kitchen", "samples"),
                           ("#how", "light"), ("#sample-kitchen", "samples"), ("#try", "rose")]:
        page.locator(selector).evaluate("el => el.scrollIntoView({behavior:'instant'})")
        page.wait_for_function("""tone => {
            const body = document.body;
            const mast = document.querySelector('.mast');
            const tint = getComputedStyle(body, '::before');
            const rose = getComputedStyle(body, '::after');
            return body.dataset.surface === tone &&
                getComputedStyle(body).getPropertyValue('--daylight').trim() === (tone === 'dark' ? '0' : '1') &&
                tint.opacity === (tone === 'samples' ? '1' : '0') &&
                tint.opacity === getComputedStyle(mast, '::before').opacity &&
                rose.opacity === (tone === 'rose' ? '1' : '0') &&
                rose.opacity === getComputedStyle(mast, '::after').opacity &&
                getComputedStyle(body).backgroundColor === getComputedStyle(mast).backgroundColor;
        }""", arg=tone)
        assert page.locator(".how").evaluate("el => getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)'")
    page.evaluate("scrollTo({top:0, behavior:'instant'})")


def check_still(page, code, width):
    assert page.evaluate("getComputedStyle(document.body).transitionDuration === '0s'")
    page.wait_for_selector(".answer.show")
    page.wait_for_selector(".case.shown")
    assert page.locator(".sig.done .p-line").evaluate("line => parseFloat(line.style.strokeDashoffset) === 0")
    assert page.evaluate("getComputedStyle(document.documentElement).scrollBehavior === 'auto'")
    assert page.locator(".step.in").count() == 3
    assert page.locator(".typed").evaluate("el => el.textContent === el.dataset.text")
    assert page.locator(".phone video").first.evaluate("v => v.paused && v.controls")
    check_text(page)
    if width in (390, 1440):
        size = "mobile" if width == 390 else "desktop"
        page.evaluate("scrollTo({top:0, behavior:'instant'})")
        save_capture(page, f"{code}-{size}.webp")
        save_capture(page, f"{code}-{size}-full.webp", True)


def verify(browser, url):
    REVIEW.mkdir(exist_ok=True)
    for code, path in [("en", "/"), ("es", "/es/")]:
        for width in [320, 390, 768, 1440]:
            print(f"Checking {code} at {width}px", flush=True)
            viewport = {"width": width, "height": 844 if width < 800 else 1000}
            errors = []
            for mode in ("normal", "static", "reduce"):
                page = browser.new_page(viewport=viewport, java_script_enabled=mode != "static",
                                        reduced_motion="reduce" if mode == "reduce" else "no-preference")
                page.on("pageerror", lambda err: errors.append(str(err)))
                page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
                if mode == "normal":
                    page.route("**/home/v2/v2.js*", intercept_booking)
                page.goto(url + path)
                check_header(page, code, width)
                if mode == "normal":
                    check_palette(page)
                    check_films(page)
                    check_console(page, code, url)
                    check_booking(page, code)
                    other = "es" if code == "en" else "en"
                    for selector in ("header .lang", "footer [lang]"):
                        page.locator(selector).click()
                        check_header(page, other, width)
                        page.go_back()
                elif mode == "static":
                    check_text(page)
                    assert page.locator(".case:visible").count() == 3
                    assert page.locator("#film video[controls]").count() == 9
                    assert page.locator(".sound").is_hidden()
                    form = page.locator(".book")
                    action = urlsplit(form.get_attribute("action"))
                    assert (action.scheme, action.path) == ("mailto", "ivan@ivanadiaz.com")
                    assert form.get_attribute("method") == "post"
                    assert form.get_attribute("enctype") == "text/plain"
                else:
                    check_still(page, code, width)
                assert not errors, (code, width, mode, errors)
                if mode != "reduce":
                    page.close()

            # Exercise the three Space pages in each language independently.
            hrefs = [f"spaces/{slug}/index.html" for slug in SLUGS]
            board = []
            for href in hrefs:
                page.goto(url + path + href)
                assert page.locator("html").get_attribute("lang") == code
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                assert page.locator(".login").get_attribute("href") == "https://peregrin3-client-rooms.fly.dev/rooms/"
                assert page.locator(".measure-grid article").count() == 3
                assert page.locator(".flow").count() == 5
                assert page.locator(".app tbody tr").count() == 5
                assert page.locator(".app-side .next").count() == 1
                if width == 1440:
                    shot = Image.open(BytesIO(page.locator(".sp-hero").screenshot())).convert("RGB")
                    shot.thumbnail((900,440))
                    board.append(shot)
                if width == 390:
                    assert page.locator("video").evaluate("async v => {v.muted = true; await v.play(); v.pause(); return Math.abs(v.duration - 21.2) < 0.2}")
                    page.locator(".mast .lang").click()
                    assert page.locator("html").get_attribute("lang") != code
                    assert href.split("/")[1] in page.url
            if board:
                image = Image.new("RGB", (900,sum(f.height + 20 for f in board)), "#f3f0eb")
                y = 0
                for frame in board:
                    image.paste(frame, (0,y))
                    y += frame.height + 20
                image.save(REVIEW / f"{code}-stories.webp",quality=88)
            assert not errors, errors
            page.close()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel="chrome")
            verify(browser, f"http://127.0.0.1:{server.server_port}")
            browser.close()
        print("Both languages passed desktop, mobile, navigation and motion checks.")
    finally:
        server.shutdown()
