/* Bid Flight hero film: spot the bid, lock on, win the work.
   One clock drives an SVG scene so every word can switch language. */
(()=>{
const INK='#1F3A5F',BLK='#141413',TEAL='#1E8F99',RED='#FF5A45',PAPER='#FFFDF6',GOLD='#FFC93C';
const cl=v=>Math.min(1,Math.max(0,v)),ez=p=>{p=cl(p);return p*p*(3-2*p)},eo=p=>1-(1-cl(p))**3,ei=p=>cl(p)**2.2,L=(a,b,p)=>a+(b-a)*p,f=n=>n.toFixed(2);
const WORDS={en:{bid:'BID',won:'WON'},es:{bid:'LICITACIÓN',won:'GANADO'}};
let w=WORDS.en,svg,dyn,enter,route,draw;
const ENTER='M-70 345 C30 335 140 322 202 298';
const ROUTE='M202 298 C310 244 445 190 436 109 C428.8 46 346 31.6 302.8 71.2 C270.4 100 266.8 172 270.4 244 C274 307 284.8 352 317.2 388 L538 432';
const BIDS=[{x:140,y:432,top:520,at:.9},{x:352,y:404,top:528,at:1.5},{x:565,y:440,top:540,at:2.1}];
const T=BIDS[2];
function pt(path,p,dp=.004){const n=path.getTotalLength(),a=path.getPointAtLength(n*cl(p)),b=path.getPointAtLength(n*cl(p+dp)),c=path.getPointAtLength(n*cl(p-dp));
 return {x:a.x,y:a.y,ang:Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI}}
function falcon(x,y,ang,flap,tuck,speed,s=.36){
 const up=flap,lines=speed>0?`<g stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${f(.9*speed)}"><path d="M-60 -86H-230"/><path d="M-60 88H-210"/><path d="M-260 0H-380"/></g>`:'';
 return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)}) scale(${s})">${lines}
 <g transform="rotate(${f(-up*.5)} 40 10) scale(${f(L(1,.7,tuck))} 1)"><path d="M70 18C0 56 -130 58 -300 40C-170 26 -70 18 20 8Z" fill="#2B4563"/></g>
 <path d="M-150 -10L-236 -8L-240 0L-236 10L-150 14Z" fill="#2B4563"/>
 <path d="M-180 0C-120 -46 40 -54 110 -26C142 -10 142 22 110 34C40 58 -120 46 -180 0Z" fill="#4A6A8F"/>
 <path d="M-150 16C-60 48 50 52 114 32C70 22 -40 14 -150 16Z" fill="#F6EEDD"/>
 <g stroke="#2B4563" stroke-width="4" stroke-linecap="round"><path d="M-100 28l6 8"/><path d="M-70 32l6 8"/><path d="M-40 35l6 8"/><path d="M-10 37l6 8"/><path d="M20 37l6 8"/><path d="M50 35l6 7"/></g>
 <g fill="${GOLD}" stroke="${BLK}" stroke-width="3"><ellipse cx="44" cy="46" rx="13" ry="7"/><ellipse cx="70" cy="42" rx="11" ry="6"/></g>
 <g transform="rotate(${f(up)} 40 -10) scale(${f(L(1,.7,tuck))} 1)"><path d="M70 -30C0 -64 -130 -62 -310 -30C-170 -20 -70 -8 20 -2Z" fill="#5B7EA6"/></g>
 <circle cx="116" cy="-4" r="50" fill="#1B2B40"/><path d="M118 6C128 -6 160 -4 166 14C168 34 150 50 130 48C118 40 112 20 118 6Z" fill="#fff"/>
 <path d="M128 -6C134 10 134 28 126 44" stroke="#1B2B40" stroke-width="16" stroke-linecap="round" fill="none"/>
 <circle cx="142" cy="-18" r="15" fill="${GOLD}"/><circle cx="144" cy="-18" r="11" fill="${BLK}"/><circle cx="148" cy="-22" r="3.5" fill="#fff"/>
 <path d="M124 -42L166 -30" stroke="${BLK}" stroke-width="7" stroke-linecap="round"/><path d="M156 -16C164 -18 168 -12 166 -4C162 0 158 0 154 -2Z" fill="${GOLD}"/>
 <path d="M164 -12C186 -10 196 2 190 18C184 8 176 6 164 6Z" fill="#9AAFC4" stroke="${BLK}" stroke-width="3" stroke-linejoin="round"/></g>`}
function doc(face,eyes,shake){const lab=w.bid,fs=lab.length>4?9.5:15;
 const front=`<path d="M-34 -42H22L34 -30V42H-34Z" fill="${PAPER}" stroke="${BLK}" stroke-width="4" stroke-linejoin="round"/><path d="M22 -42V-30H34Z" fill="#E9E2D0" stroke="${BLK}" stroke-width="4" stroke-linejoin="round"/>`;
 if(face==='won')return front+`<path d="M-16 -6L-4 8L18 -18" fill="none" stroke="${TEAL}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="rotate(-8 0 26)"><rect x="-28" y="16" width="56" height="20" rx="4" fill="none" stroke="${TEAL}" stroke-width="3.5"/><text x="0" y="31" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${w.won.length>4?11:14}" fill="${TEAL}">${w.won}</text></g>`;
 return front+`<g fill="${INK}"><path d="M-12 -24a12 12 0 0 1 24 0Z"/><rect x="-17" y="-24" width="34" height="4" rx="1"/><rect x="-14" y="-19" width="3.5" height="11"/><rect x="-5.5" y="-19" width="3.5" height="11"/><rect x="2.5" y="-19" width="3.5" height="11"/><rect x="11" y="-19" width="3.5" height="11"/><rect x="-18" y="-8" width="36" height="3.5" rx="1"/></g>
 ${eyes>0?`<g transform="translate(0 6) scale(${f(eyes)})"><circle cx="-10" cy="0" r="7" fill="#fff" stroke="${BLK}" stroke-width="2.5"/><circle cx="10" cy="0" r="7" fill="#fff" stroke="${BLK}" stroke-width="2.5"/><circle cx="-12" cy="-2" r="3" fill="${BLK}"/><circle cx="8" cy="-2" r="3" fill="${BLK}"/><ellipse cx="0" cy="13" rx="3.5" ry="4.5" fill="${BLK}"/></g>`
  :`<path d="M-20 4H20M-20 12H14" stroke="#B8C4D2" stroke-width="3.5" stroke-linecap="round"/>`}
 <g transform="rotate(-6 0 30)"><rect x="-26" y="22" width="52" height="15" rx="3" fill="none" stroke="${RED}" stroke-width="3"/><text x="0" y="33.5" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${fs}" fill="${RED}">${lab}</text></g>
 ${shake>0?`<path d="M44 -36c-5 7 -5 12 0 13c5 -1 5 -6 0 -13Z" fill="#7CC7FF" stroke="${BLK}" stroke-width="2" opacity="${f(shake)}"/>`:''}`}
function town(){const B=`stroke="${INK}" stroke-width="4" stroke-linejoin="round"`;
 return `<g><rect x="80" y="560" width="120" height="82" fill="${PAPER}" ${B}/><path d="M74 560H206L196 546H84Z" fill="#DCE8F2" ${B}/><path d="M112 546a28 28 0 0 1 56 0Z" fill="#DCE8F2" ${B}/><path d="M140 518V506" stroke="${INK}" stroke-width="4"/><path d="M140 506h14l-4 5 4 5h-14" fill="${RED}"/>
  <g fill="${INK}"><rect x="94" y="572" width="8" height="58"/><rect x="118" y="572" width="8" height="58"/><rect x="154" y="572" width="8" height="58"/><rect x="178" y="572" width="8" height="58"/></g></g>
 <g><rect x="286" y="572" width="132" height="72" fill="${PAPER}" ${B}/><path d="M278 574L352 528L426 574Z" fill="#F7D9A8" ${B}/><circle cx="352" cy="556" r="10" fill="#fff" ${B}/><path d="M352 550v6h5" stroke="${INK}" stroke-width="2.5" fill="none"/>
  <g fill="#BFE6F5" ${B}><rect x="300" y="590" width="22" height="20"/><rect x="382" y="590" width="22" height="20"/></g><rect x="340" y="604" width="24" height="40" fill="${TEAL}" ${B}/></g>
 <g><rect x="512" y="556" width="106" height="88" fill="${PAPER}" ${B}/><rect x="504" y="546" width="122" height="12" fill="#DCE8F2" ${B}/><path d="M565 546V522" stroke="${INK}" stroke-width="4"/><path d="M565 522h18l-5 6 5 6h-18" fill="${TEAL}"/>
  <g fill="#BFE6F5" ${B}>${[0,1,2].map(c=>[0,1].map(r=>`<rect x="${524+c*30}" y="${570+r*30}" width="20" height="18"/>`).join('')).join('')}</g></g>`}
function render(t){if(!dyn)return;
 const cloud=(t*7)%900;let o='';
 o+=`<circle cx="620" cy="92" r="56" fill="#FFE27A"/>
 <g fill="#fff"><path transform="translate(${f(cloud*.4-60)} 0)" d="M40 210a30 30 0 0 1 52 -22a40 40 0 0 1 74 14a26 26 0 0 1 6 50H50a26 26 0 0 1 -10 -42Z"/>
 <path transform="translate(${f(-cloud*.3)} 0)" d="M590 330a22 22 0 0 1 40 -16a28 28 0 0 1 52 10a20 20 0 0 1 4 36H598a20 20 0 0 1 -8 -30Z" opacity=".9"/></g>
 <path d="M-2400 650C-1200 640 -300 650 0 640C160 610 320 650 460 618C560 596 640 590 720 598C1200 610 2000 600 3000 604V1600H-2400Z" fill="#8FD3B6"/>${town()}
 <path d="M-2400 690C-1200 676 -300 684 0 676C200 656 420 684 720 662C1200 668 2000 660 3000 666V1600H-2400Z" fill="#6CC2A0"/>`;
 // the route is drawn as the falcon locks on
 const rd=ez((t-4.4)/2.0),fade=1-ez((t-9.4)/.8);
 if(rd>0&&fade>0)o+=`<path d="${ROUTE}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f(1-rd)}" fill="none" stroke="#3FCFDB" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" opacity="${f(.45*fade)}"/>
  <path d="${ROUTE}" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray=".3 11" stroke-linecap="round" opacity="${f(.6*fade*rd)}"/>`;
 // bids pop out of city hall, the school and the county building
 BIDS.forEach((b,i)=>{const a=eo((t-b.at)/.7);if(a<=0)return;const chosen=b===T,dim=chosen?1:L(1,.3,ez((t-3.1)/.6))*(1-ez((t-9.2)/.6));
  if(!chosen&&dim<=0)return;const bob=4*Math.sin(t*2.2+i*1.7),y=L(b.top,b.y,a)+bob;
  if(chosen&&t>=9.05)return;
  const shake=chosen?ez((t-4.2)/.4):0,sh=shake*(3*Math.sin(t*38)),eyes=chosen?eo((t-3.3)/.4):0;
  o+=`<g opacity="${f(dim)}" transform="translate(${f(b.x+sh)} ${f(y)}) rotate(${f(-8*shake+(chosen?0:bob*.6))}) scale(${f(L(.3,1,a)*.95)})">${doc('bid',eyes,shake)}</g>`});
 // target ring locks on
 const ri=eo((t-3.5)/.7),rOut=1-ez((t-9.1)/.4);
 if(ri>0&&rOut>0){const pulse=t>5.4&&t<7.2?.5+.5*Math.sin((t-5.4)*14):0,r=L(150,74,ri)-pulse*6,lock=ez((t-6.9)/.3);
  o+=`<g opacity="${f(ri*rOut)}" stroke="${RED}" stroke-linecap="round" fill="none"><circle cx="${T.x}" cy="${T.y}" r="${f(r)}" stroke-width="${f(5+lock*2)}" stroke-dasharray="${lock>.5?'none':'16 11'}" transform="rotate(${f(t*40)} ${T.x} ${T.y})"/>
   <path stroke-width="6" d="M${T.x} ${f(T.y-r-22)}v20M${T.x} ${f(T.y+r+2)}v20M${f(T.x-r-22)} ${T.y}h20M${f(T.x+r+2)} ${T.y}h20"/></g>`}
 // falcon
 let F='';
 if(t<3.7){const p=(t-.2)/3.4;if(p>0&&p<1){const x=L(-90,800,p),y=150+22*Math.sin(p*6);F=falcon(x,y,8*Math.cos(p*6),6*Math.sin(t*5),0,0,.3)}}
 else if(t<7.3){const p=eo((t-3.8)/1.3),q=pt(enter,p),h=ez((t-5.0)/.5);
  F=falcon(q.x,q.y+h*4*Math.sin(t*6),L(q.ang,-24,h),L(10,26,h)*Math.sin(t*(p<1?8:12)),0,0)}
 else if(t<9.05){const p=ei((t-7.3)/1.75),q=pt(route,p),sp=cl((p-.45)/.3);F=falcon(q.x,q.y,q.ang,(1-sp)*14*Math.sin(t*10),sp,sp)}
 else{const p=eo((t-9.6)/1.7),x=L(T.x-30,470,p),y=L(T.y-6,215,p)+4*Math.sin(t*6)*p,ang=L(30,-8,ez((t-9.05)/.5));
  const flip=ez((t-9.05)/.45),sx=Math.abs(Math.cos(Math.PI*flip)),face=flip<.5?'bid':'won';
  o+=`<g transform="translate(${f(x+26)} ${f(y+44)}) rotate(${f(-10+4*Math.sin(t*3))}) scale(${f(sx*.8)} .8)">${doc(face,1,0)}</g>`;
  F=falcon(x,y,ang,24*Math.sin(t*9)*p,0,0)}
 // impact burst
 const bp=(t-9.05)/1.4;if(bp>0&&bp<1){o+=`<circle cx="${T.x}" cy="${T.y}" r="${f(40+bp*120)}" fill="none" stroke="${GOLD}" stroke-width="${f(8*(1-bp))}"/>`;
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2,d=eo(bp)*(80+i%3*30),x=T.x+Math.cos(a)*d,y=T.y+Math.sin(a)*d+bp*bp*90;
   o+=`<rect x="${f(x-5)}" y="${f(y-3)}" width="10" height="6" rx="2" fill="${[TEAL,RED,GOLD,'#3FCFDB'][i%4]}" transform="rotate(${f(t*400+i*40)} ${f(x)} ${f(y)})" opacity="${f(1-bp)}"/>`}}
 dyn.innerHTML=o+F;
 const m=svg.querySelector('#reveal rect');if(m)m.setAttribute('width',f(720*rd+40));
}
window.BidFilm={DURATION:11.5,mount(el){svg=el;el.innerHTML=`<defs><mask id="reveal"><rect x="-40" y="-40" width="0" height="800" fill="#fff"/></mask></defs>
 <path id="bf-enter" d="${ENTER}" fill="none" visibility="hidden"/><path id="bf-route" d="${ROUTE}" fill="none" visibility="hidden"/><g id="bf-dyn"></g>`;
 dyn=el.querySelector('#bf-dyn');enter=el.querySelector('#bf-enter');route=el.querySelector('#bf-route')},lang(l){w=WORDS[l]||WORDS.en},render};
})();
