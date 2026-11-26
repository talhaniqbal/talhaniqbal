(window.onSite=window.onSite||[]).push(function(){
var nav=document.getElementById('nav'),menu=document.getElementById('menu'),bg=document.getElementById('burger');
addEventListener('scroll',function(){nav.classList.toggle('s',scrollY>40)},{passive:true});
bg.addEventListener('click',function(){var o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
menu.addEventListener('click',function(){menu.classList.remove('open');bg.setAttribute('aria-expanded',false)});
document.getElementById('yr').textContent=new Date().getFullYear();

// staggered scroll reveal: siblings animate one after another
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){
  var sibs=[].filter.call(el.parentNode.children,function(c){return c.classList.contains('rv')});
  el.style.setProperty('--dl',(sibs.indexOf(el)*0.12)+'s');io.observe(el)});

// animated counters
function count(el){
  var to=parseFloat(el.dataset.to),dec=+el.dataset.dec||0,suf=el.dataset.suf||'',t0=performance.now(),D=2000;
  (function f(t){var p=Math.min((t-t0)/D,1),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec)+(p===1?suf:'');if(p<1)requestAnimationFrame(f)})(t0);
}
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('b').forEach(count);cio.unobserve(e.target)}})},{threshold:.4});
var st=document.querySelector('.stats');if(st)cio.observe(st);

// testimonial slider: auto-advance, click to advance, dots, swipe
var sl=document.getElementById('slider');if(!sl)return;
var tr=sl.querySelector('.track'),n=tr.children.length,dots=document.getElementById('dots'),i=0,tm;
for(var k=0;k<n;k++){(function(k){var b=document.createElement('button');b.setAttribute('aria-label','Testimonial '+(k+1));b.onclick=function(){go(k);auto()};dots.appendChild(b)})(k)}
function go(x){i=(x+n)%n;tr.style.transform='translateX(-'+i*100+'%)';[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===i)})}
function auto(){clearInterval(tm);tm=setInterval(function(){go(i+1)},5500)}
var sx=0;sl.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
sl.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){go(i+(d<0?1:-1));auto()}});
sl.addEventListener('click',function(e){if(e.target.closest('.dots'))return;go(i+1);auto()});
go(0);auto();
});
