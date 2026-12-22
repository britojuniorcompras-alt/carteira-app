/* Faz a carteira abrir sem internet */
const V='carteira-1',A=['./','manifest.json','logo.png','icone-192.png','lib/supabase.js','lib/qrcode.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carteira-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;const k=e.request.mode==='navigate'?self.registration.scope:e.request;
e.respondWith((async()=>{const c=await caches.open(V),g=await c.match(k,{ignoreSearch:true}),r=fetch(e.request).then(x=>{if(x.ok)c.put(k,x.clone());return x});if(!g)return r;r.catch(()=>{});return Promise.race([r.catch(()=>g),new Promise(s=>setTimeout(()=>s(g),2500))])})())});
