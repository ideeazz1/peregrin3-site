{
  const $ = i => document.getElementById(i);
  let es = false, tab = 0, shell = 'flour', picks = ['egg', 'potato', 'sausage'], diet = '', q = '', cart = [], slot = '', amount = 25, design = 0;
  const L = (a, b) => es ? b : a, amp = s => esc(s);

  $('scene').innerHTML = ART.scene;
  $('big').innerHTML = ART.big;
  $('truck').innerHTML = ART.truck;

  const toast = t => { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => $('toast').hidden = true, 3600); };
  const out = id => RRC.s.out.includes(id);

  // Today's special, set from the owner dashboard.
  const today = () => {
    const p = RRC.s.special, d = ITEMS[p.id], el = $('today');
    el.hidden = !p.on || out(p.id);
    if (el.hidden) return;
    const was = RRC.s.prices[p.id] ?? d.price;
    el.innerHTML = `${PHOTO[p.id] ? photo(p.id, 560, 420) : `<span class="ph">${ART.dish('eggs')}</span>`}<div><h2>${L("Today's special:", 'Especial de hoy:')} ${amp(d.name)} <i class="demo">Demo</i></h2><p>${amp(L(p.en, p.es) || L(d.en, d.es))}</p><p class="go"><button class="btn" type="button" data-add="${p.id}">${L('Add for', 'Agregar por')} ${usd(p.price)}</button>${p.price < was ? `<s>${usd(was)}</s>` : ''}</p></div>`;
  };

  // Seasonal offers. The first two are the cafe's own, from its Instagram posts. The third is set in the dashboard.
  const season = () => {
    const c = RRC.s.campaign, eve = austinDate() <= '2027-01-01', ny = POSTS.find(p => p.id === 'newyear'), wk = POSTS.find(p => p.id === 'weekend');
    const src = p => `<a href="${postUrl(p)}" target="_blank" rel="noopener" data-video="${p.id}">${L('From their Instagram', 'De su Instagram')}</a>`;
    $('season').innerHTML = [
      c?.on ? `<article><h2>${amp(L(c.en, c.es))} <i class="demo">Demo</i></h2><p>${amp(L(c.den, c.des))}</p><p class="go"><button class="btn" type="button" data-add="${c.item}" data-src="${c.id}">${L('Add', 'Agregar')} ${amp(ITEMS[c.item].name)}, ${usd(priceOf(c.item))}</button></p></article>` : '',
      eve ? `<article><h2>${L("New Year's breakfast", 'Desayuno de Año Nuevo')}</h2><p>${L("Open 8 AM to 3 PM on New Year's Eve and New Year's Day.", 'Abierto de 8 AM a 3 PM el 31 de diciembre y el 1 de enero.')} ${src(ny)}</p></article>` : '',
      `<article><h2>${L('2-for-1 mimosas', 'Mimosas 2 por 1')}</h2><p>${L('Every weekend, with your breakfast.', 'Todos los fines de semana, con tu desayuno.')} ${src(wk)}</p></article>`].join('');
  };

  // The video gallery. Each card links to the original and to something to order.
  let from = '';
  const play = '<svg class="play" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="30" fill="#fff"/><path d="M24 18l20 12-20 12z" fill="#bf1619"/></svg>';
  const reels = () => {
    $('reels').innerHTML = POSTS.map(p => `<article><a class="cov" href="${postUrl(p)}" target="_blank" rel="noopener" data-video="${p.id}">${p.media ? `<img src="${p.media}" alt="">` : ART.cover(p.id)}${play}<span>${L('Watch on Instagram', 'Ver en Instagram')}</span></a><h3>${amp(L(p.en, p.es))}</h3><p>“${amp(p.q)}”</p>${p.go ? `<a class="add" href="#${p.go}">${L("See New Year's hours", 'Ver horario de Año Nuevo')}</a>` : out(p.item) ? addBtn(p.item) : `<button type="button" class="add" data-add="${p.item}" data-src="${p.id}">${L('Add', 'Agregar')} ${amp(ITEMS[p.item].name)}, ${usd(priceOf(p.item))}</button>`}</article>`).join('');
    $('rprev').textContent = L('Previous', 'Anterior'); $('rnext').textContent = L('Next', 'Siguiente');
  };
  const slide = d => $('reels').scrollBy({ left: d * ($('reels').firstElementChild.offsetWidth + 20) * 2, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  $('rprev').addEventListener('click', () => slide(-1)); $('rnext').addEventListener('click', () => slide(1));
  $('reels').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && e.target === $('reels')) { e.preventDefault(); slide(d); } });

  const FAV = ['short-stack-combo', 'chicken-fried-steak-eggs', 'cheese-onion-hash-browns'];
  const FAVT = [['Two pancakes, two eggs, and bacon, sausage or fruit.', 'Dos hot cakes, dos huevos y tocino, salchicha o fruta.'], ['With eggs your way, toast and a side.', 'Con huevos a tu gusto, pan tostado y guarnición.'], ['Crispy, with sautéed onion, green pepper and cheddar.', 'Doraditos, con cebolla salteada, pimiento verde y queso cheddar.']];
  const FILL = { egg: ['Egg', 'Huevo'], potato: ['Potato', 'Papa'], sausage: ['Sausage', 'Salchicha'], bacon: ['Bacon', 'Tocino'], bean: ['Black bean', 'Frijol negro'], cheese: ['Cheese', 'Queso'], mushroom: ['Mushroom', 'Champiñón'], spinach: ['Spinach', 'Espinaca'], tomato: ['Tomato', 'Jitomate'], onion: ['Onion', 'Cebolla'], pepper: ['Bell pepper', 'Pimiento'] };

  const addBtn = id => out(id) ? `<span class="gone">${L('Sold out today', 'Agotado hoy')}</span>` : `<button type="button" class="add" data-add="${id}" aria-label="${L('Add', 'Agregar')} ${amp(ITEMS[id].name)}">${L('Add', 'Agregar')}</button>`;
  const plates = () => $('plates').innerHTML = FAV.map((id, i) => `<article class="${out(id) ? 'off' : ''}">${ART.plates[i]}<h3>${amp(ITEMS[id].name)}</h3><p>${L(...FAVT[i])}</p><b>${usd(priceOf(id))}</b>${addBtn(id)}</article>`).join('');

  const FILTERS = { veg: ['Vegetarian', 'Vegetariano', d => d.veg], pork: ['No pork', 'Sin cerdo', d => !d.pork], hot: ['Spicy', 'Picante', d => d.hot], ten: ['Under $10', 'Menos de $10', d => priceOf(d.id) < 10] };
  const marks = d => `${d.veg && d.cat !== 8 ? `<i class="mk v">${L('Vegetarian', 'Vegetariano')}</i>` : ''}${d.hot ? `<i class="mk h">${L('Spicy', 'Picante')}</i>` : ''}`;
  const row = d => `<div class="${out(d.id) ? 'off' : ''}"><span><h3>${amp(d.name)}</h3>${d.en ? `<p>${amp(L(d.en, d.es))}</p>` : ''}${marks(d)}</span><span class="act"><b>${usd(priceOf(d.id))}</b>${addBtn(d.id)}</span></div>`;
  const card = d => `<article class="${out(d.id) ? 'off' : ''}">${photo(d.id, 560, 420)}<h3>${amp(d.name)}</h3><b>${usd(priceOf(d.id))}</b><p>${amp(L(d.en, d.es))}</p><span class="act">${marks(d)}${addBtn(d.id)}</span></article>`;
  const menu = () => {
    const x = $('tabs').scrollLeft, all = diet || q;
    $('diet').innerHTML = Object.entries(FILTERS).map(([k, f]) => `<button type="button" id="d-${k}" aria-pressed="${k === diet}">${L(f[0], f[1])}</button>`).join('');
    $('tabs').innerHTML = MENU.map((m, i) => `<button type="button" role="tab" id="t${i}" aria-controls="items" aria-selected="${!all && i === tab}" tabindex="${i === tab ? 0 : -1}">${amp(L(m[0], m[1]))}</button>`).join('');
    $('tabs').scrollLeft = x;
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), w = norm(q);
    const list = Object.values(ITEMS).filter(d => all ? (!diet || FILTERS[diet][2](d)) && (!w || norm(`${d.name} ${d.en} ${d.es}`).includes(w)) : d.cat === tab);
    $('items').removeAttribute('aria-labelledby'); if (!all) $('items').setAttribute('aria-labelledby', 't' + tab);
    const pics = list.filter(d => PHOTO[d.id]), rest = list.filter(d => !PHOTO[d.id]);
    $('items').innerHTML = list.length ? (pics.length ? `<section class="cards">${pics.map(card).join('')}</section>` : '') + rest.map(row).join('') : `<p class="none">${L('Nothing on the menu matches. Try another word or filter.', 'Nada del menú coincide. Prueba otra palabra u otro filtro.')}</p>`;
  };
  const pickTab = i => { tab = (i + MENU.length) % MENU.length; diet = ''; q = ''; $('q').value = ''; menu(); const b = $('t' + tab); b.focus({ preventScroll: true }); $('tabs').scrollTo({ left: b.offsetLeft - $('tabs').offsetLeft - 20 }); };
  $('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickTab(+b.id.slice(1)); });
  $('tabs').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pickTab(tab + d); } });
  $('diet').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.id.slice(2); diet = diet === k ? '' : k; menu(); $(b.id).focus(); });
  $('q').addEventListener('input', () => { q = $('q').value.trim(); menu(); });

  // Taco builder.
  const tacoName = () => { const n = picks.map(k => L(...FILL[k]).toLowerCase()); return n.length > 1 ? n.slice(0, -1).join(', ') + L(' and ', ' y ') + n.at(-1) : n[0] || ''; };
  const taco = fresh => {
    $('shell').innerHTML = [['flour', 'Flour', 'Harina'], ['corn', 'Corn', 'Maíz']].map(s => `<button type="button" id="s-${s[0]}" aria-pressed="${s[0] === shell}">${L(s[1], s[2])}</button>`).join('');
    $('fill').innerHTML = Object.entries(FILL).map(([k, v]) => `<button type="button" id="f-${k}" aria-pressed="${picks.includes(k)}">${ART.icon(k)}${L(...v)}</button>`).join('');
    if (picks.length) $('tacopic').innerHTML = ART.taco(shell, picks, fresh);
    const left = 3 - picks.length, house = !left && ['egg', 'potato', 'sausage'].every(k => picks.includes(k)), gone = out('design-your-own-taco');
    $('order').innerHTML = left ? `<b>${left === 1 ? L('Pick one more.', 'Elige uno más.') : L(`Pick ${left} more.`, `Elige ${left} más.`)}</b>${L('Your taco takes three ingredients.', 'Tu taco lleva tres ingredientes.')}`
      : `<b>${L(`“One ${shell} taco with ${tacoName()}, please.”`, `“Un taco de ${shell === 'flour' ? 'harina' : 'maíz'} con ${tacoName()}, por favor.”`)}</b>${house ? L("That's the Breakfast Taco on their menu.", 'Ese es el Breakfast Taco de su menú.') : L('Say it like that at the counter, or add it here.', 'Pídelo así en la barra, o agrégalo aquí.')}`;
    $('tacoadd').textContent = gone ? L('Sold out today', 'Agotado hoy') : L('Add this taco for ', 'Agregar este taco por ') + usd(priceOf('design-your-own-taco')); $('tacoadd').disabled = gone || left > 0;
  };
  $('shell').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; shell = b.id.slice(2); taco(); $(b.id).focus(); });
  $('fill').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const k = b.id.slice(2);
    if (picks.includes(k)) { if (picks.length > 1) picks = picks.filter(p => p !== k); taco(); }
    else { if (picks.length === 3) picks.shift(); picks.push(k); taco(k); }
    $(b.id).focus();
  });
  $('tacoadd').addEventListener('click', () => add('design-your-own-taco', `${L(shell, shell === 'flour' ? 'harina' : 'maíz')}: ${tacoName()}`));

  // Pickup order.
  const add = (id, note = '', src = '') => { if (src) from = src; RRC.track('menu', from); const have = cart.find(c => c.id === id && c.note === note); have ? have.q++ : cart.push({ id, note, q: 1 }); bag(); toast(`${ITEMS[id].name}: ${L('added to your order', 'agregado a tu pedido')}`); };
  const live = () => cart.filter(c => !out(c.id)), total = () => live().reduce((t, c) => t + c.q * priceOf(c.id), 0);
  const slots = () => { let [d, h] = austin(), [o, c] = hoursOn(0), when = L('today', 'hoy'), from = Math.max(o + .25, Math.ceil((h + .3) * 4) / 4); if (from > c - .25) { [o, c] = hoursOn(1); from = o + .25; when = L('tomorrow', 'mañana'); } return Array.from({ length: 8 }, (_, i) => from + i * .25).filter(t => t <= c - .25).map(t => `${clock(t)} ${when}`); };
  const STEP = { new: ['Received', 'Recibido'], cooking: ['Cooking', 'En la cocina'], ready: ['Ready', 'Listo'], done: ['Picked up', 'Entregado'] };
  const mine = () => RRC.s.orders.find(o => o.id === RRC.me.get('order'));
  const steps = (keys, map, at) => `<ol class="steps">${keys.map((k, i) => `<li class="${i <= keys.indexOf(at) ? 'on' : ''}" ${k === at ? 'aria-current="step"' : ''}>${L(...map[k])}</li>`).join('')}</ol>`;
  const bag = () => {
    const n = cart.reduce((t, c) => t + c.q, 0), o = mine(), b = $('bag');
    b.hidden = !n && !(o && o.status !== 'done');
    b.textContent = n ? `${L('Your order', 'Tu pedido')}: ${n} · ${usd(total())}` : o ? `${L('Order', 'Pedido')} ${o.no}: ${L(...STEP[o.status])}` : '';
    const mobile = $('mobile-order');
    if (mobile) { const old=mobile.textContent;mobile.textContent=L('Order demo','Pedido demo')+(n?' · '+n:'');if(old!==mobile.textContent){mobile.classList.remove('order-pulse');void mobile.offsetWidth;mobile.classList.add('order-pulse')} }
    if ($('cart').open) drawer();
  };
  const drawer = () => {
    const o = mine(), S = slots(); if (!S.includes(slot)) slot = S[0];
    const name = $('cname')?.value ?? 'Alex';
    $('cart').innerHTML = `<button class="x" type="button" data-close aria-label="${L('Close', 'Cerrar')}">&times;</button><h2 id="carth">${cart.length ? L('Your pickup order', 'Tu pedido para recoger') : o ? L(`Order ${o.no}`, `Pedido ${o.no}`) : L('Your order is empty', 'Tu pedido está vacío')} <i class="demo">Demo</i></h2>` + (cart.length ? `
      <ul class="lines">${cart.map((c, i) => `<li class="${out(c.id) ? 'off' : ''}"><span>${amp(ITEMS[c.id].name)}${c.note ? `<small>${amp(c.note)}</small>` : ''}${out(c.id) ? `<small>${L('Just sold out. It was taken off your total.', 'Se acaba de agotar. Ya no está en tu total.')}</small>` : ''}</span><span class="qty"><button type="button" data-q="${i},-1" aria-label="${L('One less', 'Uno menos')}">&minus;</button>${c.q}<button type="button" data-q="${i},1" aria-label="${L('One more', 'Uno más')}">+</button></span><b>${usd(c.q * priceOf(c.id))}</b></li>`).join('')}</ul>
      <p class="tot"><span>${L('Total before tax', 'Total antes de impuestos')}</span><b>${usd(total())}</b></p>
      <div class="two"><label>${L('Name', 'Nombre')}<input id="cname" value="${amp(name)}" maxlength="40"></label><label>${L('Pickup time', 'Hora de recoger')}<select id="cslot">${S.map(t => `<option${t === slot ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>
      <button class="btn wide" type="button" id="place" ${live().length ? '' : 'disabled'}>${L('Place sample order', 'Hacer pedido de muestra')}</button><p class="fine">${L('This is a demo. No payment is taken and no food is made.', 'Es una demostración. No se cobra y no se prepara comida.')}</p>`
      : o ? `${steps(['new', 'cooking', 'ready', 'done'], STEP, o.status)}<p>${L('Pickup', 'Recoger')}: <b>${amp(o.slot)}</b>. ${o.items.map(i => `${i.q} ${amp(ITEMS[i.id].name)}`).join(', ')}.</p><p class="fine">${L('The owner moves these steps from the dashboard.', 'El dueño mueve estos pasos desde su panel.')}</p>` : `<p>${L('Add something from the menu.', 'Agrega algo del menú.')}</p>`);
  };
  const openCart = () => { drawer(); $('cart').showModal(); };
  $('bag').addEventListener('click',openCart);$('mobile-order').addEventListener('click',openCart);
  $('cart').addEventListener('click', e => {
    if (e.target === $('cart') || e.target.closest('[data-close]')) return $('cart').close();
    const b = e.target.closest('[data-q]'); if (b) { const [i, d] = b.dataset.q.split(',').map(Number); cart[i].q += d; if (cart[i].q < 1) cart.splice(i, 1); bag(); drawer(); return; }
    if (e.target.id === 'place') {
      const items = live().map(c => ({ id: c.id, q: c.q, p: priceOf(c.id), note: c.note })), name = $('cname').value.trim() || L('Guest', 'Invitado'), id = RRC.id('o'), t = total(), no = 100 + RRC.s.orders.length + 1;
      cart = []; RRC.me.set('order', id);
      RRC.set(s => { s.orders.unshift({ id, no, name, items, total: t, slot, status: 'new', at: Date.now(), src: from }); const m = s.members.find(m => m.id === RRC.me.get('member')); if (m) { m.eggs = Math.min(10, m.eggs + 1); m.last = Date.now(); } }, ['orders', `New pickup order from ${name}: ${usd(t)}`, `Nuevo pedido de ${name}: ${usd(t)}`]);
      RRC.track('orders', from, t); from = '';
      drawer();
    }
  });
  $('cart').addEventListener('change', e => { if (e.target.id === 'cslot') slot = e.target.value; });
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add, '', b.dataset.src); const v = e.target.closest('[data-video]'); if (v) RRC.track('video', v.dataset.video); const g = e.target.closest('[data-go]'); if (g && parent !== self && parent.RRC_DEMO) { e.preventDefault(); parent.RRC_DEMO(g.dataset.go); } });

  // Waitlist.
  const wait = () => {
    const w = RRC.s.wait, ahead = w.parties.filter(p => p.status === 'waiting'), me = w.parties.find(p => p.id === RRC.me.get('wait')), pos = ahead.findIndex(p => p.id === me?.id);
    const est = Math.max(0, w.minutes);
    if ($('waitbox').contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
    $('waitbox').innerHTML = me && me.status !== 'gone' ? (me.status === 'ready' ? `<p class="huge">${L('Your table is ready', 'Tu mesa está lista')}</p><p>${L('See the host at the door.', 'Pasa con el anfitrión en la puerta.')}</p>` : `<p class="huge">${pos ? L(`${pos} ${pos === 1 ? 'party' : 'parties'} ahead of you`, `${pos} ${pos === 1 ? 'grupo' : 'grupos'} antes que tú`) : L("You're next", 'Sigues tú')}</p><p>${L(`About ${Math.max(5, Math.round(est * (pos + 1) / Math.max(1, ahead.length) / 5) * 5)} minutes for a table of ${me.size}.`, `Unos ${Math.max(5, Math.round(est * (pos + 1) / Math.max(1, ahead.length) / 5) * 5)} minutos para una mesa de ${me.size}.`)}</p>`) + `<p class="go"><button class="btn line2" type="button" id="wleave">${me.status === 'ready' ? L('Done', 'Listo') : L('Leave the list', 'Salir de la lista')}</button></p>`
      : `<p class="huge">${est ? L(`About ${est} minutes`, `Unos ${est} minutos`) : L('No wait right now', 'Sin espera ahora')}</p><p>${L(`${ahead.length} ${ahead.length === 1 ? 'party is' : 'parties are'} waiting.`, `${ahead.length} ${ahead.length === 1 ? 'grupo espera' : 'grupos esperan'}.`)}</p><form id="wform" class="two"><label>${L('Name', 'Nombre')}<input id="wname" value="Alex" maxlength="40"></label><label>${L('People', 'Personas')}<select id="wsize">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}</select></label><button class="btn teal wide">${L('Join the waitlist', 'Entrar a la lista')}</button></form>`;
  };
  $('waitbox').addEventListener('submit', e => { e.preventDefault(); const id = RRC.id('w'), name = $('wname').value.trim() || L('Guest', 'Invitado'), size = +$('wsize').value; document.activeElement.blur(); RRC.me.set('wait', id); RRC.set(s => { s.wait.parties.push({ id, name, size, at: Date.now(), status: 'waiting' }); s.wait.minutes += 5; }, ['today', `${name} joined the waitlist, table of ${size}`, `${name} entró a la lista, mesa de ${size}`]); });
  $('waitbox').addEventListener('click', e => { if (e.target.id !== 'wleave') return; const id = RRC.me.get('wait'); RRC.me.set('wait', ''); RRC.set(s => { s.wait.parties = s.wait.parties.filter(p => p.id !== id); }); });

  // Rewards.
  const MONTHS = () => Array.from({ length: 12 }, (_, i) => new Date(2026, i, 1).toLocaleDateString(L('en-US', 'es-MX'), { month: 'long' }));
  const eggs = n => `<div class="eggs" role="img" aria-label="${n} ${L('of 10 eggs', 'de 10 huevos')}">${Array.from({ length: 10 }, (_, i) => `<svg viewBox="-110 -110 220 230" class="${i < n ? '' : 'no'}" aria-hidden="true">${ART.egg(0, 0, .95)}</svg>`).join('')}</div>`;
  const rewards = () => {
    const s = RRC.s, m = s.members.find(m => m.id === RRC.me.get('member')), P = s.promos;
    if ($('rewards').contains(document.activeElement) && /INPUT|SELECT/.test(document.activeElement.tagName)) return;
    const perks = `<ul class="perks">${P.birthday ? `<li>${L('A free short stack in your birthday month', 'Un short stack gratis en tu mes de cumpleaños')}</li>` : ''}${P.student ? `<li>${L('Student Tuesday: 15% off with a school ID', 'Martes de estudiantes: 15% con credencial')}</li>` : ''}<li>${L('One egg per order, and the tenth pays for breakfast', 'Un huevo por pedido, y el décimo paga el desayuno')}</li></ul>`;
    $('rewards').innerHTML = m ? `${eggs(m.eggs)}<p><b>${amp(m.name)}</b>: ${L(`${m.eggs} of 10 eggs.`, `${m.eggs} de 10 huevos.`)} ${m.eggs < 10 ? L('Place a sample order to earn the next one.', 'Haz un pedido de muestra para ganar otro.') : L('Your next breakfast is free.', 'Tu próximo desayuno es gratis.')}</p>${perks}`
      : `${eggs(0)}${perks}<form id="rform" class="two"><label>${L('Name', 'Nombre')}<input id="rname" value="Alex" maxlength="40"></label><label>${L('Birthday month', 'Mes de cumpleaños')}<select id="rmonth">${MONTHS().map((x, i) => `<option value="${i}">${x}</option>`).join('')}</select></label><label class="check"><input type="checkbox" id="rstud" checked> ${L("I'm a student", 'Soy estudiante')}</label><button class="btn teal wide">${L('Start my card', 'Empezar mi tarjeta')}</button></form>`;
  };
  $('rewards').addEventListener('submit', e => { e.preventDefault(); const id = RRC.id('m'), name = $('rname').value.trim() || L('Guest', 'Invitado'), month = +$('rmonth').value, student = $('rstud').checked; document.activeElement.blur(); RRC.me.set('member', id); RRC.set(s => s.members.unshift({ id, name, month, student, eggs: 1, last: Date.now() }), ['customers', `${name} joined rewards${student ? ', a student' : ''}`, `${name} se unió a las recompensas${student ? ', estudiante' : ''}`]); });

  // Gift cards.
  const GIFT = [['#bf1619', '#ffffff'], ['#07606a', '#ffffff'], ['#ffc02e', '#062f35']];
  const gift = () => {
    if ($('gto') && $('gift').contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
    const to = $('gto')?.value ?? 'Sam', msg = $('gmsg')?.value ?? L('Breakfast is on me.', 'Yo invito el desayuno.'), last = RRC.s.gifts.find(g => g.id === RRC.me.get('gift'));
    $('gift').innerHTML = `<div class="gcard" id="gcard"></div><form id="gform" class="two"><div class="seg wideseg" role="group" aria-label="${L('Amount', 'Monto')}">${[15, 25, 50, 100].map(n => `<button type="button" data-amt="${n}" aria-pressed="${n === amount}">$${n}</button>`).join('')}</div><div class="sw" role="group" aria-label="${L('Color', 'Color')}">${GIFT.map((g, i) => `<button type="button" data-des="${i}" aria-pressed="${i === design}" aria-label="${L('Design', 'Diseño')} ${i + 1}" style="background:${g[0]}"></button>`).join('')}</div><label>${L('To', 'Para')}<input id="gto" value="${amp(to)}" maxlength="24"></label><label>${L('Message', 'Mensaje')}<input id="gmsg" value="${amp(msg)}" maxlength="48"></label><button class="btn teal wide">${L('Make a sample card', 'Crear tarjeta de muestra')}</button></form>${last ? `<p>${L('Sample card made:', 'Tarjeta de muestra creada:')} <b>${last.code}</b>. ${L("It can't be used to pay.", 'No sirve para pagar.')}</p>` : ''}`;
    face();
  };
  const face = () => { const g = GIFT[design]; $('gcard').style.cssText = `background:${g[0]};color:${g[1]}`; $('gcard').innerHTML = `<svg viewBox="-110 -110 220 230" aria-hidden="true">${ART.egg(0, 0, 1)}</svg><b>$${amount}</b><span>${L('For', 'Para')} ${amp($('gto').value || '…')}</span><small>${amp($('gmsg').value)}</small><em>Red River Cafe · ${L('Sample', 'Muestra')}</em>`; };
  $('gift').addEventListener('input', face);
  $('gift').addEventListener('click', e => { const a = e.target.closest('[data-amt]'), d = e.target.closest('[data-des]'); if (!a && !d) return; if (a) amount = +a.dataset.amt; if (d) design = +d.dataset.des; $('gift').querySelectorAll('[data-amt]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.amt === amount)); $('gift').querySelectorAll('[data-des]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.des === design)); face(); });
  $('gift').addEventListener('submit', e => { e.preventDefault(); const id = RRC.id('g'), code = 'SAMPLE-' + String(Math.floor(1000 + Math.random() * 9000)), to = $('gto').value.trim(), amt = amount; document.activeElement.blur(); RRC.me.set('gift', id); RRC.set(s => s.gifts.unshift({ id, code, amount: amt, to, at: Date.now() }), ['sales', `Gift card made: $${amt}`, `Tarjeta de regalo creada: $${amt}`]); });

  // Catering inquiry, linked to the owner dashboard.
  const CST = { new: ['Received', 'Recibida'], quoted: ['Quote ready', 'Cotización lista'], won: ['Booked', 'Confirmada'] };
  const C = { name: 'Jordan Lee', org: 'Guadalupe Research Group', guests: 40, date: RRC.day(10), budget: 600, menu: 'tacos', diet: ['veg'], note: '' };
  const cform = () => {
    $('cform').innerHTML = `<p class="fine">${L('Example details are filled in. Change anything you like.', 'Hay datos de ejemplo. Cambia lo que quieras.')}</p>
    <div class="packs" role="radiogroup" aria-label="${L('Menu', 'Menú')}">${Object.entries(PACKS).map(([k, p]) => `<label><input type="radio" name="pack" value="${k}" ${k === C.menu ? 'checked' : ''}><span>${L(p.en, p.es)}<b>${L('from', 'desde')} $${p.pp} ${L('each', 'c/u')}</b></span></label>`).join('')}</div>
    <div class="two"><label class="wide">${L('Guests', 'Invitados')}: <output id="gout">${C.guests}</output><input type="range" id="cguests" min="10" max="200" step="5" value="${C.guests}"></label>
    <label>${L('Date', 'Fecha')}<input type="date" id="cdate" value="${C.date}" min="${RRC.day(1)}"></label><label>${L('Budget', 'Presupuesto')}<select id="cbudget">${[300, 500, 600, 800, 1000, 1500, 2500].map(n => `<option value="${n}"${n === C.budget ? ' selected' : ''}>${L('Up to', 'Hasta')} $${n.toLocaleString('en-US')}</option>`).join('')}</select></label>
    <label>${L('Your name', 'Tu nombre')}<input id="cwho" value="${amp(C.name)}" maxlength="50"></label><label>${L('Company or group', 'Empresa o grupo')}<input id="corg" value="${amp(C.org)}" maxlength="60"></label></div>
    <div class="chips" role="group" aria-label="${L('Food needs', 'Necesidades')}">${Object.entries(DIETS).map(([k, d]) => `<button type="button" data-diet="${k}" aria-pressed="${C.diet.includes(k)}">${L(...d)}</button>`).join('')}</div>
    <label>${L('Anything else?', '¿Algo más?')}<textarea id="cnote" rows="2" maxlength="300">${amp(C.note)}</textarea></label>
    <p class="est" id="est" aria-live="polite"></p>
    <button class="btn wide">${L('Send catering request', 'Enviar solicitud')}</button><p class="fine">${L("It shows up on the owner dashboard right away. We don't ask for a phone or email, because nobody is contacted.", 'Aparece al instante en el panel del dueño. No pedimos teléfono ni correo porque no se contacta a nadie.')}</p>`;
    est();
  };
  const est = () => { const t = C.guests * PACKS[C.menu].pp, over = t - C.budget; $('gout').textContent = C.guests; $('est').innerHTML = `<b>${L('About', 'Aprox.')} ${usd(t, 0)}</b> ${over > 0 ? L(`That's ${usd(over, 0)} over your budget.`, `Son ${usd(over, 0)} más que tu presupuesto.`) : L("That fits your budget.", 'Cabe en tu presupuesto.')} <span>${L('Example prices.', 'Precios de ejemplo.')}</span>`; };
  $('cform').addEventListener('input', () => { C.guests = +$('cguests').value; C.date = $('cdate').value; C.budget = +$('cbudget').value; C.name = $('cwho').value; C.org = $('corg').value; C.note = $('cnote').value; C.menu = $('cform').querySelector('[name=pack]:checked').value; est(); });
  $('cform').addEventListener('click', e => { const b = e.target.closest('[data-diet]'); if (!b) return; const k = b.dataset.diet; C.diet = C.diet.includes(k) ? C.diet.filter(x => x !== k) : [...C.diet, k]; b.setAttribute('aria-pressed', C.diet.includes(k)); });
  $('cform').addEventListener('submit', e => {
    e.preventDefault(); const id = RRC.id('c'), name = C.name.trim() || L('Guest', 'Invitado');
    if (!C.date || daysTo(C.date) < 1) { $('cdate').focus(); return toast(L('Pick a date after today.', 'Elige una fecha después de hoy.')); }
    RRC.me.set('inquiry', id);
    RRC.set(s => s.inquiries.unshift({ id, ...C, name, diet: [...C.diet], stage: 'new', at: Date.now(), es }), ['catering', `New catering request: ${C.guests} guests, about ${usd(C.guests * PACKS[C.menu].pp, 0)}`, `Nueva solicitud de banquete: ${C.guests} invitados, unos ${usd(C.guests * PACKS[C.menu].pp, 0)}`]);
    toast(L('Sample saved to this browser’s owner dashboard.', 'Muestra guardada en el panel de este navegador.')); $('catering').scrollIntoView();
  });
  const track = () => {
    const i = RRC.s.inquiries.find(i => i.id === RRC.me.get('inquiry'));
    $('track').innerHTML = !i ? '' : `<div class="ticket"><h3>${L('Your request', 'Tu solicitud')}</h3><p>${i.guests} ${L('guests', 'invitados')}, ${niceDate(i.date, es)}. ${L(PACKS[i.menu].en, PACKS[i.menu].es)}.</p>${i.stage === 'lost' ? `<p>${L('The cafe closed this request.', 'El café cerró esta solicitud.')}</p>` : steps(['new', 'quoted', 'won'], CST, i.stage === 'done' ? 'won' : i.stage)}${i.quote && i.stage === 'quoted' ? `<p class="huge">${usd(i.quote.total, 0)}</p><p>${i.guests} × ${usd(i.quote.pp)}${i.quote.delivery ? `, ${L('delivery', 'entrega')} ${usd(i.quote.delivery, 0)}` : ''}${i.quote.off ? `, ${i.quote.off}% ${L('off', 'de descuento')}` : ''}. ${L('Sample quote.', 'Cotización de muestra.')}</p><p class="go"><button class="btn" type="button" id="accept">${L('Accept the quote', 'Aceptar cotización')}</button></p>` : ''}${i.stage === 'won' ? `<p>${L(`Booked for ${usd(i.quote?.total ?? 0, 0)}. See you then.`, `Confirmado por ${usd(i.quote?.total ?? 0, 0)}. Nos vemos.`)}</p>` : ''}</div>`;
  };
  $('track').addEventListener('click', e => { if (e.target.id !== 'accept') return; const id = RRC.me.get('inquiry'), i = RRC.s.inquiries.find(i => i.id === id); RRC.set(s => { s.inquiries.find(i => i.id === id).stage = 'won'; }, ['catering', `${i.org || i.name} accepted the ${usd(i.quote.total, 0)} quote`, `${i.org || i.name} aceptó la cotización de ${usd(i.quote.total, 0)}`]); });

  // Feedback.
  let stars = 5;
  const fform = done => { $('fform').innerHTML = done ? `<p class="huge">${L('Thank you', 'Gracias')}</p><p>${L('The owners can read it on their dashboard now.', 'Los dueños ya lo pueden leer en su panel.')}</p>` : `<div class="eggs pick" role="radiogroup" aria-label="${L('Eggs out of five', 'Huevos de cinco')}">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="${n === stars}" aria-label="${n}" data-star="${n}"><svg viewBox="-110 -110 220 230" class="${n <= stars ? '' : 'no'}" aria-hidden="true">${ART.egg(0, 0, .95)}</svg></button>`).join('')}</div><label>${L('What should they know?', '¿Qué deben saber?')}<textarea id="ftext" rows="3" maxlength="300">${amp($('ftext')?.value ?? '')}</textarea></label><button class="btn teal">${L('Send feedback', 'Enviar comentario')}</button>`; };
  $('fform').addEventListener('click', e => { const b = e.target.closest('[data-star]'); if (b) { stars = +b.dataset.star; fform(); $('fform').querySelector(`[data-star="${stars}"]`).focus(); } });
  $('fform').addEventListener('submit', e => { e.preventDefault(); const text = $('ftext').value.trim(), tag = /wait|slow|line|esper|lent/i.test(text) ? 'wait' : /park|estacion/i.test(text) ? 'parking' : /staff|server|rude|friendly|mesero|servicio/i.test(text) ? 'service' : 'food'; RRC.set(s => s.feedback.unshift({ id: RRC.id('f'), stars, text, name: L('Guest', 'Invitado'), at: Date.now(), tag }), ['marketing', `New feedback: ${stars} of 5 eggs`, `Nuevo comentario: ${stars} de 5 huevos`]); fform(true); });

  let told = false;
  const truck = () => { $('truckbtn').textContent = told ? L("You're on the sample list", 'Estás en la lista de muestra') : L('Tell me when it opens', 'Avísame cuando abra'); $('truckbtn').disabled = told; };
  $('truckbtn').addEventListener('click', () => { told = true; RRC.set(s => { s.fans = (s.fans || 0) + 1; }, ['expansion', 'Someone wants to know when Blue Baskets opens', 'Alguien quiere saber cuándo abre Blue Baskets']); truck(); });

  // Hours, by Austin's clock.
  const hours = () => {
    const [d, h] = austin(), [o, c] = hoursOn(0), on = h >= o && h < c, n = h < o ? d : (d + 1) % 7;
    $('now').className = on ? 'now open' : 'now';
    $('now').textContent = on ? L(`Open today until ${clock(c)}`, `Abierto hoy hasta las ${clock(c)}`) : h < o ? L(`Opens today at ${clock(o)}`, `Abre hoy a las ${clock(o)}`) : L(`Closed for today. Opens ${DAYS[n][0]} at ${clock(hoursOn(1)[0])}`, `Cerrado por hoy. Abre el ${DAYS[n][1].toLowerCase()} a las ${clock(hoursOn(1)[0])}`);
    $('hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => `<div class="${i === d ? 'today' : ''}"><dt>${L(...DAYS[i])}</dt><dd>${openHours(i).map(clock).join(L(' to ', ' a '))}</dd></div>`).join('') + (austinDate() <= '2027-01-01' ? `<div><dt>${L('Dec 31 and Jan 1', '31 dic y 1 ene')}</dt><dd>${[8, 15].map(clock).join(L(' to ', ' a '))}</dd></div>` : '');
  };

  const words = [...document.querySelectorAll('[data-es]')].map(e => [e, e.innerHTML, e.dataset.es]);
  const shared = () => { season(); today(); plates(); menu(); taco(); wait(); rewards(); gift(); track(); bag(); };
  const draw = () => {
    document.documentElement.lang = L('en', 'es');
    for (const [e, a, b] of words) e.innerHTML = L(a, b);
    $('lang').textContent = L('Español', 'English'); $('lang').lang = L('es', 'en');
    $('fill').setAttribute('aria-label', L('Ingredients', 'Ingredientes')); $('diet').setAttribute('aria-label', L('Filters', 'Filtros'));
    shared(); reels(); cform(); fform(); truck(); hours();
  };
  $('lang').addEventListener('click', () => { es = !es; draw(); });
  RRC.on((s, remote) => { if (!s.members.some(m => m.id === RRC.me.get('member'))) RRC.me.set('member', ''); const n = s.last; shared(); if ($('reels').dataset.k !== s.out.join() + JSON.stringify(s.prices)) { $('reels').dataset.k = s.out.join() + JSON.stringify(s.prices); reels(); } if (remote && n && n.kind === 'site' && n.id !== RRC.seen) { RRC.seen = n.id; toast(L(n.en, n.es)); } });
  es = location.hash === '#es' || /^es/i.test(navigator.language || '');
  draw();
  RRC.track('visits', '');
  setInterval(hours, 60000);
}
