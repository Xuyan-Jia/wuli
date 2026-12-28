// Start costly decoration when a section opens, independent of navigation.
// Yield between short batches of rows so even a direct jump stays responsive.
// Keep print/export and the editor deterministic.
export function prepareArt(generate,done=()=>{}){
    const mobile=!import.meta.env.DEV && !new URLSearchParams(location.search).has('wuli-pdf')
        && matchMedia('(pointer:coarse), (hover:none) and (max-width:1100px)').matches;
    if(!mobile)return false;
    const rows=generate();
    function work(){
        const end=performance.now()+3;
        do{
            const next=rows.next();
            if(next.done){done(next.value);return;}
        }while(performance.now()<end);
        schedule();
    }
    function schedule(){
        if(window.requestIdleCallback)requestIdleCallback(work,{timeout:40});
        else setTimeout(work,0);
    }
    schedule();
    return true;
}

export function finishArt(rows){
    let result;
    do result=rows.next();while(!result.done);
    return result.value;
}
