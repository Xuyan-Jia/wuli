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
for(const [id,limit] of [['mechanical-waves-7-1',7]]){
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
   const start=await metrics();
   await tap();
   const [got,k,d]=await p.evaluate(async()=>{await window.frame;const s=document.querySelector('.slides>section.present');return [s.id,new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size,window.tapData]});
   const end=await metrics();
   console.log('TAP',process.env.KIND,key,i,i===count?1:0,...[d.click??-1,d.raf,d.next].map(Math.round),...['RecalcStyleDuration','LayoutDuration','ScriptDuration','TaskDuration'].map(k=>Math.round(1000*(end[k]-start[k]))));
   if(got!==(i===count?steps[steps.findIndex(s=>s[0]===key)+1][0]:key)||k!==(i===count?0:i+1))console.log('MISSED',key,i,got,k);
   if(key==='mw-7-1-07' && i<2){
    const data=await p.evaluate(()=>{
     const el=document.querySelector('#cv-angle'),canvas=document.querySelector('#mw-7-1-07 canvas'),c=canvas.getContext('2d');
     const pixels=()=>c.getImageData(0,0,canvas.width,canvas.height).data;
     const value=el.value,original=pixels();
     el.value='37';el.dispatchEvent(new Event('input'));const changed=pixels();
     el.value=value;el.dispatchEvent(new Event('input'));const restored=pixels();
     return [value,original.some((v,j)=>v!==changed[j]),original.every((v,j)=>v===restored[j]),original.filter((v,j)=>j%4===3&&v).length];
    });
    console.log('ANGLES',...data);
    assert.deepEqual(data.slice(0,3),[i?'90':'62',true,true]);assert(data[3]>10000);
    const img=(await p.screenshot({type:'jpeg',quality:60,scale:'css'})).toString('base64');
    for(let j=0;j<img.length;j+=5000)console.log('SHOT view'+i+' '+img.slice(j,j+5000));
   }
   await p.waitForTimeout(125);
  }
 }
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});await p.context().setOffline(false);
}

}
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}