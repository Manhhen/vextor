(()=>{
 if(!/^https?:$/.test(location.protocol)||location.pathname.startsWith('/quan-tri')||location.pathname.startsWith('/dashboard'))return;
 let id=crypto.randomUUID();
 try{const old=localStorage.getItem('vx-browser-id');if(old&&/^[a-f0-9-]{36}$/.test(old))id=old;else localStorage.setItem('vx-browser-id',id)}catch{}
 function log(event,key=''){
  fetch('/api/vx-events',{method:'POST',credentials:'omit',mode:'same-origin',referrerPolicy:'no-referrer',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({id,event,key})}).catch(()=>{});
 }
 window.vxEvent=log;log('visit');
 setInterval(()=>{if(!document.hidden)log('pulse')},60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)log('pulse')});
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('#cp-run,#cp-grade');
  if(b&&!b.disabled)log(b.id==='cp-run'?'run':'submit');
 },true);
})();
