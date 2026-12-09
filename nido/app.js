const copy={
 es:{eyebrow:"Preparación de impuestos",first:"Tus impuestos.",second:"Tus planes.",intro:"Te ayudamos a organizar tus documentos y preparar tu declaración, tanto si tienes un empleo como si trabajas por tu cuenta.",start:"Empezar mi preparación",scroll:"Desliza para empezar",prepTitle:"Prepara tu declaración.",prepIntro:"Elige lo que corresponde a tu situación para ver qué documentos reunir.",income:"¿Cómo recibes tus ingresos?",job:"Tengo un empleo",self:"Trabajo por mi cuenta",docs:"Documentos para reunir",basic:"Una copia de tu última declaración, si la tienes.",wages:"Formularios W-2 de tus empleadores.",business:"Registros de ingresos y gastos de tu negocio y formularios 1099 que hayas recibido.",bird:"Un halcón peregrino sale del cascarón"},
 en:{eyebrow:"Tax preparation",first:"Your taxes.",second:"Your plans.",intro:"We help you organize your documents and prepare your return, whether you earn a paycheck or work for yourself.",start:"Start preparing",scroll:"Scroll to get started",prepTitle:"Prepare your return.",prepIntro:"Choose what applies to you to see which documents to gather.",income:"How do you earn income?",job:"I have a job",self:"I work for myself",docs:"Documents to gather",basic:"A copy of your last tax return, if you have one.",wages:"W-2 forms from your employers.",business:"Your business income and expense records and any 1099 forms you received.",bird:"A friendly peregrine falcon hatches from an egg"}
};
const bird=document.querySelector('#bird'),hero=document.querySelector('#hero'),scene=document.querySelector('.scene');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let language='es';
try{if(localStorage.getItem('nido-language')==='en') language='en'}catch{}
function list(){const keys=['basic',...['wages','business'].filter(id=>document.getElementById(id).checked)];document.querySelector('#docs').replaceChildren(...keys.map(key=>{const li=document.createElement('li');li.textContent=copy[language][key];return li}))}
function translate(lang){language=lang;document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(el=>el.textContent=copy[lang][el.dataset.i]);document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));bird.setAttribute('aria-label',copy[lang].bird);list();try{localStorage.setItem('nido-language',lang)}catch{}}
document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>translate(el.dataset.lang));
document.querySelector('fieldset').onchange=list;translate(language);
function fade(){const p=Math.min(1,Math.max(0,scrollY/(scene.offsetHeight*.90)));hero.style.opacity=motion.matches?(p<.55?1:0):1-p;hero.style.visibility=p>=1?'hidden':'visible';hero.inert=p>.52}
const playback = document.querySelector('#playback');
function updatePlaybackLabel(){
  const labels = language === 'es' ? ['Reproducir','Pausar','Ver de nuevo'] : ['Play','Pause','Replay'];
  playback.textContent = labels[bird.ended ? 2 : bird.paused ? 0 : 1];
}
function playMovie(){
  if (bird.ended) bird.currentTime = 0;
  bird.play().catch(updatePlaybackLabel);
}
playback.onclick = () => bird.paused ? playMovie() : bird.pause();
['play','pause','ended'].forEach(event => bird.addEventListener(event, updatePlaybackLabel));
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',updatePlaybackLabel));
window.addEventListener('scroll',fade,{passive:true});
window.addEventListener('resize',fade);
motion.addEventListener('change',()=>{if(motion.matches) bird.pause(); else playMovie();fade()});
updatePlaybackLabel();
if (!motion.matches) playMovie();
fade();
