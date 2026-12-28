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
const {readdir}=await import('node:fs/promises');
let calls=new Set(),methods=new Set(),events=new Set(),risks=new Set();
for(const l of book.lessons.filter(l=>l.status==='published')){
 let html=await readFile(l.path,'utf8');
 for(const m of html.matchAll(/<(?:video|audio|iframe|section\b[^>]*data-(?:background-(?!color)|state|auto|transition)|\w+\b[^>]*data-src)[^>]*>/g))risks.add(l.id+' '+m[0].slice(0,80));
 for(let file of await readdir(l.dir)){
  if(!file.endsWith('.js'))continue;
  let s=await readFile(resolve(l.dir,file),'utf8');
  for(let m of s.matchAll(/\bdeck\.(\w+)/g))methods.add(m[1]);
  for(let m of s.matchAll(/createSlides\(([^)]*)\)/g))calls.add(m[1].slice(0,145));
  for(let m of s.matchAll(/deck.on\(([^,]+)/g))events.add(m[1].slice(0,60));
 }
}
console.log('INV',JSON.stringify([[...methods],[...events],[...calls],[...risks].slice(0,20)]));const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',e=>bad.push(String(e)));p.setDefaultTimeout(12000);
const cdp=await p.context().newCDPSession(p);
await cdp.send('Performance.enable');
const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(v=>[v.name,v.value]));
const tap=async(x,y,dwell)=>{
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
 if(dwell)await p.waitForTimeout(dwell);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
};
for(const id of ['vibrations-6-1','mechanical-waves-7-1','kinematics-1-1','thermodynamics-8-7']){
 const key=id.split('-').slice(-2).join('.');
 await p.goto(base+book.lessons.find(l=>l.id===id).path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
 await p.evaluate(()=>document.fonts.ready);
 await p.context().setOffline(true);
 await cdp.send('Network.clearBrowserCache');
 await p.reload();
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
 await p.evaluate(()=>document.fonts.ready);
 await p.waitForTimeout(130);
 let net=[];const watch=req=>net.push(req.url());p.on('request',watch);
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 const report=await p.evaluate(()=>{
    const stages=[...document.querySelectorAll('.slides>section')];
    const deck=document.querySelector('.reveal'),stage=deck.querySelector('.slides');
    const total=stages.map(s=>new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size);
    const pos=()=>{const i=stages.findIndex(s=>s.classList.contains('present'));return i+'-'+new Set([...stages[i].querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size};
    window.pos=pos;let task,mt=new MutationObserver(()=>{});mt.observe(stage,{subtree:true,attributes:true,childList:true});
    const done=new Set();
    for(const name of ['pointerdown','touchstart','touchend','click']){
      window.addEventListener(name,e=>{
        if(!e.isTrusted)return;
        if(name==='pointerdown'){
          window.timing=task={down:performance.now(),old:pos(),hit:e.target.tagName};
        }
        if(task)task[name]=Math.round(performance.now()-task.down);
      },true);
      window.addEventListener(name,e=>{
        if(!task || task.set || !e.isTrusted)return;
        const current=pos();if(current===task.old)return;
        task.set=name;task.to=current;
        task.sync=Math.round(performance.now()-task.down);
        task.mutations=mt.takeRecords().length;
        const seen=new Set();for(const t of stage.querySelector('section.present').getAnimations({subtree:true}))if(t instanceof CSSTransition)seen.add(t.transitionProperty+'/'+t.effect.getTiming().duration);
        task.transitions=[...seen];
        const thisTask=task;
        window.presented=new Promise(resolve=>requestAnimationFrame(()=>{
          thisTask.raf=Math.round(performance.now()-thisTask.down);
          requestAnimationFrame(()=>{thisTask.after=Math.round(performance.now()-thisTask.down);resolve()})
        }));
      });
    }
    return [total,deck.className,stage.getAttribute('style'),stages.slice(0,3).map(s=>[s.id,s.className,s.getAttribute('style'),s.dataset.fragment,s.getAttribute('hidden')]),location.hash];
 });
 console.log('SETUP',key,JSON.stringify(report));
 const next=await p.locator('[data-action=next]').boundingBox(),stage=await p.locator('.reveal').boundingBox();
 const steps=report[0].flatMap((n,j)=>Array.from({length:n+1},(_,k)=>j+'-'+k));
 const end=steps.filter(s=>+s.split('-')[0]<(id==='vibrations-6-1'||id==='mechanical-waves-7-1'?7:4)).length;
 for(let i=0;i<end;i++){
    const [j,k]=steps[i].split('-').map(Number),cross=report[0][j]===k;
    if(!k){
      await p.waitForTimeout(205);
      if(key==='6.1'||key==='7.1')await p.evaluate(()=>[...document.querySelectorAll('.present button')].find(b=>b.offsetWidth && getComputedStyle(b).visibility==='visible' && !b.disabled && /^(?:▶\s*)?(播放|慢放|演示|开始|释放|起振|启动)/.test(b.textContent.trim()))?.click());
      await p.waitForTimeout(80);
    }
    const type=i%4===1?'body':'bar',dwell=55;
    const before=await metrics();
    if(type==='bar')await tap(next.x+next.width/2,next.y+next.height/2,dwell);
    else await tap(stage.x+12,stage.y+13,dwell);
    const data=await p.evaluate(async()=>{await window.presented;return [pos(),window.timing]});
    const after=await metrics();
    const t=data[1];
    console.log('T',key,j+1,k,+cross,type,t?.set,t?.touchstart,t?.touchend,t?.sync,t?.raf,t?.after,t?.mutations,...['RecalcStyleDuration','LayoutDuration','ScriptDuration','TaskDuration'].map(m=>Math.round(1000*(after[m]-before[m]))),JSON.stringify(t?.transitions));
    if(data[0]!==steps[i+1]){console.log('MISS',key,steps[i],data);break}
    await p.waitForTimeout(58);
 }
 console.log('NET',key,net.length,net.slice(0,3));p.off('request',watch);
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});await p.context().setOffline(false);
}
await p.close();

assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}