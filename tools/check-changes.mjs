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
{
const p=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
p.on('pageerror',err=>{bad.push(String(err));console.log('PAGEERR',String(err),p.url())});p.on('requestfailed',req=>console.log('REQFAIL',req.url(),req.failure()?.errorText));p.on('console',msg=>{if(msg.text().startsWith('ACTIVE') || msg.text().startsWith('ENGINE'))console.log(msg.text());if((msg.type()==='warning'||msg.type()==='error')&&!msg.text().includes("LaTeX"))console.log("WARNING",msg.text().slice(0,200),msg.location().url)});
for(const lesson of book.lessons.filter(l=>['vibrations-6-1','kinematics-1-1','thermodynamics-8-9','momentum-4-3'].includes(l.id))){
 console.log('OPEN',lesson.id);await p.goto(base+lesson.path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])',{timeout:15000});
 await p.evaluate(()=>document.fonts.ready);await p.context().setOffline(true);
 console.log('READY',lesson.id,JSON.stringify(await p.evaluate(()=>{
  let s=[...document.querySelectorAll('.slides>section')];return [document.documentElement.dataset.wuliPreparation,s.length,s.filter(el=>el.offsetWidth>0).length,s.filter(el=>el.dataset.prepaint).length,Math.round(performance.now()),document.querySelectorAll('[data-wuli-panel]').length,document.querySelectorAll('#mv-6-1-03.fl-ready .fl-text').length,document.querySelector('.slides>section.present')?.id,window.violations]
 })));

 console.log("ACTIVE",lesson.id,await p.evaluate(()=>document.querySelector('.reveal').dataset.fast));await p.context().setOffline(false);
}
await p.close();
}
}finally{await browser?.close();server.close()}