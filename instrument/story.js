// A shared shot list for the interactive demo and the deterministic HyperFrames capture.
function dispatchStory(lang, svg) {
  const es=lang==='es';
  const copy=es?[
    ['Camión','Luis acaba de descargar en Waco. El T-17 va vacío de regreso a Dallas.'],
    ['Carga','Un cliente ofrece $425 por llevar una carga de Waco a Dallas en caja seca.'],
    ['Horario','Luis queda libre a las 2. La recogida es a las 3 en la misma ciudad.'],
    ['Revisión','El T-17 cumple los requisitos. Confirma la tarifa y el horario con ambas partes.']
  ]:[
    ['Truck','Luis just unloaded in Waco. He’s heading back to Dallas with an empty dry van.'],
    ['Load','A shipper is offering $425 for a dry van from Waco to Dallas.'],
    ['Timing','Luis is free at 2 PM. The pickup is at 3 PM, in the same city.'],
    ['Match','T-17 fits. Confirm the rate and pickup time with both sides before booking.']
  ];
  return `<section class="instrument" aria-labelledby="story-heading">
    <div class="case-copy">
      <div class="case-label">${es?'Despacho · Ejemplo ficticio':'Dispatch · Fictional demo'}</div>
      <h2 id="story-heading">${es?'¿Vuelve vacío <em>a Dallas?</em>':'Back to Dallas <em>empty?</em>'}</h2>
    </div>
    <div class="machine" role="img" aria-label="${es?'El camión T-17, una carga y un reloj se conectan en una base de grafito.':'Copper tracks connect truck T-17, a pallet and a clock on a graphite base.'}">${svg}</div>
    <div class="case-detail">
      <div class="record-lines">${copy.map(([name,text],i)=>`<p data-line="${i}">${text}</p>`).join('')}</div>
      <div class="transport">
        <div class="record-index">${copy.map(([name],i)=>`<button type="button" data-record="${i}"><span></span>${name}</button>`).join('')}</div>
        <button class="run-story" type="button"></button>
      </div>
      <button type="button" class="inspect-load">${es?'Revisar la carga':'Review the load'} <span aria-hidden="true">↓</span></button>
    </div>
  </section>`;
}

function dispatchTimeline(root) {
  const tl=gsap.timeline({paused:true});
  const el=s=>root.querySelector(s);
  const lines=root.querySelectorAll('[data-line]');
  // All visual states are expressed as absolute times so both renderers can seek.
  const starts=[0,2.45,4.95,7.6];
  gsap.set(lines,{opacity:i=>i===0?1:0});
  gsap.set(el('#ready-light'),{opacity:0});
  ['rig','load','time'].forEach((id,i)=>{
    const at=starts[i], piece=el('#part-'+id), rim=el('#edge-'+id), wire=el('#wire-'+i);
    gsap.set(rim,{opacity:0});
    gsap.set(wire,{attr:{'stroke-dashoffset':1}});
    gsap.set(piece,{opacity:.54});
    tl.to(piece,{opacity:1,y:-22,duration:.52,ease:'power2.out'},at)
      .to(rim,{opacity:1,duration:.35},at+.05)
      .to(piece,{y:0,duration:.58,ease:'back.out(1.28)'},at+1.36)
      .to(rim,{opacity:.24,duration:.48},at+1.68)
      .to(wire,{attr:{'stroke-dashoffset':0},duration:.58,ease:'power2.inOut'},at+1.72);
  });
  gsap.set(el('#hour-hand'),{attr:{transform:'rotate(0)'}});
  tl.to(el('#hour-hand'),{attr:{transform:'rotate(60)'},duration:1.1,ease:'power2.inOut'},5.12)
    .to(el('#ready-light'),{opacity:1,duration:.38},7.36)
    .to(root.querySelectorAll('[id^="edge-"]'),{opacity:.86,duration:.7},7.48);
  starts.forEach((at,i)=>{
    const progress=el('[data-record="'+i+'"] span');
    gsap.set(progress,{scaleX:0,transformOrigin:'left center'});
    tl.to(progress,{scaleX:1,duration:(starts[i+1]||11)-at,ease:'none'},at)
      .fromTo(lines[i],{opacity:i?0:1,y:i?5:0},{opacity:1,y:0,duration:.25,immediateRender:false},at);
    if(i<3)tl.to(lines[i],{opacity:0,duration:.16},starts[i+1]-.16);
  });
  return {tl,starts};
}
