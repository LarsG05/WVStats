const CACHE='korfbal-pwa-wvstats-v19';
const ROOT=new URL('./',self.location.href);
const FILES=['./','./index.html','./manifest.webmanifest','./pwa.js','./icon-192.png','./icon-512.png','./icon-maskable.png','./brand-logo.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('korfbal-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url); if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}
 if(FILES.some(f=>new URL(f,ROOT).href===u.href))event.respondWith(caches.open(CACHE).then(async c=>(await c.match(req))||fetch(req)));
});