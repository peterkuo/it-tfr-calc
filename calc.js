'use strict';

// Italian TFR vs Fondo Pensione simulation engine backed by calculator-kit (single-engine, zero-drift).
// Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
// Statutory basis (2025–2026): Art. 2120 c.c., L. 297/1982, Art. 19 TUIR, L. 190/2014 (17% reval tax),
// D.Lgs. 252/2005 (15% -> 9% exit tax, 20% return tax), Legge di Bilancio 2025/2026 IRPEF.
const _itTfrCK = (typeof module === 'object' && module.exports)
  ? require('./calc-kit.js')
  : globalThis.CalculatorKit;
const _itTfrDesc = (typeof module === 'object' && module.exports)
  ? require('./calc-descriptor.js')
  : globalThis.CalculatorDescriptor;

if (!_itTfrCK || !_itTfrDesc) {
  throw new Error('it-tfr-calc: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
}

const _itTfrEngine = _itTfrCK.createCalculatorEngine(_itTfrDesc);

const RAL_MIN = 10000;
const RAL_MAX = 300000;
const YEARS_MIN = 1;
const YEARS_MAX = 45;
const ISTAT_MIN = 0;
const ISTAT_MAX = 10;
const RETURN_MIN = -2;
const RETURN_MAX = 12;
const MATCH_MIN = 0;
const MATCH_MAX = 10;
const DEFAULT_EVAL_DATE = '2026-06-01';

const LAW_META = Object.freeze({
  ruleSetId: _itTfrDesc.ruleSets[0].id,
  region: _itTfrDesc.LAW_META.region,
  jurisdiction: _itTfrDesc.LAW_META.jurisdiction,
  taxYear: _itTfrDesc.LAW_META.taxYear,
  effectiveFrom: _itTfrDesc.LAW_META.effectiveFrom,
  effectiveTo: _itTfrDesc.LAW_META.effectiveTo,
  reviewDue: _itTfrDesc.LAW_META.reviewDue,
  authority: _itTfrDesc.LAW_META.authority,
  officialUrl: _itTfrDesc.LAW_META.officialUrl,
  currency: _itTfrDesc.format.currency,
  timeZone: _itTfrDesc.LAW_META.timeZone
});

const STORAGE_KEYS = Object.freeze({
  stateV1: 'it-tfr-calc.state.v1',
  stateV2: 'it-tfr-calc.state.v2',
  language: 'it-tfr-calc.language'
});

const DEFAULTS = Object.freeze({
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

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const ral = Math.round(clampNumber(input.ral, RAL_MIN, RAL_MAX, DEFAULTS.ral));
  const years = Math.round(clampNumber(input.years, YEARS_MIN, YEARS_MAX, DEFAULTS.years));
  const istatInflation = Math.round(clampNumber(input.istatInflation, ISTAT_MIN, ISTAT_MAX, DEFAULTS.istatInflation) * 10) / 10;
  const fundReturn = Math.round(clampNumber(input.fundReturn, RETURN_MIN, RETURN_MAX, DEFAULTS.fundReturn) * 10) / 10;
  const ccnlMatchPct = Math.round(clampNumber(input.ccnlMatchPct, MATCH_MIN, MATCH_MAX, DEFAULTS.ccnlMatchPct) * 10) / 10;
  const irpefYear = input.irpefYear === '2025' ? '2025' : '2026';
  const deductInps05 = input.deductInps05 !== false;
  const inspectYear = Math.round(clampNumber(input.inspectYear, 1, years, years));
  return {
    ral,
    years,
    istatInflation,
    fundReturn,
    ccnlMatchPct,
    irpefYear,
    deductInps05,
    inspectYear
  };
}

function checkLawReviewDue(now = new Date()) {
  return _itTfrCK.checkLawReviewDue(LAW_META, now);
}

function _toEngineInput(cfg, inspectYearOverride, priorTfrEur = '0') {
  return {
    ral: String(cfg.ral),
    years: String(cfg.years),
    istatInflation: cfg.istatInflation.toFixed(1),
    fundReturn: cfg.fundReturn.toFixed(1),
    ccnlMatchPct: cfg.ccnlMatchPct.toFixed(1),
    irpefYear: cfg.irpefYear,
    deductInps05: cfg.deductInps05,
    inspectYear: String(inspectYearOverride ?? cfg.inspectYear),
    priorAccumulatedTfrEur: String(priorTfrEur)
  };
}

function _centsToEur(val) {
  return Number(val) / 100;
}

function _ppmToRatio(val) {
  return Number(val) / 1000000;
}

function evaluateDescriptor(input, options = {}) {
  const evalDate = Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined
    ? options.evaluationDate
    : DEFAULT_EVAL_DATE;
  return _itTfrEngine.evaluate(input, { evaluationDate: evalDate });
}

// Compute progressive IRPEF tax on reference income (Art. 19 TUIR) from descriptor tier tables.
function computeIrpef(income, irpefYear = '2026') {
  const x = Math.max(0, Number(income) || 0);
  const params = _itTfrDesc.params.it2026;
  const tiers = irpefYear === '2025' ? params.irpef2025Tiers : params.irpef2026Tiers;
  const scaled = Math.round(x * 100); // cents
  let prev = 0;
  let totalCents = 0;
  for (const t of tiers) {
    const upToCents = t.upTo === null ? null : Number(t.upTo) * 100;
    if (scaled <= prev) break;
    const top = upToCents === null ? scaled : Math.min(scaled, upToCents);
    totalCents += (top - prev) * (Number(t.rateNum) / 100);
    if (upToCents === null) break;
    prev = upToCents;
  }
  return totalCents / 100;
}

// Compute Fondo Pensione substitute exit tax rate (15% down to 9% after year 15, -0.30%/yr).
function computeFondoTaxRate(years) {
  const y = Math.max(1, Math.floor(Number(years) || 1));
  const res = _itTfrEngine.evaluate(
    _toEngineInput({ ...DEFAULTS, years: Math.min(YEARS_MAX, y), inspectYear: 1 }),
    { evaluationDate: DEFAULT_EVAL_DATE }
  );
  if (!res.actionsAllowed) return 0.15;
  return _ppmToRatio(res.snapshot.outputs.finalFundExitRatePpm);
}

// Exact BigInt year-row evaluator matching descriptor.json (single engine path via _itTfrEngine).
function _snapshotToYearRow(year, outputs, annualTfr, extraMatch, useInsp) {
  const p = useInsp ? 'insp' : 'fin';
  const pf = useInsp ? 'insp' : 'final';
  void p;
  return {
    year,
    annualTfr,
    extraMatch,
    tfrPrincipal: _centsToEur(outputs[`${pf}TfrPrincipalCents`]),
    tfrRevalNetTotal: _centsToEur(outputs[`${pf}TfrRevalNetCents`]),
    tfrRevalTaxTotal: _centsToEur(outputs[`${pf}TfrRevalTaxCents`]),
    tfrStock: _centsToEur(outputs[`${pf}TfrStockCents`]),
    tfrExitRate: _ppmToRatio(outputs.tfrExitRatePpm),
    tfrExitTax: _centsToEur(outputs[`${pf}TfrExitTaxCents`]),
    tfrNet: _centsToEur(outputs[`${pf}TfrNetCents`]),
    fundPrincipal: _centsToEur(outputs[`${pf}FundPrincipalCents`]),
    fundGainNetTotal: _centsToEur(outputs[`${pf}FundGainNetCents`]),
    fundGainTaxTotal: _centsToEur(outputs[`${pf}FundGainTaxCents`]),
    fundStock: _centsToEur(outputs[`${pf}FundStockCents`]),
    fundExitRate: _ppmToRatio(outputs[`${pf}FundExitRatePpm`]),
    fundExitTax: _centsToEur(outputs[`${pf}FundExitTaxCents`]),
    fundNet: _centsToEur(outputs[`${pf}FundNetCents`]),
    advantage: _centsToEur(outputs[`${pf}AdvantageCents`])
  };
}

function simulateComparison(input = {}) {
  const cfg = normalizeConfig(input);
  const res = _itTfrEngine.evaluate(
    _toEngineInput(cfg, cfg.inspectYear, '0'),
    { evaluationDate: DEFAULT_EVAL_DATE }
  );
  if (!res.actionsAllowed) {
    throw new Error('it-tfr-calc engine evaluation failed: ' + (res.reason || res.status));
  }
  const out = res.snapshot.outputs;
  const grossAnnualAccrual = _centsToEur(out.grossAnnualAccrualCents);
  const inps05Deduction = _centsToEur(out.inps05DeductionCents);
  const annualTfr = _centsToEur(out.annualTfrNetCents);
  const extraMatch = _centsToEur(out.extraMatchCents);
  const tfrGrossRevalRate = _ppmToRatio(out.grossRevalRatePpm);
  const tfrNetRevalRate = _ppmToRatio(out.tfrNetRevalRatePpm);
  const fundNetReturnRate = _ppmToRatio(out.fundNetReturnRatePpm);

  // Build trajectory series using the exact same calculator-kit engine (zero duplicate formula code).
  const series = [];
  let breakEvenYear = null;
  for (let y = 1; y <= cfg.years; y++) {
    let rowOut;
    let useInsp;
    if (y === cfg.years) {
      rowOut = out;
      useInsp = false;
    } else if (y === cfg.inspectYear) {
      rowOut = out;
      useInsp = true;
    } else {
      const yRes = _itTfrEngine.evaluate(
        _toEngineInput(cfg, y, '0'),
        { evaluationDate: DEFAULT_EVAL_DATE }
      );
      rowOut = yRes.snapshot.outputs;
      useInsp = true;
    }
    const row = _snapshotToYearRow(y, rowOut, annualTfr, extraMatch, useInsp);
    if (breakEvenYear === null && row.advantage > 0) breakEvenYear = y;
    series.push(row);
  }

  return {
    config: cfg,
    lawMeta: LAW_META,
    reviewNotice: res.reviewNotice,
    annualTfrGross: grossAnnualAccrual,
    inps05Deduction,
    annualTfrNet: annualTfr,
    extraMatch,
    tfrGrossRevalRate,
    tfrNetRevalRate,
    fundNetReturnRate,
    breakEvenYear,
    final: series[cfg.years - 1],
    inspected: series[cfg.inspectYear - 1],
    series
  };
}

// Non-destructive v1 <-> v2 state schema & migration helpers (preserving legacy slug keys).
function transformV1ToV2(v1) {
  if (!v1 || typeof v1 !== 'object' || Array.isArray(v1)) {
    throw new Error('Invalid v1 state');
  }
  const cfg = normalizeConfig(v1);
  return {
    schemaVersion: 2,
    revision: Number.isInteger(v1.revision) && v1.revision >= 0 ? v1.revision : 1,
    ...cfg
  };
}

function projectV2ToV1(v2) {
  if (!isValidStateV2(v2)) return { lossless: false, v1State: null };
  const cfg = normalizeConfig(v2);
  return {
    lossless: true,
    v1State: {
      schemaVersion: 1,
      ...cfg
    }
  };
}

function isValidStateV2(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
  if (raw.schemaVersion !== 2) return false;
  if (!Number.isInteger(raw.revision) || raw.revision < 0) return false;
  for (const k of ['ral', 'years', 'istatInflation', 'fundReturn', 'ccnlMatchPct', 'inspectYear']) {
    if (typeof raw[k] !== 'number' || !Number.isFinite(raw[k])) return false;
  }
  if (raw.irpefYear !== '2025' && raw.irpefYear !== '2026') return false;
  if (typeof raw.deductInps05 !== 'boolean') return false;
  return true;
}

function migrateAndLoadState(storage) {
  if (!storage) return normalizeConfig(DEFAULTS);
  try {
    const rawV2 = storage.getItem(STORAGE_KEYS.stateV2);
    if (rawV2 !== null) {
      const parsedV2 = JSON.parse(rawV2);
      if (parsedV2?.schemaVersion === 2 && isValidStateV2(parsedV2)) {
        return normalizeConfig(parsedV2);
      }
      // Preserve corrupt/future v2 untouched; fall back to read-only v1 or defaults.
    }
  } catch {
    // Preserve corrupt v2 untouched; try reading v1 below.
  }

  try {
    const rawV1 = storage.getItem(STORAGE_KEYS.stateV1);
    if (rawV1 !== null) {
      const parsedV1 = JSON.parse(rawV1);
      if (parsedV1 && typeof parsedV1 === 'object' && !Array.isArray(parsedV1)) {
        const candidateV2 = transformV1ToV2(parsedV1);
        if (isValidStateV2(candidateV2) && storage.getItem(STORAGE_KEYS.stateV2) === null) {
          const serialized = JSON.stringify(candidateV2);
          try {
            storage.setItem(STORAGE_KEYS.stateV2, serialized);
          } catch {
            // Storage quota / restricted mode; keep working in memory.
          }
        }
        return normalizeConfig(candidateV2);
      }
    }
  } catch {
    // Ignore corrupt v1 cleanly and return defaults.
  }
  return normalizeConfig(DEFAULTS);
}

function persistState(storage, cfg) {
  if (!storage) return;
  const clean = normalizeConfig(cfg);
  let nextRev = 1;
  try {
    const prevRaw = storage.getItem(STORAGE_KEYS.stateV2);
    if (prevRaw) {
      const prev = JSON.parse(prevRaw);
      if (Number.isInteger(prev?.revision) && prev.revision >= 0) {
        nextRev = prev.revision + 1;
      }
    }
  } catch {
    // Keep nextRev = 1 without deleting previous corrupt value if invalid.
  }
  try {
    storage.setItem(STORAGE_KEYS.stateV1, JSON.stringify({ schemaVersion: 1, ...clean }));
    storage.setItem(STORAGE_KEYS.stateV2, JSON.stringify({ schemaVersion: 2, revision: nextRev, ...clean }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    DEFAULT_EVAL_DATE,
    RAL_MIN,
    RAL_MAX,
    YEARS_MIN,
    YEARS_MAX,
    normalizeConfig,
    checkLawReviewDue,
    evaluateDescriptor,
    computeIrpef,
    computeFondoTaxRate,
    simulateComparison,
    transformV1ToV2,
    projectV2ToV1,
    isValidStateV2,
    migrateAndLoadState,
    persistState
  };
}
