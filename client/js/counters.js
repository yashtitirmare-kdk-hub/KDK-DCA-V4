/* ==========================================================
   ANIMATED NUMBER COUNTERS (0 -> TARGET)
   Supports integer & decimal values, suffixes (+, %, Seats),
   IntersectionObserver triggering, and reduced-motion safety.
   ========================================================== */

(() => {
  'use strict';

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initCounters() {
    const counters = document.querySelectorAll('[data-kdk-counter]');
    if (!counters.length) return;

    const formatVal = (val, decimals, suffix) => {
      const numStr = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      return `${numStr}${suffix}`;
    };

    const setFinal = (el) => {
      const target = Number(el.getAttribute('data-target') || 0);
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = Number(el.getAttribute('data-decimals') || 0);
      el.textContent = formatVal(target, decimals, suffix);
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach(setFinal);
      return;
    }

    // Initialize every counter at zero before entering the viewport
    counters.forEach((el) => {
      if (el.dataset.counted === 'true') return;
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = Number(el.getAttribute('data-decimals') || 0);
      el.textContent = formatVal(0, decimals, suffix);
    });

    const animateCounter = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = Number(el.getAttribute('data-target') || 0);
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = Number(el.getAttribute('data-decimals') || 0);
      const duration = Number(el.getAttribute('data-duration') || 1600);
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;
        el.textContent = formatVal(current, decimals, suffix);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = formatVal(target, decimals, suffix);
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const checkCounters = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      counters.forEach((el) => {
        if (el.dataset.counted === 'true') return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.96) {
          animateCounter(el);
          observer.unobserve(el);
        }
      });
    };

    counters.forEach((el) => observer.observe(el));
    checkCounters();

    let scrollScheduled = false;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollScheduled) return;
        scrollScheduled = true;
        requestAnimationFrame(() => {
          scrollScheduled = false;
          checkCounters();
        });
      },
      { passive: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCounters);
  } else {
    initCounters();
  }
})();
