# es-luz-2td 交接文件

- **專案**：`es-luz-2td` — 西班牙 2027（含 2026 歷史規則）2.0TD 住宅電費與雙契約功率試算（M02 Energy Bill，`(A)` 類 `data-region="ES"`、`ES-Peninsula`、`Europe/Madrid`、`EUR`）
- **目前版本**：`v003 · Beta`（由 `v002` 升級，MAINT-0101 Inbox #660 本地修繕）
- **測試矩陣**：[tools/test-profile.json](../tools/test-profile.json)（`confirmed`, `v003`）
- **法規規格**：[docs/LAW-SPEC.md](./LAW-SPEC.md)（`R0-VERIFIED`, Checked At `2027-01-01`, Active `2027-01-01` – `2027-12-31`, `reviewDue: 2028-01-01`）
- **發布狀態**：本地修繕與硬防線全綠並完成本地 `git commit`（未 `git push`、未發布、未投遞 `directory-queue`）；**已就緒，待 Codex ThinkTank-2 / Maintenance Control / Independent Verification Center 獨立複驗**。

## 官方 2027（暨 2026 歷史）法規依據（一次 BOE / AEAT 查證）
- **CNMC Peajes de Acceso 2027（Resolución de 23 de diciembre de 2026，`BOE-A-2026-27471`）**：2.0TD（≤ 15 kW）功率 P1 `23,054645 €/kW·año`、P2 `0,431288 €/kW·año`；電能 P1 `0,030961`、P2 `0,015197`、P3 `0,000071 €/kWh`。
- **MITECO Cargos del Sistema 2027（Orden TED/1395/2026 de 23 de diciembre，`BOE-A-2026-27419`）**：Segmento 1 功率 P1 `4,194775 €/kW·año`、P2 `0,269775 €/kW·año`；電能 P1 `0,061581`、P2 `0,012316`、P3 `0,003079 €/kWh`。合併 Peajes+Cargos 功率 P1 `27,249420 €/kW·año`（加 PVPC 固定商業化利潤 CCF `3,113000 €/kW·año` 依 Orden ETU/1948/2016 與 Orden TEC/1366/2018 DA 2，依 RD 216/2014 僅於 `P1 ≤ 10 kW` 且 `P2 ≤ 10 kW` 計入 → `30,362420 €/kW·año`）、P2 `0,701063 €/kW·año`。
- **AEAT IEE 與 IVA（2027 生效）**：回復一般法定稅率：IEE `5,11269632%`（Ley 38/1992 art. 99.1，含 art. 99.2 住宅最低稅額 `1 €/MWh`，僅課於 `Potencia + Energía`）；單相智慧電表月租 `0,81 €/mes`（Orden IET/1491/2013，免 IEE、計入 IVA）；IVA `21%`。排除 Bono Social 融資費（FBS）與弱勢折扣、三相電表（`1,36 €/mes`）。
- **2026 歷史規則完整保留**：保留 `es-luz-2td-2026-q1`（`2026-01-01`–`2026-03-21`）、`es-luz-2td-2026-rdl7`（`2026-03-22`–`2026-05-31`，依 RDL 7/2026 `BOE-A-2026-6544`：IEE `0,5%` 仍受 `1 €/MWh` 住宅最低稅額下限約束，且 `≤ 10 kW` 適用 `10%` IVA、`> 10 kW` 維持 `21%` IVA）與 `es-luz-2td-2026-h2`（`2026-06-01`–`2026-12-31`）。
- **文案修繕（MAINT-0101）**：依 CNMC Circular 3/2020（`BOE-A-2020-1066`）與 2027 國定假日表（`BOE-A-2026-21254`），於 `locales.js` 雙語明載僅限 1 月 6 日與「固定日期且不可替換」之國定假日為全天 Valle（排除移動假日如 Viernes Santo 及自治區／地方假日），並將 P1/P2 倍數限定說明為 PVPC `≤ 10 kW` 參考（`> 43×` 含 CCF、`≈ 39×` 不含 CCF）。

## 公開清單 1 行介紹草稿
- 西班牙 2027 2.0TD 住宅電費模擬器：雙契約功率 P1/P2、三時段電價、IEE 5.11269632%、電表租金與 21% IVA 精算（含 2026 RDL 7/2026 歷史規則），附降功率與離峰移轉年省評估。

## 歷史審查紀錄
- **Codex 獨立複審 (R3, 2026-12-30, v001)**: PASS (0 P0 / 0 P1 / 0 P2, **97/100**), session 01a2c5c1-22a4-7542-93f8-329f0e3bd52b。
- **MAINT-0101 本地修繕 (2027-01-01, v003, Inbox #660)**: 完成 2027 BOE 法源升級、2026 RDL 7/2026 分段規則與 `LAW-SPEC.md` `R0-VERIFIED` 升級，**待 Codex ThinkTank-2 / Maintenance Control / Independent Verification Center 獨立複驗**。
