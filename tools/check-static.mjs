// Exercise the release on an ordinary file server with a subdirectory prefix.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {catalog} from './catalog.js';
import {launch} from './section-pdf.js';

const book=catalog();
const root=resolve('dist')+sep;
const prefix='/physics/';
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
    for(const lesson of book.lessons.filter(l=>l.status==='published')){
        const chapter=book.chapters.find(c=>c.chapter===lesson.chapter);
        await page.goto(base+(chapter?.path||'index.html'));
        await page.locator('a[title][href$="/'+lesson.id+'/index.html"]').last().click({button:'right'});
        const [file]=await Promise.all([
            page.waitForEvent('download',{timeout:10000}),
            page.getByRole('button',{name:'导出整节 PDF'}).click()
        ]);
        assert.equal(file.url(),base+lesson.dir+'/lesson.pdf');
        assert.equal(await file.failure(),null);
        assert.equal((await readFile(await file.path())).subarray(0,5).toString(),'%PDF-');
        await file.delete();
        console.log('静态下载通过',lesson.id);
    }
    assert.deepEqual(bad,[]);
} finally{await browser?.close();server.close();}
