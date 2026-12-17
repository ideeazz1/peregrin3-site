// Industry pages: reveal on scroll and play the film when it is in view (muted until the visitor turns sound on).
(() => {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
  document.querySelectorAll('.app, .flow').forEach(el => io.observe(el));
  const v = document.querySelector('.sp-film video');
  if (v && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: .6 }).observe(v);
  }
})();
