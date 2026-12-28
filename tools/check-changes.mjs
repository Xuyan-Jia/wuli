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

const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:820,height:368}});
p.on('console',msg=>{if(msg.text().startsWith('SHIFT')) console.log(msg.text())});
p.on('pageerror',e=>bad.push(String(e)));
for(const l of book.lessons.filter(l=>l.status==='published')){
 await p.goto(base+l.path);
 await p.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])',{timeout:12000});
 await p.evaluate(()=>document.fonts.ready);
 await p.context().setOffline(true);
 
 const out=await p.evaluate(async()=>{
  const slides=[...document.querySelectorAll('.slides>section')],next=document.querySelector('[data-action=next]');
  let total=0,missing=0,mounted=0,seen=0,mutations=0,hashes=[],warm=0;
  const obs=new MutationObserver(()=>{});
  obs.observe(document.querySelector('.slides'),{childList:true,attributes:true,subtree:true});
  for(const s of slides){
    const count=new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size;
    if(!s.classList.contains('present'))throw Error(s.id);
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:120}):setTimeout(r,100));
    warm+=s.querySelectorAll('[data-wuli-panel]').length;
    const math=[...s.querySelectorAll('.katex')];
    const ready=new Set(math.filter(el=>el.offsetWidth));
    const visible=new Set();
    for(let k=0;k<=count;k++){
      if(k){
        obs.takeRecords();next.click();
        const changes=obs.takeRecords().filter(m=>m.target.closest('section')&&m.target.closest('section')!==s);mutations+=changes.length;
        if(changes.filter(m=>m.target.closest('section')).length)console.log('SHIFT other',s.id,k,changes[0].target.closest('section')?.id,changes[0].target.id,changes[0].attributeName);
      }
      total++;
      if(!s.classList.contains('present')||new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size!==k)throw Error(s.id+' '+k);
      const capture=()=>[...s.querySelectorAll('.katex,h1,h2,h3,p,button,input,svg:not(.katex svg),canvas')].map((el,i)=>{
        if(el.closest('.notes')||!el.offsetWidth||getComputedStyle(el).visibility!=='visible')return;
        if(el.matches('.katex'))visible.add(el);
        const b=el.getBoundingClientRect();
        return [i,Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)].join(',');
      }).filter(Boolean);
      const boxes=capture();
      const marked=Array.from(s.querySelectorAll('[data-wuli-panel]'),el=>[el,el.dataset.wuliPanel]);
      for(const [el]of marked)delete el.dataset.wuliPanel;
      const original=capture();
      if(original.join('|')!==boxes.join('|'))console.log("SHIFT",s.id,k,original.filter(x=>!boxes.includes(x)).slice(0,1).join(':'),boxes.filter(x=>!original.includes(x)).slice(0,1).join(':'));
      for(const [el,kind]of marked)el.dataset.wuliPanel=kind;
      let h=0;for(const ch of boxes.join('|'))h=(Math.imul(31,h)+ch.charCodeAt(0))|0;
      hashes.push(h.toString(36));
    }
    mounted+=[...visible].filter(el=>ready.has(el)).length;seen+=visible.size;
    if(!next.disabled)next.click();
  }
  return [slides.length,total,mutations,mounted,seen,warm,hashes.join('.')];
 });
 console.log('VERIFY',l.id,...out);
 await p.context().setOffline(false);
}
    const page=await browser.newPage({acceptDownloads:true});
    page.on('pageerror',e=>bad.push(String(e)));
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
        // Cover both CSS-switched steps and JS-driven panels from different chapters.
        if(['work-energy-3-2','momentum-4-4','thermodynamics-8-7'].includes(lesson.id)){
            await page.waitForFunction(()=>[...document.querySelectorAll('.present [data-wuli-panel] .katex')]
                .some(el=>el.offsetWidth && getComputedStyle(el).visibility==='hidden'));
            const check=await page.evaluate(()=>{
                const slide=document.querySelector('.slides>section.present');
                const next=document.querySelector('[data-action=next]');
                const formulas=[...slide.querySelectorAll('[data-wuli-panel] .katex')]
                    .filter(el=>el.offsetWidth && getComputedStyle(el).visibility==='hidden');
                const observer=new MutationObserver(()=>{});
                for(const other of document.querySelectorAll('.slides>section:not(.present)'))
                    observer.observe(other,{childList:true,attributes:true,subtree:true});
                const steps=new Set([...slide.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex));
                let shown=false;
                for(let i=0;i<steps.size;i++){
                    next.click();
                    shown ||= formulas.some(el=>el.offsetWidth && getComputedStyle(el).visibility==='visible');
                }
                const updates=observer.takeRecords().length;
                observer.disconnect();
                return {shown,updates};
            });
            assert.deepEqual(check,{shown:true,updates:0},lesson.id+' hidden panels and event scope');
        }
        if(lesson.id==='momentum-4-2'){
            const frame=page.locator('#sys-4-2-01 .pair');
            assert.equal(await frame.evaluate(el=>getComputedStyle(el).display),'block','§4.2 uses its own frame');
        }
        if(lesson.id==='work-energy-3-2'){
            await page.locator('[data-action=prev]').click();
            await page.locator('[data-action=prev]').click();
            await page.waitForSelector('#valley-element');
            const shot=(await page.screenshot({type:'jpeg',quality:58,scale:'css'})).toString('base64');
            for(let j=0;j<shot.length;j+=5000)console.log('SHOT '+shot.slice(j,j+5000));
        }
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
            disconnected=false;
        }
    }
    // A portrait start followed by rotation used to detach the lesson handlers.
    const phone=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
    phone.setDefaultTimeout(8000);
    phone.on('pageerror',err=>bad.push(String(err)));
    await phone.goto(base+book.lessons.find(l=>l.id==='kinematics-1-1').path);
    await phone.waitForSelector('#mk-1-1-04[data-phase="0"]',{state:'attached'});
    const play=await phone.locator('#p4-play').elementHandle();
    await phone.setViewportSize({width:844,height:390});
    await phone.waitForFunction(()=>document.querySelector('.reveal').clientWidth>600);
    await phone.locator('.page-jump').fill('4');
    await phone.locator('.page-jump').press('Enter');
    await phone.waitForSelector('#mk-1-1-04.present');
    for(const step of [1,2]){
        await phone.locator('[data-action=next]').tap();
        await phone.waitForSelector('#mk-1-1-04[data-phase="'+step+'"]');
    }
    assert(await play.evaluate(el=>el===document.getElementById('p4-play')));
    await play.tap();
    await phone.waitForFunction(()=>document.querySelector('#p4-play').getAttribute('aria-pressed')==='true');
    const pose=await phone.locator('#p4-body').getAttribute('transform');
    await phone.waitForFunction(old=>document.querySelector('#p4-body').getAttribute('transform')!==old,pose);
    await phone.setViewportSize({width:390,height:844});
    await phone.waitForFunction(()=>document.querySelector('.reveal').clientWidth<450);
    await phone.locator('[data-action=prev]').tap();
    await phone.waitForSelector('#mk-1-1-04[data-phase="1"]');
    await phone.setViewportSize({width:820,height:368});
    await phone.waitForFunction(()=>document.querySelector('.reveal').clientHeight===368);
    await phone.locator('.page-jump').fill('9');
    await phone.locator('.page-jump').press('Enter');
    await phone.waitForSelector('#mk-1-1-09.present');
    await phone.locator('[data-action=next]').tap();
    await phone.waitForFunction(()=>getComputedStyle(document.querySelector('[data-action=next]')).backgroundColor==='rgba(0, 0, 0, 0)');
    const stage=await phone.locator('.reveal').boundingBox();
    const controls=await phone.locator('.presentation-toolbar').boundingBox();
    assert(Math.abs(stage.y)<1 && stage.x+stage.width<=controls.x);
    // Test real lesson state after each tap. Avoid timing thresholds on shared runners.
    const vibration=book.lessons.find(l=>l.id==='vibrations-6-1'&&l.status==='published');
    if(vibration){
        await phone.goto(base+vibration.path);
        await phone.waitForSelector('html[data-offline="ready"]:not([data-wuli-startup])');
        await phone.context().setOffline(true);
        try{
            const forward=phone.locator('[data-action=next]');
            for(let n=1;n<=7;n++){
                const slide=phone.locator('#mv-6-1-0'+n+'.present');
                await slide.waitFor();
                const count=await slide.locator('.fragment').count();
                for(let k=0;k<=count;k++){
                    if(k)await forward.tap();
                    if(n===3){
                        if(!k)await phone.waitForSelector('#mv-6-1-03.fl-ready');
                        const panels=await slide.locator('.fl-text').evaluateAll(nodes=>nodes.map(node=>({
                            ready:node.querySelector('.katex').getBoundingClientRect().width>0,
                            visible:getComputedStyle(node).visibility==='visible'
                        })));
                        assert.deepEqual(panels,[0,1,2,3].map(i=>({ready:true,visible:i===k})));
                    }
                    const state=await slide.evaluate(s=>({
                        step:Number(s.dataset.beat??s.dataset.stage??s.dataset.step),
                        duration:getComputedStyle(s).transitionDuration,
                        fragment:getComputedStyle(s.querySelector('.fragment')).transitionDuration
                    }));
                    assert.deepEqual(state,{step:k,duration:'0s',fragment:'0s'},'§6.1 P'+n+' step '+k);
                }
                if(n===3){
                    await phone.locator('[data-action=prev]').tap();
                    await slide.locator('.fl-newton').waitFor();
                    await forward.tap();
                    await slide.locator('.fl-sol').waitFor();
                    const play=slide.locator('#fl-play');
                    const initial=await slide.locator('#fl-phase').inputValue();
                    await play.tap();
                    await phone.waitForFunction(v=>document.querySelector('#fl-phase').value!==v,initial);
                    // Leaving the experiment must stop its animation.
                    await forward.tap();
                    await phone.waitForSelector('#mv-6-1-04.present');
                    assert.equal(await phone.locator('#fl-play').textContent(),'播放');
                    continue;
                }
                if(n<7)await forward.tap();
            }
        }finally{await phone.context().setOffline(false)}
        console.log('§6.1 mobile offline navigation and oscillator passed');
    }
    await phone.close();
    console.log('Mobile rotation, fragment sync and braking animation passed');
    assert.deepEqual(bad,[]);
} finally{await browser?.close();server.close();}
