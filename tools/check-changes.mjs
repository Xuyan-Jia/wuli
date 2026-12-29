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
const {stepEvents}=await import('./lesson-navigation.js');const plugin=stepEvents(book);
const p0=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:820,height:368}});
for(const l of book.lessons.filter(l=>l.status==='published')){
 let count=0,replaced=0,other=[],art=[],sync=[];
 for(const file of await readdir(l.dir)){
  if(!file.endsWith('.js'))continue;
  const s=await readFile(resolve(l.dir,file),'utf8');
  if(s.includes('prepareArt'))art.push(file);
  if(!s.includes('fragmentshown'))continue;
  count++;
  let t=plugin.transform(s,resolve(l.dir,file))?.code;
  if(t)replaced++;
  else other.push(file);
  for(let m of s.matchAll(/function\s+(\w+)\s*\([^()]*\)\s*\{[^]{0,800}?deck\.getCurrentSlide\(\)/g)){}
  if(t){
    const h=[...t.matchAll(/deck.onSlide\(("[\w-]+"),\w+,\s*(\w+)\)/g)];
    for(const [,id,fn] of h){
      let start=s.indexOf('function '+fn+'(');
      let f=start!==-1?s.slice(start).split(/\n\s*\}/)[0]:'';
      if(!f.includes('getCurrentSlide')||/requestAnimationFrame|setTimeout|deck\.slide|\.play\(|setInterval/.test(f))sync.push(file+':'+fn);
    }
  }
 }
 await p0.goto(base+l.path);
 await p0.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
 let info=await p0.evaluate(()=>{
   const slides=[...document.querySelectorAll('.slides>section')],all=[...document.querySelectorAll('canvas')];
   const mb=Math.round(all.reduce((n,c)=>n+c.width*c.height*4,0)/1e5)/10;
   const imgs=document.images;return [slides.length,all.length,mb,imgs.length,document.querySelectorAll('.slides *').length,slides.map(s=>s.querySelector('canvas')?'c':s.querySelector('svg:not(.katex svg)')?'s':'-').join('')];
 });
 console.log('INVENTORY',l.id,JSON.stringify(info),count,replaced,other.join(','),'sync',sync.join(','),'art',art.join(','));
}
await p0.close();

{
const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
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
}
{
 const p=await browser.newPage({isMobile:true,hasTouch:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
 p.on('pageerror',err=>bad.push(String(err)));
 const cdp=await p.context().newCDPSession(p);
 for(const id of ['vibrations-6-1','mechanical-waves-7-1','kinematics-1-1','thermodynamics-8-7']){
  await p.goto(base+book.lessons.find(l=>l.id===id).path);
  await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
  await p.context().setOffline(true);
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  const log=await p.evaluate(()=>{
   const list=[...document.querySelectorAll('.slides>section')];
   const states=list.flatMap(s=>Array.from({length:new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size+1},(_,k)=>s.id+'_'+k));
   const read=()=>{const s=document.querySelector('.slides>section.present');return s.id+'_'+new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size};
   window.events=[];window.readStep=read;
   let start;
   window.addEventListener('touchstart',e=>{start=performance.now()},true);
   window.addEventListener('touchstart',e=>window.events.push([read(),e.defaultPrevented,Math.round(performance.now()-start),Math.round(performance.now()-e.timeStamp)]));
   return states;
  });
  const button=async which=>{let b=await p.locator('[data-action='+which+']').boundingBox();return ()=>p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)};
  const f=await button('next'),b=await button('prev');
  const n=Math.min(log.length-1,25);
  for(let i=0;i<n;i++)await f();
  for(let i=0;i<n;i++)await b();
  await p.waitForTimeout(300);
  const [events,final]=await p.evaluate(()=>[window.events,window.readStep()]);
  const expect=log.slice(1,n+1).concat(log.slice(0,n).reverse());
  console.log('SPAM',id,n*2,JSON.stringify(events.map(x=>x[2])),JSON.stringify(events.map(x=>x[3])));
  assert.deepEqual(events.map(x=>x[0]),expect);
  assert(events.every(x=>x[1]===true));assert.equal(final,log[0]);
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});await p.context().setOffline(false);
 }
 await p.close();
}
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}