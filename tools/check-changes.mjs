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
import {webkit} from "playwright-core";
execFileSync('./node_modules/.bin/playwright-core',['install','--with-deps','webkit'],{stdio:'inherit'});
let browser;
try{
 browser=await webkit.launch();
 const open=async(p,site,id,hash='')=>{
   await p.goto(site+book.lessons.find(l=>l.id===id).path+hash);
   await p.waitForSelector(site===base?'html[data-offline="ready"]:not([data-wuli-startup])':'.presentation-toolbar',{timeout:16000});
   await p.evaluate(()=>document.fonts.ready);
if(site===local)console.log('DEV',await p.locator('.we-entry').count(),await p.title());
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:69,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };
for(const engine of ['webkit','chromium']){
 if(engine==='chromium'){await browser.close();browser=await launch()}
 for(const mode of ['web','mobile']){
 const phone=mode==='mobile';
 const p=await browser.newPage({hasTouch:phone,isMobile:phone,deviceScaleFactor:2,viewport:phone?{width:820,height:368}:{width:2048,height:1280},reducedMotion:'no-preference'});
 p.on('pageerror',e=>{console.log('ERR',e.stack);bad.push(e.message)});
 p.on('console',m=>{if(['error','warning'].includes(m.type())&&!m.text().includes('LaTeX'))console.log('WARN',mode,m.text().slice(0,160))});
 await open(p,mode==='local'?local:base,'kinematics-1-2',mode==='direct'?'#/mk-1-2-04':'');
 const jump=p.locator('.page-jump');
 if(mode!=='direct'){if(!phone){
   const first=p.locator('section.present');
   for(let n=0;n<30 && (await first.getAttribute('id'))!=='mk-1-2-04';n++){
      await p.keyboard.press('ArrowRight');await p.waitForTimeout(105);
   }
 }else{await jump.fill('4');await jump.press('Enter')}}
 await p.waitForSelector('#mk-1-2-04.present');
 await p.waitForTimeout(500);
 if(!phone){await p.setViewportSize({width:1180,height:720});await p.setViewportSize({width:2048,height:1280});}
 console.log('BROWSER',engine,mode);
 for(const k of [0,1,2,3,4,5]){
 if(k&&k<4){if(phone)await p.locator('[data-action=next]').tap();else await p.keyboard.press('ArrowRight')}
 if(k>=4)await p.locator('.sw-data input').evaluate((el,k)=>{el.value=k===4?'50':'0';el.dispatchEvent(new Event('input'))},k);
 await p.waitForTimeout(500);
 if(mode!=='local'){
  const ok=await p.evaluate(()=>{
    const s=document.querySelector('.swim'),b=s.querySelector('.sw-answer');
    return [b.offsetWidth,s.scrollHeight,Math.round(parseFloat(getComputedStyle(b.querySelector('.katex')).fontSize)*100),[...b.children].every(el=>el.hidden||el.scrollWidth<=el.clientWidth&&el.offsetHeight<=2*parseFloat(getComputedStyle(el).lineHeight)+1)];
  });
  if(ok.join(',')!=='585,900,4601,true')bad.push([engine,mode,k,ok]);
}
 console.log('SW',mode,k,JSON.stringify(await p.evaluate(()=>{
 const s=document.querySelector('.swim'),b=s.getBoundingClientRect(),q=e=>getComputedStyle(e);
 return [s.dataset.step,s.scrollWidth,s.scrollHeight,s.querySelector('#sw-person').getAttribute('transform'),s.querySelector('use').getAttribute('href'),[...s.querySelectorAll('.sw-story>div,.sw-answer>div,.sw-data input,#sw-vector')].map(el=>{let a=el.getBoundingClientRect();return [q(el).display,q(el).visibility,...[a.x-b.x,a.y-b.y,a.width,a.height].map(Math.round)]})];
 })));
 if(k===1||k===3)await shot(p,engine+mode+k);
 }
 await p.close();
}
}
console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}