const C='argeconomics-v8',F=['./','index.html','comun.css','azar.js','2027/index.html','2018/index.html','1959/index.html','1952/index.html','2023/index.html','1985/index.html','1975/index.html','1890/index.html','2001/index.html','1989/index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(argeconomics|manejalo)-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Primero la red, así los cambios llegan; sin conexión, la copia guardada.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!(e.request.url.startsWith(self.registration.scope)||/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(e.request.url)))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
