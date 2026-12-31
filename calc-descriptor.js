'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "it-tfr-calc",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IT",
    "jurisdiction": "IT-National",
    "taxYear": "2026",
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Normattiva (Art. 2120 c.c.) / Agenzia delle Entrate / INPS",
    "officialUrl": "https://www.normattiva.it/",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Rome",
    "sources": [
      "Articolo 2120 Codice Civile — Disciplina del Trattamento di Fine Rapporto (RAL / 13,5 & rivalutazione 1,5% + 75% ISTAT FOI)",
      "L. 297/1982 — Contributo INPS Fondo di Garanzia 0,50%",
      "L. 190/2014 — Imposta sostitutiva 17% sulla rivalutazione TFR",
      "Art. 19 TUIR & Legge di Bilancio 2025/2026 — Tassazione separata IRPEF (23%/33%/43% nel 2026; 23%/35%/43% nel 2025)",
      "D.Lgs. 252/2005 — Fondo Pensione (20% sui rendimenti, 15%→9% all'uscita)"
    ],
    "exclusions": [
      "Excludes multi-year 5-year prior average IRPEF reassessment by Agenzia delle Entrate and 12.5% government-bond preferential fund tax rate."
    ],
    "assumptions": [
      "Constant gross annual salary (RAL), ISTAT FOI inflation, and gross fund return across the selected horizon."
    ]
  },
  "ruleSets": [
    {
      "id": "it-tfr-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "it2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "ral",
      "type": "money",
      "min": "0",
      "max": "30000000",
      "default": "35000",
      "allowGrouping": true,
      "privacy": "private",
      "required": true
    },
    {
      "id": "years",
      "type": "integer",
      "min": "1",
      "max": "45",
      "default": "20",
      "allowGrouping": false,
      "privacy": "public",
      "required": true,
      "slider": true
    },
    {
      "id": "istatInflation",
      "type": "decimal",
      "scale": 1,
      "min": "0",
      "max": "100",
      "default": "2.0",
      "decimal": ".",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "fundReturn",
      "type": "decimal",
      "scale": 1,
      "signed": true,
      "min": "-20",
      "max": "120",
      "default": "4.0",
      "decimal": ".",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "ccnlMatchPct",
      "type": "decimal",
      "scale": 1,
      "min": "0",
      "max": "100",
      "default": "0.0",
      "decimal": ".",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "irpefYear",
      "type": "enum",
      "options": [
        "2026",
        "2025"
      ],
      "default": "2026",
      "privacy": "public",
      "required": true
    },
    {
      "id": "deductInps05",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "inspectYear",
      "type": "integer",
      "min": "1",
      "max": "45",
      "default": "20",
      "allowGrouping": false,
      "privacy": "public",
      "required": false,
      "emptyValue": "20",
      "slider": true
    },
    {
      "id": "priorAccumulatedTfrEur",
      "type": "money",
      "min": "0",
      "max": "1000000000",
      "default": "10000",
      "allowGrouping": true,
      "privacy": "private",
      "required": false,
      "emptyValue": "0"
    }
  ],
  "presets": [
    {
      "id": "default-20y-35k",
      "kind": "synthetic",
      "values": {
        "ral": "35000",
        "years": "20",
        "istatInflation": "2.0",
        "fundReturn": "4.0",
        "ccnlMatchPct": "0.0",
        "irpefYear": "2026",
        "deductInps05": true,
        "inspectYear": "20",
        "priorAccumulatedTfrEur": "10000"
      }
    },
    {
      "id": "high-inflation-tfr-leads",
      "kind": "synthetic",
      "values": {
        "ral": "30000",
        "years": "8",
        "istatInflation": "6.0",
        "fundReturn": "2.0",
        "ccnlMatchPct": "0.0",
        "irpefYear": "2026",
        "deductInps05": true,
        "inspectYear": "8",
        "priorAccumulatedTfrEur": "10000"
      }
    }
  ],
  "params": {
    "it2026": {
      "tfrRevalFloorPpm": "15000",
      "tfrRevalTaxPct": "17",
      "tfrRevalNetPct": "83",
      "inps05PerMille": "5",
      "irpef2026Tiers": [
        {
          "upTo": "28000",
          "rateNum": "23"
        },
        {
          "upTo": "50000",
          "rateNum": "33"
        },
        {
          "upTo": null,
          "rateNum": "43"
        }
      ],
      "irpef2025Tiers": [
        {
          "upTo": "28000",
          "rateNum": "23"
        },
        {
          "upTo": "50000",
          "rateNum": "35"
        },
        {
          "upTo": null,
          "rateNum": "43"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "ralDoubled",
      "op": "math.mul",
      "args": [
        "$in.ral",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "grossAnnualAccrualCents",
      "op": "math.divRound",
      "args": [
        "$n.ralDoubled",
        {
          "int": "27"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "istatRevalPartPpm",
      "op": "math.mul",
      "args": [
        "$in.istatInflation",
        {
          "int": "750"
        }
      ]
    },
    {
      "id": "grossRevalRatePpm",
      "op": "math.add",
      "args": [
        "$p.tfrRevalFloorPpm",
        "$n.istatRevalPartPpm"
      ]
    },
    {
      "id": "grossRevalRateBps",
      "op": "math.divRound",
      "args": [
        "$n.grossRevalRatePpm",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "grossRevalCents",
      "op": "math.mulDivRound",
      "args": [
        "$in.priorAccumulatedTfrEur",
        "$n.grossRevalRatePpm",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "revalTax17Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.grossRevalCents",
        "$p.tfrRevalTaxPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "netRevalCents",
      "op": "math.sub",
      "args": [
        "$n.grossRevalCents",
        "$n.revalTax17Cents"
      ]
    },
    {
      "id": "ralMS",
      "op": "math.mul",
      "args": [
        "$in.ral",
        {
          "int": "1000000000000"
        }
      ]
    },
    {
      "id": "ralMSDoubled",
      "op": "math.mul",
      "args": [
        "$n.ralMS",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "tfrGrossAnnualMS",
      "op": "math.divRound",
      "args": [
        "$n.ralMSDoubled",
        {
          "int": "27"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inps05RawMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.ralMS",
        "$p.inps05PerMille",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inps05DeductionMS",
      "op": "logic.if",
      "args": [
        "$in.deductInps05",
        "$n.inps05RawMS",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "annualTfrDiffMS",
      "op": "math.sub",
      "args": [
        "$n.tfrGrossAnnualMS",
        "$n.inps05DeductionMS"
      ]
    },
    {
      "id": "annualTfrMS",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.annualTfrDiffMS"
      ]
    },
    {
      "id": "extraMatchMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.ralMS",
        "$in.ccnlMatchPct",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualFundContribMS",
      "op": "math.add",
      "args": [
        "$n.annualTfrMS",
        "$n.extraMatchMS"
      ]
    },
    {
      "id": "inps05DeductionCents",
      "op": "math.divRound",
      "args": [
        "$n.inps05DeductionMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualTfrNetCents",
      "op": "math.divRound",
      "args": [
        "$n.annualTfrMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "extraMatchCents",
      "op": "math.divRound",
      "args": [
        "$n.extraMatchMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "tfrNetRevalRatePpm",
      "op": "math.mulDivRound",
      "args": [
        "$n.grossRevalRatePpm",
        "$p.tfrRevalNetPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "tfrNetRevalS",
      "op": "math.mul",
      "args": [
        "$n.grossRevalRatePpm",
        {
          "int": "830000000000"
        }
      ]
    },
    {
      "id": "fundGrossRatePpm",
      "op": "math.mul",
      "args": [
        "$in.fundReturn",
        {
          "int": "1000"
        }
      ]
    },
    {
      "id": "fundIsPos",
      "op": "logic.gt",
      "args": [
        "$in.fundReturn",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "fundIsZero",
      "op": "logic.eq",
      "args": [
        "$in.fundReturn",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "fundPosNetRatePpm",
      "op": "math.mul",
      "args": [
        "$in.fundReturn",
        {
          "int": "800"
        }
      ]
    },
    {
      "id": "fundNetReturnRatePpm",
      "op": "logic.if",
      "args": [
        "$n.fundIsPos",
        "$n.fundPosNetRatePpm",
        "$n.fundGrossRatePpm"
      ]
    },
    {
      "id": "fundNetRateS",
      "op": "math.mul",
      "args": [
        "$n.fundNetReturnRatePpm",
        {
          "int": "1000000000000"
        }
      ]
    },
    {
      "id": "safeFundDenomS",
      "op": "logic.if",
      "args": [
        "$n.fundIsZero",
        {
          "int": "1"
        },
        "$n.fundNetRateS"
      ]
    },
    {
      "id": "tfrG1",
      "op": "math.add",
      "args": [
        {
          "int": "1000000000000000000"
        },
        "$n.tfrNetRevalS"
      ]
    },
    {
      "id": "tfrG2",
      "op": "math.mulDivRound",
      "args": [
        "$n.tfrG1",
        "$n.tfrG1",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "tfrG4",
      "op": "math.mulDivRound",
      "args": [
        "$n.tfrG2",
        "$n.tfrG2",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "tfrG8",
      "op": "math.mulDivRound",
      "args": [
        "$n.tfrG4",
        "$n.tfrG4",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "tfrG16",
      "op": "math.mulDivRound",
      "args": [
        "$n.tfrG8",
        "$n.tfrG8",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "tfrG32",
      "op": "math.mulDivRound",
      "args": [
        "$n.tfrG16",
        "$n.tfrG16",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fundG1",
      "op": "math.add",
      "args": [
        {
          "int": "1000000000000000000"
        },
        "$n.fundNetRateS"
      ]
    },
    {
      "id": "fundG2",
      "op": "math.mulDivRound",
      "args": [
        "$n.fundG1",
        "$n.fundG1",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fundG4",
      "op": "math.mulDivRound",
      "args": [
        "$n.fundG2",
        "$n.fundG2",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fundG8",
      "op": "math.mulDivRound",
      "args": [
        "$n.fundG4",
        "$n.fundG4",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fundG16",
      "op": "math.mulDivRound",
      "args": [
        "$n.fundG8",
        "$n.fundG8",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fundG32",
      "op": "math.mulDivRound",
      "args": [
        "$n.fundG16",
        "$n.fundG16",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "refIncomeMS",
      "op": "math.mul",
      "args": [
        "$n.annualTfrMS",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "refIncomePos",
      "op": "logic.gt",
      "args": [
        "$n.refIncomeMS",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isIrpef2025",
      "op": "logic.eq",
      "args": [
        "$in.irpefYear",
        {
          "literal": "2025"
        }
      ]
    },
    {
      "id": "irpef2026MS",
      "op": "tier.progressive",
      "args": [
        "$n.refIncomeMS",
        "$p.irpef2026Tiers"
      ],
      "thresholdScale": {
        "int": "100000000000000"
      },
      "rateDenominator": 100,
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "irpef2025MS",
      "op": "tier.progressive",
      "args": [
        "$n.refIncomeMS",
        "$p.irpef2025Tiers"
      ],
      "thresholdScale": {
        "int": "100000000000000"
      },
      "rateDenominator": 100,
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "irpefMS",
      "op": "logic.if",
      "args": [
        "$n.isIrpef2025",
        "$n.irpef2025MS",
        "$n.irpef2026MS"
      ]
    },
    {
      "id": "safeRefIncomeMS",
      "op": "logic.if",
      "args": [
        "$n.refIncomePos",
        "$n.refIncomeMS",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rawTfrExitRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.irpefMS",
        {
          "int": "10000"
        },
        "$n.safeRefIncomeMS"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "tfrExitRateBps",
      "op": "logic.if",
      "args": [
        "$n.refIncomePos",
        "$n.rawTfrExitRateBps",
        {
          "int": "2300"
        }
      ]
    },
    {
      "id": "rawTfrExitRatePpm",
      "op": "math.mulDivRound",
      "args": [
        "$n.irpefMS",
        {
          "int": "1000000"
        },
        "$n.safeRefIncomeMS"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "tfrExitRatePpm",
      "op": "logic.if",
      "args": [
        "$n.refIncomePos",
        "$n.rawTfrExitRatePpm",
        {
          "int": "230000"
        }
      ]
    },
    {
      "id": "effInspectYear",
      "op": "math.min",
      "args": [
        "$in.inspectYear",
        "$in.years"
      ]
    },
    {
      "id": "fin_q1",
      "op": "math.divRound",
      "args": [
        "$in.years",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "fin_q1d",
      "op": "math.mul",
      "args": [
        "$n.fin_q1",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "fin_b0",
      "op": "math.sub",
      "args": [
        "$in.years",
        "$n.fin_q1d"
      ]
    },
    {
      "id": "fin_bit0",
      "op": "logic.eq",
      "args": [
        "$n.fin_b0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "fin_q2",
      "op": "math.divRound",
      "args": [
        "$n.fin_q1",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "fin_q2d",
      "op": "math.mul",
      "args": [
        "$n.fin_q2",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "fin_b1",
      "op": "math.sub",
      "args": [
        "$n.fin_q1",
        "$n.fin_q2d"
      ]
    },
    {
      "id": "fin_bit1",
      "op": "logic.eq",
      "args": [
        "$n.fin_b1",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "fin_q3",
      "op": "math.divRound",
      "args": [
        "$n.fin_q2",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "fin_q3d",
      "op": "math.mul",
      "args": [
        "$n.fin_q3",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "fin_b2",
      "op": "math.sub",
      "args": [
        "$n.fin_q2",
        "$n.fin_q3d"
      ]
    },
    {
      "id": "fin_bit2",
      "op": "logic.eq",
      "args": [
        "$n.fin_b2",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "fin_q4",
      "op": "math.divRound",
      "args": [
        "$n.fin_q3",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "fin_q4d",
      "op": "math.mul",
      "args": [
        "$n.fin_q4",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "fin_b3",
      "op": "math.sub",
      "args": [
        "$n.fin_q3",
        "$n.fin_q4d"
      ]
    },
    {
      "id": "fin_bit3",
      "op": "logic.eq",
      "args": [
        "$n.fin_b3",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "fin_q5",
      "op": "math.divRound",
      "args": [
        "$n.fin_q4",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "fin_q5d",
      "op": "math.mul",
      "args": [
        "$n.fin_q5",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "fin_b4",
      "op": "math.sub",
      "args": [
        "$n.fin_q4",
        "$n.fin_q5d"
      ]
    },
    {
      "id": "fin_bit4",
      "op": "logic.eq",
      "args": [
        "$n.fin_b4",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "fin_bit5",
      "op": "logic.eq",
      "args": [
        "$n.fin_q5",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "fin_tT0",
      "op": "logic.if",
      "args": [
        "$n.fin_bit0",
        "$n.tfrG1",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_fT0",
      "op": "logic.if",
      "args": [
        "$n.fin_bit0",
        "$n.fundG1",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_tT1",
      "op": "logic.if",
      "args": [
        "$n.fin_bit1",
        "$n.tfrG2",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_fT1",
      "op": "logic.if",
      "args": [
        "$n.fin_bit1",
        "$n.fundG2",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_tT2",
      "op": "logic.if",
      "args": [
        "$n.fin_bit2",
        "$n.tfrG4",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_fT2",
      "op": "logic.if",
      "args": [
        "$n.fin_bit2",
        "$n.fundG4",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_tT3",
      "op": "logic.if",
      "args": [
        "$n.fin_bit3",
        "$n.tfrG8",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_fT3",
      "op": "logic.if",
      "args": [
        "$n.fin_bit3",
        "$n.fundG8",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_tT4",
      "op": "logic.if",
      "args": [
        "$n.fin_bit4",
        "$n.tfrG16",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_fT4",
      "op": "logic.if",
      "args": [
        "$n.fin_bit4",
        "$n.fundG16",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_tT5",
      "op": "logic.if",
      "args": [
        "$n.fin_bit5",
        "$n.tfrG32",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_fT5",
      "op": "logic.if",
      "args": [
        "$n.fin_bit5",
        "$n.fundG32",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_tP01",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_tT0",
        "$n.fin_tT1",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_tP23",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_tT2",
        "$n.fin_tT3",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_tP45",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_tT4",
        "$n.fin_tT5",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_tP03",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_tP01",
        "$n.fin_tP23",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_tPow",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_tP03",
        "$n.fin_tP45",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_fP01",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_fT0",
        "$n.fin_fT1",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_fP23",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_fT2",
        "$n.fin_fT3",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_fP45",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_fT4",
        "$n.fin_fT5",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_fP03",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_fP01",
        "$n.fin_fP23",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_fPow",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_fP03",
        "$n.fin_fP45",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "fin_tfrPrincipalMS",
      "op": "math.mul",
      "args": [
        "$n.annualTfrMS",
        "$in.years"
      ]
    },
    {
      "id": "fin_tPowMinus1",
      "op": "math.sub",
      "args": [
        "$n.fin_tPow",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_tfrStockMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTfrMS",
        "$n.fin_tPowMinus1",
        "$n.tfrNetRevalS"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrRevalNetMS",
      "op": "math.sub",
      "args": [
        "$n.fin_tfrStockMS",
        "$n.fin_tfrPrincipalMS"
      ]
    },
    {
      "id": "fin_tfrRevalTaxMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_tfrRevalNetMS",
        {
          "int": "17"
        },
        {
          "int": "83"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrExitTaxRawMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.irpefMS",
        "$in.years",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrExitTaxMS",
      "op": "logic.if",
      "args": [
        "$n.refIncomePos",
        "$n.fin_tfrExitTaxRawMS",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "fin_tfrNetRawMS",
      "op": "math.sub",
      "args": [
        "$n.fin_tfrStockMS",
        "$n.fin_tfrExitTaxMS"
      ]
    },
    {
      "id": "fin_tfrNetMS",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.fin_tfrNetRawMS"
      ]
    },
    {
      "id": "fin_yOver15Raw",
      "op": "math.sub",
      "args": [
        "$in.years",
        {
          "int": "15"
        }
      ]
    },
    {
      "id": "fin_yOver15",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.fin_yOver15Raw"
      ]
    },
    {
      "id": "fin_exitReductionPpm",
      "op": "math.mul",
      "args": [
        "$n.fin_yOver15",
        {
          "int": "3000"
        }
      ]
    },
    {
      "id": "fin_exitRateRawPpm",
      "op": "math.sub",
      "args": [
        {
          "int": "150000"
        },
        "$n.fin_exitReductionPpm"
      ]
    },
    {
      "id": "fin_fundExitRatePpm",
      "op": "math.max",
      "args": [
        {
          "int": "90000"
        },
        "$n.fin_exitRateRawPpm"
      ]
    },
    {
      "id": "fin_fundPrincipalMS",
      "op": "math.mul",
      "args": [
        "$n.annualFundContribMS",
        "$in.years"
      ]
    },
    {
      "id": "fin_fPowMinus1",
      "op": "math.sub",
      "args": [
        "$n.fin_fPow",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "fin_fundStockCompMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualFundContribMS",
        "$n.fin_fPowMinus1",
        "$n.safeFundDenomS"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundStockSelMS",
      "op": "logic.if",
      "args": [
        "$n.fundIsZero",
        "$n.fin_fundPrincipalMS",
        "$n.fin_fundStockCompMS"
      ]
    },
    {
      "id": "fin_fundStockMS",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.fin_fundStockSelMS"
      ]
    },
    {
      "id": "fin_fundGainNetMS",
      "op": "math.sub",
      "args": [
        "$n.fin_fundStockMS",
        "$n.fin_fundPrincipalMS"
      ]
    },
    {
      "id": "fin_fundGainTaxPosMS",
      "op": "math.divRound",
      "args": [
        "$n.fin_fundGainNetMS",
        {
          "int": "4"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundGainTaxMS",
      "op": "logic.if",
      "args": [
        "$n.fundIsPos",
        "$n.fin_fundGainTaxPosMS",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "fin_fundExitTaxMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.fin_fundPrincipalMS",
        "$n.fin_fundExitRatePpm",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundNetRawMS",
      "op": "math.sub",
      "args": [
        "$n.fin_fundStockMS",
        "$n.fin_fundExitTaxMS"
      ]
    },
    {
      "id": "fin_fundNetMS",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.fin_fundNetRawMS"
      ]
    },
    {
      "id": "fin_advantageMS",
      "op": "math.sub",
      "args": [
        "$n.fin_fundNetMS",
        "$n.fin_tfrNetMS"
      ]
    },
    {
      "id": "fin_tfrPrincipalCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_tfrPrincipalMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrStockCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_tfrStockMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrRevalNetCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_tfrRevalNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrRevalTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_tfrRevalTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrExitTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_tfrExitTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_tfrNetCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_tfrNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundPrincipalCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_fundPrincipalMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundStockCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_fundStockMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundGainNetCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_fundGainNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundGainTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_fundGainTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundExitTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_fundExitTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_fundNetCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_fundNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fin_advantageCents",
      "op": "math.divRound",
      "args": [
        "$n.fin_advantageMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_q1",
      "op": "math.divRound",
      "args": [
        "$n.effInspectYear",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "insp_q1d",
      "op": "math.mul",
      "args": [
        "$n.insp_q1",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "insp_b0",
      "op": "math.sub",
      "args": [
        "$n.effInspectYear",
        "$n.insp_q1d"
      ]
    },
    {
      "id": "insp_bit0",
      "op": "logic.eq",
      "args": [
        "$n.insp_b0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "insp_q2",
      "op": "math.divRound",
      "args": [
        "$n.insp_q1",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "insp_q2d",
      "op": "math.mul",
      "args": [
        "$n.insp_q2",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "insp_b1",
      "op": "math.sub",
      "args": [
        "$n.insp_q1",
        "$n.insp_q2d"
      ]
    },
    {
      "id": "insp_bit1",
      "op": "logic.eq",
      "args": [
        "$n.insp_b1",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "insp_q3",
      "op": "math.divRound",
      "args": [
        "$n.insp_q2",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "insp_q3d",
      "op": "math.mul",
      "args": [
        "$n.insp_q3",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "insp_b2",
      "op": "math.sub",
      "args": [
        "$n.insp_q2",
        "$n.insp_q3d"
      ]
    },
    {
      "id": "insp_bit2",
      "op": "logic.eq",
      "args": [
        "$n.insp_b2",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "insp_q4",
      "op": "math.divRound",
      "args": [
        "$n.insp_q3",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "insp_q4d",
      "op": "math.mul",
      "args": [
        "$n.insp_q4",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "insp_b3",
      "op": "math.sub",
      "args": [
        "$n.insp_q3",
        "$n.insp_q4d"
      ]
    },
    {
      "id": "insp_bit3",
      "op": "logic.eq",
      "args": [
        "$n.insp_b3",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "insp_q5",
      "op": "math.divRound",
      "args": [
        "$n.insp_q4",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "insp_q5d",
      "op": "math.mul",
      "args": [
        "$n.insp_q5",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "insp_b4",
      "op": "math.sub",
      "args": [
        "$n.insp_q4",
        "$n.insp_q5d"
      ]
    },
    {
      "id": "insp_bit4",
      "op": "logic.eq",
      "args": [
        "$n.insp_b4",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "insp_bit5",
      "op": "logic.eq",
      "args": [
        "$n.insp_q5",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "insp_tT0",
      "op": "logic.if",
      "args": [
        "$n.insp_bit0",
        "$n.tfrG1",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_fT0",
      "op": "logic.if",
      "args": [
        "$n.insp_bit0",
        "$n.fundG1",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_tT1",
      "op": "logic.if",
      "args": [
        "$n.insp_bit1",
        "$n.tfrG2",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_fT1",
      "op": "logic.if",
      "args": [
        "$n.insp_bit1",
        "$n.fundG2",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_tT2",
      "op": "logic.if",
      "args": [
        "$n.insp_bit2",
        "$n.tfrG4",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_fT2",
      "op": "logic.if",
      "args": [
        "$n.insp_bit2",
        "$n.fundG4",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_tT3",
      "op": "logic.if",
      "args": [
        "$n.insp_bit3",
        "$n.tfrG8",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_fT3",
      "op": "logic.if",
      "args": [
        "$n.insp_bit3",
        "$n.fundG8",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_tT4",
      "op": "logic.if",
      "args": [
        "$n.insp_bit4",
        "$n.tfrG16",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_fT4",
      "op": "logic.if",
      "args": [
        "$n.insp_bit4",
        "$n.fundG16",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_tT5",
      "op": "logic.if",
      "args": [
        "$n.insp_bit5",
        "$n.tfrG32",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_fT5",
      "op": "logic.if",
      "args": [
        "$n.insp_bit5",
        "$n.fundG32",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_tP01",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_tT0",
        "$n.insp_tT1",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_tP23",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_tT2",
        "$n.insp_tT3",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_tP45",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_tT4",
        "$n.insp_tT5",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_tP03",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_tP01",
        "$n.insp_tP23",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_tPow",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_tP03",
        "$n.insp_tP45",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_fP01",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_fT0",
        "$n.insp_fT1",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_fP23",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_fT2",
        "$n.insp_fT3",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_fP45",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_fT4",
        "$n.insp_fT5",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_fP03",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_fP01",
        "$n.insp_fP23",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_fPow",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_fP03",
        "$n.insp_fP45",
        {
          "int": "1000000000000000000"
        }
      ],
      "rounding": "HALF_EVEN"
    },
    {
      "id": "insp_tfrPrincipalMS",
      "op": "math.mul",
      "args": [
        "$n.annualTfrMS",
        "$n.effInspectYear"
      ]
    },
    {
      "id": "insp_tPowMinus1",
      "op": "math.sub",
      "args": [
        "$n.insp_tPow",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_tfrStockMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTfrMS",
        "$n.insp_tPowMinus1",
        "$n.tfrNetRevalS"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrRevalNetMS",
      "op": "math.sub",
      "args": [
        "$n.insp_tfrStockMS",
        "$n.insp_tfrPrincipalMS"
      ]
    },
    {
      "id": "insp_tfrRevalTaxMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_tfrRevalNetMS",
        {
          "int": "17"
        },
        {
          "int": "83"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrExitTaxRawMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.irpefMS",
        "$n.effInspectYear",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrExitTaxMS",
      "op": "logic.if",
      "args": [
        "$n.refIncomePos",
        "$n.insp_tfrExitTaxRawMS",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "insp_tfrNetRawMS",
      "op": "math.sub",
      "args": [
        "$n.insp_tfrStockMS",
        "$n.insp_tfrExitTaxMS"
      ]
    },
    {
      "id": "insp_tfrNetMS",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.insp_tfrNetRawMS"
      ]
    },
    {
      "id": "insp_yOver15Raw",
      "op": "math.sub",
      "args": [
        "$n.effInspectYear",
        {
          "int": "15"
        }
      ]
    },
    {
      "id": "insp_yOver15",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.insp_yOver15Raw"
      ]
    },
    {
      "id": "insp_exitReductionPpm",
      "op": "math.mul",
      "args": [
        "$n.insp_yOver15",
        {
          "int": "3000"
        }
      ]
    },
    {
      "id": "insp_exitRateRawPpm",
      "op": "math.sub",
      "args": [
        {
          "int": "150000"
        },
        "$n.insp_exitReductionPpm"
      ]
    },
    {
      "id": "insp_fundExitRatePpm",
      "op": "math.max",
      "args": [
        {
          "int": "90000"
        },
        "$n.insp_exitRateRawPpm"
      ]
    },
    {
      "id": "insp_fundPrincipalMS",
      "op": "math.mul",
      "args": [
        "$n.annualFundContribMS",
        "$n.effInspectYear"
      ]
    },
    {
      "id": "insp_fPowMinus1",
      "op": "math.sub",
      "args": [
        "$n.insp_fPow",
        {
          "int": "1000000000000000000"
        }
      ]
    },
    {
      "id": "insp_fundStockCompMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualFundContribMS",
        "$n.insp_fPowMinus1",
        "$n.safeFundDenomS"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundStockSelMS",
      "op": "logic.if",
      "args": [
        "$n.fundIsZero",
        "$n.insp_fundPrincipalMS",
        "$n.insp_fundStockCompMS"
      ]
    },
    {
      "id": "insp_fundStockMS",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.insp_fundStockSelMS"
      ]
    },
    {
      "id": "insp_fundGainNetMS",
      "op": "math.sub",
      "args": [
        "$n.insp_fundStockMS",
        "$n.insp_fundPrincipalMS"
      ]
    },
    {
      "id": "insp_fundGainTaxPosMS",
      "op": "math.divRound",
      "args": [
        "$n.insp_fundGainNetMS",
        {
          "int": "4"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundGainTaxMS",
      "op": "logic.if",
      "args": [
        "$n.fundIsPos",
        "$n.insp_fundGainTaxPosMS",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "insp_fundExitTaxMS",
      "op": "math.mulDivRound",
      "args": [
        "$n.insp_fundPrincipalMS",
        "$n.insp_fundExitRatePpm",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundNetRawMS",
      "op": "math.sub",
      "args": [
        "$n.insp_fundStockMS",
        "$n.insp_fundExitTaxMS"
      ]
    },
    {
      "id": "insp_fundNetMS",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.insp_fundNetRawMS"
      ]
    },
    {
      "id": "insp_advantageMS",
      "op": "math.sub",
      "args": [
        "$n.insp_fundNetMS",
        "$n.insp_tfrNetMS"
      ]
    },
    {
      "id": "insp_tfrPrincipalCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_tfrPrincipalMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrStockCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_tfrStockMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrRevalNetCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_tfrRevalNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrRevalTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_tfrRevalTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrExitTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_tfrExitTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_tfrNetCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_tfrNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundPrincipalCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_fundPrincipalMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundStockCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_fundStockMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundGainNetCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_fundGainNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundGainTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_fundGainTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundExitTaxCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_fundExitTaxMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_fundNetCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_fundNetMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "insp_advantageCents",
      "op": "math.divRound",
      "args": [
        "$n.insp_advantageMS",
        {
          "int": "1000000000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "negFundNetCents",
      "op": "math.sub",
      "args": [
        {
          "int": "0"
        },
        "$n.fin_fundNetCents"
      ]
    },
    {
      "id": "negTfrNetCents",
      "op": "math.sub",
      "args": [
        {
          "int": "0"
        },
        "$n.fin_tfrNetCents"
      ]
    },
    {
      "id": "compareOutcome",
      "op": "compare.cost",
      "args": [
        "$n.negFundNetCents",
        "$n.negTfrNetCents"
      ],
      "planIds": [
        "fondo-pensione",
        "tfr-company"
      ]
    }
  ],
  "outputs": [
    {
      "id": "grossAnnualAccrualCents",
      "ref": "$n.grossAnnualAccrualCents",
      "type": "money"
    },
    {
      "id": "grossRevalRatePpm",
      "ref": "$n.grossRevalRatePpm",
      "type": "integer",
      "unit": "ppm"
    },
    {
      "id": "grossRevalRateBps",
      "ref": "$n.grossRevalRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "grossRevalCents",
      "ref": "$n.grossRevalCents",
      "type": "money"
    },
    {
      "id": "revalTax17Cents",
      "ref": "$n.revalTax17Cents",
      "type": "money"
    },
    {
      "id": "netRevalCents",
      "ref": "$n.netRevalCents",
      "type": "money"
    },
    {
      "id": "inps05DeductionCents",
      "ref": "$n.inps05DeductionCents",
      "type": "money"
    },
    {
      "id": "annualTfrNetCents",
      "ref": "$n.annualTfrNetCents",
      "type": "money"
    },
    {
      "id": "extraMatchCents",
      "ref": "$n.extraMatchCents",
      "type": "money"
    },
    {
      "id": "tfrNetRevalRatePpm",
      "ref": "$n.tfrNetRevalRatePpm",
      "type": "integer",
      "unit": "ppm"
    },
    {
      "id": "fundNetReturnRatePpm",
      "ref": "$n.fundNetReturnRatePpm",
      "type": "integer",
      "unit": "ppm"
    },
    {
      "id": "tfrExitRateBps",
      "ref": "$n.tfrExitRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "tfrExitRatePpm",
      "ref": "$n.tfrExitRatePpm",
      "type": "integer",
      "unit": "ppm"
    },
    {
      "id": "effInspectYear",
      "ref": "$n.effInspectYear",
      "type": "integer",
      "unit": "yr"
    },
    {
      "id": "finalTfrPrincipalCents",
      "ref": "$n.fin_tfrPrincipalCents",
      "type": "money"
    },
    {
      "id": "finalTfrStockCents",
      "ref": "$n.fin_tfrStockCents",
      "type": "money"
    },
    {
      "id": "finalTfrRevalNetCents",
      "ref": "$n.fin_tfrRevalNetCents",
      "type": "money"
    },
    {
      "id": "finalTfrRevalTaxCents",
      "ref": "$n.fin_tfrRevalTaxCents",
      "type": "money"
    },
    {
      "id": "finalTfrExitTaxCents",
      "ref": "$n.fin_tfrExitTaxCents",
      "type": "money"
    },
    {
      "id": "finalTfrNetCents",
      "ref": "$n.fin_tfrNetCents",
      "type": "money"
    },
    {
      "id": "finalFundPrincipalCents",
      "ref": "$n.fin_fundPrincipalCents",
      "type": "money"
    },
    {
      "id": "finalFundStockCents",
      "ref": "$n.fin_fundStockCents",
      "type": "money"
    },
    {
      "id": "finalFundGainNetCents",
      "ref": "$n.fin_fundGainNetCents",
      "type": "money"
    },
    {
      "id": "finalFundGainTaxCents",
      "ref": "$n.fin_fundGainTaxCents",
      "type": "money"
    },
    {
      "id": "finalFundExitRatePpm",
      "ref": "$n.fin_fundExitRatePpm",
      "type": "integer",
      "unit": "ppm"
    },
    {
      "id": "finalFundExitTaxCents",
      "ref": "$n.fin_fundExitTaxCents",
      "type": "money"
    },
    {
      "id": "finalFundNetCents",
      "ref": "$n.fin_fundNetCents",
      "type": "money"
    },
    {
      "id": "finalAdvantageCents",
      "ref": "$n.fin_advantageCents",
      "type": "money"
    },
    {
      "id": "inspTfrPrincipalCents",
      "ref": "$n.insp_tfrPrincipalCents",
      "type": "money"
    },
    {
      "id": "inspTfrStockCents",
      "ref": "$n.insp_tfrStockCents",
      "type": "money"
    },
    {
      "id": "inspTfrRevalNetCents",
      "ref": "$n.insp_tfrRevalNetCents",
      "type": "money"
    },
    {
      "id": "inspTfrRevalTaxCents",
      "ref": "$n.insp_tfrRevalTaxCents",
      "type": "money"
    },
    {
      "id": "inspTfrExitTaxCents",
      "ref": "$n.insp_tfrExitTaxCents",
      "type": "money"
    },
    {
      "id": "inspTfrNetCents",
      "ref": "$n.insp_tfrNetCents",
      "type": "money"
    },
    {
      "id": "inspFundPrincipalCents",
      "ref": "$n.insp_fundPrincipalCents",
      "type": "money"
    },
    {
      "id": "inspFundStockCents",
      "ref": "$n.insp_fundStockCents",
      "type": "money"
    },
    {
      "id": "inspFundGainNetCents",
      "ref": "$n.insp_fundGainNetCents",
      "type": "money"
    },
    {
      "id": "inspFundGainTaxCents",
      "ref": "$n.insp_fundGainTaxCents",
      "type": "money"
    },
    {
      "id": "inspFundExitRatePpm",
      "ref": "$n.insp_fundExitRatePpm",
      "type": "integer",
      "unit": "ppm"
    },
    {
      "id": "inspFundExitTaxCents",
      "ref": "$n.insp_fundExitTaxCents",
      "type": "money"
    },
    {
      "id": "inspFundNetCents",
      "ref": "$n.insp_fundNetCents",
      "type": "money"
    },
    {
      "id": "inspAdvantageCents",
      "ref": "$n.insp_advantageCents",
      "type": "money"
    },
    {
      "id": "compareOutcome",
      "ref": "$n.compareOutcome",
      "type": "comparison"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "finalAdvantageCents",
          "finalFundNetCents",
          "finalTfrNetCents",
          "annualTfrNetCents"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "IT-TFR-LAWSPEC-01-RAL-27K",
      "IT-TFR-LAWSPEC-02-RAL-40K5",
      "IT-TFR-LAWSPEC-03-REVAL-2PCT",
      "IT-TFR-LAWSPEC-04-REVAL-0PCT",
      "IT-TFR-LAWSPEC-05-REVAL-4PCT",
      "IT-TFR-INPS05-NET-27K-1Y",
      "IT-TFR-FONDO-EXIT-TAX-15Y-20Y-35Y",
      "IT-TFR-IRPEF-2026-VS-2025-45K",
      "IT-TFR-HIGH-INFLATION-TFR-LEADS",
      "IT-TFR-ZERO-FUND-RETURN"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "comparison",
      "field",
      "slider"
    ],
    "deferredUiCapabilities": {
      "slider": "Verified via interactive range slider tests and stability-smoke.mjs in headless Chrome."
    },
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
