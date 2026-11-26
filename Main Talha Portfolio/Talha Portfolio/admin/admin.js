(function(){
var API='../api.php',local=true,C,CSRF='',dirty=false,cur='dash',SITE=window.SITE;
var CATS=['Post Design','Short-Form Reels Editing','Color Grading & Sound Design'],ICONS=Object.keys(SITE.I);
function $(s){return document.querySelector(s)}
function el(t,a,c){var n=document.createElement(t);for(var k in a||{})n.setAttribute(k,a[k]);[].concat(c==null?[]:c).forEach(function(x){n.appendChild(typeof x==='string'?document.createTextNode(x):x)});return n}
function api(a,b){if(local)return lapi(a,b);var o={credentials:'same-origin',headers:{'X-CSRF':CSRF}};if(b){o.method='POST';if(b instanceof FormData)o.body=b;else{o.headers['Content-Type']='application/json';o.body=JSON.stringify(b)}}
  return fetch(API+'?action='+a,o).then(function(r){return r.json().catch(function(){return{error:'The server did not answer correctly. Is PHP enabled on your hosting?'}}).then(function(j){if(!r.ok||j.error){var er=new Error(j.error||'Error');er.status=r.status;throw er}return j})})}
function toast(m,bad){var t=$('#toast');t.textContent=m;t.className='show'+(bad?' bad':'');clearTimeout(toast.t);toast.t=setTimeout(function(){t.className=''},3400)}


var dir=null,FS=false,PG=[['index.html','home'],['portfolio.html','portfolio'],['services.html','services'],['about.html','about'],['awards.html','awards'],['contact.html','contact']];
function idb(m,k,v){return new Promise(function(res,rej){var r=indexedDB.open('tp_fs',1);r.onupgradeneeded=function(){r.result.createObjectStore('h')};r.onerror=function(){rej(r.error)};r.onsuccess=function(){var tx=r.result.transaction('h',m==='get'?'readonly':'readwrite'),s=tx.objectStore('h'),q=m==='get'?s.get(k):s.put(v,k);q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error)}}})}
function initFs(){if(!FS)return Promise.resolve();return idb('get','dir').then(function(h){if(!h)return;dir=h;return h.queryPermission({mode:'readwrite'}).then(function(p){dir.ok=p==='granted'})}).catch(function(){})}
function connect(){return window.showDirectoryPicker({mode:'readwrite'}).then(function(h){return h.getFileHandle('index.html').then(function(){return h.getDirectoryHandle('js')}).then(function(){dir=h;h.ok=true;return idb('put','dir',h)},function(){throw new Error('That is not the website folder. Please choose the main folder, the one that contains index.html, admin and js.')})})}
function reconnect(){return dir.requestPermission({mode:'readwrite'}).then(function(p){dir.ok=p==='granted';if(!dir.ok)throw new Error('Permission was not given.')})}
function dpath(path,create){var p=path.split('/'),d=Promise.resolve(dir);p.slice(0,-1).forEach(function(n){d=d.then(function(h){return h.getDirectoryHandle(n,{create:create})})});return d.then(function(h){return h.getFileHandle(p[p.length-1],{create:create})})}
function wfile(path,data){return dpath(path,true).then(function(f){return f.createWritable()}).then(function(w){return w.write(data).then(function(){return w.close()})})}
function rfile(path){return dpath(path,false).then(function(f){return f.getFile()}).then(function(f){return f.text()})}
function writeSite(b){return wfile('js/defaults.js','window.DEFAULT_CONTENT='+JSON.stringify(b)+';\n').then(function(){return wfile('data/content.json',JSON.stringify(b,null,1))}).then(function(){return PG.reduce(function(p,x){return p.then(function(){return rfile(x[0]).then(function(t){return wfile(x[0],SITE.page(t,x[1],b))})})},Promise.resolve())})}
function small(){return local&&!(dir&&dir.ok)}
function fsBanner(){var b=el('div',{class:'fsb'});b.appendChild(el('div',{},[el('b',{},'How to publish your changes to everyone'),el('ol',{class:'steps'},[el('li',{},'Make your changes, then click "Save changes".'),el('li',{},'Click "Download data.js" (blue button at the top).'),el('li',{},'In your website folder, replace the old data.js with the new one.'),el('li',{},'Upload the folder again on Netlify (Deploys, then drag and drop). Now everyone sees it.')]),el('small',{},'Until step 4, only you can see your changes, in this browser.')]));return b}
var LS={g:function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(x){return d}},s:function(k,v){localStorage.setItem(k,JSON.stringify(v))}};
function sha256js(s){s=unescape(encodeURIComponent(s));function R(n,x){return(x>>>n)|(x<<(32-n))}
  var K=[],q=[],c=2,i,b=[],o,w,a,B,C2,D,E,F,G,Hh,H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  while(K.length<64){var ok=true;for(var d=0;d<q.length;d++)if(c%q[d]===0){ok=false;break}if(ok){q.push(c);K.push(Math.floor((Math.pow(c,1/3)%1)*4294967296))}c++}
  for(i=0;i<s.length;i++)b.push(s.charCodeAt(i));var L=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);for(i=7;i>=0;i--)b.push(i>3?0:(L>>>(i*8))&255);
  for(o=0;o<b.length;o+=64){w=[];for(i=0;i<16;i++)w[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
    for(i=16;i<64;i++){var s0=R(7,w[i-15])^R(18,w[i-15])^(w[i-15]>>>3),s1=R(17,w[i-2])^R(19,w[i-2])^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
    a=H[0];B=H[1];C2=H[2];D=H[3];E=H[4];F=H[5];G=H[6];Hh=H[7];
    for(i=0;i<64;i++){var S1=R(6,E)^R(11,E)^R(25,E),ch=(E&F)^(~E&G),t1=(Hh+S1+ch+K[i]+w[i])|0,S0=R(2,a)^R(13,a)^R(22,a),mj=(a&B)^(a&C2)^(B&C2),t2=(S0+mj)|0;Hh=G;G=F;F=E;E=(D+t1)|0;D=C2;C2=B;B=a;a=(t1+t2)|0}
    H[0]=(H[0]+a)|0;H[1]=(H[1]+B)|0;H[2]=(H[2]+C2)|0;H[3]=(H[3]+D)|0;H[4]=(H[4]+E)|0;H[5]=(H[5]+F)|0;H[6]=(H[6]+G)|0;H[7]=(H[7]+Hh)|0}
  return H.map(function(x){return('00000000'+(x>>>0).toString(16)).slice(-8)}).join('')}
function sha(t){if(window.crypto&&crypto.subtle&&window.TextEncoder)return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(d){return[].map.call(new Uint8Array(d),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}).catch(function(){return sha256js(t)});return Promise.resolve(sha256js(t))}
var DEFAULT_ADMIN={user:'admin',salt:'tp1',hash:'2c78ab18b427f1112eca3b45a612d323145d27e620fb51804e6b4731f3bacc37',def:true};
function adm(){var a=(C&&C.admin)||((SITE.pick()||{}).admin)||(window.DEFAULT_CONTENT&&DEFAULT_CONTENT.admin);return(a&&a.hash&&a.salt)?a:DEFAULT_ADMIN}
function lapi(a,b){return new Promise(function(res,rej){
  function bad(m){rej(new Error(m))}
  var ad=adm();
  if(a==='me')return res({auth:sessionStorage.getItem('tp_ok')==='1',csrf:'x',defaultPw:!!ad.def});
  if(a==='login'){return sha(ad.salt+b.pass).then(function(h){if(b.user===ad.user&&h===ad.hash){sessionStorage.setItem('tp_ok','1');res({ok:1,csrf:'x',defaultPw:!!ad.def})}else bad('Wrong username or password.')})}
  if(a==='logout'){sessionStorage.removeItem('tp_ok');return res({ok:1})}
  if(sessionStorage.getItem('tp_ok')!=='1')return bad('Please log in again.');
  if(a==='save'){if(dir&&dir.ok){try{LS.s('tp_content',b)}catch(x){}return writeSite(b).then(function(){res({ok:1})},function(x){bad('Could not write to your website folder: '+x.message)})}
    try{LS.s('tp_content',b)}catch(x){return bad('Browser storage is full. Use smaller images.')}return res({ok:1,browserOnly:1})}
  if(a==='upload'&&dir&&dir.ok){var fl=b.get('file'),ex=String(fl.type.split('/')[1]||'jpg').replace('jpeg','jpg').replace(/[^a-z0-9]/g,''),nm='uploads/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+'.'+ex;return wfile(nm,fl).then(function(){res({path:nm})},function(x){bad('Could not save the image into your folder: '+x.message)})}
  if(a==='upload'){var r=new FileReader();r.onload=function(){res({path:r.result})};r.onerror=function(){bad('Could not read the image.')};return r.readAsDataURL(b.get('file'))}
  if(a==='messages')return res({items:LS.g('tp_msgs',[])});
  if(a==='msgdel'){LS.s('tp_msgs',LS.g('tp_msgs',[]).filter(function(m){return m.id!==b.id}));return res({ok:1})}
  if(a==='password'){return sha(ad.salt+b.current).then(function(h){if(h!==ad.hash)return bad('Your current password is not correct.');if(String(b.user).length<3)return bad('Username must be at least 3 characters.');if(String(b.new).length<8)return bad('New password must be at least 8 characters.');if(b.new==='Admin@123')return bad('Please choose a different password from the default one.');var sl=Math.random().toString(36).slice(2,10);return sha(sl+b.new).then(function(nh){C.admin={user:b.user,salt:sl,hash:nh,def:false};C.updated=Date.now();try{LS.s('tp_content',C)}catch(x){}res({ok:1})})})}
  bad('Unknown action')})}
function getC(){if(local)return Promise.resolve(SITE.pick());return fetch(API+'?action=content',{cache:'no-store',credentials:'same-origin'}).then(function(r){return r.json()})}
function download(){save(true).then(function(){var t='/* Your website content. Replace this file with the data.js you download from the Admin Panel. */\nwindow.DEFAULT_CONTENT='+JSON.stringify(C)+';\n',a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/javascript'}));a.download='data.js';document.body.appendChild(a);a.click();a.remove();toast('data.js downloaded. Replace the old data.js in your folder, then re-upload to Netlify.')}).catch(function(x){toast(x.message,1)})}
function showErr(t){var le=$('#le');if($('#login')&&!$('#login').hidden&&le)le.textContent=t;else toast(t,1)}
addEventListener('error',function(e){showErr('Something went wrong: '+(e.message||'unknown error'))});addEventListener('unhandledrejection',function(e){showErr((e.reason&&e.reason.message)||'Something went wrong.')});
function mark(){dirty=true;$('#dirty').textContent='Unsaved changes'}
function save(q){C.updated=Date.now();return api('save',C).then(function(j){dirty=false;$('#dirty').textContent='';if(!q)toast('Saved in this browser. Now click "Download data.js" to publish it.')}).catch(function(x){toast(x.message,1);throw x})}
function imgSrc(p){return /^(https?:|\/|data:)/.test(p||'')?p:'../'+(p||'')}
function shrink(file){return new Promise(function(res){if(!/^image\/(jpeg|png|webp)$/.test(file.type)){res(file);return}var i=new Image();i.onload=function(){var s=Math.min(1,(small()?1100:2000)/Math.max(i.width,i.height));if(s===1&&file.size<(small()?200000:1500000)){res(file);return}
  var c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.toBlob(function(b){res(b||file)},'image/jpeg',small()?.75:.88)};i.onerror=function(){res(file)};i.src=URL.createObjectURL(file)})}
function upload(file){toast('Uploading image...');return shrink(file).then(function(b){var fd=new FormData();fd.append('file',b,'upload.'+(b.type==='image/jpeg'?'jpg':b.type.split('/')[1]||'jpg'));return api('upload',fd)}).then(function(j){return j.path})}

function F(k,l,t,o){return{k:k,l:l,t:t||'text',o:o}}
function N(x){return{note:x}}
function L(k,l,lab,def,f){return{list:1,k:k,l:l,lab:lab,def:def,f:f}}
function ref(root,path){var p=path.split('.'),o=root;for(var i=0;i<p.length-1;i++){if(o[p[i]]==null)o[p[i]]={};o=o[p[i]]}return[o,p[p.length-1]]}
function fld(f,root){
  if(f.note)return el('p',{class:'note'},f.note);
  if(f.list)return list(f,root);
  var r=ref(root,f.k),o=r[0],k=r[1],w=el('div',{class:'fld'}),x;
  if(f.t==='chk'){x=el('input',{type:'checkbox'});x.checked=!!o[k];x.onchange=function(){o[k]=x.checked;mark()};w.className='fld chk';w.appendChild(x);w.appendChild(el('span',{},f.l));return w}
  w.appendChild(el('label',{},f.l));
  if(f.t==='img'){var im=el('img',{class:'prev',src:imgSrc(o[k]),alt:''}),fi=el('input',{type:'file',accept:'image/*',hidden:''}),b=el('button',{type:'button',class:'btn sm'},'Upload new image');
    b.onclick=function(){fi.click()};
    fi.onchange=function(){if(!fi.files[0])return;upload(fi.files[0]).then(function(p){o[k]=p;im.src=imgSrc(p);return save()}).catch(function(x){toast(x.message,1)})};
    w.appendChild(im);w.appendChild(b);w.appendChild(fi);return w}
  if(f.t==='area')x=el('textarea',{rows:f.rows||4});
  else if(f.t==='sel'){x=el('select');f.o.forEach(function(v){x.appendChild(el('option',{value:v},v))})}
  else x=el('input',{type:'text'});
  x.value=o[k]==null?'':o[k];x.oninput=x.onchange=function(){o[k]=x.value;mark()};w.appendChild(x);return w}
function list(f,root){var r=ref(root,f.k),o=r[0],k=r[1];if(!Array.isArray(o[k]))o[k]=[];var arr=o[k],box=el('div',{class:'list'}),openIdx=-1;
  function draw(){box.innerHTML='';
    arr.forEach(function(it,i){var d=el('details',{class:'item'}),inn=el('div',{class:'in'}),sm=el('summary',{},(f.lab(it)||'Untitled')+'');if(i===openIdx)d.open=true;
      f.f.forEach(function(ff){inn.appendChild(fld(ff,it))});
      var a=el('div',{class:'acts'});
      [['Move up',-1],['Move down',1]].forEach(function(m){var b=el('button',{type:'button'},m[0]);b.onclick=function(){var j=i+m[1];if(j<0||j>=arr.length)return;arr.splice(j,0,arr.splice(i,1)[0]);openIdx=j;mark();draw()};a.appendChild(b)});
      var del=el('button',{type:'button',class:'del'},'Remove');del.onclick=function(){if(confirm('Remove this item? This takes effect when you save.')){arr.splice(i,1);mark();draw()}};a.appendChild(del);
      inn.appendChild(a);d.appendChild(sm);d.appendChild(inn);d.addEventListener('change',function(){sm.textContent=f.lab(it)||'Untitled'});box.appendChild(d)});
    var ad=el('button',{type:'button',class:'add'},'+ Add new');ad.onclick=function(){arr.push(JSON.parse(JSON.stringify(f.def)));openIdx=arr.length-1;mark();draw()};box.appendChild(ad)}
  draw();var w=el('div',{class:'fld'});w.appendChild(el('label',{},f.l+' ('+'click an item to edit)'));w.appendChild(box);return w}
function blocks(bs){var v=el('div');bs.forEach(function(b){var s=el('div',{class:'blk'});s.appendChild(el('h2',{},b.h));b.f.forEach(function(f){s.appendChild(fld(f,C))});v.appendChild(s)});return v}

var SEC={
dash:{t:'Dashboard'},
home:{t:'Home page',d:'Hero, photo, stats, testimonials, brands',b:[
 {h:'Hero',f:[F('site.name','Site name (shown in the logo)'),F('home.hello','Small line above the headline'),F('home.title','Headline'),F('home.tagline','Tagline (press Enter for a new line)','area'),F('home.lead','Intro paragraph','area'),F('home.btn1','Main button text'),F('home.btn2','Second button text'),F('home.status','Badge on the photo'),F('images.profile','Profile photo','img')]},
 {h:'Stats counters',f:[L('home.stats','Stats',function(s){return s.label},{n:'10',suf:'+',dec:'0',label:'New stat'},[F('n','Number'),F('suf','Symbol after the number (like +)'),F('dec','Decimal places (0 or 2)'),F('label','Label')])]},
 {h:'Services preview',f:[F('home.servicesTitle','Title'),F('home.servicesSub','Subtitle'),N('The cards in this section come from your Services page. Edit them under Services.')]},
 {h:'Featured work',f:[F('home.workTitle','Title'),F('home.workSub','Subtitle'),F('home.workBtn','Button text'),N('Choose which projects appear here by ticking "Show on Home page" in Projects (the first 5 are shown).')]},
 {h:'Testimonials',f:[F('home.testiTitle','Title'),L('home.testimonials','Testimonials',function(t){return t.name},{q:'',name:'Client name',role:''},[F('q','Quote','area'),F('name','Name'),F('role','Role or company')])]},
 {h:'Brands carousel',f:[F('home.brandsTitle','Title'),L('home.brands','Brands',function(b){return b.name},{name:'New brand'},[F('name','Brand name')])]},
 {h:'Closing call to action',f:[F('home.cta.title','Title'),F('home.cta.text','Text'),F('home.cta.btn','Button text')]}]},
portfolio:{t:'Portfolio page',d:'Title and intro text',b:[{h:'Portfolio page text',f:[F('portfolio.title','Page title'),F('portfolio.sub','Intro line'),F('portfolio.ctaTitle','Bottom section title'),F('portfolio.ctaText','Bottom section text'),N('Add, edit or remove the projects themselves under Projects.')]}]},
projects:{t:'Projects',d:'Add, edit or remove portfolio projects',b:[{h:'All projects',f:[L('projects','Projects',function(p){return p.title+'  ·  '+p.cat},{id:'',cat:CATS[0],title:'New project',desc:'',long:'',img:'assets/portfolio/post-1.svg',featured:false},[F('title','Project title'),F('cat','Category','sel',CATS),F('desc','One-line description'),F('long','Longer description (shown when a visitor opens the project)','area'),F('img','Thumbnail image','img'),F('featured','Show on Home page','chk')])]}]},
about:{t:'About page',d:'Story, timeline and skills',b:[
 {h:'Story',f:[F('about.title','Headline'),F('about.lead','Intro paragraph','area'),F('images.about','About page photo','img'),L('about.story','Story sections',function(s){return s.h},{h:'New section',p:''},[F('h','Section heading'),F('p','Text (new line = new paragraph)','area')]),F('about.mission','Mission statement','area')]},
 {h:'Timeline',f:[F('about.tlTitle','Title'),F('about.tlSub','Subtitle'),L('about.timeline','Milestones',function(t){return t.t},{t:'New milestone',d:''},[F('t','Milestone'),F('d','Short description')])]},
 {h:'Skills',f:[F('about.skTitle','Title'),F('about.skSub','Subtitle'),L('about.skills','Skills',function(s){return s.n+' ('+s.v+'%)'},{n:'New skill',v:'80'},[F('n','Skill name'),F('v','Level (0 to 100)')])]},
 {h:'Bottom section',f:[F('about.ctaTitle','Title'),F('about.ctaText','Text')]}]},
services:{t:'Services & prices',d:'Add or remove services and set prices',b:[
 {h:'Page text',f:[F('services.title','Page title'),F('services.sub','Intro line'),F('services.currency','Currency symbol (like $)'),F('services.ctaTitle','Bottom section title'),F('services.ctaText','Bottom section text')]},
 {h:'Your services',f:[L('services.items','Services',function(s){return s.title+'  ·  '+(C.services.currency||'')+s.price},{title:'New service',short:'',desc:'',price:'50',unit:'per project',icon:'star'},[F('title','Service name'),F('short','One-line summary (Home page)'),F('desc','Description (Services page)','area'),F('price','Starting price (number only)'),F('unit','Price unit (like "per video")'),F('icon','Icon','sel',ICONS)])]}]},
awards:{t:'Awards',d:'Add or remove achievements',b:[
 {h:'Page text',f:[F('awards.title','Page title'),F('awards.sub','Intro line'),F('awards.ctaTitle','Bottom section title'),F('awards.ctaText','Bottom section text')]},
 {h:'Achievements',f:[L('awards.items','Awards',function(a){return a.title+'  ·  '+a.year},{year:'2026',title:'New award',by:'',why:'',icon:'trophy'},[F('title','Award name'),F('year','Year'),F('by','Given by'),F('why','Why it matters','area'),F('icon','Icon','sel',ICONS)])]}]},
contact:{t:'Contact & social',d:'Email, WhatsApp, social links, page text',b:[
 {h:'Contact details',f:[F('contact.email','Email address'),F('contact.whatsapp','WhatsApp number (leave empty to show the text below)'),F('contact.whatsappText','Text when no number is set'),F('contact.response','Response time line (leave empty to hide)')]},
 {h:'Social media links',f:[N('Leave a link empty to hide that icon everywhere on the site. Use the full address, starting with https://'),F('contact.instagram','Instagram link'),F('contact.youtube','YouTube link'),F('contact.behance','Behance link'),F('contact.linkedin','LinkedIn link')]},
 {h:'Page text',f:[F('contact.title','Page title'),F('contact.sub','Intro line'),F('contact.invite','Line above the form','area'),L('contact.budgets','Budget choices in the form',function(b){return b.name},{name:'New range'},[F('name','Budget range')])]}]}
};
var ORDER=['dash','home','portfolio','projects','about','services','awards','contact','images','themes','messages','security'];
var TITLES={images:'Images',themes:'Color themes',messages:'Messages',security:'Password & login'};

function go(id){cur=id;draw()}
function draw(){var v=$('#view');v.innerHTML='';if(local)v.appendChild(fsBanner());var PGF={home:'index.html',portfolio:'portfolio.html',projects:'portfolio.html',about:'about.html',services:'services.html',awards:'awards.html',contact:'contact.html'};$('#vw').href='../'+(PGF[cur]||'index.html');$('#vw').textContent=PGF[cur]?'View this page':'View website';$('#ttl').textContent=(SEC[cur]||{}).t||TITLES[cur];
  $('#side').innerHTML='';ORDER.forEach(function(id){var b=el('button',{class:id===cur?'on':''},(SEC[id]||{}).t||TITLES[id]);b.onclick=function(){go(id)};$('#side').appendChild(b)});
  $('#sv').style.display=(cur==='dash'||cur==='messages'||cur==='security'||cur==='themes')?'none':'';
  (V[cur]||function(v){v.appendChild(blocks(SEC[cur].b))})(v)}
var V={
dash:function(v){var g=el('div',{class:'cards'}),d={images:'Profile photo and every project thumbnail',themes:'Switch the colors of the whole website',messages:'Enquiries from your contact form',security:'Change your username and password'};
  ORDER.slice(1).forEach(function(id){var b=el('button',{class:'dc'},[el('h3',{},(SEC[id]||{}).t||TITLES[id]),el('p',{},(SEC[id]||{}).d||d[id])]);b.onclick=function(){go(id)};g.appendChild(b)});
  var rb=el('button',{class:'add',type:'button'},'Discard unpublished changes in this browser');rb.onclick=function(){if(confirm('This removes edits that you have not published yet, in this browser only. Continue?')){try{localStorage.removeItem('tp_content')}catch(x){}location.reload()}};
  v.appendChild(el('p',{class:'note'},'Pick a section to edit. Every change goes live the moment you press "Save changes".'));v.appendChild(g);v.appendChild(el('div',{style:'margin-top:26px'},[rb]))},
images:function(v){var b=[{h:'Profile photos',f:[F('images.profile','Home page photo','img'),F('images.about','About page photo','img')]},{h:'Project thumbnails (Portfolio page and Home page featured work)',f:C.projects.map(function(p){return{k:'img',l:p.title,t:'img',root:p}})}];
  var s=el('div');b.forEach(function(x){var bl=el('div',{class:'blk'});bl.appendChild(el('h2',{},x.h));x.f.forEach(function(f){bl.appendChild(fld(f,f.root||C))});s.appendChild(bl)});
  s.insertBefore(el('p',{class:'note'},'Uploading an image saves it right away. JPG, PNG, WebP or GIF. Large photos are resized automatically.'),s.firstChild);v.appendChild(s)},
themes:function(v){var g=el('div',{class:'cards'});Object.keys(SITE.T).forEach(function(k){var t=SITE.T[k],b=el('button',{class:'th'+(C.theme===k?' on':'')},[t.n+(C.theme===k?'  (active)':''),el('div',{class:'sw'},['bg','blue','vio','elec'].map(function(n){var i=el('i');i.style.background=t[n];return i}))]);
  b.onclick=function(){C.theme=k;SITE.apply(k);save().then(draw)};g.appendChild(b)});v.appendChild(el('p',{class:'note'},'Click a theme. It is saved and applied to every page of your live website immediately.'));v.appendChild(g)},
messages:function(v){v.appendChild(el('p',{class:'note'},'Loading...'));api('messages').then(function(j){v.innerHTML='';v.appendChild(el('p',{class:'note'},'Messages from your Contact page arrive in your Netlify dashboard under Forms (you can switch on email alerts there). Only test messages sent from this browser show below.'));if(!j.items.length){v.appendChild(el('p',{class:'note'},'No messages yet. Enquiries sent from your Contact page appear here.'));return}
  j.items.forEach(function(m){var d=el('button',{class:'add'},'Delete');d.onclick=function(){if(confirm('Delete this message?'))api('msgdel',{id:m.id}).then(function(){draw()})};
  v.appendChild(el('div',{class:'msg'},[el('b',{},m.name),el('small',{},'  '+m.email+'  ·  '+m.time),el('p',{},m.message),el('small',{},m.type+'  ·  Budget: '+m.budget),el('div',{class:'acts'},[d])]))})}).catch(function(x){v.innerHTML='';toast(x.message,1)})},
security:function(v){var w=el('div',{class:'blk pw'});if(window.DEFPW)w.appendChild(el('p',{class:'warn'},'You are still using the default login (admin / Admin@123). Please change it now, before your website goes live.'));
  w.appendChild(el('h2',{},'Change username and password'));var ids={};[['user','New username','text'],['cur','Current password','password'],['np','New password (at least 8 characters)','password'],['np2','Repeat new password','password']].forEach(function(f){var i=el('input',{type:f[2],autocomplete:'off'});ids[f[0]]=i;var d=el('div',{class:'fld'});d.appendChild(el('label',{},f[1]));d.appendChild(i);w.appendChild(d)});
  ids.user.value=window.UNAME||'admin';var b=el('button',{class:'btn sm'},'Update login');
  b.onclick=function(){if(ids.np.value!==ids.np2.value)return toast('The new passwords do not match.',1);api('password',{user:ids.user.value,current:ids.cur.value,new:ids.np.value}).then(function(){window.DEFPW=false;window.UNAME=ids.user.value;toast('Login updated. Now click "Download data.js" and upload your folder again so it works everywhere.');draw()}).catch(function(x){toast(x.message,1)})};
  w.appendChild(b);v.appendChild(w)}};

function boot(def){$('#login').hidden=true;$('#shell').hidden=false;window.DEFPW=def;
  (local?initFs():Promise.resolve()).then(getC).then(function(c){C=c;SITE.apply(C.theme);cur=def?'security':'dash';draw()}).catch(function(){toast('Could not load site content.',1)})}
$('#sv').onclick=function(){save()};$('#dl').onclick=download;
$('#lo').onclick=function(){api('logout',{}).then(function(){location.reload()})};
addEventListener('beforeunload',function(e){if(dirty){e.preventDefault();e.returnValue=''}});
$('#lf').onsubmit=function(ev){ev.preventDefault();$('#le').textContent='';window.UNAME=$('#lu').value;api('login',{user:$('#lu').value,pass:$('#lp').value}).then(function(j){CSRF=j.csrf;boot(j.defaultPw)}).catch(function(x){$('#le').textContent=x.message})};
lapi('me').then(function(j){if(j.auth){CSRF=j.csrf;boot(j.defaultPw)}else{$('#login').hidden=false;$('#lh').hidden=!j.defaultPw}}).catch(function(x){$('#login').hidden=false;$('#le').textContent='Problem: '+x.message});
})();
