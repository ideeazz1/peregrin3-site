(() => {
  const header = document.querySelector('body > header');
  const sections = [...document.querySelectorAll('main > section, body > footer')];
  let pending = false;
  function matchHeader() {
    pending = false;
    const height = header.offsetHeight;
    const section = sections.find(el => el.getBoundingClientRect().bottom > height + 1);
    const tone = window.scrollY <= 1 || section?.tagName === 'FOOTER' ? 'sand' :
      section?.dataset.headerTone || 'mist';
    if (header.dataset.tone !== tone) header.dataset.tone = tone;
  }
  function queueHeader() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(matchHeader);
    }
  }
  function sizeHeader() {
    document.documentElement.style.setProperty('--mast-height', header.offsetHeight + 'px');
    queueHeader();
  }
  sizeHeader();
  if ('ResizeObserver' in window) new ResizeObserver(sizeHeader).observe(header);
  window.addEventListener('resize', sizeHeader);
  window.addEventListener('scroll', queueHeader, {passive:true});
  window.addEventListener('pageshow', queueHeader);
  document.addEventListener('toggle', queueHeader, true);

  const center = document.querySelector('.command-center');
  if (center) {
    const links = [...center.querySelectorAll('[data-pane]')];
    const panels = [...center.querySelectorAll('.cc-panel')];
    const toggle = center.querySelector('.rail-toggle');
    const menu = center.querySelector('#cc-menu');
    const compact = matchMedia('(max-width: 740px)');
    function showMenu(open) {
      toggle.hidden = !compact.matches;
      toggle.setAttribute('aria-expanded', String(open && compact.matches));
      menu.hidden = compact.matches && !open;
    }
    function selectPane(key) {
      if (!center.classList.contains('focused-pane') && key !== 'overview') {
        center.style.setProperty('--overview-height', center.querySelector('.cc-main').offsetHeight + 'px');
      }
      for (const link of links) {
        if (link.dataset.pane === key) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
      for (const panel of panels) panel.hidden = key !== 'overview' && panel.id !== 'demo-' + key;
      center.classList.toggle('focused-pane', key !== 'overview');
      showMenu(false);
    }
    for (const link of links) {
      link.addEventListener('click', event => {
        event.preventDefault();
        selectPane(link.dataset.pane);
        if (compact.matches) toggle.focus({preventScroll:true});
      });
    }
    toggle.addEventListener('click', () => showMenu(menu.hidden));
    compact.addEventListener('change', () => showMenu(false));
    const initialPane = links.find(link => link.hash === location.hash);
    selectPane(initialPane?.dataset.pane || 'overview');
    const confirm = center.querySelector('.confirm-load');
    const pickup = center.querySelector('[data-pickup]');
    const workflow = center.querySelector('.workflow-path');
    const confirmStep = workflow.lastElementChild;
    const pendingLabel = confirmStep.lastChild.textContent;
    confirm.hidden = false;
    confirm.addEventListener('click', () => {
      const booked = workflow.classList.toggle('booked');
      confirm.textContent = booked ? confirm.dataset.reset : confirm.dataset.confirm;
      pickup.textContent = booked ? pickup.dataset.booked : pickup.dataset.pending;
      confirmStep.lastChild.textContent = booked ? confirmStep.dataset.confirmed : pendingLabel;
      center.querySelector('[role=status]').textContent = pickup.textContent;
    });
    const buttons = [...center.querySelectorAll('[data-truck]')];
    const views = [...center.querySelectorAll('[data-truck-view]')];
    const status = center.querySelector('[data-truck-status]');
    center.querySelector('.table-hint').hidden = false;
    for (const button of buttons) {
      button.hidden = false;
      button.previousElementSibling.hidden = true;
      button.addEventListener('click', () => {
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        for (const view of views) view.hidden = view.dataset.truckView !== button.dataset.truck;
        status.textContent = status.dataset.prefix + ' ' + button.textContent;
      });
    }
    if ('IntersectionObserver' in window) {
      const path = center.querySelector('.workflow-path');
      new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        path.classList.add('played');
        observer.disconnect();
      }, {threshold:0.5}).observe(path);
    }
  }
  const film = document.querySelector('.platform-film');
  if (film) {
    const video = film.querySelector('video');
    const control = film.querySelector('button');
    const beats = Array.from(film.querySelectorAll('[data-beat]'));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let wantsPlayback = !reduced.matches;
    let inView = false;

    function caption(index) {
      beats.forEach((beat, i) => { beat.hidden = index !== i; });
    }
    function updateControl() {
      const label = video.ended ? control.dataset.replay :
        video.paused ? control.dataset.play : control.dataset.pause;
      control.setAttribute('aria-label', label);
      control.textContent = video.ended ? '↻' : video.paused ? '▶' : 'Ⅱ';
    }
    function updatePlayback() {
      if (!wantsPlayback || !inView || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
      video.play().catch(() => { updateControl(); });
    }
    video.addEventListener('timeupdate', () => {
      caption(video.currentTime < 1.6 ? 0 : video.currentTime < 3.2 ? 1 : 2);
    });
    video.addEventListener('play', updateControl);
    video.addEventListener('pause', updateControl);
    video.addEventListener('ended', () => {
      wantsPlayback = false;
      caption(2);
      updateControl();
    });
    video.addEventListener('error', () => { control.hidden = true; caption(2); });
    control.addEventListener('click', () => {
      wantsPlayback = video.paused || video.ended;
      if (video.ended) video.currentTime = 0;
      updatePlayback();
    });
    reduced.addEventListener('change', () => {
      wantsPlayback = !reduced.matches;
      updatePlayback();
      if (!wantsPlayback) caption(2);
    });
    document.addEventListener('visibilitychange', updatePlayback);
    control.hidden = false;
    updateControl();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
        updatePlayback();
      }, {threshold: 0.1}).observe(film);
    } else {
      inView = true;
      updatePlayback();
    }
  }

  const switcher = document.querySelector('.switch');
  if (switcher) {
    const buttons = Array.from(switcher.querySelectorAll('button'));
    const views = Array.from(document.querySelectorAll('[data-view]'));
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      views.forEach((view, i) => { view.hidden = i !== index; });
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
    select(0);
    switcher.hidden = false;
  }
  function revealLinkedExample() {
    const target = document.getElementById(location.hash.slice(1));
    const disclosure = target?.closest('.other-spaces');
    if (disclosure && !disclosure.open) {
      disclosure.open = true;
      target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', revealLinkedExample);
  revealLinkedExample();

  // The map and the original disclosure list are two views of one example.
  const map = document.querySelector('.ecosystem');
  if (map) {
    const nodes = [...map.querySelectorAll('[data-node]')];
    const traces = [...map.querySelectorAll('[data-route]')];
    const caption = map.querySelector('.dispatch-example span');
    function highlight(active) {
      nodes.forEach(node => node.setAttribute('aria-pressed', node === active));
      map.classList.toggle('overview', active.dataset.node === 'Memory');
      traces.forEach(path => path.classList.toggle('tracing', active.dataset.node === path.dataset.route));
      if (caption.textContent !== active.dataset.example) caption.textContent = active.dataset.example;
    }
    nodes.forEach(node => {
      const panel = document.getElementById(node.getAttribute('aria-controls'));
      node.addEventListener('click', () => {
        panel.open = true;
        highlight(node);
      });
      panel.addEventListener('toggle', () => {
        if (panel.open) highlight(node);
      });
    });
    map.hidden = false;
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        highlight(nodes.find(n => n.getAttribute('aria-pressed') === 'true'));
        observer.disconnect();
      }, {threshold: .35});
      observer.observe(map);
    }
  }
})();
