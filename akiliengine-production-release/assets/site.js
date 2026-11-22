(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 18);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Reading progress: a thin top-edge signal that follows the page.
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    document.body.style.setProperty('--scroll-progress', progress.toFixed(4));
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle && navLinks?.classList.contains('open')) {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      menuToggle.focus();
    }
  });

  // Pointer-position lighting makes editorial panels feel more tactile on desktop.
  const spotlightTargets = document.querySelectorAll('.cap-card, .content-card, .industry, .service-detail');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    spotlightTargets.forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      });
    });

    // Restrained hero parallax, disabled for reduced-motion preferences.
    const hero = document.querySelector('.hero');
    if (hero && !reduceMotion) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        hero.style.setProperty('--parallax-x', `${(x * 10).toFixed(1)}px`);
        hero.style.setProperty('--parallax-y', `${(y * 10).toFixed(1)}px`);
      });
      hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--parallax-x', '0px');
        hero.style.setProperty('--parallax-y', '0px');
      });
    }
  }

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelectorAll('[data-category]').forEach(card => {
        card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
      });
    });
  });

  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });

  const form = document.getElementById('contactForm');
  const output = document.getElementById('copyOutput');
  const brief = document.getElementById('enquiryBrief');
  const copyButton = document.getElementById('copyBrief');
  if (form && output && brief) {
    form.querySelector('button[type="submit"]')?.removeAttribute('disabled');
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      brief.value = [
        'AKILIENGINE — PROJECT ENQUIRY',
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Organization: ${data.get('organization') || 'Not provided'}`,
        `Capability: ${data.get('service')}`,
        `Indicative budget: ${data.get('budget') || 'Not provided'}`,
        '',
        'Project details:',
        data.get('message')
      ].join('\n');
      output.style.display = 'block';
      output.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  } else if (form) {
    // If a page contains a form without a local brief panel, keep submission disabled.
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
  }

  // Prefill the service selector when someone follows a service-specific enquiry link.
  const serviceSelect = document.getElementById('service');
  const requestedService = new URLSearchParams(window.location.search).get('service');
  const serviceOptions = {
    studio: 'Akili Studio — Product design & digital experiences',
    systems: 'Akili Systems — Software & platforms',
    ai: 'Akili AI — AI & automation',
    security: 'Akili Secure — Cybersecurity',
    edge: 'Akili Edge — IoT & embedded systems'
  };
  if (serviceSelect && requestedService && serviceOptions[requestedService]) {
    const matchingOption = [...serviceSelect.options].find(option => option.textContent.trim() === serviceOptions[requestedService]);
    if (matchingOption) serviceSelect.value = matchingOption.value || matchingOption.textContent;
  }
  if (copyButton && brief) {
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(brief.value);
        copyButton.textContent = 'Copied to clipboard';
        copyButton.setAttribute('aria-label', 'Enquiry brief copied to clipboard');
      } catch {
        brief.focus(); brief.select();
        copyButton.textContent = 'Text selected — copy it';
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
