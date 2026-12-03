# 系統架構與資料流程

更新日期：2026-12-03（Asia/Taipei）

## 現況總覽

系統採本地優先、零前端第三方依賴的靜態架構。這是刻意選擇：題庫閱讀與單機刷題不需要框架或後端，buildless 可降低維護成本，並讓 iPhone PWA 與低成本靜態部署保持簡單。

```text
臺師大官方考古題
  └─ sources/manifest.json + sources/pdfs/*
             │ 來源 URL、檔名、SHA-256
             ▼
人工整理的逐題原始資料
  └─ work/answers_*.json
             │ 保留原始格式，不由 migration 覆寫
             ▼
scripts/build_site_data.py
  ├─ 來源與題庫完整性驗證
  ├─ data/question-bank.json        標準化題庫
  ├─ data/validation-report.json    coverage / quality report
  └─ sites/.../dist/data.js         前端靜態 bundle
             ▼
index.html + app.js + styles.css
             │
             └─ localStorage（個人作答、草稿、收藏、設定）
```

## 主要目錄

- `sources/`：不可變的官方來源與下載 manifest。
- `work/`：人工整理的逐年度題目與參考解析，為可編輯 source of truth。
- `schemas/`：版本化標準題庫 JSON Schema。
- `data/`：可重建的 canonical output 與驗證報告。
- `scripts/`：來源下載、資料建置與 QA 工具。
- `sites/ntnu-glis-computer-sprint/dist/`：瀏覽器直接使用／靜態部署的檔案。
- `tests/`：不寫入正式學習紀錄的自動測試。

## 題庫資料原則

每題分成四類資訊：

1. 原題：年度、原題號、原題型、原題幹、選項。
2. 教學：參考答案、詳細解析、選項原因、核心觀念、subject、難度、前置知識。
3. 來源：官方 URL、原始檔名、SHA-256、頁碼。
4. 信任：官方／AI 推導、confidence、verification status、是否可自動評分、衍生關係。

未知值不得被推測填補。`source.page = null` 與 `pending_review` 是資料品質訊號，而不是建置失敗；不合法答案 key、錯誤 SHA、重複 ID 或孤立衍生題則是 hard failure。

## 前端學習紀錄

localStorage key 固定為 `ntnu-glis-cs-sprint-v1`，避免換版後遺失既有資料。狀態以 `schemaVersion` 升級：

- `attempts[]`：append-only 的作答事件，包含題目、時間、答案、正誤、耗時、熟悉度與模式。
- `answered[questionId]`：由 attempts 摘要出的目前狀態，用於快速篩選。
- `bookmarked[]`、`drafts{}`、`filters{}`、theme：延續現有資料。
- session／daily task：保存題組、位置、開始與截止時間，支援中斷恢復。

Mastery 不由單次正確決定；至少需要多次作答、正確證據與熟悉度。間隔複習日期採可解釋固定規則，日後若更換演算法必須版本化。

## 安全與隱私邊界

目前沒有後端，所有個人紀錄只存在使用者瀏覽器。優點是無帳號與外洩面；限制是無跨裝置同步，清除 Safari 資料會遺失紀錄。因此部署前的下一個資料安全功能應是本機 JSON 匯出／匯入，再考慮同步。

未來同步 API 必須：

- server-side 驗證身分；
- 只允許本人存取；
- HTTPS、最小資料量、明確 retention；
- 支援匯出／刪除與備份還原；
- 使用 revision／updatedAt 處理離線衝突；
- 不把秘密金鑰放在前端或公開 Git repository。

## Notebook 整合決策

截至 2026-12-02，個人 Gemini Notebook 可直接匯入 Markdown、PDF 等來源；Google Cloud 提供的 notebook/source REST API 是 Gemini Notebook for business 的 Preview，要求 active business license、Cloud project、IAM role 與 user authentication。

因此個人版預設流程為「產生 Markdown／PDF → 使用者手動匯入」。只有未來使用者明確選擇 business 方案時，才新增官方 API adapter。禁止使用非官方 endpoint 或自動繞過 Google 登入。

## Hosting 決策紀錄

- v0.2.0：以 GitHub Pages 公開靜態網站；`main` push 觸發 GitHub Actions 驗證與部署 `sites/ntnu-glis-computer-sprint/dist/`。
- 正式網站：`https://lvnuoshia.github.io/ntnu-study-lab/`；公開 Repository：`https://github.com/Lvnuoshia/ntnu-study-lab`。
- 公開 Repository 使用乾淨發布歷史，不公開本機完整 Git metadata、官方 PDF／JPG 或 `.openai` hosting identity；本機 `cac61d4` baseline 與 `baseline-v0.1.0` tag 保持不動。
- 本地開發：維持 `127.0.0.1:4173`，保留既有本機 localStorage。
- 遠端與本地是不同 origin，不會自動共享 localStorage；使用 JSON 匯出／匯入搬移紀錄。
- 同步版本：靜態前端 + authenticated API + private database，與純 hosting 分開決策。
- 公開 repo／Pages 不需要 `.openai/hosting.json`；既有 Sites identity 僅保留在本地完整專案。

## 重要架構決策

| 決策 | 理由 | 重新評估條件 |
| --- | --- | --- |
| 保留 buildless 前端 | 目前功能不需要框架，零 dependency 較可靠 | UI 狀態與模組規模已阻礙測試／維護 |
| 原始 work JSON 與 canonical output 分離 | migration 可重建且不破壞人工資料 | schema 穩定後可規劃一次人工遷移 |
| 保留 localStorage key | 無損延續現有使用紀錄 | 正式同步完成且提供 migration |
| 規則引擎先於付費 LLM | 成本低、可解釋、離線可用 | 本地內容無法滿足即時追問需求 |
| 未知資料明確留空 | 防止把推測偽裝成官方事實 | 取得可驗證來源後補齊 |
