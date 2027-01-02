/* ==========================================================================
   KDK COLLEGE — INTERACTIVE FACULTY ORGANIZATIONAL TREE
   Renders:
     - Level 1: Principal
     - Level 2: Vice Principal
     - Level 3: MCA HOD
     - Level 4: 14 MCA Faculty organized in Left, Center, Right staggered
       organizational branches with progressive animated SVG tree lines.
   ========================================================================== */

(function () {
  'use strict';

  const leadershipHierarchy = {
    principal: {
      name: 'Dr. Valsson P. Varghese',
      designation: 'Principal',
      institution: 'K.D.K. College of Engineering, Nagpur',
      initials: 'VV',
      photo: 'assets/faculty/Dr_ValssonV.jpeg'
    },
    vicePrincipal: {
      name: 'Dr. Avinash M. Badar',
      designation: 'Vice Principal',
      institution: 'K.D.K. College of Engineering, Nagpur',
      initials: 'AB',
      photo: 'assets/faculty/Dr_Avinash_Badar.jpg'
    },
    hod: {
      name: 'Dr. Anup Bhange',
      designation: 'Head of Department',
      department: 'Department of Computer Applications',
      qualification: 'Ph.D. | M.Tech | M.B.A',
      // subject: 'Research Methodology & Cloud Computing',
      initials: 'AB',
      photo: 'assets/faculty/Anup.jpeg'
    }
  };

  // All 14 verified MCA Faculty members organized cleanly across Left, Center, Right tree branches
  const facultyBranches = [
    {
      id: 'left',
      label: 'Systems & Core Track',
      members: [
        {
          name: 'Prof. Minal Solanki',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Data Mining',
          initials: 'MS',
          photo: 'assets/faculty/Minal_s.jpeg',
          twigX: 34,
          twigY: 0
        },
        {
          name: 'Prof. Saumya P. Dakhole',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'ADBMS',
          initials: 'SD',
          photo: 'assets/faculty/Saumya.png',
          twigX: 82,
          twigY: 22
        },
        {
          name: 'Prof. Rahul Lilhare',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Software Testing, Android, Java & OOP',
          initials: 'RL',
          photo: 'assets/faculty/Rahul.jpg',
          twigX: 40,
          twigY: 20
        },
        {
          name: 'Prof. Neha Donadkar',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'DBMS',
          initials: 'SD',
          photo: 'assets/faculty/Neha.jpg',
          twigX: 86,
          twigY: 24
        },
        {
          name: 'Prof. Anand Jugnake',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Software Documentation',
          initials: 'AJ',
          photo: 'assets/faculty/AnandJ.jpg',
          twigX: 46,
          twigY: 20
        },
        ,
        {
          name: 'Prof. Manthan Laxane',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Software Documentation',
          initials: 'ML',
          photo: 'assets/faculty/ManthanL.jpeg',
          twigX: 90,
          twigY: 26
        }
      ]
    },
    {
      id: 'center',
      label: 'Software & Applied Track',
      members: [
        {
          name: 'Prof. Ashwini Wakodikar',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA, Ph.D (Pursuing)',
          // subject: 'Web Technologies',
          initials: 'AW',
          photo: 'assets/faculty/Ashwini.jpg',
          twigX: 74,
          twigY: 0
        },
        {
          name: 'Prof. Niraj Telrandhe',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'BE, M.Tech',
          // subject: 'Environmental Science',
          initials: 'NT',
          photo: 'assets/faculty/NirajT.jpeg',
          twigX: 34,
          twigY: 26
        },
        {
          name: 'Prof. Divya V. Kawale',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Software Engineering',
          initials: 'DK',
          photo: 'assets/faculty/Divya.png',
          twigX: 82,
          twigY: 22
        },
        {
          name: 'Prof. Gaurav Kapse',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'PHP',
          initials: 'GK',
          photo: 'assets/faculty/Gaurav.png',
          twigX: 42,
          twigY: 24
        },
        {
          name: 'Prof. Yash Titirmare',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'PHP',
          initials: 'YT',
          photo: 'assets/faculty/YashT.jpg',
          twigX: 90,
          twigY: 22
        },
        ,
        {
          name: 'Prof. Tushar Raghorte',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'PHP',
          initials: 'TR',
          photo: 'assets/faculty/TusharR.jpg',
          twigX: 50,
          twigY: 22
        }
      ]
    },
    {
      id: 'right',
      label: 'Networks & Platforms Track',
      members: [
        {
          name: 'Prof. Leena Raut',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Data Structure',
          initials: 'LR',
          photo: 'assets/faculty/Leena.jpeg',
          twigX: 38,
          twigY: 0
        },
        {
          name: 'Prof. Alisha U. Borkar',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Indian Constitution',
          initials: 'AB',
          photo: 'assets/faculty/Alisha_b.jpeg',
          twigX: 84,
          twigY: 22
        },
        {
          name: 'Prof. Harsha Urkudkar',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Computer Networks',
          initials: 'HU',
          photo: 'assets/faculty/HarshaU.jpeg',
          twigX: 42,
          twigY: 20
        },
        {
          name: 'Prof. Aishwarya Jadhav',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Software Testing, Android, Java & OOP',
          initials: 'AJ',
          photo: 'assets/faculty/AishwaryaJ.jpeg',
          twigX: 80,
          twigY: 24
        },
        {
          name: 'Prof. Komal Ashtankar',
          designation: 'Assistant Professor',
          department: 'Dept. of Computer Applications',
          qualification: 'MCA',
          // subject: 'Web Technologies',
          initials: 'KA',
          photo: 'assets/faculty/KomalA.jpeg',
          twigX: 36,
          twigY: 20
        }
      ]
    }
  ];

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createAvatarHtml(person) {
    if (person.photo) {
      return (
        '<div class="faculty-avatar-wrap">' +
          '<div class="faculty-avatar-inner">' +
            '<img class="faculty-photo" src="' + escapeHtml(person.photo) + '" alt="' + escapeHtml(person.name) + ' - ' + escapeHtml(person.designation) + '" loading="lazy">' +
          '</div>' +
        '</div>'
      );
    }
    return (
      '<div class="faculty-avatar-wrap">' +
        '<div class="faculty-avatar-inner">' +
          '<div class="faculty-initials" aria-label="' + escapeHtml(person.name) + '">' + escapeHtml(person.initials) + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function attachPhotoFallback(imgEl, initials, name) {
    if (!imgEl) return;
    imgEl.addEventListener('error', function () {
      const inner = imgEl.parentElement;
      if (!inner) return;
      const fallback = document.createElement('div');
      fallback.className = 'faculty-initials';
      fallback.setAttribute('aria-label', name);
      fallback.textContent = initials;
      inner.innerHTML = '';
      inner.appendChild(fallback);
    });
  }

  function attachCardTilt(card, allowTilt) {
    if (!allowTilt || !card) return;
    let rafId = null;

    card.addEventListener('mousemove', function (e) {
      if (!card.classList.contains('is-visible')) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 6;
      const rotateX = (0.5 - y) * 6;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(function () {
        card.style.transition = 'box-shadow 0.25s ease, border-color 0.25s ease';
        card.style.transform = 'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-5px)';
      });
    });

    card.addEventListener('mouseleave', function () {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transition = '';
      card.style.transform = '';
    });
  }

  function createProfileCard(person, variantClass, delayMs, allowTilt) {
    const card = document.createElement('article');
    card.className = 'faculty-profile-card' + (variantClass ? ' ' + variantClass : '');
    card.style.setProperty('--node-delay', delayMs + 'ms');

    const deptLine = person.institution
      ? '<div class="faculty-dept">' + escapeHtml(person.institution) + '</div>'
      : '<div class="faculty-dept">' + escapeHtml(person.department) + '</div>';

    // const qualLine = person.qualification
    //   ? '<div class="faculty-meta-line">' + escapeHtml(person.qualification) + '</div>'
    //   : '';

    const subjectLine = person.subject
      ? '<div class="faculty-subject" title="' + escapeHtml(person.subject) + '">' + escapeHtml(person.subject) + '</div>'
      : '';

    card.innerHTML =
      createAvatarHtml(person) +
      '<span class="faculty-role-badge">' + escapeHtml(person.designation) + '</span>' +
      '<h4 class="faculty-name">' + escapeHtml(person.name) + '</h4>' +
      deptLine +
     // qualLine +
      subjectLine;

    attachPhotoFallback(card.querySelector('.faculty-photo'), person.initials, person.name);
    attachCardTilt(card, allowTilt);
    return card;
  }

  function initFacultySection() {
    const section = document.getElementById('faculty');
    if (!section) return;

    const headerEl = section.querySelector('.faculty-header');
    const principalSlot = section.querySelector('#facultyPrincipalNode');
    const vpSlot = section.querySelector('#facultyVicePrincipalNode');
    const deptBanner = section.querySelector('#facultyDeptNode');
    const hodSlot = section.querySelector('#facultyHodNode');
    const branchStage = section.querySelector('#facultyBranchStage');
    const branchSvg = section.querySelector('#facultyBranchesSvg');
    const branchesMount = section.querySelector('#facultyNodesGrid');
    const connectors = Array.from(section.querySelectorAll('.faculty-connector'));

    if (!principalSlot || !vpSlot || !hodSlot || !branchesMount) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const allowTilt = !reduceMotion && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. Render Executive & HOD Nodes
    principalSlot.innerHTML = '';
    principalSlot.appendChild(createProfileCard(leadershipHierarchy.principal, 'faculty-profile-card--executive', 0, allowTilt));

    vpSlot.innerHTML = '';
    vpSlot.appendChild(createProfileCard(leadershipHierarchy.vicePrincipal, 'faculty-profile-card--executive', 300, allowTilt));

    hodSlot.innerHTML = '';
    hodSlot.appendChild(createProfileCard(leadershipHierarchy.hod, 'faculty-profile-card--hod', 640, allowTilt));

    // 2. Render Left, Center, Right Staggered Organizational Branches
    branchesMount.className = 'faculty-branches-columns';
    branchesMount.innerHTML = '';

    let memberSerial = 0;
    facultyBranches.forEach(function (branch) {
      const col = document.createElement('div');
      col.className = 'faculty-branch-col faculty-branch-col--' + branch.id;

      const labelEl = document.createElement('div');
      labelEl.className = 'faculty-branch-label';
      labelEl.textContent = branch.label;
      col.appendChild(labelEl);

      const subWrap = branch.id === 'center' ? document.createElement('div') : col;
      if (branch.id === 'center') {
        subWrap.className = 'faculty-branch-nodes-sub';
        col.appendChild(subWrap);
      }

      branch.members.forEach(function (member) {
        const nodeWrap = document.createElement('div');
        nodeWrap.className = 'faculty-branch-node';
        nodeWrap.style.setProperty('--twig-x', member.twigX + 'px');
        nodeWrap.style.setProperty('--twig-y', member.twigY + 'px');
        const delayMs = 920 + memberSerial * 70;
        memberSerial += 1;
        nodeWrap.appendChild(createProfileCard(member, '', delayMs, allowTilt));
        subWrap.appendChild(nodeWrap);
      });

      branchesMount.appendChild(col);
    });

    // 3. Draw True Staggered Tree SVG Connectors
    let hasRevealed = false;

    function drawTreeBranches() {
      if (!branchStage || !branchSvg) return;
      if (window.innerWidth <= 767) {
        branchSvg.innerHTML = '';
        return;
      }

      const stageRect = branchStage.getBoundingClientRect();
      const stageW = stageRect.width;
      const stageH = stageRect.height;
      if (stageW <= 0 || stageH <= 0) return;

      branchSvg.setAttribute('viewBox', '0 0 ' + stageW.toFixed(1) + ' ' + stageH.toFixed(1));
      const ns = 'http://www.w3.org/2000/svg';
      const svgFrag = document.createDocumentFragment();

      const centerX = stageW / 2;
      const busY = 22;

      function appendPath(d, delayMs) {
        const pathEl = document.createElementNS(ns, 'path');
        pathEl.setAttribute('d', d);
        pathEl.setAttribute('class', 'faculty-branch-path');
        pathEl.style.setProperty('--branch-delay', delayMs + 'ms');
        svgFrag.appendChild(pathEl);
      }

      function appendHub(cx, cy, delayMs, isCardDot) {
        const dot = document.createElementNS(ns, 'circle');
        dot.setAttribute('cx', cx.toFixed(1));
        dot.setAttribute('cy', cy.toFixed(1));
        dot.setAttribute('r', isCardDot ? '4.2' : '4.5');
        dot.setAttribute('class', 'faculty-branch-hub' + (isCardDot ? ' faculty-branch-hub--card' : ''));
        dot.style.setProperty('--hub-delay', delayMs + 'ms');
        svgFrag.appendChild(dot);
      }

      // 3A. Trunk from bottom of HOD into center hub at y = busY
      appendPath('M ' + centerX.toFixed(1) + ' 0 L ' + centerX.toFixed(1) + ' ' + busY, 720);
      appendHub(centerX, busY, 760, false);

      const cols = Array.from(branchesMount.querySelectorAll('.faculty-branch-col'));
      const branchRails = [];

      cols.forEach(function (col, colIdx) {
        const colRect = col.getBoundingClientRect();
        const nodes = Array.from(col.querySelectorAll('.faculty-branch-node'));
        if (!nodes.length) return;

        // Tablet 2-branch special case: center branch sits full width below Left & Right
        const isTabletWrapped = window.innerWidth <= 1023 && col.classList.contains('faculty-branch-col--center');
        if (isTabletWrapped) {
          const topDropY = colRect.top - stageRect.top - 16;
          appendPath('M ' + centerX.toFixed(1) + ' ' + busY + ' L ' + centerX.toFixed(1) + ' ' + topDropY.toFixed(1), 980);
          appendHub(centerX, topDropY, 1020, false);
          nodes.forEach(function (n, idx) {
            const cardRect = n.querySelector('.faculty-profile-card').getBoundingClientRect();
            const nCx = cardRect.left - stageRect.left + cardRect.width / 2;
            const nTop = cardRect.top - stageRect.top;
            appendPath('M ' + centerX.toFixed(1) + ' ' + topDropY.toFixed(1) + ' L ' + nCx.toFixed(1) + ' ' + topDropY.toFixed(1) + ' L ' + nCx.toFixed(1) + ' ' + nTop.toFixed(1), 1040 + idx * 50);
            appendHub(nCx, nTop, 1120 + idx * 50, true);
          });
          return;
        }

        // Rail X sits safely in left gutter inside branch column (never overlapping cards!)
        const railX = colRect.left - stageRect.left + 8;
        branchRails.push(railX);

        let lastNodeMidY = busY;
        nodes.forEach(function (node, nIdx) {
          const cardRect = node.querySelector('.faculty-profile-card').getBoundingClientRect();
          const attachX = cardRect.left - stageRect.left;
          const midY = cardRect.top - stageRect.top + cardRect.height / 2;
          if (midY > lastNodeMidY) lastNodeMidY = midY;

          // Horizontal twig from vertical branch rail to the left edge of the staggered faculty card
          appendPath(
            'M ' + railX.toFixed(1) + ' ' + midY.toFixed(1) + ' L ' + attachX.toFixed(1) + ' ' + midY.toFixed(1),
            880 + colIdx * 100 + nIdx * 65
          );
          appendHub(railX, midY, 880 + colIdx * 100 + nIdx * 65, false);
          appendHub(attachX, midY, 960 + colIdx * 100 + nIdx * 65, true);
        });

        // Vertical sub-trunk descending down this branch from main horizontal busY
        appendPath(
          'M ' + railX.toFixed(1) + ' ' + busY + ' L ' + railX.toFixed(1) + ' ' + lastNodeMidY.toFixed(1),
          820 + colIdx * 90
        );
        appendHub(railX, busY, 820 + colIdx * 90, false);
      });

      // 3B. Horizontal distribution bar connecting Left, Center, Right vertical branch rails
      if (branchRails.length) {
        const minRailX = Math.min(centerX, Math.min.apply(null, branchRails));
        const maxRailX = Math.max(centerX, Math.max.apply(null, branchRails));
        if (maxRailX - minRailX > 2) {
          appendPath('M ' + minRailX.toFixed(1) + ' ' + busY + ' L ' + maxRailX.toFixed(1) + ' ' + busY, 760);
        }
      }

      branchSvg.innerHTML = '';
      branchSvg.appendChild(svgFrag);

      Array.from(branchSvg.querySelectorAll('.faculty-branch-path')).forEach(function (p) {
        const len = Math.ceil(p.getTotalLength() || 100);
        p.style.strokeDasharray = String(len);
        p.style.strokeDashoffset = (reduceMotion || hasRevealed) ? '0' : String(len);
      });
    }

    function triggerTreeAnimation() {
      if (hasRevealed) return;
      hasRevealed = true;

      if (headerEl) headerEl.classList.add('is-visible');
      if (deptBanner) deptBanner.classList.add('is-visible');
      connectors.forEach(function (conn) { conn.classList.add('is-drawn'); });

      section.querySelectorAll('.faculty-profile-card').forEach(function (card) {
        card.classList.add('is-visible');
      });

      if (branchStage) branchStage.classList.add('is-drawn');

      if (branchSvg) {
        requestAnimationFrame(function () {
          branchSvg.querySelectorAll('.faculty-branch-path').forEach(function (p) {
            p.style.strokeDashoffset = '0';
          });
        });
      }
    }

    drawTreeBranches();

    if (typeof ResizeObserver !== 'undefined' && branchStage) {
      const ro = new ResizeObserver(drawTreeBranches);
      ro.observe(branchStage);
    } else {
      window.addEventListener('resize', drawTreeBranches);
    }

    // 4. IntersectionObserver + scroll fallback
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      triggerTreeAnimation();
    } else {
      const treeObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            triggerTreeAnimation();
            obs.disconnect();
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

      treeObserver.observe(section);

      window.addEventListener('scroll', function () {
        if (!hasRevealed) {
          const r = section.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.9 && r.bottom > 0) {
            triggerTreeAnimation();
          }
        }
      }, { passive: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFacultySection);
  } else {
    initFacultySection();
  }
})();
