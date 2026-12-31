# it-tfr-calc 專案知識庫

## 🎯 願景、憲法與真人原話
- 地區分類：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="IT"`（Italy）。
- 核心痛點：協助義大利受僱勞工直覺比較「TFR 留公司（`RAL / 13.5`、`1.5% + 75% ISTAT` 重估、分離課稅 IRPEF）」與「轉入 Fondo Pensione（`15%` 遞減至 `9%` 離場稅）」的稅後淨實領差距。
- 版本政策：首版 `v001 · Beta`（頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 💡 給人看的技術真相與決策依據
- **2026 vs 2025 IRPEF 中段級距差異**：義大利 2026 年預算法將第 2 級距（€28,001–€50,000）由 35% 調降至 33%，使中高薪族群 TFR 分離課稅邊際稅率略降；為讓 2025 與 2026 年報稅口徑都可查驗，在「？」設定區提供 2026（23/33/43）與 2025（23/35/43）切換。
- **0.50% INPS 法定扣繳（L. 297/1982）**：實務薪資單上 TFR 淨提撥多為 `RAL / 13.5 - 0.50% × RAL`（約 6.91%），而簡化公式常寫 `RAL / 13.5`（7.41%）；預設開啟 0.50% 扣繳並於「？」提供一鍵切換，確保與常見薪資單及公式皆能對賬。
- **高通膨情境下 TFR 可能勝出**：當 ISTAT FOI 通膨偏高（例如 5%–6%）且投資年期短、基金報酬保守時，TFR 的 `1.5% + 75% ISTAT`（17% 稅後約 4.98%）會高於低風險基金收益，試算模型誠實反映雙向勝負而非一面倒推銷基金。

## ⭐ 核心決策與踩坑解法
- `#moreApps` 固定置於「？」彈窗底部（`#feedback` 旁）且不帶任何參數；主頁結果高動機處依 R053 放置 `#share` 分享鈕。
- `offline.html` 與 `tools/history.mjs`、`tools/verify.mjs` 同步白名單 `#moreApps` 與 `#feedback` 前綴，確保離線單檔驗證通過。

## 📥 近期收件區
- （2026-12-27）首版 v001 · Beta 初始化開發完成，待全項驗收與 GH 發布員統一發布。
- （2027-01-01）完成 A 軌 `calculator-kit` v1.1.0 同位取代（`v003`）：
  - **閉式等比級數 BigInt 引擎**：以 `descriptor.json` 220 節點＋6 位元二進位次方（`SCALE = 10^18`、`MS = 10^12`）完整表達 1–45 年複利與 TFR／Fondo 雙軌稅制，無迴圈、零浮點漂移、單次 20 年軌跡僅 ~21ms；並修正舊版 IEEE-754 浮點 0.5 分／0.5 bps 捨入偏差（如 `boundary-10`、`boundary-67`）。
  - **明細口徑對齊（IT-TFR-CALC-P2-001）**：基金與 TFR 兩欄均將「已扣年度稅（20% 收益稅／17% 重估稅）」移作附註、僅於主欄顯示退出稅並精確至小數 2 位，確保 `stock - exitTax = net` 可直接對帳。
  - **比較對偶性踩坑**：`webapp-kit` `batch-regression.mjs` 的 `comparison` 探針固定驗證 `Math.min(...totals)`，故描述檔以 `compare.cost` 搭配 `[-fundNetCents, -tfrNetCents]` 對偶表達收益最大化（UI 與 `calc.js` 仍維持正值淨實領與差額）。
  - **無損遷移與 `fixedHTML` 隔離**：保留 `it-tfr-calc.state.v1` 與 `it-tfr-calc.language`，新增 `state.v2` 並通過雙向回退演練；`app.js` 透過僅含 `.getItem(/.setItem(/.removeItem(` 且各自包 `try/catch` 的代理物件呼叫儲存 API，同時通過 `history.mjs` 隔離檢查與 `stability-lint --strict`（0 error / 0 warn）。
  - **跨裝置桌機一屏**：`>= 960px` 採雙欄一屏工作台（左控制、右結果＋圖表＋4 格齊底線明細），`390×844` 維持精簡單頁。
