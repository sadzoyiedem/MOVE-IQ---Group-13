
document.addEventListener('DOMContentLoaded', function () {
  // Inject hamburger button into every navbar
  const navContainers = document.querySelectorAll('.nav-container');

  navContainers.forEach(function (navContainer) {
    // Create hamburger button if not already present
    if (!navContainer.querySelector('.nav-hamburger')) {
      const hamburger = document.createElement('button');
      hamburger.className = 'nav-hamburger';
      hamburger.setAttribute('aria-label', 'Toggle navigation');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
      `;

      // Insert hamburger as the LAST child so it sits on the right,
      // after nav-links but the btn-primary is hidden on mobile via CSS.
      // Using insertBefore the btn-primary keeps DOM order: logo | links | hamburger | btn
      const ctaBtn = navContainer.querySelector('.btn-primary');
      if (ctaBtn) {
        navContainer.insertBefore(hamburger, ctaBtn);
      } else {
        navContainer.appendChild(hamburger);
      }

      const navLinks = navContainer.querySelector('.nav-links');

      hamburger.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('nav-open');
        hamburger.classList.toggle('is-active', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
      });

      // Close menu when a link is clicked
      if (navLinks) {
        navLinks.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', function () {
            navLinks.classList.remove('nav-open');
            hamburger.classList.remove('is-active');
            hamburger.setAttribute('aria-expanded', 'false');
          });
        });
      }

      // Close menu on outside click
      document.addEventListener('click', function (e) {
        if (!navContainer.contains(e.target)) {
          navLinks.classList.remove('nav-open');
          hamburger.classList.remove('is-active');
          hamburger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // ---- FAQ Accordion (shared) ----
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(function (i) {
          i.classList.remove('open');
          const icon = i.querySelector('.faq-question i');
          if (icon) icon.className = 'fas fa-chevron-down';
        });
        if (!isOpen) {
          item.classList.add('open');
          const icon = item.querySelector('.faq-question i');
          if (icon) icon.className = 'fas fa-chevron-up';
        }
      });
    }
  });
});