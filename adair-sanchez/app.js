const reels=[["Entre dos montañas","Between two mountains","https://www.instagram.com/p/DgnLw9fRcr2/","mexicanslackliner","00:51"],["Tamul, San Luis Potosí","Tamul, San Luis Potosí","https://www.instagram.com/p/DgiC6fMxRua/","mexicanslackliner","00:57"],["A 150 metros del suelo","150 meters above ground","https://www.instagram.com/p/Dgpotg1xX1u/","mexicanslackliner","00:23"],["Nohoch Fest · Puerto Aventuras","Nohoch Fest · Puerto Aventuras","https://www.instagram.com/p/DgqcSjxpXdA/","nohochtribe","00:46"],["El intento","The attempt","https://www.instagram.com/p/DgtUs6rxJAl/","mexicanslackliner","00:15"],["Sobre el paraíso","Above paradise","https://www.instagram.com/p/DgxrJSExJB_/","mexicanslackliner","00:16"],["Nohoch Fest · Los corales","Nohoch Fest · The coral reefs","https://www.instagram.com/p/Dg3cAZIPxa9/","nohochtribe","00:36"],["Un kilómetro de línea","One kilometer of webbing","https://www.instagram.com/p/DglngrbxeJk/","mexicanslackliner","00:55"],["Volver a verte","Seeing you again","https://www.instagram.com/p/DhGNQ9RRGy8/","mexicanslackliner","01:29"],["COROS México","COROS Mexico","https://www.instagram.com/p/Dg5Vse7xNAQ/","mexicanslackliner","00:54"],["El horizonte","The horizon","https://www.instagram.com/p/DgaZz7URHPk/","mexicanslackliner","00:27"],["Jueves 10","Thursday the 10th","https://www.instagram.com/p/DgzCBW-xuk0/","mexicanslackliner","00:16"],["Guatemala","Guatemala","https://www.instagram.com/p/Dg0MZndq86L/","mexicanslackliner","00:45"],["Entre edificios · Arcos Bosques","Between buildings · Arcos Bosques","https://www.instagram.com/p/CdnyaFVMqe9/","mexicanslackliner",""],["México en primera persona","Mexico in first person","https://www.instagram.com/p/Dgd2Z32xuUk/","mexicanslackliner","01:07"],["Muelle de San Blas","San Blas Pier","https://www.instagram.com/p/C3FtcwdukXo/","mexicanslackliner","00:40"],["Sueños color turquesa · Tamul","Turquoise dreams · Tamul","https://www.instagram.com/p/DgXw_4-JKhQ/","mexicanslackliner","01:16"],["Lo que ya tienes","What you already have","https://www.instagram.com/p/Dg3IIgxxyke/","mexicanslackliner","00:10"]];
const $=id=>document.getElementById(id);
const words=[...document.querySelectorAll('[data-en]')];
words.forEach(el=>el.dataset.es=el.innerHTML);
const phone=matchMedia('(max-width: 767px) and (orientation: portrait)');
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const clip=$('coast'),control=$('motion');
let en=false, optedOut=quiet.matches, visible=true;
function updateMotion(){
 const playing=!clip.paused;
 control.classList.toggle('playing',playing);
 control.setAttribute('aria-label',playing?(en?'Pause background video':'Pausar video de fondo'):(en?'Play background video':'Reproducir video de fondo'));
 $('photo').alt=phone.matches?(en?'Slackliner above ocean waves':'Slackliner sobre las olas del mar'):(en?'Concept artwork of a highliner above waterfalls':'Ilustración conceptual de un atleta sobre una cascada');
}
function syncMotion(){
 const active=phone.matches && visible && !document.hidden && !optedOut;
 clip.autoplay=active;
 if(!active){clip.pause();updateMotion();return}
 clip.muted=true;
 if(!clip.hasAttribute('src'))clip.src='coast.mp4';
 clip.play().catch(updateMotion);
}
clip.addEventListener('playing',()=>{clip.classList.add('started');$('home').classList.add('has-video');updateMotion()});
clip.addEventListener('pause',updateMotion);
clip.addEventListener('error',()=>{clip.classList.remove('started');$('home').classList.remove('has-video');control.hidden=true});
control.onclick=()=>{optedOut=!clip.paused;syncMotion()};
phone.addEventListener('change',syncMotion);
quiet.addEventListener('change',()=>{optedOut=quiet.matches;syncMotion()});
document.addEventListener('visibilitychange',syncMotion);
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncMotion()}).observe($('home'));
syncMotion();
function translate(){
  const l=en?'en':'es';
  document.documentElement.lang=l;
  words.forEach(el=>el.innerHTML=el.dataset[l]);
  $('lang').setAttribute('aria-label',en?'Cambiar a español':'Switch to English');
  $('info').setAttribute('aria-label',en?'Concept art':'Arte conceptual');
  updateMotion();
  updateDate();
  $('request').elements.notes.placeholder=en?'Local time, indoor or outdoor space, guest count…':'Horario, espacio interior o exterior, número de invitados…';
  $('archive').replaceChildren();
  for(const r of reels){
    const a=document.createElement('a');
    a.href=r[2]; a.target='_blank';a.rel='noopener';
    a.innerHTML='<svg aria-hidden="true"><use href="#play"/></svg><span></span><small></small>';
    a.querySelector('span').textContent=r[+en];
    a.querySelector('small').textContent='@'+r[3]+(r[4]?'  /  '+r[4]:'');
    $('archive').append(a);
  }
}
translate();
$('lang').onclick=()=>{en=!en;translate()};
const menu=open=>{
 $('navigation').classList.toggle('open',open);
 $('menu').setAttribute('aria-expanded',String(open));
};
$('menu').onclick=()=>menu(!$('navigation').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('info').onclick=$('credits').onclick=()=>$('about').showModal();
for(const dialog of document.querySelectorAll('dialog')){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect(); if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};
}
function updateDate(){
 const picker=$('heroDay');
 picker.setAttribute('aria-label',en?'Event date':'Fecha del evento');
 const date=picker.value;
 $('dateCaption').textContent=date?new Date(date+'T12:00:00').toLocaleDateString(en?'en-US':'es-MX',{day:'numeric',month:'short',year:'numeric'}):(en?'Choose date':'Elegir fecha');
}
function refreshMinimum(){
 const d=new Date();
 $('heroDay').min=$('day').min=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
}
refreshMinimum();
for(const id of ['day','heroDay']){
 const el=$(id);
 el.addEventListener('focus',refreshMinimum);
 el.oninput=el.onchange=()=>{ $(id==='day'?'heroDay':'day').value=el.value; updateDate() };
}
$('heroDay').addEventListener('click',e=>{
 try{if(e.currentTarget.showPicker){e.currentTarget.showPicker();e.preventDefault()}}catch{}
});
$('availability').onsubmit=e=>{
 e.preventDefault();
 refreshMinimum();
 if(!$('heroDay').reportValidity())return;
 $('day').value=$('heroDay').value;
 $('events').scrollIntoView({block:'start'});
 $('request').elements.person.focus({preventScroll:true});
};
$('request').onsubmit=e=>{
 e.preventDefault();
 const {person,venue,city,day,notes}=Object.fromEntries(new FormData(e.currentTarget));
 const date=new Date(day+'T12:00:00').toLocaleDateString(en?'en-US':'es-MX',{dateStyle:'long'});
 $('message').value=(en?"Hi Adair, I’m "+person.trim()+". Could you perform at "+venue.trim()+" in "+city.trim()+" on "+date+"?":"Hola Adair, soy "+person.trim()+". ¿Tienes disponibilidad para un show en "+venue.trim()+", en "+city.trim()+", el "+date+"?")+(notes.trim()?'\n\n'+notes.trim():'')+'\n\n'+(en?'What would you need to review the venue and provide a quote?':'¿Qué necesitas para evaluar el espacio y enviarme una cotización?');
 $('note').textContent='';
 $('draft').showModal();
};
$('copy').onclick=async()=>{
 const field=$('message');let done=false;
 try{await navigator.clipboard.writeText(field.value);done=true}
 catch{field.focus();field.select();try{done=document.execCommand('copy')}catch{}}
 $('note').textContent=done?(en?'Copied. Paste it into Instagram.':'Listo. Pega el mensaje en Instagram.'):(en?'Select and copy the text above.':'Selecciona y copia el texto de arriba.');
};
$('message').oninput=()=>$('note').textContent='';

/* Keep the primary action within reach once the hero exits; hide in the form and dialogs. */
const rail=$('booking-rail');
if(rail && 'IntersectionObserver' in window){
 let heroOn=true,eventsOn=false;
 const syncRail=()=>{rail.hidden=heroOn||eventsOn};
 const chapters=new IntersectionObserver(entries=>{for(const e of entries){if(e.target.id==='home')heroOn=e.isIntersecting;else eventsOn=e.isIntersecting}syncRail()},{threshold:0});
 chapters.observe($('home'));chapters.observe($('events'));
}
