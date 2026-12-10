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


def verify(browser, url):
    REVIEW.mkdir(exist_ok=True)
    for code, path in [("en", "/"), ("es", "/es/")]:
        for width in [320, 390, 768, 1440]:
            height = 844 if width < 800 else 1000
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.goto(url + path)
            assert page.locator("html").get_attribute("lang") == code
            assert len(page.locator(".slide").all()) == 5
            assert page.locator("main h1").count() == 1
            assert page.locator(".slide").first.locator("h2").is_visible()
            assert page.locator("[data-pause]").is_hidden()
            assert page.locator(".hero video").get_attribute("src") is None
            if width in [390, 1440]:
                page.emulate_media(reduced_motion="no-preference")
                page.locator(".hero-copy").first.hover()
                page.wait_for_function("document.querySelector('.hero video').currentTime > 0")
                page.locator(".hero video").evaluate("""async video => {
                    video.pause();
                    await new Promise(resolve => {
                        video.addEventListener('seeked', resolve, { once: true });
                        video.currentTime = 0.7;
                    });
                }""")
                size = "mobile" if width == 390 else "desktop"
                save_capture(page, f"{code}-{size}.webp")
                save_capture(page, f"{code}-{size}-full.webp", True)
                page.emulate_media(reduced_motion="reduce")
            frames = []
            for i in range(5):
                page.locator(f'[data-go="{i}"]').click()
                assert page.locator(".slide").nth(i).is_visible()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                if width == 1440:
                    capture = page.locator(".slide").nth(i).screenshot(animations="disabled")
                    frame = Image.open(BytesIO(capture)).convert("RGB")
                    frame.thumbnail((900, 400))
                    frames.append(frame)
            if frames:
                board = Image.new("RGB", (max(f.width for f in frames), sum(f.height + 24 for f in frames)), "#23272b")
                y = 12
                for frame in frames:
                    board.paste(frame, (0, y))
                    y += frame.height + 24
                board.save(REVIEW / f"{code}-stories.webp", quality=86)
            page.locator("[data-next]").click()
            assert page.locator(".slide").first.is_visible()
            page.locator("[data-prev]").click()
            assert page.locator(".slide").last.is_visible()
            for link in page.locator(".audience-links a").all():
                target = link.get_attribute("href")
                link.click()
                assert page.locator(target).is_visible()
                if target == "#case-0":
                    page.locator(".case-film summary").click()
                    assert page.locator(".case-film video").is_visible()
                    page.locator(".case-film summary").click()
            for i in range(7):
                page.locator(f'[data-case="{i}"]').click()
                assert page.locator(f"#case-{i}").is_visible()
            for i in [1, 0]:
                page.locator(f'[data-compare="{i}"]').click()
                assert page.locator(f".view-{i}").is_visible()
            for summary in page.locator(".myths summary").all():
                summary.click()
                assert summary.locator("..").get_attribute("open") is not None
            assert page.locator(".mast .login").get_attribute("href") == "https://peregrin3.com/private/login.html"
            assert [el.get_attribute("href") for el in page.locator(".product").all()] == [
                "https://peregrin3.com/" + product + "/" for product in ["nido", "jobswoop", "bid-flight"]]
            page.locator(".language").click()
            assert page.locator("html").get_attribute("lang") != code
            assert not errors, errors
            page.close()
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto(url)
    page.wait_for_function("document.querySelector('video').currentTime > 0")
    page.mouse.move(1, 1)
    page.locator("[data-pause]").click()
    page.mouse.move(1, 1)
    page.wait_for_timeout(5250)
    assert page.locator(".slide").first.is_visible()
    assert page.locator(".hero video").evaluate("v => v.paused")
    page.locator("[data-pause]").click()
    page.mouse.move(1, 1)
    page.wait_for_timeout(3000)
    assert page.locator(".slide").first.is_visible()
    page.locator(".slide").nth(1).wait_for(state="visible", timeout=2600)
    assert page.locator(".hero video").evaluate("v => v.paused")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_timeout(5250)
    assert page.locator(".slide").nth(1).is_visible()
    page.locator("[data-next-question]").click()
    assert page.locator(".slide").nth(2).is_visible()
    page.close()
    page = browser.new_page(java_script_enabled=False)
    page.goto(url)
    assert all(p.is_visible() for p in page.locator(".slide, .case-panel, .comparison").all())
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
