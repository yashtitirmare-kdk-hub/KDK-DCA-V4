/* ==========================================================
   KDK COLLEGE - MOTION DESIGN SYSTEM
   - Unique section-by-section scroll reveal animations
   - Word-by-word heading reveals
   - Interactive 3D card tilt (desktop fine pointers)
   - Gallery click-to-zoom lightbox with keyboard navigation
   - Footer staggered reveal
   ========================================================== */

(() => {
  'use strict';

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isDesktopFinePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ----------------------------------------------------------
     1. WORD-BY-WORD HEADING REVEAL PREP
     ---------------------------------------------------------- */
  function prepareWordReveals() {
    if (prefersReducedMotion) return;

    const headings = document.querySelectorAll(
      '.kdk-ext-header .kdk-ext-title, .section-heading h2, .kdk-faq-heading h2, .thankyou-heading h2'
    );

    headings.forEach((heading) => {
      if (heading.dataset.wordsPrepared === 'true') return;
      heading.dataset.wordsPrepared = 'true';

      let wordIndex = 0;
      const walk = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent;
          if (!text || !text.trim()) return;
          const frag = document.createDocumentFragment();
          const parts = text.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const outer = document.createElement('span');
              outer.className = 'kdk-word-wrap';
              const inner = document.createElement('span');
              inner.className = 'kdk-word-inner';
              inner.style.setProperty('--kdk-word-delay', `${Math.min(wordIndex * 45, 360)}ms`);
              inner.textContent = part;
              outer.appendChild(inner);
              frag.appendChild(outer);
              wordIndex += 1;
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          Array.from(node.childNodes).forEach(walk);
        }
      };

      walk(heading);
    });
  }

  /* ----------------------------------------------------------
     2. VARIED SECTION-BY-SECTION SCROLL REVEAL SYSTEM
     ---------------------------------------------------------- */
  function initScrollReveals() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      return;
    }

    prepareWordReveals();

    const revealTargets = [];

    const register = (selector, effect = 'fade-up', staggerMs = 0) => {
      const nodes = document.querySelectorAll(selector);
      nodes.forEach((el, idx) => {
        if (!el.hasAttribute('data-kdk-reveal')) {
          el.setAttribute('data-kdk-reveal', effect);
          if (staggerMs > 0) {
            const delay = Math.min((idx % 6) * staggerMs, 420);
            el.style.setProperty('--kdk-delay', `${delay}ms`);
          }
          revealTargets.push(el);
        }
      });
    };

    // Existing main website sections (skipping exact GSAP-animated selectors in script.js)
    register('.experience-box', 'scale-in');
    register('.section-heading', 'fade-up');
    register('.stat-card', 'scale-in', 80);
    register('.placement-table-wrap', 'clip-up');
    register('.recruiter', 'scale-in', 45);
    register('.gallery-item', 'clip-up', 65);
    register('.video-card', 'fade-up', 95);
    register('.kdk-faq-heading', 'fade-down');
    register('.kdk-faq-item', 'fade-up', 55);
    register('.kdk-faq-bottom', 'scale-in');
    register('.admission-left', 'fade-left');
    register('.thankyou-heading', 'fade-up');
    register('.contact-card', 'fade-up', 70);
    register('.social-card', 'scale-in', 90);
    register('.thankyou-admission', 'clip-up');

    // Department Showcase sections — varied motion per section
    register('.kdk-ext-header', 'fade-up');

    // Slide 11: Internships
    register('#kdk-internships .kdk-ext-stat-box', 'scale-in', 80);
    register('#kdk-internships .kdk-ext-photo-tile', 'clip-up', 75);
    register('#kdk-internships .kdk-ext-highlight-card', 'fade-right', 70);
    register('#kdk-internships .kdk-ext-process-card', 'fade-up');

    // Slide 12: Student Projects
    register('#kdk-projects .kdk-ext-filter-bar', 'fade-down');
    register('#kdk-projects .kdk-ext-project-card', 'scale-in', 70);

    // Slide 13: Research
    register('#kdk-research .kdk-ext-stat-box', 'scale-in', 80);
    register('#kdk-research .kdk-ext-paper-card', 'fade-left', 85);
    register('#kdk-research .kdk-ext-highlight-card', 'fade-right', 70);
    register('#kdk-research .kdk-ext-process-card', 'fade-up');

    // Slide 14: Events Overview
    register('#kdk-events-overview .kdk-ext-event-gallery-card', 'clip-up', 60);
    register('#kdk-events-overview .kdk-ext-event-cat-card', 'fade-up', 45);

    // Slides 15-27: Alternating motion styles across Event Showcases
    const leftSlideEvents = [
      '#kdk-event-guest-lecture',
      '#kdk-event-industrial-visit',
      '#kdk-event-international-conference',
      '#kdk-event-annual-techfest',
      '#kdk-event-extension-activity',
      '#kdk-event-cet-program',
      '#kdk-event-yaadein',
    ];
    leftSlideEvents.forEach((sel) => {
      register(`${sel} .kdk-ext-event-box`, 'fade-left', 75);
      register(`${sel} .kdk-ext-carousel`, 'fade-right');
    });

    const clipScaleEvents = [
      '#kdk-event-value-added-course',
      '#kdk-event-sports-meet',
      '#kdk-event-coding-bootcamp',
      '#kdk-event-outreach-activity',
      '#kdk-event-crt-program',
      '#kdk-event-media-coverage',
    ];
    clipScaleEvents.forEach((sel) => {
      register(`${sel} .kdk-ext-event-box`, 'fade-up', 75);
      register(`${sel} .kdk-ext-carousel`, 'clip-up');
    });

    // Part 3 Independent Sections: Admission Info & Why Choose Us & Footer
    register('#kdk-admission-info .kdk-ext-adm-card', 'fade-left', 90);
    register('#kdk-admission-info .kdk-ext-step-row', 'fade-right', 60);
    register('#kdk-admission-info .kdk-ext-adm-contact-card', 'scale-in');
    register('#kdk-why-choose-dca .kdk-ext-reason-card', 'scale-in', 70);
    register('.footer-brand', 'fade-left');
    register('.footer-middle', 'fade-right');
    register('.footer-bottom', 'fade-up');

    if (!revealTargets.length) return;

    document.documentElement.classList.add('kdk-anim-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    const revealVisibleOrPassed = () => {
      const currentVh = window.innerHeight || document.documentElement.clientHeight;
      revealTargets.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= currentVh * 0.98) {
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      });
    };

    revealTargets.forEach((el) => observer.observe(el));
    revealVisibleOrPassed();

    let scrollScheduled = false;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollScheduled) return;
        scrollScheduled = true;
        requestAnimationFrame(() => {
          scrollScheduled = false;
          revealVisibleOrPassed();
        });
      },
      { passive: true }
    );
  }

  /* ----------------------------------------------------------
     3. INTERACTIVE 3D CARD TILT (DESKTOP FINE POINTER)
     ---------------------------------------------------------- */
  function initCardTilt() {
    if (prefersReducedMotion || !isDesktopFinePointer) return;

    const tiltCards = document.querySelectorAll(
      '.kdk-ext-project-card, .kdk-ext-reason-card, .social-card'
    );

    tiltCards.forEach((card) => {
      card.classList.add('kdk-tilt-card');
      let rafId = null;

      card.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          const rotY = (px * 7).toFixed(2);
          const rotX = (-py * 7).toFixed(2);
          card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------
     4. GALLERY CLICK-TO-ZOOM LIGHTBOX
     ---------------------------------------------------------- */
  function initGalleryLightbox() {
    const galleryItems = Array.from(document.querySelectorAll('#gallery .gallery-item'));
    if (!galleryItems.length) return;

    const items = galleryItems.map((el) => {
      const img = el.querySelector('img');
      const cap = el.querySelector('.gallery-caption');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') || '' : '',
        caption: cap ? cap.textContent.trim() : '',
      };
    });

    const modal = document.createElement('div');
    modal.className = 'kdk-lightbox';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Photo gallery viewer');
    modal.innerHTML = `
      <div class="kdk-lightbox-dialog">
        <button type="button" class="kdk-lightbox-close" aria-label="Close gallery">✕</button>
        <div class="kdk-lightbox-frame">
          <img src="" alt="">
          <button type="button" class="kdk-lightbox-nav kdk-lightbox-prev" aria-label="Previous photo">‹</button>
          <button type="button" class="kdk-lightbox-nav kdk-lightbox-next" aria-label="Next photo">›</button>
          <div class="kdk-lightbox-caption">
            <strong></strong>
            <span></span>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('.kdk-lightbox-frame img');
    const modalTitle = modal.querySelector('.kdk-lightbox-caption strong');
    const modalCount = modal.querySelector('.kdk-lightbox-caption span');
    const closeBtn = modal.querySelector('.kdk-lightbox-close');
    const prevBtn = modal.querySelector('.kdk-lightbox-prev');
    const nextBtn = modal.querySelector('.kdk-lightbox-next');

    let currentIndex = 0;

    const showAt = (idx) => {
      currentIndex = (idx + items.length) % items.length;
      const item = items[currentIndex];
      modalImg.src = item.src;
      modalImg.alt = item.alt || item.caption;
      modalTitle.textContent = item.caption;
      modalCount.textContent = `${currentIndex + 1} / ${items.length}`;
    };

    const openAt = (idx) => {
      showAt(idx);
      modal.classList.add('is-open');
      closeBtn.focus();
    };

    const closeModal = () => {
      modal.classList.remove('is-open');
    };

    galleryItems.forEach((el, idx) => {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', `View ${items[idx].caption} photo`);
      el.addEventListener('click', () => openAt(idx));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAt(idx);
        }
      });
    });

    closeBtn.addEventListener('click', closeModal);
    prevBtn.addEventListener('click', () => showAt(currentIndex - 1));
    nextBtn.addEventListener('click', () => showAt(currentIndex + 1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') showAt(currentIndex - 1);
      else if (e.key === 'ArrowRight') showAt(currentIndex + 1);
    });
  }

  /* ----------------------------------------------------------
     INIT ON DOM READY
     ---------------------------------------------------------- */
  function init() {
    initScrollReveals();
    initCardTilt();
    initGalleryLightbox();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
