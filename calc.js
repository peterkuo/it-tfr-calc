'use strict';

// Italian TFR vs Fondo Pensione simulation engine (2025–2026 statutory rules).
// Sources: Art. 2120 c.c., L. 297/1982, Art. 19 TUIR, L. 190/2014 (17% reval tax),
// D.Lgs. 252/2005 (15% -> 9% exit tax, 20% return tax), Legge di Bilancio 2025/2026 IRPEF.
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

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const ral = Math.round(clampNumber(input.ral, RAL_MIN, RAL_MAX, 35000));
  const years = Math.round(clampNumber(input.years, YEARS_MIN, YEARS_MAX, 20));
  const istatInflation = Math.round(clampNumber(input.istatInflation, ISTAT_MIN, ISTAT_MAX, 2.0) * 10) / 10;
  const fundReturn = Math.round(clampNumber(input.fundReturn, RETURN_MIN, RETURN_MAX, 4.0) * 10) / 10;
  const ccnlMatchPct = Math.round(clampNumber(input.ccnlMatchPct, MATCH_MIN, MATCH_MAX, 0) * 10) / 10;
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

// Compute progressive IRPEF tax on reference income (Art. 19 TUIR).
function computeIrpef(income, irpefYear = '2026') {
  const x = Math.max(0, Number(income) || 0);
  const midRate = irpefYear === '2025' ? 0.35 : 0.33;
  if (x <= 28000) return x * 0.23;
  if (x <= 50000) return 28000 * 0.23 + (x - 28000) * midRate;
  return 28000 * 0.23 + 22000 * midRate + (x - 50000) * 0.43;
}

// Compute Fondo Pensione substitute exit tax rate (15% down to 9% after year 15, -0.30%/yr).
function computeFondoTaxRate(years) {
  const y = Math.max(1, Math.floor(Number(years) || 1));
  if (y <= 15) return 0.15;
  const reduced = 0.15 - (y - 15) * 0.003;
  return Math.max(0.09, Math.round(reduced * 100000) / 100000);
}

function simulateComparison(input = {}) {
  const cfg = normalizeConfig(input);
  const grossAnnualAccrual = cfg.ral / 13.5;
  const inps05Deduction = cfg.deductInps05 ? cfg.ral * 0.005 : 0;
  const annualTfr = Math.max(0, grossAnnualAccrual - inps05Deduction);
  const extraMatch = cfg.ral * (cfg.ccnlMatchPct / 100);
  const annualFundContrib = annualTfr + extraMatch;

  const tfrGrossRevalRate = 0.015 + 0.75 * (cfg.istatInflation / 100);
  const tfrNetRevalRate = tfrGrossRevalRate * (1 - 0.17);
  const rawFundReturnRate = cfg.fundReturn / 100;
  const fundNetReturnRate = rawFundReturnRate > 0 ? rawFundReturnRate * (1 - 0.20) : rawFundReturnRate;

  let tfrPrincipal = 0;
  let tfrRevalNetTotal = 0;
  let tfrRevalTaxTotal = 0;
  let tfrStock = 0;

  let fundPrincipal = 0;
  let fundGainNetTotal = 0;
  let fundGainTaxTotal = 0;
  let fundStock = 0;

  const series = [];
  let breakEvenYear = null;

  for (let y = 1; y <= cfg.years; y++) {
    // TFR in Company: Art. 2120 c.c. revaluation on prior year-end balance, 17% substitute tax on gain.
    const tfrRevalGross = tfrStock * tfrGrossRevalRate;
    const tfrRevalTax = tfrRevalGross * 0.17;
    const tfrRevalNet = tfrRevalGross - tfrRevalTax;
    tfrPrincipal += annualTfr;
    tfrRevalNetTotal += tfrRevalNet;
    tfrRevalTaxTotal += tfrRevalTax;
    tfrStock = tfrPrincipal + tfrRevalNetTotal;

    const refIncome = (tfrPrincipal / y) * 12;
    const tfrExitRate = refIncome > 0 ? computeIrpef(refIncome, cfg.irpefYear) / refIncome : 0.23;
    const tfrExitTax = tfrPrincipal * tfrExitRate;
    const tfrNet = Math.max(0, tfrStock - tfrExitTax);

    // Fondo Pensione: D.Lgs. 252/2005, 20% annual return tax, 15%->9% exit tax on principal only.
    const fundGainGross = fundStock * rawFundReturnRate;
    const fundGainTax = fundGainGross > 0 ? fundGainGross * 0.20 : 0;
    const fundGainNet = fundGainGross - fundGainTax;
    fundPrincipal += annualFundContrib;
    fundGainNetTotal += fundGainNet;
    fundGainTaxTotal += fundGainTax;
    fundStock = Math.max(0, fundPrincipal + fundGainNetTotal);

    const fundExitRate = computeFondoTaxRate(y);
    const fundExitTax = fundPrincipal * fundExitRate;
    const fundNet = Math.max(0, fundStock - fundExitTax);

    const advantage = fundNet - tfrNet;
    if (breakEvenYear === null && advantage > 0) breakEvenYear = y;

    series.push({
      year: y,
      annualTfr,
      extraMatch,
      tfrPrincipal,
      tfrRevalNetTotal,
      tfrRevalTaxTotal,
      tfrStock,
      tfrExitRate,
      tfrExitTax,
      tfrNet,
      fundPrincipal,
      fundGainNetTotal,
      fundGainTaxTotal,
      fundStock,
      fundExitRate,
      fundExitTax,
      fundNet,
      advantage
    });
  }

  return {
    config: cfg,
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

if (typeof module !== 'undefined') {
  module.exports = {
    RAL_MIN,
    RAL_MAX,
    YEARS_MIN,
    YEARS_MAX,
    normalizeConfig,
    computeIrpef,
    computeFondoTaxRate,
    simulateComparison
  };
}
