// Run from instrument/. Set ANATOMY_KIT to the pinned kit directory.
import {writeFileSync} from 'node:fs';
import {parts} from './parts.mjs';
const {truck,shipment,dial,disc,block,path,line,group,P,defs,A,base,carrier,ink,peach}=parts();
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
