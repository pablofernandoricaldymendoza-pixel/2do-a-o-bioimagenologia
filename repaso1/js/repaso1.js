const SUBJECTS = [
  {
    code: 'INV-01',
    name: 'Metodología de la Investigación',
    path: './meto/meto.html',
    icon: '<path class="generic-pulse" d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'
  },
  {
    code: 'INF-01',
    name: 'Informática Aplicada',
    path: './info/info.html',
    icon: '<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/><path class="ecg-line" d="M7 10l2.5 2L12 8l2.5 4L17 9"/>'
  },
  {
    code: 'MED-01',
    name: 'Anatomía Humana Normal',
    path: './anato/anato.html',
    icon: '<circle cx="12" cy="5.5" r="2.2"/><line x1="12" y1="8" x2="12" y2="14.5"/><line x1="7.5" y1="10.5" x2="16.5" y2="10.5"/><line x1="12" y1="14.5" x2="9" y2="20"/><line x1="12" y1="14.5" x2="15" y2="20"/><line class="xray-scan" x1="3" y1="12" x2="21" y2="12"/>'
  },
  {
    code: 'MED-02',
    name: 'Embriología y Genética',
    path: './embrio/embrio.html',
    icon: '<g class="generic-pulse"><path d="M7 3c0 5 10 5 10 9s-10 4-10 9" stroke="#ff476c"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/><line x1="8.5" y1="6.5" x2="15.5" y2="6.5"/><line x1="8.5" y1="17.5" x2="15.5" y2="17.5"/></g>'
  },
  {
    code: 'MED-03',
    name: 'Histología Básica Normal',
    path: './histo/histo.html',
    icon: '<circle class="generic-pulse" cx="12" cy="12" r="5" stroke="#ff476c"/><circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="1.8" fill="#ff476c" stroke="none"/>'
  },
  {
    code: 'PAU-01',
    name: 'Primeros Auxilios',
    path: './pa/pa.html',
    icon: '<path class="generic-pulse" d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z" fill="rgba(255,36,77,0.22)"/>'
  },
  {
    code: 'TMB-01',
    name: 'Introducción a la Bioimagenología',
    path: './intro/intro.html',
    icon: '<circle cx="12" cy="12" r="9" opacity="0.45"/><circle class="generic-pulse" cx="12" cy="12" r="5" stroke="#ff476c"/><line class="xray-scan" x1="4" y1="12" x2="20" y2="12"/>'
  },
  {
    code: 'TMB-02',
    name: 'Física de las Radiaciones',
    path: './fis/fis.html',
    icon: '<circle cx="12" cy="12" r="2" fill="#ff476c" stroke="none"/><ellipse class="generic-pulse" cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" opacity="0.7"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-60 12 12)" opacity="0.7"/>'
  }
];

const grid = document.getElementById('cards-grid');
const searchInput = document.getElementById('search-input');
const toggleFxBtn = document.getElementById('toggle-fx');
const mobileNavBtns = document.querySelectorAll('.mobile-nav button.nav-btn');
const cursorGlow = document.getElementById('cursor-glow');

let fxEnabled = true;

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = SUBJECTS.filter(
    item =>
      item.name.toLowerCase().includes(query) ||
      item.code.toLowerCase().includes(query) ||
      item.path.toLowerCase().includes(query)
  );

  grid.innerHTML = filtered
    .map(
      (item, i) => `
      <a class="card" href="${item.path}" style="animation-delay: ${i * 0.05}s">
        <div class="card-top">
          <div class="card-icon">
            <svg viewBox="0 0 24 24">${item.icon}</svg>
          </div>
          <span class="card-badge">${item.code}</span>
        </div>
        <div>
          <h2 class="card-title">${item.name}</h2>
          <div class="card-path">${item.path}</div>
        </div>
      </a>
    `
    )
    .join('');

  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', e => {
      const rect = card.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      card.appendChild(ripple);
      setTimeout(() => ripple.remove(), 550);
    });
  });
}

if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('mousemove', e => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

searchInput.addEventListener('input', renderCards);

function toggleFx() {
  fxEnabled = !fxEnabled;
  if (toggleFxBtn) toggleFxBtn.textContent = fxEnabled ? 'FX: ON' : 'FX: OFF';
  canvas.style.opacity = fxEnabled ? '1' : '0';
  if (cursorGlow) cursorGlow.style.display = fxEnabled ? '' : 'none';
}

if (toggleFxBtn) toggleFxBtn.addEventListener('click', toggleFx);

mobileNavBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    if (action === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'search') {
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => searchInput.focus(), 250);
    } else if (action === 'fx') {
      toggleFx();
    }
  });
});

const canvas = document.getElementById('ember-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initParticles() {
  const isMobile = window.innerWidth <= 640;
  const count = isMobile ? 35 : 70;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.7,
    vy: -(Math.random() * 0.75 + 0.25),
    vx: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.75 + 0.25
  }));
}

function animate() {
  if (fxEnabled) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 52, 92, ${p.alpha})`;
      ctx.fill();
    }
  }
  requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

resizeCanvas();
initParticles();
renderCards();
animate();