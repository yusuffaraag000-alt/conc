/* ============================================================
   التفاعلات المشتركة لموقع المشروع — آمنة في كل الصفحات
   ============================================================ */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  /* ---------- الشريط الجانبي ---------- */
  const sidebar = $("#sidebar");
  const menuToggle = $("#menuToggle");

  menuToggle?.addEventListener("click", () => {
    const opened = sidebar?.classList.toggle("open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(opened));
  });

  $$(".nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      sidebar?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }),
  );
  /* أضيفي هذا داخل script.js بعد تعريف menuToggle */
function syncMenuVisibility() {
  if (!menuToggle) return;
  const sidebarHidden = getComputedStyle(sidebar).transform !== "none";
  menuToggle.style.display = sidebarHidden ? "block" : "none";
}
window.addEventListener("resize", syncMenuVisibility);
syncMenuVisibility();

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
    sidebar?.classList.remove("open");
  });

  /* ---------- انتقال الصفحات ---------- */
  if (document.body) document.body.classList.add("page-enter");
})();