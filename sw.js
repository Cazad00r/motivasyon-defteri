const V="44",C="md-v"+V;
const FONT=["fonts/manrope-lat.woff2","fonts/manrope-ext.woff2","fonts/dmserif-lat.woff2","fonts/dmserif-ext.woff2","fonts/dmserif-i-lat.woff2","fonts/dmserif-i-ext.woff2"];
const CORE=["index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png",...FONT];
const al=u=>fetch(new Request(u+"?s="+V,{cache:"reload"})).then(r=>{if(!r.ok)throw new Error(u);return r});
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>al(u).then(r=>c.put(u,r))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("md-v")&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* Uygulama hemen telefondaki kopyadan açılır, ağ beklenmez; sayfanın yenisi arkada indirilip bir sonraki açılışa hazırlanır */
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const sayfa=r.mode==="navigate",ad=sayfa?"index.html":u.href.split(/[?#]/)[0];
 e.respondWith(caches.open(C).then(c=>c.match(ad,{ignoreSearch:true}).then(m=>{
  const ag=()=>fetch(sayfa?new Request("index.html",{cache:"no-store"}):r).then(res=>{if(res.ok&&(sayfa||m))return c.put(ad,res.clone()).then(()=>res);return res});
  if(!m)return ag();if(sayfa)e.waitUntil(ag().catch(()=>{}));return m})))});
