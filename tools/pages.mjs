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
    const page=await browser.newPage({acceptDownloads:true});
    page.on('console',m=>{if(m.type()==='error'||m.text().includes('离线'))console.log(m.text().slice(0,160))}); page.on('pageerror',e=>bad.push(String(e)));
    await page.goto(base+'index.html');
    await page.locator('h1').first().waitFor();
    for(const lesson of book.lessons.filter(l=>l.status==='published')){
        const chapter=book.chapters.find(c=>c.chapter===lesson.chapter);
        await page.goto(base+(chapter?.path||'index.html'));
        const link=page.locator('a[href$="/'+lesson.id+'/index.html"]').last();
        assert.equal(await link.count(),1,lesson.id);
        await page.goto(await link.evaluate(a=>a.href));
        await page.waitForSelector('.reveal .slides section.present',{timeout:8000});
        await page.evaluate(()=>document.fonts.ready);
        await page.waitForSelector('html[data-offline="ready"]',{timeout:12000});
        console.log('OK',lesson.id);
        if(lesson.id==='kinematics-1-1'){
            page.on('requestfailed',r=>{if(r.url().includes('/assets/') && r.failure()?.errorText!=='net::ERR_ABORTED')bad.push(r.url())});
            const cdp=await page.context().newCDPSession(page);
            await cdp.send('Network.clearBrowserCache');
            await page.context().setOffline(true);
            disconnected=true;
            await page.reload();
            await page.waitForSelector('html[data-offline="ready"]',{timeout:10000});
            await page.waitForSelector('#mk-1-1-01.present');
            const start=Date.now();
            await page.keyboard.press('ArrowRight');
            await page.waitForSelector('#mk-1-1-02.present',{timeout:3000});
            console.log('Offline key to slide (ms)',Date.now()-start);
            const frame=page.locator('#motion-number');
            const previous=await frame.textContent();
            await page.locator('#motion-next').click({timeout:3000});
            assert.notEqual(await frame.textContent(),previous);
            await page.evaluate(()=>document.fonts.ready);
            for(let i=3;i<=11;i++){
                await page.locator('.page-jump').fill(String(i));
                await page.locator('.page-jump').press('Enter');
                await page.waitForSelector('#mk-1-1-'+String(i).padStart(2,'0')+'.present',{timeout:3000});
                await page.evaluate(()=>document.fonts.ready);
            }
            await page.waitForFunction(()=>getComputedStyle(document.querySelector('#mk-1-1-11')).opacity==='1');
            await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode())));
            await page.context().setOffline(false);
            await cdp.detach();
            const shot=(await page.screenshot({type:'jpeg',quality:35})).toString('base64');
            for(let j=0;j<shot.length;j+=5000)console.log('SHOT '+shot.slice(j,j+5000));
            disconnected=false;
        }
    }
    assert.deepEqual(bad,[]);
} finally{await browser?.close();server.close();}
