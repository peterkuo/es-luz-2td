'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "es-luz-2td",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "ES",
    "jurisdiction": "ES-Peninsula",
    "taxYear": 2027,
    "effectiveFrom": "2027-01-01",
    "effectiveTo": "2027-12-31",
    "reviewDue": "2028-01-01",
    "authority": "CNMC · MITECO · Agencia Tributaria (AEAT)",
    "officialUrl": "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-27419",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Madrid",
    "sources": [
      "CNMC Resolución de 23 de diciembre de 2026 (BOE-A-2026-27471, BOE núm. 322 de 29/12/2026, peajes de acceso 2027 tarifa 2.0TD ≤ 15 kW, desde 01/01/2027): Potencia P1 23,054645 €/kW·año, P2 0,431288 €/kW·año; Energía P1 0,030961 €/kWh, P2 0,015197 €/kWh, P3 0,000071 €/kWh",
      "MITECO Orden TED/1395/2026, de 23 de diciembre (BOE-A-2026-27419, BOE núm. 322 de 29/12/2026, cargos del sistema eléctrico 2027 Segmento 1 / 2.0TD): Potencia P1 4,194775 €/kW·año, P2 0,269775 €/kW·año; Energía P1 0,061581 €/kWh, P2 0,012316 €/kWh, P3 0,003079 €/kWh; total regulado Peajes+Cargos 2027 Potencia P1 27,249420 €/kW·año (+ margen comercialización PVPC 3,113000 €/kW·año según Orden ETU/1948/2016 y Orden TEC/1366/2018 solo si P1 ≤ 10 kW y P2 ≤ 10 kW conforme al RD 216/2014 = 30,362420 €/kW·año), Potencia P2 0,701063 €/kW·año",
      "Ley 38/1992 de Impuestos Especiales art. 99.1 y 99.2 (AEAT): Impuesto Especial sobre la Electricidad (IEE) tipo general ordinario 5,11269632 % sobre Potencia + Energía (no sobre alquiler de contador) con cuota mínima residencial de 1,00 €/MWh (0,001 €/kWh); histórico 2026 conserva CNMC 18/12/2025 (BOE-A-2025-26348), Orden TED/1524/2025 (BOE-A-2025-26705) y ventana temporal RDL 7/2026 (BOE-A-2026-6544, 22/03/2026–31/05/2026: IEE 0,5 % con mínimo 1 €/MWh e IVA 10 % si ≤ 10 kW)",
      "AEAT (agenciatributaria.gob.es) y Orden IET/1491/2013 (BOE-A-2013-8561): en 2027 rigen los tipos generales ordinarios (IEE 5,11269632 % e IVA 21 % sobre Potencia + Energía + IEE + Alquiler de contador monofásico 0,81 €/mes)"
    ],
    "exclusions": [
      "Aplicable a España Península y Baleares (tarifa 2.0TD ≤ 15 kW, periodo estándar de 30 días). Excluye IGIC de Canarias, IPSI de Ceuta y Melilla, el cargo de financiación del Bono Social (FBS, ej. 6,98 €/CUPS·año en 2026), los descuentos del Bono Social para consumidores vulnerables, alquiler de contador trifásico (1,36 €/mes), la compensación de excedentes de autoconsumo solar y la tarifa de recarga de vehículo eléctrico"
    ],
    "assumptions": [
      "Todos los importes se calculan en céntimos de euro exactos mediante aritmética entera BigInt (redondeo HALF_UP); la potencia fija se prorratea en 30/365 días por factura mensual e incluye el margen regulado PVPC de 3,113 €/kW·año en P1 únicamente cuando P1 ≤ 10 kW y P2 ≤ 10 kW (RD 216/2014); el IEE aplica el máximo entre el tipo vigente y el mínimo legal de 1 €/MWh (art. 99.2 Ley 38/1992); el alquiler del contador digital monofásico se fija en 0,81 €/mes (sujeto a IVA, exento de IEE)"
    ]
  },
  "ruleSets": [
    {
      "id": "es-luz-2td-2026-q1",
      "from": "2026-01-01",
      "toExclusive": "2026-03-22",
      "paramsRef": "es2026Std"
    },
    {
      "id": "es-luz-2td-2026-rdl7",
      "from": "2026-03-22",
      "toExclusive": "2026-06-01",
      "paramsRef": "es2026Rdl7"
    },
    {
      "id": "es-luz-2td-2026-h2",
      "from": "2026-06-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "es2026Std"
    },
    {
      "id": "es-luz-2td-2027",
      "from": "2027-01-01",
      "toExclusive": "2028-01-01",
      "paramsRef": "es2027"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "p1Kw",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "1500",
      "default": "4,60",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "p2Kw",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "1500",
      "default": "4,60",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthlyKwh",
      "type": "integer",
      "min": "0",
      "max": "5000",
      "default": "300",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "puntaPct",
      "type": "integer",
      "min": "0",
      "max": "100",
      "default": "30",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "vallePct",
      "type": "integer",
      "min": "0",
      "max": "100",
      "default": "45",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "priceP1",
      "type": "decimal",
      "scale": 3,
      "min": "0",
      "max": "1500",
      "default": "0,195",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "priceP2",
      "type": "decimal",
      "scale": 3,
      "min": "0",
      "max": "1500",
      "default": "0,125",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "priceP3",
      "type": "decimal",
      "scale": 3,
      "min": "0",
      "max": "1500",
      "default": "0,085",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "piso-345kw-180kwh",
      "kind": "synthetic",
      "values": {
        "p1Kw": "3,45",
        "p2Kw": "3,45",
        "monthlyKwh": "180",
        "puntaPct": "25",
        "vallePct": "50",
        "priceP1": "0,195",
        "priceP2": "0,125",
        "priceP3": "0,085"
      }
    },
    {
      "id": "hogar-460kw-300kwh",
      "kind": "synthetic",
      "values": {
        "p1Kw": "4,60",
        "p2Kw": "4,60",
        "monthlyKwh": "300",
        "puntaPct": "30",
        "vallePct": "45",
        "priceP1": "0,195",
        "priceP2": "0,125",
        "priceP3": "0,085"
      }
    },
    {
      "id": "familia-575kw-450kwh",
      "kind": "synthetic",
      "values": {
        "p1Kw": "5,75",
        "p2Kw": "5,75",
        "monthlyKwh": "450",
        "puntaPct": "35",
        "vallePct": "40",
        "priceP1": "0,195",
        "priceP2": "0,125",
        "priceP3": "0,085"
      }
    },
    {
      "id": "ev-dual-345-730kw-650kwh",
      "kind": "synthetic",
      "values": {
        "p1Kw": "3,45",
        "p2Kw": "7,30",
        "monthlyKwh": "650",
        "puntaPct": "15",
        "vallePct": "70",
        "priceP1": "0,195",
        "priceP2": "0,125",
        "priceP3": "0,085"
      }
    }
  ],
  "params": {
    "es2026Std": {
      "maxKwCenti": "1500",
      "pvpcMaxKwCenti": "1000",
      "maxMonthlyKwh": "5000",
      "maxPct": "100",
      "maxPriceMilliEur": "1500",
      "potenciaP1RegulatedMicroEur": "27704413",
      "pvpcMarginMicroEur": "3113000",
      "potenciaP2AnnualMicroEur": "725423",
      "billingDays": "30",
      "yearDays": "365",
      "ieeNum": "511269632",
      "ieeDen": "10000000000",
      "alquilerMonthlyCents": "81",
      "ivaUnder10Pct": "21",
      "ivaOver10Pct": "21",
      "optPowerDropMaxCenti": "115",
      "optShiftMaxPct": "15"
    },
    "es2026Rdl7": {
      "maxKwCenti": "1500",
      "pvpcMaxKwCenti": "1000",
      "maxMonthlyKwh": "5000",
      "maxPct": "100",
      "maxPriceMilliEur": "1500",
      "potenciaP1RegulatedMicroEur": "27704413",
      "pvpcMarginMicroEur": "3113000",
      "potenciaP2AnnualMicroEur": "725423",
      "billingDays": "30",
      "yearDays": "365",
      "ieeNum": "50000000",
      "ieeDen": "10000000000",
      "alquilerMonthlyCents": "81",
      "ivaUnder10Pct": "10",
      "ivaOver10Pct": "21",
      "optPowerDropMaxCenti": "115",
      "optShiftMaxPct": "15"
    },
    "es2027": {
      "maxKwCenti": "1500",
      "pvpcMaxKwCenti": "1000",
      "maxMonthlyKwh": "5000",
      "maxPct": "100",
      "maxPriceMilliEur": "1500",
      "potenciaP1RegulatedMicroEur": "27249420",
      "pvpcMarginMicroEur": "3113000",
      "potenciaP2AnnualMicroEur": "701063",
      "billingDays": "30",
      "yearDays": "365",
      "ieeNum": "511269632",
      "ieeDen": "10000000000",
      "alquilerMonthlyCents": "81",
      "ivaUnder10Pct": "21",
      "ivaOver10Pct": "21",
      "optPowerDropMaxCenti": "115",
      "optShiftMaxPct": "15"
    }
  },
  "nodes": [
    {
      "id": "checkedP1KwCenti",
      "op": "round.clamp",
      "args": [
        "$in.p1Kw"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxKwCenti",
      "errorField": "p1Kw"
    },
    {
      "id": "checkedP2KwCenti",
      "op": "round.clamp",
      "args": [
        "$in.p2Kw"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxKwCenti",
      "errorField": "p2Kw"
    },
    {
      "id": "checkedMonthlyKwh",
      "op": "round.clamp",
      "args": [
        "$in.monthlyKwh"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxMonthlyKwh",
      "errorField": "monthlyKwh"
    },
    {
      "id": "checkedPuntaPct",
      "op": "round.clamp",
      "args": [
        "$in.puntaPct"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxPct",
      "errorField": "puntaPct"
    },
    {
      "id": "checkedVallePct",
      "op": "round.clamp",
      "args": [
        "$in.vallePct"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxPct",
      "errorField": "vallePct"
    },
    {
      "id": "puntaPlusValle",
      "op": "math.add",
      "args": [
        "$n.checkedPuntaPct",
        "$n.checkedVallePct"
      ]
    },
    {
      "id": "rawLlanoPct",
      "op": "math.sub",
      "args": [
        {
          "int": "100"
        },
        "$n.puntaPlusValle"
      ]
    },
    {
      "id": "llanoPct",
      "op": "round.clamp",
      "args": [
        "$n.rawLlanoPct"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxPct",
      "errorField": "vallePct"
    },
    {
      "id": "checkedPriceP1",
      "op": "round.clamp",
      "args": [
        "$in.priceP1"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxPriceMilliEur",
      "errorField": "priceP1"
    },
    {
      "id": "checkedPriceP2",
      "op": "round.clamp",
      "args": [
        "$in.priceP2"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxPriceMilliEur",
      "errorField": "priceP2"
    },
    {
      "id": "checkedPriceP3",
      "op": "round.clamp",
      "args": [
        "$in.priceP3"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxPriceMilliEur",
      "errorField": "priceP3"
    },
    {
      "id": "p1WithinPvpc",
      "op": "logic.lte",
      "args": [
        "$n.checkedP1KwCenti",
        "$p.pvpcMaxKwCenti"
      ]
    },
    {
      "id": "p2WithinPvpc",
      "op": "logic.lte",
      "args": [
        "$n.checkedP2KwCenti",
        "$p.pvpcMaxKwCenti"
      ]
    },
    {
      "id": "pvpcEligible",
      "op": "logic.and",
      "args": [
        "$n.p1WithinPvpc",
        "$n.p2WithinPvpc"
      ]
    },
    {
      "id": "appliedPvpcMarginMicroEur",
      "op": "logic.if",
      "args": [
        "$n.pvpcEligible",
        "$p.pvpcMarginMicroEur",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "potenciaP1AnnualMicroEur",
      "op": "math.add",
      "args": [
        "$p.potenciaP1RegulatedMicroEur",
        "$n.appliedPvpcMarginMicroEur"
      ]
    },
    {
      "id": "potenciaP1Scaled",
      "op": "math.mul",
      "args": [
        "$n.checkedP1KwCenti",
        "$n.potenciaP1AnnualMicroEur"
      ]
    },
    {
      "id": "potenciaP1Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.potenciaP1Scaled",
        "$p.billingDays",
        {
          "int": "365000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "potenciaP2Scaled",
      "op": "math.mul",
      "args": [
        "$n.checkedP2KwCenti",
        "$p.potenciaP2AnnualMicroEur"
      ]
    },
    {
      "id": "potenciaP2Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.potenciaP2Scaled",
        "$p.billingDays",
        {
          "int": "365000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "potenciaTotalCents",
      "op": "math.add",
      "args": [
        "$n.potenciaP1Cents",
        "$n.potenciaP2Cents"
      ]
    },
    {
      "id": "kwhP1Scaled",
      "op": "math.mul",
      "args": [
        "$n.checkedMonthlyKwh",
        "$n.checkedPuntaPct"
      ]
    },
    {
      "id": "energiaP1Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.kwhP1Scaled",
        "$n.checkedPriceP1",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "kwhP2Scaled",
      "op": "math.mul",
      "args": [
        "$n.checkedMonthlyKwh",
        "$n.llanoPct"
      ]
    },
    {
      "id": "energiaP2Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.kwhP2Scaled",
        "$n.checkedPriceP2",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "kwhP3Scaled",
      "op": "math.mul",
      "args": [
        "$n.checkedMonthlyKwh",
        "$n.checkedVallePct"
      ]
    },
    {
      "id": "energiaP3Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.kwhP3Scaled",
        "$n.checkedPriceP3",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "energiaP1P2Cents",
      "op": "math.add",
      "args": [
        "$n.energiaP1Cents",
        "$n.energiaP2Cents"
      ]
    },
    {
      "id": "energiaTotalCents",
      "op": "math.add",
      "args": [
        "$n.energiaP1P2Cents",
        "$n.energiaP3Cents"
      ]
    },
    {
      "id": "ieeBaseCents",
      "op": "math.add",
      "args": [
        "$n.potenciaTotalCents",
        "$n.energiaTotalCents"
      ]
    },
    {
      "id": "ieePctCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.ieeBaseCents",
        "$p.ieeNum",
        "$p.ieeDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ieeMinCents",
      "op": "math.divRound",
      "args": [
        "$n.checkedMonthlyKwh",
        {
          "int": "10"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ieeMinApplied",
      "op": "logic.gt",
      "args": [
        "$n.ieeMinCents",
        "$n.ieePctCents"
      ]
    },
    {
      "id": "ieeCents",
      "op": "logic.if",
      "args": [
        "$n.ieeMinApplied",
        "$n.ieeMinCents",
        "$n.ieePctCents"
      ]
    },
    {
      "id": "alquilerCents",
      "op": "math.add",
      "args": [
        "$p.alquilerMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "ieeBasePlusIee",
      "op": "math.add",
      "args": [
        "$n.ieeBaseCents",
        "$n.ieeCents"
      ]
    },
    {
      "id": "ivaBaseCents",
      "op": "math.add",
      "args": [
        "$n.ieeBasePlusIee",
        "$n.alquilerCents"
      ]
    },
    {
      "id": "appliedIvaPct",
      "op": "logic.if",
      "args": [
        "$n.pvpcEligible",
        "$p.ivaUnder10Pct",
        "$p.ivaOver10Pct"
      ]
    },
    {
      "id": "ivaCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.ivaBaseCents",
        "$n.appliedIvaPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "taxesTotalCents",
      "op": "math.add",
      "args": [
        "$n.ieeCents",
        "$n.ivaCents"
      ]
    },
    {
      "id": "totalMonthlyCents",
      "op": "math.add",
      "args": [
        "$n.ivaBaseCents",
        "$n.ivaCents"
      ]
    },
    {
      "id": "totalAnnualCents",
      "op": "math.mul",
      "args": [
        "$n.totalMonthlyCents",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "hasConsumption",
      "op": "logic.gt",
      "args": [
        "$n.checkedMonthlyKwh",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeKwhDen",
      "op": "logic.if",
      "args": [
        "$n.hasConsumption",
        "$n.checkedMonthlyKwh",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rawEffectiveGrossMilliEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalMonthlyCents",
        {
          "int": "10"
        },
        "$n.safeKwhDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveGrossMilliEur",
      "op": "logic.if",
      "args": [
        "$n.hasConsumption",
        "$n.rawEffectiveGrossMilliEur",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "canDropFull115",
      "op": "logic.gte",
      "args": [
        "$n.checkedP1KwCenti",
        "$p.optPowerDropMaxCenti"
      ]
    },
    {
      "id": "optPowerDropCenti",
      "op": "logic.if",
      "args": [
        "$n.canDropFull115",
        "$p.optPowerDropMaxCenti",
        "$n.checkedP1KwCenti"
      ]
    },
    {
      "id": "cfPowNewP1Centi",
      "op": "math.sub",
      "args": [
        "$n.checkedP1KwCenti",
        "$n.optPowerDropCenti"
      ]
    },
    {
      "id": "cfPowP1WithinPvpc",
      "op": "logic.lte",
      "args": [
        "$n.cfPowNewP1Centi",
        "$p.pvpcMaxKwCenti"
      ]
    },
    {
      "id": "cfPowPvpcEligible",
      "op": "logic.and",
      "args": [
        "$n.cfPowP1WithinPvpc",
        "$n.p2WithinPvpc"
      ]
    },
    {
      "id": "cfPowPvpcMarginMicro",
      "op": "logic.if",
      "args": [
        "$n.cfPowPvpcEligible",
        "$p.pvpcMarginMicroEur",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "cfPowP1AnnualMicro",
      "op": "math.add",
      "args": [
        "$p.potenciaP1RegulatedMicroEur",
        "$n.cfPowPvpcMarginMicro"
      ]
    },
    {
      "id": "cfPowP1Scaled",
      "op": "math.mul",
      "args": [
        "$n.cfPowNewP1Centi",
        "$n.cfPowP1AnnualMicro"
      ]
    },
    {
      "id": "cfPowP1Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cfPowP1Scaled",
        "$p.billingDays",
        {
          "int": "365000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cfPowTotalCents",
      "op": "math.add",
      "args": [
        "$n.cfPowP1Cents",
        "$n.potenciaP2Cents"
      ]
    },
    {
      "id": "cfPowIeeBaseCents",
      "op": "math.add",
      "args": [
        "$n.cfPowTotalCents",
        "$n.energiaTotalCents"
      ]
    },
    {
      "id": "cfPowIeePctCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cfPowIeeBaseCents",
        "$p.ieeNum",
        "$p.ieeDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cfPowIeeMinApplies",
      "op": "logic.gt",
      "args": [
        "$n.ieeMinCents",
        "$n.cfPowIeePctCents"
      ]
    },
    {
      "id": "cfPowIeeCents",
      "op": "logic.if",
      "args": [
        "$n.cfPowIeeMinApplies",
        "$n.ieeMinCents",
        "$n.cfPowIeePctCents"
      ]
    },
    {
      "id": "cfPowBasePlusIee",
      "op": "math.add",
      "args": [
        "$n.cfPowIeeBaseCents",
        "$n.cfPowIeeCents"
      ]
    },
    {
      "id": "cfPowIvaBaseCents",
      "op": "math.add",
      "args": [
        "$n.cfPowBasePlusIee",
        "$n.alquilerCents"
      ]
    },
    {
      "id": "cfPowAppliedIvaPct",
      "op": "logic.if",
      "args": [
        "$n.cfPowPvpcEligible",
        "$p.ivaUnder10Pct",
        "$p.ivaOver10Pct"
      ]
    },
    {
      "id": "cfPowIvaCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cfPowIvaBaseCents",
        "$n.cfPowAppliedIvaPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cfPowTotalMonthlyCents",
      "op": "math.add",
      "args": [
        "$n.cfPowIvaBaseCents",
        "$n.cfPowIvaCents"
      ]
    },
    {
      "id": "rawOptPowMonthlyCents",
      "op": "math.sub",
      "args": [
        "$n.totalMonthlyCents",
        "$n.cfPowTotalMonthlyCents"
      ]
    },
    {
      "id": "posOptPowMonthly",
      "op": "logic.gt",
      "args": [
        "$n.rawOptPowMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "optPowerGrossMonthlyCents",
      "op": "logic.if",
      "args": [
        "$n.posOptPowMonthly",
        "$n.rawOptPowMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "optPowerGrossAnnualCents",
      "op": "math.mul",
      "args": [
        "$n.optPowerGrossMonthlyCents",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "canShiftFull15",
      "op": "logic.gte",
      "args": [
        "$n.checkedPuntaPct",
        "$p.optShiftMaxPct"
      ]
    },
    {
      "id": "optShiftPct",
      "op": "logic.if",
      "args": [
        "$n.canShiftFull15",
        "$p.optShiftMaxPct",
        "$n.checkedPuntaPct"
      ]
    },
    {
      "id": "optShiftKwhCenti",
      "op": "math.mul",
      "args": [
        "$n.checkedMonthlyKwh",
        "$n.optShiftPct"
      ]
    },
    {
      "id": "cfShiftPuntaPct",
      "op": "math.sub",
      "args": [
        "$n.checkedPuntaPct",
        "$n.optShiftPct"
      ]
    },
    {
      "id": "cfShiftVallePct",
      "op": "math.add",
      "args": [
        "$n.checkedVallePct",
        "$n.optShiftPct"
      ]
    },
    {
      "id": "cfShiftKwhP1Scaled",
      "op": "math.mul",
      "args": [
        "$n.checkedMonthlyKwh",
        "$n.cfShiftPuntaPct"
      ]
    },
    {
      "id": "cfShiftEnergiaP1Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cfShiftKwhP1Scaled",
        "$n.checkedPriceP1",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cfShiftKwhP3Scaled",
      "op": "math.mul",
      "args": [
        "$n.checkedMonthlyKwh",
        "$n.cfShiftVallePct"
      ]
    },
    {
      "id": "cfShiftEnergiaP3Cents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cfShiftKwhP3Scaled",
        "$n.checkedPriceP3",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cfShiftEnP1P2Cents",
      "op": "math.add",
      "args": [
        "$n.cfShiftEnergiaP1Cents",
        "$n.energiaP2Cents"
      ]
    },
    {
      "id": "cfShiftEnergiaTotalCents",
      "op": "math.add",
      "args": [
        "$n.cfShiftEnP1P2Cents",
        "$n.cfShiftEnergiaP3Cents"
      ]
    },
    {
      "id": "cfShiftIeeBaseCents",
      "op": "math.add",
      "args": [
        "$n.potenciaTotalCents",
        "$n.cfShiftEnergiaTotalCents"
      ]
    },
    {
      "id": "cfShiftIeePctCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cfShiftIeeBaseCents",
        "$p.ieeNum",
        "$p.ieeDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cfShiftIeeMinApplies",
      "op": "logic.gt",
      "args": [
        "$n.ieeMinCents",
        "$n.cfShiftIeePctCents"
      ]
    },
    {
      "id": "cfShiftIeeCents",
      "op": "logic.if",
      "args": [
        "$n.cfShiftIeeMinApplies",
        "$n.ieeMinCents",
        "$n.cfShiftIeePctCents"
      ]
    },
    {
      "id": "cfShiftBasePlusIee",
      "op": "math.add",
      "args": [
        "$n.cfShiftIeeBaseCents",
        "$n.cfShiftIeeCents"
      ]
    },
    {
      "id": "cfShiftIvaBaseCents",
      "op": "math.add",
      "args": [
        "$n.cfShiftBasePlusIee",
        "$n.alquilerCents"
      ]
    },
    {
      "id": "cfShiftIvaCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cfShiftIvaBaseCents",
        "$n.appliedIvaPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "cfShiftTotalMonthlyCents",
      "op": "math.add",
      "args": [
        "$n.cfShiftIvaBaseCents",
        "$n.cfShiftIvaCents"
      ]
    },
    {
      "id": "rawOptShiftMonthlyCents",
      "op": "math.sub",
      "args": [
        "$n.totalMonthlyCents",
        "$n.cfShiftTotalMonthlyCents"
      ]
    },
    {
      "id": "posOptShiftMonthly",
      "op": "logic.gt",
      "args": [
        "$n.rawOptShiftMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "optShiftGrossMonthlyCents",
      "op": "logic.if",
      "args": [
        "$n.posOptShiftMonthly",
        "$n.rawOptShiftMonthlyCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "optShiftGrossAnnualCents",
      "op": "math.mul",
      "args": [
        "$n.optShiftGrossMonthlyCents",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "optTotalAnnualCents",
      "op": "math.add",
      "args": [
        "$n.optPowerGrossAnnualCents",
        "$n.optShiftGrossAnnualCents"
      ]
    }
  ],
  "outputs": [
    {
      "id": "pvpcEligible",
      "ref": "$n.pvpcEligible",
      "type": "boolean"
    },
    {
      "id": "ieeMinApplied",
      "ref": "$n.ieeMinApplied",
      "type": "boolean"
    },
    {
      "id": "llanoPct",
      "ref": "$n.llanoPct",
      "type": "integer"
    },
    {
      "id": "potenciaP1Cents",
      "ref": "$n.potenciaP1Cents",
      "type": "money"
    },
    {
      "id": "potenciaP2Cents",
      "ref": "$n.potenciaP2Cents",
      "type": "money"
    },
    {
      "id": "potenciaTotalCents",
      "ref": "$n.potenciaTotalCents",
      "type": "money"
    },
    {
      "id": "energiaP1Cents",
      "ref": "$n.energiaP1Cents",
      "type": "money"
    },
    {
      "id": "energiaP2Cents",
      "ref": "$n.energiaP2Cents",
      "type": "money"
    },
    {
      "id": "energiaP3Cents",
      "ref": "$n.energiaP3Cents",
      "type": "money"
    },
    {
      "id": "energiaTotalCents",
      "ref": "$n.energiaTotalCents",
      "type": "money"
    },
    {
      "id": "ieeBaseCents",
      "ref": "$n.ieeBaseCents",
      "type": "money"
    },
    {
      "id": "ieeCents",
      "ref": "$n.ieeCents",
      "type": "money"
    },
    {
      "id": "alquilerCents",
      "ref": "$n.alquilerCents",
      "type": "money"
    },
    {
      "id": "ivaBaseCents",
      "ref": "$n.ivaBaseCents",
      "type": "money"
    },
    {
      "id": "ivaCents",
      "ref": "$n.ivaCents",
      "type": "money"
    },
    {
      "id": "taxesTotalCents",
      "ref": "$n.taxesTotalCents",
      "type": "money"
    },
    {
      "id": "totalMonthlyCents",
      "ref": "$n.totalMonthlyCents",
      "type": "money"
    },
    {
      "id": "totalAnnualCents",
      "ref": "$n.totalAnnualCents",
      "type": "money"
    },
    {
      "id": "hasConsumption",
      "ref": "$n.hasConsumption",
      "type": "boolean"
    },
    {
      "id": "effectiveGrossMilliEur",
      "ref": "$n.effectiveGrossMilliEur",
      "type": "decimal",
      "scale": 3
    },
    {
      "id": "optPowerDropCenti",
      "ref": "$n.optPowerDropCenti",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "optPowerGrossAnnualCents",
      "ref": "$n.optPowerGrossAnnualCents",
      "type": "money"
    },
    {
      "id": "optShiftPct",
      "ref": "$n.optShiftPct",
      "type": "integer"
    },
    {
      "id": "optShiftKwhCenti",
      "ref": "$n.optShiftKwhCenti",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "optShiftGrossAnnualCents",
      "ref": "$n.optShiftGrossAnnualCents",
      "type": "money"
    },
    {
      "id": "optTotalAnnualCents",
      "ref": "$n.optTotalAnnualCents",
      "type": "money"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "totalMonthlyCents",
          "potenciaTotalCents",
          "energiaTotalCents",
          "optTotalAnnualCents"
        ]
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
      "ES-LUZ-01-DEFAULT-HOGAR-460KW-300KWH",
      "ES-LUZ-02-PISO-345KW-180KWH",
      "ES-LUZ-03-FAMILIA-575KW-450KWH",
      "ES-LUZ-04-EV-DUAL-345-730KW-650KWH",
      "ES-LUZ-05-ZERO-KWH-FIXED-ONLY",
      "ES-LUZ-06-ZERO-KW-ZERO-KWH-METER-ONLY",
      "ES-LUZ-07-ALL-PUNTA-100PCT",
      "ES-LUZ-08-ALL-VALLE-100PCT",
      "ES-LUZ-09-ALL-LLANO-100PCT",
      "ES-LUZ-10-FLAT-MERCADO-LIBRE-24H",
      "ES-LUZ-11-INVERTED-SPREAD-ZERO-SHIFT",
      "ES-LUZ-12-LOW-P1-BELOW-115KW",
      "ES-LUZ-13-LOW-PUNTA-BELOW-15PCT",
      "ES-LUZ-14-MAX-2TD-15KW-5000KWH",
      "ES-LUZ-15-HIGH-VOLATILITY-SPIKE",
      "ES-LUZ-16-HALF-UP-MIDPOINT-CHECK",
      "ES-LUZ-17-IEE-MIN-1EUR-MWH",
      "ES-LUZ-18-OVER-10KW-NO-PVPC-MARGIN",
      "ES-LUZ-19-CROSS-10KW-PVPC-DROP",
      "ES-LUZ-20-HIST-2026-03-21-STD",
      "ES-LUZ-21-HIST-2026-03-22-RDL7-MIN-IEE",
      "ES-LUZ-22-HIST-2026-05-31-RDL7-OVER10KW",
      "ES-LUZ-23-HIST-2026-06-01-REVERT-STD"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
