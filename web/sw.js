// Sayfa önce ağdan (güncel sürüm), ağ yoksa veya 3 sn'de cevap vermezse önbellekten; diğer dosyalar önbellekten gelir.
// Yazı tipi veya simge değişirse sürümü artır.
const C='kablo-kesit-1.3.0',F=['./','yeni.html','tema.css','manifest.webmanifest','icon-192.png','icon-512.png','fonts.css',
...['latin','latin-ext'].flatMap(s=>[...[400,500,600].map(w=>`fonts/barlow-${s}-${w}-normal.woff2`),...[600,700].map(w=>`fonts/barlow-semi-condensed-${s}-${w}-normal.woff2`)])];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kablo-kesit-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){const p=new URL(r.url).pathname,k=p==='/'||p==='/index.html'?'./':p==='/yeni'||p==='/yeni.html'?'yeni.html':null;
  if(k)e.respondWith(fetch(r,{signal:AbortSignal.timeout(3000)}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(k,y))}return x}).catch(()=>caches.match(k).then(x=>x||fetch(r))))}
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
