(() => {
  const carousel = document.getElementById('hero-gif-carousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.hero-slide');
  const dots = carousel.querySelectorAll('.carousel-dot');
  const label = document.getElementById('hero-slide-label');
  const age = document.getElementById('hero-slide-age');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!slides.length || !dots.length) return;

  let current = 0;
  let timerId;

  function show(index) {
    if (index === current) return;
    const nextSlide = slides[index];
    const nextDot = dots[index];
    if (!nextSlide || !nextDot) return;

    slides.forEach((slide) => {
      slide.classList.remove('opacity-100');
      slide.classList.add('opacity-0');
      slide.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((dot) => {
      dot.removeAttribute('data-active');
      dot.removeAttribute('aria-current');
    });

    nextSlide.classList.remove('opacity-0');
    nextSlide.classList.add('opacity-100');
    nextSlide.setAttribute('aria-hidden', 'false');
    nextDot.setAttribute('data-active', '');
    nextDot.setAttribute('aria-current', 'true');

    if (label && nextSlide.dataset.label) label.textContent = nextSlide.dataset.label;
    if (age && nextSlide.dataset.age) age.textContent = nextSlide.dataset.age;

    current = index;
  }

  function next() {
    show((current + 1) % slides.length);
  }

  function startTimer() {
    if (reduceMotion) return;
    stopTimer();
    timerId = window.setInterval(next, 4500);
  }

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = undefined;
    }
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      stopTimer();
      show(Number(dot.dataset.index || 0));
      startTimer();
    });
  });

  carousel.addEventListener('mouseenter', stopTimer);
  carousel.addEventListener('mouseleave', startTimer);

  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? startTimer() : stopTimer()));
    },
    { threshold: 0.3 }
  ).observe(carousel);

  startTimer();
})();
