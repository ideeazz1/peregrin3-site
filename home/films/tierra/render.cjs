// The existing film renderer takes a deterministic sample of the paused
// HyperFrames composition. No JS animation library ships to the website.
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {spawn}=require('node:child_process'),{once}=require('node:events');
const sharp=require('sharp');
const series=require('../series.json'),film=require('./film.cjs');
const assets=path.resolve(__dirname,'../../assets');
const fps=24;
const signature=require('../signature/index.cjs');
async function renderShot(page,job,out,proof){
  const {key,phone,short}=job;
  const duration=short?5:job.story.duration||28;
  const flight=duration-signature.seconds;
  const size=short?job.size:phone?[800,1000]:[1600,830];
  const ctx=await page.newContext({viewport:{width:size[0],height:size[1]},deviceScaleFactor:1});
  const output=short||phone?size:[1280,664];
  const tab=await ctx.newPage(),issues=[];
  tab.on('pageerror',e=>issues.push(String(e)));
  const auction=job.id==='auction';
  const cpa=job.id==='cpa';
  const html=cpa?require('../cpa/film.cjs')(job):short?require('./short.cjs')(job):auction?require('./auction.cjs')(job):film(job);
  const file=path.join(out,key+'.html');
  // The five-second inline illustrations are page backgrounds. Finished films carry the signature.
  fs.writeFileSync(file,short?html:signature.finish(html,duration));
  await tab.goto(pathToFileURL(file).href);
  await tab.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});
  if(!short)await tab.evaluate(async()=>{
    const win=document.getElementById('flight').contentWindow;
    await win.document.fonts.ready;
    if(!win.seekSignature||!win.document.fonts.check('550 72px Manrope'))throw Error('Missing video signature or font');
  });
  if(issues.length)throw Error(issues.join(', '));
  const cdp=await ctx.newCDPSession(tab);
  async function capture(time){
    await tab.evaluate(t=>{window.__timelines.tierra.seek(t,false)},time);
    const {data}=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:96,optimizeForSpeed:true});
    return Buffer.from(data,'base64');
  }
  const checks=cpa?[0,.6,4.4,8.8,15.2,20.8,25.8,31.8,36]:short?[.45,2.45,4.75]:[0,.35,3.5,6.6,9,14.6,20.8,25];
  if(!short)checks.push(flight+.8,duration-.1);
  for(const time of checks){
    const image=await capture(time);
    if(time===20.8||time===25||time===36){
      const bad=await tab.evaluate(()=>[...document.querySelectorAll('.bubble,.intro h2,#offer h2,#offer p')].filter(el=>{
        const r=el.getBoundingClientRect();
        return r.bottom>innerHeight||r.top<0||r.right>innerWidth||el.scrollWidth>el.clientWidth+1;
      }).map(el=>el.textContent));
      if(bad.length)throw Error(key+' overflow '+bad.join());
    }
    await sharp(image).resize(phone?320:short?480:580).png().toFile(path.join(out,key+'-'+time+'.png'));
    if(time===(cpa?4.4:short?4.75:6.6)&&!proof)await sharp(image).resize(...output).webp({quality:92}).toFile(path.join(assets,key+'.webp'));
  }
  if(cpa&&!proof){
    await tab.evaluate(()=>{window.__timelines.tierra.seek(8.8,false)});
    const board=await tab.locator('#profile').screenshot();
    await sharp(board).webp({quality:94}).toFile(path.join(__dirname,'boards',key+'.webp'));
    if(!phone&&job.lang==='en'){
      await tab.evaluate(()=>{window.__timelines.tierra.seek(4.4,false)});
      const thumb=await tab.locator('.desk').screenshot();
      await sharp(thumb).resize(630,402,{fit:'cover'}).webp({quality:92}).toFile(path.join(assets,job.story.image+'.webp'));
    }
  }
  if(auction&&!proof){
    await tab.evaluate(()=>{window.__timelines.tierra.seek(9,false)});
    const board=await tab.locator('#board').screenshot();
    await sharp(board).webp({quality:94}).toFile(path.join(__dirname,'boards',key+'.webp'));
  }
  if(short&&!proof&&job.lang==='en'&&job.id!=='platform-handoff'){
    await tab.evaluate(()=>{document.querySelector('#words').style.display='none'});
    const image=await capture(4.75);
    await sharp(image).extract({left:0,top:58,width:1120,height:680}).webp({quality:92}).toFile(path.join(assets,'tierra-'+job.id+'.webp'));
    await tab.evaluate(()=>{document.querySelector('#words').style.display='block'});
  }
  if(!proof){
    const dest=path.join(out,key+'.mp4');
    const ff=spawn(process.env.FFMPEG_PATH||'ffmpeg',
      ['-hide_banner','-loglevel','error','-y','-framerate',String(fps),'-f','image2pipe','-vcodec','mjpeg','-i','-',
       '-an','-vf','scale='+output.join(':')+':in_range=full:out_range=tv:flags=lanczos,format=yuv420p,setsar=1','-color_range','tv','-colorspace','bt470bg',
       '-pix_fmt','yuv420p','-c:v','libx264','-crf','17','-threads','2','-g','48','-preset','veryfast','-movflags','+faststart',dest],
      {stdio:['pipe','ignore','inherit']});
    const done=once(ff,'close');
    const motion=cpa?require('../cpa/film.cjs').motion:auction
      ? [[0,11.12],[12.27,14.5],[15.38,17.92],[18.76,20.5],[21.89,22.7]]
      : [[0,10.55],[12.27,14.25],[15.38,17.33],[18.99,19.44],[21.89,22.7]];
    let buffer;
    for(let frame=0;frame<duration*fps;frame++){
      const time=frame/fps;
      // Reuse the identical frames during reading holds.
      if((!short&&time>=flight)||motion.some(([a,b])=>time>=a&&time<=b))buffer=await capture(time);
      if(!ff.stdin.write(buffer))await once(ff.stdin,'drain');
    }
    ff.stdin.end();
    if((await done)[0]!==0)throw Error(key+' could not be encoded');
    fs.copyFileSync(dest,path.join(assets,key+'.mp4'));
  }
  console.log(new Date().toISOString(),key,proof?'checked':'rendered');
  await ctx.close();
}
module.exports=async function run(args){
  const art=(await import('./objects.mjs')).default;
  if(args.includes('--thumbnails')){
    for(const [name,object,box] of [['freight',art.truckSvg,'128 -6 564 360'],['pickup',art.pickup,'92 82 516 330'],['civic',art.sedan,'82 77 536 342']]){
      if(args.includes('auction')&&name!=='civic')continue;
      const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="840" height="536" viewBox="${box}" stroke-linejoin="round">${art.defs}${object}</svg>`;
      await sharp(Buffer.from(svg)).flatten({background:'#f4f2ea'}).webp({quality:93}).toFile(path.join(assets,'tierra-'+name+'.webp'));
    }
    return;
  }
  const proof=args.includes('--proof'),short=args.includes('--short');
  const slugs=args.filter(s=>!s.startsWith('--'));
  const out=process.env.TIERRA_REVIEW||fs.mkdtempSync(path.join(require('node:os').tmpdir(),'p3-tierra-'));
  fs.mkdirSync(out,{recursive:true});console.log('Frames and compositions',out);
  for(const f of ['outfit','inter'])fs.copyFileSync(path.join(assets,'fonts',f+'.woff2'),path.join(out,f+'.woff2'));
  fs.copyFileSync(path.join(assets,'peregrin3-p-copper.svg'),path.join(out,'mark.svg'));
  fs.copyFileSync(require.resolve('gsap/dist/gsap.min.js'),path.join(out,'gsap.min.js'));
  fs.copyFileSync(path.join(__dirname,'../signature/manrope.ttf'),path.join(out,'manrope.ttf'));
  fs.cpSync(path.join(__dirname,'boards'),path.join(out,'boards'),{recursive:true});
  const jobs=[];
  if(short){
    for(const id of ['dispatch','ana','builder','platform-handoff']){
      for(const lang of id==='platform-handoff'?['en']:['en','es']){
        const handoff=id==='platform-handoff';
        jobs.push({short,id,lang,art,key:handoff?id:id+'-'+lang,size:handoff?[1440,480]:[1120,840]});
      }
    }
  }else{
    const ids=series.en.items.map(x=>x.id);
    if(new Set(ids).size!==ids.length||ids.join()!==series.es.items.map(x=>x.id).join())throw Error('Check localized scenario ids');
    for(const lang of ['en','es'])for(const story of series[lang].items){
      if(!['broker','dealer','auction','cpa'].includes(story.id)||story.messages.length!==4)throw Error('Define the new workflow before rendering '+story.id);
      for(const phone of [false,true]){
        jobs.push({story,id:story.id,copy:series[lang],key:lang+'-'+story.id+(phone?'-mobile':''),phone,art,lang});
      }
    }
  }
  const selected=jobs.filter(j=>!slugs.length||slugs.includes(j.id)||slugs.includes(j.key));
  if(!selected.length)throw Error('Unknown scenario');
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'});
  try{
    for(const job of selected)await renderShot(browser,job,out,proof);
  }finally{await browser.close()}
};
