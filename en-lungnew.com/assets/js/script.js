(function(){
var t=document.getElementById('navt'),n=document.getElementById('nav'),openY=0;
function setNav(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');openY=window.scrollY;}
if(t&&n){
t.addEventListener('click',function(){setNav(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
window.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(window.scrollY-openY)>30){setNav(false);}},{passive:true});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
}
var y=document.getElementById('yr');if(y){y.textContent=new Date().getFullYear();}
var b=document.getElementById('buybar');if(b){var f=function(){b.classList.toggle('show',window.scrollY>700);};window.addEventListener('scroll',f,{passive:true});f();}
})();
