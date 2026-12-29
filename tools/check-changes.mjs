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
   await p.waitForSelector(site===base?'html[data-offline="ready"]:not([data-wuli-startup])':'.presentation-toolbar',{timeout:16000});
   await p.evaluate(()=>document.fonts.ready);
if(site===local)console.log('DEV',await p.locator('.we-entry').count(),await p.title());
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:76,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };
const p=await browser.newPage({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
const seen=new Set();
for(const l of book.lessons.filter(l=>l.status==='published')){
 await open(p,base,l.id);
 const [css,small,wrap,count]=await p.evaluate(()=>{
   const css=Array.from(document.styleSheets).filter(s=>s.href).map(s=>s.href.split('/').at(-1));
   const all=Array.from(document.querySelectorAll('section [data-wuli-panel]')).filter(el=>getComputedStyle(el).visibility==='hidden');
   const small=all.filter(el=>el.clientWidth===0||el.parentElement.clientWidth===0).map(el=>[el.closest('section').id,el.parentElement.className,el.className,el.clientWidth,el.parentElement.clientWidth]);
   const wrap=all.filter(el=>el.offsetHeight>700).map(el=>[el.closest('section').id,el.parentElement.className,el.clientWidth,el.offsetHeight]);
   return [css,small,wrap,all.length];
 });
 if(small.length||wrap.length)console.log('NARROW',l.id,count,JSON.stringify(small.slice(0,15)),JSON.stringify(wrap.slice(0,7)));
 const normalized=css.map(s=>s.includes(l.id+'-')?'LESSON':s).join(' ');
 if(!seen.has(normalized)){console.log('CSS',l.id,css.join(' '));seen.add(normalized)}
}
await p.close();
console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}