const V='web-453da7ded2',F=["./","s1.bin","s2.bin","s3.bin","s4.bin","s5.bin","s0.bin","page.bin","three.js","icon.png"]
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))}
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('web-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))}
