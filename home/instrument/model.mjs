// Run from instrument/. ANATOMY_KIT points to the kit directory of the pinned Anatomy checkout.
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
const A=await import(pathToFileURL(join(process.env.ANATOMY_KIT,'iso-kit.mjs')));
const P={origin:[350,300],azimuth:56,elevation:34,scale:1.06};
const xy=(...v)=>A.iso(v,P).map(n=>+n.toFixed(2));
const ink='#16191c', peach='#ffc08a', white='#fff9e9', copper='#d99065';
const path=(d,stroke,width=.7,fill='none',more='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${more}/>`;
const line=(pts,c,w,fill,more)=>path(A.pathOf(pts.map(p=>xy(...p))),c,w,fill,more);
const group=(id,s)=>`<g id="${id}">${s}</g>`;
const grad=(id,colors,x=100,y=90)=>`<linearGradient id="${id}" x2="${x}%" y2="${y}%">${colors.split(' ').map((c,i,l)=>`<stop offset="${100*i/(l.length-1)}%" stop-color="#${c}"/>`).join('')}</linearGradient>`;
const defs=`<defs>
${grad('brass','7b3b21 e79561 ffd5a2 a95432 ffc58c b66642',100,20)}
${grad('metal','4d5458 939595 e8e2d6 878d91 4c5156 cac3b8',100,40)}
${grad('milled','474b4d 323639 232629 3f4346',45,99)}
${grad('deck','55595a 404548 303538 363839')}
${grad('enamel','fffbee d3cfc5 fff8ea bcb5a8',30,100)}
${grad('paint','8e442c e7a16d fab981 d47448 b35836',90,85)}
${grad('glass','16212a 38454b 637078 303d42 12181c',55,100)}
${grad('box','efca99 d39a67 c18451')}
<filter id="cast" x="-40%" y="-55%" width="200%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="contact" x="-30%" y="-60%" width="190%" height="230%"><feGaussianBlur stdDeviation="3"/></filter>
<pattern id="brush" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><path d="M0 0H4" stroke="#fff" opacity=".07" stroke-width=".65"/></pattern>
</defs>`;
const finishes={
  copper:['brass','#71361f','#b56941','#ffce98'],steel:['metal','#363c40','#717778','#e5dfd1'],
  carbon:['milled','#111416','#1e2022','#74797b'],plate:['deck','#16191c','#25292c','#999a95'],
  ivory:['enamel','#87857e','#d3d0c7','#fffbea'],paint:['paint','#9c4423','#d87545','#ffe0b2'],
  box:['box','#9d6239','#c98c56','#fde0b4'],rubber:['milled','#101213','#16181a','#393d40']
};
function solid(p,material){
  const [grad,dark,light,lip]=finishes[material];
  const faces=p.shades.map((d,i)=>d?path(d,'none',0,i<2?light:dark):'').join('');
  return path(p.fill,'#0c0e1090',.8,dark)+faces+path(p.top,lip,.7,'url(#'+grad+')')+
    (material==='plate'?path(p.top,'none',0,'url(#brush)'):'')+path(p.bevel||p.crease,lip,.55,'none','opacity=".6"');
}
const plan=(x,y,w,d,r)=>({x,y,w,d,r});
const block=(x,y,z,w,d,h,r,m)=>solid(A.slabOf(plan(x,y,w,d,r),z,h,P,4,Math.min(h/4,r/3,1)),m);
const disc=(x,y,z,r,h,m)=>solid(A.cylinder(x,y,r,z,h,P,40,.4),m);
const outline=(x,y,z,w,d,r,c,width=1)=>path(A.planOutline(plan(x,y,w,d,r),z,P,6),c,width);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const shadow=(x,y,z,w,d,r,soft=false)=>path(A.planOutline(plan(x,y,w,d,r),z,P),'none',0,'#07090b',`opacity=".8" filter="url(#${soft?'cast':'contact'})"`);
function screw(x,y,z,r=3){
  return path(A.ring(x,y,r+1,z,P,14),'#858686',.65,ink)+path(A.ring(x,y,r,z,P,14),'none',0,'url(#metal)')+line([[x-r*.75,y,z],[x+r*.75,y,z]],ink,1.35);
}
function base(){
  let s=shadow(-211,-153,-18,442,346,32,true);
  for(const [z,h,inset,m] of [[-15,8,6,'rubber'],[-7,3,3,'copper'],[-4,13,0,'carbon']])
    s+=block(-220+inset,-172+inset,z,440-2*inset,344-2*inset,h,24,m);
  s+=outline(-215,-167,9.2,430,334,20,'#151719',1.5)+outline(-213,-165,9.3,426,330,18,'#727370',.6);
  for(const x of [-202,202])for(const y of [-154,154])s+=screw(x,y,9.5,5);
  for(const y of [-155,156])s+=repeat(73,i=>line([[i*5-180,y,9.5],[i*5-180,y+(y<0?1:-1)*(i%6?3:6),9.5]],i%6?'#7f8280':peach,.85));
  return s;
}
function carrier(x,y,w,d){
  let s=shadow(x+2,y+3,9,w,d,15);
  s+=block(x+3,y+3,10,w-6,d-6,6,11,'rubber');
  s+=block(x,y,16,w,d,3,12,'copper')+block(x,y,19,w,d,10,12,'plate');
  s+=group('edge-'+(w===384?'rig':x<0?'load':'time'),outline(x+1,y+1,29,w-2,d-2,12,peach,2.4));
  s+=outline(x+5,y+5,29.3,w-10,d-10,9,ink,1.1);
  for(const X of [x+11,x+w-11])for(const Y of [y+11,y+d-11])s+=screw(X,Y,29.5);
  return s;
}
// The trailer is long-axis X. The cab, wheels and bulkhead each have their own visible face.
function wheel(x,y){
  const [u,v]=xy(x,y,46);
  return `<g transform="translate(${u} ${v})">
    <g transform="translate(4 -3)"><ellipse rx="17.3" ry="20.4" fill="#111416"/></g>
    <g transform="matrix(1.112 .419 0 1.113 0 0)">
    <circle r="16.5" fill="#121518" stroke="#434444"/><circle r="13.5" fill="none" stroke="#444"/>
    <circle r="10.4" fill="url(#metal)"/><circle r="7.6" fill="#292c2d"/>
    ${repeat(8,i=>`<circle cx="5.5" r="1" fill="#dfd3bd" transform="rotate(${i*45})"/>`)}
    <circle r="3.8" fill="url(#brass)"/></g></g>`;
}
function truck(){
  let s=shadow(-164,-114,30,349,74,9,true);
  s+=block(-165,-107,45,337,44,9,2,'rubber');
  for(const x of [-146,-110,60,96,157])s+=wheel(x,-49);
  s+=block(-175,-121,62,224,72,5,2,'steel');
  s+=block(-175,-121,67,224,72,65,3,'ivory');
  s+=block(-176,-122,132,226,74,3,2,'ivory');
  s+=repeat(30,i=>line([[-169+i*7.25,-48.7,71],[-169+i*7.25,-48.7,129]],'#777871',.8)+line([[-168+i*7.25,-48.7,71],[-168+i*7.25,-48.7,129]],white,.85));
  s+=repeat(10,i=>line([[-172+i*22,-48,65],[-161+i*22,-48,65]],'#b75832',2.2));
  s+=repeat(15,i=>line([[-170+i*14.5,-114,135.4],[-170+i*14.5,-55,135.4]],'#aca9a3',.75));
  s+=`<g transform="${A.sideMatrix([-125,-48],116,P,'left')}"><rect width="76" height="34" rx="2" fill="#2c3033"/><text x="38" y="25" text-anchor="middle" fill="#ffe2c2" font-family="Arial" font-weight="bold" font-size="23" letter-spacing="2">T-17</text></g>`;
  s+=block(-10,-69,39,12,10,23,1,'steel')+block(-15,-70,38,18,12,3,1,'carbon');
  s+=block(77,-119,62,55,69,52,5,'paint')+block(80,-118,114,47,67,6,4,'paint');
  s+=block(108,-117,68,31,65,33,3,'paint');
  s+=block(130,-115,61,46,61,21,5,'paint');
  s+=line([[139,-111,100],[139,-56,100],[139,-56,83],[139,-111,83],[139,-111,100]],'#d7b08c',1.3,'url(#glass)');
  s+=line([[111,-50,99],[135,-50,99],[135,-50,83],[111,-50,83],[111,-50,99]],'#4c372b',1.1,'url(#glass)');
  s+=line([[105,-49,110],[105,-49,66],[132,-49,66],[132,-49,82]],'#733920',1.3);
  s+=block(110,-50,76,8,2,2,.8,'steel')+block(127,-46,82,5,4,12,1,'steel');
  s+=block(113,-63,42,19,16,18,3,'steel')+block(109,-57,38,27,12,5,1,'carbon');
  s+=block(176,-104,52,3,39,27,1,'steel');
  s+=repeat(8,i=>line([[180,-100+i*4.5,55],[180,-100+i*4.5,76]],ink,1.7));
  s+=block(174,-118,44,9,68,7,2,'steel');
  for(const y of [-114,-63])s+=block(176,y,59,4,9,5,1,'ivory');
  s+=block(71,-52,65,5,5,53,2,'steel');
  s+=repeat(5,i=>block(127,-110+i*12,115,2,4,2,1,'copper'));
  s+=line([[139,-85,84],[139,-85,99]],'#2d3134',1.6);
  s+=line([[84,-48,98],[98,-48,98],[98,-48,91],[84,-48,91],[84,-48,98]],'#bb7042',.8,'url(#glass)');
  s+=repeat(4,i=>line([[143+i*3,-54,67],[143+i*3,-54,75]],'#824325',1.6));
  s+=line([[81,-48,71],[106,-48,71],[112,-48,68],[130,-48,68]],'#ffc480',2.6);
  return s;
}
function parcel(x,y,z,w,d,h){
  let s=block(x,y,z,w,d,h,1,'box');
  const middle=x+w/2;
  s+=line([[middle,y+1,z+h],[middle,y+d,z+h],[middle,y+d,z+1]],'#f6cd9c',9);
  s+=line([[middle,y+1,z+h],[middle,y+d,z+h]],'#a9704a',.85);
  s+=`<g transform="${A.sideMatrix([x+5,y+d],z+h-6,P,'left')}"><rect width="23" height="13" fill="#f6f2e8"/>${repeat(10,i=>`<path d="M${i*2+2} 2v8" stroke="#292928" stroke-width="${i%3?1:1.6}"/>`)}</g>`;
  return s;
}
function shipment(){
  let s=shadow(-163,43,29,122,88,4,true);
  for(const x of [-160,-108,-56])s+=block(x,38,30,18,88,9,1,'box');
  s+=repeat(6,i=>block(-165,38+i*15,39,132,13,4,1,'box'));
  s+=parcel(-158,44,43,58,77,37)+parcel(-98,44,43,58,77,37);
  s+=parcel(-145,48,80,88,68,35);
  for(const x of [-130,-73]){
    s+=line([[x,49,115.5],[x,116,115.5],[x,116,81],[x,122,80],[x,122,43],[x,127,41]],'#333539',5);
    s+=line([[x-1,50,116],[x-1,116,116],[x-1,116,81]],'#717476',.9);
    s+=block(x-3,116,88,6,2,6,.6,'steel');
  }
  return s;
}
function dial(){
  const [x,y]=[104,80];
  let s=shadow(46,24,30,120,116,58,true);
  for(const [r,z,h,m] of [[58,29,6,'carbon'],[56,35,7,'steel'],[54,42,4,'copper'],[51,46,2,'carbon'],[48,48,1,'ivory']])
    s+=disc(x,y,z,r,h,m);
  s+=path(A.knurl(x,y,56,35.2,41.9,124,P),'#161819',1.05);
  const ticks=A.radialTicks(x,y,45,60,5,49.5,[4,9],P);
  s+=path(ticks.major,ink,2.2)+path(ticks.minor,'#565754',1);
  s+=`<g transform="${A.topMatrix([x,y],50,P)}"><path d="M36.37 -21A42 42 0 0 1 42 0" fill="none" stroke="#be643a" stroke-width="5"/>
  <g id="hour-hand" transform="rotate(60)"><path d="M-2 8L-2 -23 0 -35 2 -23 2 8Z" fill="#23272b"/></g>
  <path d="M-1 8V-39H1V8Z" fill="#a9562f"/></g>`;
  return s+disc(x,y,50,5,2,'copper')+screw(x,y,52,2);
}
const records=[
  ['rig',-192,-143,384,115,truck],
  ['load',-192,20,171,123,shipment],
  ['time',21,20,171,123,dial]
];
let chassis=base(),objects='';
for(const [id,x,y,w,d,subject] of records){
  chassis+=block(x+2,y+2,9,w-4,d-4,1,15,'rubber');
  objects+=group('part-'+id,carrier(x,y,w,d)+subject());
}
const routes=[[[65,-28,10],[65,-6,10],[0,-6,10]],[[-70,20,10],[-70,-6,10],[0,-6,10]],[[21,68,10],[0,68,10],[0,-6,10]]];
let links='';
routes.forEach((pts,i)=>{
  links+=line(pts,ink,11)+line(pts,'url(#brass)',6)+line(pts,'#674028',2.8)+line(pts,peach,3,'none',`class="current" pathLength="1" stroke-dasharray="1" id="wire-${i}"`);
});
links+=disc(0,-6,10,16,7,'steel')+disc(0,-6,17,13,3,'carbon')+disc(0,-6,20,9,3,'copper')+group('ready-light',path(A.ring(0,-6,8,23.3,P),'none',0,'#ffdfab'));
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-52 -70 804 645" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${defs}${chassis}${links}${objects}</svg>`;
if(/NaN|undefined|\[object/.test(svg)) throw Error('Invalid projection');
writeFileSync('assembly.svg',svg);
