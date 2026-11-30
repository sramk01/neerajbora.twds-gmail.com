const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", function () {
    backToTop.classList.toggle("show", window.scrollY > 400);
  });
  backToTop.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  const collapse = document.querySelector(".navbar-collapse");
  if (!collapse) return;
  document.querySelectorAll(".navbar-collapse a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 1200 && collapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });
});
