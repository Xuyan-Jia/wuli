export function bounds(elements, measure = el => el.getBoundingClientRect()) {
  if (!elements.length) return null;
  const rects=elements.map(measure);
  const left=Math.min(...rects.map(r=>r.left)),top=Math.min(...rects.map(r=>r.top));
  const right=Math.max(...rects.map(r=>r.right)),bottom=Math.max(...rects.map(r=>r.bottom));
  return {left,top,right,bottom,width:right-left,height:bottom-top};
}

// A text element often spans the whole column even when the words do not.
// Use the visible words for a marquee, not the block's empty horizontal area.
export function hitBounds(el) {
  if(el instanceof HTMLElement && el.matches('h1,h2,h3,h4,h5,h6,p,li,span,strong,b,small') &&
     el.textContent.trim() && !el.closest('.katex')){
    const range=document.createRange();range.selectNodeContents(el);
    const rect=range.getBoundingClientRect();
    if(rect.width&&rect.height)return rect;
  }
  const rect=el.getBoundingClientRect();
  // Paths, circles and SVG text can have useful one-dimensional bounds.
  return rect;
}

export function outermost(elements) {
  const unique=[...new Set(elements)];
  const picked=new Set(unique);
  return unique.filter(el=>{
    for(let parent=el.parentElement;parent;parent=parent.parentElement)if(picked.has(parent))return false;
    return true;
  });
}

export function contained(r, box, padding=2){
  return (r.width||r.height)&&r.left>=box.left-padding&&r.top>=box.top-padding&&
    r.right<=box.right+padding&&r.bottom<=box.bottom+padding;
}

// A diagram's viewport can extend well beyond its visible drawing. When all
// visible parts are enclosed, move the SVG, including layers shown in later
// steps. A partial marquee still gives access to the individual parts.
export function marqueeElements(elements, box) {
  const inside=new Set();
  const diagrams=new Map();
  for(const el of elements){
    // Auto-render wraps the formula in an extra span with different font
    // metrics. Use the same visible box as a direct click.
    if(el.matches('span')&&el.childNodes.length===1&&el.firstElementChild?.matches('.katex'))continue;
    if(contained(hitBounds(el),box))inside.add(el);
    const svg=el.ownerSVGElement;
    if(!svg||el.matches('g,svg'))continue;
    if(!diagrams.has(svg))diagrams.set(svg,[]);
    diagrams.get(svg).push(el);
  }
  for(const [svg,parts] of diagrams){
    if(parts.length>1&&parts.every(el=>inside.has(el)))inside.add(svg);
  }
  return [...inside];
}

const fontNames=new Map([
  ['PingFang SC','苹方简体 (PingFang SC)'],['Songti SC','宋体 (Songti SC)'],
  ['Noto Serif CJK SC','思源宋体 (Noto Serif CJK SC)'],['Noto Sans CJK SC','思源黑体 (Noto Sans CJK SC)'],
  ['Source Han Serif SC','思源宋体 (Source Han Serif SC)'],['Source Han Serif CN','思源宋体 (Source Han Serif CN)'],
  ['Source Han Sans SC','思源黑体 (Source Han Sans SC)'],['Source Han Sans CN','思源黑体 (Source Han Sans CN)'],
  ['Zhuque Fangsong','朱雀仿宋 (Zhuque Fangsong)'],['FangSong','仿宋 (FangSong)'],
  ['STSong','华文宋体 (STSong)'],['SimSun','宋体 (SimSun)'],['SimHei','黑体 (SimHei)'],
  ['Microsoft YaHei','微软雅黑 (Microsoft YaHei)'],['Kaiti SC','楷体 (Kaiti SC)'],
  ['serif','衬线体 (serif)'],['sans-serif','无衬线体 (sans-serif)'],
  ['monospace','等宽字体 (monospace)'],['system-ui','系统字体 (system-ui)'],
]);
const generic=new Set(['serif','sans-serif','monospace','system-ui','ui-serif','ui-sans-serif','ui-monospace','cursive','fantasy']);
const families=stack=>stack.split(',').map(x=>x.trim().replace(/^['"]|['"]$/g,'')).filter(Boolean);
const cache=new Map();
let ctx;
function providesText(family,weight,isCJK){
  ctx??=document.createElement('canvas').getContext('2d');
  if(!ctx)return false;
  // Browser font checks alone also return true for names it silently falls back
  // from. Compare with several generic fallbacks using the relevant script.
  const face=JSON.stringify(family);
  const sample=isCJK?'汉字站牌春晓国物理龘':'WwiM109gyQ';
  return ['monospace','sans-serif','serif'].some(fallback=>{
    ctx.font=weight+' 48px '+fallback;
    const a=ctx.measureText(sample);
    ctx.font=weight+' 48px '+face+','+fallback;
    const b=ctx.measureText(sample);
    return Math.abs(a.width-b.width)>.1 || a.actualBoundingBoxAscent!==b.actualBoundingBoxAscent ||
      a.actualBoundingBoxDescent!==b.actualBoundingBoxDescent || a.actualBoundingBoxLeft!==b.actualBoundingBoxLeft ||
      a.actualBoundingBoxRight!==b.actualBoundingBoxRight;
  });
}

export function fontLabel(stack,weight,isCJK){
  const key=[stack,weight,isCJK].join('|');
  if(cache.has(key))return cache.get(key);
  const names=families(stack);
  const found=names.find(name=>generic.has(name)||providesText(name,weight,isCJK));
  const label=found?(fontNames.get(found)||found):names[0]||'未指定字体';
  cache.set(key,label);
  return label;
}
