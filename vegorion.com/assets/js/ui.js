(function(){
var d=document,r=d.documentElement,pg=d.querySelector('.pg'),sn=d.querySelector('.sn div');
var links=sn?[].slice.call(sn.querySelectorAll('a')):[],cur=null,busy=false;
var secs=links.map(function(a){return d.getElementById(a.hash.slice(1));});
function tick(){
busy=false;
var m=r.scrollHeight-window.innerHeight;
if(pg)pg.style.transform='scaleX('+(m>0?Math.min(1,window.scrollY/m):0)+')';
if(!sn)return;
var on=null;
secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<200)on=links[i];});
if(on===cur)return;
if(cur)cur.removeAttribute('aria-current');
cur=on;
if(!on)sn.scrollTo({left:0,behavior:'auto'});
if(on){on.setAttribute('aria-current','true');sn.scrollTo({left:on.offsetLeft-sn.clientWidth/2+on.offsetWidth/2,behavior:'auto'});}
}
function ask(){if(!busy){busy=true;requestAnimationFrame(tick);}}
window.addEventListener('scroll',ask,{passive:true});window.addEventListener('resize',ask);tick();
// Content is only hidden when the browser can reveal it again.
if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(!e.isIntersecting&&e.boundingClientRect.top>0)return;
var t=e.target;io.unobserve(t);t.classList.add('in');
setTimeout(function(){t.classList.remove('rv','in');},800);
});},{rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('main .sec>.w>*').forEach(function(e){
if(e.getBoundingClientRect().top>window.innerHeight){e.classList.add('rv');io.observe(e);}
});
})();
