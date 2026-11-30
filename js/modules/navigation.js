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

  // 3. Shared Project Inquiry Modal & Web3Forms Submission
  // Replace YOUR_WEB3FORMS_ACCESS_KEY below with your key from https://web3forms.com
  const WEB3FORMS_ACCESS_KEY = '06bd31bf-b742-41f3-9e6a-3a57bef81d0c';
  const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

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

      if (inquiryFeedback) {
        inquiryFeedback.hidden = true;
        inquiryFeedback.className = 'form-feedback';
        inquiryFeedback.textContent = '';
      }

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
      const phoneInput = document.getElementById('inquiry-phone');
      const phoneError = document.getElementById('inquiry-phone-error');
      const submitBtn = inquiryForm.querySelector('button[type="submit"]');
      const defaultSubmitHtml = submitBtn ? submitBtn.innerHTML : '';

      const validatePhone = () => {
        if (!phoneInput) return true;
        const raw = phoneInput.value.trim();
        const digits = raw.replace(/\D/g, '');
        const allowedChars = /^[+\d\s\-()]+$/.test(raw);
        const isValid = raw.length > 0 && allowedChars && digits.length >= 7 && digits.length <= 15;

        phoneInput.classList.toggle('is-invalid', !isValid);
        phoneInput.setAttribute('aria-invalid', String(!isValid));
        if (phoneError) {
          phoneError.hidden = isValid;
        }
        return isValid;
      };

      if (phoneInput) {
        phoneInput.addEventListener('blur', validatePhone);
        phoneInput.addEventListener('input', () => {
          if (phoneInput.classList.contains('is-invalid')) {
            validatePhone();
          }
        });
      }

      const setFeedback = (message, state) => {
        inquiryFeedback.hidden = false;
        inquiryFeedback.className = 'form-feedback';
        if (state === 'error') inquiryFeedback.classList.add('form-feedback--error');
        if (state === 'loading') inquiryFeedback.classList.add('form-feedback--loading');
        inquiryFeedback.textContent = message;
      };

      inquiryForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const isPhoneValid = validatePhone();
        if (!inquiryForm.checkValidity() || !isPhoneValid) {
          inquiryForm.reportValidity();
          if (!isPhoneValid && phoneInput) {
            phoneInput.focus();
          }
          return;
        }

        const nameField = document.getElementById('inquiry-name');
        const emailField = document.getElementById('inquiry-email');
        const serviceField = document.getElementById('inquiry-service');
        const briefField = document.getElementById('inquiry-brief');

        const userName = nameField ? nameField.value.trim() : '';
        const userEmail = emailField ? emailField.value.trim() : '';
        const userPhone = phoneInput ? phoneInput.value.trim() : '';
        const userService = serviceField ? serviceField.value : '';
        const userBrief = briefField ? briefField.value.trim() : '';

        if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
          setFeedback(
            'Form is ready, but the Web3Forms access key is not set yet. Add your key in js/modules/navigation.js to enable live submissions.',
            'error'
          );
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }
        setFeedback('Sending your project brief...', 'loading');

        try {
          const response = await fetch(WEB3FORMS_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: `New Cultre Boat Project Brief from ${userName}`,
              from_name: 'Cultre Boat Website',
              name: userName,
              email: userEmail,
              phone: userPhone,
              service: userService,
              message: userBrief
            })
          });

          const result = await response.json();
          if (!response.ok || !result.success) {
            throw new Error(result.message || 'Unable to send message right now.');
          }

          setFeedback(
            `Thank you, ${userName}! Our Delhi studio team has received your project brief and will respond within 1 business day.`,
            'success'
          );
          inquiryForm.reset();
          if (phoneInput) {
            phoneInput.classList.remove('is-invalid');
            phoneInput.setAttribute('aria-invalid', 'false');
          }
          if (phoneError) phoneError.hidden = true;
        } catch (error) {
          setFeedback(
            error && error.message
              ? `Could not send your brief: ${error.message}`
              : 'Something went wrong while sending your brief. Please try again.',
            'error'
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = defaultSubmitHtml;
          }
        }
      });
    }
  }
};
