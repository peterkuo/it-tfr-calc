# it-tfr-calc 接手紀錄

## 專案定位與地區標記
- **產品名稱**：IT TFR Severance & Fund（中文：義大利離職金 TFR 試算／義大利文：Calcolatore TFR e Fondo）
- **Slug / Repo**：`it-tfr-calc` / `peterkuo/it-tfr-calc`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`IT`**（公開清單 `webApps` 標記 `data-region="IT"`）。
- **語系政策**：產品內文 UI 支援 `it` + `en`（其餘首選語系依規範自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附義大利地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示（180/192/512 PNG）、`node tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留白名單外部連結 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`），內含完整 MIT License。

## 雙導流按鈕配置
1. **作品主頁連結（`id="moreApps"`）**：固定指向 `https://peterkuo.github.io/webApps/`（`target="_blank" rel="noopener noreferrer"`、無參數），僅置於「？」彈窗底部（`#feedback` 旁），主頁未放。
2. **分享按鈕（`id="share"`）**：依 R053 置於主頁結果圖卡動作區，支援 `navigator.share` 與剪貼簿回退複製試算對比摘要。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-tfr-calc --strict
node C:\projects\webApp\webapp-kit\tools\concurrency-gate.mjs acquire-slot "it-tfr-calc-dev" "stability-smoke" --max 3 --ttl 300
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-tfr-calc
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **預期公開網址**：`https://peterkuo.github.io/it-tfr-calc/`（Public，主分支 `main`，Pages 來源 `main` `/` 根目錄）
- **目前發布狀態**：已完成本機獨立 Git 初始化與乾淨 `main` 提交，並已登記 Local 清單（`catalog.mjs`）；**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（標註 `data-region="IT"`、`Beta`）。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`app-192.png`、`app-512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步建置零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 TFR `RAL / 13.5`、0.50% INPS、`1.5% + 75% ISTAT` 17% 重估稅、2025/2026 IRPEF 分離課稅、Fondo Pensione 15%→9% 與 20% 稅、`(A)` 類 `it`+`en` 語系回退、18 語 `directory-names.json`、雙導流按鈕與離線白名單、SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-tfr-calc --strict`：PASS（0 error(s), 0 warn(s)）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-tfr-calc`（concurrency-gate 槽位保護下）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`it`/`en`、`file://offline.html`、RAL 微調 + Reset/Undo + `?` 彈窗 + `#moreApps`/`#share` 配置）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據（2025–2026）
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規與稅率常數依據：
  - **TFR 提撥**：Art. 2120 Codice Civile（`RAL / 13.5`，約 7.41%）；L. 297/1982（法定 0.50% INPS 扣繳後淨提撥約 6.91%，「？」內可切換比較）。
  - **TFR 年度重估與稅負**：`1.5% + 75% ISTAT FOI`，年度重估利得課徵 **17%** 替代稅（L. 190/2014）。
  - **TFR 離職分離課稅**：Art. 19 TUIR（以 `reddito di riferimento = (TFR 累計本金 / 年資) × 12` 計算平均 IRPEF 稅率），支援 **2026 預算法 3 級距（23% ≤ €28k / 33% €28k–€50k / 43% > €50k）** 與 **2025 級距（23% / 35% / 43%）** 切換。
  - **Fondo Pensione**：D.Lgs. 252/2005，年度投資報酬課徵 **20%** 替代稅（公債配額 12.5% 於說明頁註明），提領時本金部分課徵 **15% 遞減至 9%**（第 15 年後每年 −0.30%，滿 35 年達最低 9%）。

## 已知限制與下一步
- 實際 Agenzia delle Entrate 分離課稅復算採用離職前 5 年平均 IRPEF 稅率，企業預扣採用當年級距；公債比例較高之 Fondo Pensione 保守型部位享 12.5% 優惠稅率（本試算預設採標準 20% 稅率保守估計）。
- 待 GH 發布員統一建倉推送並啟用 Pages 后，於轉正（移除 `Beta`）前再依 `PERSONA-QA.md` 執行 5 角色黑盒假人驗貨。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T23:56:10.482Z
- **GitHub 儲存庫**：https://github.com/peterkuo/it-tfr-calc（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/it-tfr-calc/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs it-tfr-calc --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
