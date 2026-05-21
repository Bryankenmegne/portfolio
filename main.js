/* ============================================================
   Andy Kenmegne — Portfolio
   main.js
   ============================================================ */

/**
 * Inject base64 images from images.js into the DOM.
 * Each <img> with data-img="key" gets its src set from IMGS[key].
 */
function injectImages() {
  if (typeof IMGS === 'undefined') {
    console.warn('images.js not loaded — images will not display.');
    return;
  }
  document.querySelectorAll('img[data-img]').forEach(img => {
    const key = img.dataset.img;
    if (IMGS[key]) {
      img.src = IMGS[key];
    } else {
      console.warn(`Image key "${key}" not found in IMGS.`);
    }
  });
}

/**
 * Reveal elements with class .reveal as they enter the viewport.
 * Staggers siblings slightly for a natural cascade effect.
 */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (i % 3) * 55 + 'ms';
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.07 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  injectImages();
  initReveal();
});
