/* Loads content from the Admin Panel's data and builds every page. Also applies the colour theme. */
(function(){
var T={
charcoal:{n:'Charcoal Cinema',bg:'#16171c',panel:'#1e2028',line:'#2d303b',text:'#eceef5',mute:'#9aa0b4',blue:'#2f6bff',vio:'#8b5cf6',elec:'#2ee6ff'},
midnight:{n:'Midnight Blue',bg:'#0b1220',panel:'#111b30',line:'#1f2d4a',text:'#e8eefc',mute:'#8fa0c2',blue:'#3b82f6',vio:'#6366f1',elec:'#38bdf8'},
orange:{n:'Charcoal Orange',bg:'#17161a',panel:'#211f24',line:'#35313b',text:'#f4efe9',mute:'#a59d98',blue:'#ff7a1a',vio:'#ff4d6d',elec:'#ffc24a'},
purple:{n:'Slate Purple',bg:'#1a1822',panel:'#24212e',line:'#39344a',text:'#f0ecfa',mute:'#a39cbb',blue:'#7c5cff',vio:'#c04bff',elec:'#e0a8ff'},
emerald:{n:'Emerald Dark',bg:'#0e1916',panel:'#15241f',line:'#233a31',text:'#e9f6f1',mute:'#93aca3',blue:'#10b981',vio:'#0d9488',elec:'#6ee7b7'}};
var I={
video:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/>',
design:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
reel:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 10v4l3.5-2z"/>',
color:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
channel:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2.5v3M16 2.5v3M8 14h3M13 14h3M8 17.5h3"/>',
motion:'<circle cx="12" cy="12" r="9"/><path d="M8 14.5c1.5 2.5 6.5 2.5 8 0M9 9.5h.01M15 9.5h.01"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
trophy:'<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4v1.5A3.5 3.5 0 007.5 11M17 6h3v1.5A3.5 3.5 0 0116.5 11M12 14v4M8.5 20h7"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M9 21h6"/>'};
function rgb(h){h=h.replace('#','');return parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)}
function apply(k){var t=T[k]||T.charcoal,s=document.documentElement.style;
  ['bg','panel','line','text','mute','blue','vio','elec'].forEach(function(n){s.setProperty('--'+n,t[n]);if('bg panel blue vio elec'.indexOf(n)>-1)s.setProperty('--'+n+'-rgb',rgb(t[n]))});
  try{localStorage.setItem('theme',k)}catch(x){}}
try{apply(localStorage.getItem('theme'))}catch(x){}
var S=window.SITE={T:T,I:I,apply:apply};window.onSite=window.onSite||[];

function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function br(s){return e(s).replace(/\n/g,'<br>')}
function ico(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(I[k]||I.star)+'</svg>'}
function rv(l){return l?' rv':''}
function head(t,p,x){return '<div class="head rv"><h2>'+e(t)+'</h2>'+(p?'<p>'+e(p)+'</p>':'')+'</div>'}
function cta(t,p,b){return '<section class="wrap cta rv"><h2>'+e(t)+'</h2><p>'+e(p)+'</p><a class="btn" href="contact.html">'+e(b||'Let’s talk')+'</a></section>'}
function phead(t,p){return '<section class="phead"><h1>'+e(t)+'</h1><p>'+e(p)+'</p></section>'}
function cats(){return ['Post Design','Short-Form Reels Editing','Color Grading & Sound Design']}

var R={
home:function(C){var h=C.home,P=C.projects.filter(function(p){return p.featured}).slice(0,5),B=h.brands.map(function(b){return b.name}).filter(Boolean),L=B.slice();
  while(L.length&&L.length<10)L=L.concat(B);L=L.concat(L);
  return '<section class="hero wrap"><div class="hero-copy"><p class="hello">'+e(h.hello)+'</p><h1>'+e(h.title)+'</h1><p class="tag">'+br(h.tagline)+'</p><p class="lead">'+e(h.lead)+'</p><div class="row"><a class="btn" href="portfolio.html">'+e(h.btn1)+'</a><a class="btn ghost" href="contact.html">'+e(h.btn2)+'</a></div></div>'
  +'<figure class="photo"><div class="frame"><img src="'+e(C.images.profile)+'" alt="Portrait of '+e(C.site.name)+'" width="467" height="466"></div><figcaption>'+e(h.status)+'</figcaption></figure></section>'
  +'<section class="stats wrap rv" style="--n:'+Math.min(h.stats.length||1,4)+'">'+h.stats.map(function(s){return '<div><b data-to="'+e(s.n)+'" data-suf="'+e(s.suf)+'" data-dec="'+e(s.dec||0)+'">0</b><span>'+e(s.label)+'</span></div>'}).join('')+'</section>'
  +'<section class="wrap sec">'+head(h.servicesTitle,h.servicesSub)+'<div class="services">'+C.services.items.map(function(s){return '<article class="rv">'+ico(s.icon)+'<h3>'+e(s.title)+'</h3><p>'+e(s.short)+'</p></article>'}).join('')+'</div></section>'
  +(P.length?'<section class="wrap sec">'+head(h.workTitle,h.workSub)+'<div class="grid">'+P.map(function(p,i){return '<a href="portfolio.html" class="tile t'+(i+1)+' rv"><div class="art"><img src="'+e(p.img)+'" alt="'+e(p.title)+'" loading="lazy"></div><span>'+e(p.title)+'<small>'+e(p.cat)+'</small></span></a>'}).join('')+'</div><div class="center rv"><a class="btn" href="portfolio.html">'+e(h.workBtn)+'</a></div></section>':'')
  +(h.testimonials.length?'<section class="wrap sec"><div class="head rv"><h2>'+e(h.testiTitle)+'</h2></div><div class="slider rv" id="slider"><div class="track">'+h.testimonials.map(function(t){return '<blockquote><p>'+e(t.q)+'</p><cite>'+e(t.name)+'<small>'+e(t.role)+'</small></cite></blockquote>'}).join('')+'</div><div class="dots" id="dots"></div></div></section>':'')
  +(L.length?'<section class="brands sec rv" aria-label="Brands"><p>'+e(h.brandsTitle)+'</p><div class="marq"><div class="mt">'+L.map(function(b){return '<span>'+e(b)+'</span>'}).join('')+'</div></div></section>':'')
  +cta(h.cta.title,h.cta.text,h.cta.btn)},

portfolio:function(C){var p=C.portfolio;
  return phead(p.title,p.sub)+'<div class="tabs" id="tabs" role="tablist" aria-label="Project categories"><span class="ind" id="ind"></span><button role="tab" aria-selected="true" data-f="all">All work</button>'+cats().map(function(c){return '<button role="tab" aria-selected="false" data-f="'+e(c)+'">'+e(c)+'</button>'}).join('')+'</div>'
  +'<section class="pgrid" id="pgrid">'+C.projects.map(function(x){return '<article class="pc" tabindex="0" role="button" data-cat="'+e(x.cat)+'" data-long="'+e(x.long)+'" aria-label="Open '+e(x.title)+'"><div class="pimg"><img src="'+e(x.img)+'" alt="'+e(x.title)+' thumbnail" width="800" height="600" loading="lazy"></div><div class="pbody"><small>'+e(x.cat)+'</small><h3>'+e(x.title)+'</h3><p>'+e(x.desc)+'</p></div></article>'}).join('')+'</section>'
  +cta(p.ctaTitle,p.ctaText).replace('wrap cta','cta')
  +'<div class="lb" id="lb" role="dialog" aria-modal="true" aria-labelledby="lbt" hidden><div class="lbp"><button class="lbx" id="lbx" aria-label="Close">&times;</button><img id="lbi" alt="" width="800" height="600"><div class="lbt"><small id="lbc"></small><h3 id="lbt"></h3><p id="lbd"></p><p class="mute" id="lbl"></p><a class="btn" href="contact.html">Start a similar project</a></div></div></div>'},

services:function(C){var s=C.services,cur=s.currency||'$';
  return phead(s.title,s.sub)+'<section class="svcgrid">'+s.items.map(function(x){return '<div class="svc rv"><article class="card">'+ico(x.icon)+'<h3>'+e(x.title)+'</h3><p>'+e(x.desc)+'</p><div class="price"><small>Starting at</small><b>'+e(cur+x.price)+'</b><span>'+e(x.unit)+'</span></div><a class="btn ghost" href="contact.html">Get a quote</a></article></div>'}).join('')+'</section>'
  +cta(s.ctaTitle,s.ctaText).replace('wrap cta','cta')},

awards:function(C){var a=C.awards;
  return phead(a.title,a.sub)+'<section class="awlist">'+a.items.map(function(x){return '<div class="aw rv"><div class="yr">'+e(x.year)+'</div><article class="acard">'+ico(x.icon)+'<div><h3>'+e(x.title)+'</h3><p class="by">Given by <b>'+e(x.by)+'</b></p><p>'+e(x.why)+'</p></div></article></div>'}).join('')+'</section>'
  +cta(a.ctaTitle,a.ctaText).replace('wrap cta','cta')},

about:function(C){var a=C.about;
  return '<section class="wrap story"><figure class="photo"><div class="frame"><img src="'+e(C.images.about)+'" alt="Portrait of '+e(C.site.name)+'" width="467" height="466"></div></figure><div class="copy"><h1>'+e(a.title)+'</h1><p class="lead">'+e(a.lead)+'</p>'
  +a.story.map(function(b){return '<h2>'+e(b.h)+'</h2>'+String(b.p||'').split(/\n+/).filter(Boolean).map(function(t){return '<p>'+e(t)+'</p>'}).join('')}).join('')+'</div></section>'
  +'<section class="wrap mission rv"><p>'+e(a.mission)+'</p></section>'
  +'<section class="wrap sec">'+head(a.tlTitle,a.tlSub)+'<ol class="tl">'+a.timeline.map(function(t){return '<li class="rv"><span class="dot"></span><div><h3>'+e(t.t)+'</h3><p>'+e(t.d)+'</p></div></li>'}).join('')+'</ol></section>'
  +'<section class="wrap sec">'+head(a.skTitle,a.skSub)+'<div class="skills">'+a.skills.map(function(k){return '<div class="sk rv" data-v="'+e(k.v)+'"><div class="top"><h3>'+e(k.n)+'</h3><b>0%</b></div><div class="bar"><i></i></div></div>'}).join('')+'</div></section>'
  +cta(a.ctaTitle,a.ctaText)},

contact:function(C){var c=C.contact,d=String(c.whatsapp||'').replace(/\D/g,''),
  so=[['instagram','Instagram',ico2('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>')],['youtube','YouTube',ico2('<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>')],['behance','Behance','Be'],['linkedin','LinkedIn','In']].filter(function(x){return c[x[0]]});
  function ico2(p){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'}
  var ty=C.services.items.map(function(s){return s.title}).concat('Something else'),ic=function(p){return '<span>'+ico2(p)+'</span>'};
  return phead(c.title,c.sub)+'<section class="cgrid"><aside class="info">'
  +'<div class="ic rv">'+ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')+'<div><small>Email</small><a href="mailto:'+e(c.email)+'">'+e(c.email)+'</a></div></div>'
  +'<div class="ic rv">'+ic('<path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.8-1z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/>')+'<div><small>WhatsApp</small>'+(d?'<a class="wa" href="https://wa.me/'+d+'" target="_blank" rel="noopener">'+e(c.whatsapp)+'</a>':'<p>'+e(c.whatsappText)+'</p>')+'</div></div>'
  +(c.response?'<div class="ic rv">'+ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')+'<div><small>Response time</small><p>'+e(c.response)+'</p></div></div>':'')
  +(so.length?'<div class="soc2 rv"><small>Find me online</small><div>'+so.map(function(x){return '<a'+(x[2].length<3?' class="t"':'')+' href="'+e(c[x[0]])+'" target="_blank" rel="noopener" aria-label="'+x[1]+'">'+x[2]+'</a>'}).join('')+'</div></div>':'')
  +'</aside><div class="fcard rv"><p class="invite">'+e(c.invite)+'</p><form id="cf" novalidate>'
  +'<div class="two"><div class="f"><input id="name" name="name" type="text" placeholder=" " required autocomplete="name"><label for="name">Name</label></div><div class="f"><input id="email" name="email" type="email" placeholder=" " required autocomplete="email"><label for="email">Email</label></div></div>'
  +'<div class="two"><div class="f s"><select id="type" name="type" required><option value="" disabled selected></option>'+ty.map(function(t){return '<option>'+e(t)+'</option>'}).join('')+'</select><label for="type">Project type</label></div>'
  +'<div class="f s"><select id="budget" name="budget" required><option value="" disabled selected></option>'+c.budgets.map(function(b){return '<option>'+e(b.name)+'</option>'}).join('')+'</select><label for="budget">Budget</label></div></div>'
  +'<div class="f"><textarea id="msg" name="message" rows="6" placeholder=" " required></textarea><label for="msg">Message</label></div><button class="btn" type="submit">Send message</button><p class="status" id="status" role="status" aria-live="polite"></p></form></div></section>'}
};

function foot(C){var c=C.contact,s=[['instagram','Ig','Instagram'],['behance','Be','Behance'],['linkedin','In','LinkedIn'],['youtube','Yt','YouTube']].filter(function(x){return c[x[0]]});
  return '<a class="logo" href="index.html">'+e(C.site.name)+'<span>.</span></a><nav><a href="index.html">Home</a><a href="portfolio.html">Portfolio</a><a href="services.html">Services</a><a href="about.html">About</a><a href="awards.html">Awards</a><a href="contact.html">Contact</a></nav><div class="soc">'
  +s.map(function(x){return '<a href="'+e(c[x[0]])+'" target="_blank" rel="noopener" aria-label="'+x[2]+'">'+x[1]+'</a>'}).join('')+'</div><small>© <span id="yr">'+new Date().getFullYear()+'</span> '+e(C.site.name)+'. All rights reserved.</small>'}

function fill(d,s){if(d===null||typeof d!=='object'||Array.isArray(d))return s==null?d:s;if(s===null||typeof s!=='object'||Array.isArray(s))return d;var o={},k;for(k in s)o[k]=s[k];for(k in d)o[k]=(k in s)?fill(d[k],s[k]):d[k];return o}
function pick(){var d=window.DEFAULT_CONTENT||{},s=null;try{s=JSON.parse(localStorage.getItem('tp_content'))}catch(x){}
  var use=s&&typeof s==='object'&&s.home&&s.build===d.build&&(s.updated||0)>(d.updated||0);
  return JSON.parse(JSON.stringify(use?fill(d,s):d))}
/* Builds the finished HTML of a page, so the real .html file itself contains the edited content. */
function page(src,pg,C){var m=R[pg](C),cls=(pg==='home'||pg==='about')?'':' class="wrap"';
  src=src.replace(/<main id="app"[^>]*>[\s\S]*?<\/main>/,function(){return '<main id="app" data-page="'+pg+'"'+cls+' data-v="'+C.updated+'">'+m+'</main>'});
  src=src.replace(/<footer class="foot wrap" id="foot">[\s\S]*?<\/footer>/,function(){return '<footer class="foot wrap" id="foot">'+foot(C)+'</footer>'});
  src=src.replace(/(<header class="nav"[\s\S]*?<a class="logo" href="index.html">)[\s\S]*?(<\/a>)/,function(a,b,c){return b+e(C.site.name)+'<span>.</span>'+c});
  return src}
S.pick=pick;S.page=page;
function run(){[].forEach.call(window.onSite,function(f){try{f()}catch(x){console.error(x)}})}
function get(){S.mode='local';return Promise.resolve(pick())}
function load(){var app=document.getElementById('app');if(!app||!app.dataset.page){return}
  get().then(function(C){
    S.C=C;apply(C.theme);var pg=app.dataset.page;
    if(!(app.dataset.v&&app.dataset.v===String(C.updated))){ /* page file is out of date: rebuild it in the browser */
      var html;try{html=R[pg](C)}catch(x){console.error(x);C=S.C=JSON.parse(JSON.stringify(window.DEFAULT_CONTENT));html=R[pg](C)}
      app.className=(pg==='home'||pg==='about')?'':'wrap';app.innerHTML=html;
      var f=document.getElementById('foot');if(f)f.innerHTML=foot(C);
      [].forEach.call(document.querySelectorAll('.logo'),function(a){a.innerHTML=e(C.site.name)+'<span>.</span>'})}
  }).catch(function(x){console.error('Could not load site content',x);if(!app.children.length){var m=document.createElement('p');m.style.cssText='padding:140px 6% 60px;text-align:center;color:#9aa0b4';m.textContent='Could not load the site content.';app.appendChild(m)}}).then(run)}
document.addEventListener('DOMContentLoaded',load);
})();
