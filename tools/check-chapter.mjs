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
 const slide=tab.locator('#mw-7-1-01');
 const pulse=tab.locator('#pulse-time');
 async function snap(id){
  await tab.waitForTimeout(350);
  const data=(await tab.screenshot({type:'jpeg',quality:87})).toString('base64');
  for(let i=0;i<data.length;i+=6000)console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
 }
 for(let i=2;i>=0;i--){
  await tab.locator('#mw-7-1-01[data-step="'+i+'"]').waitFor();
  assert.equal(await pulse.inputValue(),String(i*500));
  await snap(i);
  if(i)await tab.keyboard.press('ArrowLeft');
 }
 await tab.click('#pulse-play');await tab.waitForTimeout(1100);await tab.click('#pulse-play');
 const pos=Number(await pulse.inputValue());assert(pos>0&&pos<500);
 await snap(3);assert.equal(Number(await pulse.inputValue()),pos);
 for(const v of [0,500,1000]){
 await pulse.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v);
 assert.equal(Number(await pulse.inputValue()),v);
 const color=await tab.locator('canvas').evaluate((c,v)=>Array.from(c.getContext('2d').getImageData(1600,v===500?210:660,1,1).data),v);
 assert(color[0]>230&&color[1]>160&&color[2]<211);
 }
 await tab.click('#pulse-rewind');assert.equal(await pulse.inputValue(),'0');
 await tab.setViewportSize({width:1024,height:768});
 await tab.locator('[data-action=next]').click();await snap(4);
 assert.equal(await pulse.inputValue(),'500');
 await tab.locator('[data-action=next]').click();assert.equal(await pulse.inputValue(),'1000');
 await tab.click('#pulse-play');await tab.waitForTimeout(300);
 assert(Number(await pulse.inputValue())<500);
 await tab.click('#pulse-rewind');assert.equal(await pulse.inputValue(),'1000');
 assert.deepEqual(errors,[]);
 console.log('PULSE QA passed');
}
            console.log(l.id,states.length,'张',states.reduce((n,s)=>n+s.steps,0),'步');
        }finally{await tab.close();}
    }
}finally{await browser?.close();await server.close();}
