const names = [
  "James",
  "Andrew B.",
  "Harper Lewis",
  "Robert L.",
  "Michael R",
  "William Harris",
  "Daniel Carter",
  "Brian",
  "Mark Brooks",
  "Devid Johnson",
  "Jacob Reed",
];
const states = [
  "California",
  "Washington",
  "Florida",
  "New York",
  "Illinois",
  "Ohio",
  "New York",
  "Austin",
  "Denver, Colorado",
  "Ohio",
  "Pennsylvania",
];
const bottles = ["2 Bottle", "6 Bottle", "3 Bottle"];

function showPurchaseProof() {
  const name = names[Math.floor(Math.random() * names.length)];
  const state = states[Math.floor(Math.random() * states.length)];
  const bottleCount = bottles[Math.floor(Math.random() * bottles.length)];
  const timeAgo = Math.floor(Math.random() * 10) + 1;

  document.getElementById("proof-text").innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
        <img src="assets/images/index-img.webp" 
             alt="Honey Force XL Bottle" 
             style="width: 80px; height: 80px; border-radius: 8px;">
        <div>
            ⭐⭐⭐⭐⭐<br>
            <strong>${name}</strong> from <strong>${state}</strong> purchased 
            <strong>${bottleCount}</strong> of Honey Force XL   
            <br><small>${timeAgo} minutes ago</small>
        </div>
    </div>
`;

  const box = document.getElementById("purchase-proof");

  if (window.innerWidth < 500) {
    box.style.display = "none";
    return;
  }

  box.style.display = "block";
  setTimeout(() => {
    box.style.transform = "translateX(0)";
  }, 100);
  setTimeout(() => {
    box.style.transform = "translateX(-120%)";
  }, 5000);
}

setInterval(showPurchaseProof, 6000);

document
  .querySelectorAll("#mainNav .nav-link, #mainNav .btn, .navbar-brand")
  .forEach(function (link) {
    link.addEventListener("click", function () {
      const navbarMenu = document.getElementById("mainNav");

      if (navbarMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
      }
    });
  });



  document.addEventListener("DOMContentLoaded", function () {
  const backToTop = document.getElementById("backToTop");

  if (!backToTop) return;

  const toggleBackToTop = function () {
    backToTop.classList.toggle("show", window.scrollY > 300);
  };

  window.addEventListener("scroll", toggleBackToTop, { passive: true });

  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  });

  toggleBackToTop();
});

document.getElementById("year").textContent = new Date().getFullYear();

