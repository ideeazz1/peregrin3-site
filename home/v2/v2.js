(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ease = t => 1 - Math.pow(1 - t, 3);
  const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /* One palette for the entire viewport. Follow the incoming content,
     ignoring small reversals around the crossing point. */
  const stops = $$('main > section, #samples').map(section => ({
    start: section.querySelector('.wrap') || section,
    tone: section.dataset.tone
  }));
  const page = document.body;
  let current = -1;
  function updateTone() {
    const trigger = Math.min(innerHeight * .65, 550);
    let next = 0;
    for (let i = 1; i < stops.length; i++) {
      const top = stops[i].start.getBoundingClientRect().top;
      if (top > trigger + (i <= current ? 12 : 0)) break;
      next = i;
    }
    // A short final section may never reach the trigger on a tall screen.
    if (scrollY + innerHeight >= doc.scrollHeight - (current === stops.length - 1 ? 68 : 56)) next = stops.length - 1;
    if (next !== current) {
      current = next;
      page.dataset.surface = stops[next].tone;
    }
  }
  updateTone();
  addEventListener('scroll', updateTone, { passive: true });
  addEventListener('resize', updateTone);
  addEventListener('pageshow', updateTone);
  new ResizeObserver(updateTone).observe(page);

  /* Hero field: drifting dust and thin arcs */
  const cv = $('.field');
  if (cv) {
    const g = cv.getContext('2d');
    let w, h, dpr, dots = [], arcs = [], run = true;
    let seed = 7; const R = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed = 7; const n = Math.round(w * h / 9000);
      dots = Array.from({ length: n }, () => ({ x: R() * w, y: R() * h, r: .4 + R() * 1.1, s: .05 + R() * .18, a: .15 + R() * .5, p: R() * 6.28 }));
      arcs = Array.from({ length: 5 }, (_, i) => ({ cx: w * (.55 + R() * .5), cy: h * (.9 + R() * .5), r: h * (.55 + i * .16), a0: 3.4 + R() * .3, len: .9 + R() * .5, sp: .02 + R() * .03, o: .05 + R() * .06 }));
    };
    const draw = t => {
      if (!run) return;
      g.clearRect(0, 0, w, h);
      for (const a of arcs) {
        g.beginPath(); g.strokeStyle = `rgba(242,194,155,${a.o})`; g.lineWidth = .8;
        g.arc(a.cx, a.cy, a.r, a.a0, a.a0 + a.len); g.stroke();
        const k = a.a0 + ((t / 1000 * a.sp) % a.len);
        const gx = a.cx + Math.cos(k) * a.r, gy = a.cy + Math.sin(k) * a.r;
        const rg = g.createRadialGradient(gx, gy, 0, gx, gy, 7); rg.addColorStop(0, 'rgba(255,226,200,.4)'); rg.addColorStop(1, 'rgba(255,226,200,0)');
        g.fillStyle = rg; g.fillRect(gx - 7, gy - 7, 14, 14);
      }
      for (const d of dots) {
        const y = (d.y - t / 1000 * d.s * 14 + h) % h;
        const x = d.x + Math.sin(t / 3000 + d.p) * 6;
        g.globalAlpha = d.a * (.6 + .4 * Math.sin(t / 900 + d.p));
        g.fillStyle = '#E9E6F2'; g.beginPath(); g.arc(x, y, d.r, 0, 6.28); g.fill();
      }
      g.globalAlpha = 1;
      if (!still) requestAnimationFrame(draw);
    };
    size(); addEventListener('resize', size);
    new IntersectionObserver(e => { run = e[0].isIntersecting; if (run && !still) requestAnimationFrame(draw); }).observe(cv);
    requestAnimationFrame(draw);
  }

  /* P signature: line draws, falcon flies the path */
  const sig = $('.sig');
  if (sig) {
    const line = $('.p-line', sig), fal = $('.falcon', sig), L = line.getTotalLength();
    line.style.strokeDasharray = L;
    const place = t => {
      line.style.strokeDashoffset = L * (1 - t);
      const p = line.getPointAtLength(L * t), q = line.getPointAtLength(Math.min(L, L * t + 1));
      const ang = t >= 1 ? 48 : Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      const tip = t >= 1 ? ' translate(36 0)' : '';
      fal.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang})${tip}`);
    };
    if (still) { place(1); sig.classList.add('done'); }
    else {
      place(0); const t0 = performance.now() + 500, dur = 2600;
      const step = now => { const k = Math.max(0, Math.min(1, (now - t0) / dur)); place(inOut(k)); if (k < 1) requestAnimationFrame(step); else sig.classList.add('done'); };
      requestAnimationFrame(step);
    }
  }

  /* Step demos */
  const type = (el, text, done) => {
    if (still) { el.textContent = text; return done(); }
    el.textContent = ''; let i = 0;
    const tick = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 38 + Math.random() * 40); else setTimeout(done, 350); };
    tick();
  };
  const stepIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const s = e.target; stepIO.unobserve(s);
    setTimeout(() => {
      s.classList.add('in');
      if (s.dataset.step === 'ask') { const tx = $('.typed', s); type(tx, tx.dataset.text, () => $('.answer', s).classList.add('show')); }
    }, still ? 0 : 450);
  }), { threshold: .45 });
  $$('.step').forEach(s => {
    if (!still) return stepIO.observe(s);
    s.classList.add('in');
    const prompt = $('.typed', s);
    if (prompt) {
      prompt.textContent = prompt.dataset.text;
      $('.answer', s).classList.add('show');
    }
  });

  /* Film: plays muted while in view; sound toggle */
  const vid = $('.film-in video'), snd = $('.sound');
  const samples = $$('.sample video');
  samples.forEach(sample => sample.addEventListener('play', () => {
    [vid, ...samples].forEach(other => { if (other && other !== sample) other.pause(); });
  }));
  if (vid) {
    if (!still) {
      vid.controls = false;
      snd.hidden = false;
      new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= .5 && samples.every(sample => sample.paused)) vid.play().catch(() => {});
        else vid.pause();
      }, { threshold: .5 }).observe(vid);
    }
    snd.addEventListener('click', () => {
      vid.muted = !vid.muted; snd.setAttribute('aria-pressed', String(!vid.muted));
      if (!vid.muted) { samples.forEach(sample => sample.pause()); vid.currentTime = 0; vid.play().catch(() => {}); }
      const es = doc.lang === 'es'; snd.textContent = vid.muted ? (es ? 'Activar sonido' : 'Sound on') : (es ? 'Silenciar' : 'Mute');
    });
  }

  /* Try it: tabs + ask */
  const tabs = $$('.tabs [role=tab]');
  const show = (panel, replay) => {
    panel.classList.remove('shown');
    if (replay && !still) { void panel.offsetWidth; setTimeout(() => panel.classList.add('shown'), 60); }
    else panel.classList.add('shown');
  };
  const select = (tab, focus) => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
    if (focus) tab.focus();
    show($('#' + tab.getAttribute('aria-controls')), true);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
      e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true);
    });
  });
  $$('.case .ask').forEach(b => b.addEventListener('click', () => show(b.closest('.case'), true)));
  const con = $('.console');
  if (con && still) show($('.case:not([hidden])'), false);
  else if (con) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(() => show($('.case:not([hidden])'), true), still ? 0 : 500); } }, { threshold: .4 }).observe(con);

  /* Booking form composes an email to Ivan */
  const f = $('.book');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(f), es = doc.lang === 'es';
    const body = es
      ? `Hola Ivan,\n\nMe gustaría agendar 15 minutos.\n\nNombre: ${d.get('name')}\nNegocio: ${d.get('business')}\nUna tarea que aún hacemos a mano: ${d.get('task')}\n`
      : `Hi Ivan,\n\nI'd like to book 15 minutes.\n\nName: ${d.get('name')}\nBusiness: ${d.get('business')}\nOne task we still do by hand: ${d.get('task')}\n`;
    location.href = `${f.action}&body=${encodeURIComponent(body)}`;
  });
})();
