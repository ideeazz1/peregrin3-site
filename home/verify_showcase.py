"""Smoke-test both story players and local examples in an actual Chrome browser."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

def check(browser, url, lang, width):
    page=browser.new_page(viewport={"width":width,"height":900}, reduced_motion='reduce')
    page.set_default_timeout(15000)
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    # SimpleHTTPRequestHandler lacks the byte-range support of the production CDN.
    def media(route):
        path=Path(__file__).resolve().parent/'assets'/route.request.url.rsplit('/',1)[1]
        data=path.read_bytes()
        r=route.request.headers.get('range')
        if r:
            start=int(r.split('=')[1].split('-')[0])
            route.fulfill(status=206, body=data[start:],content_type='video/mp4',
                          headers={'Accept-Ranges':'bytes','Content-Range':f'bytes {start}-{len(data)-1}/{len(data)}'})
        else:
            route.fulfill(body=data,content_type='video/mp4')
    page.route('**/assets/*.mp4',media)
    page.goto(url+('/es/' if lang=='es' else '/'))
    def action(a):
        page.locator(f'[data-act="{a}"]').click()
    def screen():
        assert page.evaluate('document.body.scrollWidth<=innerWidth')
        assert not errors, errors
    page.locator('#reel').scroll_into_view_if_needed()
    page.wait_for_function("document.querySelector('#reel').readyState>=1")
    assert page.locator('#reel').evaluate("v=>v.paused")
    assert page.locator('img[src*="ivan.webp"]').count()==0
    assert page.locator('.choose img[src*="tierra-"]').count()==3
    assert page.locator('.choose img[src$="cpa-folder.webp"]').count()==1
    assert [int(c.get_attribute('data-time')) for c in page.locator('[data-time]').all()]==[0,7,10,22]
    assert page.locator('.choose').evaluate("el=>el.scrollWidth<=el.clientWidth+1")
    for tab in page.locator('[data-story]').all():
        tab.click()
        page.wait_for_function("document.querySelector('#reel').readyState>=1")
        info=page.locator('#reel').evaluate('v=>[v.videoWidth,v.videoHeight,v.duration,v.currentSrc]')
        cpa='-cpa' in info[3]
        length=40 if cpa else 28
        assert info[:3]==([800,1000,length] if width<=720 else [1280,664,length]),info
        marks=[int(c.get_attribute('data-time')) for c in page.locator('[data-time]').all()]
        assert marks==([0,11,22,33] if cpa else [0,7,10,22])
        if cpa:
            assert page.locator('.playbar').evaluate("el=>el.scrollWidth<=el.clientWidth+1")
            assert page.locator('#endLink').is_hidden()
            assert '1099-INT' in page.text_content('#transcript')
            page.locator('#reel').evaluate('v=>v.currentTime=27')
            page.wait_for_function("!document.querySelector('#reel').seeking")
            assert page.locator('#endLink').is_hidden()
        assert '/'+lang+'-' in info[3]
        assert info[3]==page.locator('#download').evaluate('el=>el.href')
        for c,still in zip(page.locator('[data-time]').all(), [4.4,15.2,31.8,35.5] if cpa else [6.4,8.25,21,22.9]):
            c.click()
            page.wait_for_function("!document.querySelector('#reel').seeking")
            assert abs(page.locator('#reel').evaluate('v=>v.currentTime')-still)<.02
            assert c.get_attribute('aria-current')=='step'
            screen()
        assert page.locator('#endLink').is_visible()
        if cpa:
            page.locator('#reel').evaluate('v=>v.currentTime=v.duration-.1')
            page.wait_for_function("!document.querySelector('#reel').seeking")
            page.locator('#endLink').wait_for(state='hidden')
        page.locator('.try').click()
        if 'dealer' in info[3]:
            assert page.locator('.listings img').get_attribute('src').endswith('tierra-pickup.webp')
            action('sold')
            assert page.locator('.listings .vehicle').count()==0
            assert page.locator('.inventory-board b').all_text_contents()[:2]==['0','0']
            action('1');action('lookup');action('2')
            page.fill('[data-key=price]', '33000');action('publish')
            assert '$33,000' in page.inner_text('#screen')
            assert page.locator('.inventory-board b').all_text_contents()[:2]==['1','1']
            action('3');action('apply');action('4');action('credit');action('submit')
        elif 'auction' in info[3]:
            def phase(n):
                assert page.locator('.arrival').get_attribute('data-phase')==str(n)
                screen()
            def channel(name):
                page.locator(f'[data-channel="{name}"]').click()
            phase(0)
            page.locator('[data-step="5"]').click()
            assert page.locator('[data-act="promote"]').count()==0
            action('0');action('scan-vin');phase(1)
            assert all(item in page.inner_text('#screen') for item in ['2023','Honda','Civic','C-231'])
            action('arrive');phase(2)
            assert 'Luis' in page.inner_text('.arrival-alert')
            assert page.locator('.listings').count()==0
            action('detail');phase(3)
            assert 'Maya' in page.inner_text('.arrival-alert')
            assert page.locator('.listings').count()==0
            action('attach-photos');phase(4)
            assert '$21,900' in page.inner_text('.listings')
            action('4')
            assert page.locator('[data-act="promote"]').count()==0
            channel('Instagram');channel('Facebook')
            assert page.locator('[data-channel][aria-pressed=true]').count()==2
            action('promote');phase(5)
            assert all(item in page.inner_text('.ok') for item in ['Instagram','Facebook'])
            action('another');channel('Facebook');channel('Google Ads')
            assert page.locator('[data-channel][aria-pressed=true]').count()==1
            assert page.locator('.search-ad').is_visible()
            action('promote');phase(5)
            assert 'Google Ads' in page.inner_text('.ok')
            page.locator('[data-story="0"]').click();tab.click()
            phase(5)
            page.locator('#reset').click();phase(0)
            assert page.locator('.listings').count()==0
            continue
        elif cpa:
            page.locator('[data-step="5"]').click()
            assert page.locator('[data-act="opt-in"]').count()==0
            action('0');action('collect')
            assert '1099-INT' in page.inner_text('#screen')
            assert 'ana@example.com' in page.inner_text('.case-file')
            action('review-file')
            assert page.locator('[data-act="acknowledge"]').count()==0
            action('export-file')
            assert page.locator('.case-invoice').count()==0
            action('acknowledge')
            assert '$245' in page.inner_text('.case-invoice')
            action('4');action('loan-info');action('5')
            page.check('[data-check="books"]');action('opt-in')
            assert page.locator('.case-months button').count()==4
            assert page.locator('.case-invoice strong').count()==1
            assert 'Notar' not in page.inner_text('.case-invoice')
            april=page.inner_text('.case-invoice p')
            page.locator('[data-month="2"]').click()
            assert page.inner_text('.case-invoice p')!=april
            action('preferences');action('opt-out')
            assert page.locator('.case-months').count()==0
            screen()
            page.locator('#reset').click()
            action('collect');action('review-file');action('export-file');action('acknowledge')
            action('4');action('decline')
            assert page.locator('.ok').is_visible()
        elif 'broker' in info[3]:
            action('match');action('1')
            assert page.inner_text('.skyline strong')=='T-17'
            page.fill('[data-key=rate]', '345')
            assert page.inner_text('#margin')=='$80'
            page.check('[data-check=carrier]');page.check('[data-check=shipper]')
            action('2');action('book');action('3');page.check('[data-check=receipt]');action('invoice')
            assert page.locator('.dispatch-board').get_attribute('data-delivered')=='true'
        assert page.locator('#screen .ok').is_visible()
        screen()
    page.emulate_media(reduced_motion='no-preference')
    page.locator('[data-story="0"]').click()
    page.wait_for_function("document.querySelector('#reel').currentTime>.1")
    assert [int(c.get_attribute('data-time')) for c in page.locator('[data-time]').all()]==[0,7,10,22]
    page.locator('#reel').evaluate('v=>v.currentTime=27.7')
    page.wait_for_function("document.querySelectorAll('[data-story]')[1].getAttribute('aria-pressed')==='true'")
    page.locator('#play').click()
    assert page.locator('#reel').evaluate('v=>v.paused')
    screen()
    page.close()
    print(lang,width,'passed',flush=True)

if __name__=='__main__':
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(Path(__file__).resolve().parents[1])))
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        with sync_playwright() as p:
            b=p.chromium.launch(channel='chrome')
            for lang in ['en','es']:
                for width in [390,1440,320,768]:
                    check(b,'http://127.0.0.1:'+str(server.server_port),lang,width)
            b.close()
    finally:
        server.shutdown()
