(function () {
  const STORAGE_KEY = "tds-lang";

  const dict = {
    en: {
      tagline: "Independent journalism, every day",
      subscribe: "Subscribe",
      signin: "Sign in",
      home: "Home",
      all: "All",
      by: "By",
      moreStories: "More stories",
      notFound: "Article not found.",
      footerNote: "Sample website for demonstration purposes.",
      about: "About",
      contact: "Contact",
      privacy: "Privacy",
      terms: "Terms",
      switchLabel: "中文",
      switchAria: "切换到中文"
    },
    zh: {
      tagline: "独立新闻，每日呈现",
      subscribe: "订阅",
      signin: "登录",
      home: "首页",
      all: "全部",
      by: "作者",
      moreStories: "更多报道",
      notFound: "未找到该文章。",
      footerNote: "演示示例网站",
      about: "关于",
      contact: "联系",
      privacy: "隐私",
      terms: "条款",
      switchLabel: "EN",
      switchAria: "Switch to English"
    }
  };

  const cats = {
    en: {
      All: "All", World: "World", Politics: "Politics", Business: "Business",
      Technology: "Technology", Science: "Science", Culture: "Culture", Sports: "Sports"
    },
    zh: {
      All: "全部", World: "世界", Politics: "政治", Business: "商业",
      Technology: "科技", Science: "科学", Culture: "文化", Sports: "体育"
    }
  };

  const listeners = [];
  let lang = "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh") lang = saved;
  } catch (e) { /* storage unavailable */ }

  function isZh() { return lang === "zh"; }
  function t(key) { return (dict[lang] && dict[lang][key]) || key; }
  function cat(name) { return (cats[lang] && cats[lang][name]) || name; }
  function getLang() { return lang; }

  function locale() { return isZh() ? "zh-CN" : "en-US"; }

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString(locale(), isZh()
      ? { year: "numeric", month: "long", day: "numeric" }
      : { year: "numeric", month: "short", day: "numeric" });
  }

  function formatToday() {
    return new Date().toLocaleDateString(locale(), {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  }

  function applyStatic() {
    document.documentElement.lang = isZh() ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("a[data-cat]").forEach((a) => {
      a.textContent = cat(a.getAttribute("data-cat"));
    });

    const todayEl = document.getElementById("today");
    if (todayEl) todayEl.textContent = formatToday();

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = t("switchLabel");
      btn.setAttribute("aria-label", t("switchAria"));
      btn.setAttribute("title", t("switchAria"));
    }
  }

  function setLang(next) {
    if (next !== "en" && next !== "zh") return;
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    applyStatic();
    listeners.forEach((fn) => fn(lang));
  }

  function onChange(fn) { if (typeof fn === "function") listeners.push(fn); }

  function init() {
    applyStatic();
    const btn = document.getElementById("langToggle");
    if (btn) {
      btn.addEventListener("click", () => setLang(isZh() ? "en" : "zh"));
    }
  }

  window.I18N = {
    t, cat, getLang, setLang, onChange,
    formatDate, formatToday, isZh
  };

  init();
})();
