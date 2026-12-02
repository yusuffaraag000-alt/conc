/* Smooth same-site page transitions */
(() => {
  document.body.classList.add("page-enter");
  const internal = (link) => {
    if (!link || !link.href) return false;
    const url = new URL(link.href, window.location.href);
    return (
      url.origin === window.location.origin &&
      !url.hash &&
      !link.hasAttribute("download") &&
      (!link.target || link.target === "_self") &&
      !url.pathname.endsWith(".pdf")
    );
  };
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!internal(link)) return;
    const url = new URL(link.href, window.location.href);
    if (url.pathname === window.location.pathname) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    document.body.classList.remove("page-enter");
    document.body.classList.add("page-leave");
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 190);
  });
})();
