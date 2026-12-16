/* Water Freedom System - wateirfreedomsystem.com - site scripts */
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
    if (sticky) sticky.classList.toggle("show", y > 650);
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
    collapse.querySelectorAll("a:not(.dropdown-toggle)").forEach(function (a) {
      a.addEventListener("click", function () { if (window.innerWidth < 992) hideMenu(); });
    });
    var openY = null, pendingClose = false;
    collapse.addEventListener("show.bs.collapse", function () { openY = window.scrollY; pendingClose = false; });
    collapse.addEventListener("shown.bs.collapse", function () {
      if (pendingClose) { pendingClose = false; hideMenu(); } else { openY = window.scrollY; }
    });
    collapse.addEventListener("hidden.bs.collapse", function () { openY = null; pendingClose = false; });
    var closeOnScroll = function () {
      if (openY === null || window.innerWidth >= 992) return;
      if (Math.abs(window.scrollY - openY) > 30) {
        openY = null;
        if (collapse.classList.contains("collapsing")) pendingClose = true;
        else hideMenu();
      }
    };
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    document.addEventListener("touchmove", function (e) {
      if (openY !== null && window.innerWidth < 992 && !collapse.contains(e.target)) {
        openY = null;
        if (collapse.classList.contains("collapsing")) pendingClose = true; else hideMenu();
      }
    }, { passive: true });
  }

  // scroll reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // count-up numbers
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        var el = en.target, end = parseFloat(el.getAttribute("data-count")), dec = parseInt(el.getAttribute("data-dec") || "0", 10);
        var suf = el.getAttribute("data-suffix") || "", pre = el.getAttribute("data-prefix") || "", t0 = null;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1400, 1);
          el.textContent = pre + (end * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  }

  // ---------- physics helpers (Magnus formula, Alduchov & Eskridge constants) ----------
  var es = function (t) { return 6.1094 * Math.exp(17.625 * t / (t + 243.04)); };            // hPa
  var absHum = function (t, rh) { return 216.7 * (rh / 100) * es(t) / (t + 273.15); };      // g/m3
  var dewPoint = function (t, rh) {
    var g = Math.log(Math.max(rh, 0.1) / 100) + 17.625 * t / (243.04 + t);
    return 243.04 * g / (17.625 - g);
  };
  var fmt = function (n, d) { return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); };

  // ---------- water-from-air estimator ----------
  var awg = document.getElementById("awgCalc");
  if (awg) {
    var unit = "F";
    var unitBtns = awg.querySelectorAll("[data-unit]");
    var tIn = awg.querySelector("#awgTemp"), rhIn = awg.querySelector("#awgRh"), cfIn = awg.querySelector("#awgCfm");
    var coilIn = awg.querySelector("#awgCoil"), effIn = awg.querySelector("#awgEff"), hrsIn = awg.querySelector("#awgHours");
    var toC = function (v) { return unit === "F" ? (v - 32) * 5 / 9 : v; };
    var fromC = function (c) { return unit === "F" ? c * 9 / 5 + 32 : c; };
    unitBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var nu = b.getAttribute("data-unit");
        if (nu === unit) return;
        var tc = toC(parseFloat(tIn.value)), cc = toC(parseFloat(coilIn.value));
        unit = nu;
        tIn.value = Math.round(fromC(tc)); coilIn.value = Math.round(fromC(cc));
        unitBtns.forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        awg.querySelectorAll(".u").forEach(function (s) { s.textContent = "°" + unit; });
        runA();
      });
    });
    var runA = function () {
      var t = toC(parseFloat(tIn.value)), rh = Math.min(100, Math.max(1, parseFloat(rhIn.value) || 0));
      var cfm = Math.max(0, parseFloat(cfIn.value) || 0), coil = toC(parseFloat(coilIn.value));
      var eff = parseFloat(effIn.value) / 100, hrs = Math.max(0, Math.min(24, parseFloat(hrsIn.value) || 0));
      document.getElementById("awgRhV").textContent = rh + "%";
      document.getElementById("awgEffV").textContent = Math.round(eff * 100) + "%";
      if (isNaN(t) || isNaN(coil)) return;
      var td = dewPoint(t, rh), ah = absHum(t, rh);
      var ahCoil = absHum(coil, 100);
      var perM3 = Math.max(0, ah - ahCoil);                  // g of water per m3 that can condense
      var m3h = cfm * 1.699;                                   // CFM -> m3/h
      var litres = perM3 * m3h * hrs * eff / 1000;
      document.getElementById("awgDew").textContent = fmt(fromC(td), 1) + "°" + unit;
      document.getElementById("awgAh").textContent = fmt(ah, 1) + " g/m³";
      document.getElementById("awgL").textContent = fmt(litres, 1) + " L";
      document.getElementById("awgG").textContent = fmt(litres / 3.785, 2) + " gal";
      document.getElementById("awgHeat").textContent = fmt(litres * 0.68, 1) + " kWh";
      var msg = document.getElementById("awgMsg");
      if (coil >= td) {
        msg.innerHTML = "<b>No condensation expected:</b> the cold surface (" + fmt(fromC(coil), 1) + "°" + unit + ") is not below the dew point (" + fmt(fromC(td), 1) + "°" + unit + "). Lower the surface temperature or look at more humid conditions.";
      } else if (coil <= 0) {
        msg.innerHTML = "<b>Frost risk:</b> a surface at or below freezing will ice up instead of dripping. Real systems defrost periodically, which lowers output.";
      } else if (rh < 30) {
        msg.innerHTML = "<b>Dry air:</b> at under 30% relative humidity, most condensation-based generators struggle. Expect very low output.";
      } else if (rh >= 60 && t >= 20) {
        msg.innerHTML = "<b>Favorable conditions:</b> warm, humid air holds plenty of moisture. These are the conditions where atmospheric water generation works best.";
      } else {
        msg.innerHTML = "<b>Moderate conditions:</b> some water can condense, but output is sensitive to humidity, airflow and how cold the surface stays.";
      }
    };
    awg.addEventListener("input", runA);
    awg.addEventListener("change", runA);
    runA();
  }

  // ---------- emergency water needs ----------
  var wn = document.getElementById("needCalc");
  if (wn) {
    var runN = function () {
      var p = Math.max(0, parseInt(wn.querySelector("#ncPeople").value, 10) || 0);
      var pets = Math.max(0, parseInt(wn.querySelector("#ncPets").value, 10) || 0);
      var d = Math.max(1, parseInt(wn.querySelector("#ncDays").value, 10) || 3);
      var hot = wn.querySelector("#ncHot").checked ? 2 : 1;
      var gal = (p * hot + pets * 0.25) * d;
      document.getElementById("ncGal").textContent = fmt(gal, 1) + " gal";
      document.getElementById("ncL").textContent = fmt(gal * 3.785, 0) + " L";
      document.getElementById("ncJugs").textContent = Math.ceil(gal);
      document.getElementById("ncCases").textContent = Math.ceil(gal * 3.785 / (24 * 0.5));
    };
    wn.addEventListener("input", runN); wn.addEventListener("change", runN); runN();
  }

  // ---------- dew point quick tool ----------
  var dp = document.getElementById("dpCalc");
  if (dp) {
    var runD = function () {
      var f = parseFloat(dp.querySelector("#dpTemp").value), rh = parseFloat(dp.querySelector("#dpRh").value);
      document.getElementById("dpRhV").textContent = rh + "%";
      if (isNaN(f)) return;
      var c = (f - 32) * 5 / 9, td = dewPoint(c, rh);
      document.getElementById("dpOut").textContent = fmt(td * 9 / 5 + 32, 1) + "°F / " + fmt(td, 1) + "°C";
      document.getElementById("dpAh").textContent = fmt(absHum(c, rh), 1) + " g/m³";
    };
    dp.addEventListener("input", runD); runD();
  }

  // ---------- climate suitability quiz ----------
  var quiz = document.getElementById("climateQuiz");
  if (quiz) {
    var qs = quiz.querySelectorAll(".quiz-q"), answers = {};
    qs.forEach(function (q, i) {
      q.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          q.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
          b.classList.add("on"); b.setAttribute("aria-pressed", "true");
          answers[i] = parseInt(b.getAttribute("data-v"), 10);
        });
      });
    });
    document.getElementById("quizCheck").addEventListener("click", function () {
      var n = Object.keys(answers).length, hint = document.getElementById("quizHint");
      if (n < qs.length) { hint.textContent = "Please answer all " + qs.length + " questions (" + n + " answered)."; return; }
      hint.textContent = "";
      var score = 0; Object.keys(answers).forEach(function (k) { score += answers[k]; });
      var max = qs.length * 2, pct = Math.round(score / max * 100);
      document.getElementById("quizScore").textContent = pct + "%";
      document.getElementById("quizBar").style.width = pct + "%";
      var msg;
      if (pct >= 70) msg = "Your situation looks well suited to exploring atmospheric water generation. Humidity, warmth and power availability are on your side. A guide like the Water Freedom System can help you plan the build and the water-safety steps.";
      else if (pct >= 40) msg = "Atmospheric water generation could work for you, but expect seasonal swings in output. Plan for backup water storage and focus on the weak points in your answers (often humidity or power).";
      else msg = "Your conditions are challenging for condensation-based water generation. Stored water, rain catchment (where legal) and good purification are likely to be more practical primary options. Learning the concepts can still be useful.";
      document.getElementById("quizMsg").textContent = msg;
      document.getElementById("quizResult").classList.add("show");
    });
  }

  // ---------- checklist with saved progress ----------
  var cl = document.getElementById("checklist");
  if (cl) {
    var KEY = "wfs_checklist_v1", saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (err) { saved = {}; }
    var boxes = cl.querySelectorAll("input[type=checkbox]");
    var upd = function () {
      var done = 0; boxes.forEach(function (b) { if (b.checked) done++; });
      var pct = Math.round(done / boxes.length * 100);
      document.getElementById("clBar").style.width = pct + "%";
      document.getElementById("clCount").textContent = done + " of " + boxes.length + " done (" + pct + "%)";
    };
    boxes.forEach(function (b) {
      if (saved[b.id]) b.checked = true;
      b.addEventListener("change", function () {
        saved[b.id] = b.checked;
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (err) { /* storage blocked */ }
        upd();
      });
    });
    var rs = document.getElementById("clReset");
    if (rs) rs.addEventListener("click", function () {
      boxes.forEach(function (b) { b.checked = false; }); saved = {};
      try { localStorage.removeItem(KEY); } catch (err) { /* storage blocked */ }
      upd();
    });
    var pr = document.getElementById("clPrint");
    if (pr) pr.addEventListener("click", function () { window.print(); });
    upd();
  }

  // ---------- FAQ search ----------
  var fs = document.getElementById("faqSearch");
  if (fs) {
    fs.addEventListener("input", function () {
      var q = fs.value.trim().toLowerCase(), shown = 0;
      document.querySelectorAll("#faqAll .accordion-item").forEach(function (it) {
        var ok = !q || it.textContent.toLowerCase().indexOf(q) > -1;
        it.style.display = ok ? "" : "none"; if (ok) shown++;
      });
      var none = document.getElementById("faqNone");
      if (none) none.style.display = shown ? "none" : "block";
    });
  }

  // ---------- contact form (static site: opens the visitor's email app) ----------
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

  // ---------- cookie notice ----------
  var bar = document.getElementById("cookieBar");
  var ok = document.getElementById("cookieOk");
  try {
    if (bar && !localStorage.getItem("wfs_cookie_ok")) bar.classList.add("show");
    if (ok) ok.addEventListener("click", function () { localStorage.setItem("wfs_cookie_ok", "1"); bar.classList.remove("show"); });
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
