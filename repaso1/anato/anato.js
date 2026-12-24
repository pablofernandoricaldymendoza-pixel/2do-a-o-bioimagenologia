const temas = [
  [
    'Planos, ejes y términos anatómicos',
    'bases',
    'planos',
    'sagital coronal frontal transversal axial proximal distal medial lateral',
    '<circle cx="32" cy="32" r="8"/><g class="gira"><ellipse class="azul" cx="32" cy="32" rx="28" ry="10"/><ellipse class="rojo" cx="32" cy="32" rx="10" ry="28"/><path class="ama" d="M4 4l56 56"/></g>'
  ],
  [
    'Osteología',
    'locomotor',
    'osteologia',
    'huesos esqueleto columna vertebral cráneo tórax costillas extremidades',
    '<g class="baila"><path fill="#fff" stroke="none" d="M32 2c-12 0-13 13-6 16v4h12v-4c7-3 6-16-6-16z"/><path stroke="#000" stroke-width="4" d="M28 11h.1M36 11h.1"/><path d="M32 23v19M23 27q9 4 18 0M24 33q8 4 16 0M25 39q7 3 14 0M24 45l8-3 8 3M23 26L11 34 8 20M41 26l12-2 3-14M27 46l-8 8 3 9M37 46l9 7-4 10"/></g>'
  ],
  [
    'Articulaciones principales',
    'locomotor',
    'articulaciones',
    'hombro codo muñeca cadera rodilla tobillo sinovial',
    '<path stroke-width="9" d="M10 6L28 30"/><circle class="rojo late" cx="31" cy="35" r="10"/><circle cx="31" cy="35" r="3"/><g class="flex" style="transform-origin:left center!important"><path stroke-width="9" d="M42 36l18 2"/></g><path class="rojo flujo" d="M14 40q6 22 30 14"/>'
  ],
  [
    'Músculos principales',
    'locomotor',
    'musculos',
    'bíceps tríceps deltoides pectoral cuádriceps glúteo diafragma',
    '<path d="M4 46q8-8 14-6M4 60h30"/><path class="rojo late" fill="#7a0018" d="M16 40C22 20 40 24 44 42C40 58 22 56 16 40Z"/><path d="M34 60q18 0 18-20L46 16M44 42L36 18"/><path fill="#000" d="M35 18q-4-14 10-14t8 12q-8 6-18 2z"/><path class="rojo flujo" d="M22 40q10-10 18 2"/>'
  ],
  [
    'Sistema cardiovascular',
    'organos',
    'cardiovascular',
    'corazón arterias venas sangre aorta circulación',
    '<path class="rojo late" fill="#ff6b6b" d="M32 54C-4 30 14 2 32 20C50 2 68 30 32 54Z"/><path d="M6 32h14l5-10 8 22 6-12h19"/>'
  ],
  [
    'Sistema respiratorio',
    'organos',
    'respiratorio',
    'pulmones tráquea bronquios laringe alvéolos',
    '<path d="M32 4v24l-8 8M32 28l8 8"/><g class="respira"><path class="azul" d="M25 18C10 20 4 44 8 58q12 6 19-6V30M39 18c15 2 21 26 17 40q-12 6-19-6V30"/></g>'
  ],
  [
    'Sistema nervioso',
    'organos',
    'nervioso',
    'cerebro encéfalo médula espinal nervios neurona cerebelo',
    '<path class="ama late" d="M32 8C18 0 6 14 14 22C4 32 18 46 32 38C46 46 60 32 50 22C58 14 46 0 32 8ZM32 8v30"/><path class="ama flujo" d="M32 40v22M32 46L16 60M32 46l16 14"/>'
  ],
  [
    'Sistema digestivo',
    'organos',
    'digestivo',
    'estómago intestino esófago hígado páncreas boca colon',
    '<path d="M26 2v14"/><path class="rojo" fill="#7a0018" d="M26 16c2 8 16-6 20 8s-10 22-24 14c8-4 8-10 4-22z"/><path fill="#333" d="M6 22q14-10 20 0L8 34z"/><path class="ama flujo" d="M22 38c-12 4-8 12 4 10h20c12 0 12 9 0 9H20q-8 2-4 6"/>'
  ],
  [
    'Sistema urinario',
    'organos',
    'urinario',
    'riñón riñones uréter vejiga uretra nefrona orina',
    '<path class="rojo late" d="M18 6C4 6 4 32 18 32c10 0 2-10 2-13s8-13-2-13M46 6c14 0 14 26 0 26-10 0-2-10-2-13s-8-13 2-13"/><path class="ama flujo" d="M20 22q10 8 8 24M44 22q-10 8-8 24M32 56v8"/><circle class="ama" cx="32" cy="50" r="8"/>'
  ]
];

