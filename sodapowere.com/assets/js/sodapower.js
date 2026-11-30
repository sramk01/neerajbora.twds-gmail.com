document.addEventListener("DOMContentLoaded", function () {
  var year = document.getElementById("spYear");
  if (year) year.textContent = new Date().getFullYear();

  var collapse = document.getElementById("spNav");
  if (!collapse) return;
  collapse.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 1200 && collapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });
});
