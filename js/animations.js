;(function() {
  'use strict';

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal, .reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-fade-down, .reveal-scale');
    if (!els.length) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    els.forEach(el => obs.observe(el));
  }

  function initStaggerReveal() {
    const containers = document.querySelectorAll('.stagger-children');
    if (!containers.length) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    containers.forEach(el => obs.observe(el));
  }

  function initTimelineReveal() {
    const items = document.querySelectorAll('.timeline-item');
    if (!items.length) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });

    items.forEach(el => obs.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          if (isNaN(target)) return;
          animateCounter(el, target);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => obs.observe(el));
  }

  function animateCounter(element, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      element.textContent = current + (target > 10 ? '+' : '');
      if (progress < 1) requestAnimationFrame(update);
      else element.textContent = target + (target > 10 ? '+' : '');
    }

    requestAnimationFrame(update);
  }

  function initSkillBars() {
    const bars = document.querySelectorAll('.skill-bar-fill');
    if (!bars.length) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.getAttribute('data-width');
          if (width) {
            bar.style.width = width + '%';
            bar.classList.add('animated');
          }
          obs.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(el => obs.observe(el));
  }

  function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return;

    const words = ['Africa.', 'Nigeria.', 'Everyone.', 'the Future.', 'Businesses.'];
    let wordIndex = 0, charIndex = 0, isDeleting = false, isPaused = false;

    function type() {
      const currentWord = words[wordIndex];

      if (isPaused) {
        setTimeout(() => { isPaused = false; isDeleting = true; type(); }, 2000);
        return;
      }

      if (!isDeleting) {
        el.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
          isPaused = true;
          setTimeout(type, 2000);
          return;
        }
        setTimeout(type, 80 + Math.random() * 50);
      } else {
        el.textContent = currentWord.substring(0, charIndex);
        charIndex--;
        if (charIndex < 0) {
          isDeleting = false;
          charIndex = 0;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(type, 300);
          return;
        }
        setTimeout(type, 40 + Math.random() * 30);
      }
    }

    setTimeout(type, 1500);
  }

  /* ========== 3D TILT EFFECT ========== */
  function initTiltEffect() {
    const cards = document.querySelectorAll('.project-card, .service-card, .skill-category');

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ========== SPARKLE ON CLICK ========== */
  function initSparkles() {
    const container = document.createElement('div');
    container.className = 'sparkle-container';
    document.body.appendChild(container);

    document.addEventListener('click', (e) => {
      const count = 8;
      for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        const angle = (i / count) * Math.PI * 2;
        const distance = 30 + Math.random() * 40;
        sparkle.style.left = (e.clientX + Math.cos(angle) * distance) + 'px';
        sparkle.style.top = (e.clientY + Math.sin(angle) * distance) + 'px';
        sparkle.style.width = (3 + Math.random() * 4) + 'px';
        sparkle.style.height = sparkle.style.width;
        container.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
      }
    });
  }

  /* ========== CURSOR FOLLOWER ========== */
  function initCursorFollower() {
    const isMobile = 'ontouchstart' in window;
    if (isMobile) return;

    const follower = document.createElement('div');
    follower.className = 'cursor-follower';
    document.body.appendChild(follower);

    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;
    let visible = false;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        follower.classList.add('visible');
        currentX = mouseX;
        currentY = mouseY;
      }
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      follower.classList.remove('visible');
    });

    function animate() {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;
      follower.style.transform = `translate(${currentX - 6}px, ${currentY - 6}px)`;
      requestAnimationFrame(animate);
    }

    animate();
  }

  /* ========== SCROLL PROGRESS BAR ========== */
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      bar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ========== PARALLAX HERO ========== */
  function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroContent = hero.querySelector('.hero-content');
      if (heroContent && scrollY < hero.offsetHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
        heroContent.style.opacity = 1 - (scrollY / hero.offsetHeight) * 0.5;
      }
    }, { passive: true });
  }

  function init() {
    initScrollReveal();
    initStaggerReveal();
    initTimelineReveal();
    initCounters();
    initSkillBars();
    initTypewriter();
    initTiltEffect();
    initSparkles();
    initCursorFollower();
    initScrollProgress();
    initParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
