// Share a single idle budget across the slide layouts and all artwork.
// Never start another batch during a touch. Navigation never awaits this queue.
const queue=[];
let scheduled=false,contact=false;

function schedule(){
    if(contact || scheduled || !queue.length)return;
    scheduled=true;
    if(window.requestIdleCallback)requestIdleCallback(work,{timeout:150});
    else setTimeout(work,16);
}
function work(deadline){
    scheduled=false;
    if(contact || !queue.length)return;
    const end=performance.now()+4;
    do {
        const job=queue.shift();
        try{
            const step=job.rows.next();
            if(step.done)job.resolve(step.value);
            else queue.push(job);
        }catch(error){job.reject(error)}
    }while(queue.length && performance.now()<end && (!deadline || deadline.timeRemaining()>2));
    schedule();
}
function checkContact(e){
    contact=e.touches.length>0;
    if(!contact)schedule();
}
export function idleWork(rows){
    const job=new Promise((resolve,reject)=>queue.push({rows,resolve,reject}));
    schedule();
    return job;
}

const artwork=[];
export function prepareArt(generate,done=()=>{},font){
    if(import.meta.env.DEV || new URLSearchParams(location.search).has('wuli-pdf') ||
        !document.querySelector('.reveal.instant-navigation'))return false;
    const start=()=>idleWork(generate());
    const work=font && document.fonts ? document.fonts.load(font).then(start) : start();
    artwork.push(work.then(done).catch(error=>{
        console.warn('插图预备失败',error);
        return false;
    }));
    return true;
}

export function prepareLesson(rows){
    for(const type of ['touchstart','touchend','touchcancel'])
        document.addEventListener(type,checkContact,{passive:true,capture:true});
    // The lesson's mounts run after createSlides resolves, before the first idle callback.
    return idleWork(rows).then(()=>Promise.all(artwork));
}

export function finishArt(rows){
    let result;
    do result=rows.next();while(!result.done);
    return result.value;
}
