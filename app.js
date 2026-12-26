'use strict';

const el = id => document.getElementById(id);
const storageKey = 'it-tfr-calc.language';
const stateKey = 'it-tfr-calc.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  ral: 35000,
  years: 20,
  istatInflation: 2.0,
  fundReturn: 4.0,
  ccnlMatchPct: 0,
  irpefYear: '2026',
  deductInps05: true,
  inspectYear: 20
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount) {
  const rounded = Math.round(amount);
  const abs = Math.abs(rounded).toLocaleString('en-US');
  return (rounded < 0 ? '−€' : '€') + abs;
}

function formatSignedEur(amount) {
  const rounded = Math.round(amount);
  const abs = Math.abs(rounded).toLocaleString('en-US');
  if (rounded > 0) return '+€' + abs;
  if (rounded < 0) return '−€' + abs;
  return '€0';
}

function formatCompactEur(amount) {
  if (amount >= 1000000) return '€' + (amount / 1000000).toFixed(1) + 'M';
  if (amount >= 1000) return '€' + Math.round(amount / 1000) + 'k';
  return '€' + Math.round(amount);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'it-tfr-calc', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(result) {
  const svg = el('compareSvg');
  if (!svg) return;
  const W = 640;
  const H = 236;
  const pad = { top: 22, right: 20, bottom: 28, left: 60 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const { series, inspected, config } = result;
  const maxVal = Math.max(
    1000,
    ...series.map(p => Math.max(p.fundNet, p.tfrNet))
  ) * 1.08;

  const maxY = Math.max(1, config.years);
  const xOf = yr => maxY === 1
    ? pad.left + plotW / 2
    : pad.left + ((yr - 1) / (maxY - 1)) * plotW;
  const yOf = val => pad.top + (1 - Math.min(maxVal, Math.max(0, val)) / maxVal) * plotH;

  const nodes = [];

  // 4 horizontal gridlines
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal * i) / 4;
    const y = yOf(val);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x: pad.left - 8, y: y + 4,
      'text-anchor': 'end', fill: '#5b665e', 'font-size': 11
    }, formatCompactEur(val)));
  }

  // X-axis year ticks
  const step = maxY <= 10 ? 1 : maxY <= 25 ? 5 : 10;
  const ticks = new Set([1, maxY]);
  for (let yr = step; yr < maxY; yr += step) ticks.add(yr);
  for (const yr of [...ticks].sort((a, b) => a - b)) {
    const x = xOf(yr);
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    }, yr + 'y'));
  }

  // Tax-drop milestone marker at Year 15 when horizon >= 16
  if (maxY >= 16) {
    const x15 = xOf(15);
    nodes.push(svgEl('line', {
      x1: x15, y1: pad.top, x2: x15, y2: H - pad.bottom,
      stroke: '#c6c3b6', 'stroke-width': 1, 'stroke-dasharray': '3 3'
    }));
    nodes.push(svgEl('text', {
      x: x15, y: 14, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 10.5
    }, '15y (15%→9%)'));
  }

  if (series.length > 1) {
    const tfrPts = series.map(p => `${xOf(p.year).toFixed(1)},${yOf(p.tfrNet).toFixed(1)}`).join(' ');
    const fundPts = series.map(p => `${xOf(p.year).toFixed(1)},${yOf(p.fundNet).toFixed(1)}`).join(' ');
    nodes.push(svgEl('polyline', {
      fill: 'none', stroke: '#9a5b13', 'stroke-width': 2.2,
      'stroke-dasharray': '6 4', 'stroke-linejoin': 'round', points: tfrPts
    }));
    nodes.push(svgEl('polyline', {
      fill: 'none', stroke: '#2f5746', 'stroke-width': 2.6,
      'stroke-linejoin': 'round', points: fundPts
    }));
  }

  // Inspected year vertical crosshair + dual markers
  const ix = xOf(inspected.year);
  const iyFund = yOf(inspected.fundNet);
  const iyTfr = yOf(inspected.tfrNet);
  nodes.push(svgEl('line', {
    x1: ix, y1: pad.top, x2: ix, y2: H - pad.bottom,
    stroke: '#252f28', 'stroke-width': 1, 'stroke-opacity': 0.3
  }));
  nodes.push(svgEl('circle', {
    cx: ix, cy: iyTfr, r: 5,
    fill: '#fffef9', stroke: '#9a5b13', 'stroke-width': 2.3
  }));
  nodes.push(svgEl('circle', {
    cx: ix, cy: iyFund, r: 5.5,
    fill: '#2f5746', stroke: '#fffef9', 'stroke-width': 2
  }));

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const result = simulateComparison(state);
  state = result.config;
  const fin = result.final;
  const insp = result.inspected;

  // Hero summary
  const pill = el('statusPill');
  const diff = fin.advantage;
  if (Math.abs(diff) < 100) {
    pill.dataset.status = 'even';
    pill.textContent = t.statusEven;
  } else if (diff > 0) {
    pill.dataset.status = 'fund';
    pill.textContent = t.statusFundLeads;
  } else {
    pill.dataset.status = 'tfr';
    pill.textContent = t.statusTfrLeads;
  }

  el('advantageValue').textContent = formatSignedEur(diff);
  el('heroSub').textContent = t.heroSub
    .replace('{y}', String(state.years))
    .replace('{fRate}', (fin.fundExitRate * 100).toFixed(1))
    .replace('{tRate}', (fin.tfrExitRate * 100).toFixed(1));

  el('fundNetValue').textContent = formatEur(fin.fundNet);
  el('tfrNetValue').textContent = formatEur(fin.tfrNet);
  el('annualTfrValue').textContent = formatEur(result.annualTfrNet) + ' / ' + t.yearsUnit;

  // Segmented controls
  for (const btn of document.querySelectorAll('[data-match]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.match) === state.ccnlMatchPct));
  }
  for (const btn of document.querySelectorAll('[data-irpef]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.irpef === state.irpefYear));
  }
  for (const btn of document.querySelectorAll('[data-inps]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.inps === '1') === state.deductInps05));
  }

  // Input sync
  if (document.activeElement !== el('ral')) el('ral').value = String(state.ral);
  if (document.activeElement !== el('years')) el('years').value = String(state.years);
  el('yearsRange').value = String(state.years);
  if (document.activeElement !== el('istat')) el('istat').value = state.istatInflation.toFixed(1);
  if (document.activeElement !== el('ret')) el('ret').value = state.fundReturn.toFixed(1);

  // Chart & inspection
  el('chartTitle').textContent = t.chartTitle.replace('{y}', String(state.years));
  const inspSlider = el('inspectYear');
  inspSlider.max = String(state.years);
  inspSlider.value = String(state.inspectYear);
  el('inspectVal').textContent = state.inspectYear + ' ' + t.yearsUnit;

  el('bdFundStock').textContent = formatEur(insp.fundStock);
  el('bdFundTax').textContent = '−' + formatEur(insp.fundExitTax + insp.fundGainTaxTotal).replace('−', '');
  el('bdTfrStock').textContent = formatEur(insp.tfrStock);
  el('bdTfrTax').textContent = '−' + formatEur(insp.tfrExitTax + insp.tfrRevalTaxTotal).replace('−', '');

  renderChart(result);
}

// Event wiring
for (const btn of document.querySelectorAll('[data-match]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, ccnlMatchPct: Number(btn.dataset.match) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-irpef]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, irpefYear: btn.dataset.irpef });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-inps]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, deductInps05: btn.dataset.inps === '1' });
    saveState();
    render();
  };
}

function updateField(patch) {
  const prevYears = state.years;
  const next = normalizeConfig({ ...state, ...patch });
  if (patch.years !== undefined && state.inspectYear === prevYears) {
    next.inspectYear = next.years;
  }
  state = next;
  saveState();
  render();
}

el('ralDown').onclick = () => updateField({ ral: state.ral - 2000 });
el('ralUp').onclick = () => updateField({ ral: state.ral + 2000 });
el('ral').oninput = () => {
  const v = Number(el('ral').value);
  if (Number.isFinite(v) && v >= 1000) updateField({ ral: v });
};
el('ral').onblur = () => { el('ral').value = String(state.ral); };

el('yearsDown').onclick = () => updateField({ years: state.years - 1 });
el('yearsUp').onclick = () => updateField({ years: state.years + 1 });
el('years').oninput = () => {
  const v = Number(el('years').value);
  if (Number.isFinite(v) && v >= 1) updateField({ years: v });
};
el('years').onblur = () => { el('years').value = String(state.years); };
el('yearsRange').oninput = () => updateField({ years: Number(el('yearsRange').value) });

el('istatDown').onclick = () => updateField({ istatInflation: state.istatInflation - 0.5 });
el('istatUp').onclick = () => updateField({ istatInflation: state.istatInflation + 0.5 });
el('istat').oninput = () => {
  const v = Number(el('istat').value);
  if (Number.isFinite(v) && v >= 0) updateField({ istatInflation: v });
};
el('istat').onblur = () => { el('istat').value = state.istatInflation.toFixed(1); };

el('retDown').onclick = () => updateField({ fundReturn: state.fundReturn - 0.5 });
el('retUp').onclick = () => updateField({ fundReturn: state.fundReturn + 0.5 });
el('ret').oninput = () => {
  const v = Number(el('ret').value);
  if (Number.isFinite(v)) updateField({ fundReturn: v });
};
el('ret').onblur = () => { el('ret').value = state.fundReturn.toFixed(1); };

el('inspectYear').oninput = () => {
  state = normalizeConfig({ ...state, inspectYear: Number(el('inspectYear').value) });
  saveState();
  render();
};

// Direct click/drag scrubbing on the SVG chart
function scrubSvg(clientX) {
  const svg = el('compareSvg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((clientX - rect.left) / rect.width) * 640;
  const ratio = Math.max(0, Math.min(1, (svgX - 60) / (640 - 60 - 20)));
  const yr = state.years <= 1 ? 1 : Math.round(1 + ratio * (state.years - 1));
  state = normalizeConfig({ ...state, inspectYear: yr });
  saveState();
  render();
}

el('compareSvg').addEventListener('pointerdown', e => {
  scrubSvg(e.clientX);
});

el('share').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = simulateComparison(state);
  const fin = res.final;
  const text = t.summaryTemplate
    .replace('{years}', String(state.years))
    .replace('{ral}', state.ral.toLocaleString('en-US'))
    .replace('{tfrNet}', Math.round(fin.tfrNet).toLocaleString('en-US'))
    .replace('{tfrRate}', (fin.tfrExitRate * 100).toFixed(1))
    .replace('{fundNet}', Math.round(fin.fundNet).toLocaleString('en-US'))
    .replace('{fundRate}', (fin.fundExitRate * 100).toFixed(1))
    .replace('{diff}', formatSignedEur(fin.advantage))
    .replace('{istat}', state.istatInflation.toFixed(1))
    .replace('{ret}', state.fundReturn.toFixed(1));

  if (navigator.share) {
    try {
      await navigator.share({ title: t.appTitle, text });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.shareCopied);
    } else {
      showToast(t.shareFailed);
    }
  } catch {
    showToast(t.shareFailed);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
