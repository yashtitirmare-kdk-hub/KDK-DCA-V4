/* ==========================================================================
   KDK COLLEGE — FULL-SCREEN STUDENT PROJECT EXHIBITION SLIDESHOW
   Synchronized Demo Dataset (Group Photograph + Demonstration Video + Heading)
   Prepared as modular Vanilla JS so real project media can replace demo entries.
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Temporary demonstration exhibition records (6 slides).
   * Strictly separated from verified MCA student project cards below.
   */
  const projectShowcase = [
    {
      id: 1,
      groupName: 'APEX - TECH INNOVATORS',
      projectTitle: 'ADVANCE PLATFORM FOR EVENT INTELLIGENCE AND EXECUTION',
      groupImage: 'assets/projects/groups/group-01.jpg',
      video: 'assets/projects/videos/project-01.mp4',
      poster: 'assets/projects/posters/project-01.jpg'
    },
    {
      id: 2,
      groupName: 'CODE CRAFTERS',
      projectTitle: 'GREENHOUSE AUTOMATION HUB',
      groupImage: 'assets/projects/groups/group-02.jpg',
      video: 'assets/projects/videos/project-02.mp4',
      poster: 'assets/projects/posters/project-02.jpg'
    },
    {
      id: 3,
      groupName: 'DIGITAL PIONEERS',
      projectTitle: 'Smart Water Quality Monitoring System',
      groupImage: 'assets/projects/groups/group-03.jpg',
      video: 'assets/projects/videos/project-03.mp4',
      poster: 'assets/projects/posters/project-03.jpg'
    },
    {
      id: 4,
      groupName: 'NEXTGEN DEVELOPERS',
      projectTitle: 'AI VOICE ASSISTANT',
      groupImage: 'assets/projects/groups/group-04.jpg',
      video: 'assets/projects/videos/project-04.mp4',
      poster: 'assets/projects/posters/project-04.jpg'
    },
    {
      id: 5,
      groupName: 'VISION TECH',
      projectTitle: 'Vision-Based Automated Waste Sorting',
      groupImage: 'assets/projects/groups/group-05.jpg',
      video: 'assets/projects/videos/project-05.mp4',
      poster: 'assets/projects/posters/project-05.jpg'
    },
    {
      id: 6,
      groupName: 'BYTE BUILDERS',
      projectTitle: 'SMART HOME AUTOMATION SYSTEM',
      groupImage: 'assets/projects/groups/group-06.jpg',
      video: 'assets/projects/videos/project-06.mp4',
      poster: 'assets/projects/posters/project-06.jpg'
    }
  ];

  function padTwo(n) {
    return String(n).padStart(2, '0');
  }

  function initProjectShowcase() {
    const root = document.getElementById('kdkProjectIntro');
    if (!root || !projectShowcase.length) return;

    const groupNameEl = root.querySelector('#kdkPjGroupName');
    const titleEl = root.querySelector('#kdkPjTitle');
    const counterCurrentEl = root.querySelector('#kdkPjCurrent');
    const counterTotalEl = root.querySelector('#kdkPjTotal');
    const photoEl = root.querySelector('#kdkPjPhoto');
    const photoCaptionEl = root.querySelector('#kdkPjPhotoCaption');
    const photoChipEl = root.querySelector('#kdkPjPhotoChip');
    const videoEl = root.querySelector('#kdkPjVideo');
    const videoChipEl = root.querySelector('#kdkPjVideoChip');
    const playBtn = root.querySelector('#kdkPjPlayBtn');
    const loadingEl = root.querySelector('#kdkPjVideoLoading');
    const prevBtn = root.querySelector('#kdkPjPrev');
    const nextBtn = root.querySelector('#kdkPjNext');
    const progressFill = root.querySelector('#kdkPjProgressFill');
    const thumbsWrap = root.querySelector('#kdkPjThumbs');
    const stageEl = root.querySelector('.kdk-pj-stage');

    if (!groupNameEl || !titleEl || !photoEl || !videoEl) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentIndex = 0;
    let switchTimer = null;
    const total = projectShowcase.length;

    if (counterTotalEl) counterTotalEl.textContent = padTwo(total);

    // Build interactive thumbnail selector buttons
    if (thumbsWrap) {
      thumbsWrap.innerHTML = '';
      projectShowcase.forEach(function (item, idx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kdk-pj-thumb' + (idx === 0 ? ' is-active' : '');
        btn.dataset.slideIndex = String(idx);
        btn.setAttribute('aria-label', 'Show Slide ' + padTwo(idx + 1) + ': ' + item.projectTitle);
        btn.innerHTML =
          '<img src="' + item.poster + '" alt="' + item.groupName + ' preview" loading="lazy">' +
          '<span>' + padTwo(idx + 1) + '</span>';
        thumbsWrap.appendChild(btn);
      });
    }

    function stopCurrentVideo() {
      if (!videoEl.paused) {
        videoEl.pause();
      }
      try {
        videoEl.currentTime = 0;
      } catch (e) {
        // Ignore if metadata not loaded yet
      }
      if (playBtn) playBtn.classList.remove('is-hidden');
      if (loadingEl) loadingEl.classList.remove('is-active');
    }

    function preloadAdjacentGroupImage(idx) {
      const nextItem = projectShowcase[(idx + 1) % total];
      if (nextItem && nextItem.groupImage) {
        const pre = new Image();
        pre.src = nextItem.groupImage;
      }
    }

    function applySlideContent(slide, idx) {
      groupNameEl.textContent = slide.groupName;
      titleEl.textContent = slide.projectTitle;

      if (counterCurrentEl) counterCurrentEl.textContent = padTwo(idx + 1);
      if (progressFill) {
        progressFill.style.width = (((idx + 1) / total) * 100).toFixed(2) + '%';
      }

      if (photoCaptionEl) {
        photoCaptionEl.textContent = 'Group: ' + slide.groupName + ' (Demo Team Showcase)';
      }
      if (photoChipEl) {
        photoChipEl.textContent = slide.groupName;
      }
      if (videoChipEl) {
        videoChipEl.textContent = slide.projectTitle;
      }

      photoEl.src = slide.groupImage;
      photoEl.alt = slide.groupName + ' - ' + slide.projectTitle + ' (Demo Group Photo)';

      // Video update: stop previous, update poster & src cleanly without sound autoplay
      stopCurrentVideo();
      videoEl.poster = slide.poster;
      videoEl.src = slide.video;
      videoEl.muted = true;
      videoEl.load();

      if (thumbsWrap) {
        thumbsWrap.querySelectorAll('.kdk-pj-thumb').forEach(function (btn, bIdx) {
          btn.classList.toggle('is-active', bIdx === idx);
        });
      }

      preloadAdjacentGroupImage(idx);
    }

    function goToSlide(targetIdx) {
      const nextIdx = (targetIdx + total) % total;
      if (nextIdx === currentIndex && videoEl.getAttribute('src')) return;

      currentIndex = nextIdx;
      const slide = projectShowcase[currentIndex];

      stopCurrentVideo();

      if (reduceMotion) {
        applySlideContent(slide, currentIndex);
        return;
      }

      if (switchTimer) clearTimeout(switchTimer);
      root.classList.add('is-switching');

      switchTimer = setTimeout(function () {
        applySlideContent(slide, currentIndex);
        requestAnimationFrame(function () {
          root.classList.remove('is-switching');
        });
      }, 170);
    }

    // Play/Pause synchronization
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (videoEl.paused) {
          videoEl.play().catch(function () {});
        } else {
          videoEl.pause();
        }
      });
    }

    videoEl.addEventListener('play', function () {
      if (playBtn) playBtn.classList.add('is-hidden');
      if (loadingEl) loadingEl.classList.remove('is-active');
    });

    videoEl.addEventListener('pause', function () {
      if (playBtn) playBtn.classList.remove('is-hidden');
    });

    videoEl.addEventListener('ended', function () {
      if (playBtn) playBtn.classList.remove('is-hidden');
    });

    videoEl.addEventListener('waiting', function () {
      if (loadingEl && !videoEl.paused) loadingEl.classList.add('is-active');
    });

    videoEl.addEventListener('canplay', function () {
      if (loadingEl) loadingEl.classList.remove('is-active');
    });

    // Previous / Next buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
      });
    }

    // Thumbnail buttons
    if (thumbsWrap) {
      thumbsWrap.addEventListener('click', function (event) {
        const btn = event.target.closest('.kdk-pj-thumb');
        if (!btn) return;
        const idx = Number(btn.dataset.slideIndex);
        if (!Number.isNaN(idx)) goToSlide(idx);
      });
    }

    // Keyboard arrow navigation when focused inside slideshow
    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(currentIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(currentIndex - 1);
      }
    });

    // Touch & trackpad horizontal swipe navigation on mobile & laptop
    let touchStartX = 0;
    let touchStartY = 0;
    let wheelCooldownUntil = 0;
    const swipeSurface = stageEl || root;

    swipeSurface.addEventListener('touchstart', function (e) {
      if (!e.touches || !e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    swipeSurface.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) goToSlide(currentIndex + 1);
        else goToSlide(currentIndex - 1);
      }
    }, { passive: true });

    root.addEventListener('wheel', function (e) {
      // Respond ONLY to intentional horizontal wheel/trackpad swipes; never block vertical page scrolling
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.35 && Math.abs(e.deltaX) > 32) {
        const now = Date.now();
        if (now > wheelCooldownUntil) {
          wheelCooldownUntil = now + 480;
          if (e.deltaX > 0) goToSlide(currentIndex + 1);
          else goToSlide(currentIndex - 1);
        }
      }
    }, { passive: true });

    // Entrance Reveal & Automatic Pause when scrolled completely out of view
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      root.classList.add('is-visible');
    } else {
      const introObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            root.classList.add('is-visible');
          } else if (!videoEl.paused) {
            videoEl.pause();
          }
        });
      }, { threshold: 0.1 });

      introObs.observe(root);

      window.addEventListener('scroll', function () {
        if (!root.classList.contains('is-visible')) {
          const r = root.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.94 && r.bottom > 0) {
            root.classList.add('is-visible');
          }
        }
      }, { passive: true });
    }

    // Initialize Slide 01 synchronously
    applySlideContent(projectShowcase[0], 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectShowcase);
  } else {
    initProjectShowcase();
  }
})();
