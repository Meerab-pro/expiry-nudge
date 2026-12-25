// Fade sections in gently as they scroll into view.
// Each section starts see-through and slightly lower (see .reveal in styles.css).
// When at least a little of it is on screen, we add "in" and it glides into place, once.
(function () {
  const sections = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    sections.forEach(s => s.classList.add("in")); // old browser: just show everything
    return;
  }
  const watcher = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        watcher.unobserve(e.target);
      }
    }
  }, { threshold: 0.08 });
  sections.forEach(s => watcher.observe(s));
})();
