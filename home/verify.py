"""Optional review capture: pip install playwright pillow; install Google Chrome."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from threading import Thread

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


def verify(browser, url):
    REVIEW.mkdir(exist_ok=True)
    for code, path in [("en", "/"), ("es", "/es/")]:
        for width in [320, 390, 768, 1440]:
            page = browser.new_page(viewport={"width": width, "height": 844 if width < 800 else 1000}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.goto(url + path)
            heading = page.locator("h1").inner_text()
            assert page.locator("html").get_attribute("lang") == code
            assert heading.startswith("Stop adapting to software." if code == "en" else "¿Adaptarte al software?")
            assert page.locator(".headlines h1 > span:visible").count() == 1
            assert page.locator(".headline-toggle").get_attribute("aria-label") == ("Play headlines" if code == "en" else "Reproducir titulares")
            assert page.locator(".platform-film video").get_attribute("src") is None
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            check_corners(page, ".cc-panel", 4)
            check_corners(page, ".space-stage, .product, .room-grid, .room-preview, .compare-card, .comparison li, .architect img, .space-card img, .platform-film, .cc-rail nav a", 4 * 96 / 72)
            check_corners(page, ".command-center, .login, .button, .cc-room a, .film-control, .switch button, .confirm-load, .rail-toggle", 5 * 96 / 72)
            assert page.locator("header").evaluate("el => getComputedStyle(el).borderBottomWidth === '0px'")
            assert page.locator(".mast nav").evaluate("el => getComputedStyle(el).borderTopWidth === '0px'")
            assert "Montemayor Trucking, LLC" in page.locator("#cc-heading").text_content()
            offer = page.locator(".hero-offer a").get_attribute("href")
            assert offer.startswith("mailto:ivan@ivanadiaz.com?subject=")
            assert ("free" if code == "en" else "gratuita") in offer
            assert page.locator(".architect img").get_attribute("src").endswith("peregrin3-p-copper.svg")
            assert page.locator("#reel").evaluate("v => v.paused")
            assert page.locator(".choose button").count() >= 2
            if width in [390, 1440]:
                size = "mobile" if width == 390 else "desktop"
                save_capture(page, f"{code}-{size}.webp")
                save_capture(page, f"{code}-{size}-full.webp", True)
            assert not page.locator(".fleet-demo").evaluate("d => d.open")
            page.locator(".fleet-demo > summary").click()
            assert page.locator(".fleet-meter i").count() == 24
            assert page.locator(".fleet-meter .occupied").count() == 18
            assert page.locator(".instrument [data-record]").count() == 4
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            for beat in range(4):
                page.locator(f'.instrument [data-record="{beat}"]').press("Enter")
                assert page.locator(f'.instrument [data-line="{beat}"]').get_attribute("aria-hidden") == "false"
            assert page.locator(".workflow-path.booked").count() == 0
            if width in [390, 1440]:
                frame = page.locator(".space-stage").screenshot(animations="disabled")
                Image.open(BytesIO(frame)).save(REVIEW / f"{code}-{size}-dashboard.webp", quality=90, method=5)
            assert page.locator(".cc-grid > section").count() == 4
            assert page.locator(".cc-room a").get_attribute("href") == page.locator(".login").get_attribute("href")
            assert page.locator(".fleet-table tbody tr").count() == 4
            assert page.locator(".fleet-table th").count() == 5
            assert page.locator(".workflow-path li").count() == 4
            if width < 640:
                assert page.locator(".fleet-table").evaluate("el => el.scrollWidth <= el.clientWidth + 1")
            assert page.locator(".workflow-path i").first.evaluate("el => getComputedStyle(el).animationName") == "none"
            for index in ["08", "12", "21", "17"]:
                page.locator(f'[data-truck="{index}"]').click()
                assert page.locator(f'[data-truck-view="{index}"]:visible').count() == 2
                assert page.locator('[data-truck][aria-pressed=true]').count() == 1
            for key in ["fleet", "room", "registry", "workflow", "overview"]:
                if width <= 740:
                    page.locator(".rail-toggle").click()
                link = page.locator(f'[data-pane="{key}"]')
                link.click()
                assert link.get_attribute("aria-current") == "true"
                assert page.locator(".cc-panel:visible").count() == (4 if key == "overview" else 1)
            page.locator('[data-truck="08"]').click()
            page.locator(".inspect-load").press("Enter")
            assert page.locator('.load-review').evaluate("d => d.open")
            assert page.locator('[data-truck="17"]').get_attribute("aria-pressed") == "true"
            assert page.locator(".workflow-path.booked").count() == 0
            for booked in [True, False]:
                page.locator(".confirm-load").click()
                state = "data-booked" if booked else "data-pending"
                pickup = page.locator("[data-pickup]")
                assert pickup.inner_text() == pickup.get_attribute(state)
                assert page.locator(".decision").inner_text() == (("Confirmed" if booked else "Review needed") if code == "en" else ("Confirmada" if booked else "Por revisar"))
            page.locator(".load-review summary").click()
            for selector, tone in [("#build", "carbon"), ("#industries", "mist"), ("body", "sand")]:
                page.locator(selector).evaluate("el => window.scrollTo(0, el === document.body ? 0 : scrollY + el.getBoundingClientRect().top - 12)")
                page.wait_for_function("tone => document.querySelector('header').dataset.tone === tone", arg=tone)
                assert page.locator("header").bounding_box()["y"] == 0
                assert page.locator("header").evaluate("el => getComputedStyle(el).backgroundColor.endsWith(', 0.95)') && getComputedStyle(el).opacity === '1'")
            caps = page.locator(".capabilities details")
            assert caps.count() == 7
            for cap in caps.all():
                cap.locator("summary").click()
                assert cap.locator("p").is_visible()
                key = cap.get_attribute("id").split("-")[1]
                page.wait_for_selector(f'[data-node="{key}"][aria-pressed="true"]')
            for node in page.locator("[data-node]").all():
                node.press("Enter")
                assert page.locator("#" + node.get_attribute("aria-controls")).evaluate("d => d.open")
                assert page.inner_text(".dispatch-example span") == node.get_attribute("data-example")
                assert page.locator(".signal").first.evaluate("p => getComputedStyle(p).animationName") == "none"
            for topic in page.locator(".project-pages summary").all()[1:]:
                topic.click()
                assert page.locator(".project-pages .entry:visible").count() == 1
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.locator(".myth-collection > summary").click()
            assert page.locator(".myths details").count() == 7
            for i in [1, 0]:
                page.locator(f'[data-compare="{i}"]').click()
                assert page.locator(f".view-{i}").is_visible()
            assert page.locator("#architect .button").get_attribute("href") == offer
            for selector in [".login", ".cc-room a", "#aerie .button"]:
                assert page.locator(selector).get_attribute("href") == "https://peregrin3-client-rooms.fly.dev/rooms/"
            assert page.locator(".promise h1 em:visible").evaluate("el => getComputedStyle(el).color") == page.locator("#aerie .button").evaluate("el => getComputedStyle(el).backgroundColor")
            assert [el.get_attribute("href") for el in page.locator(".product").all()] == [
                "https://peregrin3.com/" + product + "/" for product in ["nido", "jobswoop", "bid-flight"]]
            hrefs = [a.get_attribute("href") for a in page.locator(".space-card").all()]
            assert len(hrefs) == 3
            board = []
            for href in hrefs:
                page.goto(url + path + href)
                assert page.locator("html").get_attribute("lang") == code
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                assert page.locator(".login").get_attribute("href") == "https://peregrin3-client-rooms.fly.dev/rooms/"
                check_corners(page, ".detail-hero video", 4 * 96 / 72)
                check_corners(page, ".login, .button", 5 * 96 / 72)
                assert page.locator(".measure-grid article").count() == 3
                if width == 1440:
                    shot = Image.open(BytesIO(page.locator(".detail-hero").screenshot())).convert("RGB")
                    shot.thumbnail((900,440))
                    board.append(shot)
                if width == 390:
                    assert page.locator("video").evaluate("async v => {v.muted = true; await v.play(); v.pause(); return v.duration === 5}")
                    page.locator(".language").click()
                    assert page.locator("html").get_attribute("lang") != code
                    assert href.split("/")[1] in page.url
            if board:
                image = Image.new("RGB", (900,sum(f.height + 20 for f in board)), "#f3f0eb")
                y = 0
                for frame in board:
                    image.paste(frame, (0,y))
                    y += frame.height + 20
                image.save(REVIEW / f"{code}-stories.webp",quality=88)
            page.goto(url + path + "#case-4")
            assert page.locator("#case-4").is_visible()
            assert not errors, errors
            page.close()

    page = browser.new_page(viewport={"width":1440,"height":1000})
    page.goto(url)
    heading = page.locator("h1").inner_text()
    page.wait_for_function("initial => document.querySelector('h1').innerText !== initial", arg=heading)
    page.locator(".headline-toggle").click()
    heading = page.locator("h1").inner_text()
    page.wait_for_function("document.querySelector('#reel').currentTime > 0.1")
    page.locator(".fleet-demo > summary").click()
    page.locator(".workflow-path").scroll_into_view_if_needed()
    page.wait_for_selector(".workflow-path.played")
    page.locator(".handoff-demo summary").click()
    page.locator(".platform-film").scroll_into_view_if_needed()
    page.wait_for_function("document.querySelector('.platform-film video').currentTime > 0.1")
    page.locator(".film-control").click()
    assert page.locator(".platform-film video").evaluate("v => v.paused")
    page.locator(".film-control").click()
    page.wait_for_function("document.querySelector('.platform-film video').ended")
    assert page.locator("h1").inner_text() == heading
    assert page.locator("[data-beat]").last.is_visible()
    page.locator(".film-control").click()
    page.wait_for_function("document.querySelector('.platform-film video').currentTime > 0.1 && !document.querySelector('.platform-film video').ended")
    page.close()
    page = browser.new_page(java_script_enabled=False)
    page.goto(url)
    page.locator(".fleet-demo > summary").click()
    assert page.locator(".row-label:visible").count() == 4
    assert page.locator("[data-truck-view]:visible").count() == 2
    page.locator(".capabilities summary").first.click()
    assert page.locator(".capabilities p").first.is_visible()
    assert all(v.is_visible() for v in page.locator(".comparison").all())
    page.locator(".space-card").first.click()
    assert page.locator("video[controls]").is_visible()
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
