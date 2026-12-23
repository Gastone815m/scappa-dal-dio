// versione 9d692b08bb: il gioco si apre subito dalla copia sul dispositivo; gli aggiornamenti li scarica la schermata di caricamento
const C='scappa-dio-app',F=['./index.html','./app.webmanifest','./icona-192.png','./icona-512.png','./icona-tonda.png','./icona-ipad.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const tieni=(k,r)=>caches.open(C).then(c=>c.put(k,r)).catch(()=>{});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(q.method!='GET')return;
  if(q.mode=='navigate'){if(u.origin==location.origin&&/\/(index\.html)?$/.test(u.pathname))e.respondWith(caches.match('./index.html').then(c=>c||fetch(q)));return}
  if(!font&&(u.search||u.origin!=location.origin||!F.some(f=>u.pathname.endsWith(f.slice(1)))))return;
  e.respondWith(caches.match(q).then(c=>c||fetch(q).then(r=>{if(r.ok||r.type=='opaque')e.waitUntil(tieni(q,r.clone()));return r})))});
