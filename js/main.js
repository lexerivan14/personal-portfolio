// Portfolio interactions. Vanilla JS; Bootstrap's bundle provides Collapse and Modal.
// Loaded at the end of <body>, so every element below already exists.

(() => {
  'use strict';

  // ---- Footer year ---------------------------------------------------------
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // ---- Manila local time ---------------------------------------------------
  const clock = document.getElementById('manila-time');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tick = () => {
      const now = new Date();
      clock.textContent = fmt.format(now);
      clock.dateTime = now.toISOString();
    };
    tick();
    // Minute resolution is enough; refresh every 15 s to stay close to the boundary.
    setInterval(tick, 15000);
  }

  // ---- Navbar: hairline once scrolled, close mobile menu on link tap ---------
  const nav = document.querySelector('.site-nav');
  const menu = document.getElementById('nav-links');

  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (menu && window.bootstrap) {
    const collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
    menu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (menu.classList.contains('show')) collapse.hide();
      });
    });
  }

  // ---- Highlight the nav link for the section in view ------------------------
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // A thin band across the upper-middle of the viewport decides which section is "current".
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // ---- Project demo videos (one shared modal) -------------------------------
  const modalEl = document.getElementById('video-modal');
  const player = document.getElementById('video-player');
  const modalTitle = document.getElementById('video-modal-title');

  if (modalEl && player && window.bootstrap) {
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

    document.querySelectorAll('.project-media[data-video]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        player.src = trigger.dataset.video;
        modalTitle.textContent = trigger.dataset.title || 'Demo';
        modal.show();
      });
    });

    modalEl.addEventListener('shown.bs.modal', () => {
      player.play().catch(() => {
        // Autoplay can be blocked; the visible controls let the visitor start it.
      });
    });

    // Stop playback and release the file when the modal closes.
    modalEl.addEventListener('hidden.bs.modal', () => {
      player.pause();
      player.removeAttribute('src');
      player.load();
    });
  }

  // ---- Contact: one email address drives both buttons -----------------------
  const contact = document.getElementById('contact-email');
  const emailLink = document.getElementById('email-link');
  const copyBtn = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');

  if (contact && contact.dataset.email) {
    const email = contact.dataset.email;
    if (emailLink) emailLink.href = `mailto:${email}`;

    if (copyBtn && copyStatus) {
      let resetTimer;
      const report = (message) => {
        copyStatus.textContent = message;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => { copyStatus.textContent = ''; }, 4000);
      };

      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(email);
          report('Email address copied');
        } catch {
          // Clipboard API unavailable (e.g. file:// or older browser): show the address instead.
          report(email);
        }
      });
    }
  }
})();
