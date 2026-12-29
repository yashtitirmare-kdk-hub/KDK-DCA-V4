(function () {
  'use strict';

  /**
   * Verified Placement Achievers dataset (30 placed students).
   * Privacy notice: Contains strictly placement details (name, company, location, package, photo).
   */
  const placedStudents = [
    {
      name: 'ANJALI DILIP LAMBAT',
      company: 'Hewlettpackard Enterprise',
      location: 'Pune',
      package: 710000,
      photo: 'assets/placements/students/student-01.jpeg'
    },
    {
      name: 'JANVI AJAYRAO PETKAR',
      company: 'Infosys',
      location: 'Nagpur',
      package: 650000,
      photo: 'assets/placements/students/student-02.jpeg'
    },
    {
      name: 'REWA RAJESH BAWANGADE',
      company: 'Wipro',
      location: 'Pune',
      package: 450000,
      photo: 'assets/placements/students/student-03.jpeg'
    },
    {
      name: 'HARSH NARENDRA BHIDEKAR',
      company: 'Kinder Soprts LLP',
      location: 'Baner',
      package: 432000,
      photo: 'assets/placements/students/student-04.jpg'
    },
    {
      name: 'PRANAY SHANKAR GUNDU',
      company: 'Intensity',
      location: 'Delhi',
      package: 400000,
      photo: 'assets/placements/students/student-05.jpeg'
    },
    {
      name: 'SANIDHI AVINASH GAJBHIYE',
      company: 'Accenture',
      location: 'Nagpur',
      package: 380000,
      photo: 'assets/placements/students/student-06.jpeg'
    },
    {
      name: 'LALIT DHANRAJ LAKADE',
      company: 'Steel authority of India BSO',
      location: 'Nagpur',
      package: 350000,
      photo: 'assets/placements/students/student-07.jpeg'
    },
    {
      name: 'NEHA LEKHRAJ BHOYAR',
      company: 'Novation',
      location: 'Ahmdabad',
      package: 300000,
      photo: 'assets/placements/students/student-08.png'
    },
    {
      name: 'VAISHNAVI VIJAYRAO SALVE',
      company: 'Blue Dart',
      location: 'Yawatmal',
      package: 300000,
      photo: 'assets/placements/students/student-09.jpeg'
    },
    {
      name: 'KHUSHI SUNIL DIWANE',
      company: 'Cognizant',
      location: 'Pune',
      package: 300000,
      photo: 'assets/placements/students/student-10.jpg'
    },
    {
      name: 'ROHIT RAYBHAN PILLEWAN',
      company: 'Brainwarse',
      location: 'Pune',
      package: 250000,
      photo: 'assets/placements/students/student-11.jpeg'
    },
    {
      name: 'SIYA BABUSINGH NAKORIYA',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-12.png'
    },
    {
      name: 'KAJAL DAMODHAR KACHHWAHA',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-13.jpeg'
    },
    {
      name: 'KRUTIKA JAYWANT GADHAVE',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-14.jpeg'
    },
    {
      name: 'Riddhi Prakash Raut',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-15.jpeg'
    },
    {
      name: 'NILESH RAVINDRA BURADKAR',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-16.jpeg'
    },
    {
      name: 'PRACHIKA GANESHRAO DESHMUKH',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-17.jpeg'
    },
    {
      name: 'CHETANA RAKESH SHINGH CHOUDHARY',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-18.jpeg'
    },
    {
      name: 'ANISHA SURESH AWAZE',
      company: 'Upgrade',
      location: 'Noida',
      package: 228000,
      photo: 'assets/placements/students/student-19.jpeg'
    },
    {
      name: 'NIKHIL ASHOK WANDHARE',
      company: 'Mahendra Integrated Business Solutions',
      location: 'Nagpur',
      package: 220000,
      photo: 'assets/placements/students/student-20.jpg'
    },
    {
      name: 'SUYOG GURUDEO SHENDE',
      company: 'Indigo',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-21.jpeg'
    },
    {
      name: 'VAISHNAVI RAJESH SHOBHANE',
      company: 'Tectanise Tecno Create Pvt. Ltd',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-22.jpg'
    },
    {
      name: 'VISHAKHA MUKUNDRAO CHOPADE',
      company: 'Hexaware',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-23.jpeg'
    },
    {
      name: 'RITIKA AJAY SAYRE',
      company: 'Hexaware',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-24.jpeg'
    },
    {
      name: 'HARSH DILIP LAHANE',
      company: 'Hexaware',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-25.jpeg'
    },
    {
      name: 'PRAJAKTA KISHORKUMAR SINGH',
      company: 'Hexaware',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-26.jpeg'
    },
    {
      name: 'RUSHIKESH SANJAY MANDOGADE',
      company: 'Edversity',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-27.jpg'
    },
    {
      name: 'SNEHA SIVARAMAKRUSHNAPRASAD YARLAGADDA',
      company: 'TCS',
      location: 'Nagpur',
      package: 200000,
      photo: 'assets/placements/students/student-28.jpeg'
    },
    {
      name: 'JAYASHREE WASUDEORAO BAWANKULE',
      company: 'TCS',
      location: 'Nagpur',
      package: 168000,
      photo: 'assets/placements/students/student-29.png'
    },
    {
      name: 'SHIWANI REVENDRA AMRUTE',
      company: 'Arihant Hospital',
      location: 'Nagpur',
      package: 150000,
      photo: 'assets/placements/students/student-30.jpeg'
    }
  ];

  const INR_FORMATTER = new Intl.NumberFormat('en-IN');

  function formatINR(value) {
    return '\u20B9' + INR_FORMATTER.format(Math.round(value));
  }

  function getInitials(fullName) {
    const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'ST';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function animateValue(el, target, opts) {
    if (!el || el.dataset.paCountDone === 'true') return;
    el.dataset.paCountDone = 'true';

    const isCurrency = Boolean(opts && opts.currency);
    const duration = (opts && opts.duration) || 1200;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      el.textContent = isCurrency ? formatINR(target) : INR_FORMATTER.format(target);
      return;
    }

    const startTime = performance.now();
    el.textContent = isCurrency ? formatINR(0) : '0';

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = isCurrency ? formatINR(current) : INR_FORMATTER.format(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isCurrency ? formatINR(target) : INR_FORMATTER.format(target);
      }
    }

    requestAnimationFrame(step);
  }

  function initPlacementAchievers() {
    const root = document.getElementById('placementAchievers');
    if (!root) return;

    const headerEl = root.querySelector('.kdk-pa-header');
    const statsGridEl = root.querySelector('#kdkPaStats');
    const gridEl = root.querySelector('#kdkPaGrid');

    if (!statsGridEl || !gridEl) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const allowTilt = !reduceMotion && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. Compute real statistics from dataset
    const totalPlaced = placedStudents.length;
    const companySet = new Set();
    let highestPkg = 0;
    let totalPkgSum = 0;

    placedStudents.forEach(function (student) {
      companySet.add(student.company.trim().toLowerCase());
      if (student.package > highestPkg) highestPkg = student.package;
      totalPkgSum += student.package;
    });

    const averagePkg = totalPlaced > 0 ? Math.round(totalPkgSum / totalPlaced) : 0;

    const statItems = [
      {
        value: totalPlaced,
        currency: false,
        label: 'Total Placed Students',
        icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
      },
      {
        value: companySet.size,
        currency: false,
        label: 'Recruiting Companies',
        icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>'
      },
      {
        value: highestPkg,
        currency: true,
        label: 'Highest Package',
        icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>'
      },
      {
        value: averagePkg,
        currency: true,
        label: 'Average Package',
        icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>'
      }
    ];

    statsGridEl.innerHTML = statItems.map(function (item, index) {
      const initialText = reduceMotion
        ? (item.currency ? formatINR(item.value) : INR_FORMATTER.format(item.value))
        : (item.currency ? '\u20B90' : '0');
      return (
        '<div class="kdk-pa-stat-card" style="transition-delay:' + (index * 80) + 'ms">' +
          '<div class="kdk-pa-stat-icon">' + item.icon + '</div>' +
          '<div class="kdk-pa-stat-meta">' +
            '<strong class="kdk-pa-stat-value" data-pa-stat-target="' + item.value + '" data-pa-currency="' + (item.currency ? '1' : '0') + '">' + initialText + '</strong>' +
            '<span class="kdk-pa-stat-label">' + escapeHtml(item.label) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    // 2. Render all 30 student cards cleanly
    const briefcaseSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>';
    const pinSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

    function attachPhotoFallback(imgEl, studentName) {
      if (!imgEl) return;
      imgEl.addEventListener('error', function () {
        const wrap = imgEl.parentElement;
        if (!wrap) return;
        const fallback = document.createElement('div');
        fallback.className = 'kdk-pa-initials';
        fallback.textContent = getInitials(studentName);
        fallback.setAttribute('aria-label', studentName + ' portrait placeholder');
        wrap.innerHTML = '';
        wrap.appendChild(fallback);
      });
    }

    function attachCardTilt(card) {
      if (!allowTilt) return;
      let rafId = null;

      card.addEventListener('mousemove', function (e) {
        if (!card.classList.contains('is-visible')) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 7.5;
        const rotateX = (0.5 - y) * 7.5;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function () {
          card.style.transition = 'box-shadow 0.25s ease, border-color 0.25s ease';
          card.style.transform = 'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-7px)';
        });
      });

      card.addEventListener('mouseleave', function () {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transition = '';
        card.style.transform = '';
      });
    }

    const frag = document.createDocumentFragment();
    placedStudents.forEach(function (student, idx) {
      const card = document.createElement('article');
      card.className = 'kdk-pa-card';
      const delayMs = Math.min((idx % 8) * 55, 385);
      card.style.setProperty('--pa-delay', delayMs + 'ms');

      const photoHtml = student.photo
        ? '<img class="kdk-pa-photo" src="' + escapeHtml(student.photo) + '" alt="' + escapeHtml(student.name) + ' - Placed at ' + escapeHtml(student.company) + '" loading="lazy">'
        : '<div class="kdk-pa-initials" aria-label="' + escapeHtml(student.name) + ' initials">' + escapeHtml(getInitials(student.name)) + '</div>';

      const initialPkgText = reduceMotion ? formatINR(student.package) : '\u20B90';

      card.innerHTML =
        '<div class="kdk-pa-photo-wrap">' + photoHtml + '</div>' +
        '<div class="kdk-pa-body">' +
          '<h4 class="kdk-pa-name">' + escapeHtml(student.name) + '</h4>' +
          '<div class="kdk-pa-company">' + briefcaseSvg + '<span>' + escapeHtml(student.company) + '</span></div>' +
          '<div class="kdk-pa-location">' + pinSvg + '<span>' + escapeHtml(student.location) + '</span></div>' +
          //'<div class="kdk-pa-package-box">' +
          //  '<span class="kdk-pa-pkg-label">Package</span>' +
          //  '<strong class="kdk-pa-pkg-value" data-pa-pkg-target="' + student.package + '">' + initialPkgText + '</strong>' +
          //'</div>' +
        '</div>';

      attachPhotoFallback(card.querySelector('.kdk-pa-photo'), student.name);
      attachCardTilt(card);
      frag.appendChild(card);
    });

    gridEl.innerHTML = '';
    gridEl.appendChild(frag);

    // 3. Scroll reveal & counter observers
    function revealCard(card) {
      if (!card.classList.contains('is-visible')) {
        card.classList.add('is-visible');
      }
      const pkgEl = card.querySelector('.kdk-pa-pkg-value');
      if (pkgEl && pkgEl.dataset.paCountDone !== 'true') {
        const targetVal = Number(pkgEl.dataset.paPkgTarget || 0);
        animateValue(pkgEl, targetVal, { currency: true, duration: 1050 });
      }
    }

    function revealHeaderAndStats() {
      if (headerEl) headerEl.classList.add('is-visible');
      statsGridEl.querySelectorAll('.kdk-pa-stat-card').forEach(function (card) {
        card.classList.add('is-visible');
        const valEl = card.querySelector('.kdk-pa-stat-value');
        if (valEl) {
          animateValue(valEl, Number(valEl.dataset.paStatTarget || 0), {
            currency: valEl.dataset.paCurrency === '1',
            duration: 1350
          });
        }
      });
    }

    const cards = Array.from(gridEl.querySelectorAll('.kdk-pa-card'));

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      revealHeaderAndStats();
      cards.forEach(revealCard);
      return;
    }

    const topObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealHeaderAndStats();
          obs.disconnect();
        }
      });
    }, { threshold: 0.12 });
    topObserver.observe(headerEl || statsGridEl);

    const cardObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealCard(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    cards.forEach(function (card) {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        revealCard(card);
      } else {
        cardObserver.observe(card);
      }
    });

    let scrollScheduled = false;
    window.addEventListener('scroll', function () {
      if (scrollScheduled) return;
      scrollScheduled = true;
      requestAnimationFrame(function () {
        scrollScheduled = false;
        if (statsGridEl.getBoundingClientRect().top < window.innerHeight * 0.96) {
          revealHeaderAndStats();
        }
        gridEl.querySelectorAll('.kdk-pa-card:not(.is-visible)').forEach(function (card) {
          if (card.getBoundingClientRect().top < window.innerHeight * 0.96) {
            revealCard(card);
          }
        });
      });
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPlacementAchievers);
  } else {
    initPlacementAchievers();
  }
})();
