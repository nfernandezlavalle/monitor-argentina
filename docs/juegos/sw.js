const C='argeconomics-v2',F=['./','index.html','comun.css','comun.js','ministro/index.html','curva/index.html','curva/datos.js','pronostico/index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(argeconomics|manejalo)-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Primero la red, así los cambios llegan; sin conexión, la copia guardada.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
