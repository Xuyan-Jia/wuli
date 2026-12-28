import {webkit} from 'playwright-core';
import {execFileSync as run} from 'node:child_process';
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


run('true');for(const engine of [null]){
    console.log('ENGINE',engine?'webkit':'chrome');
    browser=engine?await engine.launch():await launch();
    const page=await browser.newPage({userAgent:engine?'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1':'Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Mobile Safari/537.36',isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
    page.setDefaultTimeout(3500);
    page.on('pageerror',e=>console.log('ERROR',String(e).slice(0,200)));
    async function shot(i){
        const data=(await page.screenshot({type:'jpeg',quality:60})).toString('base64');
        for(let j=0;j<data.length;j+=5000)console.log('SHOT'+i+' '+data.slice(j,j+5000));
    }
    await page.addInitScript(()=>{Object.hasOwn=undefined;Array.prototype.at=undefined;window.structuredClone=undefined;window.requestIdleCallback=undefined;});
    let n=0;
    for(const lesson of book.lessons.filter(l=>l.status==='published').filter(l=>l.section===1||l.id==='kinematics-1-1')){
        try{
            await page.goto(base+lesson.path);
            await page.waitForSelector('section.present');
            await page.evaluate(()=>document.fonts.ready);
            if(n===0){
                await page.waitForTimeout(500);await shot(engine?2:0);
                await page.evaluate(()=>{window.origCar=document.getElementById('p4-play')});
                console.log('PORTRAIT',await page.evaluate(()=>[document.querySelector('.reveal').className,document.querySelector('.kin-car').dataset.phase]));
                await page.setViewportSize({width:844,height:390});
                await page.waitForTimeout(400);
            }
            if(!n)console.log('LANDSCAPE',await page.evaluate(()=>[document.querySelector('.reveal').className,document.querySelector('.kin-car').dataset.phase,window.origCar===document.getElementById('p4-play')]));
            const before=await page.locator('section.present').first().getAttribute('id');
            await page.locator('[data-action=next]').tap();
            await page.waitForTimeout(310);
            
            const after=await page.locator('section.present').first().getAttribute('id');
            if(before===after&&!await page.locator('section.present .fragment.visible').count())console.log('STUCK',lesson.id);
            if(!n){await page.locator('.page-jump').evaluate(el=>{el.value='4';el.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))});
await page.waitForTimeout(360);
for(let i=0;i<2;i++){
 await page.locator('#mk-1-1-04 h1').first().tap({timeout:1500}).catch(()=>page.locator('[data-action=next]').tap());
 await page.waitForTimeout(400);
 console.log('PHASE',await page.locator('#mk-1-1-04').getAttribute('data-phase'),await page.locator('.present .fragment.visible').count());
}
await page.locator('#p4-play').tap();
await page.waitForTimeout(800);
console.log('TIME',await page.locator('#p4-time').inputValue());
await shot(engine?3:1);
}
const targets=await page.evaluate(()=>Array.from(document.querySelectorAll('.slides>section'),(s,i)=>{
 const btns=[...s.querySelectorAll('button')];
 const b=btns.find(b=>/播放|开始|释放|启动|演示|运行|出发|运动|发射/.test(b.textContent)&&!b.disabled);
 return b? [i+1,btns.indexOf(b),b.textContent.trim().slice(0,9)]:null;
}).filter(Boolean));
for(const [id,k,label] of targets.slice(0,3)){
 await page.locator('.page-jump').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))},id);
 await page.waitForTimeout(290);
 const b=page.locator('.slides>section').nth(id-1).locator('button').nth(k);
 if(!await b.isVisible()||await b.isDisabled())continue;
 const box=await b.boundingBox();
 await b.evaluate(el=>{window.received=0;el.addEventListener('click',()=>window.received++)});
 const state=()=>b.evaluate(el=>el.closest('section').innerHTML+[...el.closest('section').querySelectorAll('input')].map(e=>e.value));
 const before=await state();
 await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
 await page.waitForTimeout(260);
 const count=await page.evaluate(()=>window.received);
 const changed=before!==await state();
 console.log('TAP',lesson.id,id,label,Math.round(box.width),Math.round(box.height),count,changed);
}
            console.log('PASS',lesson.id);
        }catch(e){console.log('FAIL',lesson.id,e.message.slice(0,140))}
        n++;
    }
    await browser.close();
}
}finally{server.close()}