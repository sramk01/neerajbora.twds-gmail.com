(function(){
var d=document,t=d.getElementById('navt'),n=d.getElementById('nav'),gs=[].slice.call(d.querySelectorAll('.grp')),y0=0;
function shut(x){gs.forEach(function(g){if(g!==x){g.classList.remove('open');g.firstElementChild.setAttribute('aria-expanded','false');}});}
function menu(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');y0=window.scrollY;if(!o)shut();}
t.addEventListener('click',function(){menu(!n.classList.contains('open'));});
gs.forEach(function(g){var b=g.firstElementChild;
b.addEventListener('click',function(){var o=!g.classList.contains('open');shut(g);g.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');y0=window.scrollY;});});
n.addEventListener('click',function(e){if(e.target.closest('a'))menu(false);});
d.addEventListener('click',function(e){if(!e.target.closest('.masthead'))menu(false);});
d.addEventListener('keydown',function(e){
if(e.key!=='Escape')return;
var g=d.querySelector('.grp.open');
if(g){shut();g.firstElementChild.focus();}else if(n.classList.contains('open')){menu(false);t.focus();}});
window.matchMedia('(min-width:981px)').addEventListener('change',function(){menu(false);});
var bar=d.getElementById('buybar'),links=[].slice.call(d.querySelectorAll('.rail nav a')),heads=links.map(function(a){return d.getElementById(a.hash.slice(1));});
function tick(){
// An open menu closes as soon as the visitor scrolls the page.
if((n.classList.contains('open')||d.querySelector('.grp.open'))&&Math.abs(window.scrollY-y0)>30)menu(false);
bar.classList.toggle('show',window.scrollY>700);
var k=0;heads.forEach(function(h,i){if(h.getBoundingClientRect().top<150)k=i;});
links.forEach(function(a,i){a.classList.toggle('on',i===k);});}
window.addEventListener('scroll',tick,{passive:true});tick();
var tab=d.querySelector('.tabs [aria-current]');
if(tab){var w=tab.parentElement;w.scrollLeft=tab.offsetLeft-(w.clientWidth-tab.offsetWidth)/2;}
d.getElementById('yr').textContent=new Date().getFullYear();
})();
