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

for(let n=0;n<4;n++){
const page=await browser.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:2.5,viewport:{width:820,height:368}});
page.setDefaultTimeout(15000);
page.on('pageerror',e=>bad.push(String(e)));
const cdp=await page.context().newCDPSession(page);
await cdp.send('Performance.enable');
await page.goto(base+book.lessons.find(l=>l.id==='vibrations-6-1').path);
await page.waitForSelector('html[data-offline=ready]');
await page.context().setOffline(true);
await page.reload();
await page.waitForSelector('html[data-offline=ready]:not([data-wuli-startup])');
await page.evaluate(()=>document.fonts.ready);
await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await page.evaluate(()=>{
 const now=()=>performance.now();
 window.fonts=[];
 document.fonts.addEventListener('loadingdone',e=>window.fonts.push(e.fontfaces.map(f=>f.family)));
 document.addEventListener('click',()=>{
   const start=now();
   window.timing=new Promise(resolve=>requestAnimationFrame(()=>{
     const script=now()-start;
     requestAnimationFrame(()=>resolve([Math.round(script),Math.round(now()-start)]));
   }));
 },true);
});
const keys=await Promise.all(['next','prev'].map(k=>page.locator('[data-action='+k+']').boundingBox()));
const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(v=>[v.name,v.value]));
for(let k=0;k<15;k++){
 const b=keys[+[9,12].includes(k)],start=await metrics();
 await page.evaluate(()=>window.fonts=[]);
 await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
 const t=await page.evaluate(()=>window.timing);
 await page.waitForTimeout(240);
 const end=await metrics();
 const v=await page.evaluate(()=>{const s=document.querySelector('.slides>section.present');return [s.id.slice(-2),s.dataset.stage??s.dataset.beat??s.dataset.step,window.fonts.flat().join(',')]});
 if(k>=5)console.log('TIME',n,k,...v,...t,...['RecalcStyleDuration','LayoutDuration','ScriptDuration','TaskDuration'].map(key=>Math.round(1000*(end[key]-start[key]))));
 if(n===0&&k===8){
   const shot=(await page.screenshot({type:'jpeg',quality:55,scale:'css'})).toString('base64');
   for(let j=0;j<shot.length;j+=5000)console.log('SHOT '+shot.slice(j,j+5000));
 }
}
await page.context().close();
}
assert.deepEqual(bad,[]);
const test=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:820,height:368}});
test.on('pageerror',e=>bad.push(String(e)));
await test.goto(base+book.lessons.find(l=>l.id==='vibrations-6-1').path);
await test.waitForSelector('html[data-offline=ready]:not([data-wuli-startup])');
await test.context().setOffline(true);
for(let n=1;n<=25;n++){
 const slide=test.locator('section.present');
 assert.equal(await slide.getAttribute('id'),'mv-6-1-'+String(n).padStart(2,'0'));
 const count=await slide.locator('.fragment').count();
 for(let i=0;i<=count;i++){
  if(i)await test.locator('[data-action=next]').tap();
  assert.equal(await slide.locator('.fragment.visible').count(),i);
 }
 console.log('CHECK',n,count);
 if(n<25)await test.locator('[data-action=next]').tap();
}
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}