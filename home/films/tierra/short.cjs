// Five-second films each follow one record through a specific decision.
const scene=require('./sierra.cjs');
module.exports=function short({art,id,lang,size:[w,h]}){
  const t=(en,es)=>lang==='en'?en:es;
  const handoff=id==='platform-handoff';
  const stories={
    dispatch:{
      line:t('Back to Dallas empty?','¿A Dallas sin carga?'),
      labels:t(['T-17 · Waco','Free at 2 PM','Pickup at 3 PM'],['T-17 · Waco','Libre a las 2','Recogida a las 3']),
      result:t('Review the $425 load.','Revisa la carga de $425.'),
      parts:[['truckSvg',245,398,.805,409,172],['clockSvg',618,408,.94,404,375],['palletSvg',934,401,.975,177,257]]
    },
    ana:{
      line:t('Ana came in for taxes.','Ana vino por sus impuestos.'),
      labels:t(['Ana’s file','Delivery truck','June renewal'],['Expediente','Camioneta','Vence en junio']),
      result:t('Ask Ana about renewing.','Pregúntale si quiere renovar.'),
      parts:[['invoice',165,418,.91],['pickup',558,405,1.014],['calendar',954,400,.945]]
    },
    builder:{
      line:t('Extra tile. Same invoice?','¿Más azulejo al mismo precio?'),
      labels:t(['Extra tile','Signed change','Invoice'],['Más azulejo','Autorización','Factura']),
      result:t('Review the extra work before billing.','Revisa el cambio antes de cobrar.'),
      parts:[['tiles',184,420,1.01],['signed',558,392,1.035],['invoice',935,398,1.035]]
    },
    'platform-handoff':{
      parts:[['invoice',710,262,.84],['signed',979,201,.84],['invoice',1246,254,.84]]
    }
  };
  const {line,labels,result,parts}=stories[id];
  const item=([key,x,y,k,u=350,v=250],i)=>{
    const obj=(i===2&&key==='invoice'?art[key].replace('<rect x="0" y="80"', '<rect class="charge" x="0" y="71" width="91" height="6" fill="#AD6448"/><rect x="0" y="80"'):art[key]).replace(/ id="extraTile"/,' class="tile"');
    return `<g transform="translate(${x} ${y}) scale(${k}) translate(${-u} ${-v})"><g id="item${i}">${obj}</g></g>`;
  };
  const road=handoff?'M700 267C825 267 813 189 979 205S1120 332 1255 258':
    'M-40 553C112 535 103 398 194 404S377 505 554 416C727 323 717 489 938 404';
  return `<!doctype html><meta charset="utf-8"><style>
    @font-face{font-family:Outfit;src:url(outfit.woff2);font-weight:100 900}
    body{margin:0;color:#23272b;background:#f4f2ea}
    text{font:560 38px Outfit;fill:#243b50;letter-spacing:-.8px;text-anchor:middle}
    #item0 text{font:bold 23px Outfit;fill:#ffe2c2}
    .heading{font-size:65px;letter-spacing:-2px}.result{font-size:51px;fill:#995135;letter-spacing:-1.5px}
    svg{display:block}
  </style><script src="gsap.min.js"></script>
  <main data-composition-id="tierra" data-width="${w}" data-height="${h}" data-fps="24" data-duration="5">
  <svg viewBox="0 0 ${w} ${h}" stroke-linejoin="round" stroke-linecap="round">
    ${scene(w,h,false)}${art.defs}
    <g id="world"><path id="road" d="${road}" fill="none" stroke="#ad6448" stroke-width="4" pathLength="1"/>
      <circle id="dot" r="12" fill="#d99065" stroke="#fff" stroke-width="4"/>
      ${parts.map(item).join('')}
    </g>
    ${handoff?'':`<g id="words">
      <text class="heading" x="560" y="145">${line}</text>
      ${labels.map((word,i)=>'<text id="tag'+i+'" x="'+parts[i][1]+'" y="600">'+word+'</text>').join('')}
      <text class="result" x="560" y="743">${result}</text></g>`}
  </svg></main>
  <script>
    const tl=gsap.timeline({paused:true}),hand=${handoff},road=document.querySelector('#road');
    gsap.set(road,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1}});
    tl.to(road,{attr:{'stroke-dashoffset':0},duration:3.26,ease:'sine.inOut'},.14);
    const length=road.getTotalLength();
    for(let i=0;i<=96;i++){
      const pos=road.getPointAtLength(length*(.5-.5*Math.cos(Math.PI*i/96)));
      tl.to('#dot',{x:pos.x,y:pos.y,duration:i?3.26/96:0,ease:'none'},.14+Math.max(0,i-1)*3.26/96);
    }
    gsap.set('#dot',{opacity:0});
    tl.to('#dot',{opacity:1,duration:.2},.14).to('#dot',{opacity:0,duration:.24},3.25);
    tl.from('#world',{scale:1.09,transformOrigin:'14% 52%',duration:3.75,ease:'sine.inOut'},0);
    tl.to('#sierra2',{x:-24,duration:5},0).to('#sierra3',{x:-47,duration:5},0).to('#west',{y:-12,duration:5},0);
    for(let i=1;i<=2;i++){
      const at=i===1?1.03:2.65;
      tl.from('#item'+i,{opacity:0,y:-31,duration:.65,ease:'power2.out'},at);
      if(!hand)tl.from('#tag'+i,{opacity:0,y:9,duration:.4},at+.23);
    }
    if(document.querySelector('.charge'))tl.from('.charge',{attr:{width:0},duration:.49},3.07);
    if(document.querySelector('.tile'))tl.from('.tile',{opacity:0,y:-56,duration:.64},.12);
    if(document.querySelector('.signature'))tl.fromTo('.signature',{attr:{pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1}},{attr:{'stroke-dashoffset':0},duration:.84},1.62);
    if(document.querySelector('#hour-hand'))tl.fromTo('#hour-hand',{attr:{transform:'rotate(0)'}},{attr:{transform:'rotate(60)'},duration:.9},1.31);
    if(!hand)tl.from('.result',{opacity:0,y:9,duration:.38},3.26);
    window.__timelines={tierra:tl};
  </script>`;
};
