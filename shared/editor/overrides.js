import {textRenderer,wrapper} from './text.js';
import { emptyLayout, endpoint, fonts, isLayout } from './schema.js';

const idPattern=/^[a-zA-Z_][a-zA-Z0-9_.:-]{0,95}$/;
const storage={
  'vibrations-6-1':()=>import('../../courses/mechanics/vibrations-6-1/layout.overrides.json'),
  'vibrations-6-2':()=>import('../../courses/mechanics/vibrations-6-2/layout.overrides.json'),
  'kinematics-1-5':()=>import('../../courses/mechanics/kinematics-1-5/layout.overrides.json'),
  'kinematics-1-4':()=>import('../../courses/mechanics/kinematics-1-4/layout.overrides.json'),
  'kinematics-1-3':()=>import('../../courses/mechanics/kinematics-1-3/layout.overrides.json'),
  'kinematics-1-2':()=>import('../../courses/mechanics/kinematics-1-2/layout.overrides.json'),
  'kinematics-1-1':()=>import('../../courses/mechanics/kinematics-1-1/layout.overrides.json'),
  'thin-film':()=>import('../../courses/optics/thin-film/layout.overrides.json'),
};
export const isSVGPart = el => el instanceof SVGElement && !(el instanceof SVGSVGElement);

export function findCourse(slides) {
  const id=slides[0]?.id;
  if(id==='mk-6-1-01') return 'vibrations-6-1';
  if(id==='mk-6-2-01') return 'vibrations-6-2';
  if(id==='mk-1-5-01') return 'kinematics-1-5';
  if(id==='mk-1-4-01') return 'kinematics-1-4';
  if(id==='mk-1-3-01') return 'kinematics-1-3';
  if(id==='mk-1-2-01') return 'kinematics-1-2';
  if(id==='mk-1-1-01') return 'kinematics-1-1';
  if(id==='l4-opening-01') return 'thin-film';
  return null;
}

export function elementKey(el,slide) {
  const steps=[];
  for(let node=el;node&&node!==slide;node=node.parentElement){
    if(idPattern.test(node.id) && document.getElementById(node.id)===node){
      steps.unshift('#'+node.id);break;
    }
    const tag=node.localName.toLowerCase();
    const peers=[...node.parentElement.children].filter(child=>!child.matches(wrapper)&&child.localName.toLowerCase()===tag);
    steps.unshift(tag+':'+(peers.indexOf(node)+1));
  }
  return steps.join('/');
}

export function locateElement(slide,key) {
  let el=slide;
  for(const step of key.split('/')){
    if(step.startsWith('#')){
      el=document.getElementById(step.slice(1));
      if(!el||!slide.contains(el)) return null;
    } else {
      const [tag,n]=step.split(':');
      el=[...el.children].filter(child=>!child.matches(wrapper)&&child.localName.toLowerCase()===tag)[Number(n)-1];
      if(!el) return null;
    }
  }
  return el===slide?null:el;
}

export async function getLayout(course) {
  if(!course) return {layout:emptyLayout(),revision:null};
  try {
    if(import.meta.env.DEV && location.hostname==='127.0.0.1'){
      const response=await fetch(endpoint+course,{cache:'no-store'});
      if(!response.ok) throw Error('编辑存储不可用');
      const saved=await response.json();
      if(!isLayout(saved.layout)) throw Error('排版记录格式不正确');
      return saved;
    }
    const module=await storage[course]();
    if(!isLayout(module.default)) throw Error('排版记录格式不正确');
    return {layout:module.default,revision:null};
  } catch(error){
    console.warn('未能加载保存的排版，使用课件原始版式。',error);
    return {layout:emptyLayout(),revision:null};
  }
}

// Restore only properties this tool owns; keep all animation classes and inline
// state controlled by the lesson (including the existing transform and SVG pose).
export function layoutApplier(slides) {
  const byId=new Map(slides.map(s=>[s.id,s]));
  const states=new Map(),text=textRenderer();
  function write(el,props){
    let state=states.get(el);
    if(!state){state=new Map();states.set(el,state);}
    for(const [prop,original] of state){
      if(Object.hasOwn(props,prop)) continue;
      if(original.value) el.style.setProperty(prop,original.value,original.priority);
      else el.style.removeProperty(prop);
      state.delete(prop);
    }
    for(const [prop,value] of Object.entries(props)){
      if(!state.has(prop)) state.set(prop,{
        value:el.style.getPropertyValue(prop),priority:el.style.getPropertyPriority(prop)
      });
      el.style.setProperty(prop,value,'important');
    }
    if(!state.size) states.delete(el);
  }
  function set(slideId,key,values){
    const slide=byId.get(slideId),el=slide&&locateElement(slide,key);
    if(!el) return false;
    text.set(el,values.parts);
    // Keep saved styles and the whole diagram pose, but never separate its geometry.
    // Do not mutate the teacher's saved layout.
    if(el.matches('[data-layout-unit] *')) {
      values={font:values.font,size:values.size,color:values.color};
    }
    const props={};
    if(values.x || values.y) props.translate=`${values.x||0}px ${values.y||0}px`;
    if((values.sx??1)!==1 || (values.sy??1)!==1){
      props.scale=`${values.sx??1} ${values.sy??1}`;
      props['transform-origin']='0 0';
      if(isSVGPart(el)) props['transform-box']='fill-box';
    }
    // CSS transforms do not apply to non-replaced inline boxes. A marquee
    // may select a formula's outer span rather than the .katex span itself.
    // Handle all such HTML boxes here so drag, scaling and saved poses agree.
    if((props.translate || props.scale) && el instanceof HTMLElement &&
       !el.matches('img,video,audio,canvas,iframe,embed,object') &&
       (states.get(el)?.has('display') || getComputedStyle(el).display==='inline')){
      props.display='inline-block';
    }
    if(values.font) props['font-family']=fonts[values.font][1];
    if(values.size) props['font-size']=values.size+'px';
    if(values.color) props[isSVGPart(el)?'fill':'color']=values.color;
    write(el,props);
    return true;
  }
  function apply(layout) {
    const seen=new Set();
    for(const [slideId,items] of Object.entries(layout.slides)){
      for(const [key,values] of Object.entries(items)){
        const slide=byId.get(slideId),el=slide&&locateElement(slide,key);
        if(el){seen.add(el);set(slideId,key,values);}
      }
    }
    text.prune(seen);
    for(const el of states.keys()) if(!seen.has(el)) write(el,{});
  }
  function originalFontFamily(el) {
    const prop='font-family',original=states.get(el)?.get(prop);
    if(!original) return getComputedStyle(el).fontFamily;
    const current=el.style.getPropertyValue(prop),priority=el.style.getPropertyPriority(prop);
    if(original.value)el.style.setProperty(prop,original.value,original.priority);
    else el.style.removeProperty(prop);
    try{return getComputedStyle(el).fontFamily;}
    finally{el.style.setProperty(prop,current,priority);}
  }
  return {apply,set,originalFontFamily};
}
