(function () {
  "use strict";
  var header = document.querySelector(".header");
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  var toTop = document.querySelector(".to-top");
  var sticky = document.querySelector(".sticky-cta");

  // mobile menu
  var openY = 0;
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("open");
    if (burger) { burger.classList.remove("active"); burger.setAttribute("aria-expanded", "false"); }
  }
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.classList.toggle("active", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      openY = window.pageYOffset;
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !burger.contains(e.target)) closeMenu();
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 991) closeMenu(); });
  }

  // scroll handlers (incl. mandatory close-menu-on-scroll)
  function onScroll() {
    var y = window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 500);
    if (sticky) sticky.classList.toggle("show", y > 600);
    if (nav && nav.classList.contains("open") && Math.abs(y - openY) > 10) closeMenu();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  // close open mobile menu as soon as the user swipes the page
  document.addEventListener("touchmove", function (e) {
    if (nav && nav.classList.contains("open") && !nav.contains(e.target)) closeMenu();
  }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  // faq accordion
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement, ans = item.querySelector(".faq-a"), isOpen = item.classList.contains("open");
      item.parentElement.querySelectorAll(".faq-item.open").forEach(function (o) {
        o.classList.remove("open"); o.querySelector(".faq-a").style.maxHeight = null; o.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) { item.classList.add("open"); ans.style.maxHeight = ans.scrollHeight + "px"; q.setAttribute("aria-expanded", "true"); }
    });
  });

  // reveal on scroll
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add("in"); }); }

  // contact form (front-end only)
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("formMsg");
      msg.style.display = "block";
      form.reset();
    });
  }

  // year
  document.querySelectorAll(".yr").forEach(function (s) { s.textContent = new Date().getFullYear(); });
})();
