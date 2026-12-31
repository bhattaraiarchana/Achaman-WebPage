// assets/js/motion.js
// Photo and scroll animation. Loaded after main.js, so the notice, gallery and
// program cards already exist when this runs. Nothing here changes page text.

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

// ---------- HERO SLIDESHOW ----------
function initHeroSlideshow() {
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const button = document.querySelector(".hero-pause");
  if (slides.length < 2 || !button) return;

  let current = 0;
  let paused = REDUCED_MOTION.matches;

  // The other slides are fetched after the page has loaded, to keep it fast.
  const loadImage = (slide) => {
    const img = slide.querySelector("img");
    if (img.dataset.src) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
    return img;
  };

  const showNext = () => {
    if (paused || document.hidden) return;
    const next = (current + 1) % slides.length;
    const img = loadImage(slides[next]);
    if (!img.complete || !img.naturalWidth) return; // not ready: keep this slide
    slides[current].classList.remove("is-active");
    slides[next].classList.add("is-active");
    current = next;
  };

  const syncButton = () => {
    button.setAttribute("aria-label", paused ? "Play photo slideshow" : "Pause photo slideshow");
    button.querySelector("i").className = `fa-solid ${paused ? "fa-play" : "fa-pause"}`;
    document.querySelector(".hero").classList.toggle("is-paused", paused);
  };

  button.addEventListener("click", () => {
    paused = !paused;
    syncButton();
    if (!paused) slides.forEach(loadImage);
  });

  syncButton();
  if (!paused) {
    window.addEventListener("load", () => slides.forEach(loadImage), { once: true });
  }
  window.setInterval(showNext, 6500);
}

// ---------- REVEAL ON SCROLL ----------
const REVEAL_SELECTOR = [
  ".section-header",
  ".photo-feature",
  ".split-text",
  ".card",
  ".theme-item",
  ".trust-card",
  ".service-card",
  ".about-lead-card",
  ".info-card",
  ".team-card",
  ".notice-card",
  ".gallery-card",
  ".program-card",
  ".notice-banner-inner",
  ".cta-inner"
].join(",");

function initReveal() {
  if (REDUCED_MOTION.matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        el.classList.add("is-visible");
        // Clean up afterwards so hover effects use their own timing.
        window.setTimeout(() => {
          el.removeAttribute("data-reveal");
          el.classList.remove("is-visible");
          el.style.removeProperty("--i");
        }, 1900);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    // Only hide what is still below the screen, so nothing visible flickers.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.style.setProperty("--i", Array.from(el.parentElement.children).indexOf(el) % 3);
    el.setAttribute("data-reveal", "");
    observer.observe(el);
  });
}

// ---------- NUMBER COUNT-UP ----------
function initCountUp() {
  if (REDUCED_MOTION.matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      observer.unobserve(el);

      const finalText = el.textContent;
      const parts = finalText.match(/^(\d+)(.*)$/);
      if (!parts) return;

      const target = Number(parts[1]);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1);
        el.textContent = t < 1 ? Math.round(target * (1 - (1 - t) ** 3)) + parts[2] : finalText;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll(".impact-strip strong").forEach((el) => observer.observe(el));
}

// ---------- NAVBAR SHADOW ----------
function initNavbarShadow() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  const update = () => navbar.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", update, { passive: true });
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroSlideshow();
  initReveal();
  initCountUp();
  initNavbarShadow();
});
