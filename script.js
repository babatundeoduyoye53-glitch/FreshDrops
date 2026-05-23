/* FreshDrop — Shared JavaScript */

// ── Preloader (index.html only)
(function () {
  const pre = document.getElementById('preloader');

  // If no preloader on this page, do nothing — don't touch overflow
  if (!pre) return;

  document.body.style.overflow = 'hidden';

  function hidePreloader() {
    pre.classList.add('hide');
    document.body.style.overflow = '';
    setTimeout(() => { if (pre.parentNode) pre.remove(); }, 600);
  }

  if (document.readyState === 'complete') {
    setTimeout(hidePreloader, 800);
  } else {
    window.addEventListener('load', () => setTimeout(hidePreloader, 600));
    // Hard fallback — never block longer than 3s
    setTimeout(hidePreloader, 3000);
  }
})();

// ── Nav scroll effect
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Mobile nav
const hamburger = document.getElementById('hamburger');
const mobNav = document.getElementById('mobNav');
if (hamburger && mobNav) {
  hamburger.addEventListener('click', () => {
    mobNav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobNav.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  mobNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobNav.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

// ── Active nav link
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mob-nav a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
});

// ── Scroll reveal
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 90);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => revealObs.observe(el));

// ── FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Graceful image loading — fade in on load, hide if broken
document.querySelectorAll('img[src*="unsplash"]').forEach(img => {
  if (img.complete && img.naturalWidth > 0) {
    img.classList.add('loaded');
  } else {
    img.addEventListener('load', () => img.classList.add('loaded'));
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
  }
});