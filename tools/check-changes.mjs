// Build the classroom version and test published sections under the Pages prefix.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {catalog} from './catalog.js';
import {launch} from './section-pdf.js';

import {offline} from './pages-offline.mjs';
import {build} from 'vite';
import {execFileSync} from 'node:child_process';
await build({mode:'release',build:{manifest:'manifest.json'},logLevel:'error',plugins:[{
    name:'pages-only',enforce:'pre',
    load(id){if(id.endsWith('/shared/components/section-export.js'))return 'export {};';}
}]});
await offline(catalog());
const size=parseInt(execFileSync('du',['-sb','dist'],{encoding:'utf8'}));
console.log('Website bytes',size);
assert(size<1e9);
const book=catalog();
const root=resolve('dist')+sep;
const prefix='/wuli/';
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.pdf':'application/pdf',
    '.woff2':'font/woff2','.svg':'image/svg+xml','.webp':'image/webp'};
const bad=[];
let disconnected=false;
const server=createServer(async (req,res)=>{
    try{
        const url=decodeURIComponent(req.url.split('?')[0]);
        if(url==='/favicon.ico'){res.writeHead(204);res.end();return;}
        const path=resolve(root,url.slice(prefix.length));
        if(!url.startsWith(prefix)||!path.startsWith(root)||req.method!=='GET')throw Error();
        if(disconnected){bad.push(url);res.destroy();return;}
        const body=await readFile(path);
        res.writeHead(200,{'content-type':types[extname(path)]||'application/octet-stream','content-length':body.length});
        res.end(body);
    }catch{
        bad.push(req.url);
        res.writeHead(404);res.end();
    }
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+prefix;

import {createServer as makeDev} from 'vite';
process.env.NODE_ENV="development";
const dev=await makeDev({server:{host:'127.0.0.1',port:0},logLevel:'error'});
await dev.listen();
const local='http://127.0.0.1:'+dev.httpServer.address().port+'/';
let browser;
try{
 browser=await launch();
 const open=async(p,site,id,hash='')=>{
   await p.goto(site+book.lessons.find(l=>l.id===id).path+hash);
   await p.waitForSelector(site===base?'html[data-offline="ready"]:not([data-wuli-startup])':'.presentation-toolbar .we-entry',{timeout:16000});
   await p.evaluate(()=>document.fonts.ready);
await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
await p.evaluate(async()=>{
 const fonts=Array.from(document.fonts).filter(f=>/^(KaTeX_|Wuli-)/.test(f.family));
 await Promise.all(fonts.map(f=>f.load()));await document.fonts.ready;
});
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:76,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };

const mobile=true;
const pages=await Promise.all([local,base].map(async site=>{
 const p=await browser.newPage({viewport:mobile?{width:844,height:390}:{width:1600,height:900},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?2:1});
 p.on('pageerror',e=>bad.push([p.url(),e.message]));
 p.on('dialog',d=>d.dismiss());
 return p;
}));
const totals={pages:0,steps:0,reverse:0,pressed:0,ranges:0,other:0,frames:0,animations:0,canvas:0};
for(const l of book.lessons.filter(l=>l.status==='published')){
 const pair=await Promise.all(pages.map(async(p,i)=>{
   await open(p,i?base:local,l.id);
   await p.addStyleTag({content:'*,*:before,*:after{transition:none!important}'});
   await p.evaluate(async()=>{
     const source=document.querySelector('.slides').textContent;
     await document.fonts.load('40px "Zhuque Fangsong"',source).catch(()=>{});
     await document.fonts.ready;
   });
   return p.evaluate(async totals=>{
     const states={},warnings=[],next=document.querySelector('[data-action=next]'),prev=document.querySelector('[data-action=prev]');
     const slides=Array.from(document.querySelectorAll('.slides>section'));
     let now=1000000,frame=10000000;
     const queue=new Map();
     Object.defineProperty(performance,'now',{value:()=>now,configurable:true});
     window.requestAnimationFrame=cb=>{queue.set(++frame,cb);return frame};
     const cancel=window.cancelAnimationFrame;
     window.cancelAnimationFrame=id=>{if(!queue.delete(id))cancel(id)};
     function tick(ms){
        now+=ms;
        const list=Array.from(queue.keys());
        for(const id of list){
          const cb=queue.get(id);queue.delete(id);
          if(cb){totals.frames++;cb(now)}
        }
     }
     const small=document.createElement('canvas');small.width=48;small.height=27;const pen=small.getContext('2d',{willReadFrequently:true});
     function fingerprint(c){
        if(!c.width||!c.height)return '-';
        pen.clearRect(0,0,48,27);pen.drawImage(c,0,0,48,27);
        const a=pen.getImageData(0,0,48,27).data;let h=1;
        for(let x of a)h=(Math.imul(h,31)+x)|0;
        return h;
     }
     function shown(el){
        if(!el.getClientRects().length||getComputedStyle(el).visibility!=='visible')return false;
        for(let node=el;node&&!node.classList.contains('present');node=node.parentElement)if(getComputedStyle(node).opacity==='0')return false;
        return true;
     }
     const controls='button,input,select,textarea';
     const hash=str=>{let a=0;for(let i=0;i<str.length;i++)a=(Math.imul(31,a)+str.charCodeAt(i))|0;return a};
     function snapshot(s,k){
       const ui=Array.from(s.querySelectorAll(controls+',output,[aria-pressed]')).filter(shown).map(el=>[el.id,el.textContent.trim().slice(0,45),el.value,el.checked,el.disabled,el.getAttribute('aria-pressed')].join('/')).join(';');
       const svgs=[...s.querySelectorAll('svg:not(.katex svg)')].filter(shown).map(svg=>hash(svg.outerHTML.replace(/(\d+\.\d{4})\d+/g,'$1')));
       const cc=[...s.querySelectorAll('canvas')].filter(shown).map(fingerprint);
       totals.canvas+=cc.length;
       states[k]={ui,svgs:svgs.join(),cc:cc.join(),stage:JSON.stringify(Object.entries(s.dataset).filter(([k])=>!k.startsWith('wuli')&&k!=='fragment').sort()),frag:s.querySelectorAll('.fragment.visible').length};
     }
     const index=el=>new Set([...el.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size;
     const seq=[];
     for(const s of slides){
       totals.pages++;
       const steps=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
       for(let j=0;j<=steps;j++){
         const id=s.id+'+'+j;
         if(!s.matches('.present')||index(s)!==j){warnings.push([id,'forward',document.querySelector('section.present')?.id,index(s)]);return {states,warnings,totals}}
         totals.steps++;
         seq.push([s,j]);
         tick(16);tick(61);tick(290);
         snapshot(s,id+':entry');
         tick(1000);tick(3000);tick(200);
         const items=Array.from(s.querySelectorAll(controls));
         for(const [i,c] of items.entries()){
            if(!shown(c)||c.disabled||c.closest('form,a,aside.notes')||c.type==='file')continue;
            const name=id+':'+(c.id||c.localName+'-'+i);
            if(c.matches('input[type=range]')){
               totals.ranges++;const low=Number(c.min||0),high=Number(c.max||100);
               c.value=String(low+(high-low)*(+c.value<(low+high)/2?.76:.21));
               c.dispatchEvent(new Event('input',{bubbles:true}));c.dispatchEvent(new Event('change',{bubbles:true}));
            }else if(c.matches('button,input[type=checkbox],input[type=radio]')){
               totals.pressed++;c.click();
            }else if(c.matches('select')&&c.options.length>1){
               totals.other++;c.selectedIndex=(c.selectedIndex+1)%c.options.length;c.dispatchEvent(new Event('change',{bubbles:true}));
            }else continue;
            if(!s.matches('.present')||index(s)!==j){
                tick(16);tick(200);snapshot(s,name+':navigated');
                let n=0;
                while(!s.matches('.present')&&n++<40)(slides.indexOf(document.querySelector('section.present'))>slides.indexOf(s)?prev:next).click();
                while(index(s)!==j&&n++<80)(index(s)>j?prev:next).click();
                if(!s.matches('.present')||index(s)!==j){warnings.push([name,'failed to return']);return {states,warnings,totals}}
                continue;
            }
            tick(16);tick(70);tick(160);tick(200);
            snapshot(s,name);
            if(queue.size){totals.animations++;tick(201);tick(550);snapshot(s,name+':running')}
         }
         if(!next.disabled)next.click();
       }
     }
     for(let i=seq.length-1;i>=0;i--){
       const [s,j]=seq[i];tick(17);
       if(!s.matches('.present')||index(s)!==j){warnings.push([s.id,j,'reverse',document.querySelector('section.present')?.id,index(s)]);break}
       totals.reverse++;
       snapshot(s,s.id+'+'+j+':reverse');
       if(!prev.disabled)prev.click();
     }
     return {states,warnings,totals};
   },Object.fromEntries(Object.keys(totals).map(k=>[k,0])));
 }));
 const [a,b]=pair;
 for(const f in totals)totals[f]+=b.totals[f];
 const diffs={};
 for(const side of pair)if(side.warnings.length)console.log('WARNINGS',l.id,JSON.stringify(side.warnings));
 for(const k of new Set([...Object.keys(a.states),...Object.keys(b.states)])){
   const one=a.states[k],two=b.states[k];
   for(const f of ['ui','stage','frag','cc','svgs']){
     if(one?.[f]===two?.[f])continue;
     const name=k.split('+')[0]+' '+f, v=diffs[name]??={n:0,ex:[]};v.n++;
     if(v.ex.length<2)v.ex.push([k,String(one?.[f]).slice(0,160),String(two?.[f]).slice(0,160)]);
   }
 }
 for(const k in diffs)console.log('ACT',JSON.stringify({k,...diffs[k]}));
 
 console.log('ACTCHECK',l.id,JSON.stringify(b.totals));
}
console.log('RESULT',JSON.stringify(totals));
for(const p of pages)await p.close();
console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}