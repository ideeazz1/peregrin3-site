// Make a self-contained local HyperFrames composition. No production paths are written.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=process.argv[2], lang=process.argv[3]||'en';
if(!dir)throw Error('Specify an empty working directory for the film');
fs.mkdirSync(dir,{recursive:true});
const put=(name,content)=>fs.writeFileSync(path.join(dir,name),content);
const read=name=>fs.readFileSync(name,'utf8');
let seed=214;
function next(){seed=seed*16807%2147483647;return seed/2147483647}
const grain=Buffer.alloc(190*190*4);
for(let i=0;i<grain.length;i+=4){
  const g=next()>.5?255:0;
  grain.set([g,g,g,Math.floor(next()*11)],i);
}
const sharp=require('sharp');
sharp(grain,{raw:{width:190,height:190,channels:4}}).png().toBuffer().then(buf=>{
  put('grain.png',buf);fs.writeFileSync('grain.png',buf);
});
const story=read('story.js');
const render=vm.runInNewContext(story+';dispatchStory');
const markup=render(lang,read('assembly.svg')).replace('<section ','<div ').replace('</section>','</div>');
for(const font of ['outfit','inter'])put(font+'.woff2',fs.readFileSync('../home/assets/fonts/'+font+'.woff2'));
put('mark.svg',fs.readFileSync('../home/assets/peregrin3-p-copper.svg'));
put('gsap.min.js',fs.readFileSync(require.resolve('gsap/dist/gsap.min.js')));
put('index.html',`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<style>
@font-face{font-family:Outfit;src:url(outfit.woff2);font-weight:100 900}
@font-face{font-family:Inter;src:url(inter.woff2);font-weight:100 900}
*{box-sizing:border-box}body{margin:0}
${read('story.css')}
#dispatch {width:1280px;height:720px;position:relative;overflow:hidden}
.instrument {width:100%;height:100%;grid-template-rows:54% 46%}
.case-copy,.case-detail{padding-left:68px}
.case-copy h2{font-size:64px}
.case-label{font-size:15px}
.record-lines p{font-size:23px;line-height:1.44}
.record-index button{font-size:18px}
.run-story,.inspect-load{display:none!important}
.machine{padding-right:22px}
.brand{position:absolute;left:64px;top:46px;display:flex;align-items:center;gap:8px;font:600 26px Outfit;color:#f3f0eb;letter-spacing:-1px}
.brand img{width:40px;height:40px}
</style><script src="gsap.min.js"></script></head><body>
<main id="dispatch" data-composition-id="dispatch" data-width="1280" data-height="720" data-duration="11" data-fps="24" class="surface">
<div class="clip" data-start="0" data-duration="11" data-track-index="0" id="mechanism" style="height:100%">${markup}</div>
<div class="brand"><img src="mark.svg" alt="">Peregrin3</div></main>
<script>${story}
window.__timelines=window.__timelines||{};
window.__timelines.dispatch=dispatchTimeline(document.querySelector('.instrument')).tl;
</script></body></html>`);
