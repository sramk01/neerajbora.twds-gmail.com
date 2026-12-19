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
var m=d.getElementById('mois'),r=d.getElementById('res');
if(m){var P=[[2,158,60],[3,207,90],[6,294,180]];
var calc=function(){var v=+m.value,p=v<=2?P[0]:v===3?P[1]:P[2],j=(p[1]/p[2]).toFixed(2).replace('.',',');
r.innerHTML='<b>Pack de '+p[0]+'</b>'+p[1]+'\u00a0€ au total, soit '+j+'\u00a0€ par jour sur '+p[2]+'\u00a0jours.'+(p[0]>v?' Il vous restera '+(p[0]-v)+(p[0]-v>1?' flacons':' flacon')+' après '+v+' mois.':'');
m.setAttribute('aria-valuetext',v+' mois');};
m.addEventListener('input',calc);calc();}
var fb=d.querySelectorAll('.fil button');
fb.forEach(function(x){x.addEventListener('click',function(){fb.forEach(function(z){z.setAttribute('aria-pressed',z===x?'true':'false');});
d.querySelectorAll('.ing li').forEach(function(l){l.classList.toggle('hide',x.dataset.f!=='tous'&&l.dataset.c.split(' ').indexOf(x.dataset.f)<0);});});});
})();
