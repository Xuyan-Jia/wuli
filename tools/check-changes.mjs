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

const page=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:820,height:368}});
page.setDefaultTimeout(12000);
page.on('pageerror',e=>bad.push(String(e)));
const cdp=await page.context().newCDPSession(page);
const times={page:[],step:[]};
for(const id of ['vibrations-6-1']){
const lesson=book.lessons.find(l=>l.id===id);
if(!lesson){console.log(book.lessons.filter(l=>l.chapter===6).map(l=>l.id));continue;}
await page.goto(base+lesson.path);
await page.waitForSelector('html[data-offline=ready]');
await page.context().setOffline(true);
await page.reload();
await page.waitForSelector('html[data-offline=ready]');
await page.waitForSelector('section.present');
await page.evaluate(()=>document.fonts.ready);
await page.waitForTimeout(700);
await cdp.send('Emulation.setCPUThrottlingRate',{rate:3});
await page.evaluate(()=>{
 const slide=()=>document.querySelector('.slides>section.present');
 let lifted;
 document.addEventListener('touchend',()=>{lifted=performance.now()},{capture:true,passive:true});
 document.addEventListener('click',()=>{
   const start=performance.now(),old=slide(),delay=start-lifted;
   window.measured=new Promise(resolve=>requestAnimationFrame(()=>{
      const first=performance.now()-start;
      const active=slide();
      const anim=document.getAnimations().filter(a=>a.transitionProperty&&a.effect.target.matches('.slides>section,.slide-background,.fragment,.backgrounds'));
      const types=[...new Set(anim.map(a=>a.effect.target.tagName+'-'+a.transitionProperty+':'+a.effect.getTiming().duration))];
      Promise.allSettled(anim.map(a=>a.finished)).then(()=>requestAnimationFrame(()=>resolve({kind:active===old?'step':'page',delay:Math.round(delay),first:Math.round(first),done:Math.round(performance.now()-start),types})));
   }));
 },true);
});
const btn=await page.locator('[data-action=next]').boundingBox();
for(let k=0;k<25;k++){
 await page.touchscreen.tap(btn.x+btn.width/2,btn.y+btn.height/2);
 const m=await page.evaluate(()=>window.measured);
 if(!m)throw Error('tap missed');
 times[m.kind].push(m);
 console.log('TIMING',id,k,JSON.stringify(m));
 await page.waitForTimeout(150);
 const expected=[2,2,3,3,3,3,3];
 let remaining=k+1,idx=0;
 while(remaining>expected[idx])remaining-=1+expected[idx++];
 const actual=await page.evaluate(()=>{
    const s=document.querySelector('.slides>section.present');
    return [s.id,Number(s.dataset.beat??s.dataset.stage??s.dataset.step)];
 });
 assert.deepEqual(actual,['mv-6-1-0'+(idx+1),remaining]);
 if(k===8){
    const run=page.locator('#fl-play'),phase=page.locator('#fl-phase');
    const start=await phase.inputValue();
    await run.tap();
    await page.waitForTimeout(350);
    assert.notEqual(await phase.inputValue(),start);
    await run.tap();
 }
 if(k===8){
   const shot=(await page.screenshot({type:'jpeg',quality:65})).toString('base64');
   for(let j=0;j<shot.length;j+=5000)console.log('SHOT '+shot.slice(j,j+5000));
 }
}
await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
await page.context().setOffline(false);
}
for(const [kind,data] of Object.entries(times)) console.log('MEDIAN',kind,data.length,...['delay','first','done'].map(key=>data.map(m=>m[key]).sort((a,b)=>a-b)[Math.floor(data.length/2)]));
assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close()}