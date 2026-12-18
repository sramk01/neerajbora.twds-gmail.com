(function () {
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("on", window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var y = document.getElementById("yearNow");
    if (y) y.textContent = new Date().getFullYear();

    var menu = document.getElementById("siteMenu");
    if (!menu || typeof bootstrap === "undefined") return;

    function closeMenu() {
      if (window.innerWidth < 1200 && menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
      }
    }

    // close the mobile menu after picking a page link (not the dropdown toggle)
    menu.querySelectorAll("a:not(.dropdown-toggle)").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    // close the open mobile menu as soon as the page scrolls
    var openedAt = 0;
    menu.addEventListener("shown.bs.collapse", function () { openedAt = window.scrollY; });
    window.addEventListener("scroll", function () {
      if (menu.classList.contains("show") && Math.abs(window.scrollY - openedAt) > 10) closeMenu();
    }, { passive: true });
  });
})();
