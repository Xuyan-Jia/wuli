import './editor.css';
import {textTools} from './format.js';
import {wrapper} from './text.js';
import { elementKey, isSVGPart } from './overrides.js';
import { endpoint, fonts, isLayout, layoutFiles, round } from './schema.js';
import { bounds, fontLabel, marqueeElements, outermost } from './selection.js';

const blocked = 'section,aside.notes,script,style,defs,clipPath,mask,linearGradient,radialGradient,pattern,marker,title,desc,.p4-cues,.katex-mathml';
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const own=(o,k)=>Object.hasOwn(o,k)?o[k]:undefined;
const blankValues={x:0,y:0,sx:1,sy:1};
const isAdditive=event=>event.metaKey||event.shiftKey;
const controls='input, button, select, textarea, [contenteditable]';

function visible(el) {
  const r=el.getBoundingClientRect(), cs=getComputedStyle(el);
  // SVG lines, paths and strokes can have a zero-width or zero-height box.
  return (r.width>0||r.height>0)&&cs.visibility==='visible'&&Number(cs.opacity)>0;
}
function atomic(el) {
  el=el.closest(wrapper)?.parentElement??el;
  return el.closest('[data-layout-unit]') || el.closest('.katex') || el.closest('button,label') || el;
}
function selectable(el,slide){
  return el instanceof Element && el!==slide && slide.contains(el) &&
    !el.closest(wrapper) && !el.matches('[data-layout-unit] *') &&
    !el.closest('aside.notes,.p4-cues,.katex-mathml,defs,clipPath,mask,marker,pattern') &&
    !el.matches(blocked) && !el.closest('.fragment:not(.visible)') &&
    (!el.closest('.katex')||el.matches('.katex')) && (!el.closest('button,label')||el.matches('button,label')) &&
    visible(el);
}
function nameOf(el) {
  const id=el.id?' #'+el.id:'';
  const direct=[...el.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE||node.matches?.(wrapper)).map(node=>node.textContent).join('').trim();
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
    for(let n=el.parentElement;n&&n!==slide;n=n.parentElement)ancestors.unshift(n);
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
    <div class="we-selection"><p class="we-hint" data-we="selection">点击选中，拖动移动；拖动蓝框右下角缩放。也可从列表选择组合。</p><div class="we-select-tools"><button type="button" data-we="marquee" aria-pressed="false">框选</button><button type="button" data-we="parent" disabled>选上一级</button></div></div>
    <fieldset data-we="fields" disabled>
      <div class="we-font">
        <div data-we="copy" hidden>
          <div class="we-line"><strong>文字与数字</strong><button type="button" data-we="pick" aria-pressed="false">画面选字</button></div>
          <select data-we="part" aria-label="文字段落" hidden></select>
          <textarea data-we="text" rows="2" maxlength="4096" spellcheck="false" aria-label="编辑文字或拖选部分内容"></textarea>
          <div class="we-line"><span data-we="scope"></span><button type="button" data-we="whole" hidden>取消选区</button></div>
        </div>
        <label class="we-font-search">字体库<input data-we="search" type="search" placeholder="搜索字体或分类" autocomplete="off"></label>
        <label>字体<select data-we="font"><option value=""></option></select></label>
        <div class="we-sample" data-we="sample" aria-label="字体预览">质点运动学 · Physics<br>0123456789　π θ ω</div>
      <div class="we-grid">
        <label>字号（px）<input type="number" step="any" min="6" max="300" data-we="size" placeholder="原字号"></label>
        <label>文字颜色<input type="color" data-we="color"></label>
      </div>
      <button type="button" data-we="clear-type">恢复原文字样式</button></div>
      <hr>
      <strong>位置与大小</strong>
      <p class="we-origin">以画布左上角为原点，显示蓝框左上角坐标。</p>
      <div class="we-grid">
        <label>X 坐标（px）<input type="number" step="any" data-we="x"></label>
        <label>Y 坐标（px）<input type="number" step="any" data-we="y"></label>
        <label>宽（画布 px）<input type="number" step="any" min="1" max="8000" data-we="width"></label>
        <label>高（画布 px）<input type="number" step="any" min="1" max="8000" data-we="height"></label>
      </div>
      <label class="we-check"><input type="checkbox" data-we="ratio" checked> 缩放时锁定比例</label>
      <button type="button" class="we-reset" data-we="reset">重置所选元素</button>
    </fieldset>
    <footer class="we-foot">
      <div class="we-actions"><button type="button" data-we="undo">撤销</button><button type="button" data-we="redo">重做</button><button type="button" data-we="undo-all" title="撤回本课件所有未保存改动；保留上次保存的排版">一次撤销全部</button><button type="button" class="we-save" data-we="save">保存到项目</button></div>
      <output class="we-status" data-we="status" role="status" aria-live="polite"></output>
    </footer>`;
  const box=document.createElement('div');
  box.className='we-outline';box.hidden=true;
  box.innerHTML='<button type="button" title="拖动缩放所选元素" aria-label="拖动缩放所选元素" class="we-resize"></button>';
  const band=document.createElement('div');
  band.className='we-marquee';band.hidden=true;band.setAttribute('aria-hidden','true');
  document.body.append(panel,box,band);

  const ui=key=>panel.querySelector(`[data-we="${key}"]`);
  const fontPicker=ui('font'), search=ui('search'), sample=ui('sample');
  function fontGroups() {
    const value=fontPicker.value;
    const q=search.value.trim().toLowerCase();
    const groups=new Map();
    fontPicker.replaceChildren(fontPicker.options[0]);
    for(const [key,[label,,category]] of Object.entries(fonts)) {
      if(key!==value && ![label,category,key].join(' ').toLowerCase().includes(q)) continue;
      if(!groups.has(category)) {
        const group=document.createElement('optgroup');
        group.label=category;
        groups.set(category,group);
        fontPicker.append(group);
      }
      groups.get(category).append(new Option(label,key));
    }
    fontPicker.value=value;
  }
  fontGroups();
  search.oninput=fontGroups;
  search.onkeydown=e=>{ if(e.key==='Enter'){e.preventDefault();fontPicker.focus();} };

  let layout=structuredClone(saved.layout),revision=saved.revision;
  let savedJSON=JSON.stringify(layout),active=false,saving=false,selected=[],armed=false,drag=null,frame=0;
  const undo=[],redo=[];
  const dirty=()=>JSON.stringify(layout)!==savedJSON;
  const current=()=>deck.getCurrentSlide();
  const values=item=>own(own(layout.slides,item.slide.id)||{},item.key)||{};
  const single=()=>selected.length===1?selected[0]:null;
  const type=textTools({ui,box,container,values,change,snapshot,history,syncFields,paint,choose,atomic,updateActions});
  const measured=()=>bounds(selected.map(item=>item.el));
  const items=slide=>slide?[...slide.querySelectorAll('*')].filter(el=>selectable(el,slide)):[];
  // DOM bounds and pointer events use viewport CSS pixels. Measure the actual
  // rendered slide, including any scaling outside Reveal's own layout.
  function canvasFrame(){
    const slide=current(),{left,top,width}=slide.getBoundingClientRect();
    return {left,top,scale:width/slide.offsetWidth||deck.getScale()||1};
  }
  function setArmed(value){
    armed=value;ui('marquee').setAttribute('aria-pressed',String(armed));
    document.body.classList.toggle('we-armed',armed);
  }
  function snapshot(){return structuredClone(layout);}
  function history(before){
    if(JSON.stringify(before)===JSON.stringify(layout)) return;
    undo.push(before);if(undo.length>60)undo.shift();
    redo.length=0;updateActions();
  }
  function change(item,patch){
    const result={...values(item),...patch};
    for(const [key,value] of Object.entries(result)){
      if(value===null||value===''||value===blankValues[key])delete result[key];
    }
    const id=item.slide.id,key=item.key;
    const items=own(layout.slides,id)||{};
    if(Object.keys(result).length){items[key]=result;layout.slides[id]=items;}
    else {
      delete items[key];
      if(!Object.keys(items).length)delete layout.slides[id];
    }
    applier.set(id,key,result);
  }
  function typography(patch){
    if(!type.format(patch))doChange(patch);
  }
  function doChange(patch) {
    const before=snapshot();
    for(const item of selected)change(item,patch);
    history(before);syncFields();paint();
  }
  function updateActions(){
    ui('undo').disabled=!undo.length||saving;ui('redo').disabled=!redo.length||saving;
    ui('save').disabled=!dirty()||saving;
    ui('undo-all').disabled=!dirty()||saving;
    if(!saving) ui('status').textContent=dirty()?'有未保存的改动':'已与项目文件同步';
  }
  function syncFields() {
    const item=single(),rect=measured(),multi=selected.length>1;
    ui('fields').disabled=!rect;
    ui('parent').disabled=!item||!selectable(item.el.parentElement,item.slide);
    ui('items').value=item?.key||'';
    ui('items').options[0].textContent=multi?'多选 · '+selected.length+' 个元素':'点击画面选择元素';
    panel.querySelector('.we-font').hidden=multi;
    const range=type.sync(item);
    if(!rect){
      for(const key of ['x','y','width','height'])ui(key).value='';
      ui('selection').textContent='从空白处拖框可多选；按 ⌘ 或 Shift 点击可增减。选中后可一起移动或缩放。';
      return;
    }
    ui('selection').textContent=multi?'已选中 '+selected.length+' 个元素，拖动蓝框可整体移动。':nameOf(item.el);
    const {left,top,scale}=canvasFrame(),width=rect.width/scale,height=rect.height/scale;
    ui('x').value=round((rect.left-left)/scale);
    ui('y').value=round((rect.top-top)/scale);
    ui('width').value=round(width);ui('height').value=round(height);
    ui('width').disabled=width<.5;ui('height').disabled=height<.5;
    if(multi)return;
    const v=range?.style??values(item);
    const el=range?.el??item.el;
    const cs=getComputedStyle(el);
    const original=range?cs.fontFamily:applier.originalFontFamily(el);
    const option=ui('font').options[0];
    const isHan=/\p{Script=Han}/u.test(range?ui('text').value.slice(ui('text').selectionStart,ui('text').selectionEnd):el.textContent);
    const originalLabel=fontLabel(original,cs.fontWeight,isHan);
    option.textContent=(range?'继承 · ':'原字体 · ')+originalLabel;
    option.title=original;
    if (search.value && ![...fontPicker.options].some(o=>o.value===(v.font||''))) {
      search.value='';fontGroups();
    }
    fontPicker.value=v.font||'';
    sample.style.fontFamily=fonts[v.font]?.[1]||original;
    ui('size').value=v.size??(Number.parseFloat(cs.fontSize)||'');
    ui('color').value=v.color||originalHex(isSVGPart(el)?cs.fill:cs.color);
  }
  function choose(elements) {
    if(search.value){search.value='';fontGroups();}
    type.reset();
    const slide=current();
    selected=outermost(elements.filter(el=>el&&selectable(el,slide)))
      .map(el=>({el,slide,key:elementKey(el,slide)})).filter(item=>item.key);
    syncFields();paint();
  }
  function toggleElement(el){
    const previous=selected.map(item=>item.el);
    if(previous.includes(el))return choose(previous.filter(node=>node!==el));
    choose([...previous.filter(node=>!node.contains(el)),el]);
  }
  function syncLayers(){
    if(!active)return;
    const slide=current();
    selected=selected.filter(item=>item.slide===slide&&selectable(item.el,slide));
    const keys=new Map();
    const list=items(slide);
    const options=[new Option('点击画面选择元素','')];
    for(const el of list){
      const key=elementKey(el,slide);
      if(!key || keys.has(key))continue;
      keys.set(key,el);
      const depth=Math.min(3,key.split('/').length-1);
      options.push(new Option('　'.repeat(depth)+nameOf(el),key));
    }
    ui('items').replaceChildren(...options);
    ui('items').onchange=()=>choose([keys.get(ui('items').value)]);
    const slides=deck.getSlides(),index=slides.indexOf(slide),steps=deck.availableFragments();
    // Reveal reports -1 for the beginning of a slide, then zero-based fragments.
    const fragment=deck.getIndices().f??-1;
    ui('page').textContent=`第 ${index+1}/${slides.length} 页 · 第 ${fragment+2} 步`;
    ui('prev').disabled=index<=0&&!steps.prev;ui('next').disabled=index>=slides.length-1&&!steps.next;
    syncFields();paint();
  }
  function paint(){
    const r=active&&measured();
    box.hidden=!r||(!r.width&&!r.height);
    if(!box.hidden)drawRect(box,r);
  }
  function drawRect(el,r){
    Object.assign(el.style,{left:r.left+'px',top:r.top+'px',width:Math.max(2,r.width)+'px',height:Math.max(2,r.height)+'px'});
  }
  function loop(){if(active){paint();frame=requestAnimationFrame(loop);}}
  function open(value){
    if(value===active)return;
    active=value;
    panel.hidden=!active;toggle.setAttribute('aria-pressed',String(active));
    toggle.textContent=active?'返回放映':'编辑模式';
    document.body.classList.toggle('we-active',active);
    deck.configure({keyboard:!active});
    if(!active){
      type.reset();cancelAnimationFrame(frame);selected=[];drag=null;band.hidden=true;setArmed(false);paint();
    }
    requestAnimationFrame(()=>{deck.layout();if(active){syncLayers();ui('items').focus();}});
    if(active){updateActions();loop();}
    else toggle.focus();
  }
  function poses(scale=canvasFrame().scale){
    return selected.map(item=>{
      const v=values(item),r=item.el.getBoundingClientRect();
      return {item,r,xy:vectorToParent(item.el,item.slide,scale),
        inline:item.el instanceof HTMLElement&&getComputedStyle(item.el).display==='inline',
        x:v.x||0,y:v.y||0,sx:v.sx??1,sy:v.sy??1};
    });
  }
  function startDrag(event,kind,hit=null) {
    if(event.button!==0||saving||drag)return;
    const area=measured();
    if(kind!=='marquee'&&!area)return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drag={pointer:event.pointerId,kind,screenX:event.clientX,screenY:event.clientY,area,
      poses:poses(),before:snapshot(),started:false,hit,
      previous:selected.map(item=>item.el),add:isAdditive(event)};
  }
  function move(pos, dx,dy){
    const delta=pos.xy(dx,dy);
    // Don't accumulate display rounding on repeated nudges in scaled parents.
    const offset=n=>Number(clamp(n,-4000,4000).toFixed(4));
    return {x:offset(pos.x+delta.x),y:offset(pos.y+delta.y)};
  }
  function moveSelection(positions,dx,dy){
    // Respect the saved translation limits without splitting a selection.
    let fraction=1;
    for(const pos of positions){
      const delta=pos.xy(dx,dy);
      for(const axis of ['x','y']){
        const d=delta[axis];
        if(d)fraction=Math.min(fraction,(Math.sign(d)*4000-pos[axis])/d);
      }
    }
    dx*=fraction;dy*=fraction;
    for(const pos of positions)change(pos.item,move(pos,dx,dy));
    // The first translation makes an inline formula an inline-block. Its
    // baseline can shift slightly. Keep the requested corner fixed.
    for(const pos of positions){
      if(!pos.inline)continue;
      const r=pos.item.el.getBoundingClientRect();
      const ex=pos.r.left+dx-r.left,ey=pos.r.top+dy-r.top;
      if(Math.abs(ex)>.001||Math.abs(ey)>.001)change(pos.item,move(pos,dx+ex,dy+ey));
    }
  }
  function adjustGroup(positions,area,rx,ry,axis,lock){
    const limit=(r,axes)=>{
      const scales=positions.flatMap(pos=>axes.map(a=>pos[a]));
      return clamp(r,Math.max(...scales.map(n=>.08/n)),Math.min(...scales.map(n=>12/n)));
    };
    if(lock){
      rx=ry=limit(axis==='x'?rx:axis==='y'?ry:Math.abs(rx-1)>Math.abs(ry-1)?rx:ry,['sx','sy']);
    }else{
      rx=limit(rx,['sx']);ry=limit(ry,['sy']);
    }
    for(const p of positions){
      const patch=positions.length>1?move(p,(p.r.left-area.left)*(rx-1),(p.r.top-area.top)*(ry-1)):{};
      change(p.item,{...patch,sx:round(clamp(p.sx*rx,.08,12)),sy:round(clamp(p.sy*ry,.08,12))});
    }
  }
  function bandRect(x,y){
    const left=Math.min(drag.screenX,x),top=Math.min(drag.screenY,y);
    return {left,top,right:Math.max(drag.screenX,x),bottom:Math.max(drag.screenY,y),
      width:Math.abs(drag.screenX-x),height:Math.abs(drag.screenY-y)};
  }
  function track(event){
    if(!drag||event.pointerId!==drag.pointer)return;
    const dx=event.clientX-drag.screenX,dy=event.clientY-drag.screenY;
    if(!drag.started&&Math.hypot(dx,dy)<4)return;
    drag.started=true;event.preventDefault();
    if(drag.kind==='marquee'){
      band.hidden=false;drawRect(band,bandRect(event.clientX,event.clientY));return;
    }
    if(drag.kind==='move')moveSelection(drag.poses,dx,dy);
    else adjustGroup(drag.poses,drag.area,1+dx/Math.max(2,drag.area.width),
      1+dy/Math.max(2,drag.area.height),null,ui('ratio').checked!==event.shiftKey);
    syncFields();paint();
  }
  function finish(event){
    if(!drag||event.pointerId!==drag.pointer)return;
    const completed=drag;
    if(completed.kind==='marquee'){
      band.hidden=true;
      if(event.type!=='pointercancel'){
        if(completed.started){
          const rect=bandRect(event.clientX,event.clientY);
          const inside=marqueeElements(items(current()),rect);
          choose(completed.add?[...completed.previous,...inside]:inside);
        }else if(completed.add&&completed.hit)toggleElement(completed.hit);
        else if(!completed.add)choose(completed.hit?[completed.hit]:[]);
      }
      setArmed(false);
    }else if(event.type==='pointercancel'){
      layout=completed.before;applier.apply(layout);syncFields();paint();
    }else history(completed.before);
    drag=null;
  }

  async function save(){
    if(saving||drag||!dirty())return;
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
    if(!src.length||saving||drag)return;
    dst.push(snapshot());
    layout=src.pop();applier.apply(layout);syncFields();updateActions();paint();
  }

  toggle.onclick=()=>open(!active);
  ui('exit').onclick=()=>open(false);
  ui('prev').onclick=()=>{if(!drag)deck.prev();};
  ui('next').onclick=()=>{if(!drag)deck.next();};
  ui('undo').onclick=()=>restore(undo,redo);ui('redo').onclick=()=>restore(redo,undo);
  ui('save').onclick=save;
  ui('marquee').onclick=()=>{if(!drag){type.reset();syncFields();setArmed(!armed);}};
  ui('undo-all').onclick=()=>{
    if(!dirty()||saving||drag)return;
    const before=snapshot();
    layout=JSON.parse(savedJSON);applier.apply(layout);
    undo.length=0;redo.splice(0,redo.length,before);
    syncFields();updateActions();paint();
    ui('status').textContent='已撤回所有未保存改动；仍可用「重做」找回。';
  };
  ui('parent').onclick=()=>choose([single()?.el.parentElement]);
  ui('reset').onclick=()=>doChange({x:null,y:null,sx:null,sy:null,font:null,size:null,color:null,parts:null});
  ui('clear-type').onclick=()=>{
    if(type.format({font:null,size:null,color:null}))return;
    const parts=(values(single()).parts??[]).filter(p=>p.text).map(p=>({...p,runs:[]}));
    doChange({font:null,size:null,color:null,parts:parts.length?parts:null});
  };
  ui('font').onchange=e=>typography({font:e.target.value});
  ui('color').onchange=e=>typography({color:e.target.value});
  for(const key of ['x','y','size','width','height']){
    const input=ui(key);
    input.addEventListener('keydown',event=>{if(event.key==='Enter')input.blur();});
    input.addEventListener('change',()=>{
      if(!selected.length)return;
      if(key==='size'&&input.value==='')return typography({size:null});
      const n=input.valueAsNumber;
      if(!Number.isFinite(n)||!input.checkValidity()){syncFields();return;}
      const before=snapshot(),area=measured(),{left,top,scale}=canvasFrame();
      if(key==='width'||key==='height'){
        const axis=key==='width'?'x':'y',length=area[key]/scale;
        if(length<.5)return syncFields();
        const ratio=n/length;
        adjustGroup(poses(scale),area,axis==='x'?ratio:1,axis==='y'?ratio:1,axis,ui('ratio').checked);
      }else if(key==='x'||key==='y'){
        // Absolute in the UI, relative to the original layout in saved files.
        moveSelection(poses(scale),key==='x'?left+n*scale-area.left:0,key==='y'?top+n*scale-area.top:0);
      }else return typography({[key]:round(n)});
      history(before);syncFields();paint();
    });
  }
  const swallow=event=>{if(active){event.preventDefault();event.stopImmediatePropagation();}};
  for(const event of ['click','dblclick','contextmenu'])container.addEventListener(event,swallow,true);
  function pointerDown(event){
    if(!active||event.button!==0)return;
    if(type.picking()){event.stopImmediatePropagation();return;}
    event.preventDefault();event.stopImmediatePropagation();
    if(document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const slide=current();
    let target=event.target;
    if(target===box){
      if(!armed&&!isAdditive(event)&&!event.altKey)return startDrag(event,'move');
      // Modifier clicks still address layers beneath the draggable outline.
      target=document.elementsFromPoint(event.clientX,event.clientY).find(node=>slide.contains(node));
    }
    let el=target instanceof Element?atomic(target):null;
    while(el&&el!==slide&&!selectable(el,slide))el=el.parentElement;
    if(el===slide)el=null;
    if(event.altKey&&el&&selectable(el.parentElement,slide))el=el.parentElement;
    const member=el&&selected.some(item=>item.el===el||item.el.contains(el));
    // Empty parts of containers and SVGs start a marquee, not a drag on the whole layout.
    const isBackground=el?.matches('svg, div, figure, article, header, g') &&
      ![...el.childNodes].some(n=>(n.nodeType===Node.TEXT_NODE||n.matches?.(wrapper))&&n.textContent.trim());
    if(armed||!el||(isBackground&&!member&&!event.altKey)){
      startDrag(event,'marquee',armed?null:el);return;
    }
    if(isAdditive(event)){toggleElement(el);return;}
    if(!member)choose([el]);
    startDrag(event,'move');
  }
  container.addEventListener('pointerdown',pointerDown,true);
  box.addEventListener('pointerdown',pointerDown);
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
    if(drag||event.target instanceof Element&&event.target.closest(controls))return;
    if(event.key==='Escape'){event.preventDefault();choose([]);setArmed(false);return;}
    if(mod&&['z','y'].includes(event.key.toLowerCase())){
      event.preventDefault();
      if(event.shiftKey||event.key.toLowerCase()==='y')restore(redo,undo);
      else restore(undo,redo);
    }
    if(selected.length&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)){
      event.preventDefault();
      const dir=event.key.slice(5),{scale}=canvasFrame(),n=(event.shiftKey?10:1)*scale,before=snapshot();
      moveSelection(poses(scale),n*(dir==='Right'?1:dir==='Left'?-1:0),
        n*(dir==='Down'?1:dir==='Up'?-1:0));
      history(before);syncFields();paint();
    }
  },true);
  window.addEventListener('beforeunload',event=>{
    if(dirty()){event.preventDefault();event.returnValue='';}
  });
  // Course listeners update custom phase visibility during the same Reveal event.
  for(const event of ['slidechanged','fragmentshown','fragmenthidden']){
    deck.on(event,()=>{type.reset();requestAnimationFrame(syncLayers);});
  }
  window.addEventListener('resize',()=>{if(active)requestAnimationFrame(syncFields);});
}
