(function(){
var d=document,t=d.getElementById('navt'),n=d.getElementById('nav');
function setNav(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');}
if(t&&n){t.addEventListener('click',function(e){e.stopPropagation();setNav(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
d.addEventListener('click',function(e){if(!e.target.closest('.masthead')){setNav(false);}});
window.addEventListener('resize',function(){if(window.innerWidth>980){setNav(false);}});
var openY=0;t.addEventListener('click',function(){openY=window.scrollY;});
window.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(window.scrollY-openY)>10){setNav(false);}},{passive:true});
window.addEventListener('touchmove',function(e){if(n.classList.contains('open')&&!e.target.closest('.nav')){setNav(false);}},{passive:true});}
var y=d.getElementById('yr');if(y){y.textContent=new Date().getFullYear();}
var b=d.getElementById('buybar'),u=d.getElementById('totop');
function f(){var s=window.scrollY;if(b){b.classList.toggle('show',s>700);}if(u){u.classList.toggle('show',s>1100);}}
window.addEventListener('scroll',f,{passive:true});f();
if(u){u.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});}
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el);});}
else{rv.forEach(function(el){el.classList.add('in');});}
d.querySelectorAll('.faq').forEach(function(g){g.addEventListener('toggle',function(e){if(e.target.open){g.querySelectorAll('details[open]').forEach(function(x){if(x!==e.target){x.open=false;}});}},true);});
d.querySelectorAll('[data-open]').forEach(function(btn){var g=d.getElementById(btn.getAttribute('data-open'));if(!g||!g.showModal){return;}
btn.addEventListener('click',function(){g.showModal();});
g.addEventListener('click',function(e){if(e.target===g||e.target.closest('[data-close]')){g.close();}});});
var cf=d.getElementById('cform');
if(cf){cf.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return cf.elements[k].value.trim();};
var body='Name: '+v('name')+'\nEmail: '+v('email')+'\n\n'+v('message');
window.location.href='mailto:'+cf.getAttribute('data-to')+'?subject='+encodeURIComponent(v('topic'))+'&body='+encodeURIComponent(body);
var ok=d.getElementById('cok');if(ok){ok.hidden=false;}});}
})();
