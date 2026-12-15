const fs=require('node:fs'),path=require('node:path'),scene=require('./sierra.cjs');
const {followup,extraCSS,animateConversation}=require('./conversation.cjs');
const assets=path.resolve(__dirname,'../../assets');
const read=f=>fs.readFileSync(f,'utf8');
const routeArt=read(path.join(assets,'waco-dallas.svg'));
const city=routeArt.slice(routeArt.indexOf('<path fill="#f9f6f0" d="M419'),routeArt.lastIndexOf('</g>')).replace(/M17 83h99m-82 5h62m8 0h21m-65 5h17/,'M474 83').replace('m397-10h103','h103');

module.exports=function makeFilm({phone,key,art,story,copy,lang}){
const dealer=story.id==='dealer',t=(en,es)=>lang==='en'?en:es;
const W=phone?800:1600,H=phone?1000:830;
const [sx,sy]=phone?[624,347]:[1358,348];
const [cx,cy]=phone?[462,581]:[930,502];
const [tx,ty]=phone?[578,547]:[1094,490];
const [px,py]=phone?[213,390]:[313,485];
const [lx,ly]=phone?[178,742]:[726,310];
const [ax,ay]=phone?[570,804]:[721,666];

const rot=(x,y,scale,dx,dy)=>`translate(${x} ${y}) scale(${scale}) translate(${-dx} ${-dy})`;
const object=(id,art,x,y,scale,dx,dy)=>`<g transform="${rot(x,y,scale,dx,dy)}"><g id="${id}">${art}</g></g>`;
const objectText=(id,x,y,big,little='')=>`<g id="${id}" transform="translate(${x} ${y})" text-anchor="middle">
 <text font-size="${phone?29:27}" class="caption">${big}</text>
 ${little?'<text y="30" class="smallcap">'+little+'</text>':''}</g>`;
const curve=phone?[
 'M-40 504C86 472 77 436 182 436S260 505 345 513C417 519 386 575 462 581',
 'M-42 830C73 785 44 684 140 699C268 721 312 693 343 625C366 574 395 585 462 581',
 'M836 884C749 795 706 844 606 829C470 807 504 740 459 698C401 644 422 599 462 581',
 'M462 581C506 581 507 578 547 576C559 575 571 571 581 569',
 'M585 567C721 532 729 472 641 466C540 457 456 400 624 '+(dealer?382:347)
 ]:[
 'M-80 616C66 572 96 489 269 486C431 480 465 616 639 532C765 471 811 520 930 502',
 'M-65 913C187 831 374 869 461 789S490 380 694 352C922 321 789 477 930 502',
 'M1670 745C1471 669 1412 856 1188 746C1030 668 869 766 749 697C666 650 779 539 930 502',
 'M930 502C977 495 1001 529 1057 522C1068 520 1080 519 1094 515',
 'M1103 512C1199 512 1338 547 1374 482C1410 414 1235 435 1268 390C1282 369 1322 367 1358 '+(dealer?396:348)
 ];
const stroke=(d,stroke,w,op=1,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" opacity="${op}" ${extra}/>`;
function roads(){
  const fine=curve.map((d,i)=>`<g id="hair${i}">${[-6,0,6].map(n=>stroke(d,i===1?'#AD6448':'#243B50',n?.75:1.1,n?.16:.35,'transform="translate(0 '+n+')"')).join('')}</g>`).join('');
  return fine+curve.map((d,i)=>`<g id="lane${i}">${stroke(d,'#F4F2EA',i<3?6:10,.96,'class="trace" pathLength="1"')}${stroke(d,'#ad6448',i<3?2.2:4,1,'class="trace" pathLength="1"')}${stroke(d,'#D99065',i<3?1.3:2.4,1,'class="trace center" pathLength="1"')}</g>
  <g id="signal${i}"><circle r="17" fill="#D99065" opacity=".2"/><circle r="8.5" fill="#D99065" stroke="#f4f2ea" stroke-width="2.4"/><circle r="3.5" fill="#fff9e9"/></g>`).join('');
}
const branding=`<div class="brand"><img src="mark.svg">Peregrin3</div><div class="disclaimer">${t('Fictional demo','Ejemplo ficticio')}</div>`;
const skyline=`<g id="sky"><g transform="translate(${sx} ${sy-5}) scale(${phone?1.04:1.18}) translate(-521 -78)" fill="none" stroke="#243B50" stroke-width="1.55" stroke-linejoin="round">${city}</g></g>`;
const assembly=`<svg class="work" viewBox="0 0 ${W} ${H}" stroke-linecap="round" stroke-linejoin="round">${art.defs}
<g id="atlas">
${roads()}
<g id="crossing"><circle cx="${cx}" cy="${cy}" r="13" stroke="#ad6448" stroke-width="1.7" fill="#f4f2ea"/>
<circle cx="${cx}" cy="${cy}" r="6" fill="#243B50"/></g>
${dealer?object('sky',art.site,sx,sy-9,phone?.705:.9,350,222):skyline}
${dealer?object('van',art.pickup,px,py,phone?.80:1.09,350,251):object('van',art.truckSvg,px,py,phone?.705:.96,409,172)}
${dealer?object('load',art.key,lx,ly,phone?1.01:1.09,350,258):object('load',art.palletSvg,lx,ly,phone?.84:.925,177,257)}
${dealer?object('clock',art.signed,ax,ay,phone?.846:.88,350,269):object('clock',art.clockSvg,ax,ay,phone?.845:.92,404,375)}
${object('db',art.data,tx,ty,phone?.985:1.12,350,247)}
<g id="destination" transform="translate(${sx} ${sy+(dealer?(phone?35:48):0)})"><circle r="15" stroke="#ad6448" stroke-width="2" fill="#f4f2ea"/>
<circle r="8" fill="#D99065"/><circle r="15" class="ping" fill="none" stroke="#D99065" stroke-width="2"/></g>
</g></svg>`;
const labels=`<svg class="notes" viewBox="0 0 ${W} ${H}">
${objectText('waco',px-5,phone?556:702,dealer?'Tacoma · T-218':'Waco',dealer?'$31,900':t('T-17 · Empty dry van','T-17 · Caja seca vacía'))}
${objectText('shipment',lx,ly+(phone?132:149),dealer?t('Keys handed over','Llaves entregadas'):t('$425 · 3 PM','$425 · 3 p. m.'),dealer?t('Friday','Viernes'):t('Pickup in Waco','Recogida en Waco'))}
${objectText('avail',ax,ay+(phone?106:116),dealer?t('Sold · 5:42 PM','Vendida · 5:42 p. m.'):t('Free at 2 PM','Libre a las 2 p. m.'))}
${objectText('dallas',sx,sy+(dealer?(phone?73:102):phone?54:48),dealer?t('Still listed','Sigue en línea'):'Dallas')}
${objectText('match',tx,ty+(phone?146:157),dealer?t('Sale on file','Venta registrada'):t('T-17 matches','T-17 disponible'))}
</svg>`;
const background=`<svg class="backdrop" viewBox="0 0 ${W} ${H}">${scene(W,H,phone)}</svg>`;
const final=`<div id="resolution"><div class="final-copy">${dealer?story.quote.replace('<br>',' <em>')+'</em>':t('Waco to Dallas <em>· $425</em>','Waco a Dallas <em>· $425</em>')}</div>
<div class="window"><img src="boards/${key}.webp" width="100%"><div class="selection" style="top:${phone?(dealer?45:44.7):dealer?36:33.7}%;left:${phone?6:15}%;height:${phone?10:dealer?9:8}%;width:${phone?88:53.6}%"></div></div></div>`;
const markup=`<main id="tierra" data-composition-id="tierra" data-width="${W}" data-height="${H}" data-duration="28" data-fps="24">
${background}<div id="diagram">${assembly}${labels}</div>
<div class="question">${dealer?t('Sold yesterday. <em>Still online?</em>','Ya se vendió. <em>¿Sigue en línea?</em>'):t('Back to Dallas <em>empty?</em>','¿A Dallas <em>sin carga?</em>')}</div>${final}${branding}${followup({story,copy,art,phone,dealer,t})}</main>`;
return `<!doctype html><html><head><meta charset="UTF-8"><title>Tierra · ${key}</title><style>
@font-face{font-family:Inter;src:url(inter.woff2);font-weight:100 900}
@font-face{font-family:Outfit;src:url(outfit.woff2);font-weight:100 900}
*{box-sizing:border-box}body{margin:0;background:#f4f2ea;font:400 23px Inter;color:#23272b}
#tierra{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#f4f2ea;isolation:isolate}
.backdrop,.notes,.work,#resolution,#diagram{position:absolute;width:100%;height:100%;inset:0}
.brand,.disclaimer,.question,.final-copy{position:absolute}
.brand{display:flex;align-items:center;gap:10px;top:43px;left:67px;font:600 34px Outfit;letter-spacing:-1.4px}
.brand img{width:47px;height:47px}
.disclaimer{top:55px;right:69px;color:#495562;font-size:19px}
.question{top:133px;left:66px;letter-spacing:-.043em;font:610 ${dealer?66:72}px/1.02 Outfit;max-width:576px}
@media(min-width:851px){.question em{display:block}}em{font-style:normal;color:#ad6448}
.caption{font-family:Outfit;font-weight:600;letter-spacing:-.5px;fill:#243b50;paint-order:stroke;stroke:#f4f2ea;stroke-width:5px;stroke-linejoin:round}
.smallcap{font:460 21px Inter;fill:#374754;paint-order:stroke;stroke:#f4f2ea;stroke-width:5px;stroke-linejoin:round}
#resolution{opacity:0}
.window{position:absolute;width:1095px;top:127px;left:252.5px;border-radius:8px;overflow:hidden;box-shadow:0 14px 32px -10px #38312538,0 2px 5px #413d3525}
.window img{display:block;width:100%;height:auto}
.final-copy{width:100%;text-align:center;top:47px;font:570 ${dealer?37:42}px/1.1 Outfit;letter-spacing:-1.35px}
.selection{position:absolute;border:2px solid #D99065;opacity:0}
@media(max-width:850px){
.brand{top:36px;left:43px;font-size:33px}.brand img{width:46px;height:46px}
.disclaimer{top:47px;right:43px;font-size:21px}
.question{top:123px;left:42px;font-size:${dealer?47:59}px;max-width:none}
.smallcap{font-size:24px}
.final-copy{top:116px;font-size:${dealer?34:43}px}
.window{top:189px;left:117px;width:566px}
}
${extraCSS}</style><script src="gsap.min.js"></script></head><body>${markup}<script>
const phone=${phone},tl=gsap.timeline({paused:true}),set=gsap.set;
const el=s=>document.querySelector(s);
function fade(s,at,d=.56,y=0){const from=+gsap.getProperty(s,"y")||0;set(s,{opacity:0,y:from+y});tl.to(s,{opacity:1,y:from,duration:d,ease:'sine.inOut'},at)}
function draw(index,t,d){
  const sel='#lane'+index+' .trace',road=el('#lane'+index+' .center'),dot=el('#signal'+index);
  const distance=road.getTotalLength();
  set(sel,{opacity:0,attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1}});
  tl.set(sel,{opacity:1},t);tl.to(sel,{attr:{'stroke-dashoffset':0},duration:d,ease:'sine.inOut'},t);
  set(dot,{opacity:0});
  const steps=60;
  const point=j=>road.getPointAtLength(distance*(.5-.5*Math.cos(j*Math.PI/steps)));
  const start=point(0);
  gsap.set(dot,{x:start.x,y:start.y});
  for(let j=1;j<=steps;j++){
    const pos=point(j);
    tl.to(dot,{x:pos.x,y:pos.y,duration:d/steps,ease:'none'},t+(j-1)*d/steps);
  }
  tl.to(dot,{opacity:1,duration:.15},t).to(dot,{opacity:0,duration:.2},t+d-.08);
}
// The three input records move onto the same set of contours.
set('#atlas',{transformOrigin:phone?'30% 40%':'26% 60%',scale:phone?1.14:1.23,x:phone?16:51,y:phone?58:65});
tl.to('#atlas',{x:0,y:0,scale:1,ease:'power2.inOut',duration:2.5},.42);
tl.to('#west',{y:-13,x:-3,duration:10,ease:'sine.inOut'},0)
  .to('#sierra1',{x:-12,duration:10,ease:'sine.inOut'},0)
  .to('#sierra2',{x:-26,duration:10,ease:'sine.inOut'},0)
  .to('#sierra3',{x:-45,duration:10,ease:'sine.inOut'},0)
  .to('#foreground',{x:-56,y:16,duration:10,ease:'sine.inOut'},0);
set('.etch',{attr:{pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1}});
tl.to('.etch',{attr:{'stroke-dashoffset':0},duration:2.6,stagger:.045,ease:'power2.out'},0);
for(let i=1;i<5;i++)fade('#hair'+i,.24+i*.29,.94);
fade('#waco',1.97,.64,7);fade('#sky',1.91,1.04,4);fade('#dallas',2.54,.66,6);
fade('#load',1.36,.86,-20);fade('#shipment',1.88,.62,7);
fade('#clock',2.4,.83,-17);fade('#avail',2.94,.58,6);
if(!${dealer}){set('#hour-hand',{attr:{transform:'rotate(0)'}});
tl.to('#hour-hand',{attr:{transform:'rotate(60)'},duration:.96,ease:'power2.inOut'},2.6);}
draw(0,.15,3.7);draw(1,1.57,2.54);draw(2,2.73,1.65);
fade('#crossing',3.69,.33);
fade('#db',3.7,.4);
for(let i=0;i<3;i++)fade('#record'+i,3.7+.24*i,.69,-24);
draw(3,4.29,.69);draw(4,4.89,1.03);
fade('#destination',5.78,.34);fade('#match',5.19,.52,8);
tl.to('.ping',{attr:{r:37},opacity:0,duration:.95,ease:'power2.out'},5.86);
tl.to('#diagram',{scale:1.027,transformOrigin:'61% 50%',duration:3.4,ease:'sine.inOut'},3.45);
tl.to('.question',{opacity:0,duration:.46,ease:'sine.inOut'},6.74);
tl.to('#diagram',{opacity:0,duration:.73,ease:'sine.inOut'},6.91);
tl.to('#resolution',{opacity:1,duration:.39},6.93);
const windowFrame=el('.window'),win=windowFrame.getBoundingClientRect();
const dx=${tx}-win.x,dy=${ty}-win.y;
set(windowFrame,{transformOrigin:dx+'px '+dy+'px',clipPath:'circle(101px at '+dx+'px '+dy+'px)',scale:.87});
tl.to(windowFrame,{clipPath:'circle('+Math.round(win.width*1.4)+'px at '+dx+'px '+dy+'px)',scale:1,duration:1.05,ease:'power2.inOut'},6.93);
fade('.final-copy',7.03,.58,5);
tl.to('.selection',{opacity:.98,duration:.34,ease:'sine.inOut'},7.9).to('.selection',{opacity:.15,duration:1.05},8.7);
tl.to('#resolution,.brand,.disclaimer',{opacity:0,duration:.36},9.82);
fade('#conversation',10,.4);
${animateConversation.toString()}
animateConversation(tl,fade,set);
window.__timelines=window.__timelines||{};window.__timelines.tierra=tl;
</script></body></html>`;
}
