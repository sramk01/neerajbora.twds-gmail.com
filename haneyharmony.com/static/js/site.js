document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  var nav = document.getElementById("siteNav");
  function closeMenu() {
    if (nav && window.bootstrap && nav.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false }).hide();
    }
  }

  if (nav) {
    // close the mobile menu after a real link is tapped
    nav.querySelectorAll("a:not(.dropdown-toggle)").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.innerWidth < 1200) closeMenu();
      });
    });

    // close the open mobile menu when the page scrolls
    var lastY = window.scrollY;
    window.addEventListener("scroll", function () {
      if (Math.abs(window.scrollY - lastY) > 10) closeMenu();
      lastY = window.scrollY;
    }, { passive: true });
    nav.addEventListener("shown.bs.collapse", function () { lastY = window.scrollY; });
  }

  // desktop: let the top-level dropdown link open its page
  document.querySelectorAll(".navbar .dropdown-toggle[data-href]").forEach(function (t) {
    t.addEventListener("click", function (e) {
      if (window.innerWidth >= 1200) {
        e.preventDefault();
        window.location.href = t.getAttribute("data-href");
      }
    });
  });

  var toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
