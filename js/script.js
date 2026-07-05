/**
 * Portfolio - Main Script
 * Modular JavaScript for Indu Parvathi Sujith's portfolio
 */

'use strict';

/* ============================================
   CONFIG
   ============================================ */
const CONFIG = {
  roles: [
    'Computational Biology Student',
    'Bioinformatics Enthusiast',
    'Python Developer',
    'Data Analytics Enthusiast',
    'Machine Learning Learner',
    'Aspiring Computational Biologist'
  ],
  typeSpeed: 80,
  deleteSpeed: 40,
  pauseTime: 2000
};

/* ============================================
   LOADER
   ============================================ */
const initLoader = () => {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });
};

/* ============================================
   THEME TOGGLE
   ============================================ */
const initTheme = () => {
  const toggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const saved = localStorage.getItem('theme') || 'light';

  html.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
  toggle.setAttribute('aria-pressed', saved === 'dark');

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    toggle.setAttribute('aria-pressed', next === 'dark');
    updateThemeIcon(next);
    initParticles();
  });
};

const updateThemeIcon = (theme) => {
  const icon = document.querySelector('#theme-toggle i');
  icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
};

/* ============================================
   TYPING ANIMATION
   ============================================ */
const initTyping = () => {
  const el = document.getElementById('typed-text');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const current = CONFIG.roles[roleIndex];

    if (!isDeleting) {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(type, CONFIG.pauseTime);
        return;
      }
      setTimeout(type, CONFIG.typeSpeed);
    } else {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % CONFIG.roles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, CONFIG.deleteSpeed);
    }
  };

  type();
};

/* ============================================
   SCROLL PROGRESS & BACK TO TOP
   ============================================ */
const initScroll = () => {
  const progress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    progress.style.width = `${percent}%`;
    progress.setAttribute('aria-valuenow', Math.round(percent));

    navbar.classList.toggle('scrolled', scrollTop > 50);
    backToTop.classList.toggle('visible', scrollTop > 400);
    backToTop.hidden = scrollTop <= 400;
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

/* ============================================
   ACTIVE NAV LINK
   ============================================ */
const initActiveNav = () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));

  // Close mobile nav on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const navMenu = document.getElementById('navMenu');
      if (navMenu.classList.contains('show')) {
        bootstrap.Collapse.getInstance(navMenu)?.hide();
      }
    });
  });
};

/* ============================================
   ANIMATED COUNTERS
   ============================================ */
const initCounters = () => {
  const counters = document.querySelectorAll('.stat-number');

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = isDecimal ? value.toFixed(1) : Math.floor(value);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
};

/* ============================================
   SKILL PROGRESS BARS
   ============================================ */
const initSkillBars = () => {
  const bars = document.querySelectorAll('.progress-fill');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = `${entry.target.dataset.width}%`;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach((bar) => observer.observe(bar));
};

/* ============================================
   PARTICLES.JS
   ============================================ */
const initParticles = () => {
  if (typeof particlesJS === 'undefined') return;

  const container = document.getElementById('particles-js');
  container.innerHTML = '';

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  particlesJS('particles-js', {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 800 } },
      color: { value: isDark ? '#4F46E5' : '#8B5CF6' },
      shape: { type: 'circle' },
      opacity: { value: 0.3, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 150,
        color: isDark ? '#06B6D4' : '#4F46E5',
        opacity: 0.15,
        width: 1
      },
      move: { enable: true, speed: 1.5, direction: 'none', random: true }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: true, mode: 'push' },
        resize: true
      }
    },
    retina_detect: true
  });
};

/* ============================================
   LAZY LOADING (fallback for older browsers)
   ============================================ */
const initLazyLoad = () => {
  if ('loading' in HTMLImageElement.prototype) return;

  const images = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        observer.unobserve(img);
      }
    });
  });
  images.forEach((img) => observer.observe(img));
};

/* ============================================
   CONTACT FORM (client-side validation)
   ============================================ */
const initContactForm = () => {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    // Replace with Formspree, Netlify Forms, or EmailJS integration
    alert('Thank you! Your message has been sent.');
    form.reset();
    form.classList.remove('was-validated');
  });
};

/* ============================================
   FOOTER YEAR
   ============================================ */
const initFooter = () => {
  document.getElementById('year').textContent = new Date().getFullYear();
};

/* ============================================
   AOS INIT
   ============================================ */
const initAOS = () => {
  AOS.init({
    duration: 700,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic',
    disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  });
};

/* ============================================
   INIT ALL
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initTyping();
  initScroll();
  initActiveNav();
  initCounters();
  initSkillBars();
  initParticles();
  initLazyLoad();
  initContactForm();
  initFooter();
  initAOS();
});
