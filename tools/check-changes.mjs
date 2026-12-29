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
const {readdir}=await import('node:fs/promises');
for(const file of ['js/reveal.js','js/controllers/backgrounds.js','js/controllers/slides.js','js/controllers/slidecontent.js','dist/reveal.css']){
 try{
 const s=await readFile('node_modules/reveal.js/'+file,'utf8');
 console.log('STYLE',file,s.replaceAll('}','}\n').split('\n').filter(l=>/setProperty|has-dark|has-light|background-color|classList\.(toggle|add)\(|setAttribute\('style/.test(l)).map(l=>l.trim().slice(0,160)).join(' | ').slice(0,2500));
 }catch{}
}
for(const mode of ['default','lock','layers','content','contain','filter','window','light']){
const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:820,height:368},deviceScaleFactor:2.5});
await p.goto(base+book.lessons.find(l=>l.id==='vibrations-6-1').path);
await p.waitForSelector('html[data-offline="ready"]');
const out=await p.evaluate(async(mode)=>{
const slides=Array.from(document.querySelectorAll('.slides>section')),next=document.querySelector('[data-action=next]');
const style=document.createElement('style');document.head.append(style);
const sel='.reveal:not(.overview) .slides>section.wuli-prepared:not(.present)';
if(mode==='lock')style.textContent='.reveal .slides{--slide-scale:1;--slide-width:1600px;--slide-height:900px;--r-background-color:black;color:black}';
if(mode==='layers')style.textContent=sel+'{transform:none!important;contain:strict!important}';
if(mode==='content')style.textContent=sel+':not(.keep){content-visibility:hidden!important}';
if(mode==='filter')style.textContent=sel+'{visibility:visible!important}';
if(mode==='contain')style.textContent='.slides>section{contain:strict!important}';
if(mode==='window')style.textContent=sel+':not(.keep){display:none!important}';
if(mode==='light'){
 for(const el of document.querySelectorAll('.reveal,.slides,html,body')){
 const cl=el.classList;
 for(const fn of ['add','toggle','remove']){const raw=cl[fn].bind(cl);cl[fn]=(...args)=>args[0].includes('background')?false:raw(...args)}
 }
}
const timings=[],list=[];
const ob=new MutationObserver(()=>{});
ob.observe(document.documentElement,{attributes:true,attributeOldValue:true,subtree:true});
for(let i=0;i<8;i++){
  const s=slides[i];
  if(['content','window'].includes(mode))slides.forEach((el,k)=>el.classList.toggle('keep',Math.abs(k-i)<=1));
  const count=s.querySelectorAll('.fragment').length;
  for(let n=0;n<count;n++) next.click();
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  void s.offsetWidth;
  ob.takeRecords();let t=performance.now();next.click();let end=performance.now();void slides[i+1].offsetWidth;
  timings.push([Math.round(end-t),Math.round(performance.now()-end)]);
  if(mode==='default'&&i<4){
   list.push(ob.takeRecords().filter(r=>[document.documentElement,document.body,document.querySelector('.reveal'),document.querySelector('.slides')].includes(r.target)).map(r=>[r.target.tagName,r.attributeName,r.oldValue,r.target.getAttribute(r.attributeName)]).map(v=>v.join('|')).filter((l,i,a)=>a.indexOf(l)===i));
  }
}
return [timings,list]
},mode);
console.log('COST',mode,JSON.stringify(out).slice(0,3800));
await p.close()
}
}finally{await browser?.close();server.close()}