const lista = document.getElementById('lista');
const buscar = document.getElementById('buscar');
const toggleFxBtn = document.getElementById('toggle-fx');
const mobileNavBtns = document.querySelectorAll('.mobile-nav button.nav-btn');
const cursorGlow = document.getElementById('cursor-glow');

let filtro = 'todos';
let fxEnabled = true;

lista.innerHTML = temas
  .map(
    ([titulo, cat, archivo, claves, icono]) => `
    <a class="tema" href="anato-${archivo}.html" data-cat="${cat}" data-texto="${titulo} ${claves}">
      <svg viewBox="0 0 64 64" aria-hidden="true">${icono}</svg>
      <h2>${titulo}</h2>
      <p>${claves.split(' ').slice(0, 4).join(', ')}</p>
    </a>`
  )
  .join('');

const limpiar = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function actualizar() {
  const q = limpiar(buscar.value.trim());
  let n = 0;
  for (const t of lista.children) {
    const ver = (filtro === 'todos' || t.dataset.cat === filtro) && limpiar(t.dataset.texto).includes(q);
    t.style.display = ver ? '' : 'none';
    if (ver) n++;
  }
  document.getElementById('contador').textContent = n === 1 ? '1 tema' : n + ' temas';
  document.getElementById('vacio').hidden = n > 0;
}

buscar.addEventListener('input', actualizar);

document.querySelectorAll('[data-f]').forEach(b =>
  b.addEventListener('click', () => {
    filtro = b.dataset.f;
    document.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
    actualizar();
  })
);

actualizar();

[...lista.children].forEach((t, i) => {
  t.style.animationDelay = i * 80 + 'ms';
  t.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = t.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    t.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-4px)`;
  });
  t.addEventListener('pointerleave', () => {
    t.style.transform = '';
  });
});

if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener(
    'mousemove',
    e => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    },
    { passive: true }
  );
}

const canvas = document.getElementById('ember-canvas');
const ctx = canvas.getContext('2d');
let puntos = [];

function medir() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initPuntos() {
  const count = window.innerWidth <= 640 ? 35 : 70;
  puntos = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.6,
    vy: -(Math.random() * 0.75 + 0.25),
    vx: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.75 + 0.25
  }));
}

function animar() {
  if (fxEnabled) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of puntos) {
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
  requestAnimationFrame(animar);
}

function toggleFx() {
  fxEnabled = !fxEnabled;
  if (toggleFxBtn) toggleFxBtn.textContent = fxEnabled ? 'FX: ON' : 'FX: OFF';
  canvas.style.opacity = fxEnabled ? '1' : '0';
  if (cursorGlow) cursorGlow.style.display = fxEnabled ? '' : 'none';
}

if (toggleFxBtn) toggleFxBtn.addEventListener('click', toggleFx);

mobileNavBtns.forEach(btn =>
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    if (action === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'search') {
      buscar.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => buscar.focus(), 250);
    } else if (action === 'fx') {
      toggleFx();
    }
  })
);

window.addEventListener('resize', () => {
  medir();
  initPuntos();
});

medir();
initPuntos();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) animar();