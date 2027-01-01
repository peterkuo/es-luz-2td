# es-luz-2td — Simulador Factura de la Luz 2.0TD (ES 2027)

100% offline Spain 2027 (with 2026 historical rules preserved) regulated **2.0TD (`≤ 15 kW`)** residential electricity bill simulator built with `calculator-kit` deterministic `BigInt` (`HALF_UP`) arithmetic.

- **Regulated 2027 Power** (CNMC Resolution 23 Dec 2026 `BOE-A-2026-27471` + MITECO Order TED/1395/2026 `BOE-A-2026-27419`): P1 regulated tolls+charges `27,249420 €/kW·año` (`23,054645` + `4,194775`) + PVPC commercialisation margin `3,113000 €/kW·año` ONLY when `P1 ≤ 10 kW` and `P2 ≤ 10 kW` per RD 216/2014 (`30,362420 €/kW·año`; omitted above `10 kW`); P2 `0,701063 €/kW·año` (`0,431288` + `0,269775`), prorated `30/365` days.
- **Historical 2026 Rules Preserved**: Includes 2026 CNMC/MITECO tariffs (`BOE-A-2025-26348`, `BOE-A-2025-26705`) and the exact RDL 7/2026 (`BOE-A-2026-6544`) temporary tax window (`2026-03-22` to `2026-05-31`: `0.5%` IEE with `€1/MWh` floor and `10%` IVA for `≤ 10 kW`).
- **3-Period Energy**: Punta (P1), Llano (P2), Valle (P3) with editable pre-tax `€/kWh` rates and strict `puntaPct + vallePct <= 100` validation without silent clamping.
- **Taxes & Meter (2027)**: Standard general rates (IEE `5,11269632%` per Ley 38/1992 art. 99.1 with `€1/MWh` residential statutory minimum per art. 99.2 on Power + Energy only; single-phase remote meter rental `0,81 €/mes` exempt from IEE; `21%` IVA on total base; excludes Bono Social financing FBS and discounts).
- **Optimization**: Annual savings (`12 × 30-day` basis) from trimming P1 power (up to `1,15 kW`) and shifting up to `15 percentage points` of total usage (e.g. `45 kWh/mo` on `300 kWh`) from Punta to Valle.
