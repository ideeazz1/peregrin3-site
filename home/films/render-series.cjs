// Run from the site checkout. Supply FFMPEG_PATH when ffmpeg is outside PATH.
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {spawnSync}=require('node:child_process');
const series=require('./series.json');
const assets=path.resolve(__dirname,'../assets'),asseturl=pathToFileURL(assets).href;
const root=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'p3-films-'));
const ff=process.env.FFMPEG_PATH||'ffmpeg';
const css=`
html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#f5f1eb}
*{box-sizing:border-box}
#film{font-family:Inter;color:white;height:100vh;position:relative;overflow:hidden}
#film .shot{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:6%;background:linear-gradient(90deg,rgba(6,12,18,.94),rgba(6,12,18,.6) 42%,transparent 78%),var(--bg) center 46%/cover}
#film .kicker{font:600 18px/1.2 Inter;text-transform:uppercase;letter-spacing:.09em;color:#ffbd90;display:flex;gap:16px;align-items:center}
.kicker:before{content:'';height:3px;width:38px;background:currentColor}
#film h1,#film h2{font:550 72px/1.03 Outfit;letter-spacing:-.047em;color:white;max-width:none;margin:23px 0}
#film p{font:400 25px/1.48 Inter;max-width:535px;color:white;margin:0}
#film .msgs{background:linear-gradient(90deg,rgba(8,15,22,.9),rgba(8,15,22,.55)),var(--bg) center 48%/cover;display:grid;grid-template-columns:.9fr 1.25fr;align-items:center;gap:4%;padding:5%;height:100%}
#film h2{font-size:54px}
#film .chat{height:560px;display:flex;flex-direction:column;justify-content:center;gap:15px}
#film .bubble{align-self:start;padding:13px 21px 16px;background:#fff;color:#20272c;max-width:89%;font:500 22px/1.32 Inter;border-radius:19px 19px 19px 3px}
#film .bubble.mine{align-self:end;background:#ffd1ae;border-radius:19px 19px 3px 19px}
#film .bubble.alert{background:#222c33;color:#fff;border:1px solid #ffffff56}
#film .bubble small{display:block;font:600 16px/1.25 Inter;color:#635343;margin-bottom:5px}
#film .alert small{color:#ffbd90}
#film .end{height:100%;background:#1d252a;position:relative;display:flex;align-items:center;gap:6%;padding:6%;isolation:isolate}
#film .end:before{content:'';position:absolute;inset:0 0 0 64%;background:url(${asseturl}/copper-corduroy.webp) center/cover;z-index:-1}
#film .end>div{width:61%}.endmark{width:29%;background:#0b1118;border-radius:24%;box-shadow:0 18px 40px #1115}
#film .wordmark{display:flex;align-items:center;font:550 31px Outfit;letter-spacing:-.05em;gap:11px}.wordmark img{width:43px}
#film .end h2{font:530 43px/1.18 Outfit;margin:25px 0 3px;letter-spacing:-.025em}
#film .end strong{display:block;color:#ffb181;font:650 96px/.96 Outfit;letter-spacing:-.05em;margin:13px 0 30px}
#film .end p{font-size:22px}
@media(max-width:600px){
 #film .shot{justify-content:flex-end;padding:7%;background:linear-gradient(0deg,#090f14 1%,#090f14ea 34%,transparent 70%),var(--bg) 86% 0/auto 91% no-repeat,#090f14}
 #film .kicker{font-size:13px;gap:10px}.kicker:before{width:23px;height:2px}
 #film h1{font-size:35px;margin:17px 0 14px}#film p{font-size:17px}
 #film .msgs{display:block;padding:6% 5%}#film .msgs h2{font-size:25px;margin:9px 0 16px}#film .msgs h2 br{display:none}
 #film .chat{height:380px;gap:10px;justify-content:flex-start}#film .bubble{font-size:15.5px;padding:9px 13px 11px;max-width:92%}#film .bubble small{font-size:13px}
 #film .end{padding:7%;gap:0}#film .end>div{width:100%}#film .end:before{inset:0 0 0 94%}
 #film .endmark{display:none}#film .end h2{font-size:26px;margin:26px 0 12px}#film .end strong{font-size:78px;margin:8px 0 29px}
 #film .end p{font-size:18px}#film .wordmark{font-size:23px}#film .wordmark img{width:34px}
}
`;
function encode(key){
  const args=['-y','-loglevel','error','-filter_complex_threads','2'],times=series.starts,filters=[];

 for(let i=0;i<7;i++){
   args.push('-loop','1','-framerate','20','-t',String(times[i+1]-times[i]+(i===6?0:.4)),'-i',path.join(root,key,i+'.png'));
   filters.push('['+i+':v]format=yuv444p,settb=AVTB,setsar=1[s'+i+']');
   if(i)filters.push((i===1?'[s0]':'[v'+(i-1)+']')+'[s'+i+']xfade=transition=fade:duration=0.4:offset='+times[i]+'[v'+i+']')
 }
 args.push('-filter_complex',filters.join(';'),'-map','[v6]','-an','-pix_fmt','yuv420p','-c:v','libx264','-crf','17','-threads','3','-g','40','-preset','veryfast','-movflags','+faststart',path.join(root,key+'.mp4'));
 const r=spawnSync(ff,args,{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr||r.error);fs.copyFileSync(path.join(root,key+'.mp4'),path.join(assets,key+'.mp4'));console.log(key);
}
(async()=>{
  const ids=series.en.items.map(x=>x.id);
  if(new Set(ids).size!==ids.length || ids.join()!==series.es.items.map(x=>x.id).join())throw Error('Check localized scenario ids');
  const filter=process.argv.slice(2);
  if(filter.some(f=>!ids.includes(f)))throw Error('Unknown scenario');
  console.log('Review frames in',root);
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
  const queue=[];
  try{
    for(const phone of [false,true]){
      const page=await browser.newPage({viewport:phone?{width:400,height:500}:{width:1280,height:664},deviceScaleFactor:phone?2:1});
      for(const lang of ['en','es']){
        const copy=series[lang];
        for(const story of copy.items){
          if(filter.length&&!filter.includes(story.id))continue;
          if(!/^[a-z0-9-]+$/.test(story.id)||story.messages.length!==4)throw Error('Expected a slug and four messages');
          const key=lang+'-'+story.id+(phone?'-mobile':'');
          const out=path.join(root,key);fs.mkdirSync(out);
          const bg='url('+asseturl+'/'+story.image+'.webp)';
          const markup=`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${asseturl}/../home.css"><style>${css}</style><body>`;
          fs.writeFileSync(path.join(root,'frame.html'),markup);
          await page.goto(pathToFileURL(path.join(root,'frame.html')).href);
          const setFilm=async str=>{
            await page.evaluate(html=>{document.body.innerHTML=html},'<div id="film" style="--bg:'+bg+'">'+str+'</div>');
            await page.evaluate(async src=>{const photo=new Image();photo.src=src;await Promise.all([photo,...document.images].map(i=>i.decode()));await document.fonts.ready},asseturl+'/'+story.image+'.webp');
          };
          const snap=async i=>{
            const clipped=await page.evaluate(()=>[...document.querySelectorAll('#film h1,#film h2,#film p,.bubble,.wordmark,.end strong')].some(el=>{const b=el.getBoundingClientRect();return b.bottom>innerHeight||b.top<0||b.right>innerWidth||el.scrollWidth>el.clientWidth+1}));
            if(clipped)throw Error('Overflow in '+key+' frame '+i);
            await page.screenshot({path:path.join(out,i+'.png')});
          };
          await setFilm('<img style="display:block;width:100%" src="'+asseturl+'/'+key+'.webp">');
          if(!await page.evaluate(()=>Math.abs(document.images[0].getBoundingClientRect().height-innerHeight)<1))throw Error('Check poster aspect ratio for '+key);
          await snap(0);
          await setFilm(`<div class="shot"><div class="kicker">${copy.action} · ${story.day}</div><h1>${story.quote}</h1><p>${story.context}</p></div>`);
          await snap(1);
          await setFilm(`<div class="msgs"><div><div class="kicker">${story.rewind}</div><h2>${story.fix}</h2></div><div class="chat">${story.messages.map(([a,b],i)=>'<div class="bubble '+(i===3?'mine':i===story.alert?'alert':'')+'"><small>'+a+'</small>'+b+'</div>').join('')}</div></div>`);
          for(let i=0;i<4;i++){await page.evaluate(n=>document.querySelectorAll('.bubble').forEach((b,k)=>b.style.visibility=k<=n?'visible':'hidden'),i);await snap(i+2)}
          const logo=asseturl+'/peregrin3-p-copper.svg';
          await setFilm(`<div class="end"><div><div class="wordmark"><img src="${logo}">Peregrin3</div><h2>${copy.ad.join('<br>')}</h2><strong>${copy.free}</strong><p>${copy.invite}<br>ivan@ivanadiaz.com</p></div><img class="endmark" src="${logo}"></div>`);await snap(6);
          queue.push(key);
        }
      }
      await page.close();
    }
  }finally{await browser.close()}
  queue.forEach(encode);
})();
