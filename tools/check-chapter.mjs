import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {catalog} from './catalog.js';
import {launch} from './section-pdf.js';

const target=process.argv[2]||'all';
const book=catalog();
const lessons=book.lessons.filter(l=>l.status!=='pending' &&
    (target==='all'||target===String(l.chapter)||target===l.id));
assert(lessons.length,'没有匹配的课件 · '+target);
const server=await createServer({server:{host:'127.0.0.1',port:0},logLevel:'error'});
await server.listen();
const base='http://127.0.0.1:'+server.httpServer.address().port+'/';
let browser;
try{
    browser=await launch();
    for(const l of lessons){
        const tab=await browser.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
        const errors=[];
        tab.on('pageerror',e=>errors.push(e.message));
        try{
            if(!l.standalone && l.status==='published'){
                await tab.goto(base+book.chapters.find(c=>c.chapter===l.chapter).path);
                await tab.locator('.chapter-sections a[href="../'+l.id+'/index.html"]').click();
            }else await tab.goto(base+l.path);
            await tab.locator('.presentation-toolbar .we-entry').waitFor();
            await tab.waitForFunction(()=>!document.documentElement.hasAttribute('data-wuli-startup'));
            await tab.evaluate(()=>document.fonts.ready);
            const states=await tab.locator('.slides > section').evaluateAll(slides=>slides.map(s=>({
                id:s.id,steps:1+new Set([...s.querySelectorAll('.fragment')].map(f=>f.dataset.fragmentIndex)).size
            })));
            assert(states.length && states.every(s=>s.id) && new Set(states.map(s=>s.id)).size===states.length,l.id+' · 页面标识缺失或重复');
            const next=tab.locator('[data-action=next]').first();
            for(const {id,steps} of states)for(let i=0;i<steps;i++){
                const actual=await tab.locator('.slides > section.present').evaluate(s=>[s.id,new Set([...s.querySelectorAll('.fragment.visible')].map(f=>f.dataset.fragmentIndex)).size]);
                assert.deepEqual(actual,[id,i]);
                if(id!==states.at(-1).id||i<steps-1)await next.evaluate(b=>b.click());
            }
            assert(await next.isDisabled());
            assert.deepEqual(errors,[]);
if(l.id==='mechanical-waves-7-1'){
 async function shot(id){
 await tab.waitForTimeout(390);
 const data=(await tab.screenshot({type:'jpeg',quality:88})).toString('base64');
 for(let i=0;i<data.length;i+=6000)console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
 }

 const state=i=>tab.locator('#mw-7-1-04.present[data-step="'+i+'"]').waitFor({timeout:4000});
 for(let i=3;i>=0;i--){
   await state(i);await shot(i);await tab.keyboard.press('ArrowLeft');
 }
 await tab.locator('#mw-7-1-03.present[data-step="2"]').waitFor();
 await tab.keyboard.press('ArrowRight');
 for(const k of [0,2]){
   await state(k);
   for(let j=0;j<4;j++){
     const btn=tab.locator('#ph-point-'+(2+k/2+j));
     assert.equal(await btn.innerText(),'?');
     await btn.click();
     assert.equal(await btn.innerText(),['π/2','π','3π/2','2π'][j]);
     if(k===2&&j===1)await shot(4);
     await btn.click();assert.equal(await btn.innerText(),'?');
   }
   await tab.keyboard.press('ArrowRight');await state(k+1);
   if(!k)await tab.keyboard.press('ArrowRight');
 }
 await tab.setViewportSize({width:1024,height:768});await shot(5);
 assert.deepEqual(errors,[]);console.log('PHASE verified');
}
            console.log(l.id,states.length,'张',states.reduce((n,s)=>n+s.steps,0),'步');
        }finally{await tab.close();}
    }
}finally{await browser?.close();await server.close();}
