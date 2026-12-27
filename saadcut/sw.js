const C='saadcut-v2-2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const req=e.request;
 if(req.mode==='navigate'){e.respondWith(fetch(req).catch(()=>caches.match('./index.html').then(r=>r||new Response('Offline',{status:503}))));return;}
 const u=new URL(req.url);
 if(/\.(png|json|ico|css|js)$/.test(u.pathname)&&!u.search){e.respondWith(caches.open(C).then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{try{c.put(req,res.clone())}catch(_){}return res;}))));}
});