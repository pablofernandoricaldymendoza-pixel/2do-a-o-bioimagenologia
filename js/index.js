const ITEMS = [
  {
    name: 'Anatoradio',
    path: './anatoradio/',
    category: 'materia',
    badge: 'Materia',
    icon: '<path d="M12 2v20M5 7h14M7 12h10M6 17h12"/>'
  },
  {
    name: 'Bioestadística',
    path: './bioestadistica/',
    category: 'materia',
    badge: 'Materia',
    icon: '<path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/>'
  },
  {
    name: 'Farmacología',
    path: './farmacologia/',
    category: 'materia',
    badge: 'Materia',
    icon: '<rect x="5" y="9" width="14" height="6" rx="3" transform="rotate(-45 12 12)"/><line x1="9.5" y1="9.5" x2="14.5" y2="14.5"/>'
  },
  {
    name: 'Fisio',
    path: './fisio/',
    category: 'materia',
    badge: 'Materia',
    icon: '<path d="M3 12h4l3-7 4 14 3-7h4"/>'
  },
  {
    name: 'Mamodenso',
    path: './mamodenso/',
    category: 'materia',
    badge: 'Materia',
    icon: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'
  },
  {
    name: 'Patología',
    path: './patologia/',
    category: 'materia',
    badge: 'Materia',
    icon: '<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8"/>'
  },
  {
    name: 'Radio 1',
    path: './radio1/',
    category: 'materia',
    badge: 'Materia',
    icon: '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/>'
  },
  {
    name: 'Radiobio / Bioqui',
    path: './radiobio/bioqui/',
    category: 'materia',
    badge: 'Subcarpeta',
    icon: '<path d="M6 3v6a6 6 0 0 0 12 0V3M6 21v-6a6 6 0 0 1 12 0v6"/>'
  },
  {
    name: 'Skills',
    path: './skills/',
    category: 'especial',
    badge: 'Especial',
    icon: '<polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9"/>'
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
      <a class="card" href="${item.path}">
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
  const count = isMobile ? 28 : 60;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.6,
    vy: -(Math.random() * 0.65 + 0.25),
    vx: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.7 + 0.2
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
      ctx.fillStyle = `rgba(255, 33, 71, ${p.alpha})`;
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