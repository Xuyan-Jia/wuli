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
        // A shrink-to-fit box with no visible children may start at zero
        // width. Laying out a 100% wide panel there splits text and fractions
        // into vertical stacks. Keep native hiding until it has a real box.
        if(!el.parentElement.clientWidth)continue;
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
            // The editor needs the original visibility of each panel for
            // selection. Load the same fonts and artwork in both modes.
            if(firstFrame){
                slide.classList.add('wuli-prepared');
                yield;
                preparePanels(slide);
                yield;
            }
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
    if(firstFrame)await idleWork(draw());
    if(document.fonts)await document.fonts.ready;
    return complete;
}

export function lessonNavigation(deck,sync,firstFrame,engine){
    const root=document.querySelector('.reveal');
    root.classList.add('wuli-player');
    if(engine)indexTurns(deck,engine,root);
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

// Only the mobile, fixed-stage classroom player uses this plan. Keep Reveal
// in charge of content, events, URL, accessibility and the current index.
// Jumps, keyboard, overview and unsupported decks keep native navigation.
function indexTurns(deck,engine,root){
    const stage=deck.getSlidesElement(),config=deck.getConfig();
    if(!engine.fragments?.update || !engine.location?.writeURL ||
        !engine.backgrounds?.bubbleSlideContrastClassToElement || !engine.getStatusText || !deck.setCurrentScrollPage ||
        config.rtl || config.loop || config.autoSlide || !config.fragments ||
        config.controls || config.progress || config.slideNumber || config.showNotes ||
        config.transition!=='none' || config.backgroundTransition!=='none' ||
        stage.querySelector('section section,section[data-state],section[data-visibility],[data-auto-animate],.fragment.disabled,'+
            '[data-src],iframe,video,audio,[data-background],[data-background-image],'+
            '[data-background-video],[data-background-iframe],.r-fit-text'))return;

    const pages=deck.getSlides().map((slide,h)=>{
        const groups=[];
        for(const el of slide.querySelectorAll('.fragment')){
            const i=Number(el.dataset.fragmentIndex);
            if(!Number.isInteger(i) || i<0)return null;
            (groups[i]??=[]).push(el);
        }
        const background=deck.getSlideBackground(slide);
        // Each edge is shared by a forward tap and its matching reverse.
        const edges=groups.map((group,i)=>i?groups[i-1].concat(group):group);
        return background && {slide,h,groups,edges,background};
    });
    if(pages.some(page=>!page))return;
    const bySlide=new Map(pages.map(page=>[page.slide,page]));
    const {next,prev,availableFragments}=deck;
    // Most lesson fragments are empty step markers. Reading computed style
    // on these forces synchronous layout for an empty announcement. Leave
    // real text, diagrams and media to Reveal's accessibility code.
    const statusText=engine.getStatusText;
    engine.getStatusText=node=>node?.nodeType===1 && !node.hasChildNodes() &&
        (node.tagName==='SPAN'||node.tagName==='DIV') && node.classList.contains('fragment')
        ? '' : statusText(node);
    deck.availableFragments=()=>{
        const page=bySlide.get(deck.getCurrentSlide());
        if(!page || deck.isOverview() || deck.isScrollView())return availableFragments();
        const i=Number(page.slide.dataset.fragment??-1);
        return {prev:i>=0,next:i+1<page.groups.length};
    };

    // A live edit that changes the sequence invalidates the entire plan.
    // Drain pending mutations too, including edits in this very JS task.
    let valid=true;
    const observer=new MutationObserver(check);
    function check(records){
        for(const record of records){
            for(const nodes of [record.addedNodes,record.removedNodes]){
                for(const node of nodes){
                    if(node.nodeType!==1)continue;
                    if(node.matches('section,.slides,.fragment') ||
                       (node.childElementCount && node.querySelector('section,.slides,.fragment'))){
                        valid=false;
                        observer.disconnect();
                        deck.next=next;
                        deck.prev=prev;
                        deck.availableFragments=availableFragments;
                        engine.getStatusText=statusText;
                        return;
                    }
                }
            }
        }
    }
    observer.observe(root,{childList:true,subtree:true});
    function turn(direction){
        check(observer.takeRecords());
        if(!valid || deck.isOverview() || deck.isPaused() || deck.isScrollView() || deck.isPrintView())return false;
        const current=bySlide.get(deck.getCurrentSlide());
        if(!current)return false;
        const {slide,h,groups,background}=current;
        const i=Number(slide.dataset.fragment??-1),j=i+direction;
        if(j>=-1 && j<groups.length){
            // Only these two groups can change. Reveal handles current-fragment,
            // visible, data-fragment, grouped events and the live announcement.
            engine.fragments.update(j,current.edges[Math.max(i,j)],slide);
            if(config.fragmentInURL)engine.location.writeURL();
            return true;
        }
        const target=pages[h+direction];
        if(!target)return true;
        const before=deck.dispatchEvent({type:'beforeslidechange',data:{indexh:target.h,indexv:0}});
        if(before.defaultPrevented)return true;

        const past=direction>0?'past':'future',future=direction>0?'future':'past';
        for(const el of groups[i]||[])el.classList.remove('current-fragment');
        slide.classList.replace('present',past);
        slide.hidden=true;
        slide.setAttribute('inert','');
        slide.setAttribute('aria-hidden','true');
        slide.style.display='none';
        background.classList.replace('present',past);
        background.style.display='none';

        const dest=target.slide,bg=target.background;
        dest.classList.replace(future,'present');
        dest.hidden=false;
        dest.removeAttribute('inert');
        dest.removeAttribute('aria-hidden');
        dest.style.display=config.display;
        bg.classList.replace(future,'present');
        bg.style.display='block';
        engine.backgrounds.previousBackground=bg;
        engine.backgrounds.bubbleSlideContrastClassToElement(dest,root);
        deck.dispatchEvent({target:dest,type:'visible',bubbles:false});
        if(target.groups.length){
            const at=direction>0?-1:target.groups.length-1;
            dest.dataset.fragment=String(at);
            for(const el of target.groups[at]||[])el.classList.add('current-fragment');
        }
        // Reveal's single-page commit updates real internal indices, stops the
        // old page, announces the new page and emits one slidechanged event.
        deck.setCurrentScrollPage(dest,target.h,0);
        engine.location.writeURL();
        return true;
    }
    deck.next=options=>{if(options || !turn(1))return next(options)};
    deck.prev=options=>{if(options || !turn(-1))return prev(options)};
}
