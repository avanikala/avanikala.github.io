(() => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Navbar background on scroll
  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });

  // Active nav link highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  const linkMap = new Map();
  navLinks.querySelectorAll('a[href^="#"]').forEach(a => {
    linkMap.set(a.getAttribute('href').slice(1), a);
  });

  const setActiveLink = () => {
    const scrollPos = window.scrollY + 120;
    let current = '';
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) current = section.id;
    });
    linkMap.forEach((link, id) => {
      link.classList.toggle('active', id === current);
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });

  // Fade-in on scroll via IntersectionObserver
  const fadeTargets = document.querySelectorAll(
    '.section-title, .about-text, .about-details, .skill-category, .timeline-item, .project-card, .contact-card, .contact-intro'
  );
  fadeTargets.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeTargets.forEach(el => observer.observe(el));

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
