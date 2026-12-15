const landscape=require('./sierra.cjs');
const {extraCSS,followup,animateConversation}=require('./conversation.cjs');

module.exports=function auction({story,copy,art,lang,phone}){
  const t=(en,es)=>lang==='en'?en:es;
  const {year,make,model,stock,vin,price,miles,photos}=story.car;
  const vehicle=year+' '+make+' '+model;
  const money='$'+price.toLocaleString('en-US');
  const W=phone?800:1600,H=phone?1000:830;
  const pos=phone?[[181,394],[561,400],[207,769],[589,757]]:
                  [[237,504],[679,416],[1054,560],[1371,360]];
  const links=phone?[
    'M160 388C264 323 336 448 410 405S510 308 560 407',
    'M560 440C850 455 788 622 454 616C292 612 223 658 218 767',
    'M219 762C366 694 427 863 596 754'
  ]:[
    'M210 531C464 499 426 366 667 431',
    'M667 431C910 507 864 627 1061 552',
    'M1061 552C1242 524 1116 312 1371 369'
  ];
  const routes=links.map((d,i)=>`<g fill="none">
    <path d="${d}" stroke="#b8aa96" stroke-width="1.2"/>
    <path d="${d}" stroke="#AD6448" stroke-width="3" pathLength="1" id="route${i}"/>
    <g id="dot${i}"><circle r="21" fill="#d99065" opacity=".24"/><circle r="9" fill="#d99065" stroke="#fff" stroke-width="3"/></g></g>`).join('');
  const bill=`<g transform="rotate(-7)">
    <rect x="-127" y="-126" width="269" height="287" rx="9" fill="#544536" opacity=".19" filter="url(#cast)"/>
    <rect x="-131" y="-135" width="266" height="284" rx="8" fill="#ded6c9" stroke="#a69887"/>
    <rect x="-135" y="-142" width="266" height="284" rx="8" fill="#fffdf7" stroke="#c3b6a5"/>
    <text x="-111" y="-96" font-size="25" font-weight="600">${t('Auction bill of sale','Factura de subasta')}</text>
    <path d="M-111 -71H101" stroke="#ad6448" stroke-width="3"/>
    <path d="M-111 -47H-4 M-111 -30H68" stroke="#ddd6cc" stroke-width="7"/>
    <text x="-111" y="7" font-size="19" font-family="Inter">VIN   ${vin}</text>
    ${Array.from({length:47},(_,i)=>'<rect x="'+(-108+i*4.58)+'" y="22" width="'+[1,2,4,1,3,2,1][i%7]+'" height="44" fill="#243B50"/>').join('')}
    <path d="M-109 112Q-54 43 -76 101T-25 87Q-31 110 -5 94T23 103L47 89" fill="none" stroke="#ad6448" stroke-width="2.5"/>
    <g id="scan"><rect x="-120" y="-10" width="235" height="46" fill="#D99065" opacity=".19"/><path d="M-120 36H115" stroke="#D99065" stroke-width="5"/></g></g>`;
  const item=(i,piece,scale,cx,cy,label,detail,dy)=>`<g transform="translate(${pos[i].join(' ')})">
    <g id="item${i}"><g transform="scale(${scale}) translate(${-cx} ${-cy})">${piece}</g></g>
    <g id="tag${i}" text-anchor="middle" class="tag">
      <text y="${dy}" font-size="${phone?31:32}" font-weight="600">${label}</text>
      <text y="${dy+34}" font-family="Inter" font-size="${phone?24:23}">${detail}</text>
    </g></g>`;
  const workflow=`<svg viewBox="0 0 ${W} ${H}" id="workflow" stroke-linecap="round" stroke-linejoin="round">
  ${art.defs}<g id="parts">${routes}
    ${item(0,bill,phone?.82:.96,0,0,t('Scan VIN','Escanear VIN'),t('Auction','Subasta'),phone?157:187)}
    ${item(1,art.sedan,phone?.86:1.075,350,245,vehicle,t('C-231 · On the lot','C-231 · En el lote'),phone?158:202)}
    ${item(2,art.wash,phone?.964:1.02,350,227,t('Notify detailing','Avisar a limpieza'),t('Luis · 9:00 AM','Luis · 9:00 a. m.'),phone?149:151)}
    ${item(3,art.camera,phone?.957:.99,350,236,t('Request photos','Pedir fotos'),t('Maya · 10:15 AM','Maya · 10:15 a. m.'),phone?161:150)}
    <circle id="flash" cx="${pos[3][0]-25}" cy="${pos[3][1]+32}" r="12" fill="#fffef7"/>
  </g></svg>`;
  const car=`<svg class="car" viewBox="85 71 530 345">${art.sedan}</svg>`;
  const board=`<div id="board">
    <aside><b><img src="mark.svg">Peregrin3</b><span>${t('Inventory','Inventario')}</span>
    <i>${t('Sales desk','Ventas')}</i><i>${t('Finance','Finanzas')}</i></aside>
    <section>
      <small>Rio Auto Sales</small><strong>${t('Vehicle inventory','Inventario de autos')}</strong>
      <div class="stock">${car}<div><small>${t('Stock','Unidad')} · ${stock}</small><h2>${vehicle}</h2><p>VIN ${vin}</p></div></div>
      <div class="tasks">
        <div><span>09:00</span><b>${t('Car received','Auto recibido')}</b><em>${t('In stock','En el lote')}</em></div>
        <div><span>10:15</span><b>${t('Detailing','Limpieza')} · Luis</b><em>${t('Complete','Lista')}</em></div>
        <div id="assigned"><span>10:15</span><b>${t('Photos','Fotos')} · Maya</b><em>${t('Notified','Avisada')}</em></div>
      </div>
    </section></div>`;
  const intro=`<div class="intro">
    <div class="kicker">${story.rewind}</div><h2>${story.fix}</h2>
    <div class="listing"><section>${car}<div><small id="public">${t('On the website','En la página')}</small><b>${vehicle}</b>
      <span>${miles.toLocaleString('en-US')} mi · ${photos} ${t('photos','fotos')}</span><strong>${money}</strong></div></section>
      <div class="options">${['Instagram','Facebook','Google Ads'].map((ch,i)=>'<div class="option"><i><span id="tick'+i+'">✓</span></i>'+ch+'</div>').join('')}</div>
      <div id="waiting"><i></i>${t('Awaiting inquiries','En espera de consultas')}</div>
    </div></div>`;
  const after=followup({story,copy,art,t,customIntro:intro});
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
  @font-face{font-family:Outfit;src:url(outfit.woff2);font-weight:100 900}
  @font-face{font-family:Inter;src:url(inter.woff2);font-weight:100 900}
  *{box-sizing:border-box}
  body{margin:0;background:#F4F2EA;font:450 23px Inter;color:#23272B}
  main{position:relative;width:${W}px;height:${H}px;overflow:hidden}
  #land,#workflow,#open,#dash{position:absolute;inset:0;width:100%;height:100%}
  #workflow{font-family:Outfit;fill:#243b50}
  .tag{stroke:#F4F2EA;stroke-width:6px;paint-order:stroke;stroke-linejoin:round}
  header{position:absolute;top:42px;left:65px;right:65px;display:flex;align-items:center;justify-content:space-between;font-size:20px;color:#465565}
  header b,aside b{display:flex;align-items:center;gap:10px;font:590 34px Outfit;letter-spacing:-1.3px;color:#23272B}
  header img{width:47px}
  h1{font:600 72px/1.04 Outfit;letter-spacing:-.045em;margin:0;position:absolute;top:128px;left:64px}
  em{font-style:normal;color:#a65639}
  #dash>h2{position:absolute;top:48px;left:0;width:100%;text-align:center;font:590 41px Outfit;letter-spacing:-.035em}
  #board{position:absolute;left:227px;top:147px;width:1146px;display:flex;border-radius:14px;background:#ebe6dd;overflow:hidden;box-shadow:0 14px 33px #30261d26,0 1px 4px #23272b24}
  aside{flex:0 0 208px;padding:24px 17px;color:#F4F2EA;background:#23272b}
  aside b{color:white;font-size:25px;margin-bottom:46px;letter-spacing:-.6px}
  aside img{width:34px}aside span,aside i{display:block;padding:14px;font:490 20px Inter;margin-bottom:9px}
  aside span{background:#ffffff18;border-radius:6px}
  #board section{padding:27px 32px;width:100%}
  #board small,.listing small{font:610 23px Inter;color:#914829;display:block}
  #board strong{display:block;font:600 45px Outfit;letter-spacing:-1.2px;margin-bottom:16px}
  .stock,.tasks,.listing{background:#fffdf8;border:1px solid #dcd6cb;border-radius:10px}
  .stock,.listing section{display:flex;align-items:center;gap:25px;padding:14px 22px}
  .stock .car{width:248px}.stock h2{font:600 39px Outfit;letter-spacing:-1px;margin:7px 0}
  .stock p{color:#5b6368;font-size:22px}
  .tasks{margin-top:15px;overflow:hidden}.tasks div{display:grid;grid-template-columns:15% 53% 32%;align-items:center;padding:21px 25px;font-size:25px}
  .tasks span{color:#666}.tasks em{text-align:right;font-weight:570}
  .tasks div+div{border-top:1px solid #ded8cd}.tasks b{font-weight:570}
  ${extraCSS}
  .intro h2{font-size:53px;margin-bottom:23px}
  .listing{box-shadow:0 8px 18px #34211313;overflow:hidden}
  .listing .car{width:42%}.listing b{display:block;font:600 33px Outfit;letter-spacing:-.7px;margin:5px 0}
  .listing section span{color:#58626b;font-size:22px}
  .listing strong{display:block;font:560 32px Outfit;margin-top:6px}
  .options{display:flex;gap:19px;justify-content:center;border-top:1px solid #e5ded3;padding:21px 9px}
  .option{display:flex;gap:9px;align-items:center;font:550 24px Inter}
  .option i{width:33px;height:33px;border:2px solid #aaa69c;border-radius:7px;display:grid;place-items:center;color:#fff;font:700 25px Inter}
  #tick2{opacity:0}
  #waiting{padding:18px;text-align:center;font:550 26px Inter;background:#243b50;color:white}
  #waiting i{display:inline-block;width:14px;height:14px;border-radius:50%;background:#d99065;margin-right:15px}
  @media(max-width:850px){
    header{left:43px;right:43px;top:36px;font-size:21px}
    h1{font-size:${lang==='es'?43:49}px;top:124px;left:42px}
    #dash>h2{top:120px;font-size:44px}
    #board{left:58px;top:220px;width:684px;display:block}
    aside{padding:14px 26px}aside b{margin:0}aside i,aside span{display:none}
    #board section{padding:28px 23px 36px}
    .stock .car{width:212px}.stock h2{font-size:34px}
    .stock{gap:18px;padding:26px 13px}.stock p{font-size:20px}
    .tasks div{grid-template-columns:16% 51% 33%;padding:26px 17px;font-size:24px}
    #conversation{padding:28px 40px}
    .intro h2{font-size:37px;margin:4px 0 13px}
    .listing{margin-bottom:19px}
    .listing section{padding:7px 21px;gap:32px}.listing .car{width:33%}
    .listing b{font-size:32px;margin:2px 0}.listing strong{font-size:28px;margin-top:1px}
    .options{padding:13px 5px;gap:28px}
    #waiting{padding:10px;font-size:24px}
    .chat{gap:10px}.bubble{font-size:25px;padding:11px 18px}.bubble small{font-size:21px}
  }
  </style><script src="gsap.min.js"></script>
  <main data-composition-id="tierra" data-width="${W}" data-height="${H}" data-duration="28" data-fps="24">
  <svg id="land" viewBox="0 0 ${W} ${H}">${landscape(W,H,phone)}</svg>
  <header><b><img src="mark.svg">Peregrin3</b>${t('Fictional demo','Ejemplo ficticio')}</header>
  <div id="open"><h1>${t('On the lot. <em>Still not online?</em>','Ya llegó. <em>¿Y el anuncio?</em>')}</h1>${workflow}</div>
  <div id="dash"><h2>${t('One car. <em>One stock record.</em>','Un auto. <em>Una sola ficha.</em>')}</h2>${board}</div>
  ${after}</main>
  <script>
  const tl=gsap.timeline({paused:true}),set=gsap.set;
  function fade(target,at,duration=.42,y=0){
    set(target,{opacity:0,y});
    tl.to(target,{opacity:1,y:0,ease:'sine.inOut',duration},at);
  }
  function trace(i,at,length){
    const path=document.querySelector('#route'+i);
    const dot='#dot'+i;
    set(path,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1}});
    tl.to(path,{attr:{'stroke-dashoffset':0},duration:length,ease:'sine.inOut'},at);
    for(let j=0;j<=48;j++){
      const p=path.getPointAtLength(path.getTotalLength()*(.5-.5*Math.cos(j*Math.PI/48)));
      tl.to(dot,{x:p.x,y:p.y,duration:j?length/48:0,ease:'none'},at+Math.max(0,j-1)*length/48);
    }
    fade(dot,at,.12);
    tl.to(dot,{opacity:0,duration:.16},at+length-.13);
  }
  tl.from('#parts',{transformOrigin:'21% 46%',scale:1.08,duration:3.4,ease:'sine.inOut'},0);
  tl.to('#sierra2',{x:-22,duration:10},0).to('#sierra3',{x:-42,duration:10},0).to('#west',{y:-14,duration:10},0);
  tl.fromTo('#scan',{y:-40},{y:50,duration:1.19,ease:'sine.inOut'},.08);
  tl.to('#scan',{opacity:0,duration:.3},1.27);
  set("#item1",{opacity:.17});
  trace(0,.88,1.18);trace(1,2.54,1.35);trace(2,4.26,1.08);
  [1.36,3.12,4.68].forEach((time,i)=>{
    if(!i)tl.to('#item1',{opacity:1,duration:.62},time);
    else fade('#item'+(i+1),time,.62,-26);
    fade('#tag'+(i+1),time+.36,.48,9);
  });
  fade('#flash',5.52,.16);
  tl.to('#flash',{attr:{r:61},opacity:0,duration:.38},5.65);
  tl.to('#open',{opacity:0,duration:.68},6.78);
  fade('#dash',6.87,.55,12);
  tl.fromTo('#board',{scale:.88,clipPath:'inset(22% 34% round 20px)'},{scale:1,clipPath:'inset(0% 0% round 13px)',duration:.83,ease:'power2.inOut'},6.88);
  tl.to('#assigned',{backgroundColor:'#f9e4d3',duration:.45},7.87);
  tl.to('#dash,header',{opacity:0,duration:.38},9.79);
  fade('#conversation',9.96,.45);
  fade('#public',13,.5,4);
  tl.fromTo('.listing',{clipPath:'inset(0 0 42% 0 round 10px)'},{clipPath:'inset(0 0 19% 0 round 10px)',duration:.45},15.6);
  tl.to('.listing',{clipPath:'inset(0 0 0% 0 round 10px)',duration:.42},18.96);
  fade('.options',15.64,.44,5);
  for(const [index,at] of [[0,16.42],[1,17.08]]){
    fade('#tick'+index,at,.22,4);
    tl.to(document.querySelectorAll('.option i')[index],{borderColor:'#a65a39',backgroundColor:'#a65a39',duration:.2},at);
  }
  fade('#waiting',19,.46);
  tl.fromTo('#waiting i',{opacity:.35},{opacity:1,duration:.5,repeat:1,yoyo:true},19.48);
  ${animateConversation.toString()}
  animateConversation(tl,fade,set);
  window.__timelines={tierra:tl};
  </script></html>`;
}
