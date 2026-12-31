const version='bep-lhl-2';
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./icon.png','./peer.min.js','./manifest.webmanifest',...Array.from({length:9},(_,i)=>'./food'+i+'.jpg')])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{let r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;e.respondWith(fetch(r).then(async res=>{if(res.ok)await (await caches.open(version)).put(r,res.clone());return res}).catch(async()=>await caches.match(r)||await caches.match('./')))}
