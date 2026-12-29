// يفتح التطبيقات من غير نت. بيمسح نسخه القديمة هو بس، لأن أكتر من موقع على نفس العنوان
const V='bm-v41',PIC='bm-pic';
const FILES=['./','index.html','base.css','site.css','core.js','label.js','demo.js','site.js','config.js','print.js','fonts/rubik-ar.woff2','fonts/rubik-la.woff2','fonts/unb.woff2','pos/','pos/pos.js','pos/pos.css','owner/','owner/owner.js','owner/owner.css','add/','add/add.js','add/add.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bm-')&&x!==V&&x!==PIC).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/^\/i\/.*\.s$/.test(u.pathname)){e.respondWith(caches.open(PIC).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone()).catch(()=>{});return r}));return}
 if(u.origin!==location.origin||u.pathname.startsWith('/api/')||u.pathname.startsWith('/i/')||u.pathname.endsWith('/app.json'))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
