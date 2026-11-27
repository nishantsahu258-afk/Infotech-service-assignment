/* =========================================================
   Simplifying Compliance — Landing page interactions
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const body = document.body;
  const drawer = document.getElementById("mobile-menu");
  const toggle = document.querySelector(".menu-toggle");
  const panel = drawer.querySelector(".drawer__panel");
  const closeTriggers = drawer.querySelectorAll("[data-close-menu]");
  const DESKTOP_MQ = window.matchMedia("(min-width: 1200px)");

  /* ---------- Drawer menu ---------- */
  function openMenu() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    body.classList.add("menu-open");
    // focus the close button once the panel starts sliding in
    window.setTimeout(function () {
      const closeBtn = drawer.querySelector(".drawer__close");
      if (closeBtn) closeBtn.focus({ focusVisible: false });
    }, 50);
  }

  function closeMenu(returnFocus) {
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    body.classList.remove("menu-open");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", openMenu);

  closeTriggers.forEach(function (el) {
    el.addEventListener("click", function () { closeMenu(el.classList.contains("drawer__close")); });
  });

  drawer.querySelectorAll(".drawer__link").forEach(function (link) {
    link.addEventListener("click", function () { closeMenu(false); });
  });

  document.addEventListener("keydown", function (e) {
    if (!drawer.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      closeMenu(true);
      return;
    }

    // keep keyboard focus inside the open drawer
    if (e.key === "Tab") {
      const focusables = panel.querySelectorAll("a[href], button:not([disabled])");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // close the drawer if the viewport grows to desktop size
  const onBreakpoint = function (e) { if (e.matches) closeMenu(false); };
  if (DESKTOP_MQ.addEventListener) DESKTOP_MQ.addEventListener("change", onBreakpoint);
  else DESKTOP_MQ.addListener(onBreakpoint);

  /* ---------- Active nav link (desktop + drawer stay in sync) ---------- */
  const allNavLinks = document.querySelectorAll(".nav__link, .drawer__link");

  function setActive(hash) {
    allNavLinks.forEach(function (link) {
      const isMatch = link.getAttribute("href") === hash;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  allNavLinks.forEach(function (link) {
    link.addEventListener("click", function () { setActive(link.getAttribute("href")); });
  });

  if (location.hash && document.querySelector('.nav__link[href="' + location.hash + '"]')) {
    setActive(location.hash);
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
