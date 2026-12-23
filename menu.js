(function(){
var b=document.getElementById('burger'),d=document.getElementById('drawer'),s=document.getElementById('scrim');
if(!b||!d||!s)return;
var acc=d.querySelector('.acc'),sub=document.getElementById('sub-cat');
function open(o){d.classList.toggle('on',o);s.classList.toggle('on',o);document.body.classList.toggle('lock',o);
 b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');d.setAttribute('aria-hidden',!o);
 if(o)setTimeout(function(){var f=d.querySelector('.dr-x');f&&f.focus()},60);}
b.addEventListener('click',function(){open(!d.classList.contains('on'))});
s.addEventListener('click',function(){open(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('on')){open(false);b.focus()}});
acc.addEventListener('click',function(){var o=sub.classList.toggle('on');acc.setAttribute('aria-expanded',o)});
d.addEventListener('click',function(e){
 if(e.target.closest('.dr-x')){open(false);return}
 var a=e.target.closest('a');if(!a)return;
 var t=a.getAttribute('data-tab');
 if(t&&typeof window.setTab==='function'){e.preventDefault();window.setTab(t);var tb=document.querySelector('.tabs');tb&&tb.scrollIntoView({behavior:'smooth',block:'start'})}
 open(false);});
})();
