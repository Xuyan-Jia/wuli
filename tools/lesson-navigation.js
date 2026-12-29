import {readFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';

// Lesson modules register one sync function for Reveal's three navigation
// events. Only specialize that exact idiom when the owner is unambiguous.
// Global listeners (toolbar, editor, lifecycle hooks) stay on the original API.
export function stepEvents(book){
    const sections=new Map();
    for(const lesson of book.lessons){
        if(lesson.status==='pending')continue;
        const html=readFileSync(lesson.path,'utf8');
        sections.set(resolve(lesson.dir),Array.from(
            html.matchAll(/<section\b[^>]*?\bid=["']([^"']+)["'][\s\S]*?<\/section>/g),
            ([markup,id])=>({id,markup})));
    }
    return {
        name:'wuli-step-events',enforce:'pre',
        transform(code,id){
            const slides=sections.get(dirname(id));
            if(!slides||!id.endsWith('.js')||!code.includes('fragmentshown'))return;
            const owners=new Set();
            for(const [,key] of code.matchAll(/['"]#?([\w-]+)['"]/g)){
                if(slides.some(slide=>slide.id===key))owners.add(key);
            }
            if(!owners.size){
                for(const [,name] of code.matchAll(/document\.querySelector\(['"]\.([\w-]+)['"]\)/g)){
                    const matches=slides.filter(s=>s.markup.match(/class=["'][^"']+["']/g)
                        ?.some(value=>value.slice(7,-1).split(/\s+/).includes(name)));
                    if(matches.length===1)owners.add(matches[0].id);
                }
            }
            if(owners.size!==1)return;
            const owner=JSON.stringify([...owners][0]);
            let result=code.replace(/(for\s*\(const\s+(\w+)\s+of\s+\[(?:['"](?:slidechanged|fragmentshown|fragmenthidden)['"],?\s*){3}\]\)\s*)deck\.on\((\2,\s*\w+\))/g,
                (_,loop,name,args)=>loop+'deck.onSlide('+owner+','+args);
            if(result===code)return;
            // Only the initial, synchronous drawing of an unvisited page is
            // eligible. Never impersonate the current slide or emit a deck event.
            // Leave callbacks with arguments, timers or navigation alone.
            const call=/deck\.onSlide\("[\w-]+",\w+,\s*(\w+)\)/;
            const name=call.exec(result)?.[1];
            if(name && !result.includes('wuliPreview')){
                const declaration='function '+name+'()';
                const start=result.indexOf(declaration);
                const end=result.indexOf('deck.onSlide(',start);
                const body=result.slice(start,end);
                const guard=/if\s*\(\s*deck\.getCurrentSlide\(\)\s*!==\s*(\w+)\s*\)/;
                if(start>=0 && end>start && result.lastIndexOf(declaration)===start &&
                    guard.test(body.slice(0,220)) && !/requestAnimationFrame|setInterval|setTimeout|deck\.slide\(|\.play\(/.test(body)){
                    const warm=body.replace(declaration,'function '+name+'(wuliPreview)')
                        .replace(guard,'if(deck.getCurrentSlide()!==$1 && wuliPreview!==$1)');
                    result=result.slice(0,start)+warm+result.slice(end).replace(call,m=>m.slice(0,-1)+',true)');
                }
            }
            return {code:result,map:null};
        }
    };
}

// Only style hidden panels. Exclude the explicit reveal selectors from the
// same stylesheet, so active panels use the original flex/grid/absolute rules.
export function stepPanels(){
    return {
        postcssPlugin:'wuli-step-panels',
        Once(root,{postcss}){
            if(!root.source.input.file?.replaceAll('\\','/').includes('/courses/'))return;
            const hide=[],show=[];
            for(const rule of root.nodes){
                if(rule.type!=='rule'||rule.selector.includes('::'))continue;
                const display=rule.nodes.findLast(d=>d.prop==='display');
                if(!display)continue;
                if(display.value==='none')hide.push(...rule.selectors);
                else show.push(...rule.selectors);
            }
            if(!hide.length)return;
            const except=show.length?':not(:is('+show.join(',')+'))':'';
            const selector=':is('+hide.join(',')+')[data-wuli-panel="step"]:not([style*="display:"])'+except;
            const layer=postcss.atRule({name:'layer',params:'wuli-prepare'});
            const copy=postcss.rule({selector});
            const box={display:'block',visibility:'hidden',position:'absolute',
                inset:'0 auto auto 0',width:'100%','pointer-events':'none'};
            for(const [prop,value] of Object.entries(box))copy.append({prop,value,important:true});
            layer.append(copy);
            root.append(layer);
        }
    };
}
