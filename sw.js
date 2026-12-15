// Versão pública do aplicativo: V295. Revisão interna de cache: 33.
const CACHE='preco-certo-v33';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./jspdf.umd.min.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('preco-certo-v')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    if(e.request.mode==='navigate'){
      try{const r=await fetch(e.request);if(r.ok){await c.put(e.request,r.clone());return r}}catch(err){}
      return await c.match(e.request)||await c.match('./index.html')||Response.error();
    }
    const hit=await c.match(e.request);if(hit)return hit;
    try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch(err){return Response.error()}
  })());
});
