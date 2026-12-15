// ===== Menu-ga mobile (hamburger) =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Xir menu-ga marka link la taabto
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ===== Header-ka hoos: hadhaaga marka la scroll gareeyo =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== Scroll reveal + skill bars =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');

    // Haddii uu yahay skill, buuxi bar-ka
    const fill = entry.target.querySelector('.bar-fill');
    if (fill) {
      const level = fill.dataset.level || 0;
      fill.style.width = level + '%';
      entry.target.querySelector('.skill-pct').textContent = level + '%';
    }
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Nav link active marka section la joogo =====
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ===== Sawirka haddii aanu weli la gelin: tus qoraalka placeholder =====
document.querySelectorAll('.photo-img, .project-img img').forEach(img => {
  img.addEventListener('error', () => { img.style.display = 'none'; });
});
// Placeholder-ku wuxuu ku dhex jiraa z-index -1; marka sawirka la qariyo waa muuqdaa:
document.querySelectorAll('.photo-placeholder').forEach(p => { p.style.zIndex = '0'; });

// ===== Sanadka footer-ka (si toos ah) =====
document.getElementById('year').textContent = new Date().getFullYear();