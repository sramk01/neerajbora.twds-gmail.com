/* Vigor Titan - site scripts */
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

  // mobile menu: close after tapping a link, and close automatically when the page is scrolled
  var collapse = document.getElementById("mainNav");
  var BP = 1200;
  var hideMenu = function () {
    if (collapse && collapse.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(collapse, { toggle: false }).hide();
    }
  };
  if (collapse) {
    collapse.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { if (window.innerWidth < BP) hideMenu(); });
    });
    var openY = null, pendingClose = false;
    collapse.addEventListener("show.bs.collapse", function () { openY = window.scrollY; pendingClose = false; });
    collapse.addEventListener("shown.bs.collapse", function () {
      if (pendingClose) { pendingClose = false; hideMenu(); } else { openY = window.scrollY; }
    });
    collapse.addEventListener("hidden.bs.collapse", function () { openY = null; pendingClose = false; });
    var closeNow = function () {
      openY = null;
      if (collapse.classList.contains("collapsing")) pendingClose = true; else hideMenu();
    };
    window.addEventListener("scroll", function () {
      if (openY === null || window.innerWidth >= BP) return;
      if (Math.abs(window.scrollY - openY) > 30) closeNow();
    }, { passive: true });
    // a swipe on the page outside the menu also closes it (even when the page cannot scroll further)
    document.addEventListener("touchmove", function (e) {
      if (openY !== null && window.innerWidth < BP && !collapse.contains(e.target)) closeNow();
    }, { passive: true });
    // tap outside the open menu closes it
    document.addEventListener("click", function (e) {
      if (openY !== null && window.innerWidth < BP && !collapse.contains(e.target) && !e.target.closest(".navbar-toggler")) closeNow();
    });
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

  // count-up stats
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        var el = en.target, end = parseInt(el.getAttribute("data-count"), 10), suf = el.getAttribute("data-suffix") || "", pre = el.getAttribute("data-prefix") || "";
        var t0 = null;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1400, 1);
          el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  }

  // generic filter (ingredients / reviews)
  document.querySelectorAll(".filter-bar").forEach(function (bar) {
    var scope = document.querySelector(bar.getAttribute("data-scope"));
    var btns = bar.querySelectorAll("[data-filter]");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
        var f = btn.getAttribute("data-filter");
        if (scope) scope.querySelectorAll("[data-group]").forEach(function (card) {
          card.style.display = f === "all" || card.getAttribute("data-group") === f ? "" : "none";
        });
      });
    });
  });

  // FAQ search
  var fs = document.getElementById("faqSearch");
  if (fs) {
    var empty = document.getElementById("faqEmpty");
    fs.addEventListener("input", function () {
      var q = fs.value.trim().toLowerCase(), shown = 0;
      document.querySelectorAll("#faqAll .accordion-item").forEach(function (it) {
        var ok = !q || it.textContent.toLowerCase().indexOf(q) > -1;
        it.style.display = ok ? "" : "none"; if (ok) shown++;
      });
      if (empty) empty.style.display = shown ? "none" : "block";
    });
  }

  // supply planner (pricing page)
  var calc = document.getElementById("supplyCalc");
  if (calc) {
    var out = document.getElementById("supplyOut");
    var map = {
      60: ["2 bottles", "$158 total ($79/bottle) + shipping"],
      90: ["3 bottles", "$207 total ($69/bottle), FREE US shipping, save $330"],
      180: ["6 bottles", "$294 total ($49/bottle), FREE US shipping, save $780 (best value)"]
    };
    var run = function () {
      var days = parseInt(calc.value, 10), r = map[days];
      out.innerHTML = "For <strong>" + days + " days</strong> of daily use you need <strong>" + r[0] + "</strong>: " + r[1] + ".";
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

  // newsletter-style tips form (no server): thank-you message only
  document.querySelectorAll(".js-tips").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add("was-validated"); return; }
      var n = f.querySelector(".tips-note"); if (n) n.textContent = "Thanks! Check out our latest articles on the blog.";
      f.reset();
    });
  });

  // promotional countdown (restarts each session)
  var cds = document.querySelectorAll(".js-countdown");
  if (cds.length) {
    var START = 15 * 60, KEY = "vt_deadline", dl = 0;
    try { dl = parseInt(sessionStorage.getItem(KEY) || "0", 10); } catch (err) { dl = 0; }
    var save = function () { try { sessionStorage.setItem(KEY, String(dl)); } catch (err) { /* blocked */ } };
    if (!dl || dl < Date.now()) { dl = Date.now() + START * 1000; save(); }
    var tick = function () {
      var left = Math.round((dl - Date.now()) / 1000);
      if (left <= 0) { dl = Date.now() + START * 1000; save(); left = START; }
      var txt = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
      cds.forEach(function (c) { c.textContent = txt; });
    };
    tick(); setInterval(tick, 1000);
  }

  // cookie notice
  var bar = document.getElementById("cookieBar");
  var ok = document.getElementById("cookieOk");
  try {
    if (bar && !localStorage.getItem("vt_cookie_ok")) setTimeout(function () { bar.classList.add("show"); }, 1200);
    if (ok) ok.addEventListener("click", function () { localStorage.setItem("vt_cookie_ok", "1"); bar.classList.remove("show"); });
  } catch (err) { /* storage blocked */ }
});

