const ITEMS = [
  {
    name: 'Repasar 1er Año',
    path: './repasar-1er-anio/',
    category: 'repaso',
    badge: 'Destacado',
    featured: true,
    icon: `
      <g class="review-book">
        <path d="M4 18V6a2 2 0 0 1 2-2h5v14H6a2 2 0 0 0-2 2z"/>
        <path d="M20 18V6a2 2 0 0 0-2-2h-5v14h5a2 2 0 0 1 2 2z"/>
      </g>
      <path class="review-spark" d="M12 1v2M7 2.5l1.2 1.2M17 2.5l-1.2 1.2"/>
    `
  },
  {
    name: 'Anatoradio',
    path: './anatoradio/',
    category: 'materia',
    badge: 'Rayos X',
    icon: `
      <circle cx="12" cy="5.5" r="2.2"/>
      <line x1="12" y1="8" x2="12" y2="14.5"/>
      <line x1="8" y1="10.5" x2="12" y2="10"/>
      <line class="xray-arm" x1="12" y1="10" x2="18.5" y2="8.5"/>
      <line x1="12" y1="14.5" x2="9" y2="20"/>
      <line x1="12" y1="14.5" x2="15" y2="20"/>
      <line class="xray-scan" x1="3" y1="12" x2="21" y2="12"/>
    `
  },
  {
    name: 'Bioestadística',
    path: './bioestadistica/',
    category: 'materia',
    badge: 'Materia',
    icon: `
      <line x1="4" y1="20" x2="20" y2="20"/>
      <line class="bar-1" x1="7" y1="18" x2="7" y2="9" stroke="#ff476c" stroke-width="2.6"/>
      <line class="bar-2" x1="12" y1="18" x2="12" y2="5" stroke="#fff5f7" stroke-width="2.6"/>
      <line class="bar-3" x1="17" y1="18" x2="17" y2="7" stroke="#ff476c" stroke-width="2.6"/>
    `
  },
  {
    name: 'Farmacología',
    path: './farmacologia/',
    category: 'materia',
    badge: 'Materia',
    icon: `
      <g class="pill-float">
        <rect x="4" y="8.5" width="16" height="7" rx="3.5"/>
        <line x1="12" y1="8.5" x2="12" y2="15.5" stroke="#ff476c"/>
      </g>
    `
  },
  {
    name: 'Fisio',
    path: './fisio/',
    category: 'materia',
    badge: 'Materia',
    icon: `
      <path d="M2 12h4l2.5-6 3.5 12 3-8 2 2h5" opacity="0.25"/>
      <path class="ecg-line" d="M2 12h4l2.5-6 3.5 12 3-8 2 2h5"/>
    `
  },
  {
    name: 'Mamodenso',
    path: './mamodenso/',
    category: 'materia',
    badge: 'Materia',
    icon: `
      <circle cx="12" cy="12" r="8.5" opacity="0.45"/>
      <circle class="mamo-ring" cx="12" cy="12" r="5"/>
      <circle cx="12" cy="12" r="1.8" fill="#ff476c" stroke="none"/>
    `
  },
  {
    name: 'Patología',
    path: './patologia/',
    category: 'materia',
    badge: 'Materia',
    icon: `
      <g class="path-cell">
        <circle cx="12" cy="12" r="6"/>
        <path d="M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5M5.3 5.3l2.4 2.4M16.3 16.3l2.4 2.4M18.7 5.3l-2.4 2.4M7.7 16.3l-2.4 2.4"/>
      </g>
      <circle class="path-dot" cx="12" cy="12" r="2.2"/>
    `
  },
  {
    name: 'Radio 1',
    path: './radio1/',
    category: 'materia',
    badge: 'Materia',
    icon: `
      <circle cx="12" cy="12" r="2" fill="#ff476c" stroke="none"/>
      <path class="radio-wave" d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"/>
      <path class="radio-wave radio-wave-outer" d="M19.2 4.8a10.2 10.2 0 0 1 0 14.4M4.8 19.2a10.2 10.2 0 0 1 0-14.4"/>
    `
  },
  {
    name: 'Radiobio / Bioqui',
    path: './radiobio/bioqui/',
    category: 'materia',
    badge: 'Subcarpeta',
    icon: `
      <g class="dna-strand">
        <path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/>
        <path d="M17 3c0 5-10 5-10 9s10 4 10 9" stroke="#fff5f7"/>
        <line x1="8.5" y1="6.5" x2="15.5" y2="6.5"/>
        <line x1="8.5" y1="17.5" x2="15.5" y2="17.5"/>
      </g>
    `
  },
  {
    name: 'Skills',
    path: './skills/',
    category: 'especial',
    badge: 'Especial',
    icon: `
      <polygon class="star-spin" points="12 2.5 14.9 8.8 21.8 9.6 16.7 14.3 18.1 21.1 12 17.7 5.9 21.1 7.3 14.3 2.2 9.6 9.1 8.8"/>
    `
  }
];

const grid = document.getElementById('cards-grid');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-pill[data-filter]');
const toggleFxBtn = document.getElementById('toggle-fx');
const mobileNavBtns = document.querySelectorAll('.mobile-nav .nav-btn');

let activeFilter = 'all';
let fxEnabled = true;

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = ITEMS.filter(item => {
    const matchCategory = activeFilter === 'all' || item.category === activeFilter;
    const matchText =
      item.name.toLowerCase().includes(query) ||
      item.path.toLowerCase().includes(query);
    return matchCategory && matchText;
  });

  grid.innerHTML = filtered
    .map(
      item => `
      <a class="card${item.featured ? ' featured' : ''}" href="${item.path}">
        <div class="card-top">
          <div class="card-icon">
            <svg viewBox="0 0 24 24">${item.icon}</svg>
          </div>
          <span class="card-badge">${item.badge}</span>
        </div>
        <div>
          <h2 class="card-title">${item.name}</h2>
          <div class="card-path">${item.path}</div>
        </div>
      </a>
    `
    )
    .join('');
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderCards();
  });
});

searchInput.addEventListener('input', renderCards);

function toggleFx() {
  fxEnabled = !fxEnabled;
  toggleFxBtn.textContent = fxEnabled ? 'FX: ON' : 'FX: OFF';
  canvas.style.opacity = fxEnabled ? '1' : '0';
}

toggleFxBtn.addEventListener('click', toggleFx);

mobileNavBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    mobileNavBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const action = btn.dataset.action;

    if (action === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'materias') {
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
  const count = isMobile ? 35 : 75;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.4 + 0.7,
    vy: -(Math.random() * 0.8 + 0.3),
    vx: (Math.random() - 0.5) * 0.45,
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