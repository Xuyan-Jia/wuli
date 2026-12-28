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

const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:820,height:368}});
p.on('console',msg=>{if(msg.text().startsWith('SHIFT')) console.log(msg.text())});
p.on('pageerror',e=>bad.push(String(e)));
for(const l of book.lessons.filter(l=>l.status==='published')){
 await p.goto(base+l.path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])',{timeout:12000});
 await p.evaluate(()=>document.fonts.ready);
 await p.context().setOffline(true);
 
 const out=await p.evaluate(async()=>{
  const slides=[...document.querySelectorAll('.slides>section')],next=document.querySelector('[data-action=next]');
  let total=0,missing=0,mounted=0,seen=0,mutations=0,hashes=[],warm=0;
  const obs=new MutationObserver(()=>{});
  obs.observe(document.querySelector('.slides'),{childList:true,attributes:true,subtree:true});
  for(const s of slides){
    const count=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
    if(!s.classList.contains('present'))throw Error(s.id);
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:120}):setTimeout(r,100));
    warm+=s.querySelectorAll('[data-wuli-panel]').length;
    const math=[...s.querySelectorAll('.katex')];
    const ready=new Set(math.filter(el=>el.offsetWidth));
    const visible=new Set();
    for(let k=0;k<=count;k++){
      if(k){
        obs.takeRecords();next.click();
        const changes=obs.takeRecords().filter(m=>m.target.closest('section')&&m.target.closest('section')!==s);mutations+=changes.length;
        if(changes.filter(m=>m.target.closest('section')).length)console.log('SHIFT other',s.id,k,changes[0].target.closest('section')?.id,changes[0].target.id,changes[0].attributeName);
      }
      total++;
      if(!s.classList.contains('present')||new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size!==k)throw Error(s.id+' '+k);
      const capture=()=>[...s.querySelectorAll('.katex,h1,h2,h3,p,button,input,svg:not(.katex svg),canvas')].map((el,i)=>{
        if(el.closest('.notes')||!el.offsetWidth||getComputedStyle(el).visibility!=='visible')return;
        if(el.matches('.katex'))visible.add(el);
        const b=el.getBoundingClientRect();
        return [i,Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)].join(',');
      }).filter(Boolean);
      const boxes=capture();
      const marked=Array.from(s.querySelectorAll('[data-wuli-panel]'),el=>[el,el.dataset.wuliPanel]);
      for(const [el]of marked)delete el.dataset.wuliPanel;
      const original=capture();
      if(original.join('|')!==boxes.join('|'))console.log("SHIFT",s.id,k,original.filter(x=>!boxes.includes(x)).slice(0,1).join(':'),boxes.filter(x=>!original.includes(x)).slice(0,1).join(':'));
      for(const [el,kind]of marked)el.dataset.wuliPanel=kind;
      let h=0;for(const ch of boxes.join('|'))h=(Math.imul(31,h)+ch.charCodeAt(0))|0;
      hashes.push(h.toString(36));
    }
    mounted+=[...visible].filter(el=>ready.has(el)).length;seen+=visible.size;
    if(!next.disabled)next.click();
  }
  return [slides.length,total,mutations,mounted,seen,warm,hashes.join('.')];
 });
 console.log('VERIFY',l.id,...out);
 await p.context().setOffline(false);
}
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}