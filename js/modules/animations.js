/**
 * Scroll Reveal, Reading Progress, Metric Counters & Interactive Tilt
 * --------------------------------------------------------------------------
 * Uses IntersectionObserver and requestAnimationFrame for zero-jank motion
 * and honors the user's `prefers-reduced-motion` OS setting.
 */

window.CultreBoat = window.CultreBoat || {};

window.CultreBoat.initAnimations = function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealNodes = document.querySelectorAll('.reveal');

  // Interactive Nautical Discipline Switcher (Anchor · Bubbles · Lighthouse)
  const tabs = document.querySelectorAll('.nautical-tab[data-pillar]');
  const cardsContainer = document.getElementById('showcase-cards');
  const quoteEl = document.getElementById('showcase-quote');
  const watermarkEl = document.getElementById('showcase-watermark');

  if (tabs.length && cardsContainer) {
    const pillars = {
      design: {
        watermark: 'DESIGN',
        quote: '“Marketers, copywriters, thinkers, social media enthusiasts, visual designers—and most importantly, communicators.”',
        cards: [
          { href: 'work.html?category=fashion', brand: "Pernia's Pop-Up Shop", meta: 'Fashion · Luxury Retail & Editorial Direction' },
          { href: 'work.html?category=food', brand: 'Devans Coffee', meta: 'Food · Heritage Roastery Identity & Design' },
          { href: 'work.html?category=decor', brand: 'Samatvam by Anjali Bhaskar', meta: 'Decor / Home · Visual Vocabulary & Exhibition' }
        ]
      },
      social: {
        watermark: 'SOCIAL',
        quote: '“Scroll-stopping feeds, cultural reels, and community-first storytelling built to turn attention into retention.”',
        cards: [
          { href: 'work.html?category=accessories', brand: 'Zevar by Geeta', meta: 'Accessories · Janhvi Kapoor "Nagina" Reels' },
          { href: 'work.html?category=beauty', brand: 'Koe Beauty', meta: 'Beauty · Launch Playbook & Creator Seeding' },
          { href: 'work.html?category=food', brand: 'Gaon Restaurants', meta: 'Food · Editorial Feeds & Digital Storytelling' }
        ]
      },
      pr: {
        watermark: 'PR · MEDIA',
        quote: '“From curated PR gifts and intimate pop-ups to celebrity sourcing and stylist placements that build cultural trust.”',
        cards: [
          { href: 'work.html?category=accessories', brand: 'Zevar by Geeta', meta: 'PR & Celebrity · Janhvi Kapoor Feature' },
          { href: 'work.html?category=accessories', brand: 'Dmodot', meta: 'Accessories · Celebrity Sourcing & Stylist PR' },
          { href: 'work.html?category=fashion', brand: 'Vasansi Jaipur', meta: 'Fashion · Pop-Ups, Media & Press Relations' }
        ]
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-pillar');
        const data = pillars[key];
        if (!data) return;

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        cardsContainer.innerHTML = data.cards
          .map(
            (item, idx) => `
          <a href="${item.href}" class="showcase-mini is-switching" style="animation-delay: ${idx * 55}ms">
            <div>
              <div class="showcase-mini__brand">${item.brand}</div>
              <div class="showcase-mini__meta">${item.meta}</div>
            </div>
            <span aria-hidden="true">→</span>
          </a>
        `
          )
          .join('');

        if (quoteEl) quoteEl.textContent = data.quote;
        if (watermarkEl) watermarkEl.textContent = data.watermark;
      });
    });
  }

  // Auto-assign stagger delays to sibling .reveal elements inside grids
  document
    .querySelectorAll('.services-grid, .featured-grid, .process-grid, .celebrity-grid, .design-pillars-grid, .design-gallery')
    .forEach((grid) => {
      const items = grid.querySelectorAll('.reveal');
      items.forEach((item, index) => {
        item.style.setProperty('--reveal-delay', String(index));
      });
    });

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-anim');

  // 1. Top reading progress bar
  const progressWrap = document.createElement('div');
  progressWrap.className = 'scroll-progress';
  progressWrap.setAttribute('aria-hidden', 'true');
  progressWrap.innerHTML = '<div class="scroll-progress__bar"></div>';
  document.body.prepend(progressWrap);

  const revealVisibleInOrAboveViewport = () => {
    const thresholdY = window.innerHeight + 120;
    revealNodes.forEach((node) => {
      if (node.classList.contains('is-visible')) return;
      const rect = node.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        node.classList.add('is-visible');
      }
    });
  };

  let scrollRaf = null;
  const onScrollOrResize = () => {
    scrollRaf = null;
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollMax > 0 ? Math.min(Math.max(window.scrollY / scrollMax, 0), 1) : 0;
    document.documentElement.style.setProperty('--scroll-progress', ratio.toFixed(4));
    revealVisibleInOrAboveViewport();
  };

  const scheduleScrollUpdate = () => {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(onScrollOrResize);
    }
  };

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
  window.addEventListener('hashchange', scheduleScrollUpdate);

  // 2. Scroll reveal observer (generous rootMargin so tall mobile blocks trigger reliably)
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
  );

  revealNodes.forEach((node) => revealObserver.observe(node));
  onScrollOrResize();

  // 3. Lightweight animated number counters (e.g., 10+, 52+)
  const counterNodes = document.querySelectorAll('[data-count-to]');
  if (counterNodes.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count-to'), 10);
          const suffix = el.getAttribute('data-count-suffix') || '';
          const duration = 1100;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    counterNodes.forEach((el) => counterObserver.observe(el));
  }

  // 4. Interactive 3D tilt + ambient spotlight on Hero Showcase
  const showcase = document.querySelector('.hero-showcase');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (showcase && canHover) {
    showcase.addEventListener('mousemove', (event) => {
      const rect = showcase.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 7;
      const rotateX = (0.5 - y) * 7;

      showcase.style.setProperty('--glow-x', `${(x * 100).toFixed(1)}%`);
      showcase.style.setProperty('--glow-y', `${(y * 100).toFixed(1)}%`);
      showcase.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    showcase.addEventListener('mouseleave', () => {
      showcase.style.transform = '';
      showcase.style.setProperty('--glow-x', '80%');
      showcase.style.setProperty('--glow-y', '20%');
    });
  }
};
