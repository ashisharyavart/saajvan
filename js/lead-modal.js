/* =========================================================
   SAAJVAN DESIGN STUDIO — Shared Lead Capture Popup Controller
   Runs across all public pages with persistent cross-page timing:
   - 1st popup: 30 seconds
   - 2nd popup: 15 seconds after closing #1
   - 3rd popup: 20 seconds after closing #2
   - Subsequent popups: +5 seconds increment each time (25s, 30s, ...)
   - Stops permanently once the user submits the form (localStorage)
   - Resets on a new visit/session (sessionStorage) if not yet submitted
   ========================================================= */

(function () {
  const MODAL_HTML = `
  <div class="lead-modal-overlay" id="leadModalOverlay" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="leadModalTitle">
    <div class="lead-modal-card" id="leadModalCard">
      <button type="button" class="lead-modal-close" id="leadModalClose" aria-label="Close popup">&times;</button>

      <div class="lead-modal-content" id="leadModalContent">
        <h2 class="lead-modal-title" id="leadModalTitle">Let's design your dream space</h2>

        <form id="leadForm" novalidate>
          <div class="lead-field-group">
            <div class="lead-custom-select-wrapper" id="customSelectWrapper">
              <div class="lead-custom-select-trigger" id="customSelectTrigger" tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-label="What would you like to know more about?">
                <span class="lead-select-value" id="customSelectValue">What would you like to know more about?</span>
                <svg class="lead-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
              <ul class="lead-custom-select-options" id="customSelectOptions" role="listbox" hidden>
                <li class="lead-select-option" data-value="Interior Design Services" role="option">Interior Design Services</li>
                <li class="lead-select-option" data-value="Residential Interiors" role="option">Residential Interiors</li>
                <li class="lead-select-option" data-value="Commercial Interiors" role="option">Commercial Interiors</li>
                <li class="lead-select-option" data-value="Renovation / Remodeling" role="option">Renovation / Remodeling</li>
                <li class="lead-select-option" data-value="Project Pricing" role="option">Project Pricing</li>
                <li class="lead-select-option" data-value="Project Timeline" role="option">Project Timeline</li>
                <li class="lead-select-option" data-value="Something Else" role="option">Something Else</li>
              </ul>
            </div>
            <input type="hidden" id="leadInquiryType" name="inquiry_type" required>
            <div class="lead-field-error" id="inquiryTypeError"></div>
          </div>

          <div class="lead-field-group">
            <input type="text" id="leadName" name="name" class="lead-input" placeholder="Enter your name" required autocomplete="name">
            <div class="lead-field-error" id="nameError"></div>
          </div>

          <div class="lead-field-group">
            <div class="lead-phone-input-wrap">
              <span class="lead-country-code" title="India (+91)">🇮🇳 +91</span>
              <input type="tel" id="leadPhone" name="phone" class="lead-input lead-phone-input" placeholder="Enter your mobile number" required autocomplete="tel" maxlength="10">
            </div>
            <div class="lead-field-error" id="phoneError"></div>
          </div>

          <button type="submit" class="btn btn-lead-submit" id="leadSubmitBtn">
            <span class="btn-text">Book a free 3D design session</span>
            <span class="btn-spinner" aria-hidden="true"></span>
          </button>

          <p class="lead-disclaimer">
            By submitting, you agree to our <a href="privacy-policy.html" target="_blank">privacy policy</a> and <a href="terms.html" target="_blank">terms of use</a>, allowing us to use your information as outlined.
          </p>
        </form>
      </div>

      <div class="lead-modal-success" id="leadModalSuccess" hidden>
        <div class="lead-success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h3 class="lead-success-title">Thank you!</h3>
        <p class="lead-success-desc">We've received your request. Our team will get in touch with you shortly to schedule your free 3D design session.</p>
        <button type="button" class="btn btn-dark lead-success-close-btn" id="leadSuccessCloseBtn">Close</button>
      </div>
    </div>
  </div>`;

  function getDelayForCloseCount(closeCount) {
    if (closeCount <= 0) return 30000; // 1st popup: 30s
    return (15 + (closeCount - 1) * 5) * 1000; // 2nd: 15s, 3rd: 20s, 4th: 25s, ...
  }

  function initSharedLeadModal() {
    if (!document.getElementById('leadModalOverlay')) {
      document.body.insertAdjacentHTML('beforeend', MODAL_HTML);
    }

    const modalOverlay = document.getElementById('leadModalOverlay');
    if (!modalOverlay || modalOverlay.dataset.initialized === 'true') return;
    modalOverlay.dataset.initialized = 'true';

    const modalClose = document.getElementById('leadModalClose');
    const leadForm = document.getElementById('leadForm');
    const leadSubmitBtn = document.getElementById('leadSubmitBtn');
    const modalContent = document.getElementById('leadModalContent');
    const modalSuccess = document.getElementById('leadModalSuccess');
    const successCloseBtn = document.getElementById('leadSuccessCloseBtn');

    const selectWrapper = document.getElementById('customSelectWrapper');
    const selectTrigger = document.getElementById('customSelectTrigger');
    const selectValue = document.getElementById('customSelectValue');
    const selectOptions = document.getElementById('customSelectOptions');
    const hiddenInput = document.getElementById('leadInquiryType');

    const nameInput = document.getElementById('leadName');
    const phoneInput = document.getElementById('leadPhone');
    const inquiryTypeError = document.getElementById('inquiryTypeError');
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');

    const isPermanentlySubmitted = () => {
      return localStorage.getItem('saajvan_lead_submitted') === 'true';
    };

    let timerId = null;

    const clearActiveTimer = () => {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    };

    const scheduleNextAutoPopup = (delayMs) => {
      clearActiveTimer();
      if (isPermanentlySubmitted()) return;
      const dueAt = Date.now() + delayMs;
      sessionStorage.setItem('lead_next_due_at', String(dueAt));
      timerId = setTimeout(() => openModal(false), delayMs);
    };

    const openModal = (force = false) => {
      clearActiveTimer();
      sessionStorage.removeItem('lead_next_due_at');
      if (!force && isPermanentlySubmitted()) return;
      if (modalOverlay.classList.contains('is-open')) return;

      if (force && modalContent && modalSuccess) {
        modalContent.hidden = false;
        modalSuccess.hidden = true;
      }

      modalOverlay.classList.add('is-open');
      modalOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      modalOverlay.classList.remove('is-open');
      modalOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      clearActiveTimer();

      if (isPermanentlySubmitted()) {
        sessionStorage.removeItem('lead_next_due_at');
        return;
      }

      let closeCount = parseInt(sessionStorage.getItem('lead_close_count') || '0', 10);
      closeCount += 1;
      sessionStorage.setItem('lead_close_count', String(closeCount));

      // Schedule next popup: 15s after 1st close, 20s after 2nd, 25s after 3rd, etc.
      const nextDelay = getDelayForCloseCount(closeCount);
      scheduleNextAutoPopup(nextDelay);
    };

    // Schedule popup on page load (preserving countdown across page navigations in same visit)
    if (!isPermanentlySubmitted()) {
      const currentCloseCount = parseInt(sessionStorage.getItem('lead_close_count') || '0', 10);
      const defaultDelay = getDelayForCloseCount(currentCloseCount);
      const storedDue = parseInt(sessionStorage.getItem('lead_next_due_at') || '0', 10);

      if (storedDue > 0) {
        const remaining = storedDue - Date.now();
        const delay = remaining <= 0 ? 300 : Math.min(remaining, defaultDelay);
        timerId = setTimeout(() => openModal(false), delay);
      } else {
        scheduleNextAutoPopup(defaultDelay);
      }
    }

    // Manual CTA triggers across any page
    const triggerSelectors = [
      '#ctaEmailLink',
      '#projectCtaBtn',
      '.header-cta',
      '[data-open-lead-modal]',
      '.btn-book-consultation',
      'a[href="#contact"]'
    ];

    document.querySelectorAll(triggerSelectors.join(', ')).forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(true);
      });
    });

    const checkHashTrigger = () => {
      if (window.location.hash === '#contact') {
        setTimeout(() => openModal(true), 300);
      }
    };
    window.addEventListener('hashchange', checkHashTrigger);
    checkHashTrigger();

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (successCloseBtn) successCloseBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('is-open')) {
        closeModal();
      }
    });

    const toggleSelect = () => {
      const isOpen = selectWrapper.classList.toggle('is-open');
      selectTrigger.setAttribute('aria-expanded', isOpen);
      selectOptions.hidden = !isOpen;
    };

    const closeSelect = () => {
      if (!selectWrapper) return;
      selectWrapper.classList.remove('is-open');
      selectTrigger.setAttribute('aria-expanded', 'false');
      selectOptions.hidden = true;
    };

    if (selectTrigger) {
      selectTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSelect();
      });

      selectTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleSelect();
        }
      });
    }

    if (selectOptions) {
      const options = selectOptions.querySelectorAll('.lead-select-option');
      options.forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          const val = opt.getAttribute('data-value');
          hiddenInput.value = val;
          selectValue.textContent = val;
          selectValue.classList.add('has-value');
          inquiryTypeError.textContent = '';

          options.forEach(o => o.classList.remove('is-selected'));
          opt.classList.add('is-selected');
          closeSelect();
        });
      });
    }

    document.addEventListener('click', (e) => {
      if (selectWrapper && !selectWrapper.contains(e.target)) {
        closeSelect();
      }
    });

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (nameInput.value.trim()) nameError.textContent = '';
      });
    }

    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/\D/g, '');
        if (phoneInput.value.length === 10) phoneError.textContent = '';
      });
    }

    const validateForm = () => {
      let isValid = true;

      if (!hiddenInput.value) {
        inquiryTypeError.textContent = 'Please select what you would like to know more about.';
        isValid = false;
      } else {
        inquiryTypeError.textContent = '';
      }

      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!nameVal) {
        nameError.textContent = 'Please enter your name.';
        isValid = false;
      } else {
        nameError.textContent = '';
      }

      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneVal) {
        phoneError.textContent = 'Please enter your mobile number.';
        isValid = false;
      } else if (!phoneRegex.test(phoneVal)) {
        phoneError.textContent = 'Please enter a valid 10-digit mobile number.';
        isValid = false;
      } else {
        phoneError.textContent = '';
      }

      return isValid;
    };

    if (leadForm) {
      leadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const payload = {
          inquiry_type: hiddenInput.value,
          name: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          created_at: new Date().toISOString()
        };

        const newLead = {
          id: 'lead_' + Date.now(),
          name: payload.name,
          phone: '+91 ' + payload.phone,
          rawPhone: payload.phone,
          interested_in: payload.inquiry_type,
          inquiry_type: payload.inquiry_type,
          status: 'New Lead',
          created_at: payload.created_at
        };

        leadSubmitBtn.disabled = true;
        leadSubmitBtn.classList.add('is-loading');
        const btnText = leadSubmitBtn.querySelector('.btn-text');
        if (btnText) btnText.textContent = 'Booking your session...';

        try {
          const res = await fetch('/api/lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });

          const data = await res.json().catch(() => ({}));

          if (res.ok || res.status === 404) {
            // Permanently mark submitted so popup never auto-appears again
            localStorage.setItem('saajvan_lead_submitted', 'true');
            sessionStorage.removeItem('lead_next_due_at');
            clearActiveTimer();

            try {
              const existingLeads = JSON.parse(localStorage.getItem('saajvan_leads') || '[]');
              existingLeads.unshift(newLead);
              localStorage.setItem('saajvan_leads', JSON.stringify(existingLeads));
            } catch (storageErr) {
              console.warn('LocalStorage lead sync warning:', storageErr);
            }

            modalContent.hidden = true;
            modalSuccess.hidden = false;
          } else {
            phoneError.textContent = data.message || 'Something went wrong. Please try again.';
          }
        } catch (err) {
          console.error('Lead submission error:', err);
          phoneError.textContent = 'Unable to connect. Please check your network and try again.';
        } finally {
          leadSubmitBtn.disabled = false;
          leadSubmitBtn.classList.remove('is-loading');
          if (btnText) btnText.textContent = 'Book a free 3D design session';
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSharedLeadModal);
  } else {
    initSharedLeadModal();
  }
})();
