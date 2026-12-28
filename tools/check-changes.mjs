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
for(const l of book.lessons.filter(l=>l.status==='published')){
 for(const file of await readdir(l.dir)){
  if(!file.endsWith('.css')&&!file.endsWith('.js'))continue;
  const s=await readFile(resolve(l.dir,file),'utf8');
  if(file.endsWith('css')){
    for(const [,name,style] of s.matchAll(/([^{}]+)\{([^{}]*?\b(?:transition|animation)(?:-[\w-]+)?\s*:[^{}]+)}/g)){
      let prop=style.match(/(?:transition|animation)(?!-fill)[-\w]*:[^;]+/g);
      if(prop&&!prop.every(p=>p.endsWith('none')))console.log('FX '+l.id+' '+file+' '+name.trim().slice(-130).replaceAll('\n',' ')+' '+prop.join('/').trim().slice(0,140));
    }
  }else{
    for(let line of s.split('\n')){
      if(/setTimeout|transitionend|animationend|animate\(|setInterval|\.getSlides\(|\.getIndices\(/.test(line))console.log('JS '+l.id+' '+file+' '+line.trim().slice(0,160));
    }
  }
 }
}
const fonts=new Set();
const page=await browser.newPage({hasTouch:true,isMobile:true});
for(const id of ['vibrations-6-1','kinematics-1-1','thermodynamics-8-7']){
 await page.goto(base+book.lessons.find(l=>l.id===id).path);
 await page.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
 console.log('FONTS '+id+' '+JSON.stringify(await page.evaluate(()=>Array.from(document.fonts,f=>[f.family,f.weight,f.style,f.status]))));
}
await page.close();
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}