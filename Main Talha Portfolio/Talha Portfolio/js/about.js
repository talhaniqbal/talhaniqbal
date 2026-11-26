(window.onSite=window.onSite||[]).push(function(){
var sk=[].slice.call(document.querySelectorAll('.sk'));
sk.forEach(function(s){s.querySelector('.bar i').style.setProperty('--w',s.dataset.v+'%')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
  var s=e.target,to=+s.dataset.v,out=s.querySelector('b'),t0=performance.now()+250;
  (function f(t){var p=Math.max(0,Math.min((t-t0)/1800,1));out.textContent=Math.round(to*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(f)})(t0);
  io.unobserve(s)})},{threshold:.15});
sk.forEach(function(s){io.observe(s)});
});
