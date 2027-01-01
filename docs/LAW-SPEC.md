# LAW-SPEC — `es-luz-2td` (`Spain` `2027` + `2026` historical)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。產品研發及法規驗收前須從共用庫以 `check-law-spec.mjs` 的 `--require-r0-verified` 模式檢查本案。舊案補證的一般格式檢查只供唯讀對帳。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `es-luz-2td`
- **Primary Model / Region**: `M02` · `ES` (`timeZone`: `Europe/Madrid`)
- **Active Law Window**: `2027-01-01` to `2027-12-31` (`reviewDue`: `2028-01-01`; historical rules preserved for `2026-01-01` to `2026-12-31` including RDL 7/2026 `2026-03-22` to `2026-05-31`)
- **R0 Status**: `R0-VERIFIED`（獨立雙核通過 · Checked At: `2027-01-01`）
- **Rule pin**: `ES.LUZ_2TD.2027.v1` / entitlement (§3.1), payment (§3.2), exclusions (§3.3). Require matching `LAW_META`, service, dates and primary evidence before use. Offline parameter snapshot SHA-256 (UTF-8, no newline) `aea3a35c5eb7b3dd9da5ab589e100e79b48e05bad0b909da37fdfd2bab89fe2c` over `ES.LUZ_2TD.2027.v1|2027|peninsula|P1:23.054645+4.194775|P2:0.431288+0.269775|CCF:3.113|IEE:5.11269632|IVA:21|minimum:1/MWh|meter:0.81,1.36|hist2026:P1:23.324952+4.379461|P2:0.443770+0.281653|FBS2026:6.979247|RDL7:0322..0531:0.5,10/21`.
- **Review**: Peninsular and Balearic household, 2.0TD (`≤ 15 kW`), one supply. Recheck tax accrual, retailer eligibility, actual days and contract charges. Review on any statutory change or new calendar year.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | CNMC Resolución de 23 de diciembre de 2026, 2027 network tolls, Annex I (`BOE-A-2026-27471`, BOE núm. 322, 29/12/2026) | `2027-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2026-27471` |
| S2 | MITECO Orden TED/1395/2026, de 23 de diciembre, Segmento 1 system charges (`BOE-A-2026-27419`, BOE núm. 322, 29/12/2026) | `2027-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2026-27419` |
| S3 | CNMC Circular 3/2020, 2.0TD connection class and time-of-use windows (`BOE-A-2020-1066`) | `2026-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/buscar/act.php?id=BOE-A-2020-1066` |
| S4 | RD 216/2014 consolidated, PVPC eligibility (`≤ 10 kW` both periods), power, energy and FBS (`BOE-A-2014-3376`) | `2026-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/buscar/act.php?id=BOE-A-2014-3376` |
| S5 | Orden ETU/1948/2016 Annex II, CCF fixed commercialisation margin `3.113 €/kW·yr` continued under S6 | `2026-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/eli/es/o/2016/12/22/etu1948` |
| S6 | Orden TEC/1366/2018 Additional Provision 2, CCF continuation pending replacement (`BOE-A-2018-17606`) | `2026-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/buscar/act.php?id=BOE-A-2018-17606` |
| S7 | Ley 38/1992 arts. 95, 97, 99, Impuesto Especial sobre la Electricidad (IEE `5.11269632%` and `€1/MWh` residential minimum) | `2026-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/eli/es/l/1992/12/28/38/con/20260321` |
| S8 | AEAT Impuesto Especial sobre la Electricidad, tax rates and statutory minimum | `2026-01-01` – `2027-12-31` | `in-force` | `https://sede.agenciatributaria.gob.es/Sede/impuestos-especiales-medioambientales/impuesto-especial-sobre-electricidad/liquidacion-pago-impuesto/tipo-impositivo.html` |
| S9 | AEAT IVA Manual, general `21%` electricity VAT rate and 2026 temporary relief reversion | `2026-01-01` – `2027-12-31` | `in-force` | `https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-01-novedades-destacar-2026/tipos-impositivos.html` |
| S10 | Orden IET/1491/2013, remotely managed domestic meter rentals (`0.81 €/mo` single-phase, `1.36 €/mo` three-phase) | `2026-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2013-8561` |
| S11 | Dirección General de Trabajo, Resolución de 8 de octubre de 2026, 2027 labour holidays (`BOE-A-2026-21254`) | `2027-01-01` – `2027-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2026-21254` |
| S12 | CNMC Resolución de 18 de diciembre de 2025, 2026 network tolls (`BOE-A-2025-26348`, historical) | `2026-01-01` – `2026-12-31` | `historical` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2025-26348` |
| S13 | MITECO Orden TED/1524/2025, 2026 Segmento 1 system charges and FBS `6.979247 €/CUPS·yr` (`BOE-A-2025-26705`, historical) | `2026-01-01` – `2026-12-31` | `historical` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2025-26705` |
| S14 | Real Decreto-ley 7/2026, de 20 de marzo (`BOE-A-2026-6544`), temporary IEE `0.5%` and IVA `10%` (`≤ 10 kW`) 22 Mar–31 May 2026 | `2026-03-22` – `2026-05-31` | `historical` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2026-6544` |
| S15 | Dirección General de Trabajo, 2026 labour holidays annex (`BOE-A-2025-21667`, historical) | `2026-01-01` – `2026-12-31` | `historical` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2025-21667` |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

