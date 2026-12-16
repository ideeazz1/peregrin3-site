(() => {
  const group = document.querySelector('.headlines');
  if (!group) return;
  const title = group.querySelector('h1');
  const lines = [...title.children];
  if (lines.length < 2) return;

  const button = group.querySelector('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0, timer, fade, visible = false, playing = !reduced.matches;

  function next() {
    lines[active].hidden = true;
    active = (active + 1) % lines.length;
    lines[active].hidden = false;
    if (!reduced.matches) title.animate({opacity:[0,1]}, 200);
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    fade?.cancel();
    if (!playing || !visible || document.hidden) return;
    // Leave time for the visitor to finish “I wish my software could…”.
    const delay = active === lines.length - 2 ? 6000 : 4400;
    timer = setTimeout(() => {
      if (reduced.matches) return next();
      fade = title.animate({opacity:[1,0]}, 200);
      fade.onfinish = next;
    }, delay);
  }

  function setPlaying(enabled) {
    playing = enabled;
    const label = playing ? button.dataset.pause : button.dataset.play;
    button.setAttribute('aria-label', label);
    button.title = label;
    button.querySelector('path').setAttribute('d', playing ?
      'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z');
    schedule();
  }

  button.onclick = () => setPlaying(!playing);
  reduced.addEventListener('change', () => setPlaying(!reduced.matches));
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .5;
    schedule();
  }, {threshold: .5}).observe(group);
  setPlaying(playing);
  button.hidden = false;
})();
