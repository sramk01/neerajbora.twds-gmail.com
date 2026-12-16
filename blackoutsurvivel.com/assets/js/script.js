/* Blackout Survival Blueprint - site scripts */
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

  // domino chain animation
  var chainBtn = document.getElementById("dominoPlay");
  if (chainBtn) {
    var pips = document.querySelectorAll(".domino-chain .pip");
    var cards = document.querySelectorAll(".domino");
    var reset = document.getElementById("dominoReset");
    var timers = [];
    var clear = function () {
      timers.forEach(clearTimeout); timers = [];
      pips.forEach(function (p) { p.classList.remove("down"); });
      cards.forEach(function (c) { c.classList.remove("fallen"); });
    };
    chainBtn.addEventListener("click", function () {
      clear();
      pips.forEach(function (p, i) {
        timers.push(setTimeout(function () {
          p.classList.add("down");
          if (cards[i]) cards[i].classList.add("fallen");
        }, 450 * i));
      });
    });
    if (reset) reset.addEventListener("click", clear);
    cards.forEach(function (c, i) {
      c.addEventListener("click", function () {
        c.classList.toggle("fallen");
        if (pips[i]) pips[i].classList.toggle("down", c.classList.contains("fallen"));
      });
    });
  }

  // readiness quiz
  var quiz = document.getElementById("readyQuiz");
  if (quiz) {
    var qs = quiz.querySelectorAll(".quiz-q");
    var answers = {};
    qs.forEach(function (q, i) {
      q.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          q.querySelectorAll("button").forEach(function (x) { x.classList.remove("on-yes", "on-no"); x.setAttribute("aria-pressed", "false"); });
          var yes = b.getAttribute("data-v") === "1";
          b.classList.add(yes ? "on-yes" : "on-no");
          b.setAttribute("aria-pressed", "true");
          answers[i] = yes ? 1 : 0;
        });
      });
    });
    var res = document.getElementById("quizResult");
    document.getElementById("quizCheck").addEventListener("click", function () {
      var n = Object.keys(answers).length;
      if (n < qs.length) { document.getElementById("quizHint").textContent = "Please answer all " + qs.length + " questions (" + n + " answered)."; return; }
      document.getElementById("quizHint").textContent = "";
      var score = 0; Object.keys(answers).forEach(function (k) { score += answers[k]; });
      var pct = Math.round(score / qs.length * 100);
      document.getElementById("quizScore").textContent = score + " / " + qs.length;
      document.getElementById("quizBar").style.width = pct + "%";
      var msg;
      if (score <= 2) msg = "Several dominoes could fall at once in your home. Start with water, light and a backup way to get news, then work through the other systems.";
      else if (score <= 4) msg = "You have a start, but there are gaps. Your weak spots are the questions you answered “No”. Those are the dominoes to fix first.";
      else msg = "You are better prepared than most households. Write the plan down and run a family drill, so everyone knows what to do in the dark.";
      document.getElementById("quizMsg").textContent = msg;
      res.classList.add("show");
    });
  }

  // water calculator
  var wc = document.getElementById("waterCalc");
  if (wc) {
    var runW = function () {
      var p = Math.max(0, parseInt(wc.people.value, 10) || 0);
      var pets = Math.max(0, parseInt(wc.pets.value, 10) || 0);
      var d = parseInt(wc.days.value, 10) || 3;
      var hot = wc.hot.checked ? 2 : 1;
      var gal = (p * 1 * hot + pets * 0.5) * d;
      var liters = gal * 3.785;
      document.getElementById("waterOut").innerHTML = "Store at least <b>" + (Math.round(gal * 10) / 10) + " gallons</b> (about " + Math.round(liters) + " liters) for " + d + " days." +
        "<br><span class='text-muted2' style='font-size:.9rem'>Based on Ready.gov's guide of 1 gallon per person per day, doubled for hot weather if ticked. Pet amounts are a rough guide only. Ask your vet.</span>";
    };
    wc.addEventListener("input", runW); wc.addEventListener("change", runW); runW();
  }

  // fridge / freezer outage timer
  var ft = document.getElementById("fridgeTimer");
  if (ft) {
    var hrs = ft.querySelector("input");
    var runF = function () {
      var h = parseFloat(hrs.value) || 0;
      document.getElementById("ftHours").textContent = h + (h === 1 ? " hour" : " hours");
      var fridge = h < 4 ? "Likely still safe if the door has stayed shut. Keep it closed." : "Over 4 hours: throw away perishable food such as meat, fish, milk, soft cheese and leftovers.";
      var full = h < 48 ? "A full, closed freezer usually holds a safe temperature for about 48 hours." : "Past 48 hours: check each item with a thermometer. Food at 40°F (4°C) or below, or still with ice crystals, can be refrozen or cooked.";
      var half = h < 24 ? "A half-full, closed freezer usually holds a safe temperature for about 24 hours." : "Past 24 hours for a half-full freezer: check each item with a thermometer before you keep it.";
      document.getElementById("ftFridge").textContent = fridge;
      document.getElementById("ftFull").textContent = full;
      document.getElementById("ftHalf").textContent = half;
      document.getElementById("ftFridgeIco").className = "fa-solid " + (h < 4 ? "fa-circle-check text-accent" : "fa-triangle-exclamation text-danger");
      document.getElementById("ftFullIco").className = "fa-solid " + (h < 48 ? "fa-circle-check text-accent" : "fa-triangle-exclamation text-danger");
      document.getElementById("ftHalfIco").className = "fa-solid " + (h < 24 ? "fa-circle-check text-accent" : "fa-triangle-exclamation text-danger");
    };
    hrs.addEventListener("input", runF); runF();
  }

  // 72-hour checklist with saved progress
  var cl = document.getElementById("checklist");
  if (cl) {
    var KEY = "bsb_checklist_v1", saved = {};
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
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (err) { /* blocked */ }
        upd();
      });
    });
    var rs = document.getElementById("clReset");
    if (rs) rs.addEventListener("click", function () {
      boxes.forEach(function (b) { b.checked = false; }); saved = {};
      try { localStorage.removeItem(KEY); } catch (err) { /* blocked */ }
      upd();
    });
    var pr = document.getElementById("clPrint");
    if (pr) pr.addEventListener("click", function () { window.print(); });
    upd();
  }

  // FAQ search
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

  // cookie notice
  var bar = document.getElementById("cookieBar");
  var ok = document.getElementById("cookieOk");
  try {
    if (bar && !localStorage.getItem("bsb_cookie_ok")) bar.classList.add("show");
    if (ok) ok.addEventListener("click", function () { localStorage.setItem("bsb_cookie_ok", "1"); bar.classList.remove("show"); });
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
