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
        name:'wuli-step-events',enforce:'pre',apply:'build',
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
            const result=code.replace(/(for\s*\(const\s+(\w+)\s+of\s+\[(?:['"](?:slidechanged|fragmentshown|fragmenthidden)['"],?\s*){3}\]\)\s*)deck\.on\((\2,\s*\w+\))/g,
                (_,loop,name,args)=>loop+'deck.onSlide('+owner+','+args);
            if(result!==code)return {code:result,map:null};
        }
    };
}

// Mirror the lesson's display cascade only for text marked by the player.
// When a step becomes active, revert-layer restores the exact author styles,
// including flex/grid positioning, without a forced synchronous style read.
export function stepPanels(){
    return {
        postcssPlugin:'wuli-step-panels',
        Once(root,{postcss}){
            if(!root.source.input.file?.includes('/courses/'))return;
            const layer=postcss.atRule({name:'layer',params:'wuli-prepare'});
            for(const rule of root.nodes){
                if(rule.type!=='rule'||rule.selector.includes('::'))continue;
                const display=rule.nodes.findLast(d=>d.prop==='display');
                if(!display)continue;
                const selectors=rule.selectors.map(s=>s+':where([data-wuli-panel="step"])');
                const copy=postcss.rule({selector:selectors.join(',')});
                const hidden=display.value==='none';
                const box={display:'block',visibility:'hidden',position:'absolute',
                    inset:'0 auto auto 0',width:'100%','pointer-events':'none'};
                for(const [prop,value] of Object.entries(box)){
                    copy.append({prop,value:hidden?value:'revert-layer',important:true});
                }
                layer.append(copy);
            }
            if(layer.nodes?.length)root.append(layer);
        }
    };
}
