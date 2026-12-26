# IT TFR Severance & Fund

Compare keeping Italian employee severance (**TFR in azienda**) vs. conferring it into a **Fondo Pensione** (supplementary pension fund), completely offline.

- **Live site**: https://peterkuo.github.io/it-tfr-calc/
- **Public directory**: https://peterkuo.github.io/webApps/
- **Region scope**: Italy (`IT`) — 2025–2026 Italian statutory TFR and pension tax rules.
- **Current release**: `v001 · Beta`

## Features

- **TFR in Company (Art. 2120 c.c., Art. 19 TUIR, L. 190/2014)**:
  - Annual accrual `RAL / 13.5` (with toggleable statutory `0.50%` INPS deduction per L. 297/1982 → `6.91%` net vs `7.41%` gross).
  - Annual statutory revaluation `1.5% + 75% ISTAT FOI`, taxed annually at `17%`.
  - Principal taxed at exit via *tassazione separata* average IRPEF rate (switchable between **2026 Budget Law 23% / 33% / 43%** and **2025 23% / 35% / 43%**).
- **Fondo Pensione (D.Lgs. 252/2005)**:
  - Annual investment return taxed at `20%` per year (standard rate; government bond quota at `12.5%` noted in Help).
  - Conferred principal taxed at exit at `15%` down to `9%` (`-0.30%` per year after year 15, reaching `9%` at year 35).
  - Optional `+1.5%` CCNL employer match scenario toggle.
- **Interactive Trajectory & Privacy**:
  - Real-time SVG comparison chart with year-by-year scrubber, breakdown cards, share/copy summary, and Reset with Undo.
  - Zero external CDNs, zero data uploads, full offline single-file HTML download (`Ctrl+S` / `⌘S`).

## Disclaimer

Local estimation only based on 2025–2026 Italian statutory rules. Not official tax, legal, or financial advice. Confirm actual figures with your payroll, CAF, or pension fund.

## Local Development & Verification

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Privacy & Analytics

All user inputs and calculation state stay locally in browser `localStorage`. On the official public GitHub Pages URL only, page views are counted via GoatCounter without URL parameters, inputs, or personal identifiers.
