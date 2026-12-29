/* ==========================================================================
   KDK COLLEGE — SMART STICKY NAVBAR & INTERSECTIONOBSERVER ACTIVE DETECTION
   Coordinates:
     - Sticky scrolled glass elevation across all viewports
     - Single mutually-exclusive active top-level navbar item
     - Parent + Submenu highlighting for Placements & Department Showcase
     - Reliable <= 1023px hamburger/accordion dropdowns without duplicating clicks
   ========================================================================== */

(function () {
  'use strict';

  function initSmartNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.getElementById('menuToggle');
    if (!navbar || !navLinks) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ----------------------------------------------------------------------
    // 1. Sticky navbar scroll elevation (independent of GSAP hero progress)
    // ----------------------------------------------------------------------
    let scrollTicking = false;
    function syncNavbarScrolled() {
      scrollTicking = false;
      navbar.classList.toggle('scrolled', window.scrollY > 36);
    }

    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(syncNavbarScrolled);
      }
    }, { passive: true });
    syncNavbarScrolled();

    // ----------------------------------------------------------------------
    // 2. Map top-level nav triggers and every tracked section ID
    // ----------------------------------------------------------------------
    const navItems = {
      home: navLinks.querySelector('a[href$="#home"]'),
      about: navLinks.querySelector('.nav-dropdown > a[href$="#about"]'),
      faculty: navLinks.querySelector('a[href="#faculty"]'),
      academics: navLinks.querySelector('.nav-dropdown > a[href$="#courses"]'),
      placements: document.querySelector('#kdkPlacementsNav > .dropdown-trigger'),
      showcase: document.getElementById('kdkShowcaseTrigger'),
      gallery: navLinks.querySelector('.nav-dropdown > a[href$="#gallery"]'),
      contact: navLinks.querySelector('a[href="#contact"]')
    };

    const placementsNav = document.getElementById('kdkPlacementsNav');
    const showcaseNav = document.getElementById('kdkNavShowcase');
    const placementsSubLinks = placementsNav
      ? Array.from(placementsNav.querySelectorAll('.dropdown-menu a[href^="#"]'))
      : [];
    const showcaseSubLinks = showcaseNav
      ? Array.from(showcaseNav.querySelectorAll('.dropdown-menu a[href^="#"]'))
      : [];

    // Ordered section-to-nav mapping (strict page vertical flow)
    const sectionMappings = [
      { id: 'home', key: 'home' },
      { id: 'about', key: 'about' },
      { id: 'why-xyz', key: 'about' },
      { id: 'faculty', key: 'faculty' },
      { id: 'courses', key: 'academics' },
      { id: 'placements', key: 'placements' },
      { id: 'previousYearPlacements', key: 'placements', subHref: '#previousYearPlacements' },
      { id: 'recruitingCompanies', key: 'placements', subHref: '#recruitingCompanies' },
      { id: 'placementAchievers', key: 'placements', subHref: '#placementAchievers' },
      { id: 'campus', key: 'about' },
      { id: 'kdk-internships', key: 'showcase', subHref: '#kdk-internships' },
      { id: 'kdk-projects', key: 'showcase', subHref: '#kdk-projects' },
      { id: 'kdk-research', key: 'showcase', subHref: '#kdk-research' },
      { id: 'kdk-events-overview', key: 'showcase', subHref: '#kdk-events-overview' },
      { id: 'kdk-event-guest-lecture', key: 'showcase', subHref: '#kdk-event-guest-lecture' },
      { id: 'kdk-event-value-added-course', key: 'showcase', subHref: '#kdk-event-value-added-course' },
      { id: 'kdk-event-industrial-visit', key: 'showcase', subHref: '#kdk-event-industrial-visit' },
      { id: 'kdk-event-sports-meet', key: 'showcase', subHref: '#kdk-event-sports-meet' },
      { id: 'kdk-event-international-conference', key: 'showcase', subHref: '#kdk-event-international-conference' },
      { id: 'kdk-event-coding-bootcamp', key: 'showcase', subHref: '#kdk-event-coding-bootcamp' },
      { id: 'kdk-event-annual-techfest', key: 'showcase', subHref: '#kdk-event-annual-techfest' },
      { id: 'kdk-event-outreach-activity', key: 'showcase', subHref: '#kdk-event-outreach-activity' },
      { id: 'kdk-event-extension-activity', key: 'showcase', subHref: '#kdk-event-extension-activity' },
      { id: 'kdk-event-crt-program', key: 'showcase', subHref: '#kdk-event-crt-program' },
      { id: 'kdk-event-cet-program', key: 'showcase', subHref: '#kdk-event-cet-program' },
      { id: 'kdk-event-media-coverage', key: 'showcase', subHref: '#kdk-event-media-coverage' },
      { id: 'kdk-event-yaadein', key: 'showcase', subHref: '#kdk-event-yaadein' },
      { id: 'gallery', key: 'gallery', subHref: '#gallery' },
      { id: 'videos', key: 'gallery', subHref: '#videos' },
      { id: 'faq', key: 'gallery' },
      { id: 'admissions', key: 'contact' },
      { id: 'contact', key: 'contact' },
      { id: 'kdk-admission-info', key: 'contact' },
      { id: 'kdk-why-choose-dca', key: 'contact' },
      { id: 'footer', key: 'contact' }
    ];

    const observedItems = sectionMappings
      .map(function (m) {
        const el = document.getElementById(m.id);
        return el ? { el: el, key: m.key, subHref: m.subHref || null } : null;
      })
      .filter(Boolean);

    const visibleSet = new Set();
    let currentKey = 'home';
    let manualLockUntil = 0;

    function setActiveNav(key, subHref) {
      currentKey = key;

      Object.keys(navItems).forEach(function (k) {
        const el = navItems[k];
        if (!el) return;
        const active = k === key;
        el.classList.toggle('is-nav-active', active);
        if (k === 'showcase') {
          el.classList.toggle('has-active', active);
        }
        if (k === 'placements') {
          el.classList.toggle('has-active', active);
        }
      });

      placementsSubLinks.forEach(function (link) {
        const match = key === 'placements' && subHref && link.getAttribute('href') === subHref;
        link.classList.toggle('is-active', Boolean(match));
      });

      showcaseSubLinks.forEach(function (link) {
        const match = key === 'showcase' && subHref && link.getAttribute('href') === subHref;
        link.classList.toggle('is-active', Boolean(match));
      });
    }

    function resolveBestActiveSection() {
      if (Date.now() < manualLockUntil) return;

      const anchorY = (navbar.offsetHeight || 82) + Math.min(window.innerHeight * 0.28, 220);

      // Prefer most specific intersecting item whose top is at/above the focal line
      let best = null;
      for (let i = 0; i < observedItems.length; i++) {
        const item = observedItems[i];
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= anchorY && rect.bottom > anchorY) {
          // Specificity win: sub-containers inside #placements override #placements itself
          best = item;
        }
      }

      if (!best && visibleSet.size > 0) {
        for (let i = observedItems.length - 1; i >= 0; i--) {
          if (visibleSet.has(observedItems[i])) {
            best = observedItems[i];
            break;
          }
        }
      }

      if (!best) {
        if (window.scrollY < 160) {
          best = observedItems[0];
        } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          best = observedItems[observedItems.length - 1];
        }
      }

      if (best) {
        setActiveNav(best.key, best.subHref);
      }
    }

    if (typeof IntersectionObserver !== 'undefined' && observedItems.length) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          const match = observedItems.find(function (o) { return o.el === entry.target; });
          if (!match) return;
          if (entry.isIntersecting) {
            visibleSet.add(match);
          } else {
            visibleSet.delete(match);
          }
        });
        resolveBestActiveSection();
      }, { rootMargin: '-18% 0px -45% 0px', threshold: 0 });

      observedItems.forEach(function (item) {
        io.observe(item.el);
      });
    }

    // Lightweight scroll listener keeps giant/nested sections strictly accurate while scrolling up/down
    let activeTicking = false;
    window.addEventListener('scroll', function () {
      if (!activeTicking) {
        activeTicking = true;
        requestAnimationFrame(function () {
          activeTicking = false;
          resolveBestActiveSection();
        });
      }
    }, { passive: true });

    // ----------------------------------------------------------------------
    // 3. Smooth link navigation & mobile/tablet drawer (<= 1023px)
    // ----------------------------------------------------------------------
    function closeMobileDrawerAndDropdowns(suppressDesktopDropdown) {
      document.querySelectorAll('.nav-dropdown .dropdown-menu.show').forEach(function (menu) {
        menu.classList.remove('show');
        if (menu.parentElement) {
          menu.parentElement.classList.remove('open', 'is-open');
        }
      });

      if (showcaseNav) {
        const scTrigger = document.getElementById('kdkShowcaseTrigger');
        showcaseNav.classList.remove('is-open');
        if (scTrigger) scTrigger.setAttribute('aria-expanded', 'false');
      }

      if (suppressDesktopDropdown) {
        document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
          dd.classList.add('is-suppressed');
        });
        if (document.activeElement && navbar.contains(document.activeElement)) {
          document.activeElement.blur();
        }
      }

      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        if (menuToggle) {
          menuToggle.textContent = '\u2630';
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      }
    }

    document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
      dd.addEventListener('mouseleave', function () {
        dd.classList.remove('is-suppressed');
      });
      dd.addEventListener('mouseenter', function () {
        dd.classList.remove('is-suppressed');
      });
    });

    // Capture-phase mobile/tablet accordion toggle for ALL .dropdown-trigger & .kdk-showcase-trigger
    document.querySelectorAll('#navLinks .dropdown-trigger, #navLinks .kdk-showcase-trigger').forEach(function (trig) {
      trig.addEventListener('click', function (event) {
        if (window.innerWidth <= 1023) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();

          const parent = trig.parentElement;
          const menu = parent ? parent.querySelector('.dropdown-menu') : null;
          if (!menu) return;

          const willOpen = !menu.classList.contains('show');
          document.querySelectorAll('#navLinks .dropdown-menu.show').forEach(function (other) {
            other.classList.remove('show');
            if (other.parentElement) {
              other.parentElement.classList.remove('open', 'is-open');
            }
            const oTrig = other.parentElement ? other.parentElement.querySelector('[aria-expanded]') : null;
            if (oTrig) oTrig.setAttribute('aria-expanded', 'false');
          });

          if (willOpen) {
            menu.classList.add('show');
            parent.classList.add('open');
            if (parent === showcaseNav) parent.classList.add('is-open');
            if (trig.hasAttribute('aria-expanded')) trig.setAttribute('aria-expanded', 'true');
          }
        }
      }, true);
    });

    // All anchor navigation clicks inside #navLinks (including dropdown items)
    Array.from(navLinks.querySelectorAll('a[href*="#"]')).forEach(function (link) {
      link.addEventListener('click', function (event) {
        const href = link.getAttribute('href') || '';
        const hashIdx = href.indexOf('#');
        if (hashIdx === -1) return;
        const hash = href.slice(hashIdx);
        const targetId = hash.slice(1);
        const targetEl = document.getElementById(targetId);

        if (!targetEl) return;

        // If mobile/tablet drawer accordion trigger was handled above, don't navigate
        if (window.innerWidth <= 1023 && link.classList.contains('dropdown-trigger')) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        closeMobileDrawerAndDropdowns(window.innerWidth > 1023);

        // Determine matching nav group for immediate highlight during smooth scroll
        const mapEntry = observedItems.find(function (o) { return o.el === targetEl; });
        if (mapEntry) {
          manualLockUntil = Date.now() + 800;
          setActiveNav(mapEntry.key, mapEntry.subHref || hash);
        }

        targetEl.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start'
        });

        if (window.history && window.history.pushState) {
          window.history.pushState(null, '', hash);
        } else {
          window.location.hash = hash;
        }
      }, true);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMobileDrawerAndDropdowns(true);
      }
    });

    document.addEventListener('click', function (event) {
      if (!navbar.contains(event.target)) {
        closeMobileDrawerAndDropdowns(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1023 && navLinks.classList.contains('active')) {
        closeMobileDrawerAndDropdowns(false);
      }
    });

    // Expose read-only state helper cleanly for testing/debugging
    window.getKdkActiveNavState = function () {
      return {
        currentKey: currentKey,
        scrolled: navbar.classList.contains('scrolled')
      };
    };

    resolveBestActiveSection();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSmartNavbar);
  } else {
    initSmartNavbar();
  }
})();
