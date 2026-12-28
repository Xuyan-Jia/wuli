// Lessons use a fixed 1600 × 900 stage and draw at 2× for projection.
// Match the backing store to a phone's landscape pixels, even if it starts
// in portrait. Only opt in canvases drawn in logical units with a CSS size.
export function scaleCanvas(ctx,base=2){
    const canvas=ctx.canvas;
    if(import.meta.env.DEV || !matchMedia('(pointer:coarse), (hover:none) and (max-width:1100px)').matches ||
       new URLSearchParams(location.search).has('wuli-pdf')){
        ctx.scale(base,base);
        return base;
    }
    const size=Math.min(Math.max(screen.width,screen.height)/1600,
                        Math.min(screen.width,screen.height)/900);
    const scale=Math.min(base,Math.max(1,Math.ceil(size*devicePixelRatio*4)/4));
    const w=canvas.width/base,h=canvas.height/base;
    if(scale<base){
        canvas.width=Math.ceil(w*scale);
        canvas.height=Math.ceil(h*scale);
    }
    ctx.scale(canvas.width/w,canvas.height/h);
    return scale;
}
