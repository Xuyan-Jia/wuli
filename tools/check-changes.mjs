import {readFileSync,readdirSync} from 'node:fs';
const get=f=>readFileSync(f,'utf8');
const events={},attrs={},uses=[];
for(const l of catalog().lessons.filter(l=>l.status==='published')){
 const html=get(l.path),files=readdirSync(l.dir).filter(f=>f.endsWith('.js'));
 const js=files.map(f=>get(l.dir+'/'+f)).join('\n');
 for(const m of html.matchAll(/<section\b[^>]+>/g))for(const [k]of m[0].matchAll(/data-[\w-]+(?==)/g))attrs[k]=(attrs[k]||0)+1;
 const media=html.match(/<(?:audio|iframe|video)\b|data-src=|data-auto-animate|class="[^"]*stack\b/g);
 if(media)console.log('MEDIA',l.id,media.slice(0,4));
 for(const line of js.split('\n').filter(x=>/deck\.(?:prev|next|slide|getIndices)|stopPropagation\(|addEventListener\(['"](?:touch|pointer)/.test(x))){
   const key=line.trim().replace(/\d+/g,'N').slice(0,120);events[key]=(events[key]||0)+1;
 }
}
console.log('ATTRS',JSON.stringify(attrs));console.log('EVENTS',JSON.stringify(Object.entries(events).slice(0,50)));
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
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}