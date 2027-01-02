/* Shows every video in films.json, newest first, in each [data-social-films] block on the page.
   data-skip="id id" leaves out a video the page already features. See README.md. */
(() => {
  const base = new URL('.', document.currentScript.src);
  const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('social-films.css?v=covers1', base) });
  document.head.append(css);
  const es = () => document.documentElement.lang === 'es';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const make = (tag, props = {}, ...kids) => { const el = Object.assign(document.createElement(tag), props); el.append(...kids); return el; };
  const file = (film, ext) => new URL(`${film.id}.${ext}?v=covers1`, base).href;

  // One portfolio for Peregrin3, About and Experience. Each site owns its preview.
  const demos = [
    { name: 'Adair Sánchez', url: 'https://peregrin3.com/adair-sanchez/', image: 'share.jpg',
      en: 'Slackline performances and bookings', es: 'Espectáculos de slackline y reservas' },
    { name: 'Red River Café', url: 'https://peregrin3.com/red-river-cafe/', image: 'assets/share.png',
      en: 'Café menu and hours', es: 'Menú y horario del café' },
    { name: 'Mel’s Treats & Eats', url: 'https://peregrin3.com/mels-treats-and-eats/', image: 'share.jpg',
      en: 'Restaurant menu, ordering and catering', es: 'Menú, pedidos y servicio para eventos' }
  ];
  document.querySelectorAll('[data-site-demos]').forEach(block => {
    const grid = make('div', { className: 'sf-sites' });
    for (const site of demos) {
      const detail = make('span', { textContent: es() ? site.es : site.en });
      Object.assign(detail.dataset, { en: site.en, es: site.es });
      const link = make('a', { href: site.url },
        make('img', { src: new URL(site.image, site.url).href, alt: '', loading: 'lazy', width: 1200, height: 630 }),
        make('strong', { textContent: site.name }), detail);
      grid.append(link);
    }
    block.append(grid);
  });

  // Keep native controls as the fallback. Only the viewer starts a film.
  const inline = document.querySelectorAll('video[data-cover-film]');
  inline.forEach(v => {
    const start = make('button', { type: 'button', className: 'sf-start' });
    start.setAttribute('aria-label', (es() ? 'Ver ' : 'Play ') + v.getAttribute('aria-label'));
    v.after(start);
    v.controls = false;
    const reset = () => {
      const focus = document.activeElement === v;
      v.controls = false;
      v.load();
      start.hidden = false;
      if (focus) start.focus({ preventScroll: true });
    };
    start.onclick = () => {
      v.controls = true;
      start.hidden = true;
      v.focus({ preventScroll: true });
      v.play().catch(() => {
        // Keep native controls usable if the browser declines playback.
        if (v.paused && !v.ended) v.controls = true;
      });
    };
    v.addEventListener('play', () => {
      inline.forEach(other => { if (other !== v) other.pause(); });
      v.controls = true;
      start.hidden = true;
    });
    v.addEventListener('ended', reset);
  });

  let dialog, title, video, note;
  function play(film) {
    if (!dialog) {
      title = make('span');
      video = make('video', { controls: true, playsInline: true });
      note = make('p', { className: 'sf-note' });
      const close = make('button', { type: 'button', className: 'sf-close', textContent: '×' });
      close.onclick = () => dialog.close();
      dialog = make('dialog', { className: 'sf-dialog' }, make('div', { className: 'sf-head' }, title, close), video, note);
      dialog.closeButton = close;
      video.addEventListener('ended', () => dialog.close());
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); });
      document.body.append(dialog);
    }
    if (!dialog.showModal) { location.href = file(film, 'mp4'); return; }
    inline.forEach(v => v.pause());
    title.textContent = film.title;
    note.textContent = film.note || '';
    dialog.setAttribute('aria-label', film.title);
    dialog.closeButton.setAttribute('aria-label', es() ? 'Cerrar video' : 'Close video');
    video.poster = file(film, 'webp');
    video.src = file(film, 'mp4');
    dialog.showModal();
    video.play().catch(() => {});
  }

  function build(block, films) {
    const skip = (block.dataset.skip || '').split(' ');
    const row = make('ul', { className: 'sf-row' });
    films.filter(f => !skip.includes(f.id)).forEach(film => {
      const tile = make('button', { type: 'button', className: 'sf-tile' },
        make('img', { src: file(film, 'webp'), alt: '', loading: 'lazy', width: 720, height: 1280 }));
      tile.setAttribute('aria-label', `${es() ? 'Ver' : 'Play'}: ${film.title}, ${film.seconds} s`);
      tile.onclick = () => play(film);
      row.append(make('li', {}, tile));
    });
    if (!row.children.length) return;
    const arrow = (name, label, d) => {
      const b = make('button', { type: 'button', className: `sf-nav sf-${name}`, hidden: true });
      b.setAttribute('aria-label', label);
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
      b.onclick = () => row.scrollBy({ left: (name === 'prev' ? -.8 : .8) * row.clientWidth, behavior: still.matches ? 'auto' : 'smooth' });
      return b;
    };
    const prev = arrow('prev', es() ? 'Videos anteriores' : 'Previous videos', 'M15 5l-7 7 7 7');
    const next = arrow('next', es() ? 'Más videos' : 'More videos', 'M9 5l7 7-7 7');
    const update = () => {
      prev.hidden = row.scrollLeft < 8;
      next.hidden = row.scrollLeft + row.clientWidth > row.scrollWidth - 8;
    };
    row.addEventListener('scroll', update, { passive: true });
    block.append(make('div', { className: 'sf-stage' }, prev, next, row));
    block.hidden = false;
    new ResizeObserver(update).observe(row);
  }

  fetch(new URL('films.json', base), { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw Error(r.status); return r.json(); })
    .then(films => document.querySelectorAll('[data-social-films]').forEach(b => build(b, films)))
    .catch(() => {}); // the block stays hidden
})();
