(function(){
var d=document,w=window;

/* mobile nav: toggle, close on link tap, Esc, outside tap, resize and scroll */
var t=d.getElementById('navt'),n=d.getElementById('nav');
function setNav(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');if(o){openY=w.scrollY;}}
var openY=0;
if(t&&n){
  t.addEventListener('click',function(e){e.stopPropagation();setNav(!n.classList.contains('open'));});
  n.addEventListener('click',function(e){if(e.target.closest('a')){setNav(false);}});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);}});
  d.addEventListener('click',function(e){if(!e.target.closest('.masthead')){setNav(false);}});
  w.addEventListener('resize',function(){if(w.innerWidth>980){setNav(false);}});
  w.addEventListener('scroll',function(){if(n.classList.contains('open')&&Math.abs(w.scrollY-openY)>30){setNav(false);}},{passive:true});
  w.addEventListener('touchmove',function(e){if(n.classList.contains('open')&&!e.target.closest('.nav')){setNav(false);}},{passive:true});
}

/* year */
var y=d.getElementById('yr');if(y){y.textContent=new Date().getFullYear();}

/* sticky buy bar + back to top */
var b=d.getElementById('buybar'),u=d.getElementById('totop');
function f(){var s=w.scrollY;if(b){b.classList.toggle('show',s>700);}if(u){u.classList.toggle('show',s>1100);}}
w.addEventListener('scroll',f,{passive:true});f();
if(u){u.addEventListener('click',function(){w.scrollTo({top:0,behavior:'smooth'});});}

/* reveal on scroll */
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el);});}
else{rv.forEach(function(el){el.classList.add('in');});}

/* FAQ: one open at a time */
d.querySelectorAll('.faq').forEach(function(g){g.addEventListener('toggle',function(e){if(e.target.open){g.querySelectorAll('details[open]').forEach(function(x){if(x!==e.target){x.open=false;}});}},true);});

/* dialogs */
function wireDialog(g){if(!g||g._wired){return;}g._wired=true;g.addEventListener('click',function(e){if(e.target===g||e.target.closest('[data-close]')){g.close();}});}
d.querySelectorAll('[data-open]').forEach(function(btn){var g=d.getElementById(btn.getAttribute('data-open'));if(!g||!g.showModal){return;}wireDialog(g);btn.addEventListener('click',function(){g.showModal();});});

/* exit-intent offer (desktop pointer leaving the top edge, once per session) */
var ex=d.getElementById('exitmodal');
if(ex&&ex.showModal&&w.matchMedia('(pointer:fine)').matches){
  wireDialog(ex);
  var seen=false;try{seen=sessionStorage.getItem('mp_exit')==='1';}catch(_){}
  var armed=false;setTimeout(function(){armed=true;},8000);
  d.addEventListener('mouseout',function(e){
    if(seen||!armed||e.relatedTarget||e.clientY>8){return;}
    if(d.querySelector('dialog[open]')){return;}
    seen=true;try{sessionStorage.setItem('mp_exit','1');}catch(_){}
    ex.showModal();
  });
}

/* contact form -> mailto */
var cf=d.getElementById('cform');
if(cf){cf.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return cf.elements[k].value.trim();};
var body='Name: '+v('name')+'\nEmail: '+v('email')+'\n\n'+v('message');
w.location.href='mailto:'+cf.getAttribute('data-to')+'?subject='+encodeURIComponent(v('topic'))+'&body='+encodeURIComponent(body);
var ok=d.getElementById('cok');if(ok){ok.hidden=false;}});}

/* one-minute prayer pause timer */
var tm=d.getElementById('ptimer');
if(tm){
  var orb=tm.querySelector('.orb'),num=orb.querySelector('span'),cue=tm.querySelector('.cue'),start=tm.querySelector('[data-start]'),stop=tm.querySelector('[data-stop]');
  var cues=[
    'Sit comfortably. Let your shoulders drop.',
    'Breathe in slowly… and breathe out.',
    '“The Lord bless thee, and keep thee.”',
    'Name one thing you are grateful for today.',
    '“The Lord make his face shine upon thee, and be gracious unto thee.”',
    'Picture your day going well: your work, your health, the people you love.',
    '“The Lord lift up his countenance upon thee, and give thee peace.”',
    'Choose one small, practical action to take today.',
    'Breathe in… breathe out. Amen.'
  ];
  var left=60,iv=null,br=null;
  function reset(){clearInterval(iv);clearInterval(br);iv=br=null;left=60;num.textContent='60';orb.classList.remove('in');start.hidden=false;stop.hidden=true;}
  function tick(){left--;num.textContent=left;var i=Math.min(cues.length-1,Math.floor((60-left)/(60/cues.length)));cue.textContent=cues[i];
    if(left<=0){reset();cue.textContent='Well done. Write down your one action for today.';}}
  start.addEventListener('click',function(){reset();start.hidden=true;stop.hidden=false;cue.textContent=cues[0];orb.classList.add('in');
    var inhale=true;br=setInterval(function(){inhale=!inhale;orb.classList.toggle('in',inhale);},4000);iv=setInterval(tick,1000);});
  stop.addEventListener('click',function(){reset();cue.textContent='Paused. Press start whenever you are ready.';});
}

