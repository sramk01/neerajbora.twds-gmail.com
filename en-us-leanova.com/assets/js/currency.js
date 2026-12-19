/* Shows euro prices in US dollars while the page is translated into English.
   Update RATE and DAY together (source: European Central Bank). */
(function(){
var RATE=1.0704,DAY='December 18, 2026';
var d=document,h=d.documentElement,on=false,seen=new Map(),back={},note=null;
var N='\\d+(?:[.,]\\d{1,2})?',SETS='(49|69|79|158|207|294)',J='(\\s*(?:,|to|or|and|à|ou|et|-|–)\\s*)';
var money=new RegExp('€\\s?('+N+')|('+N+')\\s?€','g');
var before=new RegExp('(^|[^\\d.,$])'+SETS+J+'(?=\\$)','g'),after=new RegExp('(\\$\\d+)'+J+SETS+'(?![\\d.,]*\\d)','g');
function usd(s){var dec=/[.,]/.test(s),v=(parseFloat(s.replace(',','.'))*RATE).toFixed(dec?2:0);back[v]=dec?s.replace('.',','):s;return '$'+v;}
function convert(t){
if(t.indexOf('€')<0)return t;
t=t.replace(money,function(_,a,b){return usd(a||b);});
for(var i=0;i<3;i++)t=t.replace(before,function(_,p,n,j){return p+usd(n)+j;}).replace(after,function(_,p,j,n){return p+j+usd(n);});
return t;}
function each(root,fn){
if(root.nodeType===3){fn(root);return;}
if(root.nodeType!==1)return;
var w=d.createTreeWalker(root,4),n;while((n=w.nextNode()))fn(n);}
function skip(n){var p=n.parentElement;return !p||p.closest('script,style,noscript,.usd-note');}
function toUsd(n){if(skip(n))return;var o=n.data,x=convert(o);if(x!==o){seen.set(n,[o,x]);n.data=x;}}
function toEur(n){
if(skip(n)||n.data.indexOf('$')<0)return;
var s=seen.get(n);
n.data=s&&s[1]===n.data?s[0]:n.data.replace(/\$(\d+(?:\.\d{2})?)/g,function(m,v){return back[v]?back[v]+'\u00a0€':m;});}
function showNote(){
var m=d.querySelector('main');if(!m)return;
note=d.createElement('p');note.className='usd-note notranslate';note.setAttribute('translate','no');note.lang='en';
note.style.cssText='margin:0;padding:10px 20px;background:#fff;color:#222;border-bottom:1px solid #ccc;font-size:.95rem;line-height:1.4;text-align:center';
note.textContent='US dollar prices are approximate (1 euro = $'+RATE.toFixed(2)+', '+DAY+'). The seller charges in euros.';
m.insertBefore(note,m.firstChild);}
function check(){
var en=/^en\b/i.test(h.lang);
if(en===on)return;
on=en;
if(on){each(d.body,toUsd);showNote();}
else{each(d.body,toEur);seen.clear();if(note){note.remove();note=null;}}}
new MutationObserver(check).observe(h,{attributes:true,attributeFilter:['lang','class']});
new MutationObserver(function(ms){
check();if(!on)return;
ms.forEach(function(m){if(m.type==='characterData')toUsd(m.target);else m.addedNodes.forEach(function(n){each(n,toUsd);});});
}).observe(d.body,{childList:true,subtree:true,characterData:true});
check();
})();
