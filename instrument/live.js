// Loaded only in the alternative snapshot. Keep the existing dashboard's handlers and data.
(() => {
  const root=document.querySelector('.instrument'), board=document.querySelector('.command-center');
  const es=document.documentElement.lang==='es';
  const label=(en,sp)=>es?sp:en;
  const steps=[...root.querySelectorAll('[data-record]')], lines=[...root.querySelectorAll('[data-line]')];
  const run=root.querySelector('.run-story'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const review=root.querySelector('.inspect-load');
  const pickup=board.querySelector('.load-review');
  const select=selector=>board.querySelector(selector).click();
  review.addEventListener('click',()=>{
    select('[data-pane="overview"]');
    select('[data-truck="17"]');
    pickup.open=true;
    pickup.querySelector('summary').focus({preventScroll:true});
    pickup.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  });
  const truck=board.querySelector('[data-truck="17"]');
  const meter=document.createElement('div');
  meter.className='fleet-meter';
  meter.setAttribute('aria-hidden','true');
  const [total,active]=[...board.querySelectorAll('.cc-orders dd')].map(el=>+el.textContent);
  meter.innerHTML=Array.from({length:total},(_,i)=>'<i'+(i<active?' class="occupied"':'')+'></i>').join('');
  board.querySelector('.cc-orders .cc-metrics').after(meter);
  const trip=document.createElement('div');
  trip.className='trip';
  trip.innerHTML='<span>Waco</span><i></i><span>Dallas</span>';
  trip.setAttribute('aria-hidden','true');
  const room=board.querySelector('.cc-room [data-truck-view="17"]');
  room.prepend(trip);
  const chip=document.createElement('span');
  chip.className='decision';
  function sync(){
    const booked=board.querySelector('.workflow-path').classList.contains('booked');
    chip.textContent=booked?label('Confirmed','Confirmada'):label('Review needed','Por revisar');
    if(truck.getAttribute('aria-pressed')==='true') room.append(chip);
  }
  board.querySelector('.confirm-load').addEventListener('click',sync);
  sync();

  function mark(index) {
    steps.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===index));
      lines[i].setAttribute('aria-hidden',String(i!==index));
    });
  }
  if(!window.gsap) {
    run.hidden=true;
    steps.forEach((b,i)=>b.onclick=()=>{
      mark(i);lines.forEach((p,j)=>p.style.opacity=Number(i===j));
    });
    mark(3);
    return;
  }
  const {tl,starts}=dispatchTimeline(root);
  let wants=!reduced.matches, inView=false, index=-1;
  const icons=[
    'M5 4h5v16H5zm9 0h5v16h-5z',
    'M6 3l15 9-15 9z',
    'M12 3a9 9 0 1 1-9 9h2.3a6.7 6.7 0 1 0 2-4.8L10 10H2V2l3.6 3.6A9 9 0 0 1 12 3'
  ];
  function control(){
    const n=wants?0:tl.progress()>=.999?2:1;
    run.setAttribute('aria-label',label(['Pause','Play','Replay'],['Pausar','Reproducir','Repetir'])[n]);
    run.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[n]+'"/></svg>';
  }
  function playback(){
    tl.paused(!wants||!inView||document.hidden);
    control();
  }
  function update(){
    const i=starts.findLastIndex(t=>tl.time()>=t);
    if(index!==i){index=i;mark(i)}
  }
  tl.eventCallback('onUpdate',update);
  tl.eventCallback('onComplete',()=>{wants=false;control()});
  steps.forEach((b,i)=>b.onclick=()=>{
    wants=false;tl.pause().time(i===3?11:starts[i]+1.2);update();control();
  });
  ['rig','load','time'].forEach((id,i)=>{
    const plate=root.querySelector('#part-'+id);
    plate.style.cursor='pointer';
    plate.addEventListener('click',()=>steps[i].click());
  });
  run.onclick=()=>{
    wants=!wants;
    if(wants&&tl.progress()>=.999)tl.time(0);
    playback();
  };
  if(reduced.matches)tl.time(11);
  update();control();
  reduced.addEventListener('change',()=>{
    if(reduced.matches){wants=false;tl.pause().time(11);control()}
  });
  document.addEventListener('visibilitychange',playback);
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting&&entry.intersectionRatio>=.25;
    playback();
  },{threshold:[0,.25]}).observe(root);
})();
