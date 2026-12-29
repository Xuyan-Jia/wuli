import {readFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';

// Identify only the owner's guarded, synchronous reset function. Insert a
// second way to enter that function, never a simulated slide/fragment event.
function painter(code,ast,name){
    const functions=new Map();
    function walk(node,visit){
        if(!node?.type)return;
        visit(node);
        for(const child of Object.values(node)){
            if(Array.isArray(child))child.forEach(item=>walk(item,visit));
            else if(child?.type)walk(child,visit);
        }
    }
    walk(ast,node=>{
        const fn=node.type==='VariableDeclarator'?node.init:node;
        if(!node.id?.name || !['FunctionDeclaration','FunctionExpression','ArrowFunctionExpression'].includes(fn?.type))return;
        const group=functions.get(node.id.name)||[];
        group.push(fn);
        functions.set(node.id.name,group);
    });
    const declarations=functions.get(name);
    if(declarations?.length!==1)return;
    const fn=declarations[0];
    if(fn.type!=='FunctionDeclaration'||fn.params.length)return;
    // A reset can start an animation through a helper (e.g. update → animate
    // → requestAnimationFrame). Only prepaint synchronous call chains.
    const pending=new Set([fn]);
    for(const helper of pending){
        const body=code.slice(helper.body.start,helper.body.end);
        if(helper.async||helper.generator||
           /requestAnimationFrame|setInterval|setTimeout|queueMicrotask|deck\.slide\(|\.(play|animate)\(/.test(body))return;
        walk(helper.body,node=>{
            if(node.type==='CallExpression' && node.callee.type==='Identifier')
                for(const target of functions.get(node.callee.name)||[])pending.add(target);
        });
    }
    for(const item of fn.body.body){
        if(item.type!=='IfStatement')continue;
        const {start,end}=item.test;
        const m=/^deck\.getCurrentSlide\(\)\s*!==\s*(\w+(?:\.closest\(['"]section['"]\))?)$/.exec(code.slice(start,end));
        if(!m)continue;
        const head=code.slice(fn.start,fn.body.start);
        if(!head.includes('()'))return;
        return code.slice(0,fn.start)+head.replace('()','(wuliPreview)')+
            code.slice(fn.body.start,end)+' && wuliPreview!=='+m[1]+code.slice(end);
    }
}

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
            if(name && !result.includes('wuliPreview') && this.parse){
                const warm=painter(result,this.parse(result),name);
                if(warm)result=warm.replace(call,m=>m.slice(0,-1)+',true)');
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
            // Animated labels may set visibility:visible inside a hidden panel.
            const box={display:'block',visibility:'hidden',opacity:'0',position:'absolute',
                inset:'0 auto auto 0',width:'100%','pointer-events':'none'};
            for(const [prop,value] of Object.entries(box))copy.append({prop,value,important:true});
            layer.append(copy);
            root.append(layer);
        }
    };
}
