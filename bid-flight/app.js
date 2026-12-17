/* Bid Flight: language toggle, rotating headline and film clock. */
const copy={
 en:{categoryLabel:"Service category",showAll:"Show all opportunities",interestTitle:"Let's explore this opportunity.",previewNotice:"Intake preview only. Nothing is submitted; do not enter real information yet.",stepOne:"Step 1 of 2 — Your details",fullName:"Full name",businessName:"Business name",businessEmail:"Business email",continue:"Continue",stepTwo:"Step 2 of 2 — Confirm",roomNotice:"Verify your email to open your private room for this opportunity.",back:"Back",send:"Send & Start Conversation",cancel:"Cancel",eyebrow:"Local government bids for small businesses",signal:"Bids are live.",beat1:"Spot the bid.",beat2:"Lock on.",beat3:"Win the work.",
  lede:"Your city, county and school district post contracts every week. Bid Flight watches them for you, spots the bids that fit your business, and helps you get your response in before the deadline.",
  browse:"Browse opportunities ↗",oppT:"Find work your business does.",oppSub:"Explore public contracts in Central Texas, Houston, El Paso County and Dallas–Fort Worth.",oppLabel:"Search by service, buyer or location",oppPh:"Try recycling, staffing or Austin",
  ui:{count:n=>n+(n===1?" opportunity":" opportunities"),none:"No matching opportunities. Try another service or city.",featured:"Featured",due:"Due",notice:"View official notice ↗",locale:"en-US"},replay:"Watch again",play:"Watch the video",how:"How it works ↗",step1:"Tell us what you do",step2:"We spot and lock on",step3:"You bid and win",
  earlyT:"Bid Flight is in early access.",earlyP:"Browse and share opportunities above. Check intake availability on each opportunity.",
  powered:"Powered by",film:"A peregrine falcon spots a bid over city hall, a school and the county building, locks on, dives and wins the contract"},
 es:{categoryLabel:"Categoría de servicio",showAll:"Ver todas las oportunidades",interestTitle:"Exploremos esta oportunidad.",previewNotice:"Vista previa únicamente. No se envía información; no ingreses datos reales todavía.",stepOne:"Paso 1 de 2 — Tus datos",fullName:"Nombre completo",businessName:"Nombre del negocio",businessEmail:"Correo del negocio",continue:"Continuar",stepTwo:"Paso 2 de 2 — Confirmar",roomNotice:"Verifica tu correo para abrir tu sala privada para esta oportunidad.",back:"Atrás",send:"Enviar e iniciar conversación",cancel:"Cancelar",eyebrow:"Licitaciones locales para pequeñas empresas",signal:"Hay contratos.",beat1:"Detecta la licitación.",beat2:"Fija el objetivo.",beat3:"Gana el contrato.",
  lede:"Tu ciudad, tu condado y tu distrito escolar publican contratos cada semana. Bid Flight los vigila por ti, detecta las licitaciones que encajan con tu negocio y te ayuda a entregar tu propuesta antes de la fecha límite.",
  browse:"Ver oportunidades ↗",oppT:"Encuentra trabajo para tu negocio.",oppSub:"Explora contratos públicos en el centro de Texas, Houston, el condado de El Paso y Dallas–Fort Worth.",oppLabel:"Busca por servicio, comprador o ubicación",oppPh:"Prueba con reciclaje, personal o Austin",
  ui:{count:n=>n+(n===1?" oportunidad":" oportunidades"),none:"No hay oportunidades que coincidan. Prueba con otro servicio o ciudad.",featured:"Destacada",due:"Vence el",notice:"Ver el aviso oficial ↗",locale:"es-US"},replay:"Ver de nuevo",play:"Ver el video",how:"Cómo funciona ↗",step1:"Cuéntanos qué haces",step2:"Detectamos y fijamos",step3:"Tú licitas y ganas",
  earlyT:"Bid Flight está en acceso anticipado.",earlyP:"Explora y comparte oportunidades arriba. Consulta la disponibilidad del registro en cada oportunidad.",
  powered:"Con la tecnología de",film:"Un halcón peregrino detecta una licitación sobre el ayuntamiento, una escuela y el edificio del condado, fija el objetivo, se lanza y gana el contrato"}
};
const svg=document.getElementById('film'),replay=document.getElementById('replay'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let language=(navigator.language||'').toLowerCase().startsWith('es')?'es':'en';
try{const saved=localStorage.getItem('bidflight-language');if(saved==='en'||saved==='es')language=saved}catch{}
const beats=[[0,3.6],[3.6,7.3],[7.3,Infinity]],ez=p=>{p=Math.min(1,Math.max(0,p));return p*p*(3-2*p)};
function headline(t){beats.forEach(([a,b],k)=>{const el=document.getElementById('l'+(k+1)),inn=k===0?1:ez((t-a)/.5),out=ez((t-b+.1)/.4),o=Math.min(inn,1-out);
 el.style.opacity=o.toFixed(3);el.style.transform=`translateY(${(t>b-.1?-out*24:(1-inn)*30).toFixed(1)}px)`;el.setAttribute('aria-hidden',String(o<.5));
 document.getElementById('s'+(k+1)).classList.toggle('on',t>=a&&t<b)})}
let start=null,running=false;
const clock=()=>start===null?BidFilm.DURATION+1:(performance.now()-start)/1000;
function draw(t){BidFilm.render(t);headline(t)}
function frame(){if(!running)return;draw(clock());requestAnimationFrame(frame)}
function play(){start=performance.now();if(!running){running=true;requestAnimationFrame(frame)}label()}
function label(){replay.textContent=copy[language][motion.matches&&!running?'play':'replay']}
function translate(lang){language=lang;document.documentElement.lang=lang;
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=copy[lang][el.dataset.i]);
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 svg.setAttribute('aria-label',copy[lang].film);const q=document.getElementById('bid-search');if(q)q.placeholder=copy[lang].oppPh;
 window.bfUI=copy[lang].ui;if(typeof showBids==='function')showBids();BidFilm.lang(lang);label();draw(clock());try{localStorage.setItem('bidflight-language',lang)}catch{}}
replay.onclick=play;motion.addEventListener('change',()=>{running=false;start=null;draw(clock());label()});
BidFilm.mount(svg);document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>translate(el.dataset.lang));
translate(language);if(!motion.matches)play();else draw(clock());
