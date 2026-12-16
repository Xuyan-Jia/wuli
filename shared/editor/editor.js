import './editor.css';
import { elementKey, isSVGPart } from './overrides.js';
import { endpoint, fonts, isLayout, layoutFiles, round } from './schema.js';

const blocked = 'section,aside.notes,script,style,defs,clipPath,mask,linearGradient,radialGradient,pattern,marker,title,desc,.p4-cues,.katex-mathml';
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const own=(o,k)=>Object.hasOwn(o,k)?o[k]:undefined;
const blankValues={x:0,y:0,sx:1,sy:1};
const controls='input, button, select, textarea, [contenteditable]';

function visible(el) {
  const r=el.getBoundingClientRect(), cs=getComputedStyle(el);
  // SVG lines, paths and strokes can have a zero-width or zero-height box.
  return (r.width>0||r.height>0)&&cs.visibility==='visible'&&Number(cs.opacity)>0;
}
function atomic(el) {
  return el.closest('.katex') || el.closest('button,label') || el;
}
function selectable(el,slide){
  return el instanceof Element && el!==slide && slide.contains(el) &&
    !el.closest('aside.notes,.p4-cues,.katex-mathml,defs,clipPath,mask,marker,pattern') &&
    !el.matches(blocked) && !el.closest('.fragment:not(.visible)') &&
    (!el.closest('.katex')||el.matches('.katex')) && (!el.closest('button,label')||el.matches('button,label')) &&
    visible(el);
}
function nameOf(el) {
  const id=el.id?' #'+el.id:'';
  const direct=[...el.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE).map(node=>node.textContent).join('').trim();
  const heading=el.matches('div,header,article,figure')?el.querySelector(':scope > h1,:scope > h2,:scope > h3,:scope > figcaption'):null;
  const label=el.querySelector(':scope > svg[aria-label]')?.getAttribute('aria-label');
  const content=(el.getAttribute('aria-label')||el.getAttribute('alt')||direct||heading?.textContent||label||'').replace(/\s+/g,' ').trim().slice(0,32);
  const type=el.classList.contains('katex')?'公式':el.matches('img')?'图片':el.matches('svg')?'图形':el.matches('g,div')?'组合':el.localName;
  return type+(content?' · '+content:'')+id;
}
function originalHex(color) {
  const rgb=color.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*[,)]/);
  return rgb?'#'+rgb.slice(1).map(v=>Math.round(Number(v)).toString(16).padStart(2,'0')).join(''):'#223636';
}
function vectorToParent(el,slide,scale) {
  let matrix;
  if(isSVGPart(el)&&el.parentElement.getScreenCTM) {
    const ctm=el.parentElement.getScreenCTM();
    if(ctm) matrix=new DOMMatrix([ctm.a,ctm.b,ctm.c,ctm.d,0,0]);
  }
  if(!matrix){
    matrix=new DOMMatrix().scale(scale);
    const ancestors=[];
    for(let n=el.parentElement;n;n=n.parentElement){
      ancestors.unshift(n);if(n===slide)break;
    }
    for(const node of ancestors){
      const cs=getComputedStyle(node);
      const rotate=cs.rotate?.match(/^(-?[\d.]+)deg$/);
      const ownScale=cs.scale?.split(/\s+/).map(Number);
      if(rotate) matrix=matrix.rotate(Number(rotate[1]));
      if(ownScale?.length && ownScale.every(Number.isFinite)) matrix=matrix.scale(ownScale[0],ownScale[1]??ownScale[0]);
      if(cs.transform!=='none') matrix=matrix.multiply(new DOMMatrix(cs.transform));
    }
    matrix=new DOMMatrix([matrix.a,matrix.b,matrix.c,matrix.d,0,0]);
  }
  const inverse=matrix.inverse();
  return (x,y)=>{
    const v=inverse.transformPoint({x,y});
    return {x:Number.isFinite(v.x)?v.x:x/scale,y:Number.isFinite(v.y)?v.y:y/scale};
  };
}

