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
q.addEventListener('input',function(){var v=norm(q.value.trim()),c=0;d.querySelectorAll('.faq details').forEach(function(x){var ok=norm(x.textContent).indexOf(v)>-1;x.classList.toggle('hide',!ok);if(ok)c++;});
d.querySelectorAll('.fg').forEach(function(g){g.classList.toggle('hide',!g.querySelector('details:not(.hide)'));});
d.getElementById('fn').textContent=v?(c?c+(c>1?' réponses trouvées':' réponse trouvée'):'Aucune réponse trouvée. Essayez un autre mot.'):'';});}
var m=d.getElementById('mois'),o=d.getElementById('res');
if(m){var P=[[2,158],[3,207],[6,294]],best=function(n){var B=[[0,0,[]]];for(var i=1;i<=n+5;i++){B[i]=null;P.forEach(function(p){if(i>=p[0]&&B[i-p[0]]){var c=B[i-p[0]][1]+p[1];if(!B[i]||c<B[i][1])B[i]=[i,c,B[i-p[0]][2].concat(p[0])];}});}
var r=null;for(i=n;i<B.length;i++)if(B[i]&&(!r||B[i][1]<r[1]))r=B[i];return r;};
var calc=function(){var v=+m.value,r=best(v),c={};r[2].forEach(function(x){c[x]=(c[x]||0)+1;});
var t=Object.keys(c).map(function(x){return c[x]+(c[x]>1?' packs':' pack')+' de '+x+' flacons';}).join(' et '),s=r[0]-v;
o.innerHTML='<b>'+r[1]+'\u00a0€</b>'+v+' mois avec '+t+'.'+(s?' Il restera '+s+(s>1?' flacons.':' flacon.'):'');m.setAttribute('aria-valuetext',v+' mois');};
m.addEventListener('input',calc);calc();}
var a=d.getElementById('da'),e=d.getElementById('dr');
if(a){var t0=e.textContent,f2=function(x){return x.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});};
var du=function(){var x=a.value?new Date(a.value+'T00:00:00Z'):null;if(!x||isNaN(x)||x.getUTCFullYear()<2020){e.textContent=t0;return;}
var z=new Date(x.getTime()+60*864e5),n=new Date(),td=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),j=Math.round((z-td)/864e5);
e.innerHTML='<b>'+f2(z)+'</b>'+(j<0?'Le délai de 60 jours semble dépassé. Écrivez tout de même au vendeur pour vérifier.':j===0?'C’est aujourd’hui : écrivez au vendeur sans attendre.':'Dernier jour estimé pour contacter le vendeur. Par prudence, écrivez au moins dix jours avant.');};
a.addEventListener('input',du);a.addEventListener('change',du);du();}
})();
