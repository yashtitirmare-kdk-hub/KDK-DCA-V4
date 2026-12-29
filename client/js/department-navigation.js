/* ==========================================================
   DEPARTMENT SHOWCASE NAVIGATION
   - Hover + click + touch dropdown interactions
   - Keyboard accessibility (ArrowDown, Enter, Space, Escape)
   - Outside-click closing & smooth scroll + active tracking
   ========================================================== */

(() => {
  'use strict';

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initDepartmentNavigation() {
    const dropdown = document.getElementById('kdkNavShowcase');
    const trigger = document.getElementById('kdkShowcaseTrigger');
    const menu = document.getElementById('kdkShowcaseMenu');
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.getElementById('menuToggle');

    if (!dropdown || !trigger || !menu) return;

    const menuItems = Array.from(menu.querySelectorAll('a[href^="#"]'));

    const setActiveItem = (activeLink) => {
      menuItems.forEach((link) => link.classList.remove('is-active'));
      if (activeLink) {
        activeLink.classList.add('is-active');
        trigger.classList.add('has-active');
      } else {
        trigger.classList.remove('has-active');
      }
    };

    const openDropdown = () => {
      document.querySelectorAll('.dropdown-menu.show').forEach((other) => {
        if (other !== menu) {
          other.classList.remove('show');
          if (other.parentElement) other.parentElement.classList.remove('open');
        }
      });
      dropdown.classList.add('is-open');
      menu.classList.add('show');
      trigger.setAttribute('aria-expanded', 'true');
    };

    const closeDropdown = () => {
      dropdown.classList.remove('is-open');
      menu.classList.remove('show');
      trigger.setAttribute('aria-expanded', 'false');
    };

    const toggleDropdown = () => {
      if (dropdown.classList.contains('is-open')) {
        closeDropdown();
      } else {
        openDropdown();
      }
    };

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleDropdown();
    });

    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openDropdown();
        if (menuItems[0]) menuItems[0].focus();
      } else if (event.key === 'Escape') {
        closeDropdown();
      }
    });

    menu.addEventListener('keydown', (event) => {
      const idx = menuItems.indexOf(document.activeElement);
      if (event.key === 'Escape') {
        closeDropdown();
        trigger.focus();
      } else if (event.key === 'ArrowDown' && idx >= 0) {
        event.preventDefault();
        menuItems[(idx + 1) % menuItems.length].focus();
      } else if (event.key === 'ArrowUp' && idx >= 0) {
        event.preventDefault();
        menuItems[(idx - 1 + menuItems.length) % menuItems.length].focus();
      }
    });

    menuItems.forEach((item) => {
      item.addEventListener('click', (event) => {
        const href = item.getAttribute('href') || '';
        const targetId = href.startsWith('#') ? href.slice(1) : '';
        const targetEl = targetId ? document.getElementById(targetId) : null;

        closeDropdown();

        if (navLinks && navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          if (menuToggle) {
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
          }
        }

        if (targetEl) {
          event.preventDefault();
          targetEl.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          if (window.history && window.history.pushState) {
            window.history.pushState(null, '', href);
          } else {
            window.location.hash = href;
          }
          setActiveItem(item);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && dropdown.classList.contains('is-open')) {
        closeDropdown();
        trigger.focus();
      }
    });

    if ('IntersectionObserver' in window) {
      const sectionToLink = new Map();
      menuItems.forEach((link) => {
        const id = (link.getAttribute('href') || '').slice(1);
        const sec = id ? document.getElementById(id) : null;
        if (sec) sectionToLink.set(sec, link);
      });

      if (sectionToLink.size) {
        const activeObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveItem(sectionToLink.get(entry.target));
              }
            });
          },
          { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
        );

        sectionToLink.forEach((_, sec) => activeObserver.observe(sec));
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDepartmentNavigation);
  } else {
    initDepartmentNavigation();
  }
})();
