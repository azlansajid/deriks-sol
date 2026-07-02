// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobile nav =====
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
navMobile.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navMobile.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

// ===== Count-up numbers =====
function formatNumber(n, decimals) {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const decimals = el.dataset.count.includes('.') ? 1 : 0;
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = prefix + formatNumber(value, decimals) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ===== Hero donut number =====
function animateDonutNumber() {
  const el = document.getElementById('donutNumber');
  const target = 300;
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-US');
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function drawDonut() {
  document.querySelectorAll('.donut-seg').forEach(seg => {
    const len = seg.dataset.len;
    const gap = seg.dataset.gap;
    seg.style.strokeDasharray = `${len} ${gap}`;
  });
}

// ===== Scroll reveal =====
const revealTargets = document.querySelectorAll(
  '.step, .segment-card, .stat, .sample-copy, .sample-preview, .ml-inner, .cta-inner'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => io.observe(el));

// Stat counters trigger on scroll into view
const statValues = document.querySelectorAll('.stat-value');
const statIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      statIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statValues.forEach(el => statIO.observe(el));

// ===== Hero visual: run on load =====
window.addEventListener('load', () => {
  requestAnimationFrame(() => {
    drawDonut();
    animateDonutNumber();
  });
});
