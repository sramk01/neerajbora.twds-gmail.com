(function(){
var d=document,t=d.getElementById('navt'),n=d.getElementById('nav'),openY=0;
function setNav(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');openY=window.scrollY;}
if(t&&n){
t.addEventListener('click',function(){setNav(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
window.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(window.scrollY-openY)>30){setNav(false);}},{passive:true});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
}
var y=d.getElementById('yr');if(y){y.textContent=new Date().getFullYear();}
/* sticky buy bar + back to top */
var b=d.getElementById('buybar'),u=d.getElementById('totop');
function onScroll(){var s=window.scrollY;if(b){b.classList.toggle('show',s>700);}if(u){u.classList.toggle('show',s>1200);}}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(u){u.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});}
/* scroll reveal */
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});
rv.forEach(function(el){io.observe(el);});
}else{rv.forEach(function(el){el.classList.add('in');});}
/* FAQ: one open at a time */
d.querySelectorAll('.faq').forEach(function(f){
f.addEventListener('toggle',function(e){if(e.target.open){f.querySelectorAll('details[open]').forEach(function(x){if(x!==e.target){x.open=false;}});}},true);
});
/* FAQ search */
var fs=d.getElementById('faq-q');
if(fs){fs.addEventListener('input',function(){
var q=fs.value.trim().toLowerCase(),shown=0;
d.querySelectorAll('.faq details').forEach(function(x){var m=!q||x.textContent.toLowerCase().indexOf(q)>-1;x.hidden=!m;if(m){shown++;x.classList.add('in');}});
var no=d.getElementById('faq-none');if(no){no.hidden=shown>0;}
});}
/* dialogs */
d.querySelectorAll('[data-open]').forEach(function(btn){
var g=d.getElementById(btn.getAttribute('data-open'));if(!g||!g.showModal){return;}
btn.addEventListener('click',function(){g.showModal();});
});
d.querySelectorAll('dialog').forEach(function(g){
g.addEventListener('click',function(e){if(e.target===g||e.target.closest('[data-close]')){g.close();}});
});
/* contact form -> mail client */
var cf=d.getElementById('cform');
if(cf){cf.addEventListener('submit',function(e){
e.preventDefault();
var v=function(k){return cf.elements[k].value.trim();};
var body='Name: '+v('name')+'\nEmail: '+v('email')+'\n\n'+v('message');
window.location.href='mailto:'+cf.getAttribute('data-to')+'?subject='+encodeURIComponent(v('topic'))+'&body='+encodeURIComponent(body);
var ok=d.getElementById('cok');if(ok){ok.hidden=false;}
});}
})();
