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
await p.evaluate(async()=>{
 const fonts=Array.from(document.fonts).filter(f=>/^(KaTeX_|Wuli-)/.test(f.family));
 await Promise.all(fonts.map(f=>f.load()));await document.fonts.ready;
});
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:76,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };

const p=await browser.newPage({viewport:{width:1280,height:800}});
p.on('console',m=>{if(/^(TIMER |WARM )/.test(m.text()))console.log(m.text())});
p.on('pageerror',e=>bad.push([p.url(),e.message]));
for(const l of book.lessons.filter(l=>l.status==='published')){
 await open(p,base,l.id);
 const entry=await p.evaluate(()=>[...document.querySelectorAll('section:not(.present)')].map(s=>[s.id,...s.getAnimations({subtree:true}).filter(a=>a.constructor.name==='CSSAnimation').map(a=>[a.animationName,a.playState,a.effect.getTiming().iterations])]).filter(l=>l.length>1));
 if(entry.length) console.log('HIDDEN',l.id,JSON.stringify(entry).slice(0,600));
 const an=await p.evaluate(()=>{
   const next=document.querySelector('[data-action=next]');
   const out={};
   for(const s of document.querySelectorAll('.slides>section')){
      let total=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
      for(let k=0;k<=total;k++){
        const a=s.getAnimations({subtree:true}).filter(a=>a.constructor.name==='CSSAnimation');
        if(a.length)out[s.id+'+'+k]=Array.from(new Set(a.map(a=>a.animationName+':'+a.playState))).join(',');
        if(!next.disabled)next.click();
      }
   }
   return out;
 });
 if(Object.keys(an).length)console.log('CSSANI',l.id,JSON.stringify(an).slice(0,900));
}
await p.close();
console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}