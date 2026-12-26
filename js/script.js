/* =========================================================
   YOUR FIRM — site behaviour
   0. Render all firm-specific content from data/site-config.js
   1. Mobile nav toggle
   2. Reveal-on-scroll for .reveal elements
   3. Hero video — autoplays once on load, freezes on last frame
   4. All other transformation videos — autoplay once when they
      scroll into view, freeze on last frame (none of them loop)
   ========================================================= */

/* ---------- 0. Render config (name, contact, location, team) ---------- */
function renderSiteConfig() {
  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.warn('SITE_CONFIG not found — check that data/site-config.js loads before script.js.');
    return;
  }

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };
  const setHref = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.setAttribute('href', value);
  };
  const setHTML = (id, html) => {
    const el = document.getElementById(id);
    if (el && html !== undefined) el.innerHTML = html;
  };

  // Meta
  if (cfg.meta) {
    if (cfg.meta.title) {
      document.title = cfg.meta.title;
      setText('pageTitle', cfg.meta.title);
    }
    const descEl = document.getElementById('pageDescription');
    if (descEl && cfg.meta.description) descEl.setAttribute('content', cfg.meta.description);
  }

  // Brand / logo
  if (cfg.brand) {
    setText('logoMark', cfg.brand.initials);
    setHTML('logoText', [cfg.brand.nameLine1, cfg.brand.nameLine2].filter(Boolean).join('<br>'));
    setHTML('footerLogoText', [cfg.brand.nameLine1, cfg.brand.nameLine2].filter(Boolean).join('<br>'));
  }

  // Hero
  if (cfg.hero) {
    setText('heroEyebrow', cfg.hero.eyebrow);
    setHTML('heroTitle', [cfg.hero.headingLine1, cfg.hero.headingLine2].filter(Boolean).join('<br>'));
    setText('heroDesc', cfg.hero.description);
  }

  // About / intro strip + footer tagline
  if (cfg.about) {
    setText('introCopy', cfg.about.introParagraph);
    setText('footerTagline', cfg.about.footerTagline);
  }

  // Contact — footer, floating action buttons
  if (cfg.contact) {
    setHref('footerEmailLink', cfg.contact.email ? `mailto:${cfg.contact.email}` : undefined);
    setText('footerEmailLink', cfg.contact.email);
    setHref('footerPhoneLink', cfg.contact.phoneHref);
    setText('footerPhoneLink', cfg.contact.phoneDisplay);
    setText('footerLocation', cfg.contact.locationLine);
    setHref('fabWhatsapp', cfg.contact.whatsappHref);
    setHref('fabInstagram', cfg.contact.instagramHref);
    setHref('fabYoutube', cfg.contact.youtubeHref);
    setHref('fabPhone', cfg.contact.phoneHref);
  }

  // Footer copyright line
  if (cfg.footer && cfg.footer.copyrightName) {
    const year = new Date().getFullYear();
    setText('footerCopyright', `© ${year} ${cfg.footer.copyrightName}.`);
  }

  // Team — build cards from the array so adding/removing people needs
  // no HTML editing at all
  const teamGrid = document.getElementById('teamGrid');
  if (teamGrid && Array.isArray(cfg.team)) {
    teamGrid.innerHTML = '';
    cfg.team.forEach(member => {
      const card = document.createElement('div');
      card.className = 'team-card';
      card.innerHTML = `
        <div class="team-photo"><img src="${member.photo}" alt="${member.name}"></div>
        <h3>${member.name}</h3>
        <p>${member.role}</p>
      `;
      teamGrid.appendChild(card);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 0a. Entrance gate — architectural door reveal ---------- */
  (function initEntranceGate() {
    const gate = document.getElementById('entranceGate');
    if (!gate) return;

    // Skip entirely for users who prefer reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gate.classList.add('is-done');
      return;
    }

    // Lock scrolling while gate is visible
    document.documentElement.classList.add('gate-locked');

    // Short pause (250ms), then trigger the opening animation
    setTimeout(() => {
      gate.classList.add('is-opening');

      // Listen for the left panel animation to end (both panels animate in parallel)
      const leftPanel = gate.querySelector('.entrance-panel--left');
      if (leftPanel) {
        leftPanel.addEventListener('animationend', () => {
          // Remove the gate entirely and restore scrolling
          gate.classList.add('is-done');
          document.documentElement.classList.remove('gate-locked');
        }, { once: true });
      } else {
        // Fallback: remove after animation duration
        setTimeout(() => {
          gate.classList.add('is-done');
          document.documentElement.classList.remove('gate-locked');
        }, 1200);
      }
    }, 250);
  })();

  renderSiteConfig();

  /* ---------- 1. Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open);
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    '.service-row, .portfolio-card, .team-card'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- 3. Hero video: background autoplay ---------- */
  const heroVideos = document.querySelectorAll('.hero-video');
  heroVideos.forEach(vid => {
    vid.muted = true;
    vid.play().catch(() => {});
    vid.addEventListener('error', () => {
      console.warn('Hero video failed to load — showing poster/gradient fallback.');
    });
  });

  /* ---------- 4. Transformation videos: preload early & play once when in view ---------- */
  const transformVideos = document.querySelectorAll('.loop-video');

  const preloadObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const vid = entry.target;
      if (entry.isIntersecting) {
        if (vid.preload !== 'auto') {
          vid.preload = 'auto';
          vid.load();
        }
        preloadObserver.unobserve(vid);
      }
    });
  }, { rootMargin: '500px 0px' });

  const playOnceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const vid = entry.target;
      if (entry.isIntersecting) {
        vid.play().catch(() => {});
        // Only trigger once — after this the video plays through on its
        // own and stops on its last frame (no loop attribute set).
        playOnceObserver.unobserve(vid);
      }
    });
  }, { threshold: 0.25 });

  transformVideos.forEach(vid => {
    preloadObserver.observe(vid);
    playOnceObserver.observe(vid);
  });

  /* ---------- 5. Count-up animation for stats ---------- */
  const statNumbers = document.querySelectorAll('.stat-number');

  const countUp = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = 1500; // 1.5 seconds
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad: f(x) = x * (2 - x)
      const easeProgress = progress * (2 - progress);
      const currentValue = easeProgress * target;

      el.textContent = currentValue.toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    };

    requestAnimationFrame(updateCount);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  statNumbers.forEach(num => statsObserver.observe(num));

  /* ---------- 5.5 Architectural Projects & Dynamic Portfolio Controller ---------- */
  function initProjectsSection() {
    const projectsGrid = document.getElementById('projectsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (!projectsGrid) return;

    const allProjects = window.getSaajvanProjects ? window.getSaajvanProjects() : (window.SAAJVAN_PROJECTS_DATA || []);
    if (!allProjects.length) return;

    let activeSlideshowIntervals = [];

    function clearSlideshowIntervals() {
      activeSlideshowIntervals.forEach(id => clearInterval(id));
      activeSlideshowIntervals = [];
    }

    // Render portfolio project cards
    function renderProjects(filter = 'all') {
      clearSlideshowIntervals();
      projectsGrid.innerHTML = '';

      const filtered = filter === 'all' 
        ? allProjects 
        : allProjects.filter(p => p.category.toLowerCase() === filter.toLowerCase());

      filtered.forEach(project => {
        const card = document.createElement('article');
        card.className = 'project-card';
        card.setAttribute('data-id', project.slug);

        const projectUrl = `project.html?id=${encodeURIComponent(project.slug)}`;

        // Build cover slideshow HTML (uses only cover... files)
        let mediaHtml = '<div class="project-media"><div class="card-slideshow">';
        const coverList = project.covers && project.covers.length > 0 ? project.covers : project.media;

        if (coverList && coverList.length > 0) {
          coverList.forEach((cover, idx) => {
            if (cover.type === 'video') {
              mediaHtml += `<video src="${cover.url}" class="slide-img ${idx === 0 ? 'active' : ''}" muted playsinline loop autoplay preload="metadata"></video>`;
            } else {
              const imgSrc = cover.thumb480 || cover.url;
              const imgSrcset = cover.thumb480 && cover.thumb960
                ? `${cover.thumb480} 480w, ${cover.thumb960} 960w`
                : '';
              const sizesVal = '(max-width: 768px) 94vw, 420px';
              if (idx === 0) {
                // Eagerly prioritize only the front cover image so cards render instantaneously
                const srcsetAttr = imgSrcset ? ` srcset="${imgSrcset}" sizes="${sizesVal}"` : '';
                mediaHtml += `<img src="${imgSrc}"${srcsetAttr} alt="${project.name} cover ${idx + 1}" class="slide-img active" decoding="async" fetchpriority="high">`;
              } else {
                // Defer secondary slideshow images until the slideshow advances
                const dataSrcsetAttr = imgSrcset ? ` data-srcset="${imgSrcset}" data-sizes="${sizesVal}"` : '';
                mediaHtml += `<img data-src="${imgSrc}"${dataSrcsetAttr} alt="${project.name} cover ${idx + 1}" class="slide-img" decoding="async">`;
              }
            }
          });
        } else {
          mediaHtml += `<div style="width:100%;height:100%;background:var(--saaj-cream-alt);"></div>`;
        }
        mediaHtml += '</div></div>';

        card.innerHTML = `
          ${mediaHtml}
          <div class="project-card-overlay">
            <div class="project-cat-badge">${project.category}</div>
            <h3 class="project-card-title">${project.name}</h3>
            <p class="project-card-desc">${project.shortDesc}</p>
          </div>
          <a href="${projectUrl}" class="btn-explore" aria-label="Explore ${project.name}">
            Explore More
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        `;

        // 4-second cycling slideshow if multiple cover items
        if (coverList && coverList.length > 1) {
          const slideItems = card.querySelectorAll('.slide-img');
          let currentSlide = 0;

          const hydrateSlide = (el) => {
            if (!el || el.tagName !== 'IMG') return;
            if (el.dataset.src && !el.getAttribute('src')) {
              if (el.dataset.srcset) el.setAttribute('srcset', el.dataset.srcset);
              if (el.dataset.sizes) el.setAttribute('sizes', el.dataset.sizes);
              el.setAttribute('src', el.dataset.src);
            }
          };

          // Pre-hydrate slide 1 only after the front cover finishes loading
          if (slideItems[0] && slideItems[0].tagName === 'IMG') {
            if (slideItems[0].complete) {
              hydrateSlide(slideItems[1]);
            } else {
              slideItems[0].addEventListener('load', () => hydrateSlide(slideItems[1]), { once: true });
            }
          }

          const intervalId = setInterval(() => {
            if (slideItems.length > 1) {
              const nextSlide = (currentSlide + 1) % slideItems.length;
              hydrateSlide(slideItems[nextSlide]);
              hydrateSlide(slideItems[(nextSlide + 1) % slideItems.length]);
              slideItems[currentSlide].classList.remove('active');
              currentSlide = nextSlide;
              slideItems[currentSlide].classList.add('active');
            }
          }, 4000);

          activeSlideshowIntervals.push(intervalId);
        }

        // Clicking anywhere on the card navigates directly to the project page
        card.addEventListener('click', (e) => {
          if (e.target.closest('a')) return; // Let <a> handle it
          window.location.href = projectUrl;
        });

        projectsGrid.appendChild(card);
      });
    }

    // Filter tabs
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
      });
    });

    renderProjects('all');
  }

  initProjectsSection();

});
