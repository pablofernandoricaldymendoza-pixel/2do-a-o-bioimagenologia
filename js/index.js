const ICONS = {
  book: `
    <g class="mc-page-left">
      <path d="M12 5.5c-2.5-1.5-5.5-1.5-8 0v12.5c2.5-1.5 5.5-1.5 8 0z" fill="rgba(255,36,77,0.16)"/>
      <line x1="6.5" y1="9" x2="9.5" y2="9"/>
      <line x1="6.5" y1="12" x2="9.5" y2="12"/>
    </g>
    <g class="mc-page-right">
      <path d="M12 5.5c2.5-1.5 5.5-1.5 8 0v12.5c-2.5-1.5-5.5-1.5-8 0z" fill="rgba(255,245,247,0.08)"/>
      <line x1="14.5" y1="9" x2="17.5" y2="9"/>
      <line x1="14.5" y1="12" x2="17.5" y2="12"/>
    </g>
    <polygon class="mc-gem" points="12,2.5 14.5,5 12,7.5 9.5,5"/>
  `,
  xray: `
    <circle cx="12" cy="5.5" r="2.2"/>
    <line x1="12" y1="8" x2="12" y2="14.5"/>
    <line x1="8" y1="10.5" x2="12" y2="10"/>
    <line class="xray-arm" x1="12" y1="10" x2="18.5" y2="8.5"/>
    <line x1="12" y1="14.5" x2="9" y2="20"/>
    <line x1="12" y1="14.5" x2="15" y2="20"/>
    <line class="xray-scan" x1="3" y1="12" x2="21" y2="12"/>
  `,
  stats: `
    <line x1="4" y1="20" x2="20" y2="20"/>
    <line class="bar-1" x1="7" y1="18" x2="7" y2="9" stroke="#ff476c" stroke-width="2.6"/>
    <line class="bar-2" x1="12" y1="18" x2="12" y2="5" stroke="#fff5f7" stroke-width="2.6"/>
    <line class="bar-3" x1="17" y1="18" x2="17" y2="7" stroke="#ff476c" stroke-width="2.6"/>
  `,
  pill: `
    <g class="pill-float">
      <rect x="4" y="8.5" width="16" height="7" rx="3.5"/>
      <line x1="12" y1="8.5" x2="12" y2="15.5" stroke="#ff476c"/>
    </g>
  `,
  ecg: `
    <path d="M2 12h4l2.5-6 3.5 12 3-8 2 2h5" opacity="0.25"/>
    <path class="ecg-line" d="M2 12h4l2.5-6 3.5 12 3-8 2 2h5"/>
  `,
  mamo: `
    <line x1="4" y1="20" x2="20" y2="20"/>
    <line x1="17" y1="3.5" x2="17" y2="20"/>
    <path class="mamo-arm" d="M17 6.5l-7.5 3.5"/>
    <path d="M6.5 17.5c0-3.2 2-5.5 4.8-5.5 1.7 0 2.7 1 2.7 2.4v3.1z" fill="rgba(255,71,108,0.22)"/>
    <line class="mamo-beam" x1="10.5" y1="10" x2="10.5" y2="14.5"/>
  `,
  virus: `
    <g class="virus-core">
      <circle cx="12" cy="12" r="4.8"/>
      <line x1="12" y1="3" x2="12" y2="7.2"/><circle class="virus-dot" cx="12" cy="2.6" r="1.4"/>
      <line x1="12" y1="16.8" x2="12" y2="21"/><circle class="virus-dot" cx="12" cy="21.4" r="1.4"/>
      <line x1="3" y1="12" x2="7.2" y2="12"/><circle class="virus-dot" cx="2.6" cy="12" r="1.4"/>
      <line x1="16.8" y1="12" x2="21" y2="12"/><circle class="virus-dot" cx="21.4" cy="12" r="1.4"/>
      <line x1="5.6" y1="5.6" x2="8.6" y2="8.6"/><circle class="virus-dot" cx="5.2" cy="5.2" r="1.3"/>
      <line x1="15.4" y1="15.4" x2="18.4" y2="18.4"/><circle class="virus-dot" cx="18.8" cy="18.8" r="1.3"/>
      <line x1="18.4" y1="5.6" x2="15.4" y2="8.6"/><circle class="virus-dot" cx="18.8" cy="5.2" r="1.3"/>
      <line x1="8.6" y1="15.4" x2="5.6" y2="18.4"/><circle class="virus-dot" cx="5.2" cy="18.8" r="1.3"/>
    </g>
  `,
  bucky: `
    <rect x="18.5" y="3.5" width="2.4" height="17" rx="0.8" fill="rgba(255,71,108,0.35)"/>
    <g class="bucky-patient">
      <circle cx="12.5" cy="6.2" r="2"/>
      <line x1="12.5" y1="8.5" x2="12.5" y2="15"/>
      <line x1="12.5" y1="10.2" x2="17.8" y2="10.2"/>
      <line x1="12.5" y1="15" x2="10.2" y2="20.5"/>
      <line x1="12.5" y1="15" x2="14.8" y2="20.5"/>
    </g>
    <path class="bucky-beam" d="M3 8.5l15 3.5-15 3.5" opacity="0.5"/>
  `,
  dna: `
    <g class="dna-strand">
      <path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/>
      <path d="M17 3c0 5-10 5-10 9s10 4 10 9" stroke="#fff5f7"/>
      <line x1="8.5" y1="6.5" x2="15.5" y2="6.5"/>
      <line x1="8.5" y1="17.5" x2="15.5" y2="17.5"/>
    </g>
    <path class="photon-hit" d="M16 7l-4 5"/>
    <circle class="photon-burst" cx="12" cy="12" r="2.6"/>
  `,
  flask: `
    <g class="generic-pulse">
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>
      <line x1="7.5" y1="15" x2="16.5" y2="15" stroke="#ff476c"/>
    </g>
  `,
  star: `
    <polygon class="star-spin" points="12 2.5 14.9 8.8 21.8 9.6 16.7 14.3 18.1 21.1 12 17.7 5.9 21.1 7.3 14.3 2.2 9.6 9.1 8.8"/>
  `,
  atom: `
    <circle cx="12" cy="12" r="2" fill="#ff476c" stroke="none"/>
    <ellipse class="generic-pulse" cx="12" cy="12" rx="9" ry="3.8"/>
    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" opacity="0.7"/>
    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-60 12 12)" opacity="0.7"/>
  `,
  pc: `
    <rect x="3" y="4" width="18" height="12" rx="2"/>
    <line x1="8" y1="20" x2="16" y2="20"/>
    <line x1="12" y1="16" x2="12" y2="20"/>
    <path class="ecg-line" d="M7 10l2.5 2L12 8l2.5 4L17 9"/>
  `,
  cross: `
    <path class="generic-pulse" d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z" fill="rgba(255,36,77,0.2)"/>
  `,
  brain: `
    <circle cx="12" cy="12" r="7.5" stroke-dasharray="4 2"/>
    <path class="generic-pulse" d="M9 9.5a2 2 0 0 1 4 0v5a2 2 0 0 1-4 0z" stroke="#ff476c"/>
  `,
  wave: `
    <path class="generic-pulse" d="M3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0" stroke="#ff476c"/>
    <circle cx="12" cy="12" r="8" opacity="0.35"/>
  `,
  scanRing: `
    <circle cx="12" cy="12" r="9" opacity="0.45"/>
    <circle class="generic-pulse" cx="12" cy="12" r="5" stroke="#ff476c"/>
    <line class="xray-scan" x1="4" y1="12" x2="20" y2="12"/>
  `,
  tooth: `
    <path class="generic-pulse" d="M7 7c0-2.5 2-4 5-4s5 1.5 5 4c0 3-1 5-1.5 9-.2 1.8-1 3-2 3s-1.2-2-1.5-4c-.3 2-.5 4-1.5 4s-1.8-1.2-2-3C8 12 7 10 7 7z"/>
  `,
  shield: `
    <path class="generic-pulse" d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" fill="rgba(255,36,77,0.16)"/>
  `
};

