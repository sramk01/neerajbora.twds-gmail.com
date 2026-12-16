(function(){
var d=document,btn=d.getElementById('burger'),menu=d.getElementById('menu');
if(btn&&menu){
 var openY=0;
 var setMenu=function(open){menu.classList.toggle('open',open);btn.setAttribute('aria-expanded',open?'true':'false');btn.setAttribute('aria-label',open?'Close menu':'Open menu');if(open){openY=window.scrollY;}};
 btn.addEventListener('click',function(e){e.stopPropagation();setMenu(!menu.classList.contains('open'));});
 menu.addEventListener('click',function(e){if(e.target.closest('a')){setMenu(false);}});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);btn.focus();}});
 d.addEventListener('click',function(e){if(menu.classList.contains('open')&&!e.target.closest('.hdr')){setMenu(false);}});
 window.addEventListener('scroll',function(){if(menu.classList.contains('open')&&Math.abs(window.scrollY-openY)>30){setMenu(false);}},{passive:true});
 window.addEventListener('touchmove',function(e){if(menu.classList.contains('open')&&!e.target.closest('#menu')){setMenu(false);}},{passive:true});
 window.addEventListener('resize',function(){if(window.innerWidth>1020){setMenu(false);}});
}
var yr=d.getElementById('yr');if(yr){yr.textContent=new Date().getFullYear();}
var bar=d.getElementById('buybar'),top=d.getElementById('totop');
var onScroll=function(){var s=window.scrollY;if(bar){bar.classList.toggle('show',s>650);}if(top){top.classList.toggle('show',s>900);}};
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(top){top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});}
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el);});}
else{rv.forEach(function(el){el.classList.add('in');});}
d.querySelectorAll('.faq').forEach(function(g){g.addEventListener('toggle',function(e){if(e.target.open){g.querySelectorAll('details[open]').forEach(function(o){if(o!==e.target){o.open=false;}});}},true);});
d.querySelectorAll('[data-zoom]').forEach(function(t){var dlg=d.getElementById(t.getAttribute('data-zoom'));if(!dlg||typeof dlg.showModal!=='function'){return;}
 var open=function(){dlg.showModal();};
 t.addEventListener('click',open);
 t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
 dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('[data-x]')){dlg.close();}});});
var f=d.getElementById('mailform');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return (f.elements[n].value||'').trim();};
 var body='Name: '+g('name')+'\nEmail: '+g('email')+'\nOrder ID: '+g('order')+'\n\n'+g('message');
 window.location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent('[NervoLyn] '+g('topic'))+'&body='+encodeURIComponent(body);
 var ok=d.getElementById('mailok');if(ok){ok.hidden=false;}});}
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
