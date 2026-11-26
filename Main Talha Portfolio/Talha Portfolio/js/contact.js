(window.onSite=window.onSite||[]).push(function(){
var f=document.getElementById('cf');if(!f)return;var st=document.getElementById('status'),b=f.querySelector('button');
function say(c,t){st.className='status '+c;st.textContent=t}
f.addEventListener('submit',function(e){e.preventDefault();
  var d=new FormData(f),o={name:(d.get('name')||'').trim(),email:(d.get('email')||'').trim(),type:d.get('type')||'',budget:d.get('budget')||'',message:(d.get('message')||'').trim()};
  if(!o.name||!o.type||!o.budget||!o.message||!/^\S+@\S+\.\S+$/.test(o.email)){say('err','Please fill in every field with a valid email address.');return}
  b.disabled=true;say('','Sending...');
  var body=new URLSearchParams(Object.assign({'form-name':'contact'},o)).toString();
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body})
   .then(function(r){if(!r.ok)throw 0;say('ok','Thank you, '+o.name.split(' ')[0]+'! Your message has been sent. I’ll reply soon.');f.reset()})
   .catch(function(){try{var m=JSON.parse(localStorage.getItem('tp_msgs')||'[]');m.unshift({id:String(Date.now()),time:new Date().toLocaleString(),name:o.name,email:o.email,type:o.type,budget:o.budget,message:o.message});localStorage.setItem('tp_msgs',JSON.stringify(m))}catch(x){}
     say('ok','Thank you, '+o.name.split(' ')[0]+'! (Test mode: this message was saved in this browser only.)');f.reset()})
   .then(function(){b.disabled=false})});
});
