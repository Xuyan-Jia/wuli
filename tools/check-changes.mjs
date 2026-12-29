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

import {createServer as makeDev} from 'vite';
process.env.NODE_ENV="development";
const dev=await makeDev({server:{host:'127.0.0.1',port:0},logLevel:'error'});
await dev.listen();
const local='http://127.0.0.1:'+dev.httpServer.address().port+'/';
let browser;
try{
 browser=await launch();
 const open=async(p,site,id,hash='')=>{
   await p.goto(site+book.lessons.find(l=>l.id===id).path+hash);
   await p.waitForSelector(site===base?'html[data-offline="ready"]:not([data-wuli-startup])':'.presentation-toolbar .we-entry',{timeout:16000});
   await p.evaluate(()=>document.fonts.ready);
await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
await p.waitForSelector('html[data-wuli-preparation="ready"]',{timeout:16000});await p.evaluate(()=>document.fonts.ready);
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:76,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };
const frames=[];
for(const site of [local,base]){
 const mode=site===base?'web':'dev';
 const p=await browser.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
 await open(p,site,'momentum-4-1');
 const captures=await p.evaluate(()=>{
  const next=document.querySelector('[data-action=next]'),s=document.querySelector('#imp-4-1-02');
  for(let j=0;j<15&&!s.matches('.present');j++)next.click();
  window.measure=()=>Array.from(s.querySelectorAll('p.eq,p.eq>span,p.eq .katex')).filter(el=>el.offsetWidth).map(el=>{
    const r=el.getBoundingClientRect(),c=getComputedStyle(el);
    return [el.localName,el.className,r.x,r.y,r.width,r.height,c.fontFamily,c.fontSize,c.lineHeight,c.display,el.outerHTML.slice(0,65)]
  });
  return window.measure();
 });
 console.log('BOX',mode,JSON.stringify(captures));
 await p.evaluate(()=>document.fonts.ready);
 await p.waitForTimeout(450);
 console.log('SETTLED',mode,JSON.stringify(await p.evaluate(()=>window.measure())));
 const pic=await p.screenshot({type:'png',clip:{x:70,y:245,width:730,height:447}});
 frames.push(pic);
 const jpg=(await p.screenshot({type:'jpeg',quality:78,clip:{x:70,y:245,width:730,height:447}})).toString('base64');
 for(let i=0;i<jpg.length;i+=5600)console.log('SHOT '+mode+' '+jpg.slice(i,i+5600));
 await p.close();
}
console.log('PIXELS',frames[0].equals(frames[1]),frames.map(a=>a.length));
console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}