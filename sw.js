const C='lp-v3';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||/\.mp4$/.test(u.pathname)||/\.apk$/.test(u.pathname))return;
  if(e.request.headers.has('range')){e.respondWith(caches.match(u.href).then(r=>r||fetch(e.request)));return;} /* one sentence out of a sound file */
  const isAsset=/\/(audio|img)\//.test(u.pathname);
  e.respondWith(isAsset
    ? caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;}))
    : fetch(e.request).then(res=>{if(res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;}).catch(()=>caches.match(e.request)));
});
/* ---- daily reminders (Firebase Cloud Messaging push) ---- */
self.addEventListener('push',e=>{
  let d={};try{const j=e.data?e.data.json():{};d=Object.assign({},j.notification||{},j.data||{});}catch(x){d={body:e.data?e.data.text():''};}
  const title=d.title||'Lingo Planet';
  e.waitUntil(self.registration.showNotification(title,{body:d.body||'',icon:'img/icon-192.png',badge:'img/icon-192.png',tag:d.tag||'lp',renotify:true,lang:'ar',dir:'auto',data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  let url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;if(!url.startsWith(self.registration.scope))url=self.registration.scope;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{
    for(const w of ws){if(w.url.startsWith(self.registration.scope)&&'focus' in w){w.navigate(url).catch(()=>{});return w.focus();}}
    return clients.openWindow(url);}));
});
