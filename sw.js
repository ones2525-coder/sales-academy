const key='komatsu-academy-v2',root=self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(root))return
 e.respondWith(fetch(r).catch(async()=> (await caches.open(key)).match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true})))
}
