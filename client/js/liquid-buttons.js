/* ==========================================================================
   KDK COLLEGE — REUSABLE LIQUID GLOW BUTTON ENGINE
   - Applies appropriate semantic .btn-liquid-* variant classes globally
     (including dynamically generated modals/carousels) without duplicating markup.
   - Tracks pointer coordinates cleanly via a single delegated listener for
     --mouse-x and --mouse-y CSS radial glow.
   ========================================================================== */

(function () {
  'use strict';

  const BUTTON_RULES = [
    // Primary KDK blue filled CTAs
    {
      selector: '.nav-apply, .btn-primary, .admission-pulse, .submit-button, .thankyou-cta, .kdk-faq-bottom > a',
      classes: ['btn-liquid', 'btn-liquid-primary'],
      abs: false
    },
    // Outline / Ghost buttons on dark Hero & surfaces
    {
      selector: '.btn-outline',
      classes: ['btn-liquid', 'btn-liquid-outline'],
      abs: false
    },
    // Secondary light-surface controls (project filters, showcase jump links, back home)
    {
      selector: '.kdk-ext-filter-btn, .kdk-ext-jump-link, .back-home',
      classes: ['btn-liquid', 'btn-liquid-secondary'],
      abs: false
    },
    // Dark glass controls (in-flow buttons: project nav prev/next, thumbnails, hamburger menu toggle)
    {
      selector: '.kdk-pj-btn, .kdk-pj-thumb, .menu-toggle',
      classes: ['btn-liquid', 'btn-liquid-dark'],
      abs: false
    },
    // Dark glass controls already positioned absolute (play button, carousel prev/next, lightbox prev/next)
    {
      selector: '.kdk-pj-play-btn, .kdk-ext-carousel-btn, .kdk-lightbox-nav',
      classes: ['btn-liquid', 'btn-liquid-dark', 'btn-liquid-abs'],
      abs: true
    },
    // Destructive / Close controls already positioned absolute
    {
      selector: '.kdk-lightbox-close',
      classes: ['btn-liquid', 'btn-liquid-danger', 'btn-liquid-abs'],
      abs: true
    }
  ];

  function applyLiquidToElement(el, rule) {
    if (!el || el.dataset.lqReady === '1') return;
    el.dataset.lqReady = '1';
    rule.classes.forEach(function (cls) {
      el.classList.add(cls);
    });
    if (!rule.abs && window.getComputedStyle(el).position === 'absolute') {
      el.classList.add('btn-liquid-abs');
    }
  }

  function enhanceButtonsInSubtree(root) {
    if (!root || !root.querySelectorAll) return;
    BUTTON_RULES.forEach(function (rule) {
      if (root.matches && root.matches(rule.selector)) {
        applyLiquidToElement(root, rule);
      }
      root.querySelectorAll(rule.selector).forEach(function (el) {
        applyLiquidToElement(el, rule);
      });
    });
  }

  function initLiquidButtons() {
    enhanceButtonsInSubtree(document.body);

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Single delegated pointermove listener updating --mouse-x and --mouse-y
    if (!reduceMotion && finePointer) {
      document.addEventListener('pointermove', function (event) {
        const btn = event.target && event.target.closest ? event.target.closest('.btn-liquid') : null;
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const xPct = (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + '%';
        const yPct = (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%';
        btn.style.setProperty('--mouse-x', xPct);
        btn.style.setProperty('--mouse-y', yPct);
      }, { passive: true });
    }

    // Auto-enhance dynamically injected buttons (e.g., lightbox modal created on demand)
    if (typeof MutationObserver !== 'undefined') {
      const mo = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          m.addedNodes.forEach(function (node) {
            if (node && node.nodeType === 1) {
              enhanceButtonsInSubtree(node);
            }
          });
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLiquidButtons);
  } else {
    initLiquidButtons();
  }
})();
