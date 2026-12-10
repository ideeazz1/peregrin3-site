/* Nido hero film: tax papers become a nest, three golden eggs, a falcon takes flight.
   Drawn in SVG from a single clock so the words can switch language. */
(()=>{
const CX=360,NY=540,N='#1A2634',G='#EAB338';
const cl=v=>Math.min(1,Math.max(0,v)),ez=p=>{p=cl(p);return p*p*(3-2*p)},eo=p=>1-(1-cl(p))**3,L=(a,b,p)=>a+(b-a)*p,f=n=>n.toFixed(2);
const DOCS={es:['W-2','1099','Recibo','W-2','1099-K','Renta','Recibo','1098','W-2','Gastos','1099','Recibo','ITIN','Millas','W-2','1095','Recibo','W-2'],
 en:['W-2','1099','Receipt','W-2','1099-K','Rent','Receipt','1098','W-2','Expenses','1099','Receipt','ITIN','Mileage','W-2','1095','Receipt','W-2']};
let docs=DOCS.es,svg;
const TW=18,twigC=['#7A4B26','#B97A3E','#5C3A1E','#D19A5B'];
function twig(i){if(i<5){const y=NY-38+i*7,w=300-i*12;return{d:`M${CX-w} ${y} Q${CX} ${y-95+i*10} ${CX+w} ${y}`,x:CX+(i%2?-1:1)*w*.35,y:y-40,back:1}}
 const k=i-5,y=NY-26+k*7,w=318-Math.abs(k-6)*12,j=(k%3-1)*10;return{d:`M${CX-w} ${y+j} Q${CX} ${y+95} ${CX+w} ${y-j}`,x:CX+(k%2?-1:1)*w*.4,y:y+44,back:0}}
function paper(i,t){const bx=60+(i*157%600),by=120+(i*97%360),enter=eo((t-i*.05)/1.3);
 let x=bx-(1-enter)*900+30*Math.sin(t*1.3+i),y=by+22*Math.cos(t*1.7+i*.7),r=28*Math.sin(t*.9+i*1.3),s=.9,o=1;
 const p=ez((t-(3.0+i*.11))/1.1),tw=twig(i);
 if(p>0){x=L(x,tw.x,p);y=L(y,tw.y,p)-120*Math.sin(Math.PI*p);r=L(r,i%2?-15:15,p);s=L(.9,.25,p);o=1-cl((p-.7)/.3)}
 if(o<=0)return'';return`<g opacity="${f(o)}" transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${f(s)})"><rect x="-34" y="-44" width="68" height="88" rx="5" fill="#fff" stroke="${N}" stroke-width="4"/><path d="M-34 -44h68v18h-68z" fill="${i%3?'#F6E3A8':'#DCE6F0'}" stroke="${N}" stroke-width="4"/><text x="0" y="-30" font-size="12" font-weight="800" fill="${N}" text-anchor="middle">${docs[i]}</text><path d="M-22 -10h44M-22 2h44M-22 14h30M-22 26h38" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/></g>`}
function twigs(t,back){let o='';for(let i=0;i<TW;i++){const tw=twig(i);if(!!tw.back!==!!back)continue;const p=ez((t-(3.0+i*.11+.8))/.55);if(p<=0)continue;
 o+=`<path d="${tw.d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f(1-p)}" fill="none" stroke="${N}" stroke-width="${back?16:19}" stroke-linecap="round"/><path d="${tw.d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f(1-p)}" fill="none" stroke="${twigC[i%4]}" stroke-width="${back?9:12}" stroke-linecap="round"/>`}return o}
const zig=(()=>{let p=[];for(let k=0;k<=8;k++)p.push(`${-60+k*15} ${k==0||k==8?0:(k%2?-12:10)}`);return p})();
const shine=`<path d="M-32 -50C-32 -64 -20 -70 -11 -68" stroke="#FEF9C3" stroke-width="6" fill="none" stroke-linecap="round"/>`;
function sideEgg(t,side){const a=eo((t-5.3-(side>0?.25:0))/.7);if(a<=0)return'';const bob=2*Math.sin(t*2+side);
 const emb=side<0?`<text x="0" y="16" font-size="40" font-weight="800" fill="${N}" opacity=".72" text-anchor="middle">$</text>`
 :`<g opacity=".75" fill="none" stroke="${N}" stroke-width="4.5" stroke-linejoin="round"><path d="M-19 4L0 -15L19 4"/><path d="M-13 -2V20H13V-2"/><path d="M-4 20V9H4V20"/></g><path d="M0 -24l1.6 3.4 3.4 1.6-3.4 1.6L0 -14l-1.6-3.4-3.4-1.6 3.4-1.6z" fill="#fff" opacity=".9"/>`;
 return`<g transform="translate(${CX+side*178} ${f(NY-52+bob)}) rotate(${side*16}) scale(${f(L(.2,1,a))})"><ellipse rx="50" ry="64" fill="url(#gold)" stroke="${N}" stroke-width="6"/><g transform="scale(.8)">${shine}</g>${emb}</g>`}
function egg(t,part){const a=eo((t-5.1)/.8);if(a<=0)return'';const wob=7*Math.sin(t*19)*ez((t-7.0)/.3)*(1-ez((t-8.4)/.2));
 const tr=`translate(${CX} ${NY-66}) rotate(${f(wob)}) scale(${f(L(.2,1.08,a))})`;
 if(part==='bottom')return`<g transform="${tr}"><path d="M${zig.join(' L')} A60 66 0 0 1 -60 0Z" fill="url(#gold)" stroke="${N}" stroke-width="6" stroke-linejoin="round"/></g>`;
 const h=ez((t-8.5)/.9),crack=ez((t-7.4)/.9);
 return`<g transform="${tr} translate(${f(h*80)} ${f(-h*130)}) rotate(${f(h*35)})" opacity="${f(1-ez((t-9.0)/.5))}"><path d="M${zig.join(' L')} A60 80 0 0 0 -60 0Z" fill="url(#gold)" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>${shine}
 <path d="M0 -46l3.5 7.5 7.5 3.5-7.5 3.5L0 -24l-3.5-7.5-7.5-3.5 7.5-3.5z" fill="#fff" opacity=".85"/>
 ${h<.05?`<path d="M${zig.join(' L')}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f(1-crack)}" stroke="#fff" stroke-width="3" fill="none"/>`:''}</g>`}
function falcon(t){const e=ez((t-8.85)/.9);if(e<=0)return'';const spread=ez((t-9.5)/.7),up=ez((t-10)/1.9);
 const y=L(NY-80,NY-200,e)-up*190+8*Math.sin(t*9)*spread,sc=L(.6,1.12,e),a=spread*18*Math.sin(t*9),ws=L(.18,1,spread);
 const wing=`<path d="M0 0C40 -40 110 -58 178 -44L160 -26L172 -14L148 -4L156 8L128 12L132 24L100 22C64 26 28 22 0 18Z" fill="#475569" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M30 6C70 -10 110 -18 150 -22" stroke="#94A3B8" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 return`<g transform="translate(${CX} ${f(y)}) scale(${f(sc)})"><g opacity="${f(spread)}"><path d="M-16 40L16 40L26 84L0 76L-26 84Z" fill="#475569" stroke="${N}" stroke-width="5" stroke-linejoin="round"/></g>
 <g transform="translate(22 -6) rotate(${f(-a)}) scale(${f(ws)} 1)">${wing}</g><g transform="translate(-22 -6) scale(-1 1) rotate(${f(-a)}) scale(${f(ws)} 1)">${wing}</g>
 <ellipse cy="12" rx="36" ry="46" fill="#475569" stroke="${N}" stroke-width="5"/><ellipse cy="22" rx="24" ry="32" fill="#FFFAF0"/><path d="M-12 12l5 5 5-5M4 12l5 5 5-5M-8 30l5 5 5-5" stroke="#94A3B8" stroke-width="3" fill="none" stroke-linecap="round"/>
 <circle cy="-40" r="32" fill="#334155" stroke="${N}" stroke-width="5"/><path d="M-24 -36Q-26 -14 0 -12Q26 -14 24 -36Q14 -30 8 -40L0 -36L-8 -40Q-14 -30 -24 -36Z" fill="#FFFAF0"/><path d="M-22 -40L-16 -18M22 -40L16 -18" stroke="${N}" stroke-width="6" stroke-linecap="round"/>
 <circle cx="-12" cy="-44" r="9" fill="${G}" stroke="${N}" stroke-width="3.5"/><circle cx="12" cy="-44" r="9" fill="${G}" stroke="${N}" stroke-width="3.5"/><circle cx="-11" cy="-44" r="4.5" fill="${N}"/><circle cx="13" cy="-44" r="4.5" fill="${N}"/><circle cx="-9.5" cy="-46" r="1.6" fill="#fff"/><circle cx="14.5" cy="-46" r="1.6" fill="#fff"/>
 <path d="M-8 -32L8 -32L2 -20Q0 -17 -2 -20Z" fill="${G}" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/></g>`}
function wind(t){let o='';const k=1-ez((t-3.1)/1);if(k<=0)return'';for(let i=0;i<6;i++){const x=((t*380+i*240)%1100)-250,y=140+i*64;o+=`<path d="M${f(x)} ${y}q55 -16 110 0t110 0" stroke="#E7D7A6" stroke-width="5" fill="none" stroke-linecap="round" opacity="${f(.9*k)}"/>`}return o}
function render(t){if(!svg)return;
 const glow=ez((t-5.9)/.8)*(.7+.3*Math.sin(t*4)),sun=eo((t-9.1)/1.3),sunY=L(NY-180,250,ez((t-10)/1.9));
 let sp='';for(let i=0;i<5;i++){const a=t*1.2+i*1.26,x=CX+Math.cos(a)*250,y=NY-70+Math.sin(a)*60;sp+=`<path transform="translate(${f(x)} ${f(y)}) scale(${f(glow*(.7+.3*Math.sin(t*3+i)))})" d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill="${G}"/>`}
 svg.innerHTML=`<defs><radialGradient id="gold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FDE68A"/><stop offset=".55" stop-color="#EAB338"/><stop offset="1" stop-color="#C2780E"/></radialGradient>
 <radialGradient id="glow"><stop offset="0" stop-color="#FCD34D" stop-opacity=".6"/><stop offset="1" stop-color="#FCD34D" stop-opacity="0"/></radialGradient></defs>
 <circle cx="${CX}" cy="${f(sunY)}" r="${f(L(0,190,sun))}" fill="#F6E3A8"/><circle cx="${CX}" cy="${f(sunY)}" r="${f(L(0,236,sun))}" fill="none" stroke="#D9BE78" stroke-width="2.5" stroke-dasharray="3 12" transform="rotate(${f(t*12)} ${CX} ${f(sunY)})"/>
 ${wind(t)}${glow>0?`<ellipse cx="${CX}" cy="${NY-60}" rx="330" ry="170" fill="url(#glow)" opacity="${f(glow)}"/>`:''}
 ${twigs(t,1)}${sideEgg(t,-1)}${sideEgg(t,1)}${falcon(t)}${egg(t,'bottom')}${twigs(t,0)}${egg(t,'top')}${sp}
 ${Array.from({length:TW},(_,i)=>paper(i,t)).join('')}`;

}
window.NidoFilm={DURATION:13,mount(el){svg=el},lang(l){docs=DOCS[l]||DOCS.es},render};
})();
