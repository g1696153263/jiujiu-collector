const key='jj-collector-799f1f8f4f898f', paths=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./touch.png','./qr.png'];
const allowed=new Set(paths.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(key);
  await cache.addAll(paths.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('jj-collector-')&&name!==key)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!allowed.has(e.request.url))return;
 e.respondWith((async()=>{const c=await caches.open(key);return (await c.match(e.request))||fetch(e.request)})());
});