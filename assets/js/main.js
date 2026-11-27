/* ==========================================================================
   A Digital Society — small progressive-enhancement script
   No tracking, no network requests, no third-party dependencies.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.querySelector(".theme-toggle");
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncThemeControl() {
    if (!themeToggle) return;

    var theme = currentTheme();
    themeToggle.setAttribute(
      "aria-label",
      theme === "light" ? "Switch to dark theme" : "Switch to light theme"
    );
    themeToggle.setAttribute("title", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    root.style.colorScheme = theme;
  }

  if (themeToggle) {
    syncThemeControl();

    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);

      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        /* Storage can be unavailable in private or restricted contexts. */
      }

      syncThemeControl();
    });
  }

  if (navToggle && nav) {
    function closeNav() {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  document.querySelectorAll("[data-print]").forEach(function (button) {
    button.addEventListener("click", function () {
      window.print();
    });
  });
})();
