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
    transform(code,id){
        if(!id.endsWith('/shared/components/lesson-navigation.js'))return;
        return code.replace('const {next,prev,availableFragments}=deck;', '    name:'pages-only',enforce:'pre', window.indexed={steps:0,pages:0,invalid:false};')
            .replace('valid=false;', '    name:'pages-only',enforce:'pre', window.indexed.invalid=true;')
            .replace('engine.fragments.update(j,','window.indexed.steps++;engine.fragments.update(j,')
            .replace('deck.setCurrentScrollPage(dest,','window.indexed.pages++;deck.setCurrentScrollPage(dest,');
    },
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

console.log('REVS',execFileSync('git',['rev-list','b3dbe1b9ec19be776035235d38c801712b33fe03..HEAD^'],{encoding:'utf8'}).trim().split('\n').join(' '));
console.log('OTHER',book.lessons.filter(l=>l.status!=='published').map(x=>x.id+'='+x.status).join(' '));
const p=await browser.newPage({viewport:{width:820,height:368},isMobile:true,hasTouch:true,deviceScaleFactor:2.5});
p.setDefaultTimeout(18000);
p.on('pageerror',e=>bad.push([p.url(),String(e)]));
const session=await p.context().newCDPSession(p);
let count=0,pages=0,steps=0,turns=0,fast=0;
for(const l of book.lessons.filter(l=>l.status==='published')){
 try {
  await p.goto(base+l.path);
  await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
  await p.context().setOffline(true);
  await session.send('Network.clearBrowserCache');
  const init=await p.evaluate(()=>[!!window.indexed,document.querySelector('.reveal').classList.contains('instant-navigation'),document.documentElement.dataset.wuliPreparation,Array.from(document.querySelectorAll('.slides>section')).every(s=>s.classList.contains('wuli-prepared')&&s.offsetWidth>0)]);
  const ready=JSON.stringify(init)==='[true,true,"ready",true]';
  if(!ready)bad.push([l.id,init]);
  await p.evaluate(()=>{
   window.taps=[];
   document.addEventListener('touchstart',e=>window.taps.push(e.defaultPrevented&&window.indexed?window.indexed.pages+window.indexed.steps:0));
  });
  if(!await p.locator('[data-action=next]').isDisabled()){
   await p.locator('[data-action=next]').tap();
   await p.locator('[data-action=prev]').tap();
  }
  const data=await p.evaluate(async()=>{
    const sections=[...document.querySelectorAll('.slides>section')];
    const next=document.querySelector('[data-action=next]'),prev=document.querySelector('[data-action=prev]');
    const states=sections.flatMap((s,i)=>Array.from({length:1+new Set([...s.querySelectorAll('.fragment')].map(el=>el.dataset.fragmentIndex)).size},(_,k)=>[s,i,k]));
    const check=([s,i,k])=>{
      if(s.inert||s.hidden||!s.classList.contains('present')||document.querySelector('.page-jump').value!==String(i+1)||new Set([...s.querySelectorAll('.fragment.visible')].map(el=>el.dataset.fragmentIndex)).size!==k)throw Error('state '+s.id+'/'+k);
    };
    for(const [idx,state] of states.entries()){
      check(state);
      if(idx===0 && !prev.disabled)throw Error('first');
      if(idx===states.length-1){if(!next.disabled)throw Error('last');break}
      if(state[2]===0)await new Promise(requestAnimationFrame);
      next.click();
    }
    for(const state of states.reverse()){
      check(state);
      if(!prev.disabled)prev.click();
    }
    await new Promise(requestAnimationFrame);
    return [sections.length,states.length,window.indexed,window.taps];
  });
  const [n,s,info,taps]=data;
  count++;pages+=n;steps+=s;turns+=2*(s-1)+taps.length;
  fast+=(info?.steps||0)+(info?.pages||0);
  if(!info||info.invalid||info.steps+info.pages!==2*(s-1)+taps.length||s>1&&taps.join(',')!=='1,2')bad.push([l.id,info,taps]);
  console.log('COVER',l.id,JSON.stringify(data));
 }catch(e){bad.push([l.id,e.message.slice(0,250)])}finally{await p.context().setOffline(false)}
}
console.log('TOTAL',JSON.stringify({count,pages,steps,turns,fast,bad}));
assert.deepEqual(bad,[]);
await p.close();
}finally{await browser?.close();server.close()}
