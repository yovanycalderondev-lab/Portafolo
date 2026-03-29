/* ══════════════════════════════════════
   YOVANY CALDERÓN — PORTAFOLIO
   script.js
   ══════════════════════════════════════ */
 
'use strict';
 
// ── CUSTOM CURSOR ──────────────────────
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0;
let curX = 0, curY = 0;
 
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});
 
(function animateCursor() {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  cursor.style.left = curX + 'px';
  cursor.style.top  = curY + 'px';
  requestAnimationFrame(animateCursor);
})();
 
document.querySelectorAll('a, button, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%,-50%) scale(1.6)');
  el.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%,-50%) scale(1)');
});
 
// ── PARTICLES CANVAS ──────────────────
const canvas = document.getElementById('bg');
const ctx    = canvas.getContext('2d');
 
function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
 
const PARTICLE_COUNT = 60;
const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
  x:  Math.random() * canvas.width,
  y:  Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 0.35,
  vy: (Math.random() - 0.5) * 0.35,
  r:  Math.random() * 1.2 + 0.4,
  o:  Math.random() * 0.35 + 0.08,
  color: Math.random() > 0.5 ? '0,255,163' : '0,200,255'
}));
 
function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
 
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.o})`;
    ctx.fill();
  });
 
  // Draw connection lines between close particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,255,163,${0.06 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
 
  requestAnimationFrame(drawParticles);
}
drawParticles();
 
// ── NAVBAR ────────────────────────────
const navbar     = document.getElementById('navbar');
const navToggle  = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks   = document.querySelectorAll('.nav-links a');
const sections   = document.querySelectorAll('section[id]');
 
// Scroll shadow on nav
window.addEventListener('scroll', () => {
  navbar.style.borderBottomColor = window.scrollY > 10
    ? 'rgba(0,255,163,0.12)'
    : 'rgba(0,255,163,0.06)';
}, { passive: true });
 
// Active link on scroll
function setActiveLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();
 
// Mobile toggle
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
 
// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});
 
// Smooth scroll for ALL anchor links (fixes nav)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72');
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
 
// ── SCROLL REVEAL ─────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
 
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
 
// ── SKILL BARS ────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.classList.add('animate');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
 
document.querySelectorAll('.skill-group').forEach(g => skillObserver.observe(g));
 
// ── CONTACT FORM ──────────────────────
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');
 
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  btn.textContent = 'Enviando...';
  btn.disabled = true;
 
  setTimeout(() => {
    contactForm.reset();
    btn.innerHTML = '<span class="btn-text">Enviar mensaje</span><span class="btn-icon">→</span>';
    btn.disabled = false;
    formSuccess.style.display = 'block';
    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  }, 800);
});
 
// ── HERO TYPING EFFECT ────────────────
// Subtle: cycle through the "estado" value in code block
const estadoEl = document.querySelector('.str:last-of-type');
if (estadoEl) {
  const phrases = [
    '"construyendo el futuro 🚀"',
    '"resolviendo problemas reales 🔧"',
    '"buscando pasantías 👀"',
    '"aprendiendo sin parar 📡"',
  ];
  let pi = 0;
  setInterval(() => {
    pi = (pi + 1) % phrases.length;
    estadoEl.style.opacity = '0';
    estadoEl.style.transition = 'opacity 0.3s';
    setTimeout(() => {
      estadoEl.textContent = phrases[pi];
      estadoEl.style.opacity = '1';
    }, 320);
  }, 3000);
}
if (window.innerWidth < 768) {
  document.body.style.cursor = 'auto';
  document.getElementById('cursor').style.display = 'none';
  document.getElementById('cursorDot').style.display = 'none';
}