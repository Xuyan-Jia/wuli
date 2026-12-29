import {idleWork,prepareLesson} from './prepare-art.js';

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

// Load the text actually used by each style. This also covers edited spans,
// SVG labels and local unicode-range subsets in otherwise hidden panels.
function collectFonts(slide,fonts){
    const texts=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT);
    for(let node=texts.nextNode();node;node=texts.nextNode()){
        const el=node.parentElement;
        if(!node.data.trim() || el.closest('.katex,aside.notes,script,style'))continue;
        const s=getComputedStyle(el);
        const key=s.fontStyle+' '+s.fontWeight+' 32px '+s.fontFamily;
        fonts.set(key,(fonts.get(key)||'')+node.data);
    }
}

async function prepareDeck(deck,firstFrame){
    const slides=deck.getSlides(),fonts=new Map();
    const work=new Set(slides);
    let complete=true;
    function failed(error){
        complete=false;
        console.warn('课件预备未完成',error);
    }
    // The current slide and its successor take priority even after a jump.
    function* layout(){
        while(work.size){
            const active=deck.getCurrentSlide();
            const next=active?.nextElementSibling;
            const slide=work.has(active)?active:work.has(next)?next:work.values().next().value;
            work.delete(slide);
            slide.classList.add('wuli-prepared');
            yield;
            preparePanels(slide);
            yield;
            if(document.fonts)collectFonts(slide,fonts);
            // Include panel writes in this page's layout before yielding.
            void slide.offsetWidth;
            yield;
        }
    }
    const settled=task=>task.catch(failed);
    const images=Array.from(document.querySelectorAll('.slides img[src],.slides img[srcset]'));
    async function decodeImages(){
        for(const image of images){
            if(image.decode)await settled(image.decode());
        }
    }
    const math=/^KaTeX_(?:Main|Math|AMS|Size[1-4])$/;
    const formulas=document.fonts && document.querySelector('.slides .katex')
        ? Array.from(document.fonts).filter(face=>math.test(face.family) && face.status==='unloaded')
        : [];
    const [art]=await Promise.all([prepareLesson(layout()),decodeImages(),
        ...formulas.map(face=>settled(face.load()))]);
    if(art.includes(false))complete=false;
    if(document.fonts){
        await Promise.all(Array.from(fonts,([key,text])=>settled(document.fonts.load(key,text))));
        await document.fonts.ready;
    }
    // Draw once using final fonts and prepared textures. Reuse the original
    // canvas rather than allocating bitmaps for each step or animation frame.
    function* draw(){
        for(const slide of slides){
            try{firstFrame(slide)}catch(error){failed(error)}
            yield;
            void slide.offsetWidth;
            yield;
        }
    }
    await idleWork(draw());
    if(document.fonts)await document.fonts.ready;
    return complete;
}

export function lessonNavigation(deck,sync,firstFrame){
    const root=document.querySelector('.reveal');
    root.classList.add('wuli-player');
    if(root.classList.contains('instant-navigation'))indexSlides(root);
    deck.on('slidechanged',sync);
    sync();
    prepareDeck(deck,firstFrame).catch(error=>{
        console.warn('预备课件失败，将按需绘制',error);
        return false;
    }).then(complete=>{
        document.documentElement.dataset.wuliPreparation=complete?'ready':'partial';
        document.dispatchEvent(new Event('wuli-prepared'));
    });
}

// These published decks have one fixed, flat list of sections. Reveal
// asks the deck root for it many times per turn, walking every formula,
// chart and SVG. Reuse the native NodeLists only on that root. Leave
// dynamic fragment, controls and content queries with the browser.
function indexSlides(root){
    const stage=root.querySelector('.slides');
    const query=root.querySelectorAll;
    if(!stage || stage.querySelector('section section') || root.querySelectorAll('.slides').length!==1)return;
    const pages=query.call(root,'.slides>section');
    const empty=query.call(root,'.slides>section>section');
    const index=new Map([
        ['.slides>section',pages],['.slides section',pages],
        ['.slides>section>section',empty],['.slides>section.present>section',empty]
    ]);
    // A structural edit invalidates this optimization. Do not cache a
    // mutable or nested deck, even when an edit and a query share a task.
    const observer=new MutationObserver(check);
    function check(records){
        for(const record of records){
            for(const nodes of [record.addedNodes,record.removedNodes]){
                for(const node of nodes){
                    if(node.nodeType!==1)continue;
                    if(node===stage || node.matches('section,.slides') || node.querySelector('section,.slides')){
                        observer.disconnect();
                        index.clear();
                        delete root.querySelectorAll;
                        return;
                    }
                }
            }
        }
    }
    observer.observe(root,{childList:true,subtree:true});
    root.querySelectorAll=function(selector){
        if(this===root && index.has(selector)){
            check(observer.takeRecords());
            if(index.has(selector))return index.get(selector);
        }
        return query.call(this,selector);
    };
}
