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

  function schedule() {
    clearTimeout(timer);
    if (playing && visible && !hovered && !document.hidden && !reduced.matches) {
      timer = setTimeout(() => show((current + 1) % slides.length, false), 11000);
    }
  }

  function playback(enabled) {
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
    hero.querySelector('[data-name]').textContent = name;
    if (manual) {
      playback(false);
      hero.querySelector('[data-announce]').textContent = (index + 1) + ' / ' + slides.length + ' · ' + name;
    }
    schedule();
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  hero.querySelector('[data-prev]').addEventListener('click', () => show((current + slides.length - 1) % slides.length));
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
  }
  switchPanels('.case-options', '[data-case]', '[data-case-panel]');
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
