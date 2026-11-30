/**
 * Navigation & Shared Modal Controller
 * --------------------------------------------------------------------------
 * Handles:
 * 1. Sticky header scroll state
 * 2. Accessible mobile navigation drawer (aria-expanded, Escape key, link close)
 * 3. Shared "Start a Project" inquiry modal & form validation feedback
 */

window.CultreBoat = window.CultreBoat || {};

window.CultreBoat.initNavigation = function () {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');

  // 1. Scroll-aware header elevation
  if (header) {
    const updateHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  // 2. Mobile drawer open/close
  if (toggleBtn && drawer) {
    const setDrawerOpen = (isOpen) => {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      drawer.classList.toggle('is-open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.classList.toggle('is-locked', isOpen);
    };

    toggleBtn.addEventListener('click', () => {
      const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    // Close drawer when clicking any navigation link inside it
    drawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => setDrawerOpen(false));
    });

    // Close on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        toggleBtn.focus();
      }
    });

    // Reset if viewport resizes to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  // 3. Shared Project Inquiry Modal
  const inquiryModal = document.getElementById('inquiry-modal');
  const inquiryTriggers = document.querySelectorAll('[data-open-inquiry]');
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryFeedback = document.getElementById('inquiry-feedback');
  let lastFocusedElement = null;

  if (inquiryModal) {
    const closeModal = () => {
      inquiryModal.classList.remove('is-open');
      inquiryModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    };

    const openModal = (prefillTopic) => {
      lastFocusedElement = document.activeElement;
      inquiryModal.classList.add('is-open');
      inquiryModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');

      const projectInput = document.getElementById('inquiry-brief');
      if (projectInput) {
        projectInput.value = prefillTopic
          ? `Interested in a similar direction to ${prefillTopic}.`
          : '';
      }

      const firstInput = inquiryModal.querySelector('input, textarea, button');
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 50);
      }
    };

    // Expose programmatic opener for other modules (e.g., Case Study modal CTA)
    window.CultreBoat.openInquiryModal = openModal;

    inquiryTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.getAttribute('data-open-inquiry') || '');
      });
    });

    inquiryModal.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeModal);
    });

    inquiryModal.addEventListener('click', (event) => {
      if (event.target === inquiryModal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && inquiryModal.classList.contains('is-open')) {
        closeModal();
      }
    });

    if (inquiryForm && inquiryFeedback) {
      inquiryForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameField = document.getElementById('inquiry-name');
        const userName = nameField ? nameField.value.trim() : 'there';

        inquiryFeedback.hidden = false;
        inquiryFeedback.textContent = `Thank you, ${userName}! Our Delhi studio team has received your project brief and will respond within 1 business day.`;
        inquiryForm.reset();
      });
    }
  }
};
