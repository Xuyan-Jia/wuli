import {fonts} from './schema.js';

// One wrapper per edited text node keeps flex items, SVG positions, nested
// controls and lesson event handlers intact. Wrappers are never layout keys.
export const wrapper='[data-we-text]';
export function slots(el){
  return [...el.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE?n.data.trim():n.matches?.(wrapper));
}
export function textHost(el){
  return el && !el.closest('script,style,textarea,select,option,.katex,aside.notes,defs,mask,clipPath,marker,pattern') &&
    (el instanceof HTMLElement || el.matches('text,tspan,textPath'));
}

// A selected number follows a changing readout (e.g. 850 → 1050).
// A different sentence at the same DOM address must not inherit edits.
export function resolvePart(part,source){
  if(!part)return {source,runs:[]};
  if(part.source===source)return part;
  const number=/[+-]?\d+(?:[.,]\d+)?/g;
  if(source.replace(number,'#')!==part.source.replace(number,'#'))return {source,runs:[]};
  const old=[...part.source.matchAll(number)],next=[...source.matchAll(number)];
  if(part.text||!old.length||next.length!==old.length)return {source,runs:[]};
  function map(pos){
    let delta=0;
    for(const [i,m] of old.entries()){
      const end=m.index+m[0].length;
      if(pos<=m.index)break;
      if(pos<end)return next[i].index+Math.min(pos-m.index,next[i][0].length);
      delta+=next[i][0].length-m[0].length;
    }
    return pos+delta;
  }
  const runs=part.runs.map(r=>({...r,start:map(r.start),end:map(r.end)})).filter(r=>r.start<r.end);
  return {source,runs};
}

const raw=new WeakMap();
export function sourceText(node){
  return (raw.get(node)??node.textContent).trim();
}
export function textRenderer(){
  const active=new Map();
  function set(el,parts){
    if(!active.has(el)&&!parts)return;
    if(!textHost(el))return;
    const observer=active.get(el)?.observer??new MutationObserver(()=>set(el,active.get(el)?.parts));
    observer.disconnect();
    const svg=el instanceof SVGElement;
    const span=()=>svg?document.createElementNS(el.namespaceURI,'tspan'):document.createElement('wuli-run');
    slots(el).forEach((node,slot)=>{
      const original=raw.get(node)??node.textContent;
      const source=original.trim();
      const part=resolvePart(parts?.find(p=>p.slot===slot),source);
      if(!part.text&&!part.runs.length){
        if(raw.has(node))node.replaceWith(document.createTextNode(original));
        return;
      }
      const out=span(),value=part.text??source;
      raw.set(out,original);
      out.setAttribute('data-we-text','');
      out.append(original.slice(0,original.length-original.trimStart().length));
      let cursor=0;
      for(const run of part.runs){
        if(run.start>cursor)out.append(value.slice(cursor,run.start));
        const inner=span();
        if(run.font)inner.style.setProperty('font-family',fonts[run.font][1],'important');
        if(run.size)inner.style.setProperty('font-size',run.size+'px','important');
        if(run.color)inner.style.setProperty(svg?'fill':'color',run.color,'important');
        inner.textContent=value.slice(run.start,run.end);
        out.append(inner);
        cursor=run.end;
      }
      out.append(value.slice(cursor)+original.slice(original.trimEnd().length));
      node.replaceWith(out);
    });
    if(parts){
      active.set(el,{parts,observer});
      observer.observe(el,{childList:true,characterData:true,subtree:true});
    }else active.delete(el);
  }
  function prune(seen){
    for(const el of active.keys())if(!seen.has(el))set(el,null);
  }
  return {set,prune};
}
