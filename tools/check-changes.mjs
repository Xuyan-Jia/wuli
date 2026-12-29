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
import {readdirSync,readFileSync} from 'node:fs';
for(const l of book.lessons.filter(l=>l.status==='published')){
 const js=readdirSync(l.dir).filter(f=>f.endsWith('.js'));
 for(const file of js){
   const source=readFileSync(l.dir+'/'+file,'utf8'),key=l.id+'/'+file;
   for(const line of source.split('\n'))if(/import\.meta\.env|\.wuli-player|instant-navigation|\.wuli-prepared|addEventListener\(['"](?:touch|click|pointer)/.test(line)&&!/button|\.btn|\.play|querySelector\(['"]#|\.reset/.test(line))console.log('SRC',key,line.trim().slice(0,130));
 }
 let txt=readFileSync(l.path,'utf8');if(/<style|<link[^>]+?href="\.\.\/[^.]/.test(txt))console.log('INL',l.id,(txt.match(/<link[^>]*?href="\.\.\/[^.][^"]*/g)||[]).slice(-5));
}
import {webkit} from 'playwright-core';
execFileSync('./node_modules/.bin/playwright-core',['install','--with-deps','webkit'],{stdio:'inherit'});
let browser;
try{
 browser=await webkit.launch();
 const open=async(p,site,id,hash='')=>{
   await p.goto(site+book.lessons.find(l=>l.id===id).path+hash);
   await p.waitForSelector(site===base?'html[data-offline="ready"]:not([data-wuli-startup])':'.presentation-toolbar .we-entry',{timeout:16000});
   await p.evaluate(()=>document.fonts.ready);
await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
await p.evaluate(async()=>{
 const fonts=Array.from(document.fonts).filter(f=>/^(KaTeX_|Wuli-)/.test(f.family));
 await Promise.all(fonts.map(f=>f.load()));await document.fonts.load('40px "Zhuque Fangsong"',document.querySelector('.slides').textContent);await document.fonts.ready;
});
 };
 const shot=async(p,id)=>{
   const img=(await p.screenshot({type:'jpeg',quality:76,scale:'css'})).toString('base64');
   for(let i=0;i<img.length;i+=5600)console.log('SHOT '+id+' '+img.slice(i,i+5600));
 };

const mobile=false;
const list=book.lessons.filter(l=>l.status==='published');
const pages=await Promise.all([local,base].map(async site=>{
 const p=await browser.newPage({viewport:mobile?{width:844,height:390}:{width:1280,height:800},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1,reducedMotion:'reduce'});
 p.on('pageerror',e=>bad.push([p.url(),e.message]));
 return p;
}));
const metrics={slides:0,steps:0,boxes:0,text:0,controls:0,draw:0,anim:0};
for(const lesson of list){
 const pair=await Promise.all(pages.map(async(p,i)=>{
   await open(p,i?base:local,lesson.id);
   await p.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation-play-state:paused!important}'});
   return await p.evaluate(async()=>{
     const res={},next=document.querySelector('[data-action=next]'),prev=document.querySelector('[data-action=prev]');
     const fields='fontFamily fontWeight fontStyle fontSize lineHeight letterSpacing wordSpacing textAlign whiteSpace writingMode textDecorationLine verticalAlign color'.split(' ');
     const styleFields='opacity display backgroundColor backgroundImage outlineWidth borderTopWidth borderTopStyle borderTopColor borderRadius boxShadow paddingTop paddingLeft paddingRight paddingBottom marginTop marginBottom gap alignItems justifyContent boxSizing textShadow filter mixBlendMode zIndex'.split(' ');
     const read=(el,css,props)=>props.map(prop=>css[prop].replace(/url\(.*?\)/g,'url()')).join('|');
     let metrics={slides:0,steps:0,boxes:0,text:0,controls:0,draw:0,anim:0};
     for(const s of document.querySelectorAll('.slides>section')){
       if(metrics.slides%5===0)await new Promise(r=>setTimeout(r,3));
       metrics.slides++;
       const count=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
       for(let step=0;step<=count;step++){
         const id=s.id+'+'+step;
         if(!s.classList.contains('present'))throw Error(id);
         metrics.steps++;
         const root=s.getBoundingClientRect(),scale=root.width/1600, seen=new Map();
         const out=res[id]={stage:[prev.title,next.title,prev.disabled,next.disabled,document.querySelector('.page-jump').value]};
         const vis=el=>{
            if(el===s||el===null)return true;
            if(!seen.has(el)){
              let c=getComputedStyle(el);
              seen.set(el,c.display!=='none'&&c.opacity!=='0'&&vis(el.parentElement));
            }
            return seen.get(el);
         };
         let n=0;
         for(const e of s.querySelectorAll('*')){
            if(e.closest('aside.notes,template,script,style,defs,.katex-mathml')||e.matches('.katex *,svg *:not(text,tspan)'))continue;
            const key=(e.id||e.classList[0]||e.localName)+'@'+n++;
            const rect=e.getBoundingClientRect();
            if(!rect.width||!rect.height||!vis(e))continue;
            const c=getComputedStyle(e);
            if(c.visibility!=='visible')continue;
            const pos=[(rect.x-root.x)/scale,(rect.y-root.y)/scale,rect.width/scale,rect.height/scale].map(Math.round);
            const data=out[key]={pos};
            metrics.boxes++;
            const textual=e.matches('input,button,select,textarea,.katex')||Array.from(e.childNodes).some(t=>t.nodeType===3&&t.data.trim());
            if(textual){
              data.font=read(e,c,fields);
              data.text=e.textContent.trim().slice(0,180);
              metrics.text++;
            }
            data.style=read(e,c,styleFields);
            if(e.matches('button,input,select,textarea,a,[role=button],[role=slider],[data-no-advance]')){
               data.ui=JSON.stringify([e.disabled,e.value,e.checked,e.getAttribute('aria-pressed'),c.pointerEvents,c.cursor,e.tabIndex]);
               metrics.controls++;
            }
            if(e.matches('canvas,svg,img,video')){
               data.media=[e.tagName,e.width?.baseVal?.value??e.width,e.height?.baseVal?.value??e.height,e.complete,e.naturalWidth,e.naturalHeight].join(',');
               metrics.draw++;
            }
            if(c.animationName!=='none'){
               data.animation=read(e,c,['animationName','animationDuration','animationDelay','animationIterationCount','animationTimingFunction','animationDirection','animationFillMode']);
               metrics.anim++;
            }
         }
         if(!next.disabled)next.click();
       }
     }
     return {res,metrics,fields,styleFields};
   });
 }));
 const [a,b]=pair;
 for(const f in metrics)metrics[f]+=b.metrics[f];
 const groups={};
 for(const id in a.res){
   const x=a.res[id],y=b.res[id];
   if(!y)throw Error(id);
   const diff=(kind,key,l,r,prop='')=>{
      const code=id.split('+')[0]+' '+kind+' '+prop;
      const d=groups[code]??={n:0,ex:[]};d.n++;
      if(d.ex.length<2)d.ex.push([id,key,String(l).slice(0,120),String(r).slice(0,120)]);
   };
   for(const key of new Set([...Object.keys(x),...Object.keys(y)])){
     const l=x[key],r=y[key];
     if(!l||!r){diff('present',key,!!l,!!r);continue}
     if(key==='stage'){if(String(l)!==String(r))diff('nav',key,l,r);continue}
     if(l.pos.some((v,i)=>Math.abs(v-r.pos[i])>1))diff('layout',key,l.pos,r.pos);
     for(const f of ['text','media','ui','animation'])if(l[f]!==r[f])diff(f,key,l[f],r[f]);
     for(const f of ['style','font'])if(l[f]!==r[f]){
       const u=l[f]?.split('|')||[],v=r[f]?.split('|')||[];
       (f==='font'?a.fields:a.styleFields).forEach((field,i)=>{if(u[i]!==v[i])diff(f,key,u[i],v[i],field)});
     }
   }
 }
 for(const k in groups)console.log('AUDIT',JSON.stringify({k,...groups[k]}));
 console.log('DECK',lesson.id,b.metrics.steps,Object.keys(groups).length);
}
console.log('TOTAL',JSON.stringify(metrics));
for(const p of pages)await p.close();
console.log('ERRORS',JSON.stringify(bad));assert.deepEqual(bad,[]);
}finally{await browser?.close();server.close();await dev.close()}