S1–S4, S12–S13. Low voltage `≤ 1 kV` and each power period `≤ 15 kW` (`2.0TD`). Annual fixed `EUR/kW·yr` and variable `EUR/kWh`. Commodity and other retailer costs are additional.

**Active 2027 Regulated 2.0TD Tariffs (`2027-01-01` – `2027-12-31`, S1–S2):**

| Component | Network toll (CNMC S1) | System charge (MITECO S2) | Sum |
|---|---:|---:|---:|
| Power P1 | 23.054645 | 4.194775 | 27.249420 |
| Power P2 | 0.431288 | 0.269775 | 0.701063 |
| Energy P1 | 0.030961 | 0.061581 | 0.092542 |
| Energy P2 | 0.015197 | 0.012316 | 0.027513 |
| Energy P3 | 0.000071 | 0.003079 | 0.003150 |

**Historical 2026 Regulated 2.0TD Tariffs (`2026-01-01` – `2026-12-31`, S12–S13):**

| Component | Network toll (CNMC S12) | System charge (MITECO S13) | Sum |
|---|---:|---:|---:|
| Power P1 | 23.324952 | 4.379461 | 27.704413 |
| Power P2 | 0.443770 | 0.281653 | 0.725423 |
| Energy P1 | 0.033261 | 0.064292 | 0.097553 |
| Energy P2 | 0.016409 | 0.012858 | 0.029267 |
| Energy P3 | 0.000077 | 0.003215 | 0.003292 |

**Time-of-use windows (S3, S11, S15):** Local peninsular working weekdays: Energy P1 `10:00–14:00` and `18:00–22:00`; P2 `08:00–10:00`, `14:00–18:00` and `22:00–24:00`; P3 `00:00–08:00`. Saturdays, Sundays, **6 January (Epiphany)**, and **non-substitutable fixed-date national holidays** are all-day P3. Movable national holidays (e.g. Good Friday / Viernes Santo), substitutable holidays, and regional/local holidays are **NOT** all-day P3. Power P1 combines energy P1 and P2; power P2 corresponds to energy P3.

**PVPC CCF, Bono Social Financing (FBS), and Meter Rental (S4–S6, S10, S13):**
- PVPC is available to individuals or qualifying microenterprises at `≤ 1 kV` and **`≤ 10 kW` in BOTH periods** (`P1 ≤ 10 kW` AND `P2 ≤ 10 kW`).
- When PVPC-eligible, add the continued fixed commercialisation margin CCF **`€3.113/kW·yr`** on P1 only:
  - 2027 P1 with CCF: `27.249420 + 3.113000 = €30.362420/kW·yr` (ratio vs P2 `0.701063`: `43.31×`; without CCF: `38.87×`).
  - 2026 P1 with CCF: `27.704413 + 3.113000 = €30.817413/kW·yr` (ratio vs P2 `0.725423`: `42.48×`; without CCF: `38.19×`).
