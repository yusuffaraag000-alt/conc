/* Shared interactions for the project website. Safe on every page. */
(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [
    ...scope.querySelectorAll(selector),
  ];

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

  const themeToggle = $("#themeToggle");
  themeToggle?.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark");
    themeToggle.textContent = dark ? "☀" : "☾";
    themeToggle.setAttribute("aria-pressed", String(dark));
  });

  const search = $("#siteSearch");
  search?.addEventListener("input", () => {
    const term = search.value.trim().toLocaleLowerCase();
    const targets = $$(
      ".searchable, .gallery-card, .article-card, .video-card, .content-panel, .article-list-card",
    );
    targets.forEach((el) => {
      const match = !term || el.textContent.toLocaleLowerCase().includes(term);
      el.hidden = !match;
    });
  });

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
    if (lightboxImage) lightboxImage.src = "";
  };
  $$(".gallery-image").forEach((button) =>
    button.addEventListener("click", () => {
      const img = $("img", button);
      const src = button.dataset.image || img?.currentSrc || img?.src;
      if (!src || !lightbox || !lightboxImage) return;
      lightboxImage.src = src;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    }),
  );
  $("#lightboxClose")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  const videoModal = $("#videoModal");
  const closeVideo = () => {
    videoModal?.classList.remove("open");
    videoModal?.setAttribute("aria-hidden", "true");
    const frame = $("iframe", videoModal || document);
    if (frame) frame.src = "about:blank";
  };
  $("#videoClose")?.addEventListener("click", closeVideo);
  videoModal?.addEventListener("click", (e) => {
    if (e.target === videoModal) closeVideo();
  });
  $("#videoOpen")?.addEventListener("click", () => {
    if (!videoModal) return;
    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");
    const url = document.body.dataset.videoUrl || "";
    const message = $(".video-message", videoModal);
    if (message && url) {
      const frame = document.createElement("iframe");
      frame.src = url;
      frame.title = "Project video";
      frame.loading = "lazy";
      frame.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.style.cssText =
        "width:min(88vw,1100px);aspect-ratio:16/9;border:0;border-radius:12px";
      message.replaceChildren(frame);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeVideo();
      sidebar?.classList.remove("open");
    }
  });
})();
