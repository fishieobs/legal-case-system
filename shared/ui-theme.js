(function () {
  // 介面配色（主題）— 所有頁面共用，須放在各頁 <head>，盡早套用以免閃爍
  var THEMES = [
    { id: "paper", label: "宣紙", dot: "#FAF7F0", ring: "#9E2A24" },
    { id: "ink",   label: "墨金（A 版）", dot: "#0F172A", ring: "#60A5FA" },
    { id: "judicial", label: "便當盒（C 版）", dot: "#F5F5F5", ring: "#171717" },
    { id: "green", label: "司法綠（G 版面）", dot: "#E3F2E5", ring: "#3F6B2F" },
    { id: "authority", label: "權威藍（G）", dot: "#1E3A8A", ring: "#B45309" }
  ];
  var DEFAULT_THEME = "authority";
  var THEME_KEY = "uiTheme";

  function readUiTheme() {
    try { var t = localStorage.getItem(THEME_KEY); return THEMES.some(function (x) { return x.id === t; }) ? t : DEFAULT_THEME; }
    catch (e) { return DEFAULT_THEME; }
  }
  var THEME_COLOR = { paper: "#FAF7F0", ink: "#0F172A", judicial: "#F5F5F5", authority: "#1E3A8A", green: "#E3F2E5" };
  function applyUiTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    if (t === "authority" || t === "green") document.documentElement.setAttribute("data-layout", "g");
    else document.documentElement.removeAttribute("data-layout");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m && THEME_COLOR[t]) m.setAttribute("content", THEME_COLOR[t]);
  }
  (function () {
    if (document.getElementById("ui-theme-fonts")) return;
    var l = document.createElement("link"); l.id = "ui-theme-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500;600;700&family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@500;700&family=JetBrains+Mono:wght@500;700&display=swap";
    document.head.appendChild(l);
  })();
  applyUiTheme(readUiTheme()); // 盡早套用，減少畫面閃爍

  if (!document.getElementById("ui-theme-css")) {
    var ts = document.createElement("style");
    ts.id = "ui-theme-css";
    ts.textContent =
      // ── 墨金（A 版：高密度儀表板）：深石板底、藍色強調、等寬數字、6px 圓角 ──
      ':root[data-theme="ink"]{' +
      '--paper:#0F172A;--paper-raised:#1E293B;--paper-sunken:#172033;' +
      '--ink:#E2E8F0;--ink-soft:#94A3B8;--ink-faint:#64748B;' +
      '--seal:#60A5FA;--seal-bright:#93C5FD;--seal-wash:#1E3A5F;' +
      '--positive:#34D399;--negative:#F87171;--warning:#FBBF24;--navy:#60A5FA;' +
      '--positive-wash:#0F2A24;--warning-wash:#2B2410;' +
      '--rule:#334155;--rule-strong:#475569;' +
      '--font-kai:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;' +
      '--font-song:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;' +
      '--shadow-raised:0 2px 10px rgba(0,0,0,.45);}' +
      ':root[data-theme="ink"] .btn-gold{background:#2563EB;border-color:#2563EB;color:#fff !important;}' +
      ':root[data-theme="ink"] .btn-gold:hover{background:#1D4ED8;border-color:#1D4ED8;}' +
      ':root[data-theme="ink"] .btn{border-radius:6px;}' +
      ':root[data-theme="ink"] .stat-card,:root[data-theme="ink"] .upcoming,:root[data-theme="ink"] .panel,:root[data-theme="ink"] .card,:root[data-theme="ink"] .chip,:root[data-theme="ink"] input,:root[data-theme="ink"] select,:root[data-theme="ink"] textarea{border-radius:6px;}' +
      ':root[data-theme="ink"] .stat-val,:root[data-theme="ink"] .g-tl-when,:root[data-theme="ink"] .g-tl-d{font-family:"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;}' +
      // ── 權威藍（G 版，ui-ux-pro-max）：權威藍 #1E3A8A＋琥珀金按鈕、襯線標題、8–12px 圓角、按鈕 ≥44px ──
      ':root[data-theme="authority"]{' +
      '--paper:#F8FAFC;--paper-raised:#FFFFFF;--paper-sunken:#E9EEF5;' +
      '--ink:#0F172A;--ink-soft:#475569;--ink-faint:#64748B;' +
      '--seal:#1E3A8A;--seal-bright:#2748A8;--seal-wash:#E0E7FF;' +
      '--positive:#15803D;--negative:#DC2626;--warning:#B45309;--navy:#1E3A8A;' +
      '--positive-wash:#DCFCE7;--warning-wash:#FEF3C7;' +
      '--rule:#CBD5E1;--rule-strong:#94A3B8;--side-bg:#1E3A8A;' +
      '--shadow-raised:0 4px 6px rgba(15,23,42,.10);}' +
      // ── 司法綠（G 版面）：G 的版面與形狀，配色回到司法綠（仿司法院裁判書系統）──
      ':root[data-theme="green"]{' +
      '--paper:#F5FBF4;--paper-raised:#FFFFFF;--paper-sunken:#E3F2E5;' +
      '--ink:#1E2A1E;--ink-soft:#485848;--ink-faint:#768776;' +
      '--seal:#3F6B2F;--seal-bright:#4F8039;--seal-wash:#E3F2E5;' +
      '--positive:#2F7A3A;--negative:#B42318;--warning:#A6741C;--navy:#3F6B2F;' +
      '--positive-wash:#E3F2E5;--warning-wash:#F7EFD6;' +
      '--rule:#CFE3CF;--rule-strong:#A5C4A2;--side-bg:#2F5A22;' +
      '--shadow-raised:0 2px 10px rgba(30,60,30,.10);}' +
      ':root[data-layout="g"]{--font-kai:"EB Garamond","Noto Serif TC","Songti TC",serif;--font-song:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;}' +
      ':root[data-theme="authority"] .btn-gold{background:#B45309;border-color:#B45309;color:#fff;}' +
      ':root[data-theme="authority"] .btn-gold:hover{background:#92400E;border-color:#92400E;}' +
      ':root[data-layout="g"] .btn{border-radius:8px;min-height:44px;justify-content:center;}' +
      ':root[data-layout="g"] .btn-sm{min-height:36px;}' +
      ':root[data-layout="g"] .btn-icon{min-height:30px;}' +
      ':root[data-layout="g"] .stat-card,:root[data-layout="g"] .upcoming,:root[data-layout="g"] .panel,:root[data-layout="g"] .card{border-radius:12px;}' +
      ':root[data-layout="g"] .chip,:root[data-layout="g"] .theme-btn,:root[data-layout="g"] .cal-nav{border-radius:8px;}' +
      ':root[data-layout="g"] input,:root[data-layout="g"] select,:root[data-layout="g"] textarea{border-radius:8px;}' +
      ':root[data-layout="g"] .header{border-bottom:1px solid #CBD5E1;box-shadow:0 1px 0 var(--seal);}' +
      // G 版整體外觀：桌面（≥900px）導覽改為左側深藍欄
      '@media (min-width:900px){' +
      ':root[data-layout="g"],:root[data-layout="g"] body{padding-top:0 !important;}' +
      ':root[data-layout="g"] body{padding-left:232px;}' +
      ':root[data-layout="g"] .sys-nav{top:0;bottom:0;right:auto;width:232px;height:100vh;flex-direction:column;align-items:stretch;gap:4px;padding:22px 12px;background:var(--side-bg,#1E3A8A);border-bottom:none;overflow-y:auto;overflow-x:hidden;}' +
      ':root[data-layout="g"] .sys-nav-logo{font-family:var(--font-kai);font-size:0;color:#fff;border:none;margin:0 0 14px;padding:0 14px;}' +
      ':root[data-layout="g"] .sys-nav-logo::after{content:"禹河案件管理";font-size:22px;font-weight:700;}' +
      ':root[data-layout="g"] .sys-nav-item{display:flex;align-items:center;min-height:44px;padding:0 14px;border-radius:8px;border:none;font-family:var(--font-song);font-size:14px;font-weight:500;color:#fff;opacity:.85;}' +
      ':root[data-layout="g"] a.sys-nav-item{color:#fff;}' +
      ':root[data-layout="g"] a.sys-nav-item:hover{background:rgba(255,255,255,.12);color:#fff;opacity:1;}' +
      ':root[data-layout="g"] .sys-nav-item.active{background:rgba(255,255,255,.18);color:#fff;opacity:1;font-weight:700;}' +
      ':root[data-layout="g"] .sys-nav-emo{display:none;}' +
      ':root[data-layout="g"] .sys-nav-theme{position:static;margin:auto 0 0;border-left:none;background:transparent;padding:12px 14px 0;justify-content:flex-start;}' +
      '}' +
      // A 版：桌面左側深色欄
      '@media (min-width:900px){' +
      ':root[data-theme="ink"],:root[data-theme="ink"] body{padding-top:0 !important;}' +
      ':root[data-theme="ink"] body{padding-left:232px;}' +
      ':root[data-theme="ink"] .sys-nav{top:0;bottom:0;right:auto;width:232px;height:100vh;flex-direction:column;align-items:stretch;gap:4px;padding:22px 12px;background:#0B1220;border-bottom:none;border-right:1px solid #334155;overflow-y:auto;overflow-x:hidden;}' +
      ':root[data-theme="ink"] .sys-nav-logo{font-family:var(--font-kai);font-size:0;color:#fff;border:none;margin:0 0 14px;padding:0 14px;}' +
      ':root[data-theme="ink"] .sys-nav-logo::after{content:"禹河案件管理";font-size:22px;font-weight:700;}' +
      ':root[data-theme="ink"] .sys-nav-item{display:flex;align-items:center;min-height:44px;padding:0 14px;border-radius:8px;border:none;font-family:var(--font-song);font-size:14px;font-weight:500;color:#fff;opacity:.85;}' +
      ':root[data-theme="ink"] a.sys-nav-item{color:#fff;}' +
      ':root[data-theme="ink"] a.sys-nav-item:hover{background:rgba(255,255,255,.12);color:#fff;opacity:1;}' +
      ':root[data-theme="ink"] .sys-nav-item.active{background:rgba(255,255,255,.18);color:#fff;opacity:1;font-weight:700;}' +
      ':root[data-theme="ink"] .sys-nav-emo{display:none;}' +
      ':root[data-theme="ink"] .sys-nav-theme{position:static;margin:auto 0 0;border-left:none;background:transparent;padding:12px 14px 0;justify-content:flex-start;}' +
      '}' +
      // ── 便當盒（C 版）：淺灰底、純黑主色、大圓角方塊、膠囊按鈕、琥珀／翡翠色塊 ──（id 仍為 judicial，沿用既有設定）
      ':root[data-theme="judicial"]{' +
      '--paper:#F5F5F5;--paper-raised:#FFFFFF;--paper-sunken:#EBEBEB;' +
      '--ink:#171717;--ink-soft:#525252;--ink-faint:#737373;' +
      '--seal:#171717;--seal-bright:#404040;--seal-wash:#E5E5E5;' +
      '--positive:#047857;--negative:#B42318;--warning:#B45309;--navy:#171717;' +
      '--positive-wash:#D1FAE5;--warning-wash:#FEF3C7;' +
      '--rule:#E5E5E5;--rule-strong:#D4D4D4;' +
      '--font-kai:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;' +
      '--font-song:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;' +
      '--shadow-raised:0 2px 8px rgba(0,0,0,.06);}' +
      ':root[data-theme="judicial"] .btn{border-radius:999px;min-height:40px;justify-content:center;}' +
      ':root[data-theme="judicial"] .btn-gold{background:#171717;border-color:#171717;color:#fff;}' +
      ':root[data-theme="judicial"] .btn-gold:hover{background:#404040;border-color:#404040;}' +
      ':root[data-theme="judicial"] .stat-card,:root[data-theme="judicial"] .upcoming,:root[data-theme="judicial"] .panel,:root[data-theme="judicial"] .card{border-radius:24px;border-color:transparent;}' +
      ':root[data-theme="judicial"] .chip{border-radius:16px;}' +
      ':root[data-theme="judicial"] input,:root[data-theme="judicial"] select,:root[data-theme="judicial"] textarea{border-radius:14px;}' +
      ':root[data-theme="judicial"] .sys-nav-item{border-radius:18px;border-color:transparent;font-family:var(--font-song);font-weight:500;}' +
      ':root[data-theme="judicial"] .sys-nav-item.active{background:#171717;color:#fff;border-color:#171717;}' +
      ':root[data-theme="judicial"] a.sys-nav-item:hover{background:#E5E5E5;color:#171717;}' +
      ':root[data-theme="judicial"] .header{border-bottom:none;}' +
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
