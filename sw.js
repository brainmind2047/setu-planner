const C='setu-v10';const SHELL=['./','index.html','manifest.json','bma-mark.svg','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.pathname.startsWith('/__/')||u.hostname.includes('googleapis.com')&&!u.hostname.startsWith('fonts')||u.hostname.includes('firebase'))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
 if(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname.startsWith('fonts.')){e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>m);return m||f}))}});
