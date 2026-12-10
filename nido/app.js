const copy={
 es:{eyebrow:"Impuestos en español y en inglés",signal:"Es tiempo.",beat1:"Prepara tus documentos.",beat2:"Arma tu nido.",beat3:"Echa a volar.",
  beat1s:"Prepara tus documentos",beat2s:"Arma tu nido",beat3s:"Echa a volar",
  intro:"Ya sea que tengas un empleo o trabajes por tu cuenta, te ayudamos a organizar tus documentos y a preparar tu declaración, en el idioma que prefieras.",
  start:"Empezar mi preparación",replay:"Ver de nuevo",play:"Ver el video",
  film:"Papeles que se convierten en un nido; un halcón sale del huevo y echa a volar",
  prepTitle:"Prepara tus documentos.",prepIntro:"Elige lo que corresponde a tu situación para ver qué documentos reunir.",
  income:"¿Qué aplica a tu situación?",job:"Tengo un empleo",self:"Trabajo por mi cuenta",kids:"Tengo hijos u otros dependientes",house:"Tengo casa propia",market:"Tengo seguro médico del Marketplace",docs:"Documentos para reunir",
  basic:["Identificación con foto y tu número de Seguro Social o ITIN.","Una copia de tu última declaración, si la tienes."],
  wages:["Formularios W-2 de tus empleadores."],
  business:["Formularios 1099-NEC o 1099-K que hayas recibido.","Registros de los ingresos y gastos de tu negocio."],
  family:["Nombre, fecha de nacimiento y número de Seguro Social o ITIN de cada dependiente.","Recibos de cuidado de niños, con el nombre y número de identificación del proveedor."],
  home:["Formulario 1098 de interés hipotecario.","Recibos del impuesto a la propiedad."],
  health:["Formulario 1095-A del Marketplace."]},
 en:{eyebrow:"Taxes in Spanish and English",signal:"It's time.",beat1:"Get your documents ready.",beat2:"Build your nest.",beat3:"Take flight.",
  beat1s:"Get your documents ready",beat2s:"Build your nest",beat3s:"Take flight",
  intro:"Whether you earn a paycheck or work for yourself, we help you organize your documents and prepare your return, in the language you prefer.",
  start:"Start preparing",replay:"Watch again",play:"Watch the video",
  film:"Papers turn into a nest; a falcon hatches and takes flight",
  prepTitle:"Get your documents ready.",prepIntro:"Choose what applies to you to see which documents to gather.",
  income:"What applies to you?",job:"I have a job",self:"I work for myself",kids:"I have children or other dependents",house:"I own a home",market:"I have Marketplace health insurance",docs:"Documents to gather",
  basic:["Photo ID and your Social Security number or ITIN.","A copy of your last tax return, if you have one."],
  wages:["W-2 forms from your employers."],
  business:["Any 1099-NEC or 1099-K forms you received.","Your business income and expense records."],
  family:["Each dependent's name, date of birth and Social Security number or ITIN.","Childcare receipts with the provider's name and tax ID."],
  home:["Form 1098 for mortgage interest.","Property tax receipts."],
  health:["Form 1095-A from the Marketplace."]}
};
const ids=['wages','business','family','home','health'];
const svg=document.getElementById('film'),replay=document.getElementById('replay');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let language='es';try{if(localStorage.getItem('nido-language')==='en')language='en'}catch{}

function list(){const c=copy[language],items=[...c.basic,...ids.filter(id=>document.getElementById(id).checked).flatMap(id=>c[id])];
 document.getElementById('docs').replaceChildren(...items.map(text=>{const li=document.createElement('li');li.textContent=text;return li}))}
function translate(lang){language=lang;document.documentElement.lang=lang;
 document.querySelectorAll('[data-i]').forEach(el=>{if(el.id!=='replay')el.textContent=copy[lang][el.dataset.i]});
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 svg.setAttribute('aria-label',copy[lang].film);NidoFilm.lang(lang);list();label();draw(clock());
 try{localStorage.setItem('nido-language',lang)}catch{}}

/* Headline: "Es tiempo." holds; the second line rotates with the film's three scenes */
const beats=[[0,3.6],[3.6,8.9],[8.9,Infinity]],ez=p=>{p=Math.min(1,Math.max(0,p));return p*p*(3-2*p)};
function headline(t){beats.forEach(([a,b],k)=>{const el=document.getElementById('l'+(k+1));
 const inn=k===0?1:ez((t-a)/.5),out=ez((t-b+.1)/.4),o=Math.min(inn,1-out);
 el.style.opacity=o.toFixed(3);el.style.transform=`translateY(${(t>b-.1?-out*24:(1-inn)*30).toFixed(1)}px)`;
 el.setAttribute('aria-hidden',String(o<.5));document.getElementById('s'+(k+1)).classList.toggle('on',t>=a&&t<b)})}
function draw(t){NidoFilm.render(t);headline(t)}

/* Clock: plays once, then the falcon keeps hovering. Reduced motion shows the final frame. */
let start=null,running=false;
const clock=()=>start===null?NidoFilm.DURATION+1:(performance.now()-start)/1000;
function frame(){if(!running)return;draw(clock());requestAnimationFrame(frame)}
function play(){start=performance.now();if(!running){running=true;requestAnimationFrame(frame)}label()}
function label(){replay.textContent=copy[language][motion.matches&&!running?'play':'replay']}
replay.onclick=play;
motion.addEventListener('change',()=>{running=false;start=null;draw(clock());label()});

NidoFilm.mount(svg);
document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>translate(el.dataset.lang));
document.querySelector('fieldset').onchange=list;
translate(language);
if(!motion.matches)play();else draw(clock());
