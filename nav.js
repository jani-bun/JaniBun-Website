(function () {
  'use strict';

  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const heroWrapper = document.getElementById('heroWrapper');
  const work = document.getElementById('work');
  if (!navbar) return;

  const isMobile = () => window.innerWidth <= 768;
  let lastY = window.scrollY;
  let ticking = false;

  function setGrayscale(enabled) {
    document.body.classList.toggle('grayscale-off', !enabled);
    const toggle = document.querySelector('.grayscale-toggle');
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.classList.toggle('is-on', enabled);
    const checkbox = toggle.querySelector('.checkbox');
    if (checkbox) checkbox.checked = !enabled;
  }

  function initGrayscaleToggle() {
    const navControls = navToggle && navToggle.parentElement;
    if (!navControls || document.querySelector('.grayscale-toggle')) return;

    const defaultGrayscale = !!(document.getElementById('heroWrapper') || document.querySelector('.about-grid'));
    const grayscaleEnabled = defaultGrayscale;
    const toggle = document.createElement('div');
    toggle.className = 'toggle-switch grayscale-toggle';
    toggle.innerHTML = '<label class="switch-label" aria-label="Toggle image grayscale"><input type="checkbox" class="checkbox"><span class="slider"></span></label>';

    navControls.insertBefore(toggle, navToggle);
    setGrayscale(grayscaleEnabled);

    const checkbox = toggle.querySelector('.checkbox');
    checkbox.checked = !grayscaleEnabled;
    checkbox.addEventListener('change', () => {
      const next = !checkbox.checked;
      setGrayscale(next);
    });
  }

  function isBeforeIndexDivider() {
    if (!heroWrapper || !work) return false;
    return work.getBoundingClientRect().top > navbar.offsetHeight;
  }

  function updateNav() {
    const currentY = window.scrollY;
    const delta = currentY - lastY;

    if (
      !isMobile() ||
      currentY < 8 ||
      isBeforeIndexDivider() ||
      (navLinks && navLinks.classList.contains('open'))
    ) {
      navbar.classList.remove('mobile-hidden');
      lastY = currentY;
      ticking = false;
      return;
    }

    if (Math.abs(delta) > 6) {
      navbar.classList.toggle('mobile-hidden', delta > 0);
      lastY = currentY;
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateNav);
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!isMobile()) navbar.classList.remove('mobile-hidden');
    lastY = window.scrollY;
  }, { passive: true });

  initGrayscaleToggle();
})();
