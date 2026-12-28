// Only classroom snapshots and Vite's content-addressed assets.
const root=self.registration.scope;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
    const req=event.request;
    if(req.method!=='GET'||!req.url.startsWith(root)||req.headers.has('range'))return;
    const path=req.url.slice(root.length);
    if(path.startsWith('assets/')){
        event.respondWith(caches.open('wuli-pages-1').then(async cache=>
            (await cache.match(req))||fetch(req)).catch(()=>fetch(req)));
    }else if(req.mode==='navigate' && path.startsWith('courses/')){
        event.respondWith((async()=>{
            try{
                const response=await fetch(req,{cache:'no-cache'});
                if(response.status<500)return response;
            }catch{}
            return (await (await caches.open('wuli-pages-1')).match(req,{ignoreSearch:true}))||Response.error();
        })());
    }
});
