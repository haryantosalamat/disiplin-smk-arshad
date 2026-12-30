// App disimpan dalam telefon supaya boleh dibuka tanpa internet. Naikkan V setiap kali fail di bawah berubah.
const V='disiplin-1';
const ASAS=['./','app.css','app.js','sheet.js','manifest.webmanifest','lib/barlow.woff2','ikon/logo.png','ikon/180.png','ikon/192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ASAS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('disiplin-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
