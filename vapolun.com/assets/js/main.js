(function () {
  var btn = document.getElementById("toTop");
  if (btn) {
    window.addEventListener("scroll", function () {
      btn.classList.toggle("show", window.scrollY > 500);
    });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var y = document.getElementById("yearNow");
  if (y) y.textContent = new Date().getFullYear();

  var menu = document.getElementById("siteMenu");
  if (menu && window.bootstrap) {
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        var oc = bootstrap.Offcanvas.getInstance(menu);
        if (oc) oc.hide();
      });
    });
  }
})();
