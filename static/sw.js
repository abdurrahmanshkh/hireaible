const cacheName="hireaible-public-__VERSION__";
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.add("/offline.html"))));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
for(const key of await caches.keys())if(key.startsWith("hireaible-public-")&&key!==cacheName)await caches.delete(key);
await self.clients.claim()
})()));
self.addEventListener("fetch",event=>{
const r=event.request,url=new URL(r.url);
if(r.method!=="GET"||url.origin!==location.origin||r.mode!=="navigate")return;
event.respondWith(fetch(r).catch(async()=> (await (await caches.open(cacheName)).match("/offline.html"))||Response.error()))
});
