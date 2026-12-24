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

 const state=i=>tab.locator('#mw-7-1-05.present[data-step="'+i+'"]').waitFor({timeout:4000});
 const slice=tab.locator('#fr-slice'),input=tab.locator('#fr-time');
 const seek=v=>input.evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},v);
 for(let i=3;i>=0;i--){
   await state(i);await shot(i);await tab.keyboard.press('ArrowLeft');
 }
 await tab.locator('#mw-7-1-04.present[data-step="3"]').waitFor();
 const next=()=>tab.locator('[data-action=next]').first().click();
 await next();await state(0);
 await slice.click();assert.equal(await slice.innerText(),'球面视图');
 await next();await next();await state(2);
 await tab.emulateMedia({reducedMotion:'no-preference'});
 await tab.click('#fr-play');await tab.waitForTimeout(950);await tab.click('#fr-play');
 const v=await input.inputValue();assert(+v>0&&+v<950);
 await slice.click();assert.equal(await input.inputValue(),v);
 assert.equal(await tab.locator('.fr-edge').innerText(),'金色圆周');
 await seek(1000);await shot(4);
 await tab.click('#fr-play');await tab.waitForTimeout(350);assert(+await input.inputValue()<700);
 await tab.click('#fr-reset');assert.equal(await input.inputValue(),'0');
 await next();await state(3);await seek(500);assert(await tab.locator('.fr-source').isHidden());await shot(6);await slice.click();await seek(1000);
 await tab.setViewportSize({width:1024,height:768});await shot(5);
 assert.deepEqual(errors,[]);console.log('FRONT verified');
}
            console.log(l.id,states.length,'张',states.reduce((n,s)=>n+s.steps,0),'步');
        }finally{await tab.close();}
    }
}finally{await browser?.close();await server.close();}
