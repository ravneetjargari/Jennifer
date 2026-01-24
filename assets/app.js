// ===========================
// Minimal JS (menu + testimonial paging)
// Clean + robust
// ===========================

(() => {
  // ---- Mobile drawer ----
  const drawer = document.querySelector(".drawer");
  const panel = document.querySelector(".drawer-panel");
  const openBtn = document.querySelector("[data-open-drawer]");
  const closeBtn = document.querySelector("[data-close-drawer]");

  if (!drawer || !openBtn || !closeBtn) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle("open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";

    // small accessibility polish
    drawer.setAttribute("aria-hidden", String(!isOpen));
    openBtn.setAttribute("aria-expanded", String(isOpen));
  };

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);

  // Click outside panel closes (overlay click)
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });

  // Close on Esc
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  // Close when clicking any link inside drawer
  panel?.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link) closeDrawer();
  });

  // ---- Testimonials paging ----
  const pages = Array.from(document.querySelectorAll("[data-testimonial-page]"));
  const dots = Array.from(document.querySelectorAll("[data-dot]"));

  if (!pages.length || !dots.length) return;

  const setPage = (index) => {
    pages.forEach((el, i) => (el.style.display = i === index ? "grid" : "none"));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  };

  // If only 1 page, hide dots entirely
  if (pages.length <= 1) {
    dots.forEach((d) => (d.style.display = "none"));
    pages.forEach((p) => (p.style.display = "grid"));
    return;
  }

  dots.forEach((d, i) => d.addEventListener("click", () => setPage(i)));
  setPage(0);
})();
