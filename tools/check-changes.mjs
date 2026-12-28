import {readFileSync,readdirSync,existsSync} from 'node:fs';
const get=file=>readFileSync(file,'utf8');
const apis={},ops={},timers=[];
for(const l of catalog().lessons.filter(l=>l.status==='published')){
 const html=get(l.path),files=readdirSync(l.dir).filter(f=>f.endsWith('.js'));
 const js=files.map(f=>get(l.dir+'/'+f)).join('\n')+html.match(/<script[^>]*>[\s\S]*?<\/script>/g)?.join('\n');
 for(const [m] of js.matchAll(/\bdeck\.\w+/g))apis[m]=(apis[m]||0)+1;
 const css=readdirSync(l.dir).filter(f=>f.endsWith('.css')).map(f=>get(l.dir+'/'+f)).join('\n');
 for(const [m]of css.matchAll(/(?:transition|animation)(?:-duration|-delay)?\s*:[^;}]+/g))ops[m]=(ops[m]||0)+1;
 const canvases=[...html.matchAll(/<canvas[^>]*>/g)].map(m=>m[0]);
 if(canvases.length)console.log("CANVAS",l.id,canvases.length,canvases.map(c=>c.match(/width="(\d+)"/)?.[1]).join(','));
 for(const f of files){
  const s=get(l.dir+'/'+f);
  for(const l0 of s.split('\n').filter(x=>/setTimeout|setInterval/.test(x)))timers.push([f,l0.trim().slice(0,96)]);
 }
}
console.log("APIS",JSON.stringify(apis));console.log('FX',JSON.stringify(Object.entries(ops).sort((a,b)=>b[1]-a[1]).slice(0,30)));console.log('TIMERS',timers.length,JSON.stringify(timers.slice(0,15)));
const source='node_modules/reveal.js/js/reveal.js';
if(existsSync(source)){
 const s=get(source);for(const key of ['function slide(','function updateSlidesVisibility','function updateSlides(','function next(']){
 const i=s.indexOf(key);console.log("REVEAL",key,JSON.stringify(s.slice(i,s.indexOf('\n\t}',i)+3).slice(0,5600)));
 }
}else console.log("CONTENT",readdirSync('node_modules/reveal.js'));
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

const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',e=>bad.push(String(e)));
for(const l of book.lessons.filter(l=>l.status==='published')){
 await p.goto(base+l.path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])',{timeout:18000});
 await p.evaluate(()=>document.fonts.ready);
 await p.context().setOffline(true);
 const out=await p.evaluate(async()=>{
  const next=document.querySelector('[data-action=next]'),slides=[...document.querySelectorAll('.slides>section')];
  const stats=[];
  for(const s of slides){
    const count=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
    if(!s.classList.contains('present'))throw Error(s.id);
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:120}):setTimeout(r,100));
    const rect=s.offsetWidth;
    for(let k=0;k<=count;k++){
      if(next.disabled)break;
      const start=performance.now();
      next.click();
      const mid=performance.now();
      const v=document.querySelector('.slides>section.present').offsetWidth;
      stats.push([s.id,k,k===count?1:0,Math.round((mid-start)*10),Math.round((performance.now()-start)*10)]);
    }
  }
  return stats;
 });
 console.log('TRACE',l.id,JSON.stringify(out));await p.context().setOffline(false);
}
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}