// Animación de entrada de las cajas bento
(function () {
  var tiles = document.querySelectorAll('.tile');
  if (!('IntersectionObserver' in window)) {
    tiles.forEach(function (t) { t.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      t.style.transitionDelay = (n++ * 90) + 'ms';
      t.classList.add('is-visible');
      io.unobserve(t);
      // quitar el retraso para que el hover responda al instante
      setTimeout(function () { t.style.transitionDelay = ''; }, 1200);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  tiles.forEach(function (t) { io.observe(t); });
})();
