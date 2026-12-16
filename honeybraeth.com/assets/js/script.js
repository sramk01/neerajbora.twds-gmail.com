(function(){
var t=document.getElementById('navt'),n=document.getElementById('nav');
function setNav(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');}
if(t&&n){t.addEventListener('click',function(){setNav(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
document.addEventListener('click',function(e){if(!e.target.closest('.masthead')){setNav(false);}});
var openY=0;t.addEventListener('click',function(){openY=window.scrollY;});
window.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(window.scrollY-openY)>30){setNav(false);}},{passive:true});
window.addEventListener('touchmove',function(e){if(n.classList.contains('open')&&!e.target.closest('.nav')&&!e.target.closest('#nav')){setNav(false);}},{passive:true});}
var y=document.getElementById('yr');if(y){y.textContent=new Date().getFullYear();}
var b=document.getElementById('buybar'),u=document.getElementById('totop');
function f(){var s=window.scrollY>600;if(b){b.classList.toggle('show',s);}if(u){u.classList.toggle('show',s);}}
window.addEventListener('scroll',f,{passive:true});f();
if(u){u.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});}
document.querySelectorAll('.faq').forEach(function(g){g.addEventListener('toggle',function(e){if(e.target.open){g.querySelectorAll('details[open]').forEach(function(d){if(d!==e.target){d.open=false;}});}},true);});
var c=document.getElementById('cookie');
if(c){var k='hb-cookie-choice',v=null;try{v=localStorage.getItem(k);}catch(e){}
if(!v){c.hidden=false;}
c.addEventListener('click',function(e){var a=e.target.closest('[data-cookie]');if(!a){return;}try{localStorage.setItem(k,a.getAttribute('data-cookie'));}catch(x){}c.hidden=true;});}
})();
(function(){
var n=document.getElementById('nav'),t=document.getElementById('navt'),y0=null;
if(!n||!t){return;}
new MutationObserver(function(){y0=n.classList.contains('open')?window.scrollY:null;}).observe(n,{attributes:true,attributeFilter:['class']});
window.addEventListener('scroll',function(){if(y0!==null&&Math.abs(window.scrollY-y0)>30){n.classList.remove('open');t.setAttribute('aria-expanded','false');y0=null;}},{passive:true});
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
