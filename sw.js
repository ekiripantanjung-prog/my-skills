// Naikkan angka versi setiap kali isi aplikasi berubah.
const V='myskills-v8';
const FILES=['./','index.html','css/app.css','fonts/archivo.woff2','manifest.webmanifest','js/figure.js','js/poses.js','js/poses2.js','js/illus.js','js/audio.js','js/bahasa.js','js/app.js','js/data/00.js','js/data/gym.js','js/data/gym-otot.js','js/data/gym-program.js','js/data/lari.js','js/data/laga.js','js/data/presisi.js','js/data/panggung.js','js/data/bola.js','js/data/rumah.js','js/data/tambah.js','js/data/pembina.js','js/data/coding.js','js/data/inggris.js','js/data/asing.js','js/data/panas.js','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Aplikasi lama (v1 sampai v3) belum bisa memuat ulang sendiri, jadi dimuat ulang dari sini.
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(x=>x.startsWith('myskills-')&&x!==V),lama=k.some(x=>/-v[123]$/.test(x));await Promise.all(k.map(x=>caches.delete(x)));await self.clients.claim();if(lama)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
