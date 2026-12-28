// Act on the release of each real tap. Leave controls, scrolling, text
// selection, multi-touch and non-cancelable events to the browser.
export function bindTaps(container,bar,interactive,deck){
    let gesture,handled=false;
    const moved=t=>Math.hypot(t.clientX-gesture.x,t.clientY-gesture.y)>10;
    function start(e){
        gesture=null;
        handled=false;
        if(e.defaultPrevented || e.touches.length!==1 ||
           e.altKey || e.ctrlKey || e.metaKey || e.shiftKey)return;
        const target=e.target;
        if(!(target instanceof Element))return;
        const button=target.closest('button[data-action="next"],button[data-action="prev"]');
        if(button && bar.contains(button)){
            if(button.disabled)return;
        }else{
            if(!container.contains(target) || target.closest(interactive))return;
            // Some diagrams handle their own clicks and pointer drags.
            for(let p=target;p && p!==container;p=p.parentElement)
                if(p.onclick || p.onpointerdown || p.ontouchstart)return;
        }
        const t=e.touches[0];
        gesture={x:t.clientX,y:t.clientY,id:t.identifier,button,slide:deck.getCurrentSlide()};
    }
    function end(e){
        const tap=gesture;
        const t=e.changedTouches[0];
        if(!tap || !t || t.identifier!==tap.id)return;
        const drag=tap.drag || moved(t);
        gesture=null;
        if(e.defaultPrevented || !e.cancelable || e.touches.length ||
           deck.isOverview() || deck.isPaused() || window.getSelection()?.isCollapsed===false)return;
        e.preventDefault();
        handled=true;
        if(drag || tap.slide!==deck.getCurrentSlide() || tap.button?.disabled)return;
        if(document.activeElement?.matches('input,textarea,button'))document.activeElement.blur();
        if(tap.button?.dataset.action==='prev')deck.prev();
        else deck.next();
    }
    document.addEventListener('touchstart',start,{passive:true});
    document.addEventListener('touchmove',e=>{
        if(gesture && (e.touches.length!==1 || moved(e.touches[0])))gesture.drag=true;
    },{passive:true});
    document.addEventListener('touchcancel',()=>{gesture=null},{passive:true});
    for(const root of [container,bar])root.addEventListener('touchend',end,{passive:false});
    // Some WebViews still emit a compatibility click. Never debounce the next tap.
    document.addEventListener('click',e=>{
        if(!handled || !e.isTrusted || !e.detail ||
           !(e.pointerType==='touch' || e.sourceCapabilities?.firesTouchEvents))return;
        handled=false;
        e.preventDefault();
        e.stopImmediatePropagation();
    },true);
}
