// Bei jeder Änderung an der App die Nummer erhöhen.
const C='base-v1',F=['./','index.html','app.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const good=r=>r&&r.ok&&!r.redirected&&r.type==='basic';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('base-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const nav=e.request.mode==='navigate',hit=await c.match(nav?'index.html':e.request,{ignoreSearch:true});if(hit)return hit;return fetch(e.request)}))});
