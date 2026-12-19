(function(){
var d=document,t=d.getElementById('mt'),n=d.getElementById('menu'),y0=0;
function nav(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');y0=window.scrollY;}
if(t&&n){
t.addEventListener('click',function(){nav(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.closest('a'))nav(false);});
window.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(window.scrollY-y0)>30)nav(false);},{passive:true});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){nav(false);t.focus();}});
}
var b=d.getElementById('bar');
if(b){var f=function(){b.classList.toggle('on',window.scrollY>700&&window.innerHeight+window.scrollY<d.documentElement.scrollHeight-500);};window.addEventListener('scroll',f,{passive:true});f();}
var q=d.getElementById('fq');
if(q){var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');};
q.addEventListener('input',function(){var v=norm(q.value.trim()),c=0;d.querySelectorAll('.faq details').forEach(function(x){var ok=norm(x.textContent).indexOf(v)>-1;x.classList.toggle('hide',!ok);if(ok)c++;});d.getElementById('fn').textContent=v?(c?c+(c>1?' réponses trouvées':' réponse trouvée'):'Aucune réponse trouvée. Essayez un autre mot.'):'';});}
var im=d.getElementById('pi'),ou=d.getElementById('po');
d.querySelectorAll('.pick input').forEach(function(r){r.addEventListener('change',function(){im.src='assets/images/leanova-'+r.value+'-flacons.webp';im.width=r.dataset.w;im.height=r.dataset.h;im.alt='Pack de '+r.value+' flacons de Leanova';ou.textContent=r.dataset.s;});});
})();
