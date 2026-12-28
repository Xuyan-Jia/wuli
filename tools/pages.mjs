// Build the classroom version and test published sections under the Pages prefix.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {catalog} from './catalog.js';
import {launch} from './section-pdf.js';

import {build} from 'vite';
import {execFileSync} from 'node:child_process';
await build({mode:'release',logLevel:'error',plugins:[{
    name:'pages-only',enforce:'pre',
    load(id){if(id.endsWith('/shared/components/section-export.js'))return 'export {};';}
}]});
const size=parseInt(execFileSync('du',['-sb','dist'],{encoding:'utf8'}));
console.log('Website bytes',size);
assert(size<1e9);
const book=catalog();
const root=resolve('dist')+sep;
const prefix='/wuli/';
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.pdf':'application/pdf',
    '.woff2':'font/woff2','.svg':'image/svg+xml','.webp':'image/webp'};
const bad=[];
const server=createServer(async (req,res)=>{
    try{
        const url=decodeURIComponent(req.url.split('?')[0]);
        if(url==='/favicon.ico'){res.writeHead(204);res.end();return;}
        const path=resolve(root,url.slice(prefix.length));
        if(!url.startsWith(prefix)||!path.startsWith(root)||req.method!=='GET')throw Error();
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
    page.on('pageerror',e=>bad.push(String(e)));
    await page.goto(base+'index.html');
    await page.locator('h1').first().waitFor();
    let i=0; async function shot(){const data=(await page.screenshot({type:"jpeg",quality:42})).toString("base64"); for(let j=0;j<data.length;j+=5800) console.log("SHOT"+i+" "+data.slice(j,j+5800));i++} await shot();for(const lesson of book.lessons.filter(l=>l.status==='published')){
        const chapter=book.chapters.find(c=>c.chapter===lesson.chapter);
        await page.goto(base+(chapter?.path||'index.html'));
        const link=page.locator('a.ready[href$="/'+lesson.id+'/index.html"]').last();
        assert.equal(await link.count(),1,lesson.id);
        await page.goto(await link.evaluate(a=>a.href));
        await page.waitForSelector('.reveal .slides section.present',{timeout:8000});
        await page.evaluate(()=>document.fonts.ready);
        if(i===1)await shot();console.log('OK',lesson.id);
    }
    assert.deepEqual(bad,[]);
} finally{await browser?.close();server.close();}
