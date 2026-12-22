import {elementKey} from './overrides.js';
import {slots,sourceText,resolvePart,textHost,wrapper} from './text.js';

function styles(value,runs){
  const list=Array(value.length).fill({});
  for(const {start,end,...style} of runs)list.fill(style,start,end);
  return list;
}
function pack(list){
  const runs=[];
  list.forEach(({font,size,color},i)=>{
    if(!font&&!size&&!color)return;
    const prev=runs.at(-1);
    if(prev?.end===i&&prev.font===font&&prev.size===size&&prev.color===color)prev.end++;
    else runs.push({start:i,end:i+1,...(font?{font}:{}),...(size?{size}:{}),...(color?{color}:{})});
  });
  return runs;
}

// Preserve formatting outside the typed replacement, including IME input.
function replaceText(old,value,runs){
  let a=0,b=0;
  while(a<Math.min(old.length,value.length)&&old[a]===value[a])a++;
  while(b<Math.min(old.length,value.length)-a&&old.at(-1-b)===value.at(-1-b))b++;
  const list=styles(old,runs);
  return pack([...list.slice(0,a),...Array(value.length-a-b).fill(list[a]??list[a-1]??{}),...list.slice(old.length-b)]);
}

export function textTools({ui,box,container,values,change,snapshot,history,syncFields,paint,choose,atomic,updateActions}){
  const input=ui('text'),picker=ui('part');
  let targets=[],target=null,start=0,end=0,typing=null;
  function read(){
    const {item,slot}=target;
    const node=slots(item.el)[slot];
    if(!node)return null;
    const source=sourceText(node);
    const part=resolvePart(values(item).parts?.find(p=>p.slot===slot),source);
    return {...part,slot,value:part.text??source};
  }
  function write({slot,source,text,runs}){
    const {item}=target;
    const parts=(values(item).parts??[]).filter(p=>p.slot!==slot);
    if(text||runs.length)parts.push({slot,source,...(text?{text}:{}),runs});
    change(item,{parts:parts.length?parts:null});
  }
  function finishTyping(){
    if(typing){history(typing);typing=null;}
  }
  function clear(){
    finishTyping();
    start=end=0;
    input.setSelectionRange(0,0);
    CSS.highlights?.delete('wuli-selection');
  }
  function highlight(){
    CSS.highlights?.delete('wuli-selection');
    if(!target||start===end||!CSS.highlights)return;
    const node=slots(target.item.el)[target.slot];
    if(!node)return;
    const range=document.createRange();
    const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    let offset=node.textContent.length-node.textContent.trimStart().length;
    let from=start+offset,to=end+offset;
    for(let n=node.nodeType===3?node:walker.nextNode();n;n=walker.nextNode()){
      if(from>=0&&from<n.length)range.setStart(n,from);
      if(to<=n.length){range.setEnd(n,to);CSS.highlights.set('wuli-selection',new Highlight(range));return;}
      from-=n.length;to-=n.length;
    }
  }
  function mode(on){
    box.classList.toggle('we-picking',on);
    container.classList.toggle('we-picking',on);
    ui('pick').setAttribute('aria-pressed',String(on));
    ui('pick').textContent=on?'退出选字':'画面选字';
  }
  const picking=()=>container.classList.contains('we-picking');
  function reset(){
    mode(false);clear();targets=[];target=null;
  }
  function sync(item){
    ui('clear-type').textContent='恢复原文字样式';
    if(!item){reset();return null;}
    if(!targets.length||targets[0].root!==item.el){
      reset();
      for(const el of [item.el,...item.el.querySelectorAll('*')]){
        if(el.closest(wrapper)||!textHost(el)||!el.getClientRects().length||getComputedStyle(el).visibility!=='visible')continue;
        slots(el).forEach((node,slot)=>{
          if(sourceText(node).length>4096||slot>=128)return;
          targets.push({root:item.el,item:{el,key:elementKey(el,item.slide),slide:item.slide},slot});
        });
      }
      picker.replaceChildren(...targets.map(({item,slot},i)=>
        new Option((i+1)+' · '+slots(item.el)[slot].textContent.trim().slice(0,26),String(i))));
      target=targets[0];
    }
    const part=target&&read();
    ui('copy').hidden=!part;
    picker.hidden=targets.length<2;
    if(!part)return null;
    picker.selectedOptions[0].textContent=(picker.selectedIndex+1)+' · '+part.value.slice(0,26);
    if(input.value!==part.value&&!(document.activeElement===input&&!input.value.trim())){
      input.value=part.value;
      end=Math.min(end,input.value.length);start=Math.min(start,end);
      input.setSelectionRange(start,end);
    }
    const el=target.item.el;
    input.readOnly=!!el.closest('output,[data-live-value]')||el.matches('[id$="-out"]');
    const partial=end>start;
    ui('scope').textContent=partial?'已选「'+input.value.slice(start,end).slice(0,14)+'」':
      input.readOnly?'动态读数 · 拖选数字修改样式':'可直接改字，拖选后只设置选中部分';
    ui('whole').hidden=!partial;
    ui('clear-type').textContent=partial?'清除选区格式':'恢复原文字样式';
    highlight();
    if(!partial)return null;
    const style=part.runs.find(r=>r.start<=start&&r.end>start)??{};
    return {el,style};
  }
  function format(patch){
    if(!target||end<=start)return false;
    const part=read();
    if(!part||part.value!==input.value){clear();syncFields();return true;}
    const list=styles(part.value,part.runs);
    for(let i=start;i<end;i++)list[i]={...list[i],...patch};
    const before=snapshot();
    write({...part,runs:pack(list)});
    history(before);syncFields();paint();
    return true;
  }
  function selection(){
    if(document.activeElement!==input||!target)return;
    start=input.selectionStart;end=input.selectionEnd;
    syncFields();
  }
  for(const event of ['select','keyup','pointerup','selectionchange'])input.addEventListener(event,selection);
  input.addEventListener('blur',()=>{
    finishTyping();
    if(target)syncFields();
  });
  input.addEventListener('input',()=>{
    if(!target||input.readOnly)return;
    const part=read(),value=input.value;
    if(!part||!value.trim())return;
    typing??=snapshot();
    const runs=replaceText(part.value,value,part.runs);
    write({...part,text:value===part.source?undefined:value,runs});
    start=input.selectionStart;end=input.selectionEnd;
    picker.selectedOptions[0].textContent=(picker.selectedIndex+1)+' · '+value.slice(0,26);
    updateActions();ui('undo').disabled=false;paint();highlight();
  });
  picker.onchange=()=>{clear();target=targets[picker.selectedIndex];syncFields();input.focus();};
  ui('whole').onclick=()=>{clear();syncFields();};
  ui('pick').onclick=()=>mode(!picking());
  box.addEventListener('dblclick',()=>{if(target)mode(true);});

  // Native slide selection is independent of the textarea's focus. Capture
  // offsets before moving focus or rebuilding the formatted text.
  window.addEventListener('pointerup',event=>{
    if(!picking()||!container.contains(event.target))return;
    const selection=window.getSelection();
    if(!selection.rangeCount||selection.isCollapsed)return;
    const range=selection.getRangeAt(0);
    if(!container.contains(range.commonAncestorContainer))return;
    const host=range.startContainer.nodeType===3?range.startContainer.parentElement:range.startContainer;
    const el=host.closest(wrapper)?.parentElement??host;
    const slot=slots(el).findIndex(n=>n.contains(range.startContainer)&&n.contains(range.endContainer));
    if(slot<0||!textHost(el)){
      ui('scope').textContent='请在同一段普通文字内拖选';
      return;
    }
    const node=slots(el)[slot],prefix=range.cloneRange();
    prefix.selectNodeContents(node);
    prefix.setEnd(range.startContainer,range.startOffset);
    const offset=prefix.toString().length-(node.textContent.length-node.textContent.trimStart().length);
    const length=range.toString().length;
    selection.removeAllRanges();
    choose([atomic(el)]);
    const i=targets.findIndex(t=>t.item.el===el&&t.slot===slot);
    if(i<0)return;
    target=targets[i];picker.selectedIndex=i;
    start=Math.max(0,offset);end=Math.min(read().value.length,offset+length);
    syncFields();
    input.focus({preventScroll:true});input.setSelectionRange(start,end);
  });
  return {sync,reset,format,picking};
}