/* == mobile menu: auto-close on scroll (all templates) == */
(function(){
  if(window.__menuScrollClose)return;window.__menuScrollClose=1;
  var startY=null;
  function y(){var se=document.scrollingElement||document.documentElement;return Math.max(window.pageYOffset||0,se.scrollTop||0,document.body?document.body.scrollTop:0);}
  function openMenus(){
    var hdr=document.querySelector('header')||document.body;
    var list=[];
    hdr.querySelectorAll('.navbar-collapse.show,.collapse.show').forEach(function(el){list.push({t:'bs',el:el});});
    hdr.querySelectorAll('button[aria-expanded="true"],[data-bs-toggle="collapse"][aria-expanded="true"]').forEach(function(b){list.push({t:'btn',el:b});});
    hdr.querySelectorAll('nav.open,#nav.open,#menu.open,.nav.open,.menu.open,.nav-links.open,.mobile-nav.open,.is-open').forEach(function(el){list.push({t:'cls',el:el});});
    return list;
  }
  function closeAll(){
    var done=false;
    openMenus().forEach(function(m){
      if(m.t==='bs'){if(window.bootstrap&&bootstrap.Collapse){bootstrap.Collapse.getOrCreateInstance(m.el,{toggle:false}).hide();}else{m.el.classList.remove('show');}done=true;}
      else if(m.t==='btn'&&!done){m.el.click();done=true;}
    });
    openMenus().forEach(function(m){
      if(m.t==='cls'){m.el.classList.remove('open','is-open');}
      if(m.t==='btn'){m.el.setAttribute('aria-expanded','false');}
    });
    document.body.classList.remove('nav-open','menu-open','no-scroll');
    startY=null;
  }
  function onScroll(){
    if(window.innerWidth>991)return;
    if(!openMenus().length){startY=null;return;}
    var cy=y();if(startY===null){startY=cy;return;}
    if(Math.abs(cy-startY)>30)closeAll();
  }
  document.addEventListener('click',function(){setTimeout(function(){startY=openMenus().length?y():null;},0);},true);
  window.addEventListener('scroll',onScroll,{passive:true});
  document.addEventListener('scroll',onScroll,{passive:true,capture:true});
  document.addEventListener('touchmove',function(e){
    if(window.innerWidth>991||!openMenus().length)return;
    var h=document.querySelector('header');if(h&&h.contains(e.target))return;
    closeAll();
  },{passive:true});
})();
