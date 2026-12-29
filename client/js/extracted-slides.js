/* ==========================================================
   DEPARTMENT SHOWCASE INTERACTIONS (FILTERS & CAROUSELS)
   Isolated Vanilla JavaScript module.
   ========================================================== */

(() => {
  'use strict';

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------
     1. STUDENT PROJECTS FILTER
     ---------------------------------------------------------- */
  function initProjectFilters() {
    const filterBar = document.getElementById('kdk-project-filters');
    if (!filterBar) return;

    const buttons = filterBar.querySelectorAll('.kdk-ext-filter-btn');
    const cards = document.querySelectorAll('#kdk-projects .kdk-ext-project-card');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';

        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category') || '';
          const visible = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !visible);
        });
      });
    });
  }

  /* ----------------------------------------------------------
     2. EVENT PHOTO CAROUSELS
     ---------------------------------------------------------- */
  function initCarousels() {
    const carousels = document.querySelectorAll('.kdk-ext-carousel');
    if (!carousels.length) return;

    carousels.forEach((carousel) => {
      const slides = carousel.querySelectorAll('.kdk-ext-carousel-slide');
      const thumbs = carousel.querySelectorAll('.kdk-ext-carousel-thumb');
      const prevBtn = carousel.querySelector('.kdk-ext-carousel-prev');
      const nextBtn = carousel.querySelector('.kdk-ext-carousel-next');
      const counterEl = carousel.querySelector('.kdk-ext-carousel-counter');

      if (!slides.length) return;

      let activeIndex = 0;
      let timerId = null;
      let inView = false;
      let isPaused = false;

      const render = (nextIndex) => {
        activeIndex = (nextIndex + slides.length) % slides.length;

        slides.forEach((slide, i) => {
          const active = i === activeIndex;
          slide.classList.toggle('is-active', active);
          slide.setAttribute('aria-hidden', String(!active));
        });

        thumbs.forEach((thumb, i) => {
          const active = i === activeIndex;
          thumb.classList.toggle('is-active', active);
          thumb.setAttribute('aria-pressed', String(active));
        });

        if (counterEl) {
          counterEl.textContent = `${activeIndex + 1} / ${slides.length}`;
        }
      };

      const stopAuto = () => {
        if (timerId !== null) {
          clearInterval(timerId);
          timerId = null;
        }
      };

      const startAuto = () => {
        if (prefersReducedMotion || slides.length <= 1 || !inView || isPaused) {
          return;
        }
        stopAuto();
        timerId = window.setInterval(() => {
          render(activeIndex + 1);
        }, 3500);
      };

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          render(activeIndex - 1);
          startAuto();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          render(activeIndex + 1);
          startAuto();
        });
      }

      thumbs.forEach((thumb, idx) => {
        thumb.addEventListener('click', () => {
          render(idx);
          startAuto();
        });
      });

      carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          render(activeIndex - 1);
          startAuto();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          render(activeIndex + 1);
          startAuto();
        }
      });

      carousel.addEventListener('mouseenter', () => {
        isPaused = true;
        stopAuto();
      });

      carousel.addEventListener('mouseleave', () => {
        isPaused = false;
        startAuto();
      });

      carousel.addEventListener('focusin', () => {
        isPaused = true;
        stopAuto();
      });

      carousel.addEventListener('focusout', () => {
        isPaused = false;
        startAuto();
      });

      if ('IntersectionObserver' in window) {
        const viewObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              inView = entry.isIntersecting;
              if (inView) {
                startAuto();
              } else {
                stopAuto();
              }
            });
          },
          { threshold: 0.25 }
        );
        viewObserver.observe(carousel);
      } else {
        inView = true;
        startAuto();
      }

      render(0);
    });
  }

  function init() {
    initProjectFilters();
    initCarousels();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
