const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const navbarCollapse = document.querySelector(".navbar-collapse");
  if (!navbarCollapse) return;

  document.querySelectorAll(".navbar-collapse a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (
        window.innerWidth < 1200 &&
        navbarCollapse.classList.contains("show")
      ) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
