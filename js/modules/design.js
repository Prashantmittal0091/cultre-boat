/**
 * Design Page Lightbox Module (design.html)
 * --------------------------------------------------------------------------
 * Powers the keyboard-accessible Layouts & Mailers gallery lightbox:
 * - Opens on click / Enter / Space from any .gallery-card button
 * - Supports Escape to close, ArrowLeft/ArrowRight to step between items
 * - Traps Tab focus inside the open lightbox and restores focus on close
 */

window.CultreBoat = window.CultreBoat || {};

window.CultreBoat.initDesignLightbox = function () {
  const gallery = document.getElementById('design-gallery');
  const lightbox = document.getElementById('design-lightbox');
  if (!gallery || !lightbox) return;

  const cards = Array.from(gallery.querySelectorAll('.gallery-card'));
  const imgEl = document.getElementById('lightbox-image');
  const kickerEl = document.getElementById('lightbox-kicker');
  const titleEl = document.getElementById('lightbox-title');
  const descEl = document.getElementById('lightbox-desc');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const closeTriggers = lightbox.querySelectorAll('[data-close-lightbox]');

  let currentIndex = 0;
  let lastTrigger = null;

  const renderItem = (index) => {
    const safeIndex = (index + cards.length) % cards.length;
    currentIndex = safeIndex;
    const card = cards[safeIndex];
    const thumb = card.querySelector('img');

    if (imgEl && thumb) {
      imgEl.src = thumb.getAttribute('src') || '';
      imgEl.alt = thumb.getAttribute('alt') || '';
    }
    if (kickerEl) kickerEl.textContent = card.getAttribute('data-category') || 'Design';
    if (titleEl) titleEl.textContent = card.getAttribute('data-title') || '';
    if (descEl) descEl.textContent = card.getAttribute('data-desc') || '';
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger || document.activeElement;
    renderItem(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');

    const closeBtn = lightbox.querySelector('[data-close-lightbox]');
    if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 40);
    }
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (imgEl) {
      imgEl.removeAttribute('src');
      imgEl.alt = '';
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => openLightbox(idx, card));
  });

  closeTriggers.forEach((btn) => {
    btn.addEventListener('click', closeLightbox);
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => renderItem(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => renderItem(currentIndex + 1));
  }

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderItem(currentIndex - 1);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderItem(currentIndex + 1);
      return;
    }

    if (event.key === 'Tab') {
      const focusable = Array.from(
        lightbox.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
};
