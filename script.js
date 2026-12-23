// Progressive enhancement only — the page works fully without JS.
document.documentElement.classList.add("js");

var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Reveal-on-scroll
(function () {
  var items = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach(function (el) { observer.observe(el); });
})();

// Horizontal work-track arrow buttons
(function () {
  var track = document.getElementById("work-track");
  if (!track) return;
  document.querySelectorAll("[data-scroll]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dir = Number(btn.getAttribute("data-scroll")) || 1;
      var card = track.querySelector(".work-card");
      var step = card ? card.offsetWidth + 20 : 440;
      track.scrollBy({ left: dir * step, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  });
})();

// Current year in footer
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
