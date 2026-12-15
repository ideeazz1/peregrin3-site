// One case, seen from above. Each page remains legible during a reading hold.
const {offer,extraCSS}=require('../tierra/conversation.cjs');
const fs=require('node:fs'),path=require('node:path');
const css=fs.readFileSync(path.join(__dirname,'film.css'),'utf8');
const action=fs.readFileSync(path.join(__dirname,'motion.js'),'utf8');
module.exports=function cpa({story,copy,phone,lang}){
 const t=(a,b)=>lang==='es'?b:a;
 const {name,dob,address,email,code,invoice,total}=story.client;
 const [W,H]=phone?[800,1000]:[1600,830];
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const caption=(label,headline,status,i)=>`<section class="narrative" id="scene${i}"><small>0${i+1} <i></i> ${label}</small><h1>${headline}</h1><p>${status}</p></section>`;
 const mail='<svg viewBox="0 0 36 28"><rect x="2" y="3" width="32" height="22" rx="4"/><path d="M3 5l15 12L33 5"/></svg>';
 const text='<svg viewBox="0 0 36 28"><path d="M6 3H30Q34 3 34 7V17Q34 21 29 21H14L6 26V21Q2 21 2 17V7Q2 3 6 3Z"/><path d="M10 12h16"/></svg>';
 const corner='<svg viewBox="0 0 94 116" class="clip"><defs><linearGradient id="metal"><stop stop-color="#985635"/><stop offset=".3" stop-color="#ffcb93"/><stop offset=".6" stop-color="#bb673e"/><stop offset=".85" stop-color="#ffe1be"/><stop offset="1" stop-color="#bc6d44"/></linearGradient></defs><path d="M58 24V82A21 21 0 0 1 16 82V19A15 15 0 0 1 46 19V80A9 9 0 0 1 28 80V33" fill="none" stroke="url(#metal)" stroke-width="6" stroke-linecap="round"/></svg>';
 const emblem=`<svg viewBox="-52 -52 104 104" class="seal">${repeat(30,i=>'<ellipse rx="20" ry="49" transform="rotate('+i*6+')" fill="none" stroke="currentColor" stroke-width=".8"/>')}<circle r="26" fill="#f5eddd" stroke="currentColor"/><path d="M-12 0L-4 9L13-10" fill="none" stroke="currentColor" stroke-width="5"/></svg>`;
 const w2=`<div class="form paper"><b>W-2</b><small>${t('Wages','Salarios')}</small><div class="fields">${repeat(8,()=>'<i></i>')}</div></div>`;
 const identity=`<div class="idcard"><div class="guilloche"></div><b>ID</b><span>AR</span><strong>${name}</strong><i>${dob}</i></div>`;
 const label=(num,icon,desc)=>`<div class="origin source${num}">${icon}${desc}</div>`;
 const grid=(a,b)=>`<div class="pair"><small>${a}</small><b>${b}</b></div>`;
 const docs=[['W-2',t('Wages','Salarios')],['1099-INT',t('Interest','Intereses')],['ID',t('Identity','Identidad')]];
 const landscape=`<svg class="print" viewBox="0 0 156 176" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="140" height="160"/><circle cx="93" cy="63" r="34" fill="#ce764b" stroke="none"/><path d="M9 103L44 63L79 96L117 74L147 112V167H9Z" fill="#c1cfc6"/>${repeat(12,i=>'<path d="M9 '+(96+i*6)+'q48 '+(-24+i*2)+' 74 3t64 -2"/>')}</svg>`;
 const captions=[
  [t('Tax office','Oficina fiscal'),t('“I texted my ID. <em>Did you get my W-2?”</em>','«Mandé mi ID por mensaje. <em>¿Recibieron mi W-2?»</em>'),t('Two inboxes. One client.','Dos bandejas. Una clienta.')],
  [t('Client database · CRM','Base de clientes · CRM'),t('Ana’s file <em>sorts itself.</em>','El expediente <em>se organiza solo.</em>'),t('Ana receives a list of what arrived.','Ana recibe la lista de archivos recibidos.')],
  [t('Tax preparation','Preparación fiscal'),t('Review once. <em>Skip the retyping.</em>','Revisa una vez. <em>Sin volver a teclear.</em>'),t('Ana gets an update when the CPA sends her file.','Ana recibe un aviso al enviar el expediente.')],
  [t('Confirmation','Confirmación'),t('Tax prep confirms. <em>The CRM replies.</em>','El programa confirma. <em>El CRM responde.</em>'),t('Ana gets her status and invoice by email.','Ana recibe la actualización y su factura por correo.')],
  [t('Optional service','Servicio opcional'),t('Need funds <em>before the refund?</em>','¿Necesitas dinero <em>antes del reembolso?</em>'),t('Ana chooses whether to ask for details.','Ana decide si quiere más información.')],
  [t('Quarterly emails','Correos trimestrales'),t('After tax season, <em>stay in touch.</em>','Tras la declaración, <em>sigue en contacto.</em>'),t('Only the topics Ana signed up for.','Solo los temas que Ana eligió.')]
 ].map((row,i)=>caption(...row,i)).join('');
 const sheet=`<div id="folder"><div class="tab">${code}</div>
   <div class="inside"></div>
   <div class="forms">${w2}<div class="interest paper">1099-INT<div class="fields">${repeat(6,()=>'<i></i>')}</div></div></div>
   ${identity}
   <div id="pocket"><div><small>${t('Client file','Expediente')}</small><b>${name}</b></div><strong>03</strong></div>
   ${corner}
   ${label(1,mail,t('Email · 2 PDFs','Correo · 2 PDF'))}${label(2,text,t('Text · Photo','Mensaje · Foto'))}
 </div>`;
 const profile=`<div id="profile" class="leaf paper">
    <div class="mast"><b>${name}</b><span>CRM / ${code}</span></div>
    <div class="contact">${grid(t('Date of birth','Nacimiento'),dob)}${grid(t('Email','Correo'),email)}${grid(t('Home address','Domicilio'),address)}</div>
    <div class="file-list">${docs.map(([doc,cat],i)=>`<div class="entry e${i}"><b>${doc}</b><span>${cat}</span><i>${i===2?'JPG':'PDF'}</i><strong>✓</strong></div>`).join('')}</div>
    <div class="receipt">${mail} ${t('Receipt sent to Ana','Acuse enviado a Ana')}</div></div>`;
 const app=`<div id="transfer" class="leaf paper">
    <div class="mast"><b>${t('Tax prep','Impuestos')}</b><span>${code}</span></div>
    <div class="pairing"><b>CRM</b><i class="link"><span></span></i><strong>API</strong><i class="link"><span></span></i><b>${t('Tax app','Software')}</b></div>
    <div class="transferred">${grid(t('Taxpayer','Contribuyente'),name)}${grid(t('Forms','Formularios'),'W-2 · 1099-INT')}${grid(t('Identity','Identidad'),t('ID verified','ID verificada'))}</div>
    <div class="reply">${t('Tax app → CRM · Processed','Software → CRM · Procesado')} ✓</div>
    <div class="ribbon"><span>${t('Reviewed by CPA','Revisión completa')}</span><b>${t('Export complete','Datos enviados')} ✓</b></div>
  </div>`;
 const invoiceCard=`<div id="bill" class="leaf paper"><div class="mast"><b>${t('Invoice','Factura')}</b><span>№ ${invoice}</span></div>
  <div class="billFor">${story.shop}<br><b>${name}</b></div><div class="dollars"><span>${t('Tax preparation','Servicio fiscal')}</span><b>$${total}</b></div>
  <div class="rubber">${t('Confirmed','Confirmado')}</div>
  <div class="fold"><div></div></div><div class="receipt">${mail} ${t('Invoice sent','Factura enviada')} · 2:10 ${t('PM','p. m.')}</div></div>`;
 const loan=`<div id="advance" class="leaf paper"><div class="mast"><b>${t('Refund advance','Anticipo')}</b>${emblem}</div>
  <div class="letter"><b>${t('Hi Ana,','Hola, Ana:')}</b>
   <p>${t('Would you like details about a refund advance loan?','¿Quieres información sobre un préstamo a cuenta de tu reembolso?')}</p>
   <small>${t('Optional · Subject to lender approval','Opcional · Sujeto a aprobación del prestamista')}</small></div>
  <div class="choices"><span>${t('Send details','Ver detalles')}</span><span>${t('No thanks','No, gracias')}</span></div><div class="reply-detail">${t('Ana requested loan details','Ana solicitó información')} ✓</div></div>`;
 const follow=`<div id="post" class="leaf paper">
   <div class="months">${t(['Jan','Apr','Jul','Oct'],['Ene','Abr','Jul','Oct']).map(m=>'<span>'+m+'</span>').join('')}</div>
   <div class="card-body"><div><b>${t('A tip for Ana','Consejo para Ana')}</b><p>${t('Keep a folder for each month’s business receipts.','Guarda los recibos del negocio en una carpeta por mes.')}</p></div>${landscape}</div>
   <div class="services"><small>${t('Can we help with anything else?','¿En qué más podemos ayudarte?')}</small>
    <b>${t('Bookkeeping · Notary · Title services','Contabilidad · Notaría · Títulos')}</b></div></div>`;
 return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${extraCSS}${css}</style><script src="gsap.min.js"></script><body>
 <main data-composition-id="tierra" data-width="${W}" data-height="${H}" data-duration="${story.duration}" data-fps="24">
  <div class="grain"></div>
  <header><b><img src="mark.svg">Peregrin3</b><span>${t('Fictional demo','Ejemplo ficticio')} &nbsp; / &nbsp; ${code}</span></header>
  ${captions}
  <div class="desk">${sheet}<div class="stack"></div>${profile}${app}${invoiceCard}${loan}${follow}</div>
  <footer>${repeat(6,i=>'<i class="tick'+i+'"></i>')}</footer>
  ${offer(copy)}
 </main><script>${action}</script></body></html>`;
};
module.exports.motion=[[0,3.84],[4.81,8.61],[10.81,14.95],[15.02,21.09],[21.83,26.9],[27.84,31.71],[32.83,33.85]];
