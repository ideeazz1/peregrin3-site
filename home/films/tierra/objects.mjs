import {readFileSync} from 'node:fs';
import {parts} from '../../instrument/parts.mjs';
const {truck,shipment,dial,disc,shadow,screw,block,path,xy,outline,line,group,P,defs,A,repeat,finishes,wheel}=parts({tierra:true});
finishes.indigo=['ocean','#172733','#243b50','#708493'];
finishes.marble=['paper','#bdafa1','#dacfc1','#fefcf4'];
function record(x,y,w,d) {
  let s=shadow(x+5,y+5,13,w,d,14,true);
  for (const [h,t,m] of [[17,4,'indigo'],[21,2,'copper'],[23,6,'marble']])
    s+=block(x,y,h,w,d,t,12,m);
  s+=outline(x+4,y+4,29.3,w-8,d-8,8,'#bdafa1',.85);
  for(const X of [x+10,x+w-10])for(const Y of [y+10,y+d-10])s+=screw(X,Y,29.5,2);
  return s;
}
const truckSvg=record(-195,-141,390,115)+truck();
const palletSvg=record(-183,23,165,118)+shipment();
const clockSvg=record(28,12,152,136)+dial();
let data=shadow(-52,-52,0,124,124,60,true);
for(let i=0;i<3;i++){
  let z=6+i*31,s=disc(0,0,z,72,23,'indigo')+disc(0,0,z+23,72,3,'copper')+disc(0,0,z+26,71,3,'marble');
  // Activity lamps sit on the forward face of each data layer.
  for(let k=0;k<3;k++){
    const a=1.23+k*.105,[x,y]=xy(72*Math.cos(a),72*Math.sin(a),z+14);
    s+='<circle cx="'+x+'" cy="'+y+'" r="2.35" fill="'+(k===0?'#d99065':'#f4f2ea')+'"/>';
  }
  if(i===2){
    s+=path(A.ring(0,0,63,z+29.2,P,64),'#bcb1a1',1);
    s+=path(A.ring(0,0,57,z+29.2,P,64),'#e5ded3',1);
    s+='<g transform="'+A.topMatrix([-33,-27],z+29.5,P)+' scale(0.202)" fill="#243b50">'+readFileSync(new URL('../../assets/peregrin3-p-copper.svg',import.meta.url),'utf8').split('<rect')[1].split('/>').slice(1).join('/>').replace('</svg>','').replace('#EDF5FA','#243b50')+'</g>';
  }
  data+=group('record'+i,s);
}
const art={defs:defs.replace('</defs>','<linearGradient id="ocean"><stop stop-color="#243b50"/><stop offset="1" stop-color="#485864"/></linearGradient><linearGradient id="paper" x2=".7" y2=".65"><stop stop-color="#fffef8"/><stop offset="1" stop-color="#e5ded3"/></linearGradient></defs>'),truckSvg,palletSvg,clockSvg,data};

