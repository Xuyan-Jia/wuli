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
p.on('pageerror',err=>{bad.push(String(err));console.log('PAGEERR',String(err),p.url())});p.on('requestfailed',req=>console.log('REQFAIL',req.url(),req.failure()?.errorText));p.on('console',msg=>{if(msg.text().startsWith('ACTIVE') || msg.text().startsWith('ENGINE'))console.log(msg.text());if((msg.type()==='warning'||msg.type()==='error')&&!msg.text().includes("LaTeX"))console.log("WARNING",msg.text().slice(0,200),msg.location().url)});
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
      if(!s.classList.contains('present')||f!==k||document.querySelector('.page-jump').value!==String(stages.indexOf(s)+1))throw Error(s.id+' want '+k+' got '+f);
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
   console.log('ACTIVE',document.querySelector('.reveal').dataset.fast);return [states.join('.'),stats,stages.length,stages[0].id];
 });
 console.log('GEO',lesson.id,out[2],out[0]);console.log('STATS',lesson.id,JSON.stringify(out[1]));
 await p.context().setOffline(false);
}
await p.close();
}{
const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',err=>bad.push(String(err)));p.setDefaultTimeout(10000);
for(const [id,page,steps] of [['kinematics-1-6',1,[1,4]],['kinematics-1-5',9,[1,3]],['dynamics-2-3',10,[0,2,3]],['mechanical-waves-7-4',3,[1,2]],['kinematics-1-1',3,[1]],['vibrations-6-1',3,[0,2,3]],['vibrations-6-1',25,[0]],['mechanical-waves-7-1',6,[0]],['kinematics-1-6',12,[0]],['work-energy-3-2',2,[0]],['dynamics-2-1',10,[0]],['dynamics-2-1',12,[0]],['mechanical-waves-7-7',9,[0]],['kinematics-1-1',4,[2]]]){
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