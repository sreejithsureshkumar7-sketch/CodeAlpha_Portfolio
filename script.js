"use strict";

/* CodeAlpha Task 3 — Portfolio Site
   Mobile navigation, scroll-reveal animation, active-section
   highlighting and a back-to-top button. */

document.documentElement.classList.add("js");

var navToggle = document.getElementById("navToggle");
var siteNav = document.getElementById("siteNav");
var navLinks = Array.prototype.slice.call(siteNav.querySelectorAll("a"));
var toTop = document.getElementById("toTop");

function setNav(open) {
  siteNav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", function () {
  setNav(!siteNav.classList.contains("is-open"));
});

/* Close the mobile menu after choosing a section, or with Escape */
navLinks.forEach(function (link) {
  link.addEventListener("click", function () { setNav(false); });
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    setNav(false);
    navToggle.focus();
  }
});
document.addEventListener("click", function (event) {
  if (siteNav.classList.contains("is-open") &&
      !siteNav.contains(event.target) &&
      !navToggle.contains(event.target)) {
    setNav(false);
  }
});

/* Highlight the nav link for the section currently in view */
if ("IntersectionObserver" in window) {
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (link) {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  ["about", "skills", "projects", "contact"].forEach(function (id) {
    var section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });

  /* Reveal cards as they scroll into view */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });
} else {
  document.querySelectorAll(".reveal").forEach(function (el) {
    el.classList.add("is-visible");
  });
}

/* Back-to-top button */
function onScroll() {
  toTop.hidden = window.scrollY < 500;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Current year in the footer */
document.getElementById("year").textContent = String(new Date().getFullYear());
