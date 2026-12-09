(function () {
  var mast = document.getElementById('masthead');
  var btn = document.getElementById('menuBtn');
  var panel = document.getElementById('menuPanel');
  var bar = document.getElementById('orderBar');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (mast) mast.classList.toggle('is-solid', y > 30);
    if (bar) bar.classList.toggle('is-shown', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (btn && panel) {
    btn.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      mast.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
