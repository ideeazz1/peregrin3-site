// The system at work, for a visitor who has never heard of us. Six automations each run their
// own loop, all at once. Every finished loop sends what it learned to the core, and the core
// answers. The core is the visitor's data: it keeps rearranging itself as it connects, thinks,
// creates and learns. Drawn on a plain canvas, so it needs no library.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const outExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const outBack = (t) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
const norm = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const mix = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;

const SHEET = [360, 470], CORE = [180, 222], UNIT = 43, D = 11;
const KEY = norm([-0.5, 0.85, 0.3]), RIM = norm([0.7, 0.35, -0.7]);
const COPPER = [222, 146, 100], DEEP = [84, 54, 52], CREAM = [255, 233, 210];
// Small line drawings, on a 24 x 24 grid
const I = {
  search: ['M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 0 0 0-13z', 'M15.500 15.500L20.500 20.500'],
  shop: ['M4 9.500l1.500-5h13l1.500 5', 'M4 9.500c0 3 4 3 4 0c0 3 4 3 4 0c0 3 4 3 4 0c0 3 4 3 4 0', 'M5.500 12.500V20h13v-7.500', 'M10 20v-4.500h4V20'],
  check: ['M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 0 0 0-17z', 'M8 12.300l2.800 2.800l5.200-5.600'],
  person: ['M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8z', 'M4.500 20.500c0-9 15-9 15 0'],
  pen: ['M4.500 19.500l1-4.500L16.500 4l3.500 3.500L9 18.500z', 'M14 6.500l3.500 3.500'],
  send: ['M20.500 3.500L3.500 10.500l6.500 3.500l3.500 6.500z', 'M20.500 3.500L10 14'],
  chat: ['M4 5h16v11H11l-4 4v-4H4z', 'M8 9h8M8 12h5'],
  heart: ['M12 20C2 13 4 5 8.500 5C10.500 5 12 7 12 7C12 7 13.500 5 15.500 5C20 5 22 13 12 20z'],
  calendar: ['M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M4 10h16M8 3v4M16 3v4'],
  sun: ['M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z', 'M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.700 1.700M17 17l1.700 1.700M5.300 18.700L7 17M17 7l1.700-1.700'],
  list: ['M4 6.500l1.500 1.500L8 5M4 12.500l1.500 1.500L8 11M4 18.500l1.500 1.500L8 17', 'M11.500 6.500H20M11.500 12.500H20M11.500 18.500H20'],
  phone: ['M8 2.500h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z', 'M10.500 18.500h3'],
  page: ['M4 4.500h16v15H4z', 'M4 9h16M8.500 9v10.500', 'M11.500 12.500H17M11.500 15.500h3.500'],
  brush: ['M20 4C14 6 10 10 9 13l2 2c3-1 7-5 9-11z', 'M8.500 13.500c-4 0-2 4.500-5 6c3 1.500 7.500 0 7-4'],
  tap: ['M9.500 11V5a1.700 1.700 0 0 1 3.500 0v5l5 1.200c1.500 .4 2 1.500 1.700 3L18.500 20.500H11L6 15c-1-1.500 .8-3 2-2z'],
  globe: ['M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 0 0 0-17z', 'M3.500 12h17', 'M12 3.500c-5 5-5 12 0 17M12 3.500c5 5 5 12 0 17'],
  pin: ['M12 21C6 14.500 5 12 5 9.800a7 7 0 0 1 14 0C19 12 18 14.500 12 21z', 'M12 7.300a2.600 2.600 0 1 0 0 5.200a2.600 2.600 0 0 0 0-5.200z'],
  star: ['M12 3.500l2.600 5.500l6 .800l-4.400 4.200l1.100 6L12 17l-5.300 3l1.100-6L3.400 9.800l6-.800z'],
  rise: ['M3.500 17.500l6-6l4 4L20.500 8', 'M15.500 7.500h5.300v5.300'],
};
// Each automation: where it sits, how long one loop takes, and the four steps of the loop.
// A step is a line drawing, or a logo the page hands in.
export const AUTOMATIONS = [
  { at: [180, 66], over: true, loop: 5.6, steps: ['search', 'shop', 'check', 'person'], en: ['Orbit', 'finds customers'], es: ['Orbit', 'busca clientes'] },
  { at: [307, 124], loop: 6.7, steps: ['person', 'pen', '@gmail', 'send'], en: ['Envoy', 'reaches out'], es: ['Envoy', 'les escribe'] },
  { at: [307, 306], loop: 7.4, steps: ['@outlook', 'chat', 'heart', 'calendar'], en: ['Bond', 'follows up'], es: ['Bond', 'da seguimiento'] },
  { at: [180, 388], loop: 6.1, steps: ['sun', 'list', 'calendar', 'phone'], en: ['Evan', 'plans your day'], es: ['Evan', 'planea tu día'] },
  { at: [53, 306], loop: 7.0, steps: ['page', 'brush', 'tap', 'globe'], en: ['Website', 'built for you'], es: ['Sitio web', 'hecho para ti'] },
  { at: [53, 124], loop: 5.2, steps: ['pin', 'star', 'search', 'rise'], en: ['Get found', 'search and maps'], es: ['Que te vean', 'búsquedas y mapas'] },
];
const MOODS = { en: ['connecting', 'thinking', 'creating', 'learning'], es: ['conectando', 'pensando', 'creando', 'aprendiendo'] };
const HOLD = 4.4, TURN = 1.5, RING = 29, TRIP = 0.95;

