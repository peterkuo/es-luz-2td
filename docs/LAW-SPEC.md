# LAW-SPEC — `es-luz-2td` (`Spain` `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。產品研發及法規驗收前須從共用庫以 `check-law-spec.mjs` 的 `--require-r0-verified` 模式檢查本案。舊案補證的一般格式檢查只供唯讀對帳。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `es-luz-2td`
- **Primary Model / Region**: `M02` · `ES` (`timeZone`: `Europe/Madrid`)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (`reviewDue`: `2027-01-01`)
- **R0 Status**: `DRAFT`（獨立雙核通過後改為 `R0-VERIFIED` · Checked At: `2026-12-31`）
- **Rule pin**: ES.LUZ_2TD.2026.v1 / entitlement (§3.1), payment (§3.2), exclusions (§3.3). Require matching LAW_META, service, dates and primary evidence before use. Offline parameter snapshot SHA-256 (UTF-8, no newline) `deb25ad941a1697bee1c03e25640474e01c618a017e038d0f3cce54ad4947add` over `ES.LUZ_2TD.2026.v1|2026|peninsula|P1:23.324952+4.379461|P2:0.443770+0.281653|CCF:3.113|FBS:6.979247|IEE:5.11269632,0.5|IVA:21,10|0322..0531|minimum:1/MWh|meter:0.81,1.36`.
- **Review**: Peninsular household, 2.0TD, one supply. Recheck tax accrual, retailer eligibility, actual days and contract charges. Review on any statutory change or new calendar year.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | CNMC resolution 18 December 2025, 2026 network tolls, Annex I | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2025-26348` |
| S2 | Orden TED/1524/2025, segment 1 system charges and social tariff financing | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2025-26705` |
| S3 | CNMC Circular 3/2020, connection class and timing | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/buscar/act.php?id=BOE-A-2020-1066` |
| S4 | RD 216/2014 consolidated, PVPC eligibility, power, energy and FBS | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/buscar/act.php?id=BOE-A-2014-3376` |
| S5 | Orden ETU/1948/2016 annex II, CCF value continued under S6 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/eli/es/o/2016/12/22/etu1948` |
| S6 | Orden TEC/1366/2018 additional provision 2, CCF continuation pending replacement | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/buscar/act.php?id=BOE-A-2018-17606` |
| S7 | Ley 38/1992 arts. 95, 97, 99, electricity tax | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/eli/es/l/1992/12/28/38/con/20260321` |
| S8 | AEAT electricity duty, 2026 rates and minimum | `2026-01-01` – `2026-12-31` | `in-force` | `https://sede.agenciatributaria.gob.es/Sede/impuestos-especiales-medioambientales/impuesto-especial-sobre-electricidad/liquidacion-pago-impuesto/tipo-impositivo.html` |
| S9 | AEAT 2026 VAT manual, temporary energy relief and reversion | `2026-01-01` – `2026-12-31` | `in-force` | `https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-01-novedades-destacar-2026/tipos-impositivos.html` |
| S10 | Orden IET/1491/2013, remotely managed domestic meter rentals | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2013-8561` |
| S11 | Dirección General de Trabajo, 2026 labour holidays annex, April | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.boe.es/buscar/doc.php?id=BOE-A-2025-21667` |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

S1–S4. Low voltage ≤1 kV and each power period ≤15 kW. Annual fixed EUR/kW and variable EUR/kWh. Commodity and other retailer costs are additional.

| Component | Network toll | System charge | Sum |
|---|---:|---:|---:|
| Power P1 | 23.324952 | 4.379461 | 27.704413 |
| Power P2 | 0.443770 | 0.281653 | 0.725423 |
| Energy P1 | 0.033261 | 0.064292 | 0.097553 |
| Energy P2 | 0.016409 | 0.012858 | 0.029267 |
| Energy P3 | 0.000077 | 0.003215 | 0.003292 |

S3, local peninsular working weekdays. Energy P1 10–14 and 18–22, P2 08–10, 14–18 and 22–24, P3 00–08. Saturdays, Sundays, 6 January and national holidays excluding substitutable and non-fixed dates are all P3. Power P1 combines energy P1 and P2, power P2 corresponds to energy P3.

S4–S6. PVPC available to individuals or qualifying microenterprises at ≤1 kV and ≤10 kW **in both periods**. With actual PVPC add the continued fixed marketing term CCF €3.113/kW/year on P1 only, giving €30.817413/kW/year. The separately prorated social-financing component FBS is €6.979247/CUPS/year under S2. Eligibility alone does not prove a PVPC contract. S10 domestic remote time-differentiated meter rental: single phase €0.81/month, three phase €1.36/month.

| 2026 tax accrual (S7–S9) | Electricity duty IEE | IVA |
|---|---:|---:|
| 1 Jan–21 Mar | 5.11269632% | 21% |
| 22 Mar–31 May inclusive | 0.5% | 10% for contracted power ≤10 kW or qualifying severe social-benefit recipients, otherwise 21% |
| 1 Jun–31 Dec | 5.11269632% | 21% |

IEE minimum €1/MWh for household use throughout, €0.50/MWh for specified industrial, eligible docked vessels or rail use outside scope. The June extension was conditional and did not apply.

