/**
 * MAIN.JS — Navbar, Mobile Menu, Form, Slider, Back-to-Top
 */

;(function() {
  'use strict';

  /* ============================================
     THEME SYSTEM — Dark/Light Mode with localStorage
     ============================================ */
  function initTheme() {
    const toggle = document.querySelector('.theme-toggle');
    const icon = toggle.querySelector('.theme-icon');
    const html = document.documentElement;
    const stored = localStorage.getItem('theme');

    if (stored) {
      html.setAttribute('data-theme', stored);
    } else {
      html.setAttribute('data-theme', 'dark');
    }

    updateThemeIcon();

    toggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon();
    });

    function updateThemeIcon() {
      const theme = html.getAttribute('data-theme');
      const i = icon.querySelector('i');
      if (i) {
        i.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
      }
    }
  }

  /* ============================================
     NAVBAR — Scroll effects & active section
     ============================================ */
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function onScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 150;
        const bottom = top + section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ============================================
     MOBILE MENU — Hamburger toggle
     ============================================ */
  function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = navLinks.querySelectorAll('a');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  /* ============================================
     TESTIMONIAL SLIDER — Auto-play with controls
     ============================================ */
  function initTestimonialSlider() {
    const track = document.querySelector('.testimonial-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dot');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    let autoSlideInterval;
    const AUTO_SLIDE_DELAY = 5000;

    function goTo(index) {
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function next() {
      goTo(currentIndex + 1);
    }

    function prev() {
      goTo(currentIndex - 1);
    }

    function startAutoSlide() {
      stopAutoSlide();
      autoSlideInterval = setInterval(next, AUTO_SLIDE_DELAY);
    }

    function stopAutoSlide() {
      if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
      }
    }

    prevBtn.addEventListener('click', () => { prev(); startAutoSlide(); });
    nextBtn.addEventListener('click', () => { next(); startAutoSlide(); });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'), 10);
        goTo(index);
        startAutoSlide();
      });
    });

    track.addEventListener('mouseenter', stopAutoSlide);
    track.addEventListener('mouseleave', startAutoSlide);

    startAutoSlide();
  }

  /* ============================================
     CONTACT FORM — Validation & submission
     ============================================ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      const fields = [
        { el: name, validate: (v) => v.trim().length >= 2 },
        { el: email, validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
        { el: message, validate: (v) => v.trim().length >= 10 },
      ];

      fields.forEach(({ el, validate }) => {
        const group = el.closest('.form-group');
        if (!validate(el.value)) {
          group.classList.add('error');
          isValid = false;
        } else {
          group.classList.remove('error');
        }
      });

      if (!isValid) return;

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        form.querySelector('.form-success').classList.add('show');
        form.querySelector('button[type="submit"]').style.display = 'none';
        form.querySelectorAll('input, textarea').forEach(el => el.value = '');
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 1500);
    });

    form.querySelectorAll('input, textarea').forEach(el => {
      el.addEventListener('input', () => {
        const group = el.closest('.form-group');
        if (group.classList.contains('error')) {
          group.classList.remove('error');
        }
      });
    });
  }

  /* ============================================
     BACK TO TOP — Scroll visibility
     ============================================ */
  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================
     FOOTER — Dynamic year
     ============================================ */
  function initFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  /* ============================================
     SMOOTH SCROLL — For anchor links (fallback)
     ============================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ============================================
     INIT ALL
     ============================================ */
  function init() {
    initTheme();
    initNavbar();
    initMobileMenu();
    initTestimonialSlider();
    initContactForm();
    initBackToTop();
    initFooterYear();
    initSmoothScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
