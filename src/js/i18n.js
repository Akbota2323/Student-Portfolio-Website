/**
 * Small i18n loader.
 * - Fetches i18n/<lang>.json and fills every [data-i18n] element,
 *   [data-i18n-title] <title> and [data-i18n-meta-description] meta tags.
 * - Sets <html lang>, updates the active language button,
 *   saves the choice in localStorage and defaults to English.
 */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en", "tr", "fr"];
  var STORAGE_KEY = "portfolio-lang";
  var DEFAULT_LANG = "en";

  var dict = {}; // current language dictionary

  // English text is already in the HTML. If the visitor saved another language,
  // the page is hidden (class set in <head>) until that language is applied, so the
  // English text never flashes; the class is removed after the first translation.
  function showPage() {
    document.documentElement.classList.remove("i18n-loading");
  }
  setTimeout(showPage, 3000); // safety net if the JSON cannot be loaded at all

  function detectLang() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) { /* storage may be unavailable */ }
    return saved && LANGS.indexOf(saved) !== -1 ? saved : DEFAULT_LANG;
  }

  function applyTranslations() {
    // Visible text
    var nodes = document.querySelectorAll("[data-i18n]");
    // The HTML holds the key in the attribute and the English text as content
    // (<a data-i18n="nav_home">Home</a>), so the page is readable before any script runs.
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n") || nodes[i].getAttribute("data-key");
      if (!key) {
        key = nodes[i].textContent.trim();
        nodes[i].setAttribute("data-key", key);
      }
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }
    // alt text (the current alt value is the key, e.g. "int_reading_alt")
    var imgs = document.querySelectorAll("[data-i18n-alt]");
    for (var m = 0; m < imgs.length; m++) {
      var akey = imgs[m].getAttribute("data-i18n-alt") || imgs[m].getAttribute("data-key-alt");
      if (!akey) {
        akey = imgs[m].getAttribute("alt");
        imgs[m].setAttribute("data-key-alt", akey);
      }
      if (dict[akey] !== undefined) {
        imgs[m].setAttribute("alt", dict[akey]);
      }
    }
    // aria-label values (the current aria-label is the key, e.g. "menu", "language")
    var labelled = document.querySelectorAll("[data-i18n-aria-label]");
    for (var a = 0; a < labelled.length; a++) {
      var lkey = labelled[a].getAttribute("data-i18n-aria-label") || labelled[a].getAttribute("data-key-aria");
      if (!lkey) {
        lkey = labelled[a].getAttribute("aria-label");
        labelled[a].setAttribute("data-key-aria", lkey);
      }
      if (dict[lkey] !== undefined) {
        labelled[a].setAttribute("aria-label", dict[lkey]);
      }
    }
    // Page title and meta description, keyed by the page file name
    var page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
    if (dict["title_" + page]) {
      document.title = dict["title_" + page];
    }
    var metaEl = document.querySelector('meta[name="description"]');
    if (metaEl && dict["meta_" + page]) {
      metaEl.setAttribute("content", dict["meta_" + page]);
    }
  }

  function markActiveButton(lang) {
    var buttons = document.querySelectorAll(".lang-switch__btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-lang") === lang ? "true" : "false");
    }
  }

  function load(lang) {
    fetch("i18n/" + lang + ".json", { cache: "no-cache", headers: { "Accept": "application/json" } })
      .then(function (res) {
        if (!res.ok) { throw new Error("HTTP " + res.status); }
        return res.json();
      })
      .then(function (json) {
        dict = json;
        document.documentElement.setAttribute("lang", lang);
        applyTranslations();
        markActiveButton(lang);
        showPage();
      })
      .catch(function (err) {
        // Fall back to the English dictionary so no page is left untranslated.
        if (lang !== DEFAULT_LANG) {
          console.error("Could not load language '" + lang + "':", err);
          load(DEFAULT_LANG);
        } else {
          showPage();
        }
      });
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) { return; }
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
    load(lang);
  }

  function init() {
    // One listener on each language button (there are few, this is simple).
    var buttons = document.querySelectorAll(".lang-switch__btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        setLang(event.currentTarget.getAttribute("data-lang"));
      });
    }
    load(detectLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
