(function () {
  var active = (document.currentScript && document.currentScript.getAttribute("data-active")) || "";

  // ══════════════════════════════════════════════════════════
  // 介面配色（主題）— 覆寫各頁共用的 design tokens，一處定義全系統生效
  // ══════════════════════════════════════════════════════════
  var U = window.UiTheme;
  var THEMES = U.THEMES, THEME_KEY = U.KEY, readUiTheme = U.read, applyUiTheme = U.apply;

  // 顯示順序＝陣列順序。常用四項置前，其餘依原順序排列。
  var pages = [
    { id: "cases",     href: "index.html",       label: "⚖ 案件系統" },
    { id: "letters",   href: "letters.html",     label: "📮 信函管理" },
    { id: "fees",      href: "fees.html",        label: "💰 律師費計算" },
    { id: "tax",       href: "tax.html",         label: "💰 稅務管理" },
    { id: "widget",    href: "widget.html",      label: "📅 庭期 Widget" },
    { id: "clients",   href: "clients.html",     label: "👥 客戶管理" },
    { id: "judgments", href: "judgments.html",   label: "🔨 判決書管理" },
    { id: "documents", href: "documents.html",   label: "📁 文件管理" },
    { id: "templates", href: "templates.html",   label: "📚 文書範本" },
    { id: "court",     href: "court_nav.html",   label: "🗺 開庭助理" },
    { id: "deadline",  href: "deadline.html",    label: "⏱ 時效計算器" },
    { id: "checklist", href: "checklist.html",   label: "📋 開庭清單" },
    { id: "heirship",  href: "heirship.html",    label: "🌳 繼承系統表" },
    { id: "receipt",   href: "receipt.html",     label: "🧾 掛號回執" },
    // 站外工具（另開分頁，避免離開系統）
    { id: "legalcalc", href: "https://fishieobs.github.io/Legal-calculation/", label: "🧮 法律試算", ext: true },
  ];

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

  function setTheme(t) {
    try { THEME_KEYS.forEach(function (k) { localStorage.setItem(k, t); }); } catch (e) {}
    applyTheme(t);
    updateThemeBtn();
  }

  function updateThemeBtn() {
    var btn = document.getElementById("sys-nav-theme");
    if (!btn) return;
    var isLight = document.documentElement.classList.contains("light");
    btn.textContent = isLight ? "🌙" : "☀️";
    btn.title = isLight ? "切換深色模式" : "切換淺色模式";
  }

  applyTheme(readTheme());

  if (!document.getElementById("sys-nav-css")) {
    var style = document.createElement("style");
    style.id = "sys-nav-css";
    // legal-design-tw：色值改走各頁共用 token（var），並保留原字面值為後備，
    // 使導覽列能隨介面配色一起切換。
    style.textContent =
      ".sys-nav{position:fixed;top:0;left:0;right:0;z-index:9999;background:var(--paper-raised,#FFFFFF);border-bottom:1px solid var(--rule-strong,#C4BAA6);display:flex;align-items:center;gap:2px;padding:6px 12px;overflow-x:auto;scrollbar-width:none;}" +
      ".sys-nav::-webkit-scrollbar{display:none;}" +
      ".sys-nav-item{display:inline-flex;align-items:center;padding:6px 13px;border-radius:2px;font-size:13px;font-weight:700;white-space:nowrap;font-family:'BiauKai','DFKai-SB','標楷體','KaiTi','STKaiti','Kaiti TC','Noto Serif TC',serif;letter-spacing:.03em;transition:all .15s;text-decoration:none;border:1px solid transparent;}" +
      ".sys-nav-item.active{background:var(--seal-wash,#F3E3DF);color:var(--seal,#9E2A24);border-color:var(--seal,#9E2A24);cursor:default;}" +
      "a.sys-nav-item{color:var(--ink-soft,#5B554D);}" +
      "a.sys-nav-item:hover{background:var(--seal-wash,#F3E3DF);color:var(--seal,#9E2A24);border-color:transparent;}" +
      ".sys-nav-logo{font-size:15px;color:var(--seal,#9E2A24);margin-right:6px;flex-shrink:0;border-right:1px solid var(--rule,#DDD5C7);padding-right:10px;}";
    document.head.appendChild(style);
  }

  var nav = document.createElement("div");
  nav.className = "sys-nav";
  nav.setAttribute("role", "navigation");
  nav.setAttribute("aria-label", "系統導覽");

  var html = '<span class="sys-nav-logo">⚖</span>';
  for (var i = 0; i < pages.length; i++) {
    var p = pages[i];
    // 圖示字元包成 span，G 版（側欄）以 CSS 隱藏，其他配色照舊顯示
    p = { id: p.id, href: p.href, ext: p.ext, label: p.label.replace(/^(\S+)\s(.*)$/, '<span class="sys-nav-emo">$1 </span>$2') };
    if (p.id === active) {
      html += '<span class="sys-nav-item active">' + p.label + "</span>";
    } else {
      html += '<a class="sys-nav-item" href="' + p.href + '"' +
        (p.ext ? ' target="_blank" rel="noopener"' : '') + ">" + p.label + "</a>";
    }
  }
  // 介面配色選擇器（靠右）
  var cur = readUiTheme();
  html += '<span class="sys-nav-theme" role="group" aria-label="介面配色">';
  for (var k = 0; k < THEMES.length; k++) {
    var th = THEMES[k];
    html += '<button type="button" class="sys-theme-dot' + (th.id === cur ? " on" : "") + '"' +
      ' data-theme-id="' + th.id + '" title="' + th.label + '" aria-label="配色：' + th.label + '"' +
      ' style="background:' + th.dot + ';color:' + th.ring + ';box-shadow:inset 0 0 0 1px rgba(128,128,128,.45)"></button>';
  }
  html += "</span>";
  nav.innerHTML = html;

  var body = document.body;
  if (body.firstChild) body.insertBefore(nav, body.firstChild);
  else body.appendChild(nav);

  nav.querySelectorAll(".sys-theme-dot").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-theme-id");
      try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
      applyUiTheme(t);
      nav.querySelectorAll(".sys-theme-dot").forEach(function (x) {
        x.classList.toggle("on", x.getAttribute("data-theme-id") === t);
      });
    });
  });

})();
