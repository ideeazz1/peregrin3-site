import { createScene } from './scene.js';
import gmail from './icons/gmail.svg';
import outlook from './icons/outlook.svg';
import drive from './icons/drive.svg';
import airtable from './icons/airtable.svg';
import contacts from './icons/contacts.svg';
const canvas = document.querySelector('.sys canvas'), g = canvas && canvas.getContext && canvas.getContext('2d');
if (g && window.Path2D) {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, logos = {}, makeCanvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const scene = createScene({ Path2D, makeCanvas, logos }), s = scene.state; s.lang = document.documentElement.lang === 'es' ? 'es' : 'en';
  let w = 0, h = 0, ratio = Math.min(devicePixelRatio || 1, 2), seen = false, raf = 0, last = 0, slow = 0, frame = 0, drag = null;
  const fit = () => { const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return; w = W; h = H; canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); };
  // The page turns light as you scroll, so the words take the page's own text color
  const ink = () => { const c = getComputedStyle(canvas).color.match(/[\d.]+/g); if (c && c.length >= 3 && +c[0] + +c[1] + +c[2] > 3) s.ink = c.slice(0, 3).join(','); };
  const paint = () => { if (!w) return; if (frame++ % 8 === 0) ink(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); scene.draw(g, w, h, ratio); };
  // Each logo file, turned into a picture once so every frame stays quick
  for (const [name, svg] of Object.entries({ gmail, outlook, drive, airtable, contacts })) { const img = new Image(); img.onload = () => { const k = 128 / Math.max(img.width, img.height), c = makeCanvas(Math.round(img.width * k), Math.round(img.height * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); logos[name] = c; if (still) paint(); }; img.src = 'data:image/svg+xml,' + encodeURIComponent(svg); }
  const loop = (now) => {
    raf = 0; if (!seen || document.hidden || !w) return;
    const ms = last ? now - last : 16; last = now;
    if (s.shown < 0) { const r = canvas.getBoundingClientRect(); if (innerHeight - r.top > r.height * 0.2) s.shown = s.time; } // start as it comes into view
    scene.step(ms / 1000);
    // Lower the sharpness if a phone can't keep up
    if (ms < 250) { slow = ms > 24 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 40 && ratio > 1.1) { ratio = Math.max(1, ratio * 0.75); slow = 0; fit(); } }
    paint(); raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf && !still) { last = 0; raf = requestAnimationFrame(loop); } };
  if (still) { // motion is off on this device: show one finished picture instead
    s.shown = 0; for (let i = 0; i < 520; i++) scene.step(1 / 60); document.fonts?.ready.then(() => paint());
  }
  fit(); new ResizeObserver(() => { fit(); if (w) paint(); }).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }, { rootMargin: '60px' }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  if (!still) {
    addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; s.tx = (e.clientX / innerWidth) * 2 - 1; s.ty = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
    // Spin the core with a finger or the mouse. Swiping up and down still scrolls the page.
    canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, t: performance.now() }; s.held = true; s.spinV = 0; try { canvas.setPointerCapture(e.pointerId); } catch {} });
    canvas.addEventListener('pointermove', (e) => { if (!drag) return; const now = performance.now(), d = (e.clientX - drag.x) * 0.01; s.spin += d; s.spinV = Math.max(-7, Math.min(7, d / Math.max(0.008, (now - drag.t) / 1000))); drag = { x: e.clientX, t: now }; });
    const end = () => { if (!drag) return; if (performance.now() - drag.t > 90) s.spinV = 0; drag = null; s.held = false; };
    canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  }
}
