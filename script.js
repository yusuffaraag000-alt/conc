/* ============================================================
   التفاعلات المشتركة لموقع المشروع — آمنة في كل الصفحات
   ============================================================ */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  /* ---------- القائمة الجانبية للموبايل والتابلت ---------- */
  const sidebar = $("#sidebar");
  const menuToggle = $("#menuToggle");
  const mobileMenu = window.matchMedia("(max-width: 1100px)");

  let menuBackdrop = $(".menu-backdrop");
  if (!menuBackdrop) {
    menuBackdrop = document.createElement("div");
    menuBackdrop.className = "menu-backdrop";
    menuBackdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(menuBackdrop);
  }

  const closeMenu = () => {
    sidebar?.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    if (!mobileMenu.matches || !sidebar) return;
    sidebar.classList.add("open");
    document.body.classList.add("menu-open");
    menuToggle?.setAttribute("aria-expanded", "true");
  };

  menuToggle?.setAttribute("aria-controls", "sidebar");
  menuToggle?.setAttribute("aria-expanded", "false");

  menuToggle?.addEventListener("click", () => {
    if (sidebar?.classList.contains("open")) closeMenu();
    else openMenu();
  });

  menuBackdrop.addEventListener("click", closeMenu);

  $$(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const handleMenuBreakpoint = () => {
    if (!mobileMenu.matches) closeMenu();
  };

  if (mobileMenu.addEventListener) {
    mobileMenu.addEventListener("change", handleMenuBreakpoint);
  } else {
    window.addEventListener("resize", handleMenuBreakpoint);
  }

  /* ---------- تبديل المظهر ---------- */
  const themeToggle = $("#themeToggle");
  const STORAGE_KEY = "project-theme";

  const applyTheme = (dark) => {
    document.body.classList.toggle("dark", dark);
    if (themeToggle) themeToggle.textContent = dark ? "☀" : "☾";
  };

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark") applyTheme(true);
  } catch (_) {}

  themeToggle?.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark");
    themeToggle.textContent = dark ? "☀" : "☾";
    try {
      localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
    } catch (_) {}
  });

  /* ---------- البحث الفوري ---------- */
  const searchInput = $("#siteSearch");
  searchInput?.addEventListener("input", (e) => {
    const q = (e.target.value || "").toLowerCase().trim();
    $$(".content-panel,.article-list-card,.video-card,.panel").forEach((el) => {
      const match = !q || el.innerText.toLowerCase().includes(q);
      el.style.outline = q && match ? "2px solid #2d6fb5" : "";
    });
  });

  /* ---------- الصندوق المضيء للصور ---------- */
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxClose = $("#lightboxClose");

  $$(".gallery-image").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.image;
      if (!src || !lightbox || !lightboxImage) return;
      lightboxImage.src = src;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightboxClose?.addEventListener("click", () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }
  });

  /* ---------- نافذة الفيديو ---------- */
  const videoModal = $("#videoModal");
  const videoOpen = $("#videoOpen");
  const videoClose = $("#videoClose");

  videoOpen?.addEventListener("click", () => {
    videoModal?.classList.add("open");
    videoModal?.setAttribute("aria-hidden", "false");
  });

  videoClose?.addEventListener("click", () => {
    videoModal?.classList.remove("open");
    videoModal?.setAttribute("aria-hidden", "true");
  });

  videoModal?.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      videoModal.classList.remove("open");
      videoModal.setAttribute("aria-hidden", "true");
    }
  });

  /* ---------- إغلاق بمفتاح Escape ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    lightbox?.classList.remove("open");
    videoModal?.classList.remove("open");
    closeMenu();
  });

  /* ---------- انتقال الصفحات ---------- */
  if (document.body) document.body.classList.add("page-enter");
})();