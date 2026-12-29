(function () {
  'use strict';

  /**
   * Verified Recruiting Organizations dataset.
   * Sources:
   *  1. Verified Student Placement Records (working student data Excel, 19 companies, 30 placed students)
   *  2. Official KDK Presentation (placementData.js & achievementsData.js recruiting partners)
   * Zero fabricated companies or personal mobile numbers.
   */
  const recruitingCompaniesData = [
    {
      name: 'Hewlettpackard Enterprise',
      monogram: 'HPE',
      category: 'Enterprise IT & Cloud',
      location: 'Pune',
      hiredCount: 1,
      packageInfo: 'Up to ₹7,10,000',
      source: 'Placement Record'
    },
    {
      name: 'Infosys',
      monogram: 'INF',
      category: 'IT Services & Consulting',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: 'Up to ₹6,50,000',
      source: 'Placement Record'
    },
    {
      name: 'Wipro',
      monogram: 'WIP',
      category: 'IT Services & Consulting',
      location: 'Pune',
      hiredCount: 1,
      packageInfo: 'Up to ₹4,50,000',
      source: 'Placement Record'
    },
    {
      name: 'Kinder Soprts LLP',
      monogram: 'KSL',
      category: 'Sports & Recreation',
      location: 'Baner',
      hiredCount: 1,
      packageInfo: 'Up to ₹4,32,000',
      source: 'Placement Record'
    },
    {
      name: 'Intensity',
      monogram: 'INT',
      category: 'Business & Corporate Services',
      location: 'Delhi',
      hiredCount: 1,
      packageInfo: 'Up to ₹4,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Accenture',
      monogram: 'ACC',
      category: 'IT Services & Consulting',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: 'Up to ₹3,80,000',
      source: 'Placement Record'
    },
    {
      name: 'Steel authority of India BSO',
      monogram: 'SAIL',
      category: 'Public Sector & Industrial',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: 'Up to ₹3,50,000',
      source: 'Placement Record'
    },
    {
      name: 'Cognizant',
      monogram: 'COG',
      category: 'IT Services & Consulting',
      location: 'Pune',
      hiredCount: 1,
      packageInfo: 'Up to ₹3,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Novation',
      monogram: 'NOV',
      category: 'Business & Corporate Services',
      location: 'Ahmdabad',
      hiredCount: 1,
      packageInfo: 'Up to ₹3,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Blue Dart',
      monogram: 'BD',
      category: 'Logistics, Aviation & Healthcare',
      location: 'Yawatmal',
      hiredCount: 1,
      packageInfo: 'Up to ₹3,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Brainwarse',
      monogram: 'BW',
      category: 'IT Services & Consulting',
      location: 'Pune',
      hiredCount: 1,
      packageInfo: 'Up to ₹2,50,000',
      source: 'Placement Record'
    },
    {
      name: 'Upgrade',
      monogram: 'UPG',
      category: 'EdTech & Career Platforms',
      location: 'Noida',
      hiredCount: 8,
      packageInfo: '₹2,28,000',
      source: 'Placement Record'
    },
    {
      name: 'Mahendra Integrated Business Solutions',
      monogram: 'MIBS',
      category: 'Business & Corporate Services',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: '₹2,20,000',
      source: 'Placement Record'
    },
    {
      name: 'Hexaware',
      monogram: 'HEX',
      category: 'IT Services & Consulting',
      location: 'Nagpur',
      hiredCount: 4,
      packageInfo: '₹2,00,000',
      source: 'Placement Record'
    },
    {
      name: 'TCS',
      monogram: 'TCS',
      category: 'IT Services & Consulting',
      location: 'Nagpur',
      hiredCount: 2,
      packageInfo: '₹1,68,000 – ₹2,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Indigo',
      monogram: '6E',
      category: 'Logistics, Aviation & Healthcare',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: '₹2,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Tectanise Tecno Create Pvt. Ltd',
      monogram: 'TTC',
      category: 'IT Services & Consulting',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: '₹2,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Edversity',
      monogram: 'EDV',
      category: 'EdTech & Career Platforms',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: '₹2,00,000',
      source: 'Placement Record'
    },
    {
      name: 'Arihant Hospital',
      monogram: 'AH',
      category: 'Logistics, Aviation & Healthcare',
      location: 'Nagpur',
      hiredCount: 1,
      packageInfo: '₹1,50,000',
      source: 'Placement Record'
    },
    {
      name: 'HCL Technologies',
      monogram: 'HCL',
      category: 'IT Services & Consulting',
      location: 'Pan-India Drives',
      hiredCount: 0,
      packageInfo: 'Recruiting Partner',
      source: 'Campus Partner'
    },
    {
      name: 'Tech Mahindra',
      monogram: 'TM',
      category: 'IT Services & Consulting',
      location: 'Pan-India Drives',
      hiredCount: 0,
      packageInfo: 'Recruiting Partner',
      source: 'Campus Partner'
    },
    {
      name: 'Capgemini',
      monogram: 'CAP',
      category: 'IT Services & Consulting',
      location: 'Pan-India Drives',
      hiredCount: 0,
      packageInfo: 'Recruiting Partner',
      source: 'Campus Partner'
    },
    {
      name: 'IBM',
      monogram: 'IBM',
      category: 'Enterprise IT & Cloud',
      location: 'Pan-India Drives',
      hiredCount: 0,
      packageInfo: 'Recruiting Partner',
      source: 'Campus Partner'
    },
    {
      name: 'Oracle',
      monogram: 'ORA',
      category: 'Enterprise IT & Cloud',
      location: 'Pan-India Drives',
      hiredCount: 0,
      packageInfo: 'Recruiting Partner',
      source: 'Campus Partner'
    },
    {
      name: 'Persistent',
      monogram: 'PER',
      category: 'IT Services & Consulting',
      location: 'Nagpur & Pune',
      hiredCount: 0,
      packageInfo: 'Recruiting Partner',
      source: 'Campus Partner'
    },
    {
      name: 'KPIT Technologies',
      monogram: 'KPIT',
      category: 'Enterprise IT & Cloud',
      location: 'Pune',
      hiredCount: 0,
      packageInfo: 'Recruiting Partner',
      source: 'Campus Partner'
    }
  ];

  const INR = new Intl.NumberFormat('en-IN');

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPypCounter(target, mode, suffix) {
    if (mode === 'currency') {
      return '\u20B9' + INR.format(Math.round(target)) + (suffix || '');
    }
    return INR.format(Math.round(target)) + (suffix || '');
  }

  function animateCounter(el) {
    if (!el || el.dataset.pypDone === 'true') return;
    el.dataset.pypDone = 'true';

    const target = Number(el.dataset.pypTarget || 0);
    const mode = el.dataset.pypMode || 'number';
    const suffix = el.dataset.pypSuffix || '';
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      el.textContent = formatPypCounter(target, mode, suffix);
      return;
    }

    const duration = 1300;
    const start = performance.now();
    el.textContent = formatPypCounter(0, mode, suffix);

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatPypCounter(target * eased, mode, suffix);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = formatPypCounter(target, mode, suffix);
      }
    }

    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------------------
     1. Previous Year Placements (#previousYearPlacements)
     -------------------------------------------------------------------------- */
  function initPreviousYearPlacements() {
    const root = document.getElementById('previousYearPlacements');
    if (!root) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = Array.from(root.querySelectorAll('.kdk-hub-header, .kdk-pyp-stat-card, .kdk-pyp-highlight-item'));

    function activateElement(el) {
      el.classList.add('is-visible');
      el.querySelectorAll('[data-pyp-target]').forEach(animateCounter);
    }

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach(activateElement);
      return;
    }

    const obs = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          activateElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });

    revealEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        activateElement(el);
      } else {
        obs.observe(el);
      }
    });

    let scrollScheduled = false;
    window.addEventListener('scroll', function () {
      if (scrollScheduled) return;
      scrollScheduled = true;
      requestAnimationFrame(function () {
        scrollScheduled = false;
        revealEls.forEach(function (el) {
          if (!el.classList.contains('is-visible')) {
            if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
              activateElement(el);
            }
          }
        });
      });
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     2. Recruiting Companies Showcase (#recruitingCompanies)
     -------------------------------------------------------------------------- */
  function initRecruitingCompanies() {
    const root = document.getElementById('recruitingCompanies');
    if (!root) return;

    const headerEl = root.querySelector('.kdk-hub-header');
    const gridEl = root.querySelector('#kdkRcGrid');
    if (!gridEl) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pinSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
    const usersSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>';

    const frag = document.createDocumentFragment();
    recruitingCompaniesData.forEach(function (comp, idx) {
      const card = document.createElement('article');
      card.className = 'kdk-rc-card';
      card.style.setProperty('--rc-delay', Math.min((idx % 8) * 45, 320) + 'ms');

      const isRecord = comp.source === 'Placement Record';
      const hireText = comp.hiredCount > 0
        ? comp.hiredCount + (comp.hiredCount === 1 ? ' Student Placed' : ' Students Placed') + ' (' + comp.packageInfo + ')'
        : 'Verified Campus Recruiting Partner';

      card.innerHTML =
        '<div class="kdk-rc-card-top">' +
          '<div class="kdk-rc-monogram" aria-hidden="true">' + escapeHtml(comp.monogram) + '</div>' +
          '<span class="kdk-rc-source-badge' + (isRecord ? '' : ' is-partner') + '">' + escapeHtml(comp.source) + '</span>' +
        '</div>' +
        '<h4 class="kdk-rc-name">' + escapeHtml(comp.name) + '</h4>' +
        '<div class="kdk-rc-category">' + escapeHtml(comp.category) + '</div>' +
        '<div class="kdk-rc-meta">' +
          '<div class="kdk-rc-meta-row">' + pinSvg + '<span>' + escapeHtml(comp.location) + '</span></div>' +
         // '<div class="kdk-rc-meta-row">' + usersSvg + '<span class="' + (comp.hiredCount > 0 ? 'kdk-rc-hired-pill' : '') + '">' + escapeHtml(hireText) + '</span></div>' +
        '</div>';

      frag.appendChild(card);
    });

    gridEl.innerHTML = '';
    gridEl.appendChild(frag);

    const cards = Array.from(gridEl.querySelectorAll('.kdk-rc-card'));

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      if (headerEl) headerEl.classList.add('is-visible');
      cards.forEach(function (card) { card.classList.add('is-visible'); });
      return;
    }

    if (headerEl) {
      const hObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            headerEl.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      hObs.observe(headerEl);
    }

    const cardObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    cards.forEach(function (card) {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        card.classList.add('is-visible');
      } else {
        cardObs.observe(card);
      }
    });

    let scrollScheduled = false;
    window.addEventListener('scroll', function () {
      if (scrollScheduled) return;
      scrollScheduled = true;
      requestAnimationFrame(function () {
        scrollScheduled = false;
        if (headerEl && !headerEl.classList.contains('is-visible') && headerEl.getBoundingClientRect().top < window.innerHeight * 0.96) {
          headerEl.classList.add('is-visible');
        }
        gridEl.querySelectorAll('.kdk-rc-card:not(.is-visible)').forEach(function (card) {
          if (card.getBoundingClientRect().top < window.innerHeight * 0.96) {
            card.classList.add('is-visible');
          }
        });
      });
    }, { passive: true });
  }

  function initAll() {
    initPreviousYearPlacements();
    initRecruitingCompanies();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
