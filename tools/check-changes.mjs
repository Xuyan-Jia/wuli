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


for(const file of ['js/index.js','js/reveal.js','js/controllers/fragments.js','js/controllers/location.js','js/controllers/backgrounds.js','js/controllers/slidecontent.js','js/config.js','package.json']){
 const raw=await readFile('node_modules/reveal.js/'+file,'utf8').catch(()=>'');
 let src=raw.replace(/\/\*[^]*?\*\//g,'').replace(/^[\t ]*\/\/.*\n/gm,'\n').replace(/\n\s*\n/g,'\n').replace(/\t/g,' ');
 for(const [i,line] of src.split('\n').entries())console.log('R '+file+' '+line.trimEnd());
}
const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:820,height:368}});
for(const l of book.lessons.filter(l=>l.status==='published')){
  await p.goto(base+l.path);
  await p.waitForSelector('.reveal.ready .slides>section.present');
  const report=await p.evaluate(()=>{
    let slides=[...document.querySelectorAll('.slides>section')];
    return [document.querySelector('.reveal').className,slides.length,document.querySelectorAll('.backgrounds>.slide-background').length,
    [...new Set(slides.flatMap(s=>[...s.attributes].map(a=>a.name)))].filter(k=>/^(data-(?:background|state|auto|visibility|transition)|hidden)/.test(k)),
    document.querySelectorAll('.slides :is(iframe,video,audio,section section,img[data-src],.stretch,.r-stretch)').length,
    [...new Set([...document.querySelectorAll('.fragment')].map(f=>f.className))].slice(0,4),location.hash];
  });
  console.log('FLAT',l.id,JSON.stringify(report));
}
await p.close()
}finally{await browser?.close();server.close()}