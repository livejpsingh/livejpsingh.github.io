/* ==========================================================================
   Shared Site Navigation, Theme, Dropdown & Utility Module
   Used across index.html and all /blog/*.html pages
   ========================================================================== */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    let el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function fallbackCopy(text, successMsg) {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Copy unavailable — copy manually");
    }
    document.body.removeChild(input);
  }

  function copyText(text, successMsg = "Copied to clipboard") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function initTheme() {
    const stored = localStorage.getItem("jp-theme");
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored || (prefersDark ? "dark" : "light");
    if (initial === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const btn = $("#theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      localStorage.setItem("jp-theme", next);
    });
  }

  function initBlogDropdown() {
    const wrapper = $("#nav-blog-dropdown");
    if (!wrapper) return;
    const trigger = $("#nav-blog-trigger");
    const panel = $("#nav-blog-panel");
    if (!trigger || !panel) return;

    const items = $$("a.nav-dropdown-item, a.nav-dropdown-footer-link", panel);
    let closeTimer = null;
    let openedByHoverAt = 0;

    function isOpen() {
      return wrapper.classList.contains("open");
    }

    function openMenu(byHover = false) {
      clearTimeout(closeTimer);
      if (byHover && !isOpen()) {
        openedByHoverAt = Date.now();
      } else if (!byHover) {
        openedByHoverAt = 0;
      }
      wrapper.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
      panel.hidden = false;
    }

    function closeMenu(returnFocus = false) {
      clearTimeout(closeTimer);
      openedByHoverAt = 0;
      wrapper.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      panel.hidden = true;
      if (returnFocus) trigger.focus();
    }

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      // If mouseenter just opened the menu moments ago, keep it open on click
      if (isOpen() && openedByHoverAt && Date.now() - openedByHoverAt < 350) {
        openedByHoverAt = 0;
        return;
      }
      if (isOpen()) {
        closeMenu(false);
      } else {
        openMenu(false);
      }
    });

    // Pointer hover support on fine-pointer desktop devices
    const finePointer =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)");
    wrapper.addEventListener("mouseenter", () => {
      if (finePointer && finePointer.matches) {
        openMenu(true);
      }
    });
    wrapper.addEventListener("mouseleave", () => {
      if (finePointer && finePointer.matches) {
        closeTimer = setTimeout(() => closeMenu(false), 140);
      }
    });

    // Keyboard navigation
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          openMenu();
          if (items[0]) items[0].focus();
        }
      } else if (e.key === "Escape" && isOpen()) {
        e.preventDefault();
        closeMenu(true);
      }
    });

    panel.addEventListener("keydown", (e) => {
      const currentIdx = items.indexOf(document.activeElement);
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = items[(currentIdx + 1) % items.length];
        if (next) next.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = items[(currentIdx - 1 + items.length) % items.length];
        if (prev) prev.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        if (items[0]) items[0].focus();
      } else if (e.key === "End") {
        e.preventDefault();
        if (items[items.length - 1]) items[items.length - 1].focus();
      }
    });

    // Close when clicking outside or tabbing past wrapper
    document.addEventListener("click", (e) => {
      if (isOpen() && !wrapper.contains(e.target)) {
        closeMenu(false);
      }
    });

    wrapper.addEventListener("focusout", (e) => {
      if (isOpen() && !wrapper.contains(e.relatedTarget)) {
        closeMenu(false);
      }
    });
  }

  function initMobileMenu() {
    const btn = $("#mobile-menu-toggle");
    const nav = $("#mobile-nav");
    if (!btn || !nav) return;

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      nav.hidden = expanded;
    });

    // Mobile Blog accordion
    const blogToggle = $("#mobile-blog-toggle");
    const blogList = $("#mobile-blog-list");
    if (blogToggle && blogList) {
      blogToggle.addEventListener("click", () => {
        const expanded = blogToggle.getAttribute("aria-expanded") === "true";
        blogToggle.setAttribute("aria-expanded", String(!expanded));
        blogList.hidden = expanded;
      });
    }

    $$(".mobile-nav-link, .mobile-nav-sublink", nav).forEach((link) => {
      link.addEventListener("click", () => {
        btn.setAttribute("aria-expanded", "false");
        nav.hidden = true;
      });
    });
  }

  function initYear() {
    const yearEl = $("#current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  window.JPSite = {
    showToast,
    copyText
  };

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initBlogDropdown();
    initMobileMenu();
    initYear();
  });
})();
