(function () {
  // 介面配色（主題）— 所有頁面共用，須放在各頁 <head>，盡早套用以免閃爍
  var THEMES = [
    { id: "paper", label: "宣紙", dot: "#FAF7F0", ring: "#9E2A24" },
    { id: "ink",   label: "墨金", dot: "#111C2E", ring: "#C9A96A" },
    { id: "judicial", label: "司法綠", dot: "#E3F2E5", ring: "#3F6B2F" },
    { id: "authority", label: "權威藍（G）", dot: "#1E3A8A", ring: "#B45309" }
  ];
  var DEFAULT_THEME = "authority";
  var THEME_KEY = "uiTheme";

  function readUiTheme() {
    try { var t = localStorage.getItem(THEME_KEY); return THEMES.some(function (x) { return x.id === t; }) ? t : DEFAULT_THEME; }
    catch (e) { return DEFAULT_THEME; }
  }
  var THEME_COLOR = { paper: "#FAF7F0", ink: "#0E1727", judicial: "#E3F2E5", authority: "#1E3A8A" };
  function applyUiTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m && THEME_COLOR[t]) m.setAttribute("content", THEME_COLOR[t]);
  }
  (function () {
    if (document.getElementById("ui-theme-fonts")) return;
    var l = document.createElement("link"); l.id = "ui-theme-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500;600;700&family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@500;700&display=swap";
    document.head.appendChild(l);
  })();
  applyUiTheme(readUiTheme()); // 盡早套用，減少畫面閃爍

  if (!document.getElementById("ui-theme-css")) {
    var ts = document.createElement("style");
    ts.id = "ui-theme-css";
    ts.textContent =
      // ── 墨金：深藍底＋燙金（與系統圖示同調）──
      ':root[data-theme="ink"]{' +
      '--paper:#0E1727;--paper-raised:#1A2437;--paper-sunken:#131D2E;' +
      '--ink:#ECE3D2;--ink-soft:#B3A992;--ink-faint:#847B6B;' +
      '--seal:#C9A96A;--seal-bright:#DFC48F;--seal-wash:#2A2418;' +
      '--positive:#6FB08A;--negative:#E0736B;--warning:#D6A94E;--navy:#8FB3D9;' +
      '--positive-wash:#17281F;--warning-wash:#2B2314;' +
      '--rule:#2C3A4F;--rule-strong:#3F5169;' +
      '--shadow-raised:0 2px 12px rgba(0,0,0,.45);}' +
      // ── 權威藍（G 版，ui-ux-pro-max）：權威藍 #1E3A8A＋琥珀金按鈕、襯線標題、8–12px 圓角、按鈕 ≥44px ──
      ':root[data-theme="authority"]{' +
      '--paper:#F8FAFC;--paper-raised:#FFFFFF;--paper-sunken:#E9EEF5;' +
      '--ink:#0F172A;--ink-soft:#475569;--ink-faint:#64748B;' +
      '--seal:#1E3A8A;--seal-bright:#2748A8;--seal-wash:#E0E7FF;' +
      '--positive:#15803D;--negative:#DC2626;--warning:#B45309;--navy:#1E3A8A;' +
      '--positive-wash:#DCFCE7;--warning-wash:#FEF3C7;' +
      '--rule:#CBD5E1;--rule-strong:#94A3B8;' +
      '--font-kai:"EB Garamond","Noto Serif TC","Songti TC",serif;' +
      '--font-song:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;' +
      '--shadow-raised:0 4px 6px rgba(15,23,42,.10);}' +
      ':root[data-theme="authority"] .btn-gold{background:#B45309;border-color:#B45309;color:#fff;}' +
      ':root[data-theme="authority"] .btn-gold:hover{background:#92400E;border-color:#92400E;}' +
      ':root[data-theme="authority"] .btn{border-radius:8px;min-height:44px;justify-content:center;}' +
      ':root[data-theme="authority"] .btn-sm{min-height:36px;}' +
      ':root[data-theme="authority"] .btn-icon{min-height:30px;}' +
      ':root[data-theme="authority"] .stat-card,:root[data-theme="authority"] .upcoming,:root[data-theme="authority"] .panel,:root[data-theme="authority"] .card{border-radius:12px;}' +
      ':root[data-theme="authority"] .chip,:root[data-theme="authority"] .theme-btn,:root[data-theme="authority"] .cal-nav{border-radius:8px;}' +
      ':root[data-theme="authority"] input,:root[data-theme="authority"] select,:root[data-theme="authority"] textarea{border-radius:8px;}' +
      ':root[data-theme="authority"] .header{border-bottom:1px solid #CBD5E1;box-shadow:0 1px 0 #1E3A8A;}' +
      // G 版整體外觀：桌面（≥900px）導覽改為左側深藍欄
      '@media (min-width:900px){' +
      ':root[data-theme="authority"],:root[data-theme="authority"] body{padding-top:0 !important;}' +
      ':root[data-theme="authority"] body{padding-left:232px;}' +
      ':root[data-theme="authority"] .sys-nav{top:0;bottom:0;right:auto;width:232px;height:100vh;flex-direction:column;align-items:stretch;gap:4px;padding:22px 12px;background:#1E3A8A;border-bottom:none;overflow-y:auto;overflow-x:hidden;}' +
      ':root[data-theme="authority"] .sys-nav-logo{font-family:var(--font-kai);font-size:0;color:#fff;border:none;margin:0 0 14px;padding:0 14px;}' +
      ':root[data-theme="authority"] .sys-nav-logo::after{content:"禹河案件管理";font-size:22px;font-weight:700;}' +
      ':root[data-theme="authority"] .sys-nav-item{display:flex;align-items:center;min-height:44px;padding:0 14px;border-radius:8px;border:none;font-family:var(--font-song);font-size:14px;font-weight:500;color:#fff;opacity:.85;}' +
      ':root[data-theme="authority"] a.sys-nav-item{color:#fff;}' +
      ':root[data-theme="authority"] a.sys-nav-item:hover{background:rgba(255,255,255,.12);color:#fff;opacity:1;}' +
      ':root[data-theme="authority"] .sys-nav-item.active{background:rgba(255,255,255,.18);color:#fff;opacity:1;font-weight:700;}' +
      ':root[data-theme="authority"] .sys-nav-emo{display:none;}' +
      ':root[data-theme="authority"] .sys-nav-theme{position:static;margin:auto 0 0;border-left:none;background:transparent;padding:12px 14px 0;justify-content:flex-start;}' +
      '}' +
      // ── 司法綠：仿司法院裁判書系統（淺薄荷底＋深綠點綴，淺色主題）──
      ':root[data-theme="judicial"]{' +
      '--paper:#F5FBF4;--paper-raised:#FFFFFF;--paper-sunken:#E3F2E5;' +
      '--ink:#1E2A1E;--ink-soft:#485848;--ink-faint:#768776;' +
      '--seal:#3F6B2F;--seal-bright:#4F8039;--seal-wash:#E3F2E5;' +
      '--positive:#2F7A3A;--negative:#B42318;--warning:#A6741C;--navy:#1F4E96;' +
      '--positive-wash:#E3F2E5;--warning-wash:#F7EFD6;' +
      '--rule:#CFE3CF;--rule-strong:#A5C4A2;' +
      '--shadow-raised:0 2px 10px rgba(30,60,30,.10);}' +
      // 深色主題下，金色底的按鈕改用深色字以確保對比
      ':root[data-theme="ink"] .btn-gold,' +
      ':root[data-theme="ink"] .btn-teal,' +
      ':root[data-theme="ink"] .tag.active,' +
      ':root[data-theme="ink"] .btn-violet{color:#14100A!important;}' +
      // 深色下讓瀏覽器原生控制項（日期選擇器等）也用深色
      ':root[data-theme="ink"]{color-scheme:dark;}' +
      // 主題選擇器
      // 導覽列會橫向捲動，配色鈕以 sticky 固定在右緣，避免被擠出可視範圍
      '.sys-nav-theme{margin-left:auto;flex-shrink:0;display:inline-flex;gap:4px;align-items:center;position:sticky;right:0;padding:2px 2px 2px 8px;border-left:1px solid var(--rule,#DDD5C7);background:var(--paper-raised,#FFFFFF);}' +
      '.sys-theme-dot{width:20px;height:20px;border-radius:50%;cursor:pointer;border:2px solid transparent;padding:0;transition:transform .15s;}' +
      '.sys-theme-dot:hover{transform:scale(1.12);}' +
      '.sys-theme-dot.on{border-color:currentColor;}';
    document.head.appendChild(ts);
  }

  document.addEventListener('DOMContentLoaded', function () { applyUiTheme(readUiTheme()); });
  window.UiTheme = { THEMES: THEMES, KEY: THEME_KEY, read: readUiTheme, apply: applyUiTheme };
})();
