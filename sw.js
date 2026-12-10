const CACHE='ugoki-shell-v15';
const ENTRY=new URL('./index.html',self.location.href).href;
const HOME=new URL('./',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);const response=await fetch(ENTRY,{cache:'reload'});if(!response.ok)throw Error('cache failed');await cache.put(ENTRY,response.clone());await cache.put(HOME,response);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('ugoki-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{if(event.request.mode!=='navigate'||![ENTRY,HOME].includes(event.request.url.split('?')[0]))return;event.respondWith((async()=>{try{const response=await fetch(event.request);if(response.ok)return response}catch{}return (await caches.open(CACHE)).match(ENTRY)})())});