- Bono Social financing (`FBS`, e.g., `€6.979247/CUPS·yr` in 2026 under S13, separately allocated in 2027 via ministerial orders) is explicitly excluded from the 30-day subtotal and disclosed in help/exclusions.
- Domestic remote time-differentiated meter rental (S10): single-phase **`€0.81/month`** (modelled), three-phase `€1.36/month` (excluded/disclosed). Exempt from IEE, subject to IVA.

**Tax Accrual Windows (S7–S9, S14):**

| Accrual Period | RuleSet ID | Electricity Duty (IEE) | IVA |
|---|---|---:|---|
| `2026-01-01` – `2026-03-21` | `es-luz-2td-2026-q1` | `5.11269632%` | `21%` |
| `2026-03-22` – `2026-05-31` (inclusive, RDL 7/2026 S14) | `es-luz-2td-2026-rdl7` | `0.5%` | `10%` if `P1 ≤ 10 kW` & `P2 ≤ 10 kW`, else `21%` |
| `2026-06-01` – `2026-12-31` | `es-luz-2td-2026-h2` | `5.11269632%` | `21%` |
| `2027-01-01` – `2027-12-31` (**Active**) | `es-luz-2td-2027` | `5.11269632%` | `21%` |

IEE residential statutory minimum **`€1.00/MWh`** (`0.001 €/kWh`, Ley 38/1992 art. 99.2) applies throughout all periods (including the `0.5%` RDL 7/2026 window). The conditional June 2026 extension did not activate because the April 2026 electricity CPI threshold was not exceeded; all crisis reductions expired before `2027-01-01`.

### 3.2 Formula, Calculation Order & Statutory Rounding

- **Statutory rules**: Sum each contracted `kW × annual price`, prorate by `30 / 365` days (both 2026 and 2027 are non-leap years). Include CCF (`€3.113/kW·yr`) on P1 only when `P1 ≤ 10 kW && P2 ≤ 10 kW`. Add 3-period user-entered pre-tax energy costs (`kWh × share% × €/kWh`, rejecting `puntaPct + vallePct > 100` without silent clamping). Compute `IEE = max(roundHalfUp(ieeBase × ieeRate), roundHalfUp(kWh × 0.001))` where `ieeBase = potenciaTotal + energiaTotal` (meter rental excluded). Compute `IVA = roundHalfUp((ieeBase + IEE + 0.81) × appliedIvaPct)`.
- **Product assumptions**: 30-day billing subtotal excluding FBS; single-phase `€0.81/mo` meter rental; all-in pre-tax energy prices entered by user (no double-counting of S1–S2 energy tolls/charges); `BigInt` integer Euro-cent `HALF_UP` rounding per line; annual view = `12 × 30-day` bills (360 days); counterfactual optimization recomputes full bill engine for `−1.15 kW` P1 drop and `15 pp` Punta→Valle shift.

### 3.3 Eligibility, Exceptions & Exclusions

Applies to Spain Peninsula & Balearics (`2.0TD ≤ 15 kW`). Excludes Canary Islands (IGIC), Ceuta & Melilla (IPSI), max-demand penalties, reactive energy, Bono Social financing (FBS) and vulnerable-consumer discounts, solar self-consumption net-billing credits, three-phase meter rental (`€1.36/mo`), and non-residential IEE minimum (`€0.50/MWh`). Either power period above `15 kW` leaves 2.0TD and is rejected.

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding (using €0.20 / €0.15 / €0.10 per kWh, 25% / 50% / 25% split → €0.15/kWh unless noted):

