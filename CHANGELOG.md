# Changelog

本專案採增量版本紀錄；日期使用 Asia/Taipei。

## [Unreleased]

- 正式發布至 GitHub Pages，並完成公開內容安全掃描與正式站桌面／iPhone smoke test。
- 為次要按鈕、篩選開關、品牌連結與頁尾連結補齊至少 44px 觸控範圍及自動化 guard。
- 108–111 學年度 OCR 與人工校對。
- PWA 離線、Notebook 匯出與跨裝置同步。

## [0.2.0] - 2026-12-03

### Added

- 版本化標準題庫、JSON Schema、完整性報告與資料品質驗證。
- 八種智慧刷題模式、attempt history、四級熟悉度與複習排程。
- 學習紀錄 JSON 匯出／匯入與 recovery 快照。
- GitHub Pages 自動部署 workflow。
- 零第三方依賴自動化 QA 與手機瀏覽器驗證。

### Changed

- 將既有網站與 25 份官方來源安全匯入新的專案 workspace。
- 專案改由 `AGENTS.md`、`PLANS.md`、`PROGRESS.md` 與 `ARCHITECTURE.md` 記錄長期脈絡。
- 所有答案逐題標示為非官方 `ai_inferred`；未知來源頁碼不猜測。

### Fixed

- 修復限時模考把歷史作答計入本輪、背景倒數失準、答案未儲存與分數可能超過 100。
- 修復舊版申論自評 migration 被錯誤降級。
- 修復損壞 localStorage 被空白狀態直接覆寫。
- 修復申論自評後複習日期未依正誤重算。
- 修復 iPhone 底部導覽被 sticky header 限制及小於 44px 的 touch target。

## [0.1.0] - 2026-12-02

### Added

- 首個可回復 Git baseline：`cac61d4`。
- 保留既有 13 年、187 題解析與 25 份官方來源檔。
- 保留既有年度／考點／題型篩選、隨機題、10 題衝刺、詳解、自評、收藏、亮暗色與考點雷達。

### Known limitations

- 尚缺 12 個年度逐題資料。
- 參考答案均非官方，原資料未逐題保存 provenance。
- 學習紀錄只有最後狀態，沒有 attempt history、耗時、熟悉度或複習日期。
- 尚無 PWA、離線、跨裝置同步或自動測試。
