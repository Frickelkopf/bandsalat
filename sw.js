const C='bandsalat-5',F=['./','mit.html','qr.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* Eigene Dateien: erst Netz, sonst gespeicherte Kopie. Musik und Suche laufen immer direkt. */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);const K=e.request.mode!=='navigate'?e.request:u.pathname.endsWith('/mit.html')?'mit.html':'./';if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(K,k))}return r}).catch(()=>caches.match(K)))});
