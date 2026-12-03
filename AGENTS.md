# NTNU Study Lab 開發協作規範

## 專案使命

這不是一般題庫展示頁，而是 Felix 用來準備國立臺灣師範大學圖書資訊學研究所「計算機概論」的長期學習系統。第一個可量化目標是把計算機概論提升到 60 分以上；設計與開發決策應優先增加考古題練習品質、複習效率與資料可信度。

## 使用者與產品原則

- 使用繁體中文；專有名詞保留常用 English 名稱。
- 使用者具數學、金融營運與資料分析背景，但計算機概論接近零基礎。
- 90% 學習時間應圍繞考古題，每日預設學習時間為 60 分鐘。
- iPhone 通勤單手刷題優先，Mac 用於深度學習與管理。
- 先解決真實學習問題，再考慮程式、API 或自動化；優先簡單且可維護的方案。
- 遊戲化只能強化學習行為，不得增加不必要操作。

## 不可破壞的資料規則

- 不得捏造考古題、缺失年度、官方答案、頁碼或驗證結果。
- 官方未提供答案時，逐題標示 `ai_inferred`，不得寫成官方解答。
- 不確定資料使用 `null`、`pending_review` 或 `unverified`，不可用看似合理的內容填空。
- 衍生練習題必須保留原題，使用新 ID，並以 `derivedFromQuestionId` 連結。
- 官方來源檔、SHA-256、原題資料與使用者作答紀錄不得因重構而遺失。
- 跨年度相同題幹可能是官方重複命題：驗證器應報告，不可自動刪除。
- 測試資料不得寫入正式學習紀錄。

## 相容性與安全

- 保留 localStorage key `ntnu-glis-cs-sprint-v1`，資料模型升級必須有無損 migration。
- 不可把 API key、token、密碼或個資提交到 Git、前端 bundle 或公開 hosting。
- 清除、覆寫、公開部署、付費服務、帳號或權限變更前必須取得 Felix 明確同意。
- 可逆、低風險決策可自行執行，但要在文件中記錄原因。
- 修改前確認 Git 工作樹；不要覆蓋使用者尚未提交的變更。

## 目前架構邊界

- 維持 buildless HTML/CSS/JavaScript 與 Python 資料建置流程，除非明確需求證明需要框架。
- 原始逐題資料在 `work/`，官方檔與 manifest 在 `sources/`。
- `scripts/build_site_data.py` 負責驗證與產生標準題庫及前端資料。
- 可部署前端在 `sites/ntnu-glis-computer-sprint/dist/`。
- 標準化輸出與完整性報告在 `data/`，schema 在 `schemas/`。

## 每次變更的最低流程

1. 讀取 `AGENTS.md`、`PLANS.md`、`PROGRESS.md`、`ARCHITECTURE.md`。
2. 檢查 `git status`，確認不覆蓋既有變更。
3. 先新增或更新資料驗證／測試，再做最小必要修改。
4. 執行題庫建置、完整測試、JavaScript 語法檢查與本地 smoke test。
5. 使用 iPhone 尺寸檢查主要流程；互動 target 至少 44×44 CSS px。
6. 更新 `PROGRESS.md`、`CHANGELOG.md`，若架構或決策改變則更新 `ARCHITECTURE.md`／`PLANS.md`。
7. 保留可回復 Git commit；提交內容要單一目的且可理解。

## 完成定義

- 功能可從 UI 實際操作，不只存在程式碼片段。
- 題庫驗證、測試與建置通過。
- 舊題庫、舊 localStorage 紀錄與既有功能可繼續使用。
- 手機與桌面主要流程皆通過 smoke test。
- 文件足以讓新的 Codex 對話在不知道歷史的情況下接手。
