/* SodaHorsePeak - shop-sodahorsepeak.com */

// ---------- back to top ----------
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
  // ---------- current year ----------
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // ---------- close mobile nav after a tap ----------
  const collapse = document.querySelector(".navbar-collapse");
  if (collapse) {
    document.querySelectorAll(".navbar-collapse a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 992 && collapse.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(collapse).hide();
        }
      });
    });
  }

  // ---------- offer countdown ----------
  // Promotional timer. Starts at 14:44 and restarts when it reaches zero.
  const cd = document.getElementById("countdown");
  if (cd) {
    const START = 14 * 60 + 44;
    const KEY = "shp_offer_deadline";
    let deadline = parseInt(sessionStorage.getItem(KEY) || "0", 10);
    if (!deadline || deadline < Date.now()) {
      deadline = Date.now() + START * 1000;
      sessionStorage.setItem(KEY, String(deadline));
    }
    const tick = function () {
      let left = Math.round((deadline - Date.now()) / 1000);
      if (left <= 0) {
        deadline = Date.now() + START * 1000;
        sessionStorage.setItem(KEY, String(deadline));
        left = START;
      }
      const m = Math.floor(left / 60);
      const s = left % 60;
      cd.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    };
    tick();
    setInterval(tick, 1000);
  }

  // ---------- stock counter ----------
  const stock = document.getElementById("stockCount");
  if (stock) {
    let count = parseInt(stock.textContent, 10) || 27;
    setInterval(function () {
      if (count > 11 && Math.random() > 0.65) {
        count -= 1;
        stock.textContent = count;
      }
    }, 20000);
  }
});
