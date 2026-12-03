# 開發進度

更新日期：2026-12-03（Asia/Taipei）

## 已完成

- 定位原系統實際來源目錄與 `127.0.0.1:4173` 服務來源。
- 將舊專案原樣匯入目前 workspace；舊目錄保持不動。
- 建立首個可回復 Git 基準：`cac61d4 chore: import existing NTNU study lab baseline`。
- 驗證現有網站四個靜態資產可 HTTP 200 載入，JavaScript 與 Python 基礎語法通過。
- 盤點 25 份官方來源（91–115）：22 PDF、3 JPG，SHA-256 全數符合 manifest。
- 盤點題庫：13 個年度、187 題；確認缺少 12 個年度的逐題資料。
- 確認所有官方 PDF 為掃描影像，不能依賴直接文字抽取。
- 確認一組跨年相同題幹（97-5／98-7）及一題原卷瑕疵（114-4-10）。
- 盤點現有功能、localStorage 模型、手機 UI 與限時衝刺問題。
- 查核 Gemini Notebook 官方介面：個人版支援 Markdown／PDF 等手動匯入；正式 API 目前屬需 business license 的 Google Cloud Preview。
- 建立版本化標準題庫與 JSON Schema：25 份來源、13 個解析年度、187 題、12 個缺年。
- 建立來源 SHA-256、ID／題號、答案鍵、頁碼、衍生關係、重複題與品質缺口驗證。
- 所有 187 題逐題標為 `ai_inferred`、非官方、待人工驗證；未知頁碼保持 `null`。
- 完成八種練習模式、attempt history、四級熟悉度、連續答對 mastery 與複習排程。
- 完成學習紀錄 JSON 匯出／匯入、清除前 recovery 快照與 v1 無損 migration。
- 修復限時模考本輪記錄、背景計時、考後統一計分與最高 100 分限制。
- 完成 7 組 unittest、8 類 CLI 檢查、187 題資料契約、44px touch-target guard 與 JavaScript syntax 測試。
- 完成桌面瀏覽器、390×844 與 375×667 iPhone viewport QA；主要 touch target 均至少 44px。
- 建立公開 Repository：`https://github.com/Lvnuoshia/ntnu-study-lab`，使用乾淨公開歷史保留本機完整 Git 基準與個人機器資訊邊界。
- 啟用 GitHub Pages Actions 自動部署，首次 workflow 成功；正式網站為 `https://lvnuoshia.github.io/ntnu-study-lab/`。
- 正式站已驗證 187 題載入、選擇題批改、AI 答案 provenance、熟悉度與複習排程；iPhone viewport 無水平溢出。
- 公開內容安全掃描通過；GitHub secret scanning 與 push protection 已啟用，官方 PDF／JPG 與 `.openai` 專案識別未公開。

## 進行中

- 無；v0.2.0 第一版整合與公開部署已完成。

## 待完成（高優先）

- 以官方掃描逐頁 OCR + 人工校對 108–111 學年度，不自行補造題目。
- 為現有 187 題補齊原始頁碼並逐題核對題幹。
- 為 85+ 選擇題補上具體錯誤選項原因；目前不能用泛用句冒充完成。
- 對 120 題短於 40 字的解析做內容審核與零基礎改寫。
- 合併過度碎片化的 topic 到受控 subject taxonomy，同時保留原 topic。

## 後續

- 100–101 與 91–96 年題庫 OCR／校對。
- PWA、離線、session 恢復、Notebook 匯出、學習儀表板。
- 跨裝置同步、身分驗證、備份還原與私有部署。

## 已知限制／阻礙

- 校方不提供官方答案；現有 187 題參考答案必須視為 AI 推導、待人工驗證。
- 逐題頁碼尚未保存，不能在沒有核對掃描檔的情況下猜測。
- 缺年度均只有官方掃描來源，建題需要 OCR 與人工校對時間。
- GitHub Pages 與本地 `127.0.0.1:4173` 是不同 origin，學習紀錄不會自動搬移；可使用匯出／匯入移轉。
- 第一版是靜態網站，尚無跨裝置即時同步與帳號系統。
