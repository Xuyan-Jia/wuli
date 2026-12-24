// No Vite middleware. Serve only files that exist under a nested site prefix.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {catalog} from './catalog.js';
import {launch} from './section-pdf.js';

const book=catalog();
const root=resolve('dist')+sep;
const base='https://wuli.invalid/physics/';
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.pdf':'application/pdf',
    '.woff2':'font/woff2','.svg':'image/svg+xml','.webp':'image/webp'};
const browser=await launch();
try{
    const page=await browser.newPage();
    const bad=[];
    await page.route('**/*',async route=>{
        const url=route.request().url();
        const path=resolve(root,decodeURIComponent(url.split('?')[0].slice(base.length)));
        if(!url.startsWith(base)||!path.startsWith(root)||route.request().method()!=='GET'){
            bad.push(url);
            return route.abort();
        }
        try {
            await route.fulfill({body:await readFile(path),contentType:types[extname(path)]||'application/octet-stream'});
        }catch{
            bad.push(url);
            await route.abort();
        }
    });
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
} finally{await browser.close();}
