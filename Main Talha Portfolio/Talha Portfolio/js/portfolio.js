(window.onSite=window.onSite||[]).push(function(){
var tabs=document.getElementById('tabs'),ind=document.getElementById('ind'),btns=[].slice.call(tabs.querySelectorAll('button')),
cards=[].slice.call(document.querySelectorAll('.pc')),lb=document.getElementById('lb'),last,busy=false;

function place(b){ind.style.left=b.offsetLeft+'px';ind.style.top=b.offsetTop+'px';ind.style.width=b.offsetWidth+'px';ind.style.height=b.offsetHeight+'px'}
function active(){return tabs.querySelector('[aria-selected=true]')}
addEventListener('resize',function(){place(active())});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(active())});
place(active());

// staggered reveal on scroll (delay by column so late rows are not slow)
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
  var el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(function(){el.style.setProperty('--dl','0s')},1600)}})},{threshold:.12});
function reveal(){var v=cards.filter(function(c){return !c.hidden});
  v.forEach(function(c,i){c.classList.remove('in','out');c.style.setProperty('--dl',(i%3)*0.12+'s');io.unobserve(c);io.observe(c)})}
reveal();

// filter: fade out, reorder, fade in again
btns.forEach(function(b){b.addEventListener('click',function(){
  if(busy||b===active())return;busy=true;
  btns.forEach(function(x){x.setAttribute('aria-selected',x===b)});place(b);if(tabs.scrollWidth>tabs.clientWidth)tabs.scrollTo({left:b.offsetLeft-24,behavior:'smooth'});
  var f=b.dataset.f;cards.forEach(function(c){c.classList.add('out')});
  setTimeout(function(){cards.forEach(function(c){c.hidden=!(f==='all'||c.dataset.cat===f)});reveal();busy=false},280)})});

// lightbox
function open(c){last=c;var t=c.querySelector('h3').textContent;
  document.getElementById('lbi').src=c.querySelector('img').src;document.getElementById('lbi').alt=t+' preview';
  document.getElementById('lbc').textContent=c.dataset.cat;document.getElementById('lbt').textContent=t;
  document.getElementById('lbd').textContent=c.querySelector('p').textContent;document.getElementById('lbl').textContent=c.dataset.long;
  lb.hidden=false;document.body.classList.add('lock');requestAnimationFrame(function(){lb.classList.add('open');document.getElementById('lbx').focus()})}
function close(){lb.classList.remove('open');document.body.classList.remove('lock');setTimeout(function(){lb.hidden=true;if(last)last.focus()},350)}
cards.forEach(function(c){c.addEventListener('click',function(){open(c)});c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(c)}})});
document.getElementById('lbx').addEventListener('click',close);
lb.addEventListener('click',function(e){if(e.target===lb)close()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()});
});
