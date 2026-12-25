// Smooth page animations (skipped if the visitor turns motion off)
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Cards, numbers and questions appear one after another
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  }));
  document.querySelectorAll(".cards article, .stats>div, details").forEach(el => {
    el.style.transitionDelay = [...el.parentNode.children].indexOf(el) % 4 * 0.1 + "s";
    el.classList.add("reveal");
    io.observe(el);
  });

  // Numbers count up
  document.querySelectorAll(".stats b").forEach(b => {
    const end = b.textContent;
    if (!/^\d+$/.test(end)) return;
    const once = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      once.disconnect();
      const t0 = performance.now();
      const tick = t => {
        const p = Math.min(1, (t - t0) / 1200);
        b.textContent = Math.max(0, Math.round(end * p));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    once.observe(b);
  });

  // Header hides on the way down; floating photos drift
  let last = scrollY, waiting = false;
  addEventListener("scroll", () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      const head = document.querySelector("header");
      head.classList.toggle("away", scrollY > last && scrollY > 300 && !head.classList.contains("open"));
      document.querySelectorAll(".about img").forEach((img, i) => {
        const r = img.parentNode.getBoundingClientRect();
        img.style.translate = `0 ${r.top * (i % 2 ? 0.08 : -0.06)}px`;
      });
      last = scrollY;
      waiting = false;
    });
  }, { passive: true });

})();
