async function prepare(files,version){
    const base=new URL('../../../',location.href);
    const page=new URL(location.pathname,base);
    const status=document.createElement('output');
    status.setAttribute('role','status');
    status.style.cssText='position:fixed;right:1rem;top:1rem;z-index:99999;color:#fff;background:#10222eee;border-radius:6px;padding:6px 12px;font:14px system-ui;pointer-events:none';
    document.body.append(status);
    const show=(state,text)=>{
        document.documentElement.dataset.offline=state;
        status.textContent=text;
    };
    show('loading','正在准备离线课件…');
    try{
        if(!navigator.serviceWorker.controller)await navigator.serviceWorker.register(new URL('sw.js',base));
        else if(navigator.onLine)navigator.serviceWorker.register(new URL('sw.js',base)).catch(()=>{});
        await navigator.serviceWorker.ready;
        const cache=await caches.open('wuli-pages-1');
        const read=async url=>{
            const response=await fetch(url,{priority:'low',cache:url===page?'no-cache':'default'});
            if(!response.ok||response.redirected)throw Error(url);
            return response;
        };
        const old=await cache.match(page);
        const current=old?.headers.get('X-Wuli-Version')===version;
        let done=0, next=0;
        async function warm(){
            while(next<files.length){
                const url=new URL(files[next++],base);
                if(!await cache.match(url)){
                    const resource=await read(url);
                    await cache.put(url,resource);
                }
                if(status.isConnected&&document.documentElement.dataset.offline==='loading')show('loading','正在缓存 '+Math.floor(99*++done/files.length)+'%');
            }
        }
        await Promise.all(Array.from({length:4},warm));
        if(!current){
            const html=await (await read(page)).text();
            if(!html.includes('data-build="'+version+'"'))throw Error('版本已更新，请刷新');
            await cache.put(page,new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','X-Wuli-Version':version}}));
        }
        // The cache contains bytes, not decoded font faces. Prepare the
        // common math faces from the local cache before announcing readiness.
        // Do not block the slide player or eagerly load the CJK font library.
        if(document.fonts && document.querySelector('.instant-navigation .katex')){
            const math=/^KaTeX_(?:Main|Math|AMS|Size[1-4])$/;
            const fonts=Array.from(document.fonts).filter(face=>
                math.test(face.family) && face.status==='unloaded');
            await Promise.all(fonts.map(face=>face.load().catch(()=>{})));
        }
        show('ready','✓ 本节可离线播放');
    }catch(error){
        console.warn('离线准备失败',error);
        show('error','本节缓存未完成');
        window.addEventListener('online',()=>prepare(files,version),{once:true});
    }
    setTimeout(()=>status.remove(),3200);
}
