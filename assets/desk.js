// Demo: scattered desktop icons that tidy themselves into groups.
(function () {
  var desk = document.querySelector('.desk');
  if (!desk) return;
  var btn = document.querySelector('.desk-toggle');
  var tiles = [].slice.call(desk.querySelectorAll('.tile'));
  // Group origins (left, top in %), matching .panel.p0..p3 in the CSS.
  var origins = [[4, 6], [54, 6], [4, 50], [54, 50]];
  function place(ordered) {
    tiles.forEach(function (t) {
      var g = +t.dataset.g, k = +t.dataset.k;
      if (ordered) {
        t.style.left = (origins[g][0] + 2.5 + k * 13) + '%';
        t.style.top = (origins[g][1] + 12) + '%';
      } else {
        t.style.left = t.dataset.x + '%';
        t.style.top = t.dataset.y + '%';
      }
    });
    desk.classList.toggle('ordered', ordered);
    btn.textContent = ordered ? btn.dataset.messy : btn.dataset.tidy;
    btn.setAttribute('aria-pressed', String(ordered));
  }
  var ordered = false;
  place(false);
  btn.addEventListener('click', function () { ordered = !ordered; place(ordered); });
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { ordered = true; place(true); }
  else setTimeout(function () { ordered = true; place(true); }, 900);
})();
