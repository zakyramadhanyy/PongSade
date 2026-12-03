// Pong Sade: navigation, the retracting banner, photo slots, the menu switcher and the one reveal.

// The restaurant's own photographs. Save each file in assets/img and write its path here;
// an empty entry keeps the stand-in. Example: hero: 'assets/img/nasi-tempong-ayam.jpg'
const OWN_PHOTOS = {
  hero: '',     // full-bleed hero, landscape, 2400px or wider: Nasi Tempong Ayam or the Google Sites banner
  tempong: '',  // the bowl beside the recommended dishes, landscape 2:1: Nasi Tempong Ayam from above
  ruang: '',    // the room, wide 21:9: pong sade indoor or outdoor
};

// Photo slots: the restaurant's own file replaces the stand-in without touching the layout.
window.hallmarkSlots = (m) => { for (const [k, v] of Object.entries(m)) { const s = document.querySelector(`[data-slot="${k}"]`); if (!s) continue; const im = new Image(); im.src = typeof v === 'string' ? v : v.src; im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || ''; s.querySelectorAll(':scope > img').forEach((o) => o.remove()); s.prepend(im); } };
document.querySelectorAll('[data-slot] img').forEach((i) => { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', () => i.remove(), { once: true }); });
const ownPhotos = Object.fromEntries(Object.entries(OWN_PHOTOS).filter(([, v]) => v));
if (Object.keys(ownPhotos).length) window.hallmarkSlots(ownPhotos);

// Mobile navigation toggle.
const toggle = document.querySelector('[data-nav-toggle]');
const links = document.getElementById('bar-links');
if (toggle && links) {
  const setOpen = (open) => { toggle.setAttribute('aria-expanded', String(open)); links.classList.toggle('is-open', open); };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); } });
}

// The address banner retracts on the way down and returns on the way up.
const masthead = document.querySelector('[data-masthead]');
if (masthead) {
  let lastY = window.scrollY, ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      masthead.classList.toggle('is-retracted', y > 80 && y > lastY);
      lastY = y; ticking = false;
    });
  }, { passive: true });
}

// Menu switcher: tabs move with the arrow keys; without script every panel shows in order.
document.querySelectorAll('[data-switch]').forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  root.classList.add('is-ready');
  const select = (i, focus) => {
    tabs.forEach((t, j) => { const on = i === j; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; panels[j].hidden = !on; });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i, false));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowLeft' || k === 'Home' || k === 'End') {
        e.preventDefault();
        const n = k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        select(n, true);
      }
    });
  });
  select(0, false);
});

// One reveal: the recommended dishes settle in once.
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
}
