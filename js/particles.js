;(function() {
  'use strict';

  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId = null;
  let mouseX = -1000;
  let mouseY = -1000;

  const CONFIG = {
    count: 100,
    maxDistance: 150,
    particleRadius: 2,
    speed: 0.6,
    lineOpacity: 0.15,
    color: 'rgba(139, 92, 246, 0.9)',
    lineColor: 'rgba(139, 92, 246, 1)',
  };

  class Particle {
    constructor(w, h) {
      this.reset(w, h);
    }

    reset(w, h) {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * CONFIG.speed * 2;
      this.vy = (Math.random() - 0.5) * CONFIG.speed * 2;
      this.radius = CONFIG.particleRadius + Math.random() * 1.5;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = 0.02 + Math.random() * 0.03;
    }

    update(w, h) {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;

      this.x = Math.max(0, Math.min(w, this.x));
      this.y = Math.max(0, Math.min(h, this.y));
      this.pulse += this.pulseSpeed;
    }

    draw(ctx) {
      const r = this.radius + Math.sin(this.pulse) * 0.5;
      ctx.beginPath();
      ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
      ctx.fillStyle = CONFIG.color;
      ctx.fill();
    }
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
  }

  function init(w, h) {
    particles = [];
    for (let i = 0; i < CONFIG.count; i++) {
      particles.push(new Particle(w, h));
    }
  }

  function drawLines(ctx, w, h) {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.maxDistance) {
          const alpha = (1 - dist / CONFIG.maxDistance) * CONFIG.lineOpacity;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function connectToMouse(p) {
    const dx = p.x - mouseX;
    const dy = p.y - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = CONFIG.maxDistance * 1.5;

    if (dist < maxDist) {
      const alpha = (1 - dist / maxDist) * CONFIG.lineOpacity * 2;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouseX, mouseY);
      ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  function animate() {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;

    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.update(w, h);
      p.draw(ctx);
    }

    drawLines(ctx, w, h);

    if (mouseX > 0 && mouseY > 0) {
      for (const p of particles) {
        connectToMouse(p);
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  function handleMouse(e) {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  }

  function handleMouseLeave() {
    mouseX = -1000;
    mouseY = -1000;
  }

  function start() {
    const rect = canvas.getBoundingClientRect();
    resize();
    init(rect.width, rect.height);

    window.addEventListener('resize', () => {
      const r = canvas.getBoundingClientRect();
      resize();
      init(r.width, r.height);
    });

    canvas.addEventListener('mousemove', handleMouse);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    animate();
  }

  start();
})();
