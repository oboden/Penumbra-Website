// Fade-up on enter + gentle parallax. Disabled under prefers-reduced-motion.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const els = document.querySelectorAll(".reveal");
if (reduce || !("IntersectionObserver" in window)) {
  els.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -10% 0px" });
  els.forEach((el) => io.observe(el));
  const par = [...document.querySelectorAll("[data-parallax]")];
  if (par.length) {
    let ticking = false;
    const update = () => {
      for (const el of par) {
        const r = el.parentElement.getBoundingClientRect();
        const offset = (r.top + r.height / 2 - innerHeight / 2) * -0.06;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      }
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
}
