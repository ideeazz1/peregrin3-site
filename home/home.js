(() => {
  const hero = document.querySelector('.hero');
  const slides = Array.from(hero.querySelectorAll('[data-slide]'));
  const dots = Array.from(hero.querySelectorAll('[data-go]'));
  const pause = hero.querySelector('[data-pause]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !reduced.matches;
  let hovered = false;
  let visible = true;
  let timer;
  const film = hero.querySelector('video');
  const nextQuestion = hero.querySelector('[data-next-question]');

  function syncFilm() {
    if (current !== 0 || reduced.matches) {
      film.pause();
      film.hidden = true;
      if (film.readyState > 0) film.currentTime = 0;
      return;
    }
    if (!playing || !visible || document.hidden) {
      film.pause();
      return;
    }
    if (!film.hasAttribute('src')) film.src = film.dataset.src;
    if (!film.ended) film.play().catch(() => { /* The illustrated poster remains visible. */ });
  }
  film.addEventListener('playing', () => {
    film.hidden = current !== 0 || reduced.matches;
  });
  film.addEventListener('error', () => { film.hidden = true; });

  function schedule() {
    clearTimeout(timer);
    syncFilm();
    if (playing && visible && !hovered && !document.hidden && !reduced.matches) {
      timer = setTimeout(() => show((current + 1) % slides.length, false), 5000);
    }
  }

  function playback(enabled) {
    if (enabled && current === 0 && film.ended) film.currentTime = 0;
    playing = enabled;
    pause.textContent = playing ? 'Ⅱ' : '▶';
    pause.setAttribute('aria-label', playing ? pause.dataset.pauseLabel : pause.dataset.playLabel);
    hero.classList.toggle('hold', !playing);
    schedule();
  }

  function show(index, manual = true) {
    current = index;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    const name = dots[index].getAttribute('aria-label');
    hero.querySelector('[data-count]').textContent = String(index + 1).padStart(2, '0');
    nextQuestion.querySelector('span').textContent = dots[index].dataset.question;
    if (manual) {
      playback(false);
      hero.querySelector('[data-announce]').textContent = (index + 1) + ' / ' + slides.length + ' · ' + name;
    }
    schedule();
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  hero.querySelector('[data-prev]').addEventListener('click', () => show((current + slides.length - 1) % slides.length));
  nextQuestion.addEventListener('click', () => show((current + 1) % slides.length));
  hero.querySelector('[data-next]').addEventListener('click', () => show((current + 1) % slides.length));
  pause.addEventListener('click', () => playback(!playing));
  hero.addEventListener('focusin', e => {
    if (e.target.matches(':focus-visible')) playback(false);
  });
  hero.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovered = true; schedule(); } });
  hero.addEventListener('pointerleave', () => { hovered = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  function motionPreference() {
    pause.hidden = reduced.matches;
    playback(!reduced.matches);
  }
  reduced.addEventListener('change', motionPreference);
  hero.querySelector('.story-controls').hidden = false;
  motionPreference();

  function switchPanels(controlSelector, buttonSelector, panelSelector) {
    const group = document.querySelector(controlSelector);
    const buttons = Array.from(group.querySelectorAll(buttonSelector));
    const panels = document.querySelectorAll(panelSelector);
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      panels.forEach((panel, i) => { panel.hidden = i !== index; });
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
    select(0);
    group.hidden = false;
    return select;
  }
  const selectCase = switchPanels('.case-options', '[data-case]', '[data-case-panel]');
  const casePanels = Array.from(document.querySelectorAll('[data-case-panel]'));
  function selectLinkedCase(hash) {
    const index = casePanels.findIndex(panel => '#' + panel.id === hash);
    if (index >= 0) selectCase(index);
  }
  document.querySelectorAll('a[href^="#case-"]').forEach(link => {
    link.addEventListener('click', () => selectLinkedCase(link.hash));
  });
  function restoreCase() {
    selectLinkedCase(location.hash);
    const target = casePanels.find(panel => '#' + panel.id === location.hash);
    if (target) target.scrollIntoView();
  }
  window.addEventListener('hashchange', restoreCase);
  restoreCase();
  switchPanels('.switch', '[data-compare]', '[data-view]');

  if ('IntersectionObserver' in window) {
    const pillars = document.querySelector('.pillars');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) { visible = entry.isIntersecting; schedule(); }
        if (entry.target === pillars && entry.isIntersecting) {
          pillars.classList.add('in-view');
          observer.unobserve(pillars);
        }
      }
    });
    observer.observe(hero);
    observer.observe(pillars);
  }
})();
