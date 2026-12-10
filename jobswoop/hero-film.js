/* Hero film for /jobswoop/: scan company sites, match, lock on, build the package,
   deliver it, then the bird flies the P path and lands as the hero mark.
   Plays once when visible. Reduced motion or no JS keeps the static mark. */
(function () {
  var film = document.getElementById('hero-film');
  if (!film || !window.ResizeObserver || !window.IntersectionObserver) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var W = 600, DUR = 19.2, CY = '#59E3EE';
  var stage = film.querySelector('.film-stage'), S = film.querySelector('.film-s');
  var mark = film.querySelector('.hero-p-mark');
  var capEl = film.querySelector('.film-caption'), replay = film.querySelector('.film-replay');
  var steps = document.querySelectorAll('.how-it-works span');
  var clamp = function (x, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, x)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var eo = function (x) { return 1 - Math.pow(1 - x, 3); };
  var eio = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var back = function (x) { return 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
  var lerp = function (a, b, p) { return a + (b - a) * p; };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var NS = 'http://www.w3.org/2000/svg';

  /* stage parts, behind the mark */
  var cv = document.createElement('canvas'), cx = cv.getContext('2d');
  var CARDS = [
    ['Fit analysis', '', '<div class="big">92%</div><div class="bar"><span>Skills</span><s><i style="--w:95%"></i></s><span>95</span></div><div class="bar"><span>Experience</span><s><i style="--w:86%"></i></s><span>86</span></div><div class="bar"><span>Goals</span><s><i style="--w:94%"></i></s><span>94</span></div><div class="gap">Gap: Looker (learnable)</div>'],
    ['Résumé', 'Word + PDF', '<div class="ln" style="width:55%;height:9px;background:#17313B"></div><div class="ln h" style="width:90%"></div><div class="ln" style="width:80%"></div><div class="ln h" style="width:70%"></div><div class="ln" style="width:62%"></div><p class="foot">Tailored · 11 role keywords matched</p>'],
    ['Cover letter', 'Word + PDF', '<div>Dear Halcyon hiring team,</div><div class="ln h" style="width:85%"></div><div class="ln" style="width:92%"></div><div class="ln" style="width:70%"></div><p class="foot">Why this role, why you</p>'],
    ['How to apply', '', '<ol><li>Apply on Halcyon’s careers page</li><li>Upload the Word résumé</li><li>Answer 2 screening questions</li></ol><p class="foot">Apply within 48 hours</p>'],
    ['Who to reach', '', '<div class="ppl"><div><i>MR</i>Hiring manager</div><div><i>JL</i>Recruiter</div><div><i>AK</i>Alum from your school</div></div><p class="foot">Draft messages included</p>'],
    ['Company intel', '', '<ul><li>Series C, ~340 people</li><li>Analytics team hiring 4</li><li>Launched Halcyon Pay in May</li></ul><p class="foot">Talking points for the interview</p>']
  ];
  var parts = document.createElement('div');
  parts.innerHTML =
    '<div class="film-you">You</div>' +
    '<div class="film-chips"><span>SQL · Python</span><span>Analytics</span><span>NYC or remote</span><span>Growth-stage</span></div>' +
    '<div class="film-lock"><b>Strong fit · 92%</b><small>Product Analyst · Halcyon Labs</small></div>' +
    CARDS.map(function (c) { return '<div class="film-card"><h4>' + c[0] + (c[1] ? '<em>' + c[1] + '</em>' : '') + '</h4>' + c[2] + '</div>'; }).join('') +
    '<div class="film-mail"><div class="fr"><span><b>JobSwoop</b> · to you</span><span>8:02 AM</span></div><h3>Ready to apply: Product Analyst · Halcyon Labs</h3><p>Strong fit (92%). Your tailored résumé, cover letter, contacts and next steps are inside.</p><div class="att"><span>Fit analysis</span><span>Résumé.docx</span><span>Résumé.pdf</span><span>Cover letter</span><span>How to apply</span><span>Contacts</span><span>Company intel</span></div></div>';
  S.insertBefore(cv, mark);
  while (parts.firstChild) S.insertBefore(parts.firstChild, mark);
  var you = S.querySelector('.film-you'), chips = S.querySelector('.film-chips'), lock = S.querySelector('.film-lock');
  var cardEls = [].slice.call(S.querySelectorAll('.film-card')), mail = S.querySelector('.film-mail');

  /* the mark: reveal mask for the flight path, and the bird to fly it */
  var group = mark.querySelector('g'), paths = group.querySelectorAll(':scope > path'), under = paths[0];
  var birdEl = group.querySelector(':scope > g');
  var D = under.getAttribute('d');
  var defs = document.createElementNS(NS, 'defs'), mask = document.createElementNS(NS, 'mask'), mp = document.createElementNS(NS, 'path');
  mask.setAttribute('id', 'film-reveal'); mask.setAttribute('maskUnits', 'userSpaceOnUse');
  ['x', 'y'].forEach(function (a) { mask.setAttribute(a, '-60'); });
  mask.setAttribute('width', '440'); mask.setAttribute('height', '440');
  mp.setAttribute('d', D); mp.setAttribute('fill', 'none'); mp.setAttribute('stroke', '#fff');
  mp.setAttribute('stroke-width', '34'); mp.setAttribute('stroke-linecap', 'round'); mp.setAttribute('stroke-linejoin', 'round');
  mask.appendChild(mp); defs.appendChild(mask); mark.insertBefore(defs, mark.firstChild);
  var lines = document.createElementNS(NS, 'g'); lines.setAttribute('mask', 'url(#film-reveal)');
  group.insertBefore(lines, under); lines.appendChild(paths[0]); lines.appendChild(paths[1]);
  var ML = mp.getTotalLength(); mp.style.strokeDasharray = ML + ' ' + ML;

  /* company sites */
  var seed = 11, rnd = function () { return (seed = (seed * 16807) % 2147483647) / 2147483647; };
  var dots = [], r, c;
  for (r = 0; r < 21; r++) for (c = 0; c < 20; c++) dots.push({ x: 135 + c * 22.5 + (rnd() - .5) * 8, y: 70 + r * 24 + (rnd() - .5) * 8, s: rnd(), a: .1 });
  var T = dots[0], bd = 1e9;
  dots.forEach(function (d) { var q = (d.x - 430) * (d.x - 430) + (d.y - 330) * (d.y - 330); if (q < bd) { bd = q; T = d; } });
  T.x = 430; T.y = 330; T.s = 2;
  var ranked = dots.slice().sort(function (a, b) { return b.s - a.s; });
  ranked.forEach(function (d, i) { d.rank = i; });
  var N = dots.length;
  var survivors = function (p) { return Math.max(1, Math.round(Math.exp(Math.log(N) * (1 - eio(p))))); };

  /* the dive onto the role */
  var sp = document.createElementNS(NS, 'path');
  sp.setAttribute('d', 'M 80 24 C 250 6, 380 50, 380 140 C 380 232, 270 242, 265 175 C 260 108, 362 100, 400 220 C 410 262, 420 300, 430 330');
  var hidden = document.createElementNS(NS, 'svg'); hidden.setAttribute('width', '0'); hidden.setAttribute('height', '0');
  hidden.style.position = 'absolute'; hidden.appendChild(sp); film.appendChild(hidden);
  var L = sp.getTotalLength(), PTS = [];
  for (var i = 0; i <= 320; i++) { var q = sp.getPointAtLength(L * i / 320); PTS.push([q.x, q.y]); }

  var cw = 255, chh = 150, gap = 14, gx = (W - 2 * cw - gap) / 2, gy = (W - 3 * chh - 2 * gap) / 2;
  var CARD_POS = cardEls.map(function (el, i) { return { x: gx + (i % 2) * (cw + gap), y: gy + Math.floor(i / 2) * (chh + gap), r: (rnd() - .5) * 40 }; });
  var k320 = W / 320, P0x = (52 + 40 * .92) * k320, P0y = (12 + 160 * .92) * k320;

  film.classList.add('is-live');
  var k = 1, dpr = 1;
  function size() {
    k = stage.clientWidth / W; dpr = window.devicePixelRatio || 1;
    S.style.transform = 'scale(' + k + ')';
    cv.width = Math.round(W * k * dpr); cv.height = Math.round(W * k * dpr);
  }
  var ro = new ResizeObserver(size); ro.observe(stage); size();

  function draw(t) {
    cx.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); cx.clearRect(0, 0, W, W);
    var scanP = seg(t, .2, 3.1), matchP = seg(t, 3.4, 5.9), packFade = seg(t, 8, 9);
    var beamX = lerp(110, W, eio(scanP));
    var keep = t < 3.2 ? N : t < 6 ? survivors(matchP) : 1;
    if (t >= 3.2 && t < 8.6 && keep <= 50) {
      cx.lineWidth = 1;
      ranked.slice(0, keep).forEach(function (d) {
        cx.strokeStyle = 'rgba(89,227,238,' + (.22 * (1 - packFade) * (d === T ? 2 : 1)) + ')';
        cx.beginPath(); cx.moveTo(58, 300); cx.quadraticCurveTo(d.x * .4 + 60, d.y - 60, d.x, d.y); cx.stroke();
      });
    }
    dots.forEach(function (d) {
      var target, col = '#6b8a93', rr = 2.2;
      if (t < 3.2) { var dx = beamX - d.x; target = dx < 0 ? .1 : dx < 30 ? 1 : .38; if (dx >= 0 && dx < 30) col = CY; }
      else if (t < 6) { var on = d.rank < keep; target = on ? .95 : .05; if (on) { col = CY; rr = 2.8; } }
      else { target = d === T ? 1 : .04; if (d === T) { col = CY; rr = 3.6; } }
      target *= 1 - (d === T ? seg(t, 8.6, 9.2) : packFade);
      d.a += (target - d.a) * .18;
      cx.globalAlpha = clamp(d.a); cx.fillStyle = col; cx.beginPath(); cx.arc(d.x, d.y, rr, 0, 7); cx.fill();
    });
    cx.globalAlpha = 1;
    if (t < 3.3) {
      var a = Math.sin(Math.PI * scanP), g = cx.createLinearGradient(beamX - 60, 0, beamX, 0);
      g.addColorStop(0, 'rgba(89,227,238,0)'); g.addColorStop(1, 'rgba(89,227,238,' + (.28 * a) + ')');
      cx.fillStyle = g; cx.fillRect(beamX - 60, 55, 60, 510);
      cx.fillStyle = 'rgba(89,227,238,' + (.9 * a) + ')'; cx.fillRect(beamX - 1, 55, 2, 510);
    }
    var sw = eio(seg(t, 6, 7.6)), lf = 1 - seg(t, 8.4, 9.2);
    if (sw > 0 && lf > 0) {
      var n = Math.max(2, Math.round(sw * 320));
      cx.globalAlpha = lf; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath();
      for (var j = 0; j < n; j++) { if (j) cx.lineTo(PTS[j][0], PTS[j][1]); else cx.moveTo(PTS[j][0], PTS[j][1]); }
      cx.strokeStyle = 'rgba(89,227,238,.22)'; cx.lineWidth = 14; cx.setLineDash([]); cx.stroke();
      cx.strokeStyle = '#EDF5FA'; cx.lineWidth = 2.6; cx.setLineDash([2, 9]); cx.lineDashOffset = -t * 30; cx.stroke(); cx.setLineDash([]);
      var hx = PTS[n - 1][0], hy = PTS[n - 1][1], hg = cx.createRadialGradient(hx, hy, 0, hx, hy, 22);
      hg.addColorStop(0, 'rgba(89,227,238,.9)'); hg.addColorStop(1, 'rgba(89,227,238,0)');
      cx.fillStyle = hg; cx.beginPath(); cx.arc(hx, hy, 22, 0, 7); cx.fill();
      cx.fillStyle = CY; cx.beginPath(); cx.arc(hx, hy, 4.5, 0, 7); cx.fill(); cx.globalAlpha = 1;
    }
    var lk = seg(t, 7.55, 7.9) * (1 - seg(t, 8.7, 9.1));
    if (lk > 0) {
      var s = lerp(40, 16, eo(seg(t, 7.55, 7.9)));
      cx.strokeStyle = CY; cx.globalAlpha = lk; cx.lineWidth = 2;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (v) {
        cx.beginPath(); cx.moveTo(T.x + v[0] * s, T.y + v[1] * s - v[1] * 7); cx.lineTo(T.x + v[0] * s, T.y + v[1] * s); cx.lineTo(T.x + v[0] * s - v[0] * 7, T.y + v[1] * s); cx.stroke();
      });
      cx.globalAlpha = 1;
    }
    var pt = seg(t, 15.6, 15.9) * (1 - seg(t, 16.1, 16.5));
    if (pt > 0) {
      var pg = cx.createRadialGradient(P0x, P0y, 0, P0x, P0y, 40);
      pg.addColorStop(0, 'rgba(89,227,238,' + (.9 * pt) + ')'); pg.addColorStop(1, 'rgba(89,227,238,0)');
      cx.fillStyle = pg; cx.beginPath(); cx.arc(P0x, P0y, 40, 0, 7); cx.fill();
    }
    var sg = seg(t, 18.2, 18.8) * (1 - .6 * seg(t, 18.8, 19.2));
    if (sg > 0) {
      var gg = cx.createRadialGradient(300, 280, 10, 300, 280, 300);
      gg.addColorStop(0, 'rgba(89,227,238,' + (.2 * sg) + ')'); gg.addColorStop(1, 'rgba(89,227,238,0)');
      cx.fillStyle = gg; cx.fillRect(0, 0, W, W);
    }
  }

  var CAPS = [
    [0, function (n) { return '<b>' + n + '</b>company career sites searched'; }],
    [3.2, function (n) { return '<b>' + n + '</b>' + (n === '1' ? 'role that fits you' : 'roles that fit you'); }],
    [6, function () { return '<b>1</b>strong fit, locked in'; }],
    [8, function (n) { return '<b>' + n + ' of 6</b>pieces in your package'; }],
    [13, function () { return 'Delivered to your inbox, ready to review'; }],
    [15.4, function () { return ''; }]
  ];
  var capKey = null;
  function dom(t) {
    var n = '';
    if (t < 3.2) n = fmt(eo(seg(t, .2, 3.1)) * 4812);
    else if (t < 6) { var sv = survivors(seg(t, 3.4, 5.9)); n = sv === 1 ? '1' : fmt(sv / N * 1206); }
    else if (t >= 8 && t < 13) n = cardEls.filter(function (_, i) { return t > 8.3 + i * .4 + .3; }).length;
    var ci = 0; CAPS.forEach(function (cp, i) { if (t >= cp[0]) ci = i; });
    var html = CAPS[ci][1](n); if (html !== capKey) { capEl.innerHTML = html; capKey = html; }
    capEl.style.opacity = Math.min(1, (t - CAPS[ci][0]) / .35);
    var yo = seg(t, 3.2, 3.7) * (1 - seg(t, 7.8, 8.3)); you.style.opacity = yo; chips.style.opacity = yo;
    lock.style.opacity = seg(t, 7.7, 8) * (1 - seg(t, 8.6, 8.9));
    var fold = eio(seg(t, 13, 13.7));
    cardEls.forEach(function (el, i) {
      var st = 8.3 + i * .4, p = seg(t, st, st + .75), b = back(p), P = CARD_POS[i];
      var x = lerp(T.x - cw / 2, P.x, b), y = lerp(T.y - chh / 2, P.y, b), s = lerp(.15, 1, b), rr = lerp(P.r, 0, eo(p)), o = clamp(p * 3);
      if (fold > 0) { x = lerp(x, 172 + i * 2, fold); y = lerp(y, 225 + i * 2, fold); s = lerp(s, .6, fold); rr = lerp(rr, (i - 2.5) * 2, fold); o *= 1 - seg(t, 13.5, 13.9); }
      el.style.opacity = o; el.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + rr + 'deg) scale(' + s + ')';
      el.classList.toggle('on', p > .85);
    });
    var m = seg(t, 13.5, 14.1), cl = eio(seg(t, 15.4, 15.9));
    var mx = lerp(0, P0x - 50, cl), my = lerp((1 - eo(m)) * 30, P0y - 200, cl), ms = lerp(lerp(.92, 1, eo(m)), .01, cl);
    mail.style.opacity = m * (1 - seg(t, 15.7, 15.9));
    mail.style.transform = 'translate(' + mx + 'px,' + my + 'px) scale(' + ms + ')';
    /* signature: the bird draws the P and lands in the hero-mark pose */
    var f = eio(seg(t, 16, 18.2));
    mp.style.strokeDashoffset = ML * (1 - f);
    var q0 = mp.getPointAtLength(ML * f), q2 = mp.getPointAtLength(Math.min(ML, ML * f + .5)), q1 = mp.getPointAtLength(Math.max(0, ML * f - .5));
    var ang = Math.atan2(q2.y - q1.y, q2.x - q1.x) * 180 / Math.PI;
    birdEl.setAttribute('transform', 'translate(' + q0.x + ' ' + q0.y + ') rotate(' + ang + ') scale(' + lerp(.7, 1.4, eo(seg(t, 16, 16.8))) + ') translate(26 0)');
    birdEl.setAttribute('opacity', seg(t, 16, 16.25));
    under.setAttribute('opacity', (.22 + .18 * Math.sin(Math.PI * seg(t, 18.2, 19.2))).toFixed(3));
    if (steps.length === 3) {
      steps[0].classList.toggle('live', t < 3.2);
      steps[1].classList.toggle('live', t >= 3.2 && t < 8);
      steps[2].classList.toggle('live', t >= 8 && t < 16);
    }
    replay.hidden = t < DUR;
  }

  var t = 0, playing = false, started = false, visible = false, last = 0, raf = 0;
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (playing && visible) { t += dt; if (t >= DUR) { t = DUR; playing = false; } }
    draw(t); dom(t);
    raf = (playing || t < DUR) && visible ? requestAnimationFrame(frame) : 0;
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  var io = new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting;
    if (visible && !started) { started = true; playing = true; }
    if (visible) kick();
  }, { threshold: .35 });
  io.observe(stage);
  replay.addEventListener('click', function () {
    t = 0; dots.forEach(function (d) { d.a = .1; }); playing = true; kick();
  });
  draw(0); dom(0);
  /* test hook: jump to a moment, e.g. heroFilm.seek(12) */
  window.heroFilm = { seek: function (s) { t = s; playing = false; started = true; for (var i = 0; i < 40; i++) draw(t); dom(t); } };
})();
