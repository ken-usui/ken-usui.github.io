// Light / dark mode. Loaded in <head> so the saved theme applies before the page paints.
// With no saved choice, the site follows the visitor's system setting.
(function () {
  var root = document.documentElement;
  var KEY = "theme";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;

  function current() {
    if (root.dataset.theme === "light" || root.dataset.theme === "dark") return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function sync(btn) {
    var dark = current() === "dark";
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    var ja = root.lang === "ja";
    var label = dark ? (ja ? "ライトモードに切り替え" : "Switch to light mode")
                     : (ja ? "ダークモードに切り替え" : "Switch to dark mode");
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    sync(btn);
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      sync(btn);
    });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { sync(btn); });
  });
})();
