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

for(const file of ['js/reveal.js','js/controllers/backgrounds.js','js/controllers/slidecontent.js','js/controllers/fragments.js','js/controllers/overview.js','js/controllers/location.js']){
 const src=await readFile('node_modules/reveal.js/'+file,'utf8').catch(()=>'');
 let clean=src.replace(/\/\*[^]*?\*\//g,'').replace(/\/\/.*\n/g,'\n');
 for(const match of clean.matchAll(/^\t(?:function )?(slide|updateSlides|updateSlidesVisibility|show|hide|sync|update|next|prev|updateBackground|navigate|writeURL|layout|layoutSlideContents|updateContentVisibility|startEmbeddedContent|stopEmbeddedContent|readURL)\s*\([^()]*?\)\s*\{[^]*?^\t\}/gm)){
   console.log('SRC',file,match[1],match[0].replace(/\s+/g,' ').slice(0,5800));
 }
}
const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:820,height:368},deviceScaleFactor:2.5});
await p.goto(base+book.lessons.find(l=>l.id==='vibrations-6-1').path);
await p.waitForSelector('html[data-offline="ready"]');
let cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
const report=await p.evaluate(async()=>{
 const next=document.querySelector('[data-action=next]');let report=[],cost={},running=false;
 const objs=[[Element.prototype,'querySelectorAll','querySelector','setAttribute','removeAttribute','getAttribute','matches','getElementsByTagName','getBoundingClientRect'],[Document.prototype,'querySelectorAll','querySelector','getElementById'],[DOMTokenList.prototype,'contains','toggle','add','remove'],[window,'getComputedStyle'],[CSSStyleDeclaration.prototype,'setProperty','removeProperty']];
 for(let [target,...names] of objs)for(let key of names){
   let old=target[key];target[key]=function(...a){
     if(!running)return old.apply(this,a);
     let start=performance.now();let value=old.apply(this,a);let t=performance.now()-start;
     const name=key+':'+(typeof a[0]==='string'?a[0]:'');
     let m=cost[name]??=[0,0];m[0]++;m[1]+=t;
     return value;
   }
 }
 let run=async()=>{running=true;let t=performance.now();next.click();let sync=performance.now()-t;running=false;void next.offsetWidth;report.push([Math.round(sync),Math.round(performance.now()-t)]);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))};
 for(let i=0;i<15;i++)await run();
 return [report,Object.entries(cost).sort((a,b)=>b[1][1]-a[1][1]).slice(0,28)]
});
console.log('PROFILE',JSON.stringify(report));
}finally{await browser?.close();server.close()}