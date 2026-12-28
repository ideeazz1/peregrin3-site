// Shared state for the demo. The website and the owner dashboard both read and write it,
// so a change on one side shows on the other at once. It lives in this browser only:
// nothing is sent to a server, nobody is contacted and nothing is charged.
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = (n, d = 2) => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

const RRC = (() => {
  const KEY = 'rrc-demo-1', subs = [];
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const ago = m => Date.now() - m * 60000;
  const seed = () => ({
    v: 1, n: Date.now(), born: day(0), last: null, out: [], done: {}, po: [],
    special: { id: 'french-toast-combo', price: 13.5, on: true, en: 'Two eggs and bacon, sausage or fruit on the side.', es: 'Con dos huevos y tocino, salchicha o fruta.' },
    promos: { student: true, birthday: true },
    wait: { minutes: 15, parties: [{ id: 'w1', name: 'Sam P.', size: 2, at: ago(9), status: 'waiting' }, { id: 'w2', name: 'The Ortiz family', size: 5, at: ago(5), status: 'waiting' }] },
    orders: [
      { id: 'o1', no: 101, name: 'Casey M.', items: [{ id: 'brenham-taco', q: 2, p: 6.5 }, { id: 'hot-coffee', q: 1, p: 3.5 }], total: 16.5, slot: '10:15 AM', status: 'ready', at: ago(38), sample: 1 },
      { id: 'o2', no: 102, name: 'Priya N.', items: [{ id: 'migas', q: 1, p: 12.5 }, { id: 'latte-or-cappuccino', q: 1, p: 5 }], total: 17.5, slot: '10:30 AM', status: 'cooking', at: ago(14), sample: 1 }],
    inquiries: [
      { id: 'c1', name: 'Dana Whitfield', org: 'Neurology office', guests: 45, date: day(8), budget: 700, menu: 'spread', diet: ['veg'], note: 'Staff breakfast at 7:30 AM.', stage: 'new', at: ago(190), sample: 1 },
      { id: 'c2', name: 'Marcus Bell', org: 'Engineering student council', guests: 80, date: day(16), budget: 1000, menu: 'tacos', diet: ['veg', 'pork'], note: '', stage: 'quoted', at: ago(2900), quote: { pp: 11, delivery: 45, off: 5, total: 881 }, sample: 1 },
      { id: 'c3', name: 'Elena Ruiz', org: 'Law firm', guests: 30, date: day(9), budget: 500, menu: 'lunch', diet: [], note: '', stage: 'won', at: ago(8000), quote: { pp: 14, delivery: 45, off: 0, total: 465 }, sample: 1 },
      { id: 'c4', name: 'Tom Akers', org: 'Family reunion', guests: 25, date: day(21), budget: 300, menu: 'tacos', diet: [], note: '', stage: 'new', at: ago(1500), sample: 1 }],
    gifts: [], members: [],
    feedback: [
      { id: 'f1', stars: 5, text: 'Pancakes like I remember from college.', name: 'Guest', at: ago(260), tag: 'food', sample: 1 },
      { id: 'f2', stars: 2, text: 'Waited 25 minutes on Saturday and nobody told us how long it would be.', name: 'Guest', at: ago(1700), tag: 'wait', sample: 1 },
      { id: 'f3', stars: 4, text: 'Great migas. Parking was hard to find.', name: 'Guest', at: ago(3100), tag: 'parking', sample: 1 }],
    prices: {}, ev: { visits: 0, menu: 0, video: 0, orders: 0, rev: 0, by: {} }, campaign: null, truck: { tacos: 130, price: 3.75, days: 5 }
  });
  const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v === 1 && s.born === day(0) ? s : null; } catch { return null; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { } };
  let state = read();
  if (!state) { state = seed(); save(); }
  const bc = 'BroadcastChannel' in self ? new BroadcastChannel(KEY) : null, framed = self.parent !== self;
  const target = location.origin === 'null' || location.protocol === 'file:' ? '*' : location.origin;
  const tell = remote => subs.forEach(f => f(state, remote));
  const take = s => { if (!s || s.v !== 1 || !(s.n > state.n)) return; state = s; save(); tell(true); };
  const send = () => { bc?.postMessage(state); if (framed) parent.postMessage({ rrc: state }, target); };
  if (bc) bc.onmessage = e => take(e.data);
  addEventListener('storage', e => { if (e.key === KEY && e.newValue) try { take(JSON.parse(e.newValue)); } catch { } });
  addEventListener('message', e => { if (framed && e.source === parent) take(e.data?.rrc); });
  // set(change, news): news is [kind, English, Spanish], shown on the other screen.
  const set = (fn, news) => { fn(state); state.n = Math.max(Date.now(), state.n + 1); if (news) state.last = { id: state.n, kind: news[0], en: news[1], es: news[2] }; save(); send(); tell(false); };
  return {
    get s() { return state; }, set, day, on: f => subs.push(f),
    id: p => p + Date.now().toString(36),
    // Counts what happens in this browser during the demo, by campaign. Shown on the dashboard as simulated.
    track(kind, src, money = 0) { set(s => { const by = src ? s.ev.by[src] ??= { visits: 0, menu: 0, video: 0, orders: 0, rev: 0 } : {}; for (const e of [s.ev, by]) { e[kind] = (e[kind] || 0) + 1; e.rev = (e.rev || 0) + money; } }); },
    reset() { const n = state.n; state = seed(); state.n = Math.max(Date.now(), n + 1); save(); send(); tell(false); },
    me: { get(k) { try { return JSON.parse(localStorage.getItem(KEY + '-me') || '{}')[k]; } catch { return this['_' + k]; } }, set(k, v) { this['_' + k] = v; try { const m = JSON.parse(localStorage.getItem(KEY + '-me') || '{}'); m[k] = v; localStorage.setItem(KEY + '-me', JSON.stringify(m)); } catch { } }, clear() { try { localStorage.removeItem(KEY + '-me'); } catch { } } }
  };
})();

