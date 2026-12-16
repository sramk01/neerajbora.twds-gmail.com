(function(){
var d=document,t=d.getElementById('navt'),n=d.getElementById('nav');
function setNav(o){if(!n||!t)return;n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');}
if(t&&n){var openY=0;
t.addEventListener('click',function(e){e.stopPropagation();var o=!n.classList.contains('open');if(o){openY=window.scrollY;}setNav(o);});
n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
d.addEventListener('click',function(e){if(!e.target.closest('.masthead')){setNav(false);}});
window.addEventListener('resize',function(){if(window.innerWidth>1100){setNav(false);}});
/* mobile menu closes as soon as the page scrolls */
window.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(window.scrollY-openY)>8){setNav(false);}},{passive:true});
window.addEventListener('touchmove',function(e){if(n.classList.contains('open')&&!(e.target.closest&&e.target.closest('.nav'))){setNav(false);}},{passive:true});
window.addEventListener('wheel',function(e){if(n.classList.contains('open')&&!(e.target.closest&&e.target.closest('.nav'))){setNav(false);}},{passive:true});}
var y=d.getElementById('yr');if(y){y.textContent=new Date().getFullYear();}
/* buy bar + back to top */
var b=d.getElementById('buybar'),u=d.getElementById('totop');
function f(){var s=window.scrollY;if(b){b.classList.toggle('show',s>650);}if(u){u.classList.toggle('show',s>1100);}}
window.addEventListener('scroll',f,{passive:true});f();
if(u){u.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});}
/* reveal */
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el);});}
else{rv.forEach(function(el){el.classList.add('in');});}
/* faq: one open at a time per group */
d.querySelectorAll('.faq').forEach(function(g){g.addEventListener('toggle',function(e){if(e.target.open){g.querySelectorAll('details[open]').forEach(function(x){if(x!==e.target){x.open=false;}});}},true);});
/* gallery */
d.querySelectorAll('[data-gal]').forEach(function(g){
var sl=g.querySelectorAll('.gal-slide'),th=g.querySelectorAll('.gal-th'),c=g.querySelector('.gal-count'),i=0,N=sl.length;
function go(k){i=(k+N)%N;sl.forEach(function(s,j){s.classList.toggle('is-on',j===i);});
th.forEach(function(x,j){x.classList.toggle('is-on',j===i);if(j===i){x.setAttribute('aria-current','true');}else{x.removeAttribute('aria-current');}});
if(c){c.textContent=(i+1)+' / '+N;}}
g.querySelector('.gal-prev').addEventListener('click',function(){go(i-1);});
g.querySelector('.gal-next').addEventListener('click',function(){go(i+1);});
th.forEach(function(x,j){x.addEventListener('click',function(){go(j);});});
g.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){go(i-1);}if(e.key==='ArrowRight'){go(i+1);}});
var sx=null,st=g.querySelector('.gal-stage');
st.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
st.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){go(dx<0?i+1:i-1);}sx=null;},{passive:true});});
/* supply planner */
d.querySelectorAll('[data-calc]').forEach(function(cl){
var ship=parseFloat(cl.getAttribute('data-ship')),dl=cl.querySelector('dl'),em=cl.querySelector('.calc-empty');
function o(k){return cl.querySelector('[data-o="'+k+'"]');}
cl.querySelectorAll('.calc-opt').forEach(function(btn){btn.addEventListener('click',function(){
cl.querySelectorAll('.calc-opt').forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false');});
var tot=parseFloat(btn.getAttribute('data-total')),days=parseInt(btn.getAttribute('data-days'),10),nb=btn.getAttribute('data-n');
o('pack').textContent=nb+' bottles ('+days+' days)';o('total').textContent='$'+tot.toFixed(2);
o('grand').textContent='$'+(tot+ship).toFixed(2);o('day').textContent='$'+((tot+ship)/days).toFixed(2);
dl.hidden=false;if(em){em.hidden=true;}});});});
/* copy + print question lists */
d.querySelectorAll('[data-copy]').forEach(function(btn){btn.addEventListener('click',function(){
var l=d.getElementById(btn.getAttribute('data-copy'));if(!l)return;
var txt=Array.prototype.map.call(l.querySelectorAll('li'),function(li,k){return (k+1)+'. '+li.textContent.trim();}).join('\n');
var done=function(){var s=d.getElementById(btn.getAttribute('data-copy')+'-ok');if(s){s.hidden=false;setTimeout(function(){s.hidden=true;},2500);}};
if(navigator.clipboard){navigator.clipboard.writeText(txt).then(done,done);}else{done();}});});
d.querySelectorAll('[data-print]').forEach(function(btn){btn.addEventListener('click',function(){window.print();});});
/* contact form -> mail client */
var cf=d.getElementById('cform');
if(cf){cf.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return cf.elements[k].value.trim();};
var body='Name: '+v('name')+'\nEmail: '+v('email')+'\n\n'+v('message');
window.location.href='mailto:'+cf.getAttribute('data-to')+'?subject='+encodeURIComponent(v('topic'))+'&body='+encodeURIComponent(body);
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
