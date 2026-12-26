/* HP: menu aktif selalu terlihat di bilah bawah. */
(function(){var a=document.querySelector('.app>aside');if(!a)return;var last;
function f(){if(innerWidth>760)return;var e=a.querySelector('.nv.on');if(!e||e===last)return;last=e;a.scrollTo({left:e.offsetLeft-(innerWidth-e.offsetWidth)/2,behavior:'smooth'})}
new MutationObserver(f).observe(a,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});setTimeout(f,1200)})();