### 3.2 Formula, Calculation Order & Statutory Rounding

- **Statutory rules**. Sum each contracted kW times its annual price, prorate by billed days / 365 in 2026. Include applicable CCF on P1 and prorated FBS for PVPC. Use hourly data for actual PVPC energy. For normal supplies apply the electricity duty at accrual when payment becomes due, using the supply tax base excluding the duty itself. Compare the rate amount with Q × 0.001 EUR for households. Apply applicable IVA after IEE.
- **Product assumptions**. The checks isolate a 30-day subtotal excluding FBS, using one €0.81 rental outside IEE but inside IVA. Enter all-in pre-tax energy prices, with no second addition of S1–S2. Use €0.20, €0.15 and €0.10, shares 25%, 50%, 25% → €0.15/kWh. Round individual power lines, energy, duty and IVA half up to cents. No claim of mandatory line rounding or exact complete PVPC billing. An annual scenario of 12 such periods covers 360 days.

### 3.3 Eligibility, Exceptions & Exclusions

Exclude islands, Ceuta and Melilla, max-demand penalties, reactive energy, special exemptions, self-consumption credits and discounts. For the checks choose PVPC when both powers ≤10 and a synthetic free-market tariff with regulated power costs only otherwise. A variable rate needs supplier and consumption evidence. A price reduction ending in an accrual period cannot be inferred from the meter-read dates alone.

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding:

1. **Case 1 (21 March, 4/4 kW, 300 kWh)**. 30/365 × 4 × (30.817413 and 0.725423) gives €10.13 + €0.24. Add €45 energy. IEE max(55.37 × 0.0511269632, 0.30) = €2.83. €59.01 including meter + €12.39 IVA → **€71.40**.
2. **Case 2 (22 March, identical load)**. €55.37 × 0.005 = €0.27685 below €0.30 minimum. €55.37 + €0.30 + €0.81 = €56.48. 10% IVA €5.65 → **€62.13**. Same 31 May.
3. **Case 3 (1 June, 10/10 kW, 200 kWh)**. Annual prices × 10 × 30/365 → €25.33 + €0.60. Energy €30. IEE €2.86, base including meter €59.60, IVA €12.52 → **€72.12**.
4. **Case 4 (July, 4/11 kW, 200 kWh)**. No CCF. 30/365 × (4 × 27.704413 and 11 × 0.725423) → €9.11 + €0.66. Add €30, €2.03 duty, €0.81 rental, €8.95 IVA → **€51.56**.
5. **Case 5 (December, 15/15 kW, 300 kWh)**. 30/365 × 15 × (27.704413 and 0.725423) → €34.16 + €0.89. Add €45, €4.09 duty, €0.81 rental, €17.84 IVA → **€102.79**. Either period above 15 kW leaves 2.0TD.

---

## 5. Uncertainties & Open Questions

- Recheck any replacement CCF order. These are scoped tax and tariff examples. A complete PVPC settlement must include FBS (€6.979247 × 30/365 ≈ €0.57 before taxes) and metered hourly data.

- **MISMATCH — two explanatory statements**. Both language versions of locales.js scopeBody describe national holidays as all-day valley. S3 excludes non-fixed and substitutable holidays, except the expressly named 6 January. Example: S11 lists Good Friday 3 April 2026 as a national holiday. It is movable. At 11:00 on that Friday the mainland tariff period is P1, not P3. No automatic calendar allocation is inferred because the calculator accepts user-entered shares.
- The same text presents P1 power as over 42 times P2 without limiting that comparison to the PVPC reference. With CCF, 30.817413 / 0.725423 ≈ 42.48. Without it, as in cases 4–5, 27.704413 / 0.725423 ≈ 38.19. No change to the regulated price table is indicated.
- After initial DRAFT validation, calc.js and tools/calculator-kit/descriptor.json returned €71.40, €72.12, €51.56 and €102.79 in cases 1, 3, 4 and 5. Standard-only mode also returns €71.40 on 22 March and 31 May rather than case 2's €62.13. Both the temporary measures and FBS are explicitly excluded. Date acceptance does not certify actual settlement in that interval. The €0.30 minimum was reproduced separately at 300 kWh, 1 kW both periods and zero synthetic energy rates. P1 10.01 kW or P2 11 kW removes CCF. 15.01 kW and adjoining calendar years rejected.
- The annual view represents 360 days. A reduction from 11 to 9.85 kW with P2 at 4 kW and case 1 energy assumptions triggers the PVPC model and lowers totals from €90.37 to €90.25, matching the displayed €1.44 annual scenario. Real contract switching remains outside scope.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-31` | 2026 residential tariffs | `verified-enacted-in-force` | S1–S10 | Recorded official rates for independent review. |
| `2026-12-31` | National holiday statement misses exceptions | `implementation-bug` | S3, S11 | Recorded movable Good Friday counterexample. |
| `2026-12-31` | P1 greater than 42 times P2 outside PVPC | `implementation-bug` | S1–S6 | Applies only with the assumed CCF. |
| `2026-12-31` | Temporary tax reduction and separate FBS | `verified-enacted-in-force` | S2, S4, S7–S9 | Explicit exclusions documented. Restrict comparisons to stated scope. |
