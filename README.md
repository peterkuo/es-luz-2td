# es-luz-2td — Simulador Factura de la Luz 2.0TD (ES 2026)

100% offline Spain 2026 regulated **2.0TD (`≤ 15 kW`)** residential electricity bill simulator built with `calculator-kit` deterministic `BigInt` (`HALF_UP`) arithmetic.

- **Regulated 2026 Power**: P1 regulated tolls+charges `27,704413 €/kW·año` (CNMC `23,324952` + MITECO `4,379461`) + PVPC commercialisation margin `3,113000 €/kW·año` ONLY when `P1 ≤ 10 kW` and `P2 ≤ 10 kW` per RD 216/2014 (`30,817413 €/kW·año`; omitted above `10 kW`); P2 `0,725423 €/kW·año` (CNMC `0,443770` + MITECO `0,281653`), prorated `30/365` days.
- **3-Period Energy**: Punta (P1), Llano (P2), Valle (P3) with editable pre-tax `€/kWh` rates and strict `puntaPct + vallePct <= 100` validation without silent clamping.
- **Taxes & Meter**: Standard general rates (IEE `5,11269632%` per Ley 38/1992 art. 99.1 with `€1/MWh` residential statutory minimum per art. 99.2 on Power + Energy only; smart meter rental `0,81 €/mes` exempt from IEE; `21%` IVA on total base; excludes temporary Mar–May 2026 reductions and the `€6.98/CUPS·yr` 2026 Bono Social financing charge).
- **Optimization**: Annual savings (`12 × 30-day` basis) from trimming P1 power (up to `1,15 kW`) and shifting up to `15 percentage points` of total usage (e.g. `45 kWh/mo` on `300 kWh`) from Punta to Valle.