export function mountEditor({deck,container,bar,course,saved,applier}) {
  const toggle=document.createElement('button');
  toggle.type='button';toggle.textContent='编辑模式';toggle.className='we-entry';
  toggle.setAttribute('aria-pressed','false');
  bar.append(toggle);
  if(!saved.revision){toggle.disabled=true;toggle.title='请从本机 127.0.0.1 的 npm run dev 打开，检查排版文件是否可读。';return;}
  const panel=document.createElement('aside');
  panel.className='we-panel';
  panel.setAttribute('aria-label','课件编辑模式');
  panel.hidden=true;
  panel.innerHTML=`
    <header class="we-head"><div><span>悟理 · 课件编辑</span><h2>排版工作台</h2></div><button type="button" data-we="exit">返回放映</button></header>
    <div class="we-nav"><button type="button" data-we="prev">‹ 上一步</button><output data-we="page"></output><button type="button" data-we="next">下一步 ›</button></div>
    <label class="we-layers">当前画面的元素<select data-we="items"><option value="">点击画面选择元素</option></select></label>
    <div class="we-selection"><p class="we-hint" data-we="selection">点击选中，拖动移动；拖动蓝框右下角缩放。也可从列表选择组合。</p><button type="button" data-we="parent" disabled>选上一级</button></div>
    <fieldset data-we="fields" disabled>
      <legend>位置与大小</legend>
      <div class="we-grid">
        <label>水平偏移（px）<input type="number" step="any" min="-4000" max="4000" data-we="x"></label>
        <label>垂直偏移（px）<input type="number" step="any" min="-4000" max="4000" data-we="y"></label>
        <label>宽（画布 px）<input type="number" step="any" min="1" max="8000" data-we="width"></label>
        <label>高（画布 px）<input type="number" step="any" min="1" max="8000" data-we="height"></label>
      </div>
      <label class="we-check"><input type="checkbox" data-we="ratio" checked> 缩放时锁定比例</label>
      <hr>
      <div class="we-font"><label>字体<select data-we="font"><option value="">沿用课件字体</option></select></label>
      <div class="we-grid">
        <label>字号（px）<input type="number" step="any" min="6" max="300" data-we="size" placeholder="原字号"></label>
        <label>文字颜色<input type="color" data-we="color"></label>
      </div>
      <button type="button" data-we="clear-type">恢复原文字样式</button></div>
      <button type="button" class="we-reset" data-we="reset">重置所选元素</button>
    </fieldset>
    <footer class="we-foot">
      <div class="we-actions"><button type="button" data-we="undo">撤销</button><button type="button" data-we="redo">重做</button><button type="button" class="we-save" data-we="save">保存到项目</button></div>
      <output class="we-status" data-we="status" role="status" aria-live="polite"></output>
    </footer>`;
  const box=document.createElement('div');
  box.className='we-outline';box.hidden=true;
  box.innerHTML='<button type="button" title="拖动缩放所选元素" aria-label="拖动缩放所选元素" class="we-resize"></button>';
  document.body.append(panel,box);

  const ui=key=>panel.querySelector(`[data-we="${key}"]`);
  for(const [key,[label]] of Object.entries(fonts)) ui('font').append(new Option(label,key));
  let layout=structuredClone(saved.layout),revision=saved.revision;
  let savedJSON=JSON.stringify(layout),active=false,saving=false,focus=null,drag=null,frame=0;
  const undo=[],redo=[];
  const dirty=()=>JSON.stringify(layout)!==savedJSON;
  const current=()=>deck.getCurrentSlide();
  const values=()=>focus?(own(own(layout.slides,focus.slide.id)||{},focus.key)||{}):{};
  const snapshot=()=>structuredClone(layout);
  function history(before){
    if(JSON.stringify(before)===JSON.stringify(layout)) return;
    undo.push(before);if(undo.length>60)undo.shift();
    redo.length=0;updateActions();
  }
  function change(patch){
    if(!focus)return;
    const result={...values(),...patch};
    for(const [key,value] of Object.entries(result)){
      if(value===null||value===''||value===blankValues[key])delete result[key];
    }
    const id=focus.slide.id,key=focus.key;
    const items=own(layout.slides,id)||{};
    if(Object.keys(result).length){items[key]=result;layout.slides[id]=items;}
    else {
      delete items[key];
      if(!Object.keys(items).length)delete layout.slides[id];
    }
    applier.set(id,key,result);
  }
  function doChange(patch) {
    const before=snapshot();
    change(patch);history(before);syncFields();paint();
  }
  function updateActions(){
    ui('undo').disabled=!undo.length||saving;ui('redo').disabled=!redo.length||saving;
    ui('save').disabled=!dirty()||saving;
    if(!saving) ui('status').textContent=dirty()?'有未保存的改动':'已与项目文件同步';
  }
  function sizeOnCanvas(el){
    const r=el.getBoundingClientRect(),scale=deck.getScale()||1;
    return {width:r.width/scale,height:r.height/scale};
  }
  function syncFields() {
    ui('fields').disabled=!focus;
    ui('parent').disabled=!focus||!selectable(focus.el.parentElement,focus.slide);
    if(!focus){
      ui('selection').textContent='点击选中，拖动移动；拖动蓝框右下角缩放。也可从列表选择组合。';
      return;
    }
    ui('selection').textContent=nameOf(focus.el);
    const v=values(),size=sizeOnCanvas(focus.el),cs=getComputedStyle(focus.el);
    ui('items').value=focus.key;
    ui('x').value=v.x||0;ui('y').value=v.y||0;
    ui('width').value=round(size.width);ui('height').value=round(size.height);
    ui('width').disabled=size.width<.5;ui('height').disabled=size.height<.5;
    ui('font').value=v.font||'';
    ui('size').value=v.size??(Number.parseFloat(cs.fontSize)||'');
    ui('color').value=v.color||originalHex(isSVGPart(focus.el)?cs.fill:cs.color);
  }
  function choose(el){
    const slide=current();
    focus=el&&selectable(el,slide)?{el,slide,key:elementKey(el,slide)}:null;
    if(!focus) ui('items').value='';
    syncFields();paint();
  }
  function syncLayers(){
    if(!active)return;
    const slide=current();
    if(focus&&(focus.slide!==slide||!selectable(focus.el,slide))) focus=null;
    const keys=new Map();
    const list=slide?[...slide.querySelectorAll('*')].filter(el=>selectable(el,slide)):[];
    const options=[new Option('点击画面选择元素','')];
    for(const el of list){
      const key=elementKey(el,slide);
      if(!key || keys.has(key))continue;
      keys.set(key,el);
      const depth=Math.min(3,key.split('/').length-1);
      options.push(new Option('　'.repeat(depth)+nameOf(el),key));
    }
    ui('items').replaceChildren(...options);
    ui('items').onchange=()=>choose(keys.get(ui('items').value));
    const slides=deck.getSlides(),index=slides.indexOf(slide),steps=deck.availableFragments();
    // Reveal reports -1 for the beginning of a slide, then zero-based fragments.
    const fragment=deck.getIndices().f??-1;
    ui('page').textContent=`第 ${index+1}/${slides.length} 页 · 第 ${fragment+2} 步`;
    ui('prev').disabled=index<=0&&!steps.prev;ui('next').disabled=index>=slides.length-1&&!steps.next;
    syncFields();paint();
  }
  function paint(){
    if(!active||!focus){box.hidden=true;return;}
    const r=focus.el.getBoundingClientRect();
    if(!r.width&&!r.height){box.hidden=true;return;}
    box.hidden=false;
    Object.assign(box.style,{left:r.left+'px',top:r.top+'px',width:Math.max(2,r.width)+'px',height:Math.max(2,r.height)+'px'});
  }
  function loop(){if(active){paint();frame=requestAnimationFrame(loop);}}
  function open(value){
    if(value===active)return;
    active=value;
    panel.hidden=!active;toggle.setAttribute('aria-pressed',String(active));
    toggle.textContent=active?'返回放映':'编辑模式';
    document.body.classList.toggle('we-active',active);
    deck.configure({keyboard:!active});
    if(!active){cancelAnimationFrame(frame);focus=null;drag=null;paint();}
    requestAnimationFrame(()=>{deck.layout();if(active){syncLayers();ui('items').focus();}});
    if(active){updateActions();loop();}
    else toggle.focus();
  }
  function startDrag(event,kind) {
    if(!focus||event.button!==0||saving)return;
    const r=focus.el.getBoundingClientRect(),v=values();
    drag={pointer:event.pointerId,kind,screenX:event.clientX,screenY:event.clientY,
      width:Math.max(1,r.width),height:Math.max(1,r.height),before:snapshot(),
      xy:vectorToParent(focus.el,focus.slide,deck.getScale()||1),
      x:v.x||0,y:v.y||0,sx:v.sx??1,sy:v.sy??1,started:false
    };
  }
  function resize(sx,sy,rx,ry,axis,lock) {
    if(lock){
      const ratio=axis==='x'?rx:axis==='y'?ry:(Math.abs(rx-1)>Math.abs(ry-1)?rx:ry);
      const fit=clamp(ratio,Math.max(.08/sx,.08/sy),Math.min(12/sx,12/sy));
      return {sx:round(sx*fit),sy:round(sy*fit)};
    }
    return {sx:round(clamp(sx*rx,.08,12)),sy:round(clamp(sy*ry,.08,12))};
  }
  function track(event){
    if(!drag||event.pointerId!==drag.pointer||!focus)return;
    const dx=event.clientX-drag.screenX,dy=event.clientY-drag.screenY;
    if(!drag.started&&Math.hypot(dx,dy)<3)return;
    drag.started=true;event.preventDefault();
    if(drag.kind==='move'){
      const delta=drag.xy(dx,dy);
      change({x:round(clamp(drag.x+delta.x,-4000,4000)),y:round(clamp(drag.y+delta.y,-4000,4000))});
    }else change(resize(drag.sx,drag.sy,1+dx/drag.width,1+dy/drag.height,null,ui('ratio').checked!==event.shiftKey));
    syncFields();paint();
  }
  function finish(event){
    if(!drag||event.pointerId!==drag.pointer)return;
    const before=drag.before;
    if(event.type==='pointercancel'){layout=before;applier.apply(layout);syncFields();paint();}
    else history(before);
    drag=null;
  }

  async function save(){
    if(saving||!dirty())return;
    const data=snapshot(),serialized=JSON.stringify(data);
    if(!isLayout(data)){ui('status').textContent='这次改动超出可保存范围。请撤销最后一次操作。';return;}
    saving=true;updateActions();ui('status').textContent='正在写入项目文件…';
    let result;
    try{
      const response=await fetch(endpoint+course,{method:'PUT',headers:{'Content-Type':'application/json','X-Wuli-Editor':'1'},body:JSON.stringify({layout:data,revision})});
      result=await response.json();
      if(!response.ok)throw Error(result.error||'保存失败。');
      revision=result.revision;savedJSON=serialized;
    }catch(error){
      saving=false;updateActions();ui('status').textContent=error.message;return;
    }
    saving=false;updateActions();
    ui('status').textContent=dirty()?'已保存先前版本；仍有新的未保存改动。':`已保存：${layoutFiles[course]}`;
  }
  function restore(src,dst){
    if(!src.length||saving)return;
    dst.push(snapshot());
    layout=src.pop();applier.apply(layout);syncFields();updateActions();paint();
  }

  toggle.onclick=()=>open(!active);
  ui('exit').onclick=()=>open(false);
  ui('prev').onclick=()=>{if(!drag)deck.prev();};
  ui('next').onclick=()=>{if(!drag)deck.next();};
  ui('undo').onclick=()=>restore(undo,redo);ui('redo').onclick=()=>restore(redo,undo);
  ui('save').onclick=save;
  ui('parent').onclick=()=>choose(focus?.el.parentElement);
  ui('reset').onclick=()=>doChange({x:null,y:null,sx:null,sy:null,font:null,size:null,color:null});
  ui('clear-type').onclick=()=>doChange({font:null,size:null,color:null});
  ui('font').onchange=e=>doChange({font:e.target.value});
  ui('color').onchange=e=>doChange({color:e.target.value});
  for(const key of ['x','y','size','width','height']){
    const input=ui(key);
    input.addEventListener('keydown',event=>{if(event.key==='Enter')input.blur();});
    input.addEventListener('change',()=>{
      if(!focus)return;
      if(key==='size'&&input.value==='')return doChange({size:null});
      const n=input.valueAsNumber;
      if(!Number.isFinite(n)||!input.checkValidity()){syncFields();return;}
      if(key==='width'||key==='height'){
        const axis=key==='width'?'x':'y',cp=values(),measured=sizeOnCanvas(focus.el)[key];
        if(measured<.5)return syncFields();
        const ratio=n/measured;
        doChange(resize(cp.sx??1,cp.sy??1,axis==='x'?ratio:1,axis==='y'?ratio:1,axis,ui('ratio').checked));
      }else doChange({[key]:round(n)});
    });
  }
  const swallow=event=>{if(active){event.preventDefault();event.stopImmediatePropagation();}};
  for(const event of ['click','dblclick','contextmenu'])container.addEventListener(event,swallow,true);
  container.addEventListener('pointerdown',event=>{
    if(!active||event.button!==0)return;
    event.preventDefault();event.stopImmediatePropagation();
    if(document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const slide=current();
    let el=event.target instanceof Element?atomic(event.target):null;
    while(el&&el!==slide&&!selectable(el,slide))el=el.parentElement;
    if(event.altKey&&el&&selectable(el.parentElement,slide))el=el.parentElement;
    choose(el);
    startDrag(event,'move');
  },true);
  box.querySelector('button').addEventListener('pointerdown',event=>{
    event.preventDefault();event.stopPropagation();startDrag(event,'resize');
  });
  window.addEventListener('pointermove',track,{passive:false});
  window.addEventListener('pointerup',finish);
  window.addEventListener('pointercancel',finish);
  window.addEventListener('keydown',event=>{
    if(!active)return;
    const mod=event.metaKey||event.ctrlKey;
    if(mod&&event.key.toLowerCase()==='s'){
      event.preventDefault();event.stopPropagation();
      if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
      void save();return;
    }
    if(event.target instanceof Element&&event.target.closest(controls))return;
    if(event.key==='Escape'){event.preventDefault();choose(null);return;}
    if(mod&&['z','y'].includes(event.key.toLowerCase())){
      event.preventDefault();
      if(event.shiftKey||event.key.toLowerCase()==='y')restore(redo,undo);
      else restore(undo,redo);
    }
    if(focus&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)){
      event.preventDefault();
      const dir=event.key.slice(5),n=event.shiftKey?10:1,v=values();
      doChange({
        x:clamp((v.x||0)+n*(dir==='Right'?1:dir==='Left'?-1:0),-4000,4000),
        y:clamp((v.y||0)+n*(dir==='Down'?1:dir==='Up'?-1:0),-4000,4000)
      });
    }
  },true);
  window.addEventListener('beforeunload',event=>{
    if(dirty()){event.preventDefault();event.returnValue='';}
  });
  // Course listeners update custom phase visibility during the same Reveal event.
  for(const event of ['slidechanged','fragmentshown','fragmenthidden']){
    deck.on(event,()=>requestAnimationFrame(syncLayers));
  }
  window.addEventListener('resize',()=>{if(active)requestAnimationFrame(syncFields);});
}
