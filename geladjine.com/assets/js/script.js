(function () {
  var toggle = document.getElementById('navToggle');
  var navEl = document.getElementById('siteNav');
  if (toggle && navEl) {
    toggle.addEventListener('click', function () {
      var open = navEl.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
  var year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();
})();
