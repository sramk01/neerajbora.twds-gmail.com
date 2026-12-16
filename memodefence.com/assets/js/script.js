const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const currentYear = document.getElementById("currentYear");
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  const navbarCollapse = document.querySelector(".navbar-collapse");
  if (!navbarCollapse) return;

  document.querySelectorAll(".navbar-collapse a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 1200 && navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    });
  });
});


document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.getElementById("mainNavbar");

    window.addEventListener("scroll", function () {
        if (window.innerWidth < 1200 && navbar.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbar);
            bsCollapse.hide();
        }
    });
});
