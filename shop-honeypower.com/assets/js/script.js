/* HoneyPower - shop-honeypower.com */
document.addEventListener("DOMContentLoaded", function () {
  var year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // header shadow, sticky buy bar, back to top, reading progress
  var header = document.getElementById("siteHeader");
  var sticky = document.getElementById("stickyBuy");
  var top = document.getElementById("backToTop");
  var progress = document.getElementById("readProgress");
  var onScroll = function () {
    var y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 10);
    if (sticky) sticky.classList.toggle("show", y > 600);
    if (top) top.classList.toggle("show", y > 500);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (top) top.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  // close mobile menu after tapping a link
  var collapse = document.getElementById("mainNav");
  if (collapse) {
    collapse.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.innerWidth < 992 && collapse.classList.contains("show") && window.bootstrap) {
          bootstrap.Collapse.getOrCreateInstance(collapse).hide();
        }
      });
    });
  }

  // close mobile menu when the page is scrolled
  if (collapse) {
    var openY = null;
    collapse.addEventListener("shown.bs.collapse", function () { openY = window.scrollY; });
    collapse.addEventListener("hidden.bs.collapse", function () { openY = null; });
    window.addEventListener("scroll", function () {
      if (openY !== null && Math.abs(window.scrollY - openY) > 30 && collapse.classList.contains("show") && window.bootstrap) {
        openY = null;
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    }, { passive: true });
  }

  // scroll reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // ingredient filter (ingredients page)
  var filters = document.querySelectorAll("[data-filter]");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-group]").forEach(function (card) {
        card.style.display = f === "all" || card.getAttribute("data-group") === f ? "" : "none";
      });
    });
  });

  // supply calculator (pricing pages)
  var calc = document.getElementById("supplyCalc");
  if (calc) {
    var out = document.getElementById("supplyOut");
    var run = function () {
      var days = parseInt(calc.value, 10);
      var map = { 30: ["1 bottle", "$89 + shipping"], 90: ["3 bottles", "$177 ($59/bottle) + shipping"], 180: ["6 bottles", "$294 ($49/bottle), free US shipping + 3 bonuses"] };
      var r = map[days];
      out.innerHTML = "For <strong>" + days + " days</strong> you need <strong>" + r[0] + "</strong>: " + r[1] + ".";
    };
    calc.addEventListener("change", run);
    run();
  }

  // contact form: opens the visitor's email app (static site, no server)
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
      var to = form.getAttribute("data-to");
      var subject = encodeURIComponent("[" + form.topic.value + "] message from " + form.name.value);
      var body = encodeURIComponent(form.message.value + "\n\n" + form.name.value + " <" + form.email.value + ">");
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
      document.getElementById("formNote").textContent = "Your email app should open with the message ready to send.";
    });
  }

  // promotional countdown (restarts each session)
  var cd = document.getElementById("countdown");
  if (cd) {
    var START = 15 * 60, KEY = "hp_deadline";
    var dl = parseInt(sessionStorage.getItem(KEY) || "0", 10);
    if (!dl || dl < Date.now()) { dl = Date.now() + START * 1000; sessionStorage.setItem(KEY, String(dl)); }
    var tick = function () {
      var left = Math.round((dl - Date.now()) / 1000);
      if (left <= 0) { dl = Date.now() + START * 1000; sessionStorage.setItem(KEY, String(dl)); left = START; }
      cd.textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    };
    tick(); setInterval(tick, 1000);
  }

  // cookie notice
  var bar = document.getElementById("cookieBar");
  var ok = document.getElementById("cookieOk");
  try {
    if (bar && !localStorage.getItem("hp_cookie_ok")) bar.classList.add("show");
    if (ok) ok.addEventListener("click", function () { localStorage.setItem("hp_cookie_ok", "1"); bar.classList.remove("show"); });
  } catch (err) { /* storage blocked */ }
});
