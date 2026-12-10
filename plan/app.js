// Arsenal 3D — Phase 1 document: scroll progress, nav state, reveal, layer specimen.
(function () {
  "use strict";

  var progressBar = document.querySelector(".progress i");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".topbar nav a"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progressBar) progressBar.style.width = pct.toFixed(2) + "%";

    var current = null;
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (s.getBoundingClientRect().top <= 140) current = s.id;
    }
    navLinks.forEach(function (a) {
      a.classList.toggle("on", a.getAttribute("href") === "#" + current);
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // layer specimen (design-system demo only — not a 3D model)
  var layerInputs = document.querySelectorAll("[data-layer]");
  layerInputs.forEach(function (input) {
    var target = document.querySelector(input.getAttribute("data-layer"));
    function apply() {
      if (!target) return;
      target.style.opacity = input.checked ? "1" : "0.08";
    }
    input.addEventListener("change", apply);
    apply();
  });
})();
