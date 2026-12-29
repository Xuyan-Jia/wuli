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
const report=JSON.parse(await readFile('dist/manifest.json','utf8'));
for(const [key,val] of Object.entries(report))if(key.includes('optics')||key.includes('kinematics-1-2')||val.file?.includes('optics-'))console.log('META',key,JSON.stringify(val).slice(0,500));
const source=await readFile('dist/courses/mechanics/kinematics-1-2/index.html','utf8');console.log('HEAD',source.slice(0,800).replaceAll('\n',' '));
for(const path of source.matchAll(/href=".*?(assets\/[^"]*?\.css)"/g)){
 const str=await readFile('dist/'+path[1],'utf8');
 console.log('SHEET',path[1],str.length,str.indexOf('.reveal .slides'),str.indexOf('KaTeX_Size1'),str.indexOf('.swim'),str.indexOf('--paper:'),str.slice(0,80));
}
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
   await p.waitForSelector(site===base?'html[data-offline="ready"]:not([data-wuli-startup])':'.presentation-toolbar',{timeout:16000});
   await p.evaluate(()=>document.fonts.ready);
if(site===local)console.log('DEV',await p.locator('.we-entry').count(),await p.title());
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:76,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };
const pages=[];
for(const site of [local,base]){
 const p=await browser.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
 p.on('pageerror',e=>bad.push([p.url(),e.message]));
 pages.push(p);
}
let total=0,formulas=0,changes=0,wraps=0;
for(const lesson of book.lessons.filter(l=>l.status==='published')){
 const data=[];
 for(const [i,p] of pages.entries()){
   await open(p,i?base:local,lesson.id);
   await p.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important}'});
   await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
   await p.evaluate(async()=>{
    await Promise.allSettled([...document.fonts].filter(f=>/^KaTeX_/.test(f.family)||f.family.startsWith('Wuli-')).map(f=>f.load()));
    await document.fonts.ready;
   });
   data.push(await p.evaluate(async()=>{
     const result={},next=document.querySelector('[data-action=next]');
     for(const s of document.querySelectorAll('.slides>section')){
       await new Promise(requestAnimationFrame);
       const count=new Set([...s.querySelectorAll('.fragment')].map(e=>e.dataset.fragmentIndex)).size;
       for(let step=0;step<=count;step++){
          if(!s.matches('.present'))throw Error(s.id+' step '+step);
          const rect=s.getBoundingClientRect(),k=rect.width/1600;
          const name=s.id+'+'+step;
          const out=result[name]={};
          let pos=0;
          for(const el of s.querySelectorAll('h1,h2,h3,h4,.katex,p,button,label,input,output,select,img,video,svg:not(.katex svg),canvas,div,article,blockquote,footer,li,span:not(.katex *)')){
             if(el.closest('svg,.katex,aside.notes')&&!el.matches('.katex,svg:not(.katex svg)'))continue;
             if(el.matches('div,span:not(.katex)')&&![...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim()))continue;
             const tag=el.id||el.classList[0]||el.tagName;
             const key=tag+'-'+pos++;
             const b=el.getBoundingClientRect();
             if(el.matches('.katex')){
                out['SIZE'+key]=[Math.round(parseFloat(getComputedStyle(el).fontSize)*100),el.getClientRects().length];
             }
             if(!b.width||!b.height)continue;
             const c=getComputedStyle(el);
             if(c.visibility!=='visible'||+c.opacity===0)continue;
             let hidden=false;
             for(let parent=el.parentElement;parent&&parent!==s;parent=parent.parentElement)if(+getComputedStyle(parent).opacity===0){hidden=true;break}
             if(hidden)continue;
             const box=[(b.left-rect.left)/k,(b.top-rect.top)/k,b.width/k,b.height/k,parseFloat(c.fontSize)].map(Math.round);
             out[key]=box;
          }
          if(!next.disabled)next.click();
       }
     }
     return result;
   }));
 }
 const [a,b]=data;
 total+=Object.keys(b).length;
 const diffs={};
 for(const [key,bx] of Object.entries(b)){
   const id=key.split('+')[0];
   for(const el of new Set([...Object.keys(a[key]),...Object.keys(bx)])){
     const before=a[key][el],after=bx[el];
     if(el.startsWith('SIZE')){
       formulas++;
       if(!before||!after||before[0]!==after[0]){
          if(changes<12)console.log('FONT',key,el,JSON.stringify([before,after]));
          changes++;
       }else if(before[1]>0 && after[1]>before[1]){
          if(wraps<12)console.log('WRAP',key,el,JSON.stringify([before,after]));
          wraps++;
       }
       continue;
     }
     if(!before||!after||before.some((v,i)=>Math.abs(v-after[i])>(i===4?1:4))){
       const d=diffs[id]??={n:0,examples:[]};d.n++;
       if(d.examples.length<5)d.examples.push([key.split('+')[1],el,before,after]);
     }
   }
 }
 for(const [id,v] of Object.entries(diffs))console.log('DIFF',id,JSON.stringify(v));
 console.log('CHECK',lesson.id,Object.keys(b).length,Object.keys(diffs).length);
}
for(const p of pages)await p.close();
console.log('TOTAL',JSON.stringify({total,formulas,changes,wraps}));console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}