/* 7-day practice tracker (saved in this browser only) */
var jr=d.getElementById('journal');
if(jr){
  var KEY='mp_journal_v1',st={days:[],note:''};
  try{st=JSON.parse(localStorage.getItem(KEY))||st;}catch(_){}
  var bar=d.getElementById('jbar'),cnt=d.getElementById('jcount'),note=d.getElementById('jnote'),clr=d.getElementById('jclear');
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(_){}}
  function paint(){jr.querySelectorAll('.day').forEach(function(btn){var i=+btn.getAttribute('data-day');btn.setAttribute('aria-pressed',st.days.indexOf(i)>-1?'true':'false');});
    var c=st.days.length;if(bar){bar.style.width=(c/7*100)+'%';}if(cnt){cnt.textContent=c+' of 7 mornings complete'+(c===7?' — well done!':'');}}
  jr.addEventListener('click',function(e){var btn=e.target.closest('.day');if(!btn){return;}var i=+btn.getAttribute('data-day'),k=st.days.indexOf(i);if(k>-1){st.days.splice(k,1);}else{st.days.push(i);}save();paint();});
  if(note){note.value=st.note||'';note.addEventListener('input',function(){st.note=note.value;save();});}
  if(clr){clr.addEventListener('click',function(){st={days:[],note:''};if(note){note.value='';}save();paint();});}
  paint();
}
})();

/* == mobile menu: auto-close on scroll (all templates) == */
(function(){
  if(window.__menuScrollClose)return;window.__menuScrollClose=1;
  var startY=null;
  function y(){var se=document.scrollingElement||document.documentElement;return Math.max(window.pageYOffset||0,se.scrollTop||0,document.body?document.body.scrollTop:0);}
  function openMenus(){
    var hdr=document.querySelector('header')||document.body;
    var list=[];
    hdr.querySelectorAll('.navbar-collapse.show,.collapse.show').forEach(function(el){list.push({t:'bs',el:el});});
    hdr.querySelectorAll('button[aria-expanded="true"],[data-bs-toggle="collapse"][aria-expanded="true"]').forEach(function(b){list.push({t:'btn',el:b});});
    hdr.querySelectorAll('nav.open,#nav.open,#menu.open,.nav.open,.menu.open,.nav-links.open,.mobile-nav.open,.is-open').forEach(function(el){list.push({t:'cls',el:el});});
    return list;
  }
  function closeAll(){
    var done=false;
    openMenus().forEach(function(m){
      if(m.t==='bs'){if(window.bootstrap&&bootstrap.Collapse){bootstrap.Collapse.getOrCreateInstance(m.el,{toggle:false}).hide();}else{m.el.classList.remove('show');}done=true;}
      else if(m.t==='btn'&&!done){m.el.click();done=true;}
    });
    openMenus().forEach(function(m){
      if(m.t==='cls'){m.el.classList.remove('open','is-open');}
      if(m.t==='btn'){m.el.setAttribute('aria-expanded','false');}
    });
    document.body.classList.remove('nav-open','menu-open','no-scroll');
    startY=null;
  }
  function onScroll(){
    if(window.innerWidth>991)return;
    if(!openMenus().length){startY=null;return;}
    var cy=y();if(startY===null){startY=cy;return;}
    if(Math.abs(cy-startY)>30)closeAll();
  }
  document.addEventListener('click',function(){setTimeout(function(){startY=openMenus().length?y():null;},0);},true);
  window.addEventListener('scroll',onScroll,{passive:true});
  document.addEventListener('scroll',onScroll,{passive:true,capture:true});
  document.addEventListener('touchmove',function(e){
    if(window.innerWidth>991||!openMenus().length)return;
    var h=document.querySelector('header');if(h&&h.contains(e.target))return;
    closeAll();
  },{passive:true});
})();
