/* Piercing Akademie – Ohr, an das sich beim Scrollen die Piercings setzen (Abschnitt #ohr auf der Startseite). */
(function () {
  var sek = document.getElementById("ohr");
  if (!sek) return;
  var svg = sek.querySelector("svg"), punkte = sek.querySelectorAll(".ohr-liste li");
  var ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function an(li) {
    li.classList.add("aktiv");
    var g = sek.querySelector('.stueck[data-stueck="' + li.getAttribute("data-stueck") + '"]');
    if (g) g.classList.add("an");
  }
  if (ruhig || !("IntersectionObserver" in window)) { punkte.forEach(an); return; }
  // Umriss zeichnet sich, sobald der Abschnitt ins Bild kommt
  sek.querySelectorAll(".ohr-form, .ohr-linie").forEach(function (p) { p.setAttribute("pathLength", "1"); });
  svg.classList.add("zeichnen");
  new IntersectionObserver(function (e, o) {
    if (e[0].isIntersecting) { svg.classList.add("gezeichnet"); o.disconnect(); }
  }, { threshold: 0.25 }).observe(svg);
  // Jedes Piercing setzt sich ans Ohr, wenn sein Text in die Bildmitte scrollt
  var io = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) { if (e.isIntersecting) { an(e.target); io.unobserve(e.target); } });
  }, { rootMargin: "-30% 0px -45% 0px" });
  punkte.forEach(function (li) { io.observe(li); });
  // Wer am Abschnitt vorbeiscrollt, sieht am Ende alle Piercings
  var ende = document.createElement("div"); ende.setAttribute("aria-hidden", "true");
  sek.querySelector(".ohr-text").appendChild(ende);
  new IntersectionObserver(function (e, o) {
    if (e[0].isIntersecting || e[0].boundingClientRect.top < 0) { punkte.forEach(an); o.disconnect(); }
  }).observe(ende);
})();
