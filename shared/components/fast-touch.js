// Arrows have a single purpose, so advance on contact. The slide surface
// must still distinguish a tap from a drag, pinch or text selection.
export function bindTaps(container,bar,interactive,deck){
    let gesture,handled=false;
    const moved=t=>Math.hypot(t.clientX-gesture.x,t.clientY-gesture.y)>10;
    const editing=()=>document.body.matches('.we-armed,.we-active');
    const single=e=>!editing() && !e.defaultPrevented && e.touches.length===1 &&
        !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey;
    const releaseFocus=()=>{
        if(document.activeElement?.matches('input,textarea,button'))document.activeElement.blur();
    };
    document.addEventListener('touchstart',()=>{
        gesture=null;
        handled=false;
    },{capture:true,passive:true});
    bar.addEventListener('touchstart',e=>{
        if(!single(e))return;
        const button=e.target.closest?.('button[data-action="next"],button[data-action="prev"]');
        if(!button || button.disabled || deck.isOverview() || deck.isPaused())return;
        if(e.cancelable)e.preventDefault();
        handled=true;
        releaseFocus();
        if(button.dataset.action==='prev')deck.prev();
        else deck.next();
    },{passive:false});
    bar.addEventListener('touchend',e=>{
        if(handled && e.cancelable)e.preventDefault();
    },{passive:false});
    container.addEventListener('touchstart',e=>{
        const target=e.target;
        if(!single(e) || !(target instanceof Element) || target.closest(interactive))return;
        for(let p=target;p && p!==container;p=p.parentElement)
            if(p.onclick || p.onpointerdown || p.ontouchstart)return;
        const t=e.touches[0];
        gesture={x:t.clientX,y:t.clientY,id:t.identifier,slide:deck.getCurrentSlide()};
    },{passive:true});
    container.addEventListener('touchmove',e=>{
        if(gesture && (e.touches.length!==1 || moved(e.touches[0])))gesture.drag=true;
    },{passive:true});
    document.addEventListener('touchcancel',()=>{gesture=null},{passive:true});
    container.addEventListener('touchend',e=>{
        const tap=gesture,t=e.changedTouches[0];
        if(!tap || !t || t.identifier!==tap.id)return;
        const drag=tap.drag || moved(t);
        gesture=null;
        if(editing() || e.defaultPrevented || !e.cancelable || e.touches.length ||
           deck.isOverview() || deck.isPaused() || window.getSelection()?.isCollapsed===false)return;
        e.preventDefault();
        handled=true;
        if(drag || tap.slide!==deck.getCurrentSlide())return;
        releaseFocus();
        deck.next();
    },{passive:false});
    // Only swallow the compatibility click for this gesture. A fresh touch
    // always resets the flag, even during rapid alternating taps.
    document.addEventListener('click',e=>{
        if(!handled || !e.isTrusted || !e.detail ||
           !(e.pointerType==='touch' || e.sourceCapabilities?.firesTouchEvents))return;
        handled=false;
        e.preventDefault();
        e.stopImmediatePropagation();
    },true);
}
