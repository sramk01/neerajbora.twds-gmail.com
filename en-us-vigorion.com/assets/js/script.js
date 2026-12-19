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
var pr=d.getElementById('pr');
if(pr){var K={2:['158','2,63','Frais de livraison à vérifier.'],3:['207','2,30','Livraison offerte en France.'],6:['294','1,63','Livraison offerte en France.']};
var up=function(){var v=d.querySelector('input[name=pk]:checked').value,k=K[v];pr.innerHTML='<p><b>'+k[0]+'\u00a0€</b> au total</p><p>Soit '+k[1]+'\u00a0€ par jour. '+k[2]+'</p>';d.querySelectorAll('.pv>div').forEach(function(x){x.classList.toggle('hide',x.dataset.p!==v);});};
d.querySelectorAll('input[name=pk]').forEach(function(x){x.addEventListener('change',up);});up();}
var ch=d.getElementById('chk');
if(ch){var r=d.getElementById('chr'),t0=r.textContent;var cu=function(){var no=ch.querySelector('[value=no]:checked'),m=ch.querySelector('[value=med]:checked');r.className=no?'no':m?'med':'';r.textContent=no?'Vigorion ne convient pas avant 18 ans. Parlez de vos questions à un médecin ou à un autre adulte de confiance.':m?'Demandez l’avis de votre médecin ou de votre pharmacien avant de commander. Montrez-lui la liste des ingrédients.':t0;};ch.addEventListener('change',cu);cu();}
var fb=d.querySelectorAll('.fil button');
fb.forEach(function(x){x.addEventListener('click',function(){fb.forEach(function(z){z.setAttribute('aria-pressed',z===x?'true':'false');});d.querySelectorAll('.comp tbody tr').forEach(function(l){l.classList.toggle('hide',x.dataset.f!=='tous'&&l.dataset.c!==x.dataset.f);});});});
var z=d.getElementById('zoom');
if(z){d.querySelectorAll('.zo').forEach(function(x){x.addEventListener('click',function(){var i=x.querySelector('img').cloneNode();i.removeAttribute('loading');z.querySelector('div').replaceChildren(i);z.showModal();});});
z.querySelector('button').addEventListener('click',function(){z.close();});z.addEventListener('click',function(e){if(e.target===z)z.close();});}
})();
