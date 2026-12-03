# NTNU Study Lab — 師大圖資所 AI 備考系統

這是一套以國立臺灣師範大學圖書資訊學研究所「計算機概論／電子計算機概論」考古題為核心的個人學習系統。目標不是只展示題目，而是用可追溯題庫、智慧刷題、間隔複習與學習分析，協助零基礎考生把成績提升到 60 分以上。

- 正式網站：<https://lvnuoshia.github.io/ntnu-study-lab/>
- GitHub Repository：<https://github.com/Lvnuoshia/ntnu-study-lab>

## 目前可用範圍

- 官方來源：91–115 學年度共 25 份，檔案與 SHA-256 已保存。
- 已逐題整理：13 個年度、187 題。
- 尚未逐題整理：111–108、101–100、96–91，共 12 年。
- 所有參考答案皆非校方官方答案；標準題庫會逐題標示 AI 推導與驗證狀態。

不可把「有 25 份來源」誤讀成「25 年都已完成逐題解析」。

## 資料來源與範圍

- 官方入口：臺師大圖書館「碩士班 → 教育學院 → 圖書資訊學研究所」。
- 可取得範圍：115–91 學年度，共 25 份；90–88 學年度官方索引沒有圖資所項目。
- 115–94 學年度為 PDF，93–91 學年度為 JPG。
- 校方明載「所有考古題均不提供解答」。本專案解答是考試準備用參考內容，不是官方標準答案。

來源網址、原始檔名與 SHA-256 記錄在 `sources/manifest.json`。公開 Repository 不重複散布官方 PDF／JPG；需要做完整來源檔雜湊驗證時，請先執行 `python3 scripts/fetch_official_exams.py`，官方檔案會下載到已被 Git 忽略的 `sources/pdfs/`。

## 快速啟動

需求：Python 3；若要執行完整 QA，另需 Node.js／npm（不需安裝第三方 package）。

```bash
python3 scripts/build_site_data.py
python3 -m http.server 4173 --bind 127.0.0.1 --directory sites/ntnu-glis-computer-sprint/dist
```

開啟：<http://127.0.0.1:4173/?v=3>

請盡量保持 `127.0.0.1:4173` 與既有 localStorage key，Safari／瀏覽器才會延續原本的作答、草稿與收藏紀錄。不要直接用 `file://` 開啟。

完整測試（需先下載官方來源檔）：

```bash
npm test
```

## 設計決策

網站採 buildless HTML/CSS/JavaScript：

- 題庫是靜態資料，不需要後端或帳號系統。
- 零第三方前端依賴，降低維護與部署成本。
- 作答紀錄、草稿、收藏與錯題狀態目前只存在瀏覽器 `localStorage`，不會上傳。
- 選擇題自動批改；申論題以參考答案、得分關鍵字與自評處理，避免假裝能精準自動評分長文。
- 部署版只提供官方下載連結，不重複部署原始 PDF/JPG。

## 主要目錄

- `scripts/fetch_official_exams.py`：巡覽官方四層索引並下載試題。
- `scripts/build_site_data.py`：驗證三份解答 JSON，合併成網站資料檔。
- `work/answers_*.json`：逐年題目與參考解答。
- `schemas/`：標準題庫 JSON Schema。
- `data/`：標準題庫與驗證報告（由建置腳本產生）。
- `sites/ntnu-glis-computer-sprint/dist/`：可直接部署的靜態網站。
- `tests/`：不接觸正式學習紀錄的自動測試。

## 專案文件

- `AGENTS.md`：長期開發原則與不可破壞限制。
- `PLANS.md`：七階段計畫與驗收條件。
- `PROGRESS.md`：完成項目、進行中工作、待辦與阻礙。
- `ARCHITECTURE.md`：資料流、狀態模型與架構決策。
- `CHANGELOG.md`：版本變更紀錄。

## 更新方式

```bash
python3 scripts/fetch_official_exams.py
python3 scripts/build_site_data.py
```

新增學年度時，先下載官方檔案，再將逐題解析加入相對應的 `work/answers_*.json`，最後重建 `data.js`。

## 資料安全提醒

- 不要把 API key 或密碼放進前端或 Git。
- 目前尚未部署跨裝置同步；清除瀏覽器網站資料會清除本機學習紀錄。
- 公開網站只包含適合公開的題庫資料、程式與文件；不包含個人學習紀錄、API key、憑證或官方 PDF／JPG 原檔。
