(function () {
  // 1. Live IST Open/Closed status (Mon-Fri 18:00-22:00, Sat-Sun 18:00-22:30)
  function updateLiveStatus() {
    const pills = document.querySelectorAll('[data-live-status]');
    if (!pills.length) return;

    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });

    const day = map.weekday; // Mon, Tue, ...
    const hour = parseInt(map.hour, 10);
    const minute = parseInt(map.minute, 10);
    const mins = hour * 60 + minute;

    const isWeekend = day === 'Sat' || day === 'Sun';
    const openMins = 18 * 60; // 6:00 PM
    const closeMins = isWeekend ? 22 * 60 + 30 : 22 * 60; // 10:30 PM or 10:00 PM
    const closeLabel = isWeekend ? '10:30 PM' : '10:00 PM';

    const isOpen = mins >= openMins && mins < closeMins;
    const text = isOpen ? `Open Now · Until ${closeLabel}` : 'Closed · Opens 6:00 PM';

    pills.forEach((pill) => {
      pill.classList.toggle('is-open', isOpen);
      const label = pill.querySelector('[data-status-text]');
      if (label) label.textContent = text;
    });
  }

  // 2. Interactive Menu Category Filter
  function initMenuFilter() {
    const tabs = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('[data-category]');
    const countEl = document.querySelector('[data-menu-count]');
    if (!tabs.length || !cards.length) return;

    function applyFilter(category) {
      let visible = 0;
      cards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.hidden = !match;
        if (match) visible++;
      });

      tabs.forEach((tab) => {
        const active = tab.dataset.filter === category;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', String(active));
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} ${visible === 1 ? 'item' : 'items'}`;
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
    });
  }

  // 3. Mobile Menu Drawer
  function initMobileDrawer() {
    const toggle = document.querySelector('[data-nav-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', () => {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  // 4. Gen-Z Craving Matcher
  function initCravingMatcher() {
    const pills = document.querySelectorAll('[data-craving]');
    const tagEl = document.querySelector('[data-craving-tag]');
    const pairEl = document.querySelector('[data-craving-pair]');
    const whyEl = document.querySelector('[data-craving-why]');
    const totalEl = document.querySelector('[data-craving-total]');
    if (!pills.length || !pairEl) return;

    const combos = {
      chocolate: {
        tag: 'Maximum Cocoa Mode',
        pair: 'Triple Chocolate Waffle + Cold Coffee',
        why: 'Dark, milk, and white chocolate melted hot, balanced with a chilled coffee.',
        total: '₹368'
      },
      crunch: {
        tag: 'Fan Favorite Crunch',
        pair: 'KitKat Waffle + Strawberry Milkshake',
        why: 'Crispy KitKat waffle crunch paired with a thick, creamy berry shake.',
        total: '₹408'
      },
      velvet: {
        tag: 'Signature Aesthetic',
        pair: 'Red Velvet Waffle + Cold Coffee with Ice Cream',
        why: 'Signature red velvet waffle with white chocolate and an ice cream float.',
        total: '₹438'
      },
      savory: {
        tag: 'Evening Hangout Combo',
        pair: 'Russian Sandwich (4 pcs) + Cold Coffee',
        why: '3-layer creamy veggie & sweet corn sandwich plus a classic cold coffee.',
        total: '₹398'
      }
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const key = pill.dataset.craving;
        const data = combos[key];
        if (!data) return;

        pills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });

        if (tagEl) tagEl.textContent = data.tag;
        pairEl.textContent = data.pair;
        if (whyEl) whyEl.textContent = data.why;
        if (totalEl) totalEl.textContent = data.total;
      });
    });
  }

  // 5. Hero Parallax, Floating Navbar Scroll State & Scroll Reveal Effects
  function initHeroParallaxAndSmoothScroll() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navbar = document.querySelector('[data-navbar]');
    const navLinks = document.querySelectorAll('[data-nav-link]');
    const trackedSections = ['story', 'menu', 'cravings', 'vibe', 'visit']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    // Smooth anchor scrolling with floating navbar offset
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.getElementById(id.slice(1));
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 94;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: prefersReduced ? 'auto' : 'smooth'
        });
      });
    });

    // Scroll reveal observer for cards and sections
    const revealTargets = document.querySelectorAll(
      '.pillar-mini, .craving-box, .menu-card, .celebrate-card, .review-card, .vibe-photo, .visit-card, .visit-showcase'
    );

    if (!prefersReduced && 'IntersectionObserver' in window) {
      revealTargets.forEach((el, idx) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(idx % 3) * 70}ms`;
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );

      revealTargets.forEach((el) => observer.observe(el));
    }

    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero__bg');
    const heroCard = document.querySelector('.hero__card');
    const heroZoom = document.querySelector('[data-hero-zoom]');
    const storySection = document.getElementById('story');
    const scrollLeftEl = document.querySelector('[data-scroll-left]');
    const scrollRightEl = document.querySelector('[data-scroll-right]');

    let lastScrollY = window.scrollY;
    let ticking = false;
    function onScroll() {
      const y = window.scrollY;

      // Floating navbar state: hide when scrolling down past 240px, show immediately when scrolling up
      if (navbar) {
        navbar.classList.toggle('is-scrolled', y > 36);
        if (y <= 240) {
          navbar.classList.remove('is-hidden');
        } else if (y > lastScrollY + 6) {
          navbar.classList.add('is-hidden');
        } else if (y < lastScrollY - 6) {
          navbar.classList.remove('is-hidden');
        }
      }
      lastScrollY = y;

      // Active section link highlight
      const probeY = y + 160;
      let activeId = '';
      trackedSections.forEach((sec) => {
        if (probeY >= sec.offsetTop) activeId = sec.id;
      });
      navLinks.forEach((link) => {
        const match = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('is-active', match);
      });

      // Hero parallax & brand name zoom on scroll
      if (!prefersReduced && hero && heroBg) {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        if (y <= heroBottom + 100) {
          const offset = Math.min(y, heroBottom);
          const progress = Math.min(1, Math.max(0, offset / Math.max(1, heroBottom * 0.75)));
          heroBg.style.transform = `translate3d(0, ${offset * 0.22}px, 0) scale(${1.06 + progress * 0.08})`;
          if (heroZoom) {
            const scale = 1 + progress * 0.42;
            const opacity = Math.max(0.15, 1 - progress * 0.7);
            heroZoom.style.transform = `translate3d(0, ${offset * 0.14}px, 0) scale(${scale})`;
            heroZoom.style.opacity = String(opacity);
          }
          if (heroCard) {
            heroCard.style.transform = `translate3d(0, ${-offset * 0.06}px, 0)`;
          }
        }
      }

      // Second section (#story): "The Original" from left, "Velvet Waffles" from right on scroll
      if (!prefersReduced && storySection && scrollLeftEl && scrollRightEl) {
        const rect = storySection.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when section top enters bottom of viewport (vh * 0.95), 1 when section reaches upper-middle (vh * 0.25)
        const raw = (vh * 0.95 - rect.top) / (vh * 0.7);
        const p = Math.min(1, Math.max(0, raw));
        const shift = (1 - p) * 140;
        scrollLeftEl.style.transform = `translate3d(${-shift}px, 0, 0)`;
        scrollRightEl.style.transform = `translate3d(${shift}px, 0, 0)`;
      }

      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    }, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateLiveStatus();
    initMenuFilter();
    initMobileDrawer();
    initCravingMatcher();
    initHeroParallaxAndSmoothScroll();
  });
})();
