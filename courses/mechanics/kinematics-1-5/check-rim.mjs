// Run with node courses/mechanics/kinematics-1-5/check-rim.mjs
import assert from 'node:assert/strict';
import {build,createServer,preview} from 'vite';
import {chromium} from 'playwright-core';

const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
try{
  for(const mode of ['dev','preview']){
    if(mode==='preview')await build({logLevel:'error'});
    const server=mode==='dev'?await createServer({server:{port:0}}):await preview({preview:{port:0}});
    if(mode==='dev')await server.listen();
    try{
      for(const viewport of [{width:1600,height:900},{width:1024,height:768}]){
        const page=await browser.newPage({viewport,reducedMotion:'reduce'});
        const errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        page.setDefaultTimeout(12000);
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-5/#/mk-1-5-03');
        const slide=page.locator('#mk-1-5-03.present');
        await slide.locator('#rm-read').waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-5-03[data-step="'+n+'"]');
          if(n===0){
            for(const choice of ['n','t','both'])await click('[data-guess='+choice+']');
            assert.match(await slide.locator('#rm-reply').textContent(),/对/);
          }
          if(n===1)await slide.locator('#rm-v').waitFor();
          if(n===4){
            const clock=slide.locator('#rm-clock');
            for(const value of [1,1.5,2,2.5,3]){
              await clock.fill(String(value));
              const read=await slide.locator('#rm-read').textContent();
              assert.ok(read.includes((4-2*value).toFixed(2)+' rad/s'));
              assert.ok(read.includes(Math.hypot(.4,.2*(4-2*value)**2).toFixed(2)+' m/s²'));
              assert.equal(await slide.locator('#rm-an').count(),value===2?0:1);
              const vectors=await slide.evaluate(el=>['rm-at','rm-an','rm-a'].map(id=>{
                const g=el.querySelector('#'+id);
                if(!g)return [0,0];
                const m=g.transform.baseVal.consolidate().matrix;
                const len=g.lastElementChild.getPointAtLength(0).x;
                return [m.a*len,m.b*len];
              }));
              const [a,b,c]=vectors;
              if(value!==2){
                assert.ok(Math.abs(a[0]*b[0]+a[1]*b[1])<.01);
                assert.ok(c.every((v,i)=>Math.abs(v-a[i]-b[i])<.001));
              }
            }
            await click('#rm-run');
            await page.waitForTimeout(250);
            await click('#rm-run');
            assert.ok(Number(await clock.inputValue())<2);
            await click('#rm-stop');
            assert.equal(await clock.inputValue(),'2');
          }
          assert.ok(await slide.evaluate(el=>{
            const rect=el.getBoundingClientRect();
            const copy=el.querySelector('.rm-copy');
            return !el.querySelector('.katex-error') && copy.scrollWidth<=copy.clientWidth+1 &&
              copy.getBoundingClientRect().bottom<rect.bottom-rect.height*.025;
          }),'layout step '+n);
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-5-02.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.5 P03 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
