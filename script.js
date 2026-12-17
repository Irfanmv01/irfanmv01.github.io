// 1. Fade the background photo as the page scrolls
const root = document.documentElement;

function updateFade() {
  // 0 at the top, reaches 0.85 after scrolling one screen height
  const progress = Math.min(window.scrollY / window.innerHeight, 1);
  root.style.setProperty("--fade", (progress * 0.85).toFixed(3));
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateFade();
      ticking = false;
    });
    ticking = true;
  }
});
updateFade();

// 2. Reveal elements when they scroll into view
const targets = document.querySelectorAll(
  "main h2, .skills > div, .project, .timeline li, #contact p, .links"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(i % 3) * 0.08}s`; // small stagger
    observer.observe(el);
  });
}
