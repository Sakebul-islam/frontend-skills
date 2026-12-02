/* Documentation page: scrollspy, nav filter, mobile sidebar, current year. No dependencies. */
(function () {
  "use strict";

  const links = Array.from(document.querySelectorAll(".doc-nav a[href^='#']"));
  const targets = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  // Scrollspy: highlight the nav link of the section in view
  const setActive = (id) => {
    links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`));
  };
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
  }

  // Filter the navigation as the visitor types
  const search = document.getElementById("docSearch");
  search?.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    document.querySelectorAll(".doc-nav li").forEach((item) => {
      item.classList.toggle("is-hidden", query !== "" && !item.textContent.toLowerCase().includes(query));
    });
  });

  // Mobile sidebar
  const sidebar = document.getElementById("docSidebar");
  const menuBtn = document.querySelector(".doc-menu-btn");
  const setOpen = (open) => {
    sidebar?.classList.toggle("is-open", open);
    menuBtn?.setAttribute("aria-expanded", String(open));
  };
  menuBtn?.addEventListener("click", () => setOpen(!sidebar.classList.contains("is-open")));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });

  document.querySelectorAll(".current-year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
