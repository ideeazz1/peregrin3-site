(() => {
const root=document.querySelector('.showcase');
const $ = id=>root.querySelector('#'+id);
const lang=document.documentElement.lang;
const t=(en,es)=>lang==='es'?es:en;
const assets=root.dataset.assets;
const copy=JSON.parse($('story-data').textContent);
const stories=copy.items;
root.hidden=false;
let mode=0, step=0, state={}, photo='';
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>';
const act=(label,action,secondary=false)=>'<button class="'+(secondary?'alt':'act')+'" data-act="'+action+'">'+label+'</button>';
const group=(...items)=>'<div class="buttons">'+items.join('')+'</div>';
const ok=t=>'<p class="ok">'+t+'</p>';
const note=t=>'<small class="note">'+t+'</small>';
const check=(key,label)=>'<label class="option"><input type="checkbox" data-check="'+key+'" '+(state[key]?'checked':'')+'>'+label+'</label>';
const num=(key,label,max)=>'<label class="field">'+label+'<input type="number" data-key="'+key+'" min="1" max="'+max+'" step="1" value="'+state[key]+'" required></label>';
const vin='3TY•••••••••08219';
function vehicle(first=false){
  const url=first||!photo?assets+'tierra-pickup.webp':photo;
  return '<div class="vehicle"><img src="'+url+t('" alt="Sample vehicle listing"><div><b>2022 Toyota Tacoma</b>','" alt="Ejemplo de anuncio"><div><b>2022 Toyota Tacoma</b>')+
    note(first?t('Stock T-218 · 42,310 mi','Unidad T-218 · 42,310 mi'):t('Stock T-219 · ','Unidad T-219 · ')+state.miles.toLocaleString('en-US')+' mi')+
    '<strong>'+money(first?31900:state.price)+'</strong></div></div>';
}
function website(){
  const count=Number(!state.sold)+Number(state.published);
  return t('<div class="web"><div class="address">Rio Auto Sales &nbsp; / &nbsp; Public inventory</div><div class="listings">','<div class="web"><div class="address">Rio Auto Sales &nbsp; / &nbsp; Inventario en línea</div><div class="listings">')+
    (!state.sold?vehicle(true):'')+(state.published?vehicle():'')+
    (!count?t('<div class="empty">No Tacomas available today.</div>','<div class="empty">No hay Tacomas disponibles hoy.</div>'):'')+
    '</div></div>';
}
function restart(){
  if(photo) URL.revokeObjectURL(photo);
  photo='';step=0;
  state={phase:0,channels:[],sold:false,lookup:false,miles:38120,price:32500,published:false,applied:false,consent:false,credit:false,submitted:false,matched:false,rate:350,carrier:false,shipper:false,booked:false,receipt:false,billed:false};
  render();
}
function selectStory(index){
  if(Object.keys(state).length)sessions[mode]={state,step,photo};
  mode=index;
  const story=stories[index];
  $('question').textContent=story.question;
  $('setup').textContent=story.setup;$('shop').textContent=story.shop;
  root.querySelectorAll('[data-story]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.story)===index));
  const active=root.querySelector('[data-story][aria-pressed="true"]');
  const strip=active.parentElement;
  if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=active.offsetLeft-strip.firstElementChild.offsetLeft;
  if(sessions[mode]){({state,step,photo}=sessions[mode]);render()}
  else{ photo='';restart() }
  loadFilm();
}
function dealer(){
  const s=state;
  if(step===0)return t('<h3>Sales desk</h3>','<h3>Ventas</h3>')+row('Tacoma · T-218',s.sold?t('Sold','Vendida'):t('Available','Disponible'))+website()+
    (s.sold?ok(t('T-218 is off the website. Your office still has the sale on file.','La T-218 ya no aparece en línea. La oficina conserva el registro de venta.'))+group(act(t('Add the next truck','Agregar otra camioneta'),'1'),act(t('Undo sale','Deshacer venta'),'sold',true)):group(act(t('Mark Tacoma sold','Marcar como vendida'),'sold')))+note(t('This example updates both views here. No real listing changes.','Esta demostración no cambia anuncios reales.'));
  const published=s.published;
  if(step===1)return t('<h3>New arrival · T-219</h3>','<h3>Nueva unidad · T-219</h3>')+row(t('Sample VIN','VIN de ejemplo'),vin)+
    (!s.lookup?t('<p>A second Tacoma just came in. Try looking up the sample VIN.</p>','<p>Acaba de llegar otra Tacoma. Consulta el VIN de ejemplo.</p>')+group(act(t('Look up sample VIN','Consultar VIN de ejemplo'),'lookup')):row(t('Year and make','Año y marca'),'2022 Toyota')+row(t('Model','Modelo'),'Tacoma · Double Cab')+
      (published?row(t('Mileage','Millas'),s.miles.toLocaleString('en-US')):num('miles',t('Odometer reading (mi)','Lectura del odómetro (mi)'),999999))+
      group(act(t('Continue to photos','Continuar a fotos'),'2')))+note(t('Illustrative VIN result. Mileage comes from the vehicle.','Resultado simulado. Lee las millas en el vehículo.'));
  if(!s.lookup)return t('<h3>Start with the new arrival</h3><p>Pull in the vehicle details first so the listing and buyer’s file refer to the right truck.</p>','<h3>Empieza con el nuevo vehículo</h3><p>Consulta los datos para vincular el anuncio y el comprador al vehículo correcto.</p>')+group(act(t('Look up sample VIN','Consultar VIN de ejemplo'),'lookup'));
  if(step===2)return '<h3>'+(published?t('Dealer website · Available','Sitio web · Disponible'):t('Listing preview','Vista previa del anuncio'))+'</h3>'+vehicle()+
    (published?ok(t('T-219 is listed at ','La T-219 se anuncia en ')+money(s.price)+t('. The showroom and website use the same price and photos.','. La agencia y el sitio web comparten precio y fotos.'))+group(act(t('Start a buyer application','Iniciar solicitud'),'3'),...(!s.applied?[act(t('Edit listing','Editar anuncio'),'edit',true)]:[]),act(t('See inventory','Ver inventario'),'0',true)):
    num('price',t('Asking price ($)','Precio de venta ($)'),999999)+t('<label class="field">Choose a vehicle photo<input type="file" accept="image/jpeg,image/png,image/webp" id="upload"></label>','<label class="field">Elige una foto del vehículo<input type="file" accept="image/jpeg,image/png,image/webp" id="upload"></label>')+note(t('Use the illustration or choose your own photo. It stays in this tab.','Usa la ilustración o elige tu foto. Solo se muestra en esta pestaña.'))+group(act(t('Publish sample listing','Publicar anuncio de ejemplo'),'publish')));
  if(!published)return t('<h3>The buyer needs a listing</h3><p>Set the price and publish the truck so the buyer can select it.</p>','<h3>Publica el vehículo</h3><p>Fija el precio y publica el anuncio para que el comprador pueda elegirlo.</p>')+group(act(t('Review the listing','Revisar anuncio'),'2'));
  if(step===3)return t('<h3>Buyer application</h3>','<h3>Solicitud del comprador</h3>')+row(t('Selected vehicle','Vehículo'),'Tacoma · T-219')+row(t('Price','Precio'),money(s.price))+row(t('Fictional buyer','Comprador ficticio'),'Alex Rivera')+
    row(t('Buyer details','Datos del comprador'),t('Sample file attached','Archivo de ejemplo adjunto'))+row(t('Credit permission','Autorización de crédito'),s.consent?t('Sample consent on file','Autorización simulada'):t('Awaiting sample consent','Autorización pendiente'))+
    (s.applied?ok(t('The finance desk has Alex’s sample file and the selected Tacoma. No retyping.','Financiamiento ya tiene el expediente de Alex y la Tacoma seleccionada.'))+group(act(t('Review at finance desk','Revisar en financiamiento'),'4')):
      t('<p>In this example, Alex completes the application and gives permission for a credit check.</p>','<p>En el ejemplo, Alex completa la solicitud y autoriza la consulta de crédito.</p>')+group(act(t('Simulate buyer completing the form','Simular solicitud completa'),'apply')))+note(t('No personal information is collected.','No se recopilan datos personales.'));
  if(!s.applied)return t('<h3>Waiting for a buyer</h3><p>A buyer needs to complete the application and permission step first.</p>','<h3>En espera del comprador</h3><p>Primero se requiere la solicitud y la autorización del comprador.</p>')+group(act(t('Open buyer application','Abrir solicitud'),'3'));
  return t('<h3>Finance desk</h3>','<h3>Financiamiento</h3>')+row(t('Applicant','Solicitante'),'Alex Rivera · T-219')+row(t('Permission','Autorización'),t('Sample consent on file','Autorización simulada'))+row(t('Credit report','Informe de crédito'),s.credit?t('Sample report attached','Informe de ejemplo adjunto'):t('Not requested','Sin solicitar'))+
    (!s.credit?group(act(t('Simulate credit pull','Simular consulta de crédito'),'credit')):row(t('Selected lender','Entidad financiera'),'Sample Auto Finance')+row(t('Vehicle price','Precio del vehículo'),money(s.price))+
    (s.submitted?ok(t('Sample package sent in the demo. The lender’s decision is still pending.','Envío simulado. Falta la decisión de la entidad.'))+group(act(t('Restart dealership story','Reiniciar ejemplo'),'restart')):
    t('<p>Review the application, vehicle details and sample report before sending.</p>','<p>Revisa la solicitud, los datos del vehículo y el informe antes de enviar.</p>')+group(act(t('Simulate lender submission','Simular envío al banco'),'submit'))))+
    note(t('Simulation only. No credit inquiry, lender connection or approval.','Simulación sin consultas de crédito, conexión bancaria ni aprobación.'));
}
function freight(){
  const s=state;
  if(step===0)return t('<h3>Pickup request · 1:08 PM</h3>','<h3>Solicitud de carga · 1:08 p. m.</h3>')+row(t('Route','Ruta'),t('Waco to Dallas','Waco a Dallas'))+row(t('Pickup','Recogida'),t('3 PM · Dry van','3 p. m. · Caja seca'))+row(t('Shipper offer','Oferta del cliente'),'$425')+
   (s.matched?ok(t('T-17 is in Waco with an empty dry van from 2 PM. The driver is headed to Dallas.','El T-17 tiene caja seca y estará libre en Waco a las 2. Va a Dallas.'))+row('T-08 · San Antonio',t('Too far away','Demasiado lejos'))+row('T-12 · Waco',t('Flatbed','Plataforma'))+group(act(t('Review T-17','Revisar T-17'),'1')):group(act(t('Find a matching truck','Buscar camión disponible'),'match')))+note(t('Fictional dispatch board. No carrier is contacted.','Panel ficticio. No se contacta a transportistas.'));
  if(!s.matched)return t('<h3>Which truck can make it?</h3><p>Compare the request with the three trucks on the board first.</p>','<h3>¿Qué camión puede llegar?</h3><p>Compara la solicitud con los tres camiones disponibles.</p>')+group(act(t('Find a matching truck','Buscar camión disponible'),'match'));
  if(step===1)return t('<h3>T-17 · Waco to Dallas</h3>','<h3>T-17 · Waco a Dallas</h3>')+row(t('Shipper rate','Tarifa del cliente'),'$425')+(s.booked?row(t('Carrier rate','Tarifa del transportista'),money(s.rate)):num('rate',t('Carrier rate ($)','Tarifa del transportista ($)'),9999))+
    row(t('Before other costs','Antes de otros gastos'),'<span id="margin">'+money(425-s.rate)+'</span>')+
    (s.booked?ok(t('Terms confirmed for this example.','Condiciones confirmadas para el ejemplo.')):check('carrier',t('Carrier confirms the rate, dry van and driver availability.','El transportista confirma la tarifa, la caja seca y la disponibilidad.'))+check('shipper',t('Shipper confirms 3 PM pickup and 6 PM delivery.','El cliente confirma la recogida a las 3 y la entrega a las 6.')))+
    group(act(t('Review booking','Revisar reserva'),'2'));
  if(!s.carrier||!s.shipper)return t('<h3>Two calls before booking</h3><p>Check with the carrier and shipper. Confirm the equipment, price and timing before committing the truck.</p>','<h3>Dos llamadas antes de reservar</h3><p>Confirma el equipo, la tarifa y los horarios con ambas partes antes de reservar.</p>')+group(act(t('Review confirmations','Verificar condiciones'),'1'));
  if(step===2)return t('<h3>Booking · T-17</h3>','<h3>Reserva · T-17</h3>')+row(t('Pickup','Recogida'),'Waco · 3 PM')+row(t('Delivery','Entrega'),'Dallas · 6 PM')+row(t('Shipper / carrier','Cliente / transportista'),money(425)+' / '+money(s.rate))+
    (s.booked?ok(t('Truck assigned. Dispatch has the pickup details and billing has the quoted rate.','Camión asignado. Despacho tiene los datos y facturación tiene la tarifa.'))+group(act(t('Review delivery','Revisar entrega'),'3')):group(act(t('Book sample load','Reservar carga de ejemplo'),'book')));
  if(!s.booked)return t('<h3>Complete the booking first</h3>','<h3>Completa la reserva primero</h3>')+group(act(t('Review booking','Revisar reserva'),'2'));
  return t('<h3>Delivery · Dallas</h3>','<h3>Entrega · Dallas</h3>')+row(t('Load','Carga'),t('T-17 · Waco to Dallas','T-17 · Waco a Dallas'))+row(t('Billing','Facturación'),s.billed?t('Ready to invoice','Lista para facturar'):t('On hold','En espera'))+
    (s.billed?ok(t('The signed receipt and $425 shipper rate are together in the billing queue.','Facturación recibió el comprobante firmado y la tarifa de $425.'))+group(act(t('Restart broker story','Reiniciar ejemplo'),'restart')):check('receipt',t('Attach the sample signed delivery receipt.','Adjuntar comprobante firmado de ejemplo.'))+group(act(t('Queue for billing','Pasar a facturación'),'invoice')))+note(t('This example does not send an invoice.','No se envía una factura real.'));
}
// These readouts derive from the exercise, including edits, undo and restart.
function dispatchBoard(){
  const status=state.billed?t('Ready to invoice','Lista para facturar'):
    state.booked?t('Booked','Reservado'):state.matched?t('Match found','Compatible'):t('3 trucks to check','3 camiones por revisar');
  return `<div class="dispatch-board" data-assigned="${state.booked}" data-delivered="${state.billed}">
    <div class="skyline" style="background-image:url('${assets}waco-dallas.svg')">
      <div class="lane"><i></i></div>
      <strong>${state.matched?'T-17':'I-35'}</strong>
    </div>
    <div class="readout"><b>Waco</b><span>${status}</span><b>Dallas</b></div>
  </div>`;
}
function inventoryBoard(){
  const listed=Number(!state.sold)+Number(state.published);
  const file=state.submitted?t('Sent','Enviada'):state.credit?t('Report ready','Con informe'):
    state.applied?t('On file','Recibida'):'—';
  return `<div class="inventory-board">
    <div>${t('In stock','En lote')}<b>${Number(!state.sold)+Number(state.lookup)}</b></div>
    <div>${t('Online','En línea')}<b>${listed}</b></div>
    <div>${t('Application','Solicitud')}<b>${file}</b></div>
  </div>`;
}
// Keep the auction demo local. The only simulated events are the completed
// handoffs. Listing visibility and notifications follow the stock state.
function arrivalBoard(){
  const {stock}=stories[mode].car;
  const phase=state.phase;
  return '<div class="inventory-board arrival-board"><div>'+t('Stock','Unidad')+'<b>'+(phase?stock:'—')+'</b></div><div>'+t('Inventory','Inventario')+'<b>'+
    (phase>=4?t('Ready','Listo'):phase>=2?t('In prep','En proceso'):phase?t('In transit','En camino'):'—')+
    '</b></div><div>'+t('Website','Página web')+'<b>'+(phase>=4?t('Listed','Publicado'):t('Off','Sin publicar'))+'</b></div></div>';
}
function auction(){
  const story=stories[mode],{year,make,model,stock,vin,price,miles,photos}=story.car;
  const name=year+' '+make+' '+model;
  const {phase,channels}=state;
  const social=['Instagram','Facebook'];
  const platforms=[...social,'Google Ads'];
  const chosen=platforms.filter(label=>channels.includes(label));
  const ad=chosen.includes('Google Ads');
  const channelText=chosen.join(t(' and ',' y '));
  const listing='<div class="vehicle"><img src="'+assets+story.image+'.webp" alt=""><div><b>'+name+'</b>'+
      note(stock+' · '+miles.toLocaleString('en-US')+' mi')+'<strong>'+money(price)+'</strong></div></div>';
  const task=(who,time,msg)=>'<div class="arrival-alert"><b>'+who+' · '+time+'</b><span>'+msg+'</span></div>';
  const hint=note(t('This is a simulation. No notifications, posts or ads leave this page.','Es una simulación. Los avisos, las publicaciones y los anuncios se quedan en esta página.'));
  const next=(label,action)=>group(act(label,action));
  const move=dest=>next(story.steps[dest][0],String(dest));
  const heading=label=>'<h3>'+label+'</h3>';
  const content=()=>{
    if(step>phase)return heading(t('First, finish this step','Primero completa este paso'))+
      '<p>'+story.steps[phase][1]+'</p>'+move(phase);
    if(step===0){
      const receipt='<div class="auction-bill"><div><b>'+t('Auction bill of sale','Factura de subasta')+'</b><small>Rio Auto Sales</small></div><div class="serial">VIN '+vin+'</div></div>';
      return heading(t('A car just sold at auction','Compra en la subasta'))+receipt+
        (phase?row(t('VIN match','Datos del VIN'),name)+row(t('Stock number','Unidad'),stock)+move(1):
        next(t('Scan sample VIN','Escanear VIN de ejemplo'),'scan-vin')+note(t('Try the sample bill. No camera or upload needed.','Usa la factura de ejemplo. No necesitas cámara ni archivos.')));
    }
    if(step===1)return heading(t('VIN matched','VIN identificado'))+row(t('Year','Año'),year)+row(t('Make','Marca'),make)+row(t('Model','Modelo'),model)+
      row(t('Stock number','Unidad'),stock)+note(t('The VIN fills in the vehicle details. The dealership assigns the stock number.','El VIN proporciona los datos del auto. La agencia asigna el número de unidad.'))+
      (phase===1?next(t('Confirm arrival at the lot','Confirmar llegada al lote'),'arrive'):ok(t('Checked in at 9:00 AM.','Recibido a las 9:00 a. m.'))+move(2));
    if(step===2)return heading(t('Detailing task','Tarea de limpieza'))+
      task('Luis',t('9:00 AM','9:00 a. m.'),t('The Civic just arrived. Pick up the keys at the front desk and detail C-231.','Llegó el Civic. Recoge las llaves en recepción y limpia la unidad C-231.'))+
      (phase===2?note(t('Check-in added the Civic to inventory and sent Luis this notification.','Al registrar la llegada, se agregó el Civic al inventario y se avisó a Luis.'))+
      next(t('Mark detailing complete','Terminar limpieza'),'detail'):ok(t('Luis finished at 10:15 AM. Maya was notified.','Luis terminó a las 10:15 a. m. Se le avisó a Maya.'))+move(3));
    if(step===3&&phase===3)return heading(t('Photo task','Tarea de fotografía'))+
      task('Maya',t('10:15 AM','10:15 a. m.'),t('C-231 is clean. Take the listing photos and save them to this stock number.','La unidad C-231 ya está limpia. Toma las fotos y guárdalas en su ficha.'))+
      row(t('Verified mileage','Millas verificadas'),miles.toLocaleString('en-US')+' mi')+
      row(t('Approved price','Precio autorizado'),money(price))+
      next(t('Save 12 sample photos','Guardar 12 fotos de ejemplo'),'attach-photos')+note(t('The website will publish automatically once the photo set is saved.','El sitio publicará el auto automáticamente al guardar las fotos.'));
    if(step===3)return heading(t('Now on the website','Ya está en la página'))+
      '<div class="web"><div class="address">Rio Auto Sales · '+t('Public inventory','Inventario en línea')+'</div><div class="listings">'+listing+'</div></div>'+
      row(t('10:35 AM · Stock file','10:35 a. m. · Ficha'),photos+t(' photos saved',' fotos guardadas'))+
      row(t('10:36 AM · Website','10:36 a. m. · Sitio web'),t('Published','Publicado'))+
      next(t('Choose where to promote it','Elegir dónde promocionarlo'),'4');
    if(step===4){
      const choice=label=>'<button data-act="channel" data-channel="'+label+'" aria-pressed="'+chosen.includes(label)+'"><i aria-hidden="true">'+(chosen.includes(label)?'✓':'')+'</i>'+label+'</button>';
      const channelsUI='<div class="auction-channels"><div><b>'+t('Social post','Publicación en redes')+'</b>'+social.map(choice).join('')+'</div><div><b>'+t('Or a search ad','O un anuncio')+'</b>'+choice('Google Ads')+'</div></div>';
      const preview=ad?'<div class="search-ad">'+note(t('Sponsored · Rio Auto Sales','Patrocinado · Rio Auto Sales'))+'<b>'+name+' · '+money(price)+'</b><p>'+t('See 12 photos and request a test drive.','Mira las 12 fotos y solicita una prueba de manejo.')+' '+stock+'</p></div>':
        listing+'<p>'+t('Just in at Rio Auto Sales. Want a test drive? Message us about ','Acaba de llegar a Rio Auto Sales. ¿Quieres probarlo? Pregunta por la unidad ')+stock+'.</p>';
      return heading(t('Where should buyers see it?','¿Dónde quieres anunciarlo?'))+channelsUI+
        (chosen.length?'<div class="web"><div class="address">'+channelText+t(' · Preview',' · Vista previa')+'</div><div class="auction-preview">'+preview+'</div></div>'+
         next(ad?t('Simulate Google ad','Simular anuncio de Google'):t('Simulate post','Simular publicación'),'promote'):
         note(t('Choose one or both social networks, or select Google Ads.','Elige una o ambas redes sociales, o selecciona Google Ads.')))+hint;
    }
    return heading(t('Waiting for the first inquiry','En espera de la primera consulta'))+
      ok(channelText+' · '+(ad?t('Sample ad created','Anuncio simulado creado'):t('Sample post published','Publicación simulada')))+
      row(t('Listing','Anuncio'),name+' · '+stock)+row(t('Inquiries','Consultas'),t('Pending','Pendientes'))+
      note(t('New responses would appear here under the same stock number.','Las respuestas aparecerían aquí bajo el mismo número de unidad.'))+
      group(act(t('Try another channel','Probar otro canal'),'another'),act(t('Start over','Reiniciar'),'restart',true))+hint;
  };
  return '<div class="arrival" data-phase="'+phase+'">'+content()+'</div>';
}
function advanceAuction(action,channel){
  const s=state;
  const moves=['scan-vin','arrive','detail','attach-photos','promote'];
  if(action==='another'){s.phase=step=4;s.channels=[];return}
  if(action==='channel'){
    const prior=s.channels;
    if(prior.includes(channel))s.channels=prior.filter(name=>name!==channel);
    else s.channels=channel==='Google Ads'?[channel]:[...prior.filter(name=>name!=='Google Ads'),channel];
    s.phase=4;
    return;
  }
  if(action===moves[s.phase]&&(action!=='promote'||s.channels.length)){
    s.phase++;
    // Leave the newly published website visible before asking about promotion.
    step=action==='attach-photos'?3:s.phase;
  }
}
const examples={broker:freight,dealer,auction};
const readouts={broker:dispatchBoard,dealer:inventoryBoard,auction:arrivalBoard};
function render(){
  $('choices').innerHTML=stories[mode].steps.map(([title,desc],i)=>'<button data-step="'+i+'" aria-pressed="'+(step===i)+'">'+title+(step===i?'<small>'+desc+'</small>':'')+'</button>').join('');
  const id=stories[mode].id;
  $('screen').innerHTML=(readouts[id]?.()||'')+examples[id]();
}
function reveal(){
  const panel=root.querySelector('.example');
  if(panel.getBoundingClientRect().top<0||panel.getBoundingClientRect().top>innerHeight*.55)panel.scrollIntoView({block:'start'});
}
$('screen').addEventListener('input',e=>{
  const k=e.target.dataset.key;
  if(k&&e.target.validity.valid){
    state[k]=Number(e.target.value);
    if(k==='rate'){$('margin').textContent=money(425-state.rate);state.carrier=false;$('screen').querySelector('[data-check="carrier"]').checked=false}
    if(k==='price')$('screen').querySelector('.vehicle strong').textContent=money(state.price);
  }
});
$('screen').addEventListener('change',e=>{
  if(e.target.dataset.check)state[e.target.dataset.check]=e.target.checked;
  if(e.target.id==='upload'&&e.target.files.length){
    const file=e.target.files[0];
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){e.target.value='';return}
    if(photo)URL.revokeObjectURL(photo);photo=URL.createObjectURL(file);
    $('screen').querySelector('.vehicle img').src=photo;
  }
});
root.addEventListener('click',event=>{
  const b=event.target.closest('button');if(!b)return;
  const {story,step:dest,act:a}=b.dataset;
  if(story!==undefined){
    running=!reduced.matches;
    $('textStory').open=false;
    if(mode!==Number(story))selectStory(Number(story));
    else {reel.currentTime=0;sync()}
    $('stories').scrollIntoView();return;
  }
  if(b.id==='reset'||a==='restart'){restart();reveal();return}
  if(dest===undefined&&!a)return;
  const field=$('screen').querySelector('[data-key]');if(field&&!field.reportValidity())return;
  if(dest!==undefined) step=Number(dest);
  else if(!isNaN(Number(a)))step=Number(a);
  else if(stories[mode].id==='auction')advanceAuction(a,b.dataset.channel);
  else switch(a){
    case 'sold':state.sold=!state.sold;break;
    case 'lookup':state.lookup=true;step=1;break;
    case 'publish':state.published=true;break;
    case 'edit':state.published=false;break;
    case 'apply':state.applied=state.consent=true;break;
    case 'credit':state.credit=true;break;
    case 'submit':state.submitted=true;break;
    case 'match':state.matched=true;step=0;break;
    case 'book':state.booked=true;break;
    case 'invoice':if(!state.receipt){const input=$('screen').querySelector('input');input.required=true;input.reportValidity();return}state.billed=true;break;
  }
  render();reveal();
});
const reel=$('reel'), chapters=[...root.querySelectorAll('[data-time]')];
const phone=matchMedia('(max-width:720px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let running=!reduced.matches,visible=false,loadId=0;
const sessions=[];
function playingState(){
  const label=reel.paused?t('Play','Reproducir'):t('Pause','Pausar');
  $('play').setAttribute('aria-label',label);$('play').title=label;
  $('play').querySelector('path').setAttribute('d',reel.paused?'M6 3l15 9-15 9z':'M5 3h5v18H5zM14 3h5v18h-5z');
}
function progress(){
  const time=reel.currentTime;
  chapters.forEach((btn,i)=>{
    const start=Number(btn.dataset.time),end=Number(chapters[i+1]?.dataset.time||root.dataset.duration);
    btn.style.setProperty('--pct',Math.min(100,Math.max(0,100*(time-start)/(end-start)))+'%');
    if(time>=start&&time<end)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current');
  });
  $('endLink').hidden=time<Number(chapters.at(-1).dataset.time)+.3;
}
function sync(){
  if(!running||!visible||document.hidden){reel.pause();return}
  const id=loadId;
  reel.play().then(()=>{$('notice').hidden=true}).catch(e=>{
    if(id===loadId&&e.name!=='AbortError'){running=false;$('notice').hidden=false;playingState()}
  });
}
function loadFilm(time=0){
  const id=++loadId;
  const base=assets+lang+'-'+stories[mode].id+(phone.matches?'-mobile':'');
  reel.poster=base+'.webp';reel.src=base+'.mp4';reel.muted=true;
  $('download').href=reel.src;
  reel.setAttribute('aria-label',stories[mode].name+t(' · Illustrated story',' · Historia ilustrada'));
  $('transcript').innerHTML='<p><strong>'+stories[mode].shop+t(' · Fictional dashboard</strong></p><p>',' · Panel ficticio</strong></p><p>')+stories[mode].quote.replace('<br>',' ')+' '+stories[mode].context+'</p>'+
    (stories[mode].sequence?'<p>'+stories[mode].sequence+'</p>':'')+
    stories[mode].messages.map(([a,b])=>'<p><strong>'+a+'</strong> '+b+'</p>').join('')+
    '<p>'+copy.ad.join(' ')+' '+copy.free+' · ivan@ivanadiaz.com</p>';
  reel.onloadedmetadata=()=>{if(id===loadId&&time>0)reel.currentTime=time};
  progress();sync();
}
function toggle(){running=reel.paused;sync()}
$('play').onclick=toggle;reel.onclick=toggle;
$('again').onclick=()=>{reel.currentTime=0;running=true;sync()};
// A paused chapter opens on its readable frame. Playback starts at the transition.
chapters.forEach((btn,i)=>btn.onclick=()=>{
  const start=Number(btn.dataset.time);
  const still=[Number(chapters[1].dataset.time)-.6, start+1.25, Number(chapters[3].dataset.time)-1, start+.9];
  reel.currentTime=reel.paused?still[i]:start;
  progress();
});
reel.ontimeupdate=progress;reel.onplay=playingState;reel.onpause=playingState;
reel.onended=()=>{if(!reduced.matches&&running&&visible)selectStory((mode+1)%stories.length);else running=false};
document.addEventListener('visibilitychange',sync);
phone.addEventListener('change',()=>loadFilm(reel.currentTime));
reduced.addEventListener('change',()=>{if(reduced.matches){running=false;sync()}});
$('textStory').ontoggle=()=>{if($('textStory').open){running=false;sync()}};
root.querySelector('.work').addEventListener('focusin',()=>{running=false;sync()});
new IntersectionObserver(entries=>{visible=entries[0].intersectionRatio>=.35;sync()},{threshold:[0,.35]}).observe(reel);
const initial=new URLSearchParams(location.search).get('story');
selectStory(Math.max(0,stories.findIndex(item=>item.id===initial)));
})();
