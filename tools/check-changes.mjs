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
import {webkit} from 'playwright-core';
execFileSync('./node_modules/.bin/playwright-core',['install','--with-deps','webkit'],{stdio:'inherit'});
let browser;
try{
 browser=await webkit.launch();
 const open=async(p,site,id,hash='')=>{
   await p.goto(site+book.lessons.find(l=>l.id===id).path+hash);
   await p.waitForSelector(site===base?'html[data-offline="ready"]:not([data-wuli-startup])':'.presentation-toolbar .we-entry',{timeout:16000});
   await p.evaluate(()=>document.fonts.ready);
await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
await p.evaluate(async()=>{
 const fonts=Array.from(document.fonts).filter(f=>/^(KaTeX_|Wuli-)/.test(f.family));
 await Promise.all(fonts.map(f=>f.load()));await document.fonts.load('40px "Zhuque Fangsong"',document.querySelector('.slides').textContent);await document.fonts.ready;
});
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:76,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };

for(const site of [local,base]){
 const p=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'});
 const tag=site===base?'web':'local';
 for(const id of ['kinematics-1-1','thin-film','kinematics-1-2','momentum-4-4','rigid-body-5-2']){
   await open(p,site,id);
   const key={'kinematics-1-2':'.measures','rigid-body-5-2':'#ax-remove','momentum-4-4':'#fl-play','kinematics-1-1':'.veil','thin-film':'.wo-cover-shade'}[id];
   const num={'kinematics-1-2':2,'momentum-4-4':1,'rigid-body-5-2':3}[id]||1;
   if(num>1){
    await p.locator('.page-jump').fill(String(num));await p.locator('.page-jump').press('Enter');
   }
   for(let i=0;i<(id==='momentum-4-4'?4:id==='rigid-body-5-2'?1:0);i++)await p.keyboard.press('ArrowRight');
   const diag=()=>p.locator(key).first().evaluate(el=>{
     const q=getComputedStyle(el),s=el.closest('section');return [s.className,q.visibility,q.display,q.opacity,el.offsetWidth,el.offsetHeight,q.fontFamily,q.lineHeight,q.fontSize,q.backgroundImage,el.textContent.slice(0,50),document.fonts.check('40px "Zhuque Fangsong"',el.textContent),el.outerHTML.slice(0,140)]
   });
   console.log('DIAG',id,tag,JSON.stringify(await diag()));
   await p.evaluate(()=>document.fonts.ready);
   await p.waitForTimeout(400);
   console.log('LATE',id,tag,JSON.stringify(await diag()));
   if(id==='kinematics-1-2'){
     await shot(p,tag+'measure');
     for(let i=1;i<=3;i++){
       await p.keyboard.press('ArrowRight');
       await p.waitForTimeout(120);
       console.log('TURN',id,tag,i,JSON.stringify(await diag()));
     }
   }
 }
 await p.close();
}
console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}