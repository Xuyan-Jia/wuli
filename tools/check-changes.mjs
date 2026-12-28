import {readFileSync,readdirSync} from 'node:fs';
for(const {dir,id,status,path} of catalog().lessons){
 if(status==='pending')continue;
 const files=readdirSync(dir,{recursive:true}), html=readFileSync(path,'utf8');
 const ids=[...html.matchAll(/<section\b[^>]*?\bid="([^"]+)"/g)].map(m=>m[1]);
 const seen=[];
 for(const f of files.filter(p=>p.endsWith('.js'))){
  const s=readFileSync(dir+'/'+f,'utf8');
  if(!s.includes('fragmentshown'))continue;
  const matches=ids.filter(k=>['"'+k+'"',"'" +k+"'", "'#"+k+"'",'"#'+k+'"'].some(t=>s.includes(t)));
  if(matches.length===1)seen.push(...matches);
  else console.log("MISS",id,f,matches.length,s.split('\n').filter(l=>/const (?:s|slide|root)\s*=/.test(l)).map(l=>l.slice(0,80)).join(' ').slice(0,112));
 }
 console.log('SCOPE',id,seen.length,ids.length,ids.filter(k=>!seen.includes(k)).join(','));
}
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
        mutations+=obs.takeRecords().filter(m=>m.target.closest('section')!==s).length;
      }
      total++;
      if(!s.classList.contains('present')||new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size!==k)throw Error(s.id+' '+k);
      const boxes=[...s.querySelectorAll('.katex,h1,h2,h3,p,button,input')].map((el,i)=>{
        if(el.closest('.notes')||!el.offsetWidth||getComputedStyle(el).visibility!=='visible')return;
        if(el.matches('.katex'))visible.add(el);
        const b=el.getBoundingClientRect();
        return [i,Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)].join(',');
      }).filter(Boolean);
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