// Each instrument is centred on (350, 250). The pickup bed is open and the
// cab has separate side glazing, windscreen, mirrors and visible axles.
function pickup(){
  let s=record(-155,-74,310,148)+shadow(-122,-45,30,258,95,12,true);
  s+=block(-120,-36,46,245,71,15,4,'rubber');
  s+=block(-127,-46,56,253,92,30,6,'paint');
  s+=block(-122,-43,86,73,86,3,3,'indigo');
  for(const y of [-46,41])s+=block(-127,y,86,85,5,6,2,'paint');
  s+=block(-127,-43,86,6,86,6,2,'paint');
  s+=block(-47,-44,85,104,88,38,5,'paint');
  s+=block(-44,-41,122,98,82,6,5,'paint');
  const glass=(pts)=>line([...pts,pts[0]],'#e2bda1',1.8,'url(#glass)');
  s+=glass([[-40,45,119],[0,45,119],[0,45,92],[-40,45,92]]);
  s+=glass([[5,45,119],[51,45,119],[72,45,92],[5,45,92]]);
  s+=glass([[54,41,121],[54,-41,121],[80,-41,90],[80,41,90]]);
  s+=block(72,-44,83,54,88,6,4,'paint');
  s+=block(125,-35,60,4,70,21,2,'indigo')+block(126,-46,51,6,92,8,2,'steel');
  for(const y of [-44,30])s+=block(126,y,73,5,14,8,2,'ivory');
  for(const y of [-24,-12,0,12,24])s+=line([[129,y,63],[129,y,78]],'#667481',1.5);
  for(const x of [-44,2,66])s+=line([[x,46,60],[x,46,90]],'#763e2b',1);
  for(const x of [-37,10])s+=block(x,46,82,11,2,3,1,'steel');
  s+=block(51,46,92,10,9,9,2,'indigo')+block(-56,43,48,122,9,6,2,'steel');
  s+=block(-127,43,66,8,4,15,1,'copper');
  for(const x of [-85,91]){
    s+='<g transform="translate('+xy(x,48,54).join(' ')+') scale(1.36) translate('+xy(x,48,46).map(v=>-v).join(' ')+')">'+wheel(x,48)+'</g>';
  }
  return s;
}
function top(x,y,z,svg){
  return '<g transform="'+A.topMatrix([x,y],z,P)+'">'+svg+'</g>';
}
function file(kind){
  let s=record(-88,-83,176,166)+block(-63,-73,30,126,146,5,5,'indigo');
  s+=block(-58,-68,35,116,136,3,2,'ivory');
  const rule=(y,w,h=3,c='#a2988b')=>'<rect x="0" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
  const body=rule(0,58,10,'#243B50')+rule(19,31,4,'#D99065')+repeat(4,i=>rule(35+i*10,[90,72,80,53][i]));
  return s+top(-45,-52,39,body+(kind==='signed'?
    '<path class="signature" d="M0 98Q22 40 17 87T33 85Q29 104 46 88T73 90L86 85" fill="none" stroke="#ad6448" stroke-width="3.6"/>':
    rule(80,88,2)+rule(89,34,8,'#243B50')+rule(89,25,8,'#AD6448').replace('x="0"','x="63"')));
}
function tiles(){
  let s=record(-91,-76,182,152);
  for(let i=0;i<6;i++){
    const x=-72+i%3*49,y=-49+Math.floor(i/3)*50;
    const tile=block(x,y,30,46,47,9,1,'ivory')+top(x,y,40,
      '<path d="M1 23Q22 23 23 1Q24 23 45 23Q24 24 23 46Q22 24 1 23" fill="'+(i%2?'#243b50':'#ad6448')+'"/><circle cx="23" cy="23" r="4" fill="#efd8b9"/>');
    s+=i===5?group('extraTile',tile):tile;
  }
  return s;
}
function calendar(){
  let s=record(-86,-74,172,148)+block(-71,-57,30,142,114,29,6,'ivory')+block(-71,-57,59,142,28,3,4,'paint');
  for(const x of [-53,52])s+=disc(x,-45,62,5,7,'steel');
  for(let i=0;i<28;i++)s+=disc(-54+i%7*18,-16+Math.floor(i/7)*18,60,i===16?8:3.4,2,i===16?'copper':'indigo');
  return s;
}
function website(){
  return record(-116,-62,232,124)+block(-39,-20,29,78,40,5,5,'steel')+block(-8,-6,33,16,12,45,3,'steel')+
    block(-95,-9,51,190,13,125,6,'indigo')+
    `<g transform="${A.sideMatrix([-89,5],170,P,'left')}">
    <rect width="178" height="113" rx="4" fill="#fffdf7"/><path d="M1 18H177" stroke="#e5ded3" stroke-width="2"/>
    <circle cx="9" cy="9" r="3" fill="#ad6448"/><circle cx="19" cy="9" r="3" fill="#d99065"/>
    <path d="M37 9H161" stroke="#e5ded3" stroke-width="5"/>
    <g class="listing"><rect x="9" y="29" width="73" height="52" rx="3" fill="#e5ded3"/>
    <path d="M15 53H35L38 42H58L65 52L76 55V64H15Z" fill="#AD6448"/><path d="M40 45H56L60 52H39Z" fill="#243B50"/>
    <circle cx="27" cy="64" r="6" fill="#23272B"/><circle cx="63" cy="64" r="6" fill="#23272B"/>
    <text x="92" y="49" font-family="Outfit" font-size="20" font-weight="600" fill="#243b50">T-218</text>
    <text x="92" y="70" font-family="Inter" font-size="15" fill="#243b50">$31,900</text>
    <path d="M10 93H161" stroke="#e5ded3" stroke-width="5"/></g>
    <g class="removed" opacity="0"><circle cx="89" cy="65" r="32" fill="#243B50"/><path d="M73 64L84 76L106 52" stroke="#D99065" stroke-width="6" fill="none"/></g></g>`;
}
function key(){
  return record(-91,-60,182,120)+block(-9,-10,31,84,20,5,2,'steel')+
    block(-65,-32,32,72,64,17,15,'indigo')+disc(-33,0,49,15,3,'copper')+disc(-33,0,52,11,2,'indigo')+
    repeat(3,i=>block(30+i*15,10,31,9,8,5,1,'steel'));
}
function phone(){
  return record(-74,-101,148,202)+block(-54,-90,30,108,180,9,14,'indigo')+
    block(-48,-83,39,96,166,2,11,'ivory')+top(-39,-63,42,
    '<rect width="67" height="29" rx="7" fill="#243B50"/><rect x="13" y="37" width="62" height="29" rx="7" fill="#D99065"/><path d="M10 14H45M23 51H65" stroke="#F4F2EA" stroke-width="4"/><circle cx="39" cy="106" r="20" fill="#243B50"/><path d="M29 106L36 113L50 99" stroke="#f4f2ea" stroke-width="4" fill="none"/>');
}
// The auction car, wash kit and camera share the same bench and projection.
function sedan(){
  let s=record(-163,-78,326,156)+shadow(-135,-46,30,280,100,26,true);
  const body=(pts,fill,edge='#647888',w=1)=>line([...pts,pts[0]],edge,w,fill);
  s+=block(-134,-40,49,270,80,14,6,'rubber');
  s+=block(-141,-50,55,286,100,31,16,'indigo');
  s+=body([[-138,43,84],[-115,50,89],[72,50,90],[140,46,80],[144,46,61],[112,50,59],[-113,50,60],[-138,47,65]],'url(#ocean)');
  s+=body([[-133,45,86],[-133,-45,86],[-52,-39,124],[28,-39,124],[86,-47,89],[86,47,89],[28,39,124],[-52,39,124]],'#354e64');
  s+=body([[-116,44,91],[-116,-44,91],[-52,-39,124],[-52,39,124]],'url(#glass)');
  s+=block(-52,-40,122,85,80,4,9,'indigo');
  s+=body([[33,-40,124],[80,-44,89],[80,44,89],[33,40,124]],'url(#glass)','#a3b6bf');
  s+=body([[82,45,89],[82,-45,89],[135,-41,84],[143,-31,81],[143,31,81],[135,41,84]],'url(#ocean)');
  s+=body([[-98,47,91],[-47,41,120],[-13,41,120],[-13,48,91]],'url(#glass)','#92a5ae');
  s+=body([[-8,48,91],[-8,41,120],[29,41,120],[71,47,91]],'url(#glass)','#aebbc3');
  s+=line([[-109,48,89],[79,48,89]],'#d0d6d6',1.6);
  for(const x of [-65,-10,67])s+=line([[x,51,89],[x+3,51,76],[x,51,60]],'#1a2730',1);
  for(const x of [-59,-2])s+=block(x,51,81,12,2,2,1,'steel');
  s+=block(57,48,90,13,10,6,2,'indigo');
  s+=block(-140,35,75,18,12,7,2,'paint');
  s+=block(143,-32,60,4,64,15,3,'rubber')+block(144,-38,54,4,76,4,2,'indigo');
  for(const y of [-42,20])s+=block(142,y,75,4,22,5,2,'ivory');
  s+=block(148,-12,63,2,24,8,1,'ivory');
  for(const x of [-91,94]){
    s+='<g transform="translate('+xy(x,51,54).join(' ')+') scale(1.32) translate('+xy(x,51,46).map(v=>-v).join(' ')+')">'+wheel(x,51)+'</g>';
  }
  return s;
}
function wash(){
  let s=record(-96,-74,192,148);
  s+=disc(-32,0,30,40,62,'indigo')+disc(-32,0,92,42,6,'copper')+disc(-32,0,98,36,1,'ivory');
  for(const [x,y,r] of [[-53,-8,13],[-23,-8,20],[-39,11,16],[-12,13,9],[-51,-2,8]]){
    const [u,v]=xy(x,y,104);
    s+='<circle cx="'+u+'" cy="'+v+'" r="'+r+'" stroke="#c5c1b8" fill="url(#paper)"/>';
  }
  s+=disc(33,-27,30,20,53,'ivory')+disc(33,-27,83,11,19,'ivory')+block(22,-36,102,35,18,14,4,'paint');
  s+=block(12,8,30,65,42,13,6,'paint')+block(12,8,43,65,42,5,4,'ivory');
  return s;
}
function camera(){
  let s=record(-100,-75,200,150);
  s+=block(-74,-45,30,145,62,79,8,'indigo')+block(-73,-45,102,144,62,9,6,'steel');
  s+=block(-23,-39,111,51,45,16,5,'indigo')+disc(-52,-20,111,11,8,'copper')+disc(45,-24,111,14,9,'carbon');
  s+=block(-73,13,33,23,12,67,5,'carbon');
  for(const [y,r,fill] of [[19,36,'#10181e'],[27,36,'#475465'],[36,36,'#1d2a33'],[38,35,'url(#brass)'],[43,32,'#172027'],[44,26,'url(#glass)'],[45,16,'#152635']]){
    const [cx,cy]=xy(3,y,70);
    s+='<ellipse transform="translate('+cx+' '+cy+') matrix(.88 .33 0 .88 0 0)" rx="'+r+'" ry="'+r+'" fill="'+fill+'"/>';
  }
  const [cx,cy]=xy(0,46,78);
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="4" fill="#fff" opacity=".67"/>';
  return s+block(47,17,90,13,3,6,2,'ivory');
}
export default {...art,sedan:sedan(),wash:wash(),camera:camera(),pickup:pickup(),site:website(),key:key(),invoice:file('bill'),signed:file('signed'),tiles:tiles(),calendar:calendar(),phone:phone()};
