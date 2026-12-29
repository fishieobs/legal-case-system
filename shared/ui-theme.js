(function () {
  // 介面配色（主題）— 所有頁面共用，須放在各頁 <head>，盡早套用以免閃爍
  var THEMES = [
    { id: "paper", label: "宣紙", dot: "#FAF7F0", ring: "#9E2A24" },
    { id: "ink",   label: "墨金（A 版）", dot: "#0F172A", ring: "#60A5FA" },
    { id: "green", label: "司法綠（G 版面）", dot: "#E3F2E5", ring: "#3F6B2F" },
    { id: "authority", label: "權威藍（G）", dot: "#1E3A8A", ring: "#B45309" }
  ];
  var DEFAULT_THEME = "authority";
  var THEME_KEY = "uiTheme";

  function readUiTheme() {
    try { var t = localStorage.getItem(THEME_KEY); return THEMES.some(function (x) { return x.id === t; }) ? t : DEFAULT_THEME; }
    catch (e) { return DEFAULT_THEME; }
  }
  var THEME_COLOR = { paper: "#FAF7F0", ink: "#0F172A", authority: "#1E3A8A", green: "#E3F2E5" };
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
      // ── 桌面左側欄共用樣式（G 版：權威藍／司法綠；A 版：墨金）──
      ':root[data-theme="ink"]{--side-bg:#0B1220;--side-border:#334155;}' +
      (function () {
        var S = function (sel) { return ':root[data-layout="g"] ' + sel + ',:root[data-theme="ink"] ' + sel; };
        return '@media (min-width:900px){' +
          S('') + ',' + S('body') + '{padding-top:0 !important;}' +
          S('.header') + ',' + S('.hdr') + ',' + S('.app-header') + '{top:0 !important;}' +
          S('body') + '{padding-left:232px;}' +
          S('.sys-nav') + '{top:0;bottom:0;right:auto;width:232px;height:100vh;display:flex;flex-direction:column;align-items:stretch;gap:0;padding:18px 12px 14px;background:var(--side-bg,#1E3A8A);border-bottom:none;border-right:1px solid var(--side-border,transparent);overflow-y:auto;overflow-x:hidden;}' +
          S('.sys-nav-bar') + '{height:auto;padding:0 0 12px;margin:0;border-bottom:1px solid rgba(255,255,255,.12);}' +
          S('.sys-nav-logo') + '{font-family:var(--font-kai);font-size:0;color:#fff;border:none;margin:0;padding:0 12px;height:auto;justify-content:flex-start;}' +
          S('.sys-nav-logo::after') + '{content:"禹河案件管理";font-size:21px;font-weight:700;line-height:1.25;}' +
          S('.sys-nav-quick') + ',' + S('.sys-nav-bar-right') + ',' + S('.sys-nav-drawer-head') + ',' + S('.sys-nav-theme-meta') + ',' + S('.sys-nav-backdrop') + '{display:none !important;}' +
          S('.sys-nav-drawer') + '{position:static;display:flex;flex-direction:column;flex:1;max-height:none;width:auto;background:transparent;border:none;border-radius:0;box-shadow:none;padding:10px 0 0;overflow:visible;}' +
          S('.sys-nav-groups') + '{display:flex;flex-direction:column;gap:12px;}' +
          S('.sys-nav-group-label') + '{font-size:11px;font-weight:700;letter-spacing:.08em;color:rgba(255,255,255,.52);padding:0 12px 4px;}' +
          S('.sys-nav-group.has-active .sys-nav-group-label') + '{color:rgba(255,255,255,.82);}' +
          S('.sys-nav-group-items') + '{display:flex;flex-direction:column;gap:2px;}' +
          S('.sys-nav-drawer .sys-nav-item') + '{display:flex;align-items:center;min-height:36px;padding:0 12px;border-radius:8px;border:none;background:transparent;font-family:var(--font-song);font-size:14px;font-weight:500;color:#fff;opacity:.84;}' +
          S('.sys-nav-drawer a.sys-nav-item:hover') + '{background:rgba(255,255,255,.12);border-color:transparent;color:#fff;opacity:1;}' +
          S('.sys-nav-drawer .sys-nav-item.active') + '{background:rgba(255,255,255,.18);border-color:transparent;color:#fff;opacity:1;font-weight:700;}' +
          S('.sys-nav-emo') + '{display:none;}' +
          S('.sys-nav-ext') + '{opacity:.55;font-size:11px;}' +
          S('.sys-nav-theme-drawer') + '{margin-top:auto;padding:14px 12px 0;border-top:1px solid rgba(255,255,255,.12);justify-content:flex-start;}' +
          '}';
      })() +
      // 深色主題下，金色底的按鈕改用深色字以確保對比
      ':root[data-theme="ink"] .btn-gold,' +
      ':root[data-theme="ink"] .btn-teal,' +
      ':root[data-theme="ink"] .tag.active,' +
      ':root[data-theme="ink"] .btn-violet{color:#14100A!important;}' +
      // 深色下讓瀏覽器原生控制項（日期選擇器等）也用深色
      ':root[data-theme="ink"]{color-scheme:dark;}';
    document.head.appendChild(ts);
  }

  document.addEventListener('DOMContentLoaded', function () { applyUiTheme(readUiTheme()); });
  window.UiTheme = { THEMES: THEMES, KEY: THEME_KEY, read: readUiTheme, apply: applyUiTheme };
})();
