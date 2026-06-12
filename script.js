/* ===================================================
   ROGER KAWÃ — PORTFOLIO SCRIPTS
   Canvas particles, scroll animations, parallax
   =================================================== */

'use strict';

// ===== NAVBAR: scroll & mobile toggle =====
(function() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
})();


// ===== HERO CANVAS: animated particle grid =====
(function() {
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouseX = 0, mouseY = 0;
  let animFrame;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    buildParticles();
  }

  function buildParticles() {
    particles = [];
    const cols = Math.floor(canvas.width / 80);
    const rows = Math.floor(canvas.height / 80);
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        particles.push({
          x: (i / cols) * canvas.width,
          y: (j / rows) * canvas.height,
          ox: (i / cols) * canvas.width,
          oy: (j / rows) * canvas.height,
          r: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.4 + 0.1,
          speed: Math.random() * 0.5 + 0.2,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  let t = 0;
  function draw() {
    t += 0.006;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      // Subtle float
      p.x = p.ox + Math.sin(t * p.speed + p.phase) * 6;
      p.y = p.oy + Math.cos(t * p.speed * 0.7 + p.phase) * 4;

      // Mouse repulsion
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120;
        p.x += dx * force * 0.08;
        p.y += dy * force * 0.08;
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const ex = p.x - q.x;
        const ey = p.y - q.y;
        const ed = Math.sqrt(ex * ex + ey * ey);
        if (ed < 90) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          const alpha = (1 - ed / 90) * 0.08;
          ctx.strokeStyle = `rgba(108, 99, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Draw dots
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(108, 99, 255, ${p.alpha})`;
      ctx.fill();
    }

    animFrame = requestAnimationFrame(draw);
  }

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });
  canvas.addEventListener('mouseleave', () => {
    mouseX = -9999;
    mouseY = -9999;
  });

  resize();
  draw();
  window.addEventListener('resize', resize, { passive: true });

  // Fade canvas out on scroll
  window.addEventListener('scroll', () => {
    const scrollFraction = window.scrollY / (window.innerHeight * 0.6);
    canvas.style.opacity = Math.max(0, 1 - scrollFraction);
  }, { passive: true });
})();


// ===== HERO ORBS: subtle scroll parallax =====
(function() {
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  const orb3 = document.querySelector('.orb-3');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (orb1) orb1.style.transform = `translateY(${sy * 0.18}px) translateX(${sy * 0.06}px)`;
    if (orb2) orb2.style.transform = `translateY(${-sy * 0.12}px) translateX(${-sy * 0.04}px)`;
    if (orb3) orb3.style.transform = `translate(-50%, calc(-50% + ${sy * 0.08}px))`;
  }, { passive: true });
})();


// ===== HERO CONTENT: entry animation =====
(function() {
  const reveals = document.querySelectorAll('.hero-content .reveal-up');
  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${0.15 + i * 0.12}s`;
    setTimeout(() => el.classList.add('visible'), 200 + i * 80);
  });
})();


// ===== INTERSECTION OBSERVER: section reveals =====
(function() {
  const revealEls = document.querySelectorAll(
    '.section .reveal-up, .section .reveal-left, .section .reveal-right'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate skill bars
        if (entry.target.classList.contains('skill-card')) {
          entry.target.classList.add('animated');
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px',
  });

  revealEls.forEach(el => observer.observe(el));
})();


// ===== SCROLL PARALLAX: horizontal text drift =====
(function() {
  // Floating decorative elements drift on scroll
  const wsOrb1 = document.querySelector('.ws-orb-1');
  const wsOrb2 = document.querySelector('.ws-orb-2');
  const wsTrophy = document.querySelector('.ws-trophy');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;

    if (wsOrb1) wsOrb1.style.transform = `translateY(${sy * 0.05}px)`;
    if (wsOrb2) wsOrb2.style.transform = `translateY(${-sy * 0.04}px)`;

    // WorldSkills trophy subtle float on scroll
    if (wsTrophy) {
      const rect = wsTrophy.closest('.worldskills-section').getBoundingClientRect();
      const progress = 1 - rect.top / window.innerHeight;
      if (progress > 0 && progress < 2) {
        const offset = (progress - 0.5) * 20;
        wsTrophy.style.transform = `translateY(${offset}px)`;
      }
    }
  }, { passive: true });
})();


// ===== PROJECT CARDS: scroll depth effect =====
(function() {
  const cards = document.querySelectorAll('.project-card');

  window.addEventListener('scroll', () => {
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh && rect.bottom > 0) {
        const progress = (vh - rect.top) / (vh + rect.height);
        const clampedProgress = Math.max(0, Math.min(1, progress));
        // Subtle vertical offset while scrolling through
        const offset = (0.5 - clampedProgress) * 14;
        card.style.setProperty('--scroll-offset', `${offset}px`);
      }
    });
  }, { passive: true });
})();


// ===== SKILL CARDS: mouse tilt =====
(function() {
  const cards = document.querySelectorAll('.skill-card, .contact-card, .about-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const rotX = dy * -5;
      const rotY = dx * 6;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px) scale(1.01)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


// ===== SMOOTH ACTIVE NAV LINKS =====
(function() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-40% 0px -40% 0px',
    threshold: 0,
  });

  sections.forEach(s => observer.observe(s));
})();


// ===== MARQUEE: pause on hover =====
(function() {
  const track = document.querySelector('.marquee-track');
  if (!track) return;
  track.parentElement.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });
  track.parentElement.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
})();


// ===== SCROLL-SYNCED: hero text scale =====
(function() {
  const heroName = document.querySelector('.hero-name');
  if (!heroName) return;

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    const vh = window.innerHeight;
    if (sy < vh) {
      const scale = 1 - (sy / vh) * 0.06;
      const opacity = 1 - (sy / vh) * 0.6;
      const translateY = sy * 0.25;
      heroName.style.transform = `scale(${scale}) translateY(${translateY}px)`;
      heroName.style.opacity = opacity;
    }
  }, { passive: true });
})();


// ===== HORIZONTAL SCROLL MARQUEE on About =====
// Creates a subtle horizontal drift effect on the about stats
(function() {
  const stats = document.querySelector('.about-stats');
  if (!stats) return;

  window.addEventListener('scroll', () => {
    const rect = stats.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top < vh && rect.bottom > 0) {
      const progress = (vh - rect.top) / vh;
      const offset = (progress - 0.5) * -20;
      stats.style.transform = `translateX(${offset}px)`;
    }
  }, { passive: true });
})();


// ===== COUNT-UP animation on stats =====
(function() {
  const statNumbers = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const raw = el.textContent.trim();
        const numMatch = raw.match(/\d+/);
        if (!numMatch) return;
        const target = parseInt(numMatch[0]);
        const prefix = raw.replace(/[\d+]+/, '');
        const duration = 1200;
        const start = performance.now();

        function step(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          el.textContent = raw.replace(numMatch[0], current);
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = raw;
        }

        requestAnimationFrame(step);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
})();
