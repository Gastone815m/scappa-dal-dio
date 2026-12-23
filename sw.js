// tiene una copia del gioco sul dispositivo: con internet prende sempre l'ultima versione, senza si gioca da soli
const C='scappa-dio-app',F=['./index.html','./app.webmanifest','./icona-192.png','./icona-512.png','./icona-tonda.png','./icona-ipad.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const tieni=(k,r)=>caches.open(C).then(c=>c.put(k,r)).catch(()=>{});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
  if(q.mode=='navigate'&&u.origin==location.origin){const rete=fetch(u.pathname+u.search,{cache:'no-cache',redirect:'follow'}).then(r=>{if(r.ok&&!r.redirected)e.waitUntil(tieni('./index.html',r.clone()));return r});rete.catch(()=>{});
    e.waitUntil(rete.catch(()=>{}));
    e.respondWith((async()=>{const copia=await caches.match('./index.html');if(!copia)return rete;
      return Promise.race([rete.then(r=>r.status>=500?copia:r,()=>copia),new Promise(f=>setTimeout(f,8000,copia))])})());return}
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!font&&!(u.origin==location.origin&&F.some(f=>u.pathname.endsWith(f.slice(1)))))return;
  e.respondWith(caches.match(q).then(c=>c||fetch(q).then(r=>{if(r.ok||r.type=='opaque')e.waitUntil(tieni(q,r.clone()));return r})))});
