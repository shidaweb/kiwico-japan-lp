(() => {
  // Scroll-reveal: elements with [data-reveal] fade up when they enter the viewport.
  // Children of [data-reveal-group] get a staggered delay.
  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    group.querySelectorAll(':scope > [data-reveal]').forEach((el, i) => {
      el.style.setProperty('--reveal-i', String(i));
    });
  });

  const targets = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );
  targets.forEach((el) => io.observe(el));

  // Header: add shadow once the page is scrolled.
  const header = document.querySelector('[data-site-header]');
  // Mobile sticky CTA: show after hero, hide while the form is on screen.
  const stickyCta = document.querySelector('[data-sticky-cta]');
  const hero = document.querySelector('[data-hero]');
  const form = document.getElementById('pre-register');
  let heroVisible = true;
  let formVisible = false;

  const updateSticky = () => {
    if (!stickyCta) return;
    const show = !heroVisible && !formVisible;
    stickyCta.toggleAttribute('data-show', show);
    stickyCta.setAttribute('aria-hidden', show ? 'false' : 'true');
    stickyCta.querySelector('a')?.setAttribute('tabindex', show ? '0' : '-1');
  };

  if (hero) {
    new IntersectionObserver(([e]) => {
      heroVisible = e.isIntersecting;
      header?.toggleAttribute('data-scrolled', !heroVisible || window.scrollY > 8);
      updateSticky();
    }, { threshold: 0.15 }).observe(hero);
  }
  if (form) {
    new IntersectionObserver(([e]) => {
      formVisible = e.isIntersecting;
      updateSticky();
    }).observe(form);
  }
  window.addEventListener(
    'scroll',
    () => header?.toggleAttribute('data-scrolled', window.scrollY > 8),
    { passive: true }
  );
})();
