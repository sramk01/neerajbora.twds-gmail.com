(function(){
var d=document,w=window;

/* mobile nav: toggle, close on link tap, outside tap, Esc, resize and page scroll */
var t=d.getElementById('navt'),n=d.getElementById('nav'),openY=0;
function setNav(o){if(!n){return;}n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');if(o){openY=w.scrollY;}}
if(t&&n){
t.addEventListener('click',function(e){e.stopPropagation();setNav(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
d.addEventListener('click',function(e){if(!e.target.closest('.masthead')){setNav(false);}});
w.addEventListener('resize',function(){if(w.innerWidth>980){setNav(false);}});
w.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(w.scrollY-openY)>30){setNav(false);}},{passive:true});
w.addEventListener('touchmove',function(e){if(n.classList.contains('open')&&!e.target.closest('.nav')){setNav(false);}},{passive:true});
}

/* year */
var y=d.getElementById('yr');if(y){y.textContent=new Date().getFullYear();}

/* sticky buy bar + back to top */
var b=d.getElementById('buybar'),u=d.getElementById('totop');
function f(){var s=w.scrollY;if(b){b.classList.toggle('show',s>700);}if(u){u.classList.toggle('show',s>1100);}}
w.addEventListener('scroll',f,{passive:true});f();
if(u){u.addEventListener('click',function(){w.scrollTo({top:0,behavior:'smooth'});});}

/* reveal on scroll */
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el);});}
else{rv.forEach(function(el){el.classList.add('in');});}

/* faq: one open at a time per group + search */
d.querySelectorAll('.faq').forEach(function(g){g.addEventListener('toggle',function(e){if(e.target.open){g.querySelectorAll('details[open]').forEach(function(x){if(x!==e.target){x.open=false;}});}},true);});
var fs=d.getElementById('faqsearch');
if(fs){var fe=d.getElementById('faqempty');fs.addEventListener('input',function(){var q=fs.value.trim().toLowerCase(),hits=0;
d.querySelectorAll('.faq details').forEach(function(x){var m=!q||x.textContent.toLowerCase().indexOf(q)>-1;x.hidden=!m;if(m){hits++;}});
d.querySelectorAll('.faq-cat').forEach(function(h){var g=h.nextElementSibling;h.hidden=g&&!g.querySelector('details:not([hidden])');});
if(fe){fe.hidden=hits>0;}});}

/* five zones: link diagram markers and cards */
var zs=d.querySelectorAll('[data-zone]');
function zone(k){zs.forEach(function(el){el.classList.toggle('on',el.getAttribute('data-zone')===k);});}
zs.forEach(function(el){var k=el.getAttribute('data-zone');
el.addEventListener('mouseenter',function(){zone(k);});
el.addEventListener('click',function(){zone(k);if(el.tagName.toLowerCase()==='g'){var c=d.querySelector('.zone[data-zone="'+k+'"]');if(c&&w.innerWidth<=980){c.scrollIntoView({behavior:'smooth',block:'center'});}}});
el.addEventListener('focus',function(){zone(k);});});

/* chair fit checker */
var ff=d.getElementById('fitform');
if(ff){ff.addEventListener('submit',function(e){e.preventDefault();var v=parseFloat(ff.elements.width.value),unit=ff.elements.unit.value,o=d.getElementById('fitout');
if(!v||v<=0){o.className='fit-out no';o.textContent='Please enter your seat width as a number.';return;}
var cm=unit==='in'?v*2.54:v,need=44;
if(cm>=need){o.className='fit-out ok';o.textContent='Good news: a seat about '+cm.toFixed(1)+' cm ('+(cm/2.54).toFixed(1)+' in) wide is wide enough for the 44 cm (17.3 in) Melara Sitora.';}
else{o.className='fit-out no';o.textContent='That seat is about '+(need-cm).toFixed(1)+' cm ('+((need-cm)/2.54).toFixed(1)+' in) narrower than the 44 cm (17.3 in) cushion, so it may overhang the edges. Try measuring another chair.';}});}

/* review filter */
var rf=d.querySelectorAll('.rv-filter button');
rf.forEach(function(btn){btn.addEventListener('click',function(){var k=btn.getAttribute('data-f');rf.forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false');});
d.querySelectorAll('.reviews .review').forEach(function(r){r.hidden=k!=='all'&&(r.getAttribute('data-tags')||'').indexOf(k)<0;});});});

/* review slider */
d.querySelectorAll('.slider').forEach(function(s){var tr=s.querySelector('.track');
s.querySelectorAll('[data-dir]').forEach(function(btn){btn.addEventListener('click',function(){var c=tr.querySelector('.review');var step=c?c.getBoundingClientRect().width+20:300;tr.scrollBy({left:step*parseInt(btn.getAttribute('data-dir'),10),behavior:'smooth'});});});});

/* price calculator */
var P={1:{each:49.95,total:49.95,off:59},2:{each:44.95,total:89.90,off:64},3:{each:39.95,total:119.85,off:68},4:{each:36.95,total:147.80,off:70}},LIST=123.25,SHIP=9.95,SS=4.99;
var cq=d.querySelectorAll('.calc-q button');
if(cq.length){var q=2,ss=d.getElementById('secureship');
function money(x){return '$'+x.toFixed(2);}
function calc(){var p=P[q],tot=p.total+SHIP+(ss&&ss.checked?SS:0);
d.getElementById('c-each').textContent=money(p.each);
d.getElementById('c-save').textContent=money(LIST*q-p.total);
d.getElementById('c-total').textContent=money(tot);
var cb=d.getElementById('c-buy');if(cb){cb.setAttribute('href','order.html?pack='+q);cb.textContent='Get '+q+' cushion'+(q>1?'s':'')+' at '+p.off+'% off →';}}
cq.forEach(function(btn){btn.addEventListener('click',function(){q=parseInt(btn.getAttribute('data-q'),10);cq.forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false');});calc();});});
if(ss){ss.addEventListener('change',calc);}calc();}

/* contact form: opens the visitor's email app */
var cf=d.getElementById('cform');
if(cf){cf.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return cf.elements[k].value.trim();};
var body='Name: '+v('name')+'\nEmail: '+v('email')+'\n\n'+v('message');
w.location.href='mailto:'+cf.getAttribute('data-to')+'?subject='+encodeURIComponent(v('topic'))+'&body='+encodeURIComponent(body);
var ok=d.getElementById('cok');if(ok){ok.hidden=false;}});}
})();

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
