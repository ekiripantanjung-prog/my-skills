// Naikkan angka versi setiap kali isi aplikasi berubah.
const V='myskills-v3';
const FILES=['./','index.html','css/app.css','fonts/archivo.woff2','manifest.webmanifest','js/figure.js','js/poses.js','js/illus.js','js/audio.js','js/app.js','js/data/00.js','js/data/gym.js','js/data/gym-otot.js','js/data/gym-program.js','js/data/lari.js','js/data/laga.js','js/data/presisi.js','js/data/panggung.js','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('myskills-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
