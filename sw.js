const C="scripturi-ed4597a722",F=["./","manifest.webmanifest","icon-192.png","icon-512.png","demo/"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("scripturi-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Întâi rețeaua, ca să vezi mereu ultima versiune; fără semnal, copia salvată.
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
const nav=r.mode==="navigate",cheie=nav?(new URL(r.url).pathname.includes("/demo/")?"demo/":"./"):r;
e.respondWith(Promise.race([fetch(r,nav?{cache:"no-cache"}:{}),new Promise((_,x)=>setTimeout(()=>x(new Error("lent")),4000))]).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(cheie,k)))}return a}).catch(()=>caches.match(cheie).then(a=>a||fetch(r))))});
