(function () {
  var active = (document.currentScript && document.currentScript.getAttribute("data-active")) || "";

  // ══════════════════════════════════════════════════════════
  // 介面配色（主題）— 覆寫各頁共用的 design tokens，一處定義全系統生效
  // ══════════════════════════════════════════════════════════
  var U = window.UiTheme;
  var THEMES = U.THEMES, THEME_KEY = U.KEY, readUiTheme = U.read, applyUiTheme = U.apply;

  // 依事務所工作流分為三大群組（案件作業／財務行政／工具範本）
  var groups = [
    {
      id: "cases",
      label: "案件作業",
      items: [
        { id: "cases",     href: "index.html",     emo: "⚖",  label: "案件系統",    short: "案件" },
        { id: "letters",   href: "letters.html",   emo: "📮", label: "信函管理",    short: "信函" },
        { id: "widget",    href: "widget.html",    emo: "📅", label: "庭期 Widget", short: "庭期" },
        { id: "clients",   href: "clients.html",   emo: "👥", label: "客戶管理",    short: "客戶" },
        { id: "judgments", href: "judgments.html", emo: "🔨", label: "判決書管理",  short: "判決書" },
        { id: "documents", href: "documents.html", emo: "📁", label: "文件管理",    short: "文件" },
      ]
    },
    {
      id: "finance",
      label: "財務行政",
      items: [
        { id: "fees",      href: "fees.html",      emo: "💰", label: "律師費計算",  short: "律師費" },
        { id: "tax",       href: "tax.html",       emo: "📊", label: "稅務管理",    short: "稅務" },
        { id: "receipt",   href: "receipt.html",   emo: "🧾", label: "掛號回執",    short: "回執" },
      ]
    },
    {
      id: "tools",
      label: "工具範本",
      items: [
        { id: "templates", href: "templates.html", emo: "📚", label: "文書範本",    short: "範本" },
        { id: "court",     href: "court_nav.html", emo: "🗺", label: "開庭助理",    short: "開庭" },
        { id: "deadline",  href: "deadline.html",  emo: "⏱", label: "時效計算器",  short: "時效" },
        { id: "checklist", href: "checklist.html", emo: "📋", label: "開庭清單",    short: "清單" },
        { id: "heirship",  href: "heirship.html",  emo: "🌳", label: "繼承系統表",  short: "繼承表" },
        // 站外工具（另開分頁，避免離開系統）
        { id: "legalcalc", href: "https://fishieobs.github.io/Legal-calculation/", emo: "🧮", label: "法律試算", short: "試算", ext: true },
      ]
    }
  ];

  // 頂端列快速入口（手機與宣紙模式顯示；其餘功能收進「全部」分組選單）
  var QUICK_IDS = ["cases", "letters", "widget", "fees", "tax"];
  var byId = {};
  groups.forEach(function (g) {
    g.items.forEach(function (it) { byId[it.id] = it; });
  });
  var quickItems = QUICK_IDS.map(function (id) { return byId[id]; }).filter(Boolean);
  // 若目前頁面不在常用列，自動補到列中以免迷失位置
  if (active && byId[active] && QUICK_IDS.indexOf(active) === -1) {
    quickItems.push(byId[active]);
  }

  // ── Global theme (dark / light), shared across all pages ──
  // Legacy per-page keys are kept in sync so pages with their own
  // theme logic (index, letters, judgments, court_nav) stay consistent.
  var THEME_KEYS = ["appTheme", "themeMode", "lettersTheme", "jTheme", "navTheme"];

  function readTheme() {
    try {
      var t = localStorage.getItem("appTheme");
      if (!t) {
        for (var i = 1; i < THEME_KEYS.length; i++) {
          var v = localStorage.getItem(THEME_KEYS[i]);
          if (v) { t = v; break; }
        }
      }
      return t || "dark";
    } catch (e) { return "dark"; }
  }

  function effectiveTheme(t) {
    if (t === "auto") {
      var h = new Date().getHours();
      return (h >= 6 && h < 20) ? "light" : "dark";
    }
    return t === "light" ? "light" : "dark";
  }

  function applyTheme(t) {
    document.documentElement.classList.toggle("light", effectiveTheme(t) === "light");
  }

  applyTheme(readTheme());

  if (!document.getElementById("sys-nav-css")) {
    var style = document.createElement("style");
    style.id = "sys-nav-css";
    // 單一來源：所有頁面的 .sys-nav 基礎樣式皆在此定義，主題與桌面側欄覆寫則位於 shared/ui-theme.js。
    style.textContent =
      ".sys-nav,.sys-nav *,.sys-nav-backdrop{box-sizing:border-box;}" +
      ".sys-nav{position:fixed;top:0;left:0;right:0;z-index:9999;background:var(--paper-raised,#FFFFFF);border-bottom:1px solid var(--rule-strong,#C4BAA6);}" +
      ".sys-nav.open{z-index:10021;}" +
      ".sys-nav-bar{display:flex;align-items:center;gap:4px;height:40px;padding:0 10px;}" +
      ".sys-nav-logo{display:inline-flex;align-items:center;justify-content:center;font-size:15px;color:var(--seal,#9E2A24);margin-right:4px;flex-shrink:0;border-right:1px solid var(--rule,#DDD5C7);padding-right:10px;text-decoration:none;height:22px;line-height:1;}" +
      ".sys-nav-quick{display:flex;align-items:center;gap:2px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;}" +
      ".sys-nav-quick::-webkit-scrollbar{display:none;}" +
      ".sys-nav-bar-right{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;margin-left:4px;}" +
      ".sys-nav-item{display:inline-flex;align-items:center;gap:4px;padding:5px 10px;border-radius:4px;font-size:12.5px;font-weight:700;line-height:1.2;white-space:nowrap;font-family:var(--font-kai,'BiauKai','DFKai-SB','標楷體','Noto Serif TC',serif);letter-spacing:.02em;transition:background .15s,color .15s,border-color .15s;text-decoration:none;border:1px solid transparent;}" +
      ".sys-nav-item.active{background:var(--seal-wash,#F3E3DF);color:var(--seal,#9E2A24);border-color:var(--seal,#9E2A24);cursor:default;}" +
      "a.sys-nav-item{color:var(--ink-soft,#5B554D);}" +
      "a.sys-nav-item:hover{background:var(--seal-wash,#F3E3DF);color:var(--seal,#9E2A24);border-color:transparent;}" +
      ".sys-nav-ext{font-size:10px;opacity:.6;margin-left:auto;}" +
      ".sys-nav-short{display:none;}" +
      ".sys-nav-toggle{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 10px;border-radius:6px;border:1px solid var(--rule-strong,#C4BAA6);background:var(--paper-sunken,#F1ECE1);color:var(--ink,#211E1A);font-size:12px;font-weight:700;font-family:var(--font-song,'Noto Sans TC',system-ui,sans-serif);cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s,color .15s;}" +
      ".sys-nav-toggle:hover,.sys-nav.open .sys-nav-toggle{border-color:var(--seal,#9E2A24);color:var(--seal,#9E2A24);background:var(--seal-wash,#F3E3DF);}" +
      ".sys-nav-toggle-ico{font-size:13px;line-height:1;}" +
      // 配色圓點
      ".sys-nav-theme{display:inline-flex;gap:5px;align-items:center;}" +
      ".sys-nav-theme-bar{padding-right:8px;border-right:1px solid var(--rule,#DDD5C7);}" +
      ".sys-nav-theme-drawer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px 4px;margin-top:8px;border-top:1px solid var(--rule,#DDD5C7);}" +
      ".sys-nav-theme-meta{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink-soft,#5B554D);font-family:var(--font-song,'Noto Sans TC',system-ui,sans-serif);}" +
      ".sys-nav-theme-name{font-weight:700;color:var(--ink,#211E1A);}" +
      ".sys-nav-theme-dots{display:inline-flex;gap:6px;align-items:center;}" +
      ".sys-theme-dot{width:20px;height:20px;border-radius:50%;cursor:pointer;border:2px solid transparent;padding:0;transition:transform .15s;flex-shrink:0;}" +
      ".sys-theme-dot:hover{transform:scale(1.12);}" +
      ".sys-theme-dot.on{border-color:currentColor;}" +
      // 分組選單（手機抽屜／桌面宣紙模式的下拉面板）
      ".sys-nav-backdrop{display:none;position:fixed;inset:0;z-index:10020;background:rgba(15,23,42,.38);backdrop-filter:blur(2px);}" +
      ".sys-nav-backdrop.open{display:block;}" +
      ".sys-nav-drawer{display:none;position:fixed;top:41px;left:0;right:0;max-height:calc(100vh - 48px);overflow-y:auto;background:var(--paper-raised,#FFFFFF);border-bottom:1px solid var(--rule-strong,#C4BAA6);box-shadow:0 12px 28px rgba(15,23,42,.18);padding:10px 12px 14px;}" +
      ".sys-nav.open .sys-nav-drawer{display:block;}" +
      ".sys-nav-drawer-head{display:flex;align-items:center;justify-content:space-between;padding:2px 4px 10px;margin-bottom:6px;border-bottom:1px solid var(--rule,#DDD5C7);}" +
      ".sys-nav-drawer-title{font-family:var(--font-kai,'Noto Serif TC',serif);font-size:13px;font-weight:700;color:var(--ink,#211E1A);letter-spacing:.04em;}" +
      ".sys-nav-close{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:6px;border:1px solid transparent;background:transparent;color:var(--ink-soft,#5B554D);font-size:15px;cursor:pointer;}" +
      ".sys-nav-close:hover{background:var(--paper-sunken,#F1ECE1);color:var(--ink,#211E1A);}" +
      ".sys-nav-groups{display:grid;grid-template-columns:1fr;gap:12px;}" +
      ".sys-nav-group-label{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--ink-faint,#8A8377);padding:0 6px 4px;font-family:var(--font-song,'Noto Sans TC',system-ui,sans-serif);}" +
      ".sys-nav-group-items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;}" +
      ".sys-nav-drawer .sys-nav-item{min-height:42px;padding:8px 10px;border-radius:8px;border:1px solid var(--rule,#DDD5C7);background:var(--paper,#FAF7F0);font-size:13px;font-family:var(--font-song,'Noto Sans TC',system-ui,sans-serif);}" +
      ".sys-nav-drawer .sys-nav-item.active{background:var(--seal-wash,#F3E3DF);border-color:var(--seal,#9E2A24);color:var(--seal,#9E2A24);}" +
      ".sys-nav-drawer a.sys-nav-item:hover{background:var(--seal-wash,#F3E3DF);border-color:var(--rule-strong,#C4BAA6);color:var(--seal,#9E2A24);}" +
      // 桌面頂端列下拉面板（宣紙模式 ≥720px 三欄並排）
      "@media (min-width:720px){" +
      ".sys-nav-drawer{left:auto;right:12px;top:46px;width:min(680px,calc(100vw - 24px));border:1px solid var(--rule-strong,#C4BAA6);border-radius:12px;padding:14px 16px;}" +
      ".sys-nav-groups{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;}" +
      ".sys-nav-group-items{grid-template-columns:1fr;gap:4px;}" +
      ".sys-nav-drawer .sys-nav-item{min-height:36px;padding:6px 10px;border-color:transparent;background:transparent;}" +
      "}" +
      // 手機頂端列緊湊化：改顯示短名稱並將配色點收進抽屜
      "@media (max-width:899px){" +
      ".sys-nav-theme-bar{display:none;}" +
      ".sys-nav-full{display:none;}" +
      ".sys-nav-short{display:inline;}" +
      ".sys-nav-quick .sys-nav-item{padding:5px 8px;font-size:12px;}" +
      ".sys-nav-toggle{padding:0 9px;}" +
      "}" +
      "@media print{.sys-nav,.sys-nav-backdrop{display:none!important;}}";
    document.head.appendChild(style);
  }

  function renderItem(it, useShort) {
    var isActive = it.id === active;
    var emo = '<span class="sys-nav-emo" aria-hidden="true">' + it.emo + '</span>';
    var text = useShort
      ? '<span class="sys-nav-full">' + it.label + '</span><span class="sys-nav-short">' + (it.short || it.label) + '</span>'
      : it.label;
    var ext = it.ext ? '<span class="sys-nav-ext" aria-hidden="true">↗</span>' : "";
    if (isActive) {
      return '<span class="sys-nav-item active" aria-current="page">' + emo + text + "</span>";
    }
    return '<a class="sys-nav-item" href="' + it.href + '"' +
      (it.ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + emo + text + ext + "</a>";
  }

  function renderThemeDots(cur) {
    var s = "";
    for (var k = 0; k < THEMES.length; k++) {
      var th = THEMES[k];
      s += '<button type="button" class="sys-theme-dot' + (th.id === cur ? " on" : "") + '"' +
        ' data-theme-id="' + th.id + '" title="' + th.label + '" aria-label="配色：' + th.label + '"' +
        ' aria-pressed="' + (th.id === cur ? "true" : "false") + '"' +
        ' style="background:' + th.dot + ';color:' + th.ring + ';box-shadow:inset 0 0 0 1px rgba(128,128,128,.45)"></button>';
    }
    return s;
  }

  function themeLabel(id) {
    for (var k = 0; k < THEMES.length; k++) {
      if (THEMES[k].id === id) return THEMES[k].label;
    }
    return "";
  }

  var cur = readUiTheme();
  var dotsHtml = renderThemeDots(cur);

  var quickHtml = quickItems.map(function (it) { return renderItem(it, true); }).join("");
  var groupsHtml = groups.map(function (g) {
    var hasActive = g.items.some(function (it) { return it.id === active; });
    return '<div class="sys-nav-group' + (hasActive ? " has-active" : "") + '">' +
      '<div class="sys-nav-group-label">' + g.label + "</div>" +
      '<div class="sys-nav-group-items">' +
      g.items.map(function (it) { return renderItem(it, false); }).join("") +
      "</div></div>";
  }).join("");

  var nav = document.createElement("div");
  nav.className = "sys-nav";
  nav.setAttribute("role", "navigation");
  nav.setAttribute("aria-label", "系統導覽");
  nav.innerHTML =
    '<div class="sys-nav-bar">' +
      '<a class="sys-nav-logo" href="index.html" aria-label="返回案件系統">⚖</a>' +
      '<div class="sys-nav-quick">' + quickHtml + "</div>" +
      '<div class="sys-nav-bar-right">' +
        '<span class="sys-nav-theme sys-nav-theme-bar" role="group" aria-label="介面配色">' + dotsHtml + "</span>" +
        '<button type="button" class="sys-nav-toggle" id="sys-nav-toggle" aria-expanded="false" aria-controls="sys-nav-drawer" aria-label="展開全部功能選單">' +
          '<span class="sys-nav-toggle-ico" aria-hidden="true">☰</span><span>全部</span>' +
        "</button>" +
      "</div>" +
    "</div>" +
    '<div class="sys-nav-drawer" id="sys-nav-drawer">' +
      '<div class="sys-nav-drawer-head">' +
        '<span class="sys-nav-drawer-title">禹河案件管理 · 全部功能</span>' +
        '<button type="button" class="sys-nav-close" id="sys-nav-close" aria-label="關閉選單">✕</button>' +
      "</div>" +
      '<div class="sys-nav-groups">' + groupsHtml + "</div>" +
      '<div class="sys-nav-theme sys-nav-theme-drawer" role="group" aria-label="介面配色">' +
        '<span class="sys-nav-theme-meta">介面配色：<span class="sys-nav-theme-name" id="sys-nav-theme-name">' + themeLabel(cur) + "</span></span>" +
        '<span class="sys-nav-theme-dots">' + dotsHtml + "</span>" +
      "</div>" +
    "</div>";

  var backdrop = document.createElement("div");
  backdrop.className = "sys-nav-backdrop";
  backdrop.id = "sys-nav-backdrop";

  var body = document.body;
  if (body.firstChild) {
    body.insertBefore(backdrop, body.firstChild);
    body.insertBefore(nav, backdrop);
  } else {
    body.appendChild(nav);
    body.appendChild(backdrop);
  }

  var toggleBtn = nav.querySelector("#sys-nav-toggle");
  var closeBtn = nav.querySelector("#sys-nav-close");
  var themeNameEl = nav.querySelector("#sys-nav-theme-name");

  function setMenuOpen(open) {
    nav.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("open"));
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", function () { setMenuOpen(false); });
  }
  backdrop.addEventListener("click", function () { setMenuOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) setMenuOpen(false);
  });

  // 切換至桌面側欄時自動收起手機抽屜狀態
  if (window.matchMedia) {
    var mq = window.matchMedia("(min-width:900px)");
    var onMq = function () { if (mq.matches) setMenuOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }

  // 同步所有介面配色按鈕（頂端列＋抽屜／側欄）
  nav.querySelectorAll(".sys-theme-dot").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-theme-id");
      try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
      applyUiTheme(t);
      if (t !== "paper" && window.matchMedia && window.matchMedia("(min-width:900px)").matches) {
        setMenuOpen(false);
      }
      if (themeNameEl) themeNameEl.textContent = themeLabel(t);
      nav.querySelectorAll(".sys-theme-dot").forEach(function (x) {
        var on = x.getAttribute("data-theme-id") === t;
        x.classList.toggle("on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  });
})();
