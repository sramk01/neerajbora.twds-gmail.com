(function(){
var t=document.getElementById('navt'),n=document.getElementById('nav');
function setNav(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');}
if(t&&n){t.addEventListener('click',function(){setNav(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
document.addEventListener('click',function(e){if(!e.target.closest('.masthead')){setNav(false);}});}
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