const SECTIONS = [
  { id: '1er', title: '1er Año' },
  { id: '2do', title: '2do Año' },
  { id: '3er', title: '3er Año' },
  { id: '4to', title: '4to Año' },
  { id: 'repaso', title: 'Repasos' },
  { id: 'especial', title: 'Especiales' }
];

const ITEMS = [
  { name: 'INV-01: Metodología de la Investigación', path: './inv-01/', section: '1er', badge: 'INV-01', icon: ICONS.book },
  { name: 'INF-01: Informática Aplicada', path: './inf-01/', section: '1er', badge: 'INF-01', icon: ICONS.pc },
  { name: 'LIN-01: Inglés Técnico', path: './lin-01/', section: '1er', badge: 'LIN-01', icon: ICONS.book },
  { name: 'MED-01: Anatomía Humana Normal', path: './med-01/', section: '1er', badge: 'MED-01', icon: ICONS.xray },
  { name: 'MED-02: Embriología y Genética', path: './med-02/', section: '1er', badge: 'MED-02', icon: ICONS.dna },
  { name: 'MED-03: Histología Básica Normal', path: './med-03/', section: '1er', badge: 'MED-03', icon: ICONS.virus },
  { name: 'PAU-01: Primeros Auxilios', path: './pau-01/', section: '1er', badge: 'PAU-01', icon: ICONS.cross },
  { name: 'TMB-01: Introducción a la Bioimagenología', path: './tmb-01/', section: '1er', badge: 'TMB-01', icon: ICONS.scanRing },
  { name: 'TMB-02: Física de las Radiaciones', path: './tmb-02/', section: '1er', badge: 'TMB-02', icon: ICONS.atom },

  { name: 'Anatomía Radiológica I', path: 'anatoradio/anatoradio.html', section: '2do', badge: 'Rayos X', icon: ICONS.xray },
  { name: 'Bioestadística', path: 'bioest/bioest.html', section: '2do', badge: '2do Año', icon: ICONS.stats },
  { name: 'Farmacología Aplicada', path: 'farmacologia/farmacologia.html', section: '2do', badge: '2do Año', icon: ICONS.pill },
  { name: 'Fisiología y Biofísica', path: 'fisiobiofis/fisiobiofis.html', section: '2do', badge: '2do Año', icon: ICONS.ecg },
  { name: 'Mamografía y Densitometría Ósea', path: 'mamodenso/mamodenso.html', section: '2do', badge: 'Mamografía', icon: ICONS.mamo },
  { name: 'Patología General', path: 'patogen/patogen.html', section: '2do', badge: 'Virus', icon: ICONS.virus },
  { name: 'Radio 1', path: 'radioI/radioI.html', section: '2do', badge: 'Bucky Mural', icon: ICONS.bucky },
  { name: 'Bioquímica Aplicada', path: 'bioqui/bioqui.html', section: '2do', badge: 'Bioquímica', icon: ICONS.flask },
  { name: 'Radiobiología y Protección Radiológica', path: 'radiobio/radiobio.html', section: '2do', badge: 'Radiobio', icon: ICONS.dna },

  { name: 'MED-08: Semiología Radiológica Aplicada', path: './med-08/', section: '3er', badge: 'MED-08', icon: ICONS.xray },
  { name: 'MED-09: Salud Pública y Epidemiología', path: './med-09/', section: '3er', badge: 'MED-09', icon: ICONS.stats },
  { name: 'PSC-01: Psicología Aplicada', path: './psc-01/', section: '3er', badge: 'PSC-01', icon: ICONS.brain },
  { name: 'MED-10: Administración y Gestión en Salud', path: './med-10/', section: '3er', badge: 'MED-10', icon: ICONS.shield },
  { name: 'TMB-07: Radiología II', path: './tmb-07/', section: '3er', badge: 'TMB-07', icon: ICONS.bucky },
  { name: 'TMB-08: Radiología Dental - Maxilofacial', path: './tmb-08/', section: '3er', badge: 'TMB-08', icon: ICONS.tooth },
  { name: 'TMB-09: Radiología Veterinaria', path: './tmb-09/', section: '3er', badge: 'TMB-09', icon: ICONS.cross },
  { name: 'TMB-10: Anatomía Radiológica II', path: './tmb-10/', section: '3er', badge: 'TMB-10', icon: ICONS.xray },

  { name: 'TMB-11: Tomografía', path: './tmb-11/', section: '4to', badge: 'TMB-11', icon: ICONS.scanRing },
  { name: 'TMB-12: Resonancia Magnética Nuclear', path: './tmb-12/', section: '4to', badge: 'TMB-12', icon: ICONS.atom },
  { name: 'TMB-13: Ultrasonografía', path: './tmb-13/', section: '4to', badge: 'TMB-13', icon: ICONS.wave },
  { name: 'TMB-14: Medicina Nuclear', path: './tmb-14/', section: '4to', badge: 'TMB-14', icon: ICONS.atom },
  { name: 'TMB-15: Radioterapia', path: './tmb-15/', section: '4to', badge: 'TMB-15', icon: ICONS.dna },
  { name: 'TMB-16: Radiología Pediátrica', path: './tmb-16/', section: '4to', badge: 'TMB-16', icon: ICONS.cross },
  { name: 'TMB-17: Deontología y Radiología Forense', path: './tmb-17/', section: '4to', badge: 'TMB-17', icon: ICONS.shield },
  { name: 'TMB-19: Electromedicina Aplicada', path: './tmb-19/', section: '4to', badge: 'TMB-19', icon: ICONS.ecg },
  { name: 'TMB-20: Radiología Intervencionista', path: './tmb-20/', section: '4to', badge: 'TMB-20', icon: ICONS.bucky },

  { name: 'Repaso 1er Año', path: 'repaso1/repaso1.html', section: 'repaso', badge: 'Repaso 1°', featured: true, icon: ICONS.book },
  { name: 'Repaso 2do Año', path: 'repaso2/repaso2.html', section: 'repaso', badge: 'Repaso 2°', featured: true, icon: ICONS.book },
  { name: 'Repaso 3er Año', path: 'repaso3/repaso3.html', section: 'repaso', badge: 'Repaso 3°', featured: true, icon: ICONS.book },
  { name: 'Repaso 4to Año', path: 'repaso4/repaso4.html', section: 'repaso', badge: 'Repaso 4°', featured: true, icon: ICONS.book },
  { name: 'Skills', path: './skills/', section: 'especial', badge: 'Especial', icon: ICONS.star }
];

