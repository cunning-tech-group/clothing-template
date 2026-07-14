// Cursor
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      ring.style.left = e.clientX + 'px';
      ring.style.top = e.clientY + 'px';
    }, 80);
  });

  // Sticky nav
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  // Mobile navigation
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-actions a');

  if (mobileMenuToggle) {
    const closeMenu = () => {
      nav.classList.remove('menu-open');
      document.body.classList.remove('nav-open');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
    };

    const openMenu = () => {
      nav.classList.add('menu-open');
      document.body.classList.add('nav-open');
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
      mobileMenuToggle.setAttribute('aria-label', 'Close navigation menu');
    };

    mobileMenuToggle.addEventListener('click', () => {
      if (nav.classList.contains('menu-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) closeMenu();
    });
  }
