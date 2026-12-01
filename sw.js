const CACHE='tripmate-pwa-v26';
const IMAGE_CACHE='tripmate-images-v1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./tripmate-logo.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE&&key!==IMAGE_CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin===self.location.origin){
    event.respondWith(caches.match(request).then(hit=>hit||fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
      return response;
    }).catch(()=>caches.match('./index.html'))));
    return;
  }
  if(request.destination==='image'&&url.hostname==='upload.wikimedia.org'){
    event.respondWith(caches.open(IMAGE_CACHE).then(cache=>cache.match(request).then(hit=>hit||fetch(request).then(response=>{
      if(response.ok||response.type==='opaque')cache.put(request,response.clone());
      return response;
    }).catch(()=>cache.match(request)))));
  }
});
