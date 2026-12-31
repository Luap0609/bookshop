// Newest version from the web first, the saved copy when offline
const C='bookshop',F=['./','index.html','inhalt.js','gloock.woff2','figtree.woff2','newsreader.woff2','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);try{const a=await Promise.race([fetch(r.url,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,5000))]);if(a.ok)c.put(r.url,a.clone());return a}catch{return await c.match(r.url,{ignoreSearch:true})||await c.match('./')||Response.error()}})())});
