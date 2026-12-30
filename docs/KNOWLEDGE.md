# es-luz-2td 專案知識庫

## 🎯 願景、憲法與真人原話
- 打造西班牙 2026 2.0TD（≤ 15 kW）住宅電費與雙契約功率試算工具（M02 Energy Bill），100% 離線精準計算並量化西班牙 2.0TD 獨有的「降 P1 功率（維持 P2）」與「尖峰轉離峰」年省空間。

## 💡 給人看的技術真相與決策依據
- **為何 P1 與 P2 功率價差達 42.5 倍**：2026 官定 P1 功率（CNMC peaje + MITECO cargo + PVPC margen 3,113 €）高達 `30,817413 €/kW·año`，而 P2 僅 `0,725423 €/kW·año`，因此雙功率契約（例如電動車戶 `3,45 kW P1 / 7,30 kW P2`）幾乎零固定費增加卻能夜間高功率充電。
- **為何 IEE 不課於電表租金但 IVA 課於全部**：依西班牙 Ley 38/1992 art. 99.1 與 AEAT 規定，IEE `5,11269632%` 僅以 `Potencia + Energía` 為稅基；智慧電表月租 `0,81 €` 免 IEE，但併入 21% IVA 稅基。
- **為何 `puntaPct + vallePct > 100` 直接拒算而非靜默夾住**：避免使用者誤以為 `Llano` 為負或遭系統偷偷覆寫，`descriptor.json` 與 `calc.js` 同步於 `llanoPct < 0` 原子撤回衍生輸出並提示修法。

## ⭐ 核心決策與踩坑解法
- 全程採用 `calculator-kit` 純 `BigInt` 整數歐分／毫歐 `HALF_UP` 運算，零浮點誤差。
- R266 防護：`DERIVED_OUTPUT_IDS` 納入 `traceRuleVal` 與全部動態子指標；預設 `privacy.share: "none"`（opt-in `#shareIncludeScenarioBtn`）。

## 📥 近期收件區
- `v001` 首版建置完成並完成 Codex R1 7 項修繕（移除 `normalizeStateRuntime` 靜默夾住 `vallePct`、補齊 Ley 38/1992 art. 99.2 住宅 IEE `1 €/MWh` 最低稅額、實施 RD 216/2014 `≤ 10 kW` PVPC 利潤上限、對齊 `12×30日` 降功率年省與「15 個百分點」移轉文案、揭露 2026 年 3–5 月臨時減稅與 Bono Social `6,98 €/CUPS·año` 融資費排除）。