1. **Case 1 (2027-01-01 Active, 4/4 kW, 300 kWh)**: `30/365 × 4 × (30.362420 and 0.701063)` → `€9.98 + €0.23 = €10.21`. Energy `€45.00`. IEE `max(55.21 × 0.0511269632, 0.30) = €2.82`. IVA base `55.21 + 2.82 + 0.81 = €58.84`; `21%` IVA `€12.36` → **€71.20** (`7120` cents).
2. **Case 2 (2027-01-01 Active, 10/10 kW, 200 kWh)**: `30/365 × 10 × (30.362420 and 0.701063)` → `€24.96 + €0.58 = €25.54`. Energy `€30.00`. IEE `max(55.54 × 0.0511269632, 0.20) = €2.84`. IVA base `€59.19`; `21%` IVA `€12.43` → **€71.62** (`7162` cents).
3. **Case 3 (2027-01-01 Active, 4/11 kW, 200 kWh — >10 kW omits CCF)**: `30/365 × (4 × 27.249420 and 11 × 0.701063)` → `€8.96 + €0.63 = €9.59`. Energy `€30.00`. IEE `€2.02`. IVA base `€42.42`; `21%` IVA `€8.91` → **€51.33** (`5133` cents).
4. **Case 4 (2027-01-01 Active, 15/15 kW, 300 kWh — 2.0TD max)**: `30/365 × 15 × (27.249420 and 0.701063)` → `€33.60 + €0.86 = €34.46`. Energy `€45.00`. IEE `€4.06`. IVA base `€84.33`; `21%` IVA `€17.71` → **€102.04** (`10204` cents).
5. **Case 5 (2026-03-22 Historical RDL 7/2026, 4/4 kW, 300 kWh — 0.5% IEE hits €1/MWh min & 10% IVA)**: `30/365 × 4 × (30.817413 and 0.725423)` → `€10.13 + €0.24 = €10.37`. Energy `€45.00`. IEE `max(55.37 × 0.005 = 0.28, 0.30 min) = €0.30`. IVA base `55.37 + 0.30 + 0.81 = €56.48`; `10%` IVA (`≤ 10 kW`) `€5.65` → **€62.13** (`6213` cents). (Same inputs on `2026-03-21` give **€71.40**; on `2026-05-31` at `11/4 kW` give IEE `€0.35`, `21%` IVA `€15.00` → **€86.45**.)

---

## 5. Uncertainties & Open Questions

- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-31` | 2026 residential tariffs | `verified-enacted-in-force` | S12–S13, S3–S10 | Recorded official 2026 rates for independent review. |
| `2027-01-01` | 2027 CNMC peajes (`BOE-A-2026-27471`) and MITECO cargos (`Orden TED/1395/2026`, `BOE-A-2026-27419`) effective 2027-01-01 | `verified-enacted-in-force` | S1, S2 | Added `es-luz-2td-2027` active ruleSet (`27.249420` + `3.113` CCF / `0.701063` €/kW·yr), updated LAW_META to 2027 (`reviewDue: 2028-01-01`), preserved 2026 historical ruleSets, updated oracles and UI. |
| `2027-01-01` | Historical RDL 7/2026 temporary IEE `0.5%` + IVA `10%` (`≤ 10 kW`) window `2026-03-22` – `2026-05-31` | `verified-enacted-in-force` | S7–S9, S14 | Split 2026 historical ruleSets into `es-luz-2td-2026-q1`, `es-luz-2td-2026-rdl7`, and `es-luz-2td-2026-h2` with boundary oracles; verified reversion to `5.11269632%` IEE and `21%` IVA on `2026-06-01` and `2027-01-01`. |
| `2027-01-01` | National holiday copy missed CNMC Circular 3/2020 movable/substitutable exclusions | `implementation-bug` | S3, S11, S15 | Updated `locales.js` (`es` and `en` `scopeBody`) to specify non-substitutable fixed-date national holidays + 6 January only (excluding movable holidays like Good Friday and regional/local holidays). |
| `2027-01-01` | P1/P2 ratio copy lacked PVPC ≤10 kW CCF qualification | `implementation-bug` | S1–S6 | Updated `locales.js` (`es` and `en` `scopeBody`) to qualify the `>43×` ratio as PVPC `≤ 10 kW` reference with CCF (`~39×` without CCF). |
