/**
 * Shared page behaviour: hamburger menu and scroll-reveal animations.
 * (The language logic lives in i18n.js.)
 */
(function () {
  "use strict";

  // ----- Hamburger menu (mobile) -----
  var toggle = document.getElementById("nav-toggle");
  var panel = document.getElementById("nav-menu");

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var isOpen = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close the menu when a link inside it is chosen
    panel.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        panel.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ----- Highlight the current page in the navigation -----
  var here = location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav__links a");
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href");
    if (href === here) {
      links[i].setAttribute("aria-current", "page");
    }
  }

  // ----- Fade-in on scroll -----
  var reveals = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    // No animation: show everything immediately.
    for (var j = 0; j < reveals.length; j++) {
      reveals[j].classList.add("is-visible");
    }
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    for (var k = 0; k < reveals.length; k++) {
      observer.observe(reveals[k]);
    }
  }
})();
