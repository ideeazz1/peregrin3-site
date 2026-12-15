// Replay the decision. Each advance in the illustration corresponds to one message.
function followup({story,copy,art,dealer,t,customIntro}){
  const icon=(picture,x,y,z,cx,cy)=>`<g transform="translate(${x} ${y}) scale(${z}) translate(${-cx} ${-cy})">${picture.replace(/ id="[^"]+"/g,'')}</g>`;
  const start=dealer?icon(art.signed,109,145,.81,350,252):icon(art.palletSvg,111,141,.8,177,257);
  const action=dealer?icon(art.site,365,143,.73,350,222):icon(art.truckSvg,357,143,.475,409,172);
  const end=icon(art.phone,620,143,.81,350,252);
  const captions=dealer?[t('Sale','Venta'),t('Website','Sitio web'),t('Reply','Respuesta')]:[t('Request','Solicitud'),'T-17',t('Call Luis','Llamar a Luis')];
  const timeline=`<svg class="mini" viewBox="0 0 730 286" stroke-linecap="round" stroke-linejoin="round">
    <path d="M102 160C203 147 250 66 361 150S510 202 619 158" stroke="#cfc4b4" stroke-width="2" fill="none"/>
    <path class="mini-road" pathLength="1" d="M102 160C203 147 250 66 361 150S510 202 619 158" stroke="#ad6448" stroke-width="4" fill="none"/>
    ${[start,action,end].map((part,i)=>`<g class="step${i}">${part}<text x="${[109,360,620][i]}" y="270" text-anchor="middle" class="caption" font-size="26">${captions[i]}</text></g>`).join('')}
  </svg>`;
  return `<div id="conversation">
    ${customIntro||`<div class="intro"><div class="kicker">${story.rewind}</div><h2>${story.fix}</h2>${timeline}</div>`}
    <div class="chat">${story.messages.map(([who,line],i)=>`<div class="bubble msg${i} ${i===story.alert?'alert':i===3?'mine':''}"><small>${who}</small>${line}</div>`).join('')}</div>
  </div>${offer(copy)}`;
}
function offer(copy){
  return `<div id="offer"><div><div class="wordmark"><img src="mark.svg">Peregrin3</div>
    <h2>${copy.ad.join('<br>')}</h2><strong>${copy.free}</strong><p>${copy.invite}<br>ivan@ivanadiaz.com</p>
    </div><img class="falcon" src="mark.svg"></div>`;
}
function animateConversation(tl,fade,set){
  const dealer=!!document.querySelector('.mini .listing');
  if(document.querySelector('.mini-road')){
  set('.mini-road',{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1}});
  tl.to('.mini-road',{attr:{'stroke-dashoffset':.5},duration:1,ease:'sine.inOut'},12.32);
  tl.to('.mini-road',{attr:{'stroke-dashoffset':0},duration:1,ease:'sine.inOut'},dealer?15.42:16.22);
  for(let i=1;i<=2;i++){
    set('.step'+i,{opacity:.21});
    tl.to('.step'+i,{opacity:1,duration:.44},i===1?12.85:dealer?15.85:16.8);
  }
  if(dealer){
    tl.to('.mini .listing',{opacity:0,y:6,duration:.38},13.4);
    fade('.mini .removed',13.82,.36,5);
  }
  }
  for(let i=0;i<4;i++)fade('.msg'+i,10+3*i,.37,14);
  tl.to('#conversation',{opacity:0,duration:.38},21.93);
  fade('#offer',22,.4);
  fade('#offer strong',22.21,.42,8);
  tl.set('#offer',{opacity:1},28);
}
const extraCSS=`
#conversation,#offer{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:5%;gap:4%}
.intro{width:47%}.kicker{font:600 25px Inter;color:#995236}
h2,p{margin:0}.intro h2{font:570 61px/1.04 Outfit;letter-spacing:-.042em;margin:18px 0 37px}
.mini{width:100%;display:block;overflow:visible}
.chat{width:49%;display:grid;gap:17px}
.bubble{justify-self:start;max-width:97%;padding:18px 24px;background:#fffdf9;border:1px solid #ded6c9;border-radius:23px 23px 23px 4px;font:480 26px/1.3 Inter;box-shadow:0 5px 10px #38281906}
.bubble small{display:block;margin-bottom:5px;font:620 21px Inter;color:#76513b}
.mine{justify-self:end;background:#f3ddcc;border-radius:23px 23px 4px 23px}
.alert{background:#243B50;color:#fff}.alert small{color:#ffbf96}
#offer{padding:7%;background:#23272b;color:#F4F2EA}
.wordmark{display:flex;align-items:center;gap:15px;font:550 38px Outfit;letter-spacing:-.05em}.wordmark img{width:55px}
.falcon{width:31%;border-radius:22%;box-shadow:0 20px 45px #10161c4d}
#offer h2{font:540 55px/1.17 Outfit;letter-spacing:-.03em;margin:39px 0 15px}
#offer strong{display:block;color:#e9a577;font:600 118px/1 Outfit;letter-spacing:-.05em;margin:12px 0 34px}
#offer p{font-size:28px;line-height:1.46}
@media(max-width:850px){
 #conversation{display:block;padding:39px 40px}
 .kicker{font-size:24px}.intro,.chat{width:100%}.intro h2{font-size:36px;letter-spacing:-.035em;margin:8px 0 0}.intro br{display:none}
 .mini{width:646px;margin:14px auto 26px}
 .chat{gap:12px}.bubble{font-size:27px;padding:13px 21px;max-width:96%;line-height:1.26}.bubble small{font-size:22px;margin-bottom:4px}
 .falcon{display:none}#offer h2{font-size:49px}#offer p{font-size:33px}.wordmark{font-size:48px}.wordmark img{width:75px}
}
`;
module.exports={followup,extraCSS,animateConversation,offer};
