/* ============================================
   DIGITAL PIXEL — MAIN JS
   ============================================ */
(function() {
  'use strict';

  // Mobile Nav
  const ham = document.getElementById('hamburger');
  const nav = document.getElementById('navLinks');
  if (ham && nav) {
    ham.addEventListener('click', function() {
      this.classList.toggle('active');
      nav.classList.toggle('active');
      document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        ham.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Navbar scroll
  const navbar = document.getElementById('navbar');
  function onScroll() {
    const y = window.pageYOffset || document.documentElement.scrollTop;
    if (navbar) navbar.classList.toggle('scrolled', y > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll buttons
  const topBtn = document.getElementById('scrollTop');
  const botBtn = document.getElementById('scrollBottom');
  function scrollBtns() {
    const y = window.pageYOffset || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (topBtn) topBtn.classList.toggle('visible', y > 400);
    if (botBtn) botBtn.classList.toggle('visible', y > 400 && y < max - 200);
  }
  window.addEventListener('scroll', scrollBtns, { passive: true });
  scrollBtns();
  if (topBtn) topBtn.addEventListener('click', function(e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  if (botBtn) botBtn.addEventListener('click', function(e) { e.preventDefault(); window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' }); });

  // Reveal on scroll
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function(el) { obs.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function(el) { el.classList.add('visible'); });
  }

  // Counter animation
  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(function(el) {
      if (el.dataset.animated) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        el.dataset.animated = 'true';
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 50));
        const timer = setInterval(function() {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current.toLocaleString() + suffix;
        }, 35);
      }
    });
  }
  window.addEventListener('scroll', animateCounters, { passive: true });
  setTimeout(animateCounters, 600);

  // Smooth scroll anchors
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight + 20 : 80;
        const pos = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    });
  });

  // Active nav
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    const href = a.getAttribute('href');
    if (href && (href === page || (page === '' && href === 'index.html'))) {
      a.classList.add('active-nav');
    }
  });

  // Form feedback
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function() {
      const btn = this.querySelector('button[type="submit"]');
      if (btn) { btn.textContent = 'Sending... ⏳'; btn.style.opacity = '0.7'; btn.disabled = true; }
    });
  }

})();
