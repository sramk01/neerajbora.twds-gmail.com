(function () {
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 450);
    });
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var y = document.getElementById("yearNow");
    if (y) y.textContent = new Date().getFullYear();

    var nav = document.getElementById("hhNav");
    if (!nav || typeof bootstrap === "undefined") return;
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.innerWidth < 1200 && nav.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(nav).hide();
        }
      });
    });
  });
})();



document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.getElementById("hhNav");
    const toggler = document.querySelector(".navbar-toggler");

    if (!navbar || !toggler) return;

    let lastScrollTop = 0;

    window.addEventListener("scroll", function () {
        if (window.innerWidth < 1200 && navbar.classList.contains("show")) {
            const currentScroll = window.scrollY;

            if (Math.abs(currentScroll - lastScrollTop) > 5) {
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbar, {
                    toggle: false
                });
                bsCollapse.hide();
            }

            lastScrollTop = currentScroll;
        }
    }, { passive: true });
});
