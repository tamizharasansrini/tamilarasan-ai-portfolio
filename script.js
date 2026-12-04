// ============================================================
// Tamilarasan S. — portfolio interactions
// Vanilla JS, no dependencies
// ============================================================

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = Array.from(document.querySelectorAll(".nav-link"));

  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navItems.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header state + scroll progress ---------- */
  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");
  let ticking = false;

  function onScroll() {
    const scrollTop = window.scrollY || window.pageYOffset;

    if (header) header.classList.toggle("is-scrolled", scrollTop > 8);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(scrollTop / max, 1) : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
    }

    updateActiveSection();
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  /* ---------- Active navigation section ---------- */
  const watchedSections = ["home", "about", "expertise", "work", "journey", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function updateActiveSection() {
    if (!watchedSections.length) return;

    const marker = window.innerHeight * 0.32;
    let activeId = "home";
    watchedSections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) activeId = section.id;
    });

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) activeId = "contact";

    navItems.forEach(function (link) {
      const id = link.getAttribute("href").slice(1);
      const isActive = id === activeId;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Hero pointer spotlight ---------- */
  const hero = document.getElementById("home");
  const spotlight = document.getElementById("hero-spotlight");

  if (hero && spotlight && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    let rafId = null;

    hero.addEventListener("pointermove", function (event) {
      if (rafId) return;
      rafId = window.requestAnimationFrame(function () {
        const rect = hero.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        spotlight.style.setProperty("--mx", x + "px");
        spotlight.style.setProperty("--my", y + "px");
        rafId = null;
      });
    });

    hero.addEventListener("pointerleave", function () {
      spotlight.style.setProperty("--mx", "70%");
      spotlight.style.setProperty("--my", "20%");
    });
  }

  /* ---------- Copy email ---------- */
  const copyButton = document.getElementById("copy-email");
  if (copyButton) {
    const defaultLabel = copyButton.textContent.trim();

    copyButton.addEventListener("click", function () {
      const email = copyButton.getAttribute("data-email");
      if (!email) return;

      function showCopied() {
        copyButton.classList.add("copied");
        copyButton.textContent = "Copied";
        window.setTimeout(function () {
          copyButton.classList.remove("copied");
          copyButton.textContent = defaultLabel;
        }, 1900);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(showCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        const field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try {
          document.execCommand("copy");
          showCopied();
        } catch (err) {
          /* Clipboard unavailable — the mailto link still works. */
        }
        document.body.removeChild(field);
      }
    });
  }

  /* ---------- Initial paint ---------- */
  onScroll();
})();
