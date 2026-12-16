/* Belly Restore Guide - site scripts */
document.addEventListener("DOMContentLoaded", function () {
  var NAV_BP = 1200; // navbar-expand-xl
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

  // mobile menu: close after tapping a link, and close when the page is scrolled
  var collapse = document.getElementById("mainNav");
  var hideMenu = function () {
    if (collapse && collapse.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    }
  };
  if (collapse) {
    collapse.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { if (window.innerWidth < NAV_BP) hideMenu(); });
    });
    var openY = null, pendingClose = false;
    collapse.addEventListener("show.bs.collapse", function () { openY = window.scrollY; pendingClose = false; });
    collapse.addEventListener("shown.bs.collapse", function () {
      if (pendingClose) { pendingClose = false; hideMenu(); } else { openY = window.scrollY; }
    });
    collapse.addEventListener("hidden.bs.collapse", function () { openY = null; pendingClose = false; });
    var closeNow = function () {
      openY = null;
      if (collapse.classList.contains("collapsing")) pendingClose = true; // still opening: close when done
      else hideMenu();
    };
    window.addEventListener("scroll", function () {
      if (openY === null || window.innerWidth >= NAV_BP) return;
      if (Math.abs(window.scrollY - openY) > 15) closeNow();
    }, { passive: true });
    // a swipe on the page (outside the menu) also closes it, even if the page cannot scroll further
    document.addEventListener("touchmove", function (e) {
      if (openY !== null && window.innerWidth < NAV_BP && !collapse.contains(e.target)) closeNow();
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

  // count-up stats
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        var el = en.target, end = parseInt(el.getAttribute("data-count"), 10), suf = el.getAttribute("data-suffix") || "";
        var t0 = null;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1400, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  }

  // ingredient filter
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

  // FAQ search
  var fs = document.getElementById("faqSearch");
  if (fs) {
    var empty = document.getElementById("faqEmpty");
    fs.addEventListener("input", function () {
      var q = fs.value.trim().toLowerCase(), shown = 0;
      document.querySelectorAll("#faqAll .accordion-item").forEach(function (it) {
        var hit = !q || it.textContent.toLowerCase().indexOf(q) > -1;
        it.style.display = hit ? "" : "none";
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  // dosing helpers: 1 scoop under 50 lb, 2 scoops over 50 lb, 30 scoops per jar
  var scoopsFor = function (lb) { return lb > 50 ? 2 : 1; };

  // dose calculator (how-to-use page)
  var dw = document.getElementById("doseWeight");
  if (dw) {
    var dv = document.getElementById("doseVal"), dout = document.getElementById("doseOut");
    var runDose = function () {
      var lb = parseInt(dw.value, 10), s = scoopsFor(lb), days = Math.round(30 / s);
      dv.textContent = lb;
      dout.innerHTML = '<div class="dose-scoops">' + new Array(s + 1).join('<i class="fa-solid fa-spoon"></i>') + "</div>" +
        "Give <strong>" + s + " scoop" + (s > 1 ? "s" : "") + " a day</strong>. One jar lasts about <strong>" + days + " days</strong>, so the recommended 12 weeks needs about <strong>" + Math.ceil(84 * s / 30) + " jars</strong>.";
    };
    dw.addEventListener("input", runDose);
    runDose();
  }

  // supply planner (pricing page)
  var pw = document.getElementById("plWeight"), pk = document.getElementById("plWeeks");
  if (pw && pk) {
    var pout = document.getElementById("plOut");
    var runPlan = function () {
      var lb = parseInt(pw.value, 10);
      if (!lb || lb < 1) { pout.textContent = "Enter your dog's weight in pounds."; return; }
      var s = scoopsFor(lb), weeks = parseInt(pk.value, 10), jars = Math.ceil(weeks * 7 * s / 30);
      var tip;
      if (jars <= 1) tip = "The <strong>1-jar</strong> package ($59) covers it.";
      else if (jars === 2) tip = "The <strong>2-jar</strong> package ($108, free shipping) covers it.";
      else if (jars === 3) tip = "The <strong>3-jar</strong> package ($147, $49/jar, free shipping) covers it.";
      else {
        var threes = Math.floor(jars / 3), rest = jars % 3;
        tip = "Best value: <strong>" + threes + " &times; 3-jar package" + (threes > 1 ? "s" : "") + "</strong>" +
          (rest === 1 ? " + 1 jar" : rest === 2 ? " + a 2-jar package" : "") + ".";
      }
      pout.innerHTML = "A <strong>" + lb + " lb</strong> dog takes <strong>" + s + " scoop" + (s > 1 ? "s" : "") + "/day</strong>. For " + weeks + " weeks you need about <strong>" + jars + " jar" + (jars > 1 ? "s" : "") + "</strong>. " + tip;
    };
    pw.addEventListener("input", runPlan);
    pk.addEventListener("change", runPlan);
    runPlan();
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
  var cds = document.querySelectorAll(".js-countdown");
  if (cds.length) {
    var START = 15 * 60, KEY = "br_deadline", dl = 0;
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
    if (bar && !localStorage.getItem("br_cookie_ok")) bar.classList.add("show");
    if (ok) ok.addEventListener("click", function () { localStorage.setItem("br_cookie_ok", "1"); bar.classList.remove("show"); });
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
