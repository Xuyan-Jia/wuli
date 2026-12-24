// Produce a self-contained site. Render from the production bundle so even
// saved typography, lazy images and slide scripts match the public lesson.
import {build,preview} from 'vite';
import {mkdir,copyFile,readFile,writeFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {catalog} from './catalog.js';
import {launch} from './section-pdf.js';

async function fingerprint(paths) {
    const hash=createHash('sha256');
    for(const dir of paths) {
        const files=dir.endsWith('/') ? (await readdir(dir,{recursive:true,withFileTypes:true}))
            .filter(f=>f.isFile()).map(f=>f.parentPath+'/'+f.name).sort() : [dir];
        for(const file of files)hash.update(file).update(await readFile(file));
    }
    return hash.digest('hex');
}
const book=catalog();
await build({mode:'release',logLevel:'warn'});
const server=await preview({mode:'release',preview:{host:'127.0.0.1',port:0,strictPort:false}});
const base='http://127.0.0.1:'+server.httpServer.address().port+'/';
const cache='node_modules/.cache/wuli-pdf/';
let browser;
try {
    await mkdir(cache,{recursive:true});
    browser=await launch();
    const common=browser.version()+await fingerprint(['shared/','tools/release.mjs','tools/directory.js','tools/catalog.js','vite.config.js','package-lock.json']);
    for(const lesson of book.lessons.filter(l=>l.status==='published')){
        const target='dist/'+lesson.dir+'/lesson.pdf';
        const key=cache+lesson.id+'-'+common+'-'+await fingerprint([lesson.dir+'/'])+'.pdf';
        try {
            await copyFile(key,target);
            console.log(lesson.id,'· 复用 PDF');
            continue;
        } catch(error) { if(error.code!=='ENOENT')throw error; }
        const page=await browser.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
        try {
            const errors=[];
            page.on('pageerror',e=>errors.push(e.message));
            await page.goto(base+lesson.path+'?wuli-pdf=1',{waitUntil:'domcontentloaded'});
            await page.waitForFunction(()=>!!window.wuliPDF);
            const count=await page.evaluate(()=>window.wuliPDF);
            if(!count||errors.length)throw Error(lesson.id+' '+errors.join(' '));
            const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,displayHeaderFooter:false});
            const actual=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
            if(actual!==count)throw Error(lesson.id+' · PDF 页数不符 '+actual+' / '+count);
            await writeFile(target,pdf);
            await copyFile(target,key);
            console.log(lesson.id,'·',count,'页');
        }finally{await page.close();}
    }
}finally{
    await browser?.close();
    await server.close();
}
