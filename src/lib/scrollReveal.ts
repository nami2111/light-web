const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

export function initScrollReveal(): void {
  document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => observer.observe(el));
}

export function observeNavbarScroll(nav: HTMLElement): void {
  const navObserver = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle("glass-scrolled", !entry.isIntersecting);
    },
    { rootMargin: "-80px 0px 0px 0px" },
  );
  const sentinel = document.createElement("div");
  sentinel.style.position = "absolute";
  sentinel.style.top = "80px";
  sentinel.style.height = "1px";
  sentinel.style.width = "1px";
  sentinel.style.opacity = "0";
  sentinel.style.pointerEvents = "none";
  document.body.prepend(sentinel);
  navObserver.observe(sentinel);
}
