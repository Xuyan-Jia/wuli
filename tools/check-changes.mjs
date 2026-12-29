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
let browser;
try{
    browser=await launch();
{
const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',err=>{bad.push(String(err));console.log('PAGEERR',String(err),p.url())});p.on('requestfailed',req=>console.log('REQFAIL',req.url(),req.failure()?.errorText));p.on('console',msg=>{if((msg.type()==='warning'||msg.type()==='error')&&!msg.text().includes("LaTeX"))console.log("WARNING",msg.text().slice(0,200),msg.location().url)});
for(const lesson of book.lessons.filter(l=>l.status==='published')){
 console.log('OPEN',lesson.id);await p.goto(base+lesson.path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])',{timeout:15000});
 await p.evaluate(()=>document.fonts.ready);await p.context().setOffline(true);
 console.log('READY',lesson.id,JSON.stringify(await p.evaluate(()=>{
  let s=[...document.querySelectorAll('.slides>section')];return [document.documentElement.dataset.wuliPreparation,s.length,s.filter(el=>el.offsetWidth>0).length,s.filter(el=>el.dataset.prepaint).length,Math.round(performance.now()),document.querySelectorAll('[data-wuli-panel]').length,document.querySelectorAll('#mv-6-1-03.fl-ready .fl-text').length,document.querySelector('.slides>section.present')?.id,window.violations]
 })));
 const out=await p.evaluate(async()=>{
   const stages=Array.from(document.querySelectorAll('.slides>section'));
   const next=document.querySelector('[data-action=next]'),prev=document.querySelector('[data-action=prev]');
   let states=[],sizes=[],stats=[],style=[];
   function inspect(s,k){
      const f=new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size;
      if(s.inert || s.hidden || s.hasAttribute('aria-hidden') || !s.classList.contains('present')||f!==k||document.querySelector('.page-jump').value!==String(stages.indexOf(s)+1))throw Error(s.id+' want '+k+' got '+f);
   }
   let total=0;const seen=[];
   for(const s of stages){
     const n=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
     total+=n+1;
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
     await new Promise(r=>requestIdleCallback(r,{timeout:90}));
     seen.push([s,n]);
     for(let k=0;k<=n;k++){
       inspect(s,k);
       let hash=0;
       const box=s.getBoundingClientRect();
       const shape=[...s.querySelectorAll('h1,h2,h3,canvas,svg:not(.katex svg),.katex,input,button,img,p,.fragment')].map((el,i)=>{
         if(el.closest('aside.notes')||!el.getClientRects().length||getComputedStyle(el).visibility!=='visible')return '';
         const b=el.getBoundingClientRect();
         return [i,Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)].join(',');
       });
       for(const c of shape.join('|'))hash=(Math.imul(31,hash)+c.charCodeAt(0))|0;
       states.push(hash.toString(36));
       if(next.disabled)break;
       const t=performance.now();next.click();const after=performance.now();
       void s.offsetWidth;
       stats.push([s.id,k,k===n?1:0,Math.round((after-t)*10),Math.round((performance.now()-t)*10)]);
     }
   }
   console.debug('done');
   if(states.length!==total||!next.disabled)throw Error('end of deck');
   for(const [s,n] of seen.reverse()){
     for(let k=n;k>=0;k--){
       inspect(s,k);
       if(!prev.disabled){
          const t=performance.now();prev.click();const after=performance.now();
          void s.offsetWidth;
          stats.push([s.id,k,k?2:3,Math.round((after-t)*10),Math.round((performance.now()-t)*10)]);
       }
     }
   }
   if(!prev.disabled)throw Error('start of deck');
   return [states.join('.'),stats,stages.length,stages[0].id];
 });
 console.log('GEO',lesson.id,out[2],out[0]);console.log('STATS',lesson.id,JSON.stringify(out[1]));
 await p.context().setOffline(false);
}
await p.close();
}{
const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',err=>bad.push(String(err)));p.setDefaultTimeout(10000);
for(const [id,page,steps] of [['momentum-4-3',1,[0,1,3,4]],['kinematics-1-6',1,[0,1,2,3,4]],['kinematics-1-5',9,[0,2,4]],['dynamics-2-2',10,[0,1,3]],['dynamics-2-3',10,[0,1,4]],['mechanical-waves-7-5',5,[0,2,3]],['vibrations-6-1',3,[0,2,3]],['kinematics-1-1',4,[2]]]){
 await p.goto(base+book.lessons.find(l=>l.id===id).path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
 await p.context().setOffline(true);
 await p.locator('.page-jump').fill(String(page));
 await p.locator('.page-jump').press('Enter');
 let k=0;
 for(const step of steps){
    while(k<step){await p.locator('[data-action=next]').tap();k++}
    await p.waitForTimeout(130);
    const img=(await p.screenshot({type:'jpeg',quality:62,scale:'css'})).toString('base64');
    for(let i=0;i<img.length;i+=6000)console.log('SHOT '+id+'-p'+page+'-'+step+' '+img.slice(i,i+6000));
 }
 await p.context().setOffline(false);
}
await p.close();
}
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}