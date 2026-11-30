/**
 * Portfolio & Client Roster Module (work.html)
 * --------------------------------------------------------------------------
 * Powers:
 * 1. Dynamic category filter pills with live counts
 * 2. Instant search across 52+ client brands & deliverables
 * 3. URL query param syncing (?category=fashion)
 * 4. Accessible Case Study detail modal on card click
 */

window.CultreBoat = window.CultreBoat || {};

window.CultreBoat.initPortfolio = function () {
  const filterContainer = document.getElementById('filter-pills');
  const rosterGrid = document.getElementById('roster-grid');
  const featuredGrid = document.getElementById('featured-work-grid');
  const searchInput = document.getElementById('roster-search');
  const countEl = document.getElementById('roster-count');
  const emptyState = document.getElementById('roster-empty');
  const resetBtn = document.getElementById('reset-filters-btn');

  // Case study modal elements
  const caseModal = document.getElementById('case-modal');
  const caseCategory = document.getElementById('case-modal-category');
  const caseTitle = document.getElementById('case-modal-title');
  const caseSummary = document.getElementById('case-modal-summary');
  const caseScope = document.getElementById('case-modal-scope');
  const caseMetric = document.getElementById('case-modal-metric');
  const caseCta = document.getElementById('case-modal-cta');

  if (!rosterGrid || !filterContainer) return;

  const clients = window.CultreBoat.CLIENTS || [];
  const categories = window.CultreBoat.CATEGORIES || [];

  // Read initial category from URL if linked from Home Page (e.g. work.html?category=fashion)
  const urlParams = new URLSearchParams(window.location.search);
  const initialCat = urlParams.get('category') || 'all';
  const validIds = new Set(categories.map((c) => c.id));

  const state = {
    category: validIds.has(initialCat) ? initialCat : 'all',
    query: ''
  };

  let lastTrigger = null;

  const getInitials = (name) => {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase();
  };

  const openCaseModal = (client) => {
    if (!caseModal) return;
    lastTrigger = document.activeElement;

    caseCategory.textContent = client.categoryLabel;
    caseTitle.textContent = client.name;
    caseMetric.textContent = client.metric || `${client.categoryLabel} Brand Partner`;
    caseSummary.textContent =
      client.summary ||
      `Partnered with ${client.name} across ${client.scope.join(', ').toLowerCase()} to craft consistent storytelling, visual identity, and high-retention digital touchpoints.`;

    caseScope.innerHTML = client.scope
      .map((item) => `<span class="tag">${item}</span>`)
      .join('');

    if (caseCta) {
      caseCta.setAttribute('data-open-inquiry', client.name);
    }

    caseModal.classList.add('is-open');
    caseModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');

    const closeBtn = caseModal.querySelector('[data-close-case]');
    if (closeBtn) closeBtn.focus();
  };

  const closeCaseModal = () => {
    if (!caseModal) return;
    caseModal.classList.remove('is-open');
    caseModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastTrigger) lastTrigger.focus();
  };

  if (caseModal) {
    caseModal.querySelectorAll('[data-close-case]').forEach((el) => {
      el.addEventListener('click', closeCaseModal);
    });
    caseModal.addEventListener('click', (event) => {
      if (event.target === caseModal) closeCaseModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && caseModal.classList.contains('is-open')) {
        closeCaseModal();
      }
    });
    if (caseCta) {
      caseCta.addEventListener('click', () => {
        const brandName = caseTitle.textContent;
        closeCaseModal();
        if (typeof window.CultreBoat.openInquiryModal === 'function') {
          window.CultreBoat.openInquiryModal(brandName);
        }
      });
    }
  }

  // Render the 6 featured case-study cards
  const renderFeatured = () => {
    if (!featuredGrid) return;
    const featured = clients.filter((c) => c.featured);

    featuredGrid.innerHTML = featured
      .map(
        (client, idx) => `
      <article class="case-card reveal" style="--reveal-delay: ${idx}">
        <div class="case-card__visual case-card__visual--${client.theme || 'fashion'}">
          ${client.image ? `<img class="case-card__img" src="${client.image}" alt="${client.name} editorial showcase" loading="lazy" /><div class="case-card__scrim" aria-hidden="true"></div>` : ''}
          <span class="tag tag--dark">${client.categoryLabel}</span>
          ${client.image ? '' : `<div class="case-card__monogram" aria-hidden="true">${getInitials(client.name)}</div>`}
        </div>
        <div class="case-card__body">
          <h3 class="case-card__title">${client.name}</h3>
          <p class="case-card__summary">${client.summary}</p>
          <div class="case-card__footer">
            <span>${client.scope.slice(0, 2).join(' · ')}</span>
            <button type="button" class="btn btn--outline btn--sm" data-client-id="${client.id}">
              View project <span class="btn__arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    featuredGrid.querySelectorAll('[data-client-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = clients.find((c) => c.id === btn.getAttribute('data-client-id'));
        if (target) openCaseModal(target);
      });
    });
  };

  // Render filter pills with per-category counts
  const renderFilters = () => {
    filterContainer.innerHTML = categories
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? clients.length
            : clients.filter((c) => c.category === cat.id).length;
        const isActive = state.category === cat.id;

        return `
        <button
          type="button"
          class="filter-pill ${isActive ? 'is-active' : ''}"
          data-category="${cat.id}"
          aria-pressed="${isActive}"
        >
          <span>${cat.label}</span>
          <span class="filter-pill__count">${count}</span>
        </button>
      `;
      })
      .join('');

    filterContainer.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-category');
        renderFilters();
        renderRoster();
      });
    });
  };

  // Render filtered client roster cards
  const renderRoster = () => {
    const query = state.query.trim().toLowerCase();
    const filtered = clients.filter((client) => {
      const matchesCat = state.category === 'all' || client.category === state.category;
      const matchesQuery =
        !query ||
        client.name.toLowerCase().includes(query) ||
        client.categoryLabel.toLowerCase().includes(query) ||
        client.scope.some((s) => s.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${clients.length} brands`;
    }

    if (filtered.length === 0) {
      rosterGrid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    rosterGrid.innerHTML = filtered
      .map((client, idx) => {
        const indexNum = String(idx + 1).padStart(2, '0');
        const stagger = Math.min(idx, 12);
        return `
        <button type="button" class="roster-card is-entering" style="--stagger: ${stagger}" data-roster-id="${client.id}">
          <div class="roster-card__top">
            <span class="roster-card__index">${indexNum}</span>
            <span class="tag">${client.categoryLabel}</span>
          </div>
          <div class="roster-card__name">${client.name}</div>
          <div class="roster-card__meta">
            <span>${client.scope.join(' · ')}</span>
            <span class="roster-card__arrow" aria-hidden="true">→</span>
          </div>
        </button>
      `;
      })
      .join('');

    rosterGrid.querySelectorAll('[data-roster-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const target = clients.find((c) => c.id === card.getAttribute('data-roster-id'));
        if (target) openCaseModal(target);
      });
    });
  };

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.query = event.target.value;
      renderRoster();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.category = 'all';
      state.query = '';
      if (searchInput) searchInput.value = '';
      renderFilters();
      renderRoster();
    });
  }

  renderFeatured();
  renderFilters();
  renderRoster();
};
