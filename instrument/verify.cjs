const {chromium}=require("playwright"),sharp=require("sharp"),assert=require("node:assert");
const url=process.argv[2]||'http://127.0.0.1:8167/instrument/';
const output=require('node:fs').mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'p3-review-'));
console.log('Review captures',output);
(async()=>{
const b=await chromium.launch({channel:'chrome'});
try{
for(const width of (process.argv.length>3?process.argv.slice(3).map(Number):[320,390,768,1440])){
const p=await b.newPage({viewport:{width,height:width>1000?1000:860},reducedMotion:'reduce'});
p.setDefaultTimeout(20000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
try{
await p.goto(url,{waitUntil:'domcontentloaded'});
const f=p.frameLocator('iframe');
const ready=async()=>{
 await p.locator('iframe').waitFor({state:'visible'});
 await f.locator('#screen h3').waitFor();
 await p.waitForTimeout(330);
 const dims=await f.locator('body').evaluate(el=>[el.offsetWidth,el.scrollWidth,el.ownerDocument.querySelector('.fleet-table')?.scrollWidth,el.ownerDocument.querySelector('.fleet-table')?.clientWidth]);
 console.log(width,dims,errors.slice(0,2));
 assert(dims[1]<=width && dims[2]<=dims[3]+1);
};
async function snap(key,sel=''){
 const file=output+'/v'+width+key;
 if(sel&&width<1300){await p.setViewportSize({width,height:1970});await p.waitForTimeout(350);await f.locator(sel).evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await p.waitForTimeout(250)}
 const buf=sel?await f.locator(sel).screenshot({path:file+'.png'}):await p.screenshot({path:file+'.png'});
 if(sel&&width<1300)await p.setViewportSize({width,height:860});
 await sharp(buf).resize(Math.min(width,940)).png().toFile(file+'-s.png')
}
await ready();
await snap('story');
await p.selectOption('#section','desk');await p.waitForTimeout(300);await snap('board');
await snap('alt','#desk');
await p.click('[data-version=before]');await ready();await snap('base','#desk');
await p.click('[data-version=after]');await ready();
await p.selectOption('#section','story');
const run=f.locator('.run-story');
assert.equal(await run.getAttribute('aria-label'),'Replay');
for(let i=0;i<4;i++){
 await f.locator('[data-record="'+i+'"]').press('Enter');
 assert.equal(await f.locator('[data-line="'+i+'"]').getAttribute('aria-hidden'),'false');
}
await f.locator('.inspect-load').click();await f.locator('.confirm-load').click();
assert.equal(await f.locator('.workflow-path.booked').count(),1);
await f.locator('.confirm-load').click();
await f.locator('[data-truck="08"]').click();
assert.equal(await f.locator('[data-truck-view="08"]:visible').count(),2);
await p.click('#language');await ready();await snap('es');
assert.equal(await f.locator('html').getAttribute('lang'),'es');
await p.emulateMedia({reducedMotion:'no-preference'});
await run.click();await p.waitForTimeout(550);await run.click();
assert.equal(await run.getAttribute('aria-label'),'Reproducir');
await p.selectOption('#section','film');
await p.waitForFunction(()=>document.querySelector('dialog video').currentTime>.1);
console.log('passed',width,errors.slice(0,3));assert.equal(errors.length,0)
}catch(e){console.log('FAIL',e.message.slice(0,320),errors.slice(0,4));await p.screenshot({path:output+'/fail'+width+'.png'});process.exitCode=1}
await p.close();
}
}finally{await b.close()}})()
