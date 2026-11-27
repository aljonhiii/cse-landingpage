/**
 * SapienTrina Landing Page Interactions
 * Handles mobile menu, active nav tracking, showcase tabs, demo quiz,
 * FAQ accordion, scroll reveal, and accessible modals.
 */

(function () {
  'use strict';

  /* -----------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ----------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!mobileMenu || !mobileToggle) return;
    mobileMenu.classList.remove('is-open');
    mobileToggle.setAttribute('aria-expanded', 'false');
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', closeMobileMenu);
    });
  }

  /* -----------------------------------------------------------------------
     2. Active Nav Pill Highlighting on Scroll
     ----------------------------------------------------------------------- */
  const navLinks = document.querySelectorAll('.nav-pills .nav-link');
  const sectionIds = ['hero', 'features', 'how-it-works', 'about', 'pricing', 'faq'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* -----------------------------------------------------------------------
     3. Product Showcase Tab Switcher & Interactive Demo Quiz
     ----------------------------------------------------------------------- */
  const showcaseTriggers = document.querySelectorAll('[data-tab]');
  const showcasePanels = document.querySelectorAll('[data-panel]');

  function activateShowcaseTab(tabName) {
    showcaseTriggers.forEach((btn) => {
      const active = btn.getAttribute('data-tab') === tabName;
      btn.classList.toggle('is-active', active);
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', String(active));
      }
    });

    showcasePanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.getAttribute('data-panel') === tabName);
    });
  }

  showcaseTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateShowcaseTab(btn.getAttribute('data-tab'));
    });
  });

  const quizOptions = document.querySelectorAll('#demo-quiz-options .quiz-option');
  const quizFeedback = document.getElementById('demo-quiz-feedback');

  quizOptions.forEach((option) => {
    option.addEventListener('click', () => {
      quizOptions.forEach((o) => o.classList.remove('is-correct', 'is-wrong'));
      const isCorrect = option.getAttribute('data-correct') === 'true';
      option.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
      if (quizFeedback) {
        quizFeedback.textContent = isCorrect
          ? 'Correct! Mitochondria generate ATP for cellular energy.'
          : 'Not quite — try reviewing which organelle handles cellular respiration.';
      }
    });
  });

  /* -----------------------------------------------------------------------
     4. FAQ Accordion
     ----------------------------------------------------------------------- */
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const willOpen = !item.classList.contains('is-open');

      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* -----------------------------------------------------------------------
     5. Scroll Reveal Animations (Staggered & Respects prefers-reduced-motion)
     ----------------------------------------------------------------------- */
  const revealGroups = document.querySelectorAll('.features-bento, .steps-grid, .pricing-grid, .values-list');
  revealGroups.forEach((group) => {
    const items = group.querySelectorAll('.reveal');
    items.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index * 70, 280)}ms`);
    });
  });

  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* -----------------------------------------------------------------------
     6. Accessible Modals (Login, Get Started, Privacy, Terms)
     ----------------------------------------------------------------------- */
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');
  let lastFocusedEl = null;

  function renderModalContent(type, plan) {
    if (type === 'login') {
      modalTitle.textContent = 'Log in to SapienTrina';
      modalBody.innerHTML = `
        <form id="login-form" novalidate>
          <div class="form-group">
            <label for="login-email">Student Email</label>
            <input type="email" id="login-email" placeholder="student@example.com" required />
          </div>
          <div class="form-group">
            <label for="login-password">Password</label>
            <input type="password" id="login-password" placeholder="Enter your password" required />
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Log In</button>
          <div class="form-status" id="modal-form-status" role="status"></div>
        </form>
      `;
      const form = document.getElementById('login-form');
      const status = document.getElementById('modal-form-status');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const pass = document.getElementById('login-password').value.trim();
        status.classList.add('is-visible');
        if (!email || !pass) {
          status.textContent = 'Please enter both your email and password to continue.';
          return;
        }
        status.textContent = `Welcome back! Ready to sign in as ${email}.`;
      });
      return;
    }

    if (type === 'signup') {
      const selectedPlan = plan === 'premium' ? 'premium' : 'free';
      modalTitle.textContent = 'Create Your SapienTrina Account';
      modalBody.innerHTML = `
        <form id="signup-form" novalidate>
          <div class="form-group">
            <label for="signup-name">Full Name</label>
            <input type="text" id="signup-name" placeholder="Juan Dela Cruz" required />
          </div>
          <div class="form-group">
            <label for="signup-email">Student Email</label>
            <input type="email" id="signup-email" placeholder="student@example.com" required />
          </div>
          <div class="form-group">
            <label for="signup-plan">Selected Plan</label>
            <select id="signup-plan">
              <option value="free" ${selectedPlan === 'free' ? 'selected' : ''}>Free — PHP 0</option>
              <option value="premium" ${selectedPlan === 'premium' ? 'selected' : ''}>Premium — PHP 99 / month</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Get Started</button>
          <div class="form-status" id="modal-form-status" role="status"></div>
        </form>
      `;
      const form = document.getElementById('signup-form');
      const status = document.getElementById('modal-form-status');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const chosen = document.getElementById('signup-plan').value;
        status.classList.add('is-visible');
        if (!name || !email) {
          status.textContent = 'Please fill in your name and email address to get started.';
          return;
        }
        const planLabel = chosen === 'premium' ? 'Premium (PHP 99/month)' : 'Free (PHP 0)';
        status.textContent = `Thanks, ${name}! Your ${planLabel} registration request for ${email} has been prepared.`;
      });
      return;
    }

    if (type === 'privacy') {
      modalTitle.textContent = 'Privacy Policy';
      modalBody.innerHTML = `
        <div class="legal-body">
          <p>SapienTrina respects student privacy and collects only the information needed to provide learning resources, study guides, and account access.</p>
          <p>We do not sell student data to third parties. Account details and learning progress are used solely to support your study experience.</p>
        </div>
      `;
      return;
    }

    if (type === 'terms') {
      modalTitle.textContent = 'Terms and Conditions';
      modalBody.innerHTML = `
        <div class="legal-body">
          <p>By using SapienTrina, you agree to use the platform's learning resources, study guides, and practice activities for personal educational purposes.</p>
          <p>Free plan access is available at no cost. Premium subscriptions are billed at PHP 99 per student per month and may be managed at any time.</p>
        </div>
      `;
    }
  }

  function openModal(type, plan) {
    if (!modalBackdrop) return;
    lastFocusedEl = document.activeElement;
    renderModalContent(type, plan);
    modalBackdrop.hidden = false;
    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.getAttribute('data-modal-open'), trigger.getAttribute('data-plan'));
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalBackdrop && modalBackdrop.classList.contains('is-open')) {
        closeModal();
      } else {
        closeMobileMenu();
      }
    }
  });

  /* -----------------------------------------------------------------------
     7. Hero Fanned Card-Deck Carousel
     ----------------------------------------------------------------------- */
  const deckCards = Array.from(document.querySelectorAll('#hero-card-deck .deck-card'));
  const prevDeckBtn = document.getElementById('hero-card-prev');
  const nextDeckBtn = document.getElementById('hero-card-next');
  let activeDeckIndex = 1;

  function renderDeck() {
    if (!deckCards.length) return;
    const total = deckCards.length;
    deckCards.forEach((card, idx) => {
      card.classList.remove('is-left', 'is-center', 'is-right');
      if (idx === activeDeckIndex) {
        card.classList.add('is-center');
      } else if (idx === (activeDeckIndex - 1 + total) % total) {
        card.classList.add('is-left');
      } else {
        card.classList.add('is-right');
      }
    });
  }

  if (deckCards.length) {
    if (prevDeckBtn) {
      prevDeckBtn.addEventListener('click', () => {
        activeDeckIndex = (activeDeckIndex - 1 + deckCards.length) % deckCards.length;
        renderDeck();
      });
    }
    if (nextDeckBtn) {
      nextDeckBtn.addEventListener('click', () => {
        activeDeckIndex = (activeDeckIndex + 1) % deckCards.length;
        renderDeck();
      });
    }
    deckCards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        activeDeckIndex = idx;
        renderDeck();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activeDeckIndex = idx;
          renderDeck();
        }
      });
    });
  }
})();
