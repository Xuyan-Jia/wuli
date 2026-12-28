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


run('npx',['--no-install','playwright-core','install','--with-deps','webkit'],{stdio:'inherit'});
for(const engine of [null,webkit]){
    console.log('ENGINE',engine?'webkit':'chrome');
    browser=engine?await engine.launch():await launch();
    const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
    page.setDefaultTimeout(3500);
    page.on('pageerror',e=>console.log('ERROR',String(e).slice(0,200)));
    async function shot(i){
        const data=(await page.screenshot({type:'jpeg',quality:60})).toString('base64');
        for(let j=0;j<data.length;j+=5000)console.log('SHOT'+i+' '+data.slice(j,j+5000));
    }
    let n=0;
    for(const lesson of book.lessons.filter(l=>l.status==='published')){
        try{
            await page.goto(base+lesson.path);
            await page.waitForSelector('section.present');
            await page.evaluate(()=>document.fonts.ready);
            if(n===0){
                await shot(engine?2:0);
                await page.setViewportSize({width:844,height:390});
                await page.waitForTimeout(400);
            }
            const before=await page.locator('section.present').first().getAttribute('id');
            await page.locator('[data-action=next]').tap();
            await page.waitForTimeout(310);
            if(n===0)await shot(engine?3:1);
            const after=await page.locator('section.present').first().getAttribute('id');
            if(before===after&&!await page.locator('section.present .fragment.visible').count())console.log('STUCK',lesson.id);
            if(!n)await page.locator('#motion-next').tap();
            console.log('PASS',lesson.id);
        }catch(e){console.log('FAIL',lesson.id,e.message.slice(0,140))}
        n++;
    }
    await browser.close();
}
}finally{server.close()}