export function createScene({ Path2D, makeCanvas, logos = {} }) {
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const glyphs = Object.fromEntries(Object.entries(I).map(([k, v]) => [k, v.map((d) => new Path2D(d))]));

  // The core's records, and where each one goes in every arrangement: stack, sphere, idea, spiral
  const cells = []; let n = 0;
  for (let l = 0; l < 3; l++) for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++, n++) cells.push({ spot: [[(i - 2.5) * 0.46, (1 - l) * 0.37, (j - 2.5) * 0.46, 1]], l, k: n, tone: 0.95 + rnd() * 0.1, pale: rnd() < 0.13, delay: rnd(), a: rnd() * TAU, far: 1.9 + rnd() * 1.7, up: rnd() * 4.6 - 2.3 });
  const golden = Math.PI * (3 - Math.sqrt(5)), order = cells.map((_, i) => i).sort(() => rnd() - 0.5);
  cells.forEach((c, q) => {
    const m = order[q], N = cells.length, y = 1 - (2 * (m + 0.5)) / N, r = Math.sqrt(1 - y * y), a = m * golden;
    c.spot.push([Math.cos(a) * r * 1.42, y * 1.42, Math.sin(a) * r * 1.42, 0.6]);
    if (m < 78) { const y2 = 1 - (1.72 * (m + 0.5)) / 78, r2 = Math.sqrt(Math.max(0, 1 - y2 * y2)); c.spot.push([Math.cos(a) * r2 * 1.2, 0.46 + y2 * 1.2, Math.sin(a) * r2 * 1.2, 0.56]); }
    else { const row = Math.floor((m - 78) / 10), b = (((m - 78) % 10) / 10) * TAU + row * 0.3, r3 = row === 2 ? 0.3 : 0.48; c.base = true; c.pale = false; c.spot.push([Math.cos(b) * r3, -0.86 - row * 0.3, Math.sin(b) * r3, 0.52]); }
    const f = (m + 0.5) / N, arm = m % 3, b = f * 4.6 + (arm * TAU) / 3; c.spot.push([Math.cos(b) * (0.18 + f * 1.55), Math.sin(f * 9) * 0.13, Math.sin(b) * (0.18 + f * 1.55), mix(0.85, 0.42, f)]);
  });
  const nodes = AUTOMATIONS.map((a, k) => ({ ...a, k, q: [0.1, 0.55, 0.3, 0.75, 0.45, 0.9][k], flash: 0, got: 0, step: -1, pop: 1 }));
  const trips = [], waves = [], links = [], dust = [];
  for (let k = 0; k < 60; k++) dust.push([rnd() * 360, rnd() * 470, rnd(), rnd(), rnd() * TAU]);

  const blob = (size, stops) => { const c = makeCanvas(size, size), g = c.getContext('2d'), r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); for (const [s, v] of stops) r.addColorStop(s, v); g.fillStyle = r; g.fillRect(0, 0, size, size); return c; };
  const glow = blob(256, [[0, 1], [0.12, 0.72], [0.28, 0.34], [0.5, 0.12], [0.75, 0.03], [1, 0]].map(([s, a]) => [s, `rgba(255,150,92,${a})`]));
  const hot = blob(64, [[0, 'rgba(255,240,225,1)'], [0.2, 'rgba(255,224,190,.8)'], [0.45, 'rgba(255,205,160,.22)'], [1, 'rgba(255,190,140,0)']]);
  const cool = blob(64, [[0, 'rgba(240,250,255,1)'], [0.2, 'rgba(178,222,255,.85)'], [0.45, 'rgba(120,186,255,.25)'], [1, 'rgba(110,170,255,0)']]);

  const s = { time: 0, shown: -1, spin: 0, spinV: 0, held: false, px: 0, py: 0, tx: 0, ty: 0, lang: 'en', ink: '244,243,248' };
  let T = 0, turn = 0.6, cy = 1, sy = 0, cl = 1, sl = 0, bob = 0, mood = 0, moodT = 0, last = 0, linkAt = 0;

  function step(dt) {
    dt = Math.min(dt, 0.05); s.time += dt; T = s.shown < 0 ? 0 : s.time - s.shown;
    const k = 1 - Math.exp(-dt * 5); s.px += (s.tx - s.px) * k; s.py += (s.ty - s.py) * k;
    if (!s.held) { s.spin += s.spinV * dt; s.spinV *= Math.exp(-dt * 1.6); }
    turn += dt * 0.42; const yaw = turn + s.spin + s.px * 0.25, lift = 0.5 + s.py * 0.1 + Math.sin(s.time * 0.4) * 0.05;
    cy = Math.cos(yaw); sy = Math.sin(yaw); cl = Math.cos(lift); sl = Math.sin(lift); bob = Math.sin(s.time * 0.9) * 0.04;
    if (T > 2.4) { moodT += dt; if (moodT > HOLD) { moodT = 0; last = mood; mood = (mood + 1) % 4; waves.push({ p: [0, 0, 0], t: s.time, power: 1.1 }); } }
    const m = mood === last ? 1 : moodT / TURN;
    for (const c of cells) {
      const a = c.spot[last], b = c.spot[mood], t = smooth((m - c.delay * 0.35) / 0.65), arc = Math.sin(t * Math.PI), w = arc * 0.9, x = mix(a[0], b[0], t), z = mix(a[2], b[2], t);
      c.p = [x * Math.cos(w) - z * Math.sin(w) + x * arc * 0.35, mix(a[1], b[1], t) + arc * 0.25 * (c.delay - 0.4), x * Math.sin(w) + z * Math.cos(w) + z * arc * 0.35]; c.size = mix(a[3], b[3], t);
      const warm = (v) => (v === 2 ? (c.base ? 0 : 1) : v ? 0.85 : c.l ? 0 : 1); c.warm = mix(warm(last), warm(mood), t); c.lit = c.base ? 0 : mix(last === 2 ? 1 : 0, mood === 2 ? 1 : 0, t);
      const e = 1 - outExpo(clamp((T - 0.05 - c.delay * 0.8) / 1.7)); if (e > 0) { c.p = [mix(c.p[0], Math.cos(c.a) * c.far, e), mix(c.p[1], c.up, e), mix(c.p[2], Math.sin(c.a) * c.far, e)]; c.size *= 1 - e * 0.4; } c.seen = clamp((T - c.delay * 0.8) * 4);
      c.fire = e * 0.5 + c.lit * (0.2 + 0.12 * Math.sin(s.time * 3.2)); for (const v of waves) { const age = s.time - v.t, d = Math.hypot(c.p[0] - v.p[0], c.p[1] - v.p[1], c.p[2] - v.p[2]) - age * 2.1; c.fire += Math.exp(-d * d * 8) * Math.exp(-age * 1.3) * v.power * 0.6; }
    }
    for (let i = waves.length - 1; i >= 0; i--) if (s.time - waves[i].t > 2.4) waves.splice(i, 1);
    // sparks of thought between records
    if (T > 2 && s.time > linkAt) { linkAt = s.time + 0.11; const a = cells[Math.floor(rnd() * cells.length)]; let b = null, best = 1.25; for (let i = 0; i < 16; i++) { const c = cells[Math.floor(rnd() * cells.length)], d = Math.hypot(c.p[0] - a.p[0], c.p[1] - a.p[1], c.p[2] - a.p[2]); if (c !== a && d > 0.5 && d < best) { best = d; b = c; } } if (b) links.push({ a, b, t: 0 }); }
    for (let i = links.length - 1; i >= 0; i--) if ((links[i].t += dt / 0.8) > 1) links.splice(i, 1);
    // every automation keeps going round
    for (const a of nodes) {
      a.flash *= Math.exp(-dt * 3); a.got *= Math.exp(-dt * 2.6); if (T < 1.8 + a.k * 0.08) continue;
      a.q += dt / a.loop; const now = Math.floor((a.q % 1) * 4); if (now !== a.step) { a.step = now; a.pop = 0; } a.pop = Math.min(1, a.pop + dt * 4);
      if (a.q >= 1) { a.q -= 1; a.step = 0; a.pop = 0; a.flash = 1; trips.push({ a, t: 0, home: false }); }
    }
    for (let i = trips.length - 1; i >= 0; i--) {
      const p = trips[i]; p.t += dt / TRIP; if (p.t < 1) continue; trips.splice(i, 1);
      if (p.home) p.a.got = 1;
      else { const an = Math.atan2(p.a.at[1] - CORE[1], p.a.at[0] - CORE[0]), X = Math.cos(an) * 1.3, Y = -Math.sin(an) * 1.1; waves.push({ p: [X * cy, Y, X * sy], t: s.time, power: 1.2 }); trips.push({ a: p.a, t: -0.35, home: true }, { a: nodes[(p.a.k + 2 + Math.floor(rnd() * 3)) % 6], t: -0.6, home: true }); }
    }
  }

  let u = 1, ox = 0, oy = 0, F = 1;
  const view = (x, y, z) => { const X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y + bob, d = Y * sl + Z * cl, k = F / (D - d); return [ox + CORE[0] * u + X * k, oy + CORE[1] * u - (Y * cl - Z * sl) * k, d, k]; };
  const add = (g, img, x, y, r, a) => { if (a <= 0.004) return; g.globalAlpha = Math.min(1, a); g.drawImage(img, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
  const box = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); };

  function shade(base, n, tone, fire) {
    const v = [0, sl, cl], nv = n[1] * v[1] + n[2] * v[2], r = [2 * nv * n[0], 2 * nv * n[1] - v[1], 2 * nv * n[2] - v[2]];
    const kd = Math.max(0, n[0] * KEY[0] + n[1] * KEY[1] + n[2] * KEY[2]), ks = Math.pow(Math.max(0, r[0] * KEY[0] + r[1] * KEY[1] + r[2] * KEY[2]), 6), rs = Math.pow(Math.max(0, r[0] * RIM[0] + r[1] * RIM[1] + r[2] * RIM[2]), 4);
    const m = (0.4 + 0.68 * kd) * tone, w = ks * 40 + fire * 150, o = rs * 52 + fire * 60;
    return `rgb(${Math.min(255, base[0] * m + w + o) | 0},${Math.min(255, base[1] * m + w * 0.83 + o * 0.5) | 0},${Math.min(255, base[2] * m + w * 0.83 + o * 0.26) | 0})`;
  }
  const CORNERS = [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]];
  const FACES = [[[0, 1, 0], [4, 5, 6, 7]], [[0, -1, 0], [3, 2, 1, 0]], [[1, 0, 0], [5, 1, 2, 6]], [[-1, 0, 0], [7, 3, 0, 4]], [[0, 0, 1], [6, 2, 3, 7]], [[0, 0, -1], [4, 0, 1, 5]]];
  function record(g, c) {
    if (c.seen <= 0) return; const q = 0.215 * c.size, hh = mix(0.215, 0.09, smooth((c.size - 0.62) / 0.36)) * c.size, base = c.pale ? (c.base ? DEEP : CREAM) : COPPER.map((v, i) => mix(mix(DEEP[i], v, c.warm), CREAM[i], c.lit * 0.55));
    const pts = CORNERS.map((v) => view(c.p[0] + v[0] * q, c.p[1] + v[1] * hh, c.p[2] + v[2] * q));
    for (const [n0, f] of FACES) {
      const a = pts[f[0]], b = pts[f[1]], d = pts[f[2]], e = pts[f[3]]; if ((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) <= 0) continue;
      const n = [n0[0] * cy + n0[2] * sy, n0[1], -n0[0] * sy + n0[2] * cy], top = n0[1] === 1;
      g.fillStyle = shade(base, n, c.tone, top ? c.fire : c.fire * 0.6); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(d[0], d[1]); g.lineTo(e[0], e[1]); g.closePath(); g.fill();
      if (top) { g.strokeStyle = `rgba(255,${206 + c.fire * 30},${166 + c.fire * 50},${0.4 + Math.min(0.5, c.fire)})`; g.lineWidth = 0.55 * u; g.stroke(); }
    }
  }

  const say = (g, t, x, y, size, weight, fill, space = 0) => { g.font = `${weight} ${size}px Outfit, system-ui, sans-serif`; if ('letterSpacing' in g) g.letterSpacing = space + 'px'; g.fillStyle = fill; g.fillText(t, x, y); if ('letterSpacing' in g) g.letterSpacing = '0px'; };
  function mark(g, name, q) { // a step's drawing or logo, centred on 0,0 in a q x q space
    if (name[0] === '@') { const img = logos[name.slice(1)]; if (img) { const k = Math.min(q / img.width, q / img.height); g.drawImage(img, (-img.width * k) / 2, (-img.height * k) / 2, img.width * k, img.height * k); } return; }
    g.save(); g.scale(q / 24, q / 24); g.translate(-12, -12); g.lineWidth = 2; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#b05a34'; for (const p of glyphs[name]) g.stroke(p); g.restore();
  }

  const spot = (a) => [a.at[0] + Math.sin(s.time * 0.7 + a.k * 1.9) * 1.6 + s.px * 2.5, a.at[1] + Math.cos(s.time * 0.8 + a.k * 1.3) * 1.8 + s.py * 2];
  function route(a) { // the curve between an automation and the core
    const p = spot(a), an = Math.atan2(CORE[1] - p[1], CORE[0] - p[0]), x0 = p[0] + Math.cos(an) * (RING + 5), y0 = p[1] + Math.sin(an) * (RING + 5), x1 = CORE[0] - Math.cos(an) * 46, y1 = CORE[1] - Math.sin(an) * 46;
    const cx = (x0 + x1) / 2 - Math.sin(an) * 13, cyy = (y0 + y1) / 2 + Math.cos(an) * 13;
    return (t) => { const i = 1 - t; return [i * i * x0 + 2 * i * t * cx + t * t * x1, i * i * y0 + 2 * i * t * cyy + t * t * y1]; };
  }
  const trace = (g, B, a, b) => { g.beginPath(); const q = 14; for (let i = 0; i <= q; i++) { const p = B(a + ((b - a) * i) / q); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } };

  function link(g, a) {
    const grow = smooth((T - 1.3 - a.k * 0.08) / 0.7); if (grow <= 0) return; const B = route(a);
    g.lineCap = 'round'; trace(g, B, 0, grow); g.strokeStyle = 'rgba(242,170,118,.13)'; g.lineWidth = 4; g.stroke(); g.strokeStyle = `rgba(250,196,154,${0.38 + a.flash * 0.4})`; g.lineWidth = 0.9; g.stroke(); if (grow < 1) return;
    for (let i = 0; i < 3; i++) { const q = (s.time * 0.3 + i / 3 + a.k * 0.13) % 1, p = B(i % 2 ? q : 1 - q); add(g, i % 2 ? hot : cool, p[0], p[1], 3, 0.6 * Math.sin(q * Math.PI)); }
  }
  function trip(g, p) {
    if (p.t <= 0) return; const B = route(p.a), m = smooth(p.t), at = (v) => (p.home ? 1 - v : v), c = p.home ? '176,220,255' : '255,226,196';
    for (let i = 0; i < 8; i++) { const f = i / 8, a = clamp(m - 0.42 * (1 - f)), b = clamp(m - 0.42 * (1 - f - 1 / 8)); if (b <= a) continue; trace(g, B, at(a), at(b)); g.strokeStyle = `rgba(${c},${f * f})`; g.lineWidth = 0.6 + f * 2.2; g.stroke(); }
    const q = B(at(m)); add(g, p.home ? cool : glow, q[0], q[1], p.home ? 15 : 20, 0.65); add(g, p.home ? cool : hot, q[0], q[1], 7.5, 1);
  }

  function node(g, a) {
    const inn = clamp((T - 0.7 - a.k * 0.12) / 0.7); if (inn <= 0) return; const [x, y] = spot(a), words = a[s.lang] || a.en, q = a.q % 1, head = -Math.PI / 2 + q * TAU;
    g.save(); g.translate(x, y); g.save(); const k = outBack(inn) * (1 + a.flash * 0.07 + a.got * 0.04); g.scale(k, k); g.globalAlpha = clamp(inn * 2);
    g.globalCompositeOperation = 'lighter'; add(g, glow, 0, 0, 58, 0.24 + a.flash * 0.8); if (a.got > 0.02) add(g, cool, 0, 0, 52, a.got * 0.55); g.globalCompositeOperation = 'source-over';
    // turning dial
    g.beginPath(); g.arc(0, 0, RING + 1, 0, TAU); g.fillStyle = 'rgba(20,16,23,.86)'; g.fill();
    g.save(); g.rotate(s.time * (a.k % 2 ? -0.35 : 0.35)); g.setLineDash([1.6, 4.4]); g.strokeStyle = 'rgba(255,206,170,.4)'; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, RING - 7, 0, TAU); g.stroke(); g.setLineDash([]); g.restore();
    g.strokeStyle = 'rgba(255,206,170,.2)'; g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, RING, 0, TAU); g.stroke();
    // the loop so far, with its bright head
    g.lineCap = 'round'; const seg = 18; for (let i = 0; i < seg; i++) { const f0 = i / seg, f1 = (i + 1) / seg; g.strokeStyle = `rgba(255,${Math.round(150 + f1 * 70)},${Math.round(96 + f1 * 90)},${0.35 + f1 * 0.65})`; g.beginPath(); g.arc(0, 0, RING, -Math.PI / 2 + q * TAU * f0, -Math.PI / 2 + q * TAU * f1 + 0.01); g.stroke(); }
    if (a.flash > 0.02) { g.strokeStyle = `rgba(255,236,216,${a.flash})`; g.lineWidth = 3.2; g.beginPath(); g.arc(0, 0, RING, 0, TAU); g.stroke(); g.strokeStyle = `rgba(255,200,160,${a.flash * 0.6})`; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, RING + (1 - a.flash) * 16, 0, TAU); g.stroke(); }
    // the four stops
    for (let i = 0; i < 4; i++) { const an = -Math.PI / 2 + ((i + 1) / 4) * TAU, done = q * 4 > i + 0.98 || a.flash > 0.5, X = Math.cos(an) * RING, Y = Math.sin(an) * RING; g.beginPath(); g.arc(X, Y, 3.4, 0, TAU); g.fillStyle = done ? '#ffd9b8' : '#3b2f36'; g.fill(); g.strokeStyle = done ? '#fff3e6' : 'rgba(255,206,170,.55)'; g.lineWidth = 0.9; g.stroke(); }
    g.globalCompositeOperation = 'lighter'; add(g, hot, Math.cos(head) * RING, Math.sin(head) * RING, 9, 1); add(g, glow, Math.cos(head) * RING, Math.sin(head) * RING, 20, 0.6); g.globalCompositeOperation = 'source-over';
    // what it is doing right now
    const pop = a.pop, tile = 27; box(g, -tile / 2, -tile / 2, tile, tile, 8); g.fillStyle = '#fffaf5'; g.fill(); g.save(); g.clip();
    const cur = Math.max(0, a.step), prev = (cur + 3) % 4, e = smooth(pop); if (e < 1) { g.save(); g.translate(0, -e * 26); mark(g, a.steps[prev], 18); g.restore(); } g.translate(0, (1 - e) * 26); mark(g, a.steps[cur], 18); g.restore();
    g.restore();
    g.textAlign = 'center'; g.globalAlpha = smooth((T - 1.3 - a.k * 0.1) / 0.6); const ty = a.over ? -RING - 21 : RING + 18; say(g, words[0], 0, ty, 13.5, 600, `rgb(${s.ink})`); say(g, words[1], 0, ty + 13.5, 11, 400, `rgba(${s.ink},.74)`); g.restore();
  }

  const RINGS = ['gmail', 'airtable', 'outlook', 'drive', 'contacts'];
  function satellites(g, front) { // the owner's own software, circling the core
    const inn = smooth((T - 1.6) / 0.9); if (inn <= 0) return; const R = [88, 27], tilt = -0.2;
    g.save(); g.translate(CORE[0], CORE[1]); g.rotate(tilt); g.strokeStyle = `rgba(255,206,170,${(front ? 0.34 : 0.16) * inn})`; g.lineWidth = 0.9; g.beginPath(); g.ellipse(0, 0, R[0], R[1], 0, front ? 0 : Math.PI, front ? Math.PI : TAU); g.stroke();
    RINGS.forEach((name, i) => { const an = s.time * 0.5 + (i / RINGS.length) * TAU, z = Math.sin(an); if (z > 0 !== front || !logos[name]) return; const k = (0.86 + z * 0.17) * outBack(inn); g.save(); g.translate(Math.cos(an) * R[0], z * R[1]); g.rotate(-tilt); g.scale(k, k); g.globalAlpha = inn * (0.78 + z * 0.22); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 0; box(g, -11.5, -11.5, 23, 23, 7); g.fillStyle = '#fffaf5'; g.fill(); mark(g, '@' + name, 14.5); g.restore(); });
    g.restore();
  }

  function draw(g, W, H, ratio, px = 0, py = 0) {
    u = Math.min(W / SHEET[0], H / SHEET[1]); ox = (W - SHEET[0] * u) / 2; oy = (H - SHEET[1] * u) / 2; F = UNIT * u * D;
    const flat = () => g.setTransform(ratio * u, 0, 0, ratio * u, px + ox * ratio, py + oy * ratio), real = () => g.setTransform(ratio, 0, 0, ratio, px, py);
    const awake = smooth((T - 0.6) / 1.6), beat = waves.reduce((v, w) => v + Math.exp(-(s.time - w.t) * 2) * w.power, 0);
    g.textBaseline = 'alphabetic'; flat(); g.globalCompositeOperation = 'lighter';
    add(g, glow, CORE[0], CORE[1], 150 + Math.sin(s.time * 1.3) * 5, awake * (0.4 + Math.min(0.3, beat * 0.09)));
    for (const d of dust) add(g, hot, d[0] + Math.sin(s.time * 0.2 + d[4]) * 6, (d[1] - s.time * (3 + d[2] * 5) + 4700) % 470, 1 + d[3] * 1.4, 0.45 * awake * (0.5 + 0.5 * Math.sin(s.time * (0.8 + d[2]) + d[4])));
    for (const a of nodes) link(g, a);
    g.globalCompositeOperation = 'source-over'; satellites(g, false);
    real(); for (const c of cells) c.z = view(c.p[0], c.p[1], c.p[2])[2]; cells.sort((a, b) => a.z - b.z); for (const c of cells) record(g, c);
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (const l of links) { const a = view(...l.a.p), b = view(...l.b.p), o = Math.sin(l.t * Math.PI), m = smooth(l.t); g.strokeStyle = `rgba(255,236,214,${o * 0.75})`; g.lineWidth = 0.9 * u; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); add(g, hot, mix(a[0], b[0], m), mix(a[1], b[1], m), 4.5 * u, o); }
    flat(); for (const p of trips) trip(g, p);
    g.globalCompositeOperation = 'source-over'; satellites(g, true);
    for (const a of nodes) node(g, a);
    // one word for what the core is doing
    const w = MOODS[s.lang] || MOODS.en, m = mood === last ? 1 : clamp(moodT / TURN), show = smooth((T - 2) / 0.6), word = m < 0.5 ? w[last] : w[mood], o = m < 0.5 ? 1 - m * 2 : m * 2 - 1;
    if (show > 0) {
      g.font = '500 12.5px Outfit, system-ui, sans-serif'; const wide = g.measureText(word).width + word.length * 0.6 + 34, Y = 322; g.textAlign = 'left'; g.globalAlpha = show; box(g, CORE[0] - wide / 2, Y - 12, wide, 24, 12); g.fillStyle = '#17131b'; g.fill(); g.strokeStyle = 'rgba(255,190,148,.4)'; g.lineWidth = 1; g.stroke();
      g.beginPath(); g.arc(CORE[0] - wide / 2 + 13, Y, 2.6 + Math.sin(s.time * 5) * 0.6, 0, TAU); g.fillStyle = '#ffab7a'; g.fill(); g.globalAlpha = show * o; say(g, word, CORE[0] - wide / 2 + 22, Y + 4.3, 12.5, 500, '#ffd9bd', 0.6);
    }
    g.globalAlpha = 1; g.textAlign = 'left';
  }
  return { state: s, step, draw };
}