const container = document.getElementById('sections-container');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-pill[data-filter]');
const toggleFxBtn = document.getElementById('toggle-fx');
const mobileNavBtns = document.querySelectorAll('.mobile-nav .nav-btn');
const cursorGlow = document.getElementById('cursor-glow');

let activeFilter = 'all';
let fxEnabled = true;

function renderSections() {
  const query = searchInput.value.trim().toLowerCase();

  const html = SECTIONS
    .filter(sec => activeFilter === 'all' || sec.id === activeFilter)
    .map(sec => {
      const items = ITEMS.filter(item => {
        if (item.section !== sec.id) return false;
        return (
          item.name.toLowerCase().includes(query) ||
          item.path.toLowerCase().includes(query) ||
          item.badge.toLowerCase().includes(query)
        );
      });

      if (!items.length) return '';

      const cardsHtml = items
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

      return `
        <section class="section-block" id="sec-${sec.id}">
          <div class="section-header">
            <h2 class="section-title">${sec.title}</h2>
            <span class="section-count">${items.length}</span>
          </div>
          <div class="grid">${cardsHtml}</div>
        </section>
      `;
    })
    .join('');

  container.innerHTML = html;
}

if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('mousemove', e => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderSections();
  });
});

searchInput.addEventListener('input', renderSections);

function toggleFx() {
  fxEnabled = !fxEnabled;
  toggleFxBtn.textContent = fxEnabled ? 'FX: ON' : 'FX: OFF';
  canvas.style.opacity = fxEnabled ? '1' : '0';
  if (cursorGlow) cursorGlow.style.display = fxEnabled ? '' : 'none';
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
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
renderSections();
animate();