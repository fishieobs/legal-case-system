# 介面設計記錄

## 目前（2026-12-14 起）：權威藍（G 版）為預設
- 來源：ui-ux-pro-max 對「律師事務所」的建議。主色權威藍 `#1E3A8A`、按鈕琥珀金 `#B45309`、底 `#F8FAFC`。
- 字型：標題 EB Garamond＋Noto Serif TC；內文 Noto Sans TC。
- 形狀：按鈕、輸入框圓角 8px，卡片 12px，按鈕高度 ≥44px。
- 定義位置：`shared/ui-theme.js`（所有頁面共用）。- 整體外觀（2026-12-14 第二次更新）：
  - 桌面（≥900px）導覽改為左側深藍欄，圖示字元隱藏；手機維持頂端導覽列。
  - 首頁「案件系統」最上方改為「今日」時間線（14 日內庭期、末日、宣判、待辦），取代原本的「近期關鍵期限」與「近 N 日開庭」兩塊；下方統計與案件列表不變。
  - 以上版面只在「權威藍」配色下出現；切到其他配色會回到原版面（原區塊只是隱藏，沒有刪）。
  - 程式位置：`index.html`（`gToday`、`.g-today` 樣式）、`shared/ui-theme.js`（側欄樣式）、`shared/sys-nav.js`。

## 回復舊設計（三種方法，由簡到繁）
1. **單人切換**：導覽列右側色點，點「宣紙」「墨金」或「司法綠」，會記在該瀏覽器。
2. **改回預設**（含版面）：`shared/ui-theme.js` 把 `DEFAULT_THEME = "authority"` 改成 `"judicial"`（或 `"paper"`），並把 `sw.js` 的 CACHE 版號 +1。
3. **整個還原**：還原點是 git 分支 `backup-before-G`（司法綠為預設的最後狀態，commit `9c0db5f`）。
   ```
   git revert --no-commit backup-before-G..HEAD && git commit   # 保留歷史（建議）；或
   git checkout backup-before-G -- . && git commit -m "回復 G 版之前的設計" && git push
   ```

## 之前的設計
- 宣紙（`paper`）：原系統配色。朱印紅 `#9E2A24`、標楷體／宋體、紙色底、圓角 ≤4px。
- 墨金（`ink`）：2026-12-14 起改為畫布 A 版「高密度儀表板」：深石板底 `#0F172A`、藍色強調 `#60A5FA`／按鈕 `#2563EB`、數字用等寬字、圓角 6px、左側深色欄、首頁「今日」改為 D-倒數列表。
  舊版墨金（深藍底＋燙金 `#C9A96A`、無側欄）可從 `backup-before-G` 分支取回。
- 便當盒（`judicial`，C 版）：2026-12-14 起，原「司法綠」位置改為畫布 C 版：淺灰底 `#F5F5F5`、純黑主色、24px 大圓角方塊、膠囊按鈕；首頁為黑色「下一場庭期」大塊＋琥珀「末日」＋翡翠「未收律師費」＋兩週期日清單。
  舊版司法綠（仿司法院裁判書系統，淺薄荷底＋深綠 `#3F6B2F`）可從 `backup-before-G` 分支取回。
- 司法綠（G 版面）（`green`，2026-12-14 新增）：G 版的左側欄、首頁「今日」時間線與形狀，配色為司法綠 `#3F6B2F`；側欄 `#2F5A22`。`green` 與 `authority` 共用版面規則（以 `<html data-layout="g">` 為準）。
- （舊）司法綠（`judicial`，已改為便當盒）：仿司法院裁判書系統，淺薄荷底＋深綠 `#3F6B2F`，2026-12-13 新增並曾為預設。
- 玄墨（`night`）：2026-12-14 前已移除。
- 另有 UI 提案畫布（A 到 H 共八版）：https://claude.ai/artifact/S2cnbAP4neDtPkTdMJXUNL
