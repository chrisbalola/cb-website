/* Shared pieces for the social banner proposals.
   Each direction calls boot(render), where render(platformKey, spec) returns the inner HTML of one artboard.
   ?p=<key> shows one artboard at 0,0 (used by render.mjs to export PNGs); no parameter shows them all. */

/* Sizes are in CSS pixels; scale is the export pixel ratio. `safe` is the area every platform shows on every
   device, and `avoid` is where the profile picture sits on top of the banner. */
const PLATFORMS = {
  linkedin: {
    label: 'LinkedIn company page',
    w: 1128, h: 191, scale: 2,
    safe: { x: 214, y: 16, w: 880, h: 159 },
    avoid: { x: 0, y: 110, w: 200, h: 81 },
  },
  x: {
    label: 'X header',
    w: 1500, h: 500, scale: 2,
    safe: { x: 80, y: 60, w: 1340, h: 380 },
    avoid: { x: 0, y: 320, w: 400, h: 180 },
  },
  facebook: {
    label: 'Facebook page cover',
    w: 820, h: 312, scale: 2,
    safe: { x: 136, y: 20, w: 548, h: 272 },
    avoid: { x: 0, y: 250, w: 190, h: 62 },
  },
  youtube: {
    label: 'YouTube channel banner',
    w: 2560, h: 1440, scale: 1,
    safe: { x: 507, y: 509, w: 1546, h: 423 },
  },
};

const PRODUCTS = [
  { key: 'meneja', name: 'Meneja', status: 'live', line: 'Track money for yourself, your household or your business.', short: 'Money, home and business' },
  { key: 'talatala', name: 'Talatala', status: 'live', line: 'Professional photos from your selfies.', short: 'Studio photos from selfies' },
  { key: 'styleddoc', name: 'StyledDoc', status: 'soon', line: 'Turn plain documents into well-designed PDFs.', short: 'Plain docs to designed PDFs' },
];

const STATUS_LABEL = { live: 'Live', soon: 'Coming soon' };

const MARK_SRC = {
  meneja: 'assets/meneja-icon.png',
  talatala: 'assets/talatala-mark.svg',
  styleddoc: 'assets/styleddoc-mark.svg',
};

function tile(key, size, ring = 'ring') {
  return `<span class="tile ${key} ${ring}" style="width:${size}px;height:${size}px"><img src="${MARK_SRC[key]}" alt=""></span>`;
}

function chip(status, fontSize, onNavy = false) {
  const pad = `${fontSize * 0.5}px ${fontSize * 0.8}px`;
  return `<span class="chip ${status} ${onNavy ? 'on-navy' : ''}" style="font-size:${fontSize}px;padding:${pad}">${STATUS_LABEL[status]}</span>`;
}

function tagline(fontSize, { goldLast = true, goldDot = false, lines = 3 } = {}) {
  const end = goldDot ? 'succeed<b style="color:var(--gold)">.</b>' : 'succeed.';
  const last = `<span class="${goldLast ? 'gold' : ''}">Here to help you ${end}</span>`;
  const body = lines === 2
    ? `<span>Software made simple. Priced fair.</span>${last}`
    : `<span>Software made simple.</span><span>Priced fair.</span>${last}`;
  return `<h1 class="tagline" style="font-size:${fontSize}px">${body}</h1>`;
}

function logo(height, variant = 'reverse') {
  return `<img src="assets/emigisha-logo-${variant}.svg" alt="Emigisha" style="height:${height}px;display:block">`;
}

const BARS = [40, 62, 48, 80, 55, 92, 35];

function drawMeneja(onLight = false) {
  return `<div class="draw-meneja ${onLight ? 'on-light' : ''}"><div class="screen">
    <p class="period">This month</p>
    <p class="bal">48,250 <small>KES</small></p>
    <div class="bars">${BARS.map((b, i) => `<span class="${i === 5 ? 'hi' : ''}" style="height:${b}%"></span>`).join('')}</div>
    <div class="row"><span class="lab"><span class="ic">↓</span>Shop sales</span><b class="in">+12,400</b></div>
    <div class="row"><span class="lab"><span class="ic">↑</span>Stock</span><b>−6,800</b></div>
    <div class="row"><span class="lab"><span class="ic">↑</span>Rent</span><b>−15,000</b></div>
  </div></div>`;
}

function drawTalatala() {
  return `<div class="draw-talatala"><span class="portrait a"></span><span class="portrait b"></span><span class="portrait c"></span></div>`;
}

function drawStyledDoc() {
  const lines = ['60%', '100%', '100%', '80%', '100%', '50%', '100%', '70%'];
  const styled = (cls) => `<div class="styled ${cls}"><div class="head"><i></i></div><div class="body"><span class="t"></span><span></span><span style="width:85%"></span><span></span><span style="width:60%"></span></div></div>`;
  return `<div class="draw-styleddoc">
    <div class="plain">${lines.map((w) => `<span style="width:${w}"></span>`).join('')}</div>
    <span class="arrow"><svg viewBox="0 0 24 24" fill="none" stroke="#0E2A47" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
    <div class="styled-stack">${styled('front')}${styled('back')}</div>
  </div>`;
}

const DRAW = { meneja: drawMeneja, talatala: drawTalatala, styleddoc: drawStyledDoc };

/* Place a box inside the safe area: fractions or pixels relative to it */
function inSafe(spec, css) {
  return `left:${spec.safe.x}px;top:${spec.safe.y}px;width:${spec.safe.w}px;height:${spec.safe.h}px;${css || ''}`;
}

function boot(render) {
  const params = new URLSearchParams(location.search);
  const only = params.get('p');
  const keys = only ? [only] : Object.keys(PLATFORMS);
  document.body.classList.add(only ? 'single' : 'gallery');

  document.body.innerHTML = keys.map((key) => {
    const spec = PLATFORMS[key];
    const board = `<div class="ab ab-${key}" data-p="${key}" style="width:${spec.w}px;height:${spec.h}px">${render(key, spec)}</div>`;
    if (only) return board;
    const fit = Math.min(1, 1400 / spec.w);
    return `<section><p class="board-label">${spec.label} · ${spec.w * spec.scale}×${spec.h * spec.scale}</p>
      <div style="width:${spec.w * fit}px;height:${spec.h * fit}px"><div style="zoom:${fit}">${board}</div></div></section>`;
  }).join('');

  document.fonts.ready.then(() => document.body.setAttribute('data-ready', '1'));
}
