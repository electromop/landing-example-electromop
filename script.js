// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Intersection reveal
const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.18 });

document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

// Subtle tilt for tile cards
const tiltElements = document.querySelectorAll('.tilt');
tiltElements.forEach((el) => {
  const strength = 8;
  let frame = null;
  function onMove(e) {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * strength;
    const ry = (x - 0.5) * strength;
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
  }
  function onLeave() {
    if (frame) cancelAnimationFrame(frame);
    el.style.transform = '';
  }
  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', onLeave);
});

// Parallax for hero tile stack
const tileStack = document.querySelector('.tile-stack');
if (tileStack) {
  // enable idle animation
  tileStack.classList.add('animate');
  const tiles = tileStack.querySelectorAll('.tile');
  let raf;
  function onPointerMove(e) {
    const rect = tileStack.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width; // -0.5..0.5
    const dy = (e.clientY - cy) / rect.height;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      tiles.forEach((t, i) => {
        const depth = 1 + i * 0.25; // 1, 1.25, 1.5
        t.style.setProperty('--rx', `${-dy * 4 * depth}deg`);
        t.style.setProperty('--ry', `${dx * 6 * depth}deg`);
      });
    });
  }
  function onLeave() {
    if (raf) cancelAnimationFrame(raf);
    tiles.forEach((t) => {
      t.style.setProperty('--rx', `0deg`);
      t.style.setProperty('--ry', `0deg`);
    });
  }
  window.addEventListener('mousemove', onPointerMove);
  tileStack.addEventListener('mouseleave', onLeave);
}

// Lead form handling (demo only)
const form = document.getElementById('lead-form');
const toast = document.getElementById('toast');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const required = ['name', 'phone', 'email'];
  for (const key of required) {
    const value = (data.get(key) || '').toString().trim();
    if (!value) {
      showToast('Пожалуйста, заполните обязательные поля.');
      return;
    }
  }
  const agreeEl = document.getElementById('agree');
  const isAgreed = agreeEl && agreeEl instanceof HTMLInputElement ? agreeEl.checked : false;
  if (!isAgreed) {
    showToast('Подтвердите согласие с политикой конфиденциальности.');
    return;
  }
  // Imitate async send
  showToast('Заявка отправлена. Мы свяжемся с вами в ближайшее время.');
  form.reset();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  if (showToast._t) clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}


