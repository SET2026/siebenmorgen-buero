const C="smb-v1.12.0",O='smb-ocr-1';   // O: Texterkennung (3 MB), bleibt über neue Versionen hinweg; Zahl erhöhen, wenn sich lib/ocr ändert
const SHELL=['./','manifest.json','lib/jspdf.umd.min.js','lib/jspdf.plugin.autotable.min.js','lib/qrcode.js','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==O).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(q.mode!=='navigate'){e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(u.pathname.includes('/lib/ocr/')?O:C).then(x=>x.put(q,c))}return r})));return}
 const home=new URL('./',self.registration.scope).href;
 const net=fetch(q).then(r=>{if(!r.ok)return r;const c=r.clone();return caches.open(C).then(x=>x.put(home,c)).then(()=>r,()=>r)});
 e.waitUntil(net.then(()=>{},()=>{}));
 e.respondWith(new Promise(res=>{let done=false;const fin=r=>{if(!done&&r){done=true;res(r)}};
  const t=setTimeout(()=>caches.match(home).then(fin),3000);
  net.then(r=>{clearTimeout(t);fin(r)},()=>{clearTimeout(t);caches.match(home).then(r=>fin(r||Response.error()))})}))});
