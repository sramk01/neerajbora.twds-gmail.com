(function () {
  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');
  if (btn && menu) {
    var set = function (open) {
      menu.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      btn.textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { set(!menu.classList.contains('is-open')); });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
  }
  var acc = document.querySelectorAll('.acc details');
  acc.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) acc.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
