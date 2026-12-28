// Prepare text panels, including formulas next to controls. Leave native
// Reveal fragments, live diagrams and media under their original owners.
const copy='article,div,p,h1,h2,h3,li,blockquote,footer';
const interactive='a,video,audio,canvas,iframe,.fragment,[contenteditable],svg:not(.katex svg)';

function preparePanels(slide){
    if(!CSS.supports('display','revert-layer'))return;
    const panels=[];
    for(const el of slide.querySelectorAll(copy)){
        if(el.hasAttribute('data-wuli-panel')||(el.style.display && el.style.display!=='none')||
           el.closest('aside.notes,.fragment,.katex,svg,[data-no-prelayout],.fl-text')||
           !el.textContent.trim()||getComputedStyle(el).display!=='none')continue;
        if(el.querySelector(interactive))continue;
        if(el.querySelector('button,input,textarea,select') && !el.querySelector('.katex'))continue;
        panels.push(el);
    }
    // Batch writes after all reads. The cascade will handle subsequent steps.
    for(const el of panels)el.dataset.wuliPanel=el.hidden?'hidden':el.style.display==='none'?'inline':'step';
}

export function lessonNavigation(deck,sync){
    // Keep only the incoming and outgoing slide laid out. CSS continues
    // to hide those neighbors from the screen and from pointer input.
    const phone=document.querySelector('.reveal.instant-navigation');
    let neighbors=[];
    function prepareNeighbors(slide){
        if(!phone)return;
        const pair=[slide.previousElementSibling,slide.nextElementSibling].filter(el=>el?.matches('section'));
        for(const el of neighbors)if(!pair.includes(el))el.classList.remove('wuli-neighbor');
        for(const el of pair)if(!neighbors.includes(el))el.classList.add('wuli-neighbor');
        neighbors=pair;
    }
    const prepared=new WeakSet();
    let pending;
    const idle=window.requestIdleCallback
        ? callback=>requestIdleCallback(callback,{timeout:500})
        : callback=>setTimeout(callback,90);
    const cancel=window.cancelIdleCallback?token=>cancelIdleCallback(token):clearTimeout;
    function warm(){
        sync();
        if(pending!==undefined)cancel(pending);
        const current=deck.getCurrentSlide();
        if(!current)return;
        pending=idle(()=>{
            if(current!==deck.getCurrentSlide())return;
            prepareNeighbors(current);
            if(!prepared.has(current)){
                preparePanels(current);
                prepared.add(current);
            }
            const next=current.nextElementSibling;
            if(!next)return;
            pending=idle(()=>{
                if(current!==deck.getCurrentSlide())return;
                for(const img of next.querySelectorAll('img[src]'))img.decode().catch(()=>{});
                for(const el of next.querySelectorAll('h1,h2,h3,p')){
                    const s=getComputedStyle(el);
                    document.fonts.load(s.fontWeight+' '+s.fontSize+' '+s.fontFamily,el.textContent).catch(()=>{});
                }
            });
        });
    }
    deck.on('slidechanged',warm);
    warm();
}
