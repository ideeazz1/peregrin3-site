{
  const $ = i => document.getElementById(i), usd = n => '$' + n.toFixed(2);
  let es = false, tab = 0, shell = 'flour', picks = ['egg', 'potato', 'sausage'];
  const L = (a, b) => es ? b : a;

  $('scene').innerHTML = ART.scene;
  $('big').innerHTML = ART.big;

  const FAV = [
    ['Short Stack Combo', 15.5, 'Two pancakes, two eggs, and bacon, sausage or fruit.', 'Dos hot cakes, dos huevos y tocino, salchicha o fruta.'],
    ['Chicken Fried Steak & Eggs', 15.5, 'With eggs your way, toast and a side.', 'Con huevos a tu gusto, pan tostado y guarnición.'],
    ['Cheese Onion Hash Browns', 5.5, 'Crispy, with sautéed onion, green pepper and cheddar.', 'Doraditos, con cebolla salteada, pimiento verde y queso cheddar.']];
  const FILL = { egg: ['Egg', 'Huevo'], potato: ['Potato', 'Papa'], sausage: ['Sausage', 'Salchicha'], bacon: ['Bacon', 'Tocino'], bean: ['Black bean', 'Frijol negro'], cheese: ['Cheese', 'Queso'], mushroom: ['Mushroom', 'Champiñón'], spinach: ['Spinach', 'Espinaca'], tomato: ['Tomato', 'Jitomate'], onion: ['Onion', 'Cebolla'], pepper: ['Bell pepper', 'Pimiento'] };

  const plates = () => $('plates').innerHTML = FAV.map((f, i) => `<article>${ART.plates[i]}<h3>${f[0].replace('&', '&amp;')}</h3><p>${L(f[2], f[3])}</p><b>${usd(f[1])}</b></article>`).join('');

  const menu = () => {
    $('tabs').innerHTML = MENU.map((m, i) => `<button type="button" role="tab" id="t${i}" aria-controls="items" aria-selected="${i === tab}" tabindex="${i === tab ? 0 : -1}">${L(m[0], m[1]).replace('&', '&amp;')}</button>`).join('');
    $('items').setAttribute('aria-labelledby', 't' + tab);
    $('items').innerHTML = MENU[tab][2].map(d => `<div><h3>${d[0].replace('&', '&amp;')}</h3><b>${usd(d[1])}</b>${d[2] ? `<p>${L(d[2], d[3])}</p>` : ''}</div>`).join('');
  };
  const pickTab = i => { tab = (i + MENU.length) % MENU.length; const x = $('tabs').scrollLeft; menu(); $('tabs').scrollLeft = x; const b = $('t' + tab); b.focus({ preventScroll: true }); $('tabs').scrollTo({ left: b.offsetLeft - $('tabs').offsetLeft - 20 }); };
  $('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickTab(+b.id.slice(1)); });
  $('tabs').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pickTab(tab + d); } });

  const taco = fresh => {
    $('shell').innerHTML = [['flour', 'Flour', 'Harina'], ['corn', 'Corn', 'Maíz']].map(s => `<button type="button" id="s-${s[0]}" aria-pressed="${s[0] === shell}">${L(s[1], s[2])}</button>`).join('');
    $('fill').innerHTML = Object.entries(FILL).map(([k, v]) => `<button type="button" id="f-${k}" aria-pressed="${picks.includes(k)}">${ART.icon(k)}${L(v[0], v[1])}</button>`).join('');
    const n = picks.map(k => L(FILL[k][0], FILL[k][1]).toLowerCase());
    if (picks.length) $('tacopic').innerHTML = ART.taco(shell, picks, fresh);
    const list = n.length > 1 ? n.slice(0, -1).join(', ') + L(' and ', ' y ') + n.at(-1) : n[0] || '';
    const house = ['egg', 'potato', 'sausage'].every(k => picks.includes(k)), left = 3 - picks.length;
    $('order').innerHTML = left
      ? `<b>${L(left === 1 ? 'Pick one more.' : `Pick ${left} more.`, left === 1 ? 'Elige uno más.' : `Elige ${left} más.`)}</b>${L('Your taco takes three ingredients.', 'Tu taco lleva tres ingredientes.')}`
      : `<b>${L(`“One ${shell} taco with ${list}, please.”`, `“Un taco de ${shell === 'flour' ? 'harina' : 'maíz'} con ${list}, por favor.”`)}</b>${house ? L("That's the Breakfast Taco on their menu.", 'Ese es el Breakfast Taco de su menú.') : L('Say it like that at the counter.', 'Pídelo así en la barra.')}`;
  };
  $('shell').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; shell = b.id.slice(2); taco(); $(b.id).focus(); });
  $('fill').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const k = b.id.slice(2);
    if (picks.includes(k)) { if (picks.length > 1) picks = picks.filter(p => p !== k); taco(); }
    else { if (picks.length === 3) picks.shift(); picks.push(k); taco(k); }
    $(b.id).focus();
  });

  // Hours, by Austin's clock. Regular hours only.
  const DAYS = [['Sunday', 'Domingo'], ['Monday', 'Lunes'], ['Tuesday', 'Martes'], ['Wednesday', 'Miércoles'], ['Thursday', 'Jueves'], ['Friday', 'Viernes'], ['Saturday', 'Sábado']];
  const H = d => d % 6 ? [6, 16] : [8, 15], clock = h => `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`;
  const austin = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])); return [DAYS.findIndex(d => d[0] === p.weekday), +p.hour + p.minute / 60]; };
  const hours = () => {
    const [d, h] = austin(), [o, c] = H(d), on = h >= o && h < c, n = h < o ? d : (d + 1) % 7;
    $('now').className = on ? 'now open' : 'now';
    $('now').textContent = on ? L(`Open today until ${clock(c)}`, `Abierto hoy hasta las ${clock(c)}`) : h < o ? L(`Opens today at ${clock(o)}`, `Abre hoy a las ${clock(o)}`) : L(`Closed for today. Opens ${DAYS[n][0]} at ${clock(H(n)[0])}`, `Cerrado por hoy. Abre el ${DAYS[n][1].toLowerCase()} a las ${clock(H(n)[0])}`);
    $('hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => `<div class="${i === d ? 'today' : ''}"><dt>${L(DAYS[i][0], DAYS[i][1])}</dt><dd>${H(i).map(clock).join(L(' to ', ' a '))}</dd></div>`).join('');
  };

  const words = [...document.querySelectorAll('[data-es]')].map(e => [e, e.innerHTML, e.dataset.es]);
  const draw = () => {
    document.documentElement.lang = L('en', 'es');
    for (const [e, a, b] of words) e.innerHTML = L(a, b);
    $('lang').textContent = L('Español', 'English'); $('lang').lang = L('es', 'en');
    $('fill').setAttribute('aria-label', L('Ingredients', 'Ingredientes'));
    plates(); menu(); taco(); hours();
  };
  $('lang').addEventListener('click', () => { es = !es; draw(); });
  es = location.hash === '#es' || /^es/i.test(navigator.language || '');
  draw();
  setInterval(hours, 60000);
}
