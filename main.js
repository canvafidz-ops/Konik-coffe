(function(){
var b=document.getElementById('burger'),n=document.getElementById('nav');
function tog(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Tutup menu':'Buka menu')}
b.addEventListener('click',function(){tog(!n.classList.contains('open'))});
n.addEventListener('click',function(e){if(e.target.closest('a'))tog(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tog(false)});
var h=document.querySelector('.hd');function sc(){h.classList.toggle('solid',window.scrollY>40)}sc();window.addEventListener('scroll',sc,{passive:true});
var els=document.querySelectorAll('.rv-up');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var G=window.GAL||[],lb=document.getElementById('lb'),li=document.getElementById('lbi'),lc=document.getElementById('lbc'),k=0;
function show(i){k=(i+G.length)%G.length;li.src=G[k][0];li.alt=G[k][1];lc.textContent=G[k][1]}
document.querySelectorAll('.gal button').forEach(function(bt,i){bt.addEventListener('click',function(){show(i);if(lb.showModal)lb.showModal();else lb.setAttribute('open','')})});
document.getElementById('lbx').onclick=function(){lb.close()};document.getElementById('lbp').onclick=function(){show(k-1)};document.getElementById('lbn').onclick=function(){show(k+1)};
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
})();