// Catering packages. Prices are examples, not the cafe's.
const PACKS = {
  tacos: { en: 'Breakfast taco bar', es: 'Barra de tacos de desayuno', pp: 11, cost: 3.6 },
  spread: { en: 'Pancakes, eggs and bacon', es: 'Hot cakes, huevos y tocino', pp: 15, cost: 4.9 },
  lunch: { en: 'Sandwich lunch', es: 'Almuerzo de sándwiches', pp: 14, cost: 4.8 }
};
const DIETS = { veg: ['Vegetarian', 'Vegetariano'], pork: ['No pork', 'Sin cerdo'], gluten: ['Gluten-free needs', 'Sin gluten'], nuts: ['Nut allergy', 'Alergia a nueces'] };

// Regular hours, by Austin's clock.
const DAYS = [['Sunday', 'Domingo'], ['Monday', 'Lunes'], ['Tuesday', 'Martes'], ['Wednesday', 'Miércoles'], ['Thursday', 'Jueves'], ['Friday', 'Viernes'], ['Saturday', 'Sábado']];
const openHours = d => d % 6 ? [6, 16] : [8, 15];
// New Year's hours, from the cafe's own Instagram post of December 28, 2026.
const HOLIDAY = { '2026-12-31': [8, 15], '2027-01-01': [8, 15] };
const austinDate = (plus = 0) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date(Date.now() + plus * 864e5));
const hoursOn = plus => HOLIDAY[austinDate(plus)] || openHours((austin()[0] + plus) % 7);
const clock = h => { const m = Math.round((h % 1) * 60), H = Math.floor(h); return `${H % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${H < 12 ? 'AM' : 'PM'}`; };
const austin = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])); return [DAYS.findIndex(d => d[0] === p.weekday), +p.hour + p.minute / 60]; };
const niceDate = (iso, es, long) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(es ? 'es-MX' : 'en-US', { weekday: long ? 'long' : 'short', month: long ? 'long' : 'short', day: 'numeric' }); };
const daysTo = iso => { const [y, m, d] = iso.split('-').map(Number), t = new Date(); return Math.round((new Date(y, m - 1, d) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); };
