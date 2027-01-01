# es-luz-2td 專案知識庫

## 🎯 願景、憲法與真人原話
- 打造西班牙 2027（並保留 2026 歷史規則）2.0TD（≤ 15 kW）住宅電費與雙契約功率試算工具（M02 Energy Bill），100% 離線精準計算並量化西班牙 2.0TD 獨有的「降 P1 功率（維持 P2）」與「尖峰轉離峰」年省空間。

## 💡 給人看的技術真相與決策依據
- **為何 P1 與 P2 功率價差懸殊**：2027 官定 P1 功率（CNMC peaje `23,054645` + MITECO cargo `4,194775` = `27,249420 €/kW·año`；若符合 RD 216/2014 `P1 ≤ 10 kW` 且 `P2 ≤ 10 kW` 的 PVPC 參考再加 CCF `3,113 €` 為 `30,362420 €/kW·año`），而 P2 僅 `0,701063 €/kW·año`（PVPC 參考 >43×，不含 CCF 約 39×），因此雙功率契約（例如電動車戶 `3,45 kW P1 / 7,30 kW P2`）幾乎零固定費增加卻能夜間高功率充電。
- **國定假日並非全部全天 Valle**：依 CNMC Circular 3/2020，僅週六日、1 月 6 日及「固定日期且不可替換」的國定假日全天屬 P3 Valle；移動式國定假日（如耶穌受難日 Viernes Santo）與自治區／地方假日不適用全天 Valle。
- **為何 IEE 不課於電表租金但 IVA 課於全部**：依西班牙 Ley 38/1992 art. 99.1 與 AEAT 規定，IEE（一般 `5,11269632%`；2026-03-22 至 2026-05-31 依 RDL 7/2026 臨時降為 `0,5%`）僅以 `Potencia + Energía` 為稅基，且全程適用 art. 99.2 住宅最低稅額 `1 €/MWh`；單相智慧電表月租 `0,81 €` 免 IEE，但併入 IVA 稅基（一般 `21%`；RDL 7/2026 期間 `≤ 10 kW` 為 `10%`）。
- **為何 `puntaPct + vallePct > 100` 直接拒算而非靜默夾住**：避免使用者誤以為 `Llano` 為負或遭系統偷偷覆寫，`descriptor.json` 與 `calc.js` 同步於 `llanoPct < 0` 原子撤回衍生輸出並提示修法。

## ⭐ 核心決策與踩坑解法
- 全程採用 `calculator-kit` 純 `BigInt` 整數歐分／毫歐 `HALF_UP` 運算，零浮點誤差。
- 跨年度與臨時減稅視窗以 4 段連續 `ruleSets` 切分（`es-luz-2td-2026-q1` / `es-luz-2td-2026-rdl7` / `es-luz-2td-2026-h2` / `es-luz-2td-2027`），透過 `ivaUnder10Pct` 與 `ivaOver10Pct` 參數精確區分 RDL 7/2026 期間 `≤ 10 kW`（10%）與 `> 10 kW`（21%）IVA。
- R266 防護：`DERIVED_OUTPUT_IDS` 納入 `traceRuleVal` 與全部動態子指標；預設 `privacy.share: "none"`（opt-in `#shareIncludeScenarioBtn`）。

## 📥 近期收件區
- `v003`（2027-01-01，MAINT-0101 Inbox #660）：依一次 BOE 法源升級 2027 費率（CNMC `BOE-A-2026-27471` + MITECO Orden TED/1395/2026 `BOE-A-2026-27419`），補齊 2026 RDL 7/2026（`2026-03-22`–`2026-05-31`）歷史規則段與 4 筆歷史邊界 Oracle（共 23 筆），修繕國定假日例外與 P1/P2 倍數限定文案，並將 `docs/LAW-SPEC.md` 升格為 `R0-VERIFIED`。待 Codex 獨立複驗。
