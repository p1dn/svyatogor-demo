/* Общие скрипты всех страниц: меню и уведомление о cookie */
(function(){
var $=function(id){return document.getElementById(id)};
var nav=$('nav'),bur=$('burger');
var menu=function(o){nav.classList.toggle('open',o);bur.setAttribute('aria-expanded',o)};
bur.onclick=function(){menu(!nav.classList.contains('open'))};
nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
document.addEventListener('click',function(e){if(nav.classList.contains('open')&&!e.target.closest('header'))menu(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bur.focus()}});
var ok=false;try{ok=localStorage.getItem('cookie-ok')==='1'}catch(e){}
if(!ok){$('cookie').hidden=false;$('cookie-ok').onclick=function(){try{localStorage.setItem('cookie-ok','1')}catch(e){}$('cookie').hidden=true}}
})();
