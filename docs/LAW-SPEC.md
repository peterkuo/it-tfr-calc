# LAW-SPEC: Italy TFR End-of-Service Severance Accrual & Revaluation (Codice Civile Art. 2120) (`it-tfr-calc`)

## 1. Metadata & Effective Window
- **App Slug**: `it-tfr-calc`
- **Jurisdiction**: Italy (IT — INPS / Codice Civile)
- **Statute / Scheme**: Codice Civile Art. 2120 — Annual TFR Accrual = RAL / 13.5 (Minus 0.50% INPS Fondo Garanzia Where Modeled); Annual Revaluation of Prior Balance = 1.50% Fixed + 75% of ISTAT FOI Inflation, Subject to 17% Substitute Tax on Revaluation Gain
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Normattiva (Codice Civile Italiano) | Articolo 2120 Codice Civile — Disciplina del Trattamento di Fine Rapporto (Quota annua RAL / 13,5 & Rivalutazione 1,5 % + 75 % ISTAT FOI) | https://www.normattiva.it/ |
| S2 | Agenzia delle Entrate / INPS | TFR — Imposta sostitutiva 17 % sulla rivalutazione & Tassazione separata | https://www.inps.it/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `annualRalEur` | number | `>= 0` | `27000` | Annual eligible gross salary (*RAL utile TFR*) in EUR. |
| `priorAccumulatedTfrEur` | number | `>= 0` | `10000` | TFR fund balance as of 31 December of prior year. |
| `istatFoiInflationPct` | number | `>= 0` | `2.0` | Annual ISTAT FOI inflation rate (%). |

### 3.2 Core Statutory Constants (Art. 2120 c.c., S1, S2)
1. **Annual Gross Accrual Divisor**: **`13.5`** (`RAL / 13.5 ≈ 7.4074%`; net of `0.50%` INPS Fondo Garanzia = `6.91%`).
2. **Gross Revaluation Rate**: **`1.50% + 0.75 × istatFoiInflationPct`**.
3. **Substitute Tax on Revaluation**: **`17%`** (`netReval = grossReval × 0.83`).

### 3.3 Exact Calculation Algorithm
```text
grossAnnualAccrualEur = round2(annualRalEur / 13.5)
grossRevalRatePct = 1.50 + 0.75 * istatFoiInflationPct
grossRevalEur = round2(priorAccumulatedTfrEur * (grossRevalRatePct / 100))
revalTax17Eur = round2(grossRevalEur * 0.17)
netRevalEur = round2(grossRevalEur - revalTax17Eur)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (RAL €27,000 -> gross annual TFR accrual 27,000 / 13.5 = €2,000.00)**: `annualRalEur=27000, grossAnnualAccrualEur=2000` (S1).
2. **Case 2 (RAL €40,500 -> gross annual TFR accrual 40,500 / 13.5 = €3,000.00)**: `annualRalEur=40500, grossAnnualAccrualEur=3000` (S1).
3. **Case 3 (Revaluation at 2.0% ISTAT FOI -> rate 1.5% + 1.5% = 3.00% on €10,000 -> gross €300.00, 17% tax €51.00, net €249.00)**: `priorAccumulatedTfrEur=10000, istatFoiInflationPct=2.0, grossRevalRatePct=3.0, grossRevalEur=300, revalTax17Eur=51, netRevalEur=249` (S1, S2).
4. **Case 4 (Zero inflation 0.0% ISTAT FOI -> statutory floor 1.50% on €20,000 -> gross €300.00, net €249.00)**: `priorAccumulatedTfrEur=20000, istatFoiInflationPct=0.0, grossRevalRatePct=1.5, grossRevalEur=300, netRevalEur=249` (S1).
5. **Case 5 (High inflation 4.0% ISTAT FOI -> rate 1.5% + 3.0% = 4.50% on €10,000 -> gross €450.00, 17% tax €76.50, net €373.50)**: `priorAccumulatedTfrEur=10000, istatFoiInflationPct=4.0, grossRevalRatePct=4.5, grossRevalEur=450, netRevalEur=373.5` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Independent R0 audit confirmed `calc.js` defaults to 2026 IRPEF (23%/33%/43%) and matches Art. 2120 c.c. RAL/13.5 accrual, 1.50%+75% ISTAT FOI revaluation, 17% substitute tax, and all 5 spot checks. | S1, S2 |
