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
p.on('pageerror',e=>bad.push(String(e)));
p.setDefaultTimeout(12000);
const cdp=await p.context().newCDPSession(p);
await cdp.send('Performance.enable');
const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(v=>[v.name,v.value]));
for(const [id,limit] of [['mechanical-waves-7-1',7],['vibrations-6-1',7],['kinematics-1-1',5],['thermodynamics-8-7',3],['mechanical-waves-7-5',2],['dynamics-2-4',7]]){
 await p.goto(base+book.lessons.find(l=>l.id===id).path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
 await p.evaluate(()=>document.fonts.ready);
 await p.context().setOffline(true);
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 await p.evaluate(()=>{
   for(const name of ['touchstart','touchend','click'])document.addEventListener(name,e=>{
     if(name==='touchstart')window.tapData={};
     if(name==='touchend'){
       const now=performance.now();window.tapData.start=now;
       window.frame=new Promise(resolve=>requestAnimationFrame(()=>{
         window.tapData.raf=performance.now()-now;
         requestAnimationFrame(()=>{window.tapData.next=performance.now()-now;resolve()});
       }));
     }
     if(name==='click' && window.tapData)window.tapData.click=performance.now()-window.tapData.start;
   },true);
 });
 const box=await p.locator('[data-action=next]').boundingBox();
 const steps=await p.locator('.slides>section').evaluateAll(list=>list.map(s=>[s.id,new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size]));
 const tap=()=>p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
 for(const [key,count] of steps.slice(0,limit)){
  await p.waitForTimeout(190);
  for(let i=0;i<=count;i++){
   const action=await p.evaluate(()=>{
    const s=document.querySelector('.slides>section.present');
    return [...s.querySelectorAll('button')].find(b=>b.offsetWidth && getComputedStyle(b).visibility==='visible' && !b.disabled && /^(?:▶\s*)?(播放|慢放|演示|开始|释放|起振|启动)/.test(b.textContent.trim()))?.textContent.trim()||'';
   });
   if(i===0 && action && (id==='mechanical-waves-7-1'||id==='vibrations-6-1')){
    const data=await p.evaluate(async action=>{
     const s=document.querySelector('.slides>section.present');
     const b=[...s.querySelectorAll('button')].find(b=>b.offsetWidth && getComputedStyle(b).visibility==='visible' && b.textContent.trim()===action);
     b.click();
     const frames=[];
     await new Promise(resolve=>{let t=performance.now(),last;
      function f(now){if(last)frames.push(now-last);last=now;if(now-t>760)resolve();else requestAnimationFrame(f)}
      requestAnimationFrame(f)
     });
     return [b.textContent.trim(),frames.length,Math.round(Math.max(...frames))];
    },action);
    console.log('FPS',process.env.KIND,key,...data);
   }
   if(await p.locator('[data-action=next]').isDisabled())break;
   const start=await metrics();
   await tap();
   const [got,k,d]=await p.evaluate(async()=>{await window.frame;const s=document.querySelector('.slides>section.present');return [s.id,new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size,window.tapData]});
   const end=await metrics();
   console.log('TAP',process.env.KIND,key,i,i===count?1:0,...[d.click??-1,d.raf,d.next].map(Math.round),...['RecalcStyleDuration','LayoutDuration','ScriptDuration','TaskDuration'].map(k=>Math.round(1000*(end[k]-start[k]))));
   if(got!==(i===count?steps[steps.findIndex(s=>s[0]===key)+1]?.[0]:key)||k!==(i===count?0:i+1))console.log('MISSED',key,i,got,k);
   await p.waitForTimeout(125);
  }
 }
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});await p.context().setOffline(false);
}

}
{

const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',e=>bad.push(String(e)));
for(const [id,pages] of [['kinematics-1-5',[[4,0]]],['dynamics-2-2',[[3,0],[11,0]]],['dynamics-2-4',[[7,3]]],['mechanical-waves-7-5',[[2,0],[2,1]]],['mechanical-waves-7-1',[[7,1]]]]){
 await p.goto(base+book.lessons.find(l=>l.id===id).path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
 await p.context().setOffline(true);
 for(const [num,step] of pages){
   const el=p.locator('.page-jump');
   await el.fill(String(num));await el.press('Enter');
   for(let i=0;i<step;i++)await p.locator('[data-action=next]').tap();
   await p.waitForTimeout(900);
   const img=(await p.screenshot({type:'jpeg',quality:64,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=6000)console.log('SHOT '+id+'-'+num+'-'+step+' '+img.slice(i,i+6000));
 }
 await p.context().setOffline(false);
}
await p.close();

}
{

const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',e=>bad.push(String(e)));
for(const l of book.lessons.filter(l=>l.status==='published')){
 await p.goto(base+l.path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])',{timeout:18000});
 await p.evaluate(()=>document.fonts.ready);
 await p.context().setOffline(true);
 const out=await p.evaluate(async()=>{
  const next=document.querySelector('[data-action=next]'),prev=document.querySelector('[data-action=prev]'),slides=[...document.querySelectorAll('.slides>section')];
  const stats=[],boxes=[],back=[],counts=[];
  const shell=document.querySelector('.reveal'),first=slides[0];
  const detail=[shell.className,document.body.className,first.parentElement.getAttribute('style'),first.getAttribute('style'),first.outerHTML.split('>')[0].slice(-300),first.parentElement.nextElementSibling?.outerHTML.slice(0,210)];
  for(const s of slides){
    const count=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
    counts.push(count);
    if(!s.classList.contains('present'))throw Error(s.id);
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:120}):setTimeout(r,100));
    for(let k=0;k<=count;k++){
      const act=new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size;
      if(!s.classList.contains('present')||act!==k)throw Error('state '+s.id+' '+k);
      const all=[...s.querySelectorAll('svg:not(.katex svg),canvas,h1,h2,h3,p,.katex,button,input,img,.fragment')];
      const visible=all.map((el,i)=>{
       if(el.closest('aside.notes')||!el.getClientRects().length||getComputedStyle(el).visibility!=='visible')return;
       const b=el.getBoundingClientRect();
       return [i,Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)].join(',');
      }).filter(Boolean);
      let h=0;
      for(const c of visible.join('|'))h=(Math.imul(31,h)+c.charCodeAt(0))|0;
      boxes.push(h.toString(36));
      if(next.disabled)break;
      const start=performance.now();
      next.click();
      const mid=performance.now();
      const v=document.querySelector('.slides>section.present').offsetWidth;
      stats.push([s.id,k,k===count?1:0,Math.round((mid-start)*10),Math.round((performance.now()-start)*10)]);
    }
  }
  if(!next.disabled)throw Error('last button');
  for(let i=slides.length-1;i>=0;i--){
    const s=slides[i];
    for(let k=counts[i];k>=0;k--){
      const act=new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size;
      if(!s.classList.contains('present')||act!==k){back.push([s.id,k,act]);break}
      if(k||i)prev.click();
    }
  }
  return {stats,boxes,counts,detail,back};
 });
 if(l.id==='vibrations-6-1'||l.id==='thin-film')console.log('DETAIL',JSON.stringify(out.detail));
 if(out.back.length)console.log('BACK',l.id,JSON.stringify(out.back.slice(0,3)));
 console.log('TRACE',l.id,JSON.stringify(out.stats));console.log('BOX',l.id,out.counts.join(','),out.boxes.join('.'));await p.context().setOffline(false);
}

}
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}