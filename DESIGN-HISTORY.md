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
- 便當盒（C 版）：2026-12-14 曾短暫取代舊司法綠，同日移除；程式可從 git 歷史（commit 9af7c30）取回。
- 司法綠（G 版面）（`green`，2026-12-14 新增）：G 版的左側欄、首頁「今日」時間線與形狀，配色為司法綠 `#3F6B2F`；側欄 `#2F5A22`。`green` 與 `authority` 共用版面規則（以 `<html data-layout="g">` 為準）。
- （舊）司法綠（`judicial`，已移除）：仿司法院裁判書系統，淺薄荷底＋深綠 `#3F6B2F`，2026-12-13 新增並曾為預設。
- 玄墨（`night`）：2026-12-14 前已移除。
- 另有 UI 提案畫布（A 到 H 共八版）：https://claude.ai/artifact/S2cnbAP4neDtPkTdMJXUNL

## App 圖示（2026-12-18 起）
改用 9 張新圖示（宣紙底、深綠線條、金色點綴）。對應：案件=資料夾、庭期 Widget=日曆、法院導覽=律師、判決書=天秤、信函=信封、律師費=計算機、期限=沙漏、客戶=多人名片、範本=文書鋼筆。
沒有專屬圖的頁面借用：收據=計算機；稅務、檢查清單=文書鋼筆；司法院查詢、icon.png=天秤。
舊圖示（動物法庭風）可從 git 歷史取回（`icons/` 目錄 commit 8938175 以前）。

## 導覽列分組重構（2026-12-23 起）
- 15 個入口改分為三大工作流群組：**案件作業**、**財務行政**、**工具範本**；稅務圖示改為 `📊`（與律師費 `💰` 區隔）。
- 桌面側欄（`authority`、`green`、`ink` ≥900px）合併共用 CSS、項目高 `36px`，免捲動即可顯示全部 15 項與底部配色列。
- 手機與宣紙（`paper`）頂端列保留 `41px` 高，僅顯示 5 個常用快速入口（目前頁面不在其中時自動補入）與右側「☰ 全部」分組選單；移除 `court_nav.html`、`tax.html` 的重複 `.sys-nav` 樣式。
- **還原原本單層導覽列樣式**：還原點為 git 分支 `backup-before-grouped-nav`（commit `8a4490e`）。
  ```
  git checkout backup-before-grouped-nav -- shared/sys-nav.js shared/ui-theme.js court_nav.html tax.html
  # 並將 sw.js 的 CACHE 版號 +1 後 commit / push
  ```

