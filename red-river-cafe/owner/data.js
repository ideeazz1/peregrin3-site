// Sample numbers for the owner dashboard. None of this comes from the cafe's books:
// it is generated from the rates below so every screen agrees with every other one.
const SAMPLE = (() => {
  const rnd = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const WF = [1.25, .92, .8, .9, .95, 1.08, 1.35];
  // Dish: [sold per day, ingredient cost each]
  const SELL = {
    'hot-coffee': [62, .45], 'breakfast-taco': [24, 1.5], 'cheese-onion-hash-browns': [22, 1.3], 'juice-or-soda': [20, .5], 'short-stack-combo': [16, 4.1], 'two-eggs': [15, 3],
    'latte-or-cappuccino': [15, 1.1], 'chicken-fried-steak-eggs': [14, 6.6], 'migas': [13, 3.2], 'brenham-taco': [12, 1.8], 'red-river-burger': [9, 4.4], 'french-toast-combo': [8, 4],
    'avocado-toast': [8, 4.3], 'mocha-espresso': [7, 1.3], 'the-denver': [6, 3.5], 'turkey-club': [6, 4.1], 'hot-chocolate': [6, .7], 'chicken-quesadilla-black-beans': [6, 3.6],
    'single-pancake': [6, 1.2], 'new-york-strip-steak-eggs': [5, 8.1], 'the-veggie': [5, 3], 'cobb-salad': [4, 4.2], 'key-lime-pie': [4, 1.4], 'greek-lamb-pita': [4, 3.9]
  };
  // Ingredient: [English, Spanish, unit EN, unit ES, on hand, cost per unit, pack size, { dish: amount used }]
  const STOCK = {
    avocado: ['Avocados', 'Aguacates', 'each', 'pzas', 13, 1.1, 24, { 'avocado-toast': 1, 'cobb-salad': .5 }],
    batter: ['Pancake mix', 'Mezcla de hot cakes', 'lb', 'lb', 21, 1.4, 25, { 'short-stack-combo': .4, 'single-pancake': .2 }],
    eggs: ['Eggs', 'Huevos', 'dozen', 'docenas', 74, 2.9, 15, { 'two-eggs': .17, 'short-stack-combo': .17, 'chicken-fried-steak-eggs': .17, migas: .17, 'breakfast-taco': .09, 'brenham-taco': .09, 'french-toast-combo': .25, 'the-denver': .25, 'the-veggie': .25, 'new-york-strip-steak-eggs': .17, 'avocado-toast': .09 }],
    potato: ['Potatoes', 'Papas', 'lb', 'lb', 88, .7, 50, { 'cheese-onion-hash-browns': .5, 'chicken-fried-steak-eggs': .35, 'two-eggs': .3, 'breakfast-taco': .15 }],
    bacon: ['Bacon', 'Tocino', 'lb', 'lb', 23, 5.2, 15, { 'short-stack-combo': .12, 'two-eggs': .08, 'brenham-taco': .1, 'turkey-club': .12, 'cobb-salad': .1, 'french-toast-combo': .1 }],
    tortilla: ['Flour tortillas', 'Tortillas de harina', 'each', 'pzas', 240, .12, 120, { 'breakfast-taco': 1, 'brenham-taco': 1, migas: 2, 'chicken-quesadilla-black-beans': 2 }],
    coffee: ['Coffee beans', 'Café en grano', 'lb', 'lb', 26, 9.5, 10, { 'hot-coffee': .045, 'latte-or-cappuccino': .05, 'mocha-espresso': .05 }],
    cocoa: ['Cocoa', 'Cocoa', 'lb', 'lb', 5, 7.5, 5, { 'hot-chocolate': .07, 'mocha-espresso': .05 }],
    milk: ['Milk', 'Leche', 'gal', 'gal', 16, 3.8, 4, { 'latte-or-cappuccino': .07, 'mocha-espresso': .07, 'hot-chocolate': .08, 'short-stack-combo': .04, 'french-toast-combo': .06 }],
    cheddar: ['Cheddar', 'Queso cheddar', 'lb', 'lb', 19, 4.6, 10, { 'cheese-onion-hash-browns': .08, migas: .08, 'red-river-burger': .07, 'the-denver': .1, 'chicken-quesadilla-black-beans': .15 }],
    beef: ['Ground beef', 'Carne molida', 'lb', 'lb', 17, 5.6, 10, { 'red-river-burger': .4 }],
    steak: ['Chicken fried steaks', 'Milanesas empanizadas', 'each', 'pzas', 58, 2.9, 24, { 'chicken-fried-steak-eggs': 1 }]
  };
  const WASTE = [['Avocados', 'Aguacates', 46], ['Potatoes', 'Papas', 31], ['Tomatoes', 'Jitomates', 28], ['Bread', 'Pan', 24], ['Milk', 'Leche', 17]];
  const GROUPS = [
    ['Hospital staff', 'Personal del hospital', 31, 'breakfast-taco', '6 to 8 AM', '6 a 8 AM'],
    ['UT students', 'Estudiantes de UT', 27, 'short-stack-combo', '10 AM to 1 PM', '10 AM a 1 PM'],
    ['Neighbors', 'Vecinos', 25, 'migas', '8 to 10 AM', '8 a 10 AM'],
    ['Visitors', 'Visitantes', 17, 'chicken-fried-steak-eggs', '11 AM to 2 PM', '11 AM a 2 PM']
  ];
  const day = i => {
    const d = new Date(); d.setDate(d.getDate() - i); d.setHours(12, 0, 0, 0);
    const k = Math.round(d / 864e5), w = d.getDay(), t = Math.round(145 * WF[w] / 1.036 * (1.03 - i * .0015) * (.92 + rnd(k) * .16));
    const del = .17 + Math.max(0, 90 - i) * .0005, pick = .14, dine = 1 - del - pick;
    const ch = { dine: t * dine * 18.4, delivery: t * del * 21.5, pickup: t * pick * 15.8, catering: w % 6 && rnd(k + 7) > .72 ? 380 + Math.round(rnd(k + 3) * 420) : 0 };
    const sales = ch.dine + ch.delivery + ch.pickup + ch.catering;
    const cost = { food: sales * .302, labor: 470 + sales * .155, fees: ch.delivery * .24, waste: 18 + sales * .012, other: 545 };
    return { i, d, w, tickets: t, ch, sales, cost, profit: sales - Object.values(cost).reduce((a, b) => a + b) };
  };
  const DAYSBACK = Array.from({ length: 169 }, (_, i) => day(i));
  // The last n full days, and the n days before them, oldest first.
  const span = (n, back = 0) => DAYSBACK.slice(1 + back * n, 1 + (back + 1) * n).reverse();
  const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);
  // What today's menu and offers do to demand. Sold-out dishes stop using ingredients.
  const rate = id => { const s = RRC.s; return s.out.includes(id) ? 0 : SELL[id][0] * (s.special.on && s.special.id === id ? 1.5 : 1) * (s.campaign?.on && s.campaign.item === id ? 1.4 : 1); };
  const stock = () => Object.entries(STOCK).map(([k, [en, es, uen, ues, have, unit, pack, use]]) => {
    const perDay = Object.entries(use).reduce((t, [id, q]) => t + rate(id) * q, 0), left = perDay ? have / perDay : 99;
    const need = Math.max(0, perDay * 7 - have), packs = Math.ceil(need / pack);
    return { k, en, es, uen, ues, have, perDay, left, unit, qty: packs * pack, cost: packs * pack * unit, dishes: Object.keys(use), level: left < 2 ? 'low' : left < 4 ? 'watch' : 'ok' };
  }).sort((a, b) => a.left - b.left);
  const dish = id => { const p = priceOf(id), [n, c] = SELL[id]; return { id, price: p, cost: c, n, margin: (p - c) / p, each: p - c, week: rate(id) * 7 * (p - c) }; };
  const dishes = () => Object.keys(SELL).map(dish);
  // Illustrative path from a video view to an order, by kind of video.
  const RATE = { story: [.06, .4, .2], drink: [.08, .5, .3], offer: [.12, .45, .32], food: [.09, .52, .28] };
  const funnel = p => { const [v, m, o] = RATE[p.kind], visits = Math.round(p.views * v), menu = Math.round(visits * m), orders = Math.round(menu * o); return { visits, menu, orders, rev: orders * 17 }; };
  return { SELL, STOCK, WASTE, GROUPS, DAYSBACK, span, sum, stock, dish, dishes, funnel, rate };
})();
