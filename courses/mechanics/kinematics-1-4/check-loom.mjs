// Run with node courses/mechanics/kinematics-1-4/check-loom.mjs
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
        await page.goto(server.resolvedUrls.local[0]+'courses/mechanics/kinematics-1-4/#/mk-1-4-11');
        const slide=page.locator('#mk-1-4-11.present');
        await slide.locator('.lm-live circle').first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const click=sel=>slide.locator(sel+':visible').click();
        for(const n of [0,1,2,3,4,3,2,1,0]){
          const prev=Number(await slide.getAttribute('data-step'));
          if(prev!==n)await page.keyboard.press(prev<n?'ArrowRight':'ArrowLeft');
          await page.waitForSelector('#mk-1-4-11[data-step="'+n+'"]');
          assert.equal(await slide.locator('.lm-story>div:visible').count(),1);
          assert.equal(await slide.locator('.katex-error').count(),0);
          assert.ok(await slide.evaluate(el=>el.querySelector('.lm-copy').getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom),String(n));
          const vector=id=>slide.locator('[data-lm-vector="'+id+'"]');
          async function distances(value){
            const lengths=await slide.locator('.lm-live path[stroke-width="13"]').evaluateAll(paths=>paths.map(p=>p.getTotalLength()));
            assert.equal(lengths.length,2);
            for(const length of lengths)assert.ok(Math.abs(length-50*value)<0.3);
          }
          if(n===0){
            await click('[data-vote=arc]');
            assert.match(await page.textContent('#lm-hint'),/转弯/);
            await click('[data-vote=tie]');
            assert.match(await page.textContent('#lm-hint'),/^对/);
          }
          if(n===2){
            const input=slide.locator('input');
            assert.equal(await vector('round-speed').count(),0);
            for(const t of [1,1.5,2]){
              await input.fill(String(t));
              await distances(1.5*t*t);
              for(const id of ['line-speed','round-speed'])assert.ok(Math.abs(await vector(id).evaluate(e=>e.getBBox().width)-57*t)<0.01);
            }
            await click('#lm-play');
            await page.waitForFunction(()=>Number(document.querySelector('#lm-time').value)<1);
            await click('#lm-play');
            const paused=await input.inputValue();
            await page.waitForTimeout(150);
            assert.equal(await input.inputValue(),paused);
            await click('[data-sec="1"]');
            await distances(1.5);
          }
          if(n===3){
            const angle=id=>vector(id).evaluate(e=>e.transform.baseVal.getItem(1).angle);
            assert.ok(Math.abs(await angle('tangent')-await angle('normal')-90)<0.01);
            assert.ok(Math.abs(await angle('tangent')-await angle('result')-45)<0.01);
          }
          if(n===4){
            for(const r of [4,2,3]){
              await click('[data-radius="'+r+'"]');
              await distances(6);
              assert.ok((await page.textContent('#lm-normal')).includes('= '+36/r+' m/s²'));
              assert.equal(await slide.locator('.lm-live circle').first().getAttribute('r'),String(50*r));
            }
          }
        }
        await page.keyboard.press('ArrowLeft');
        await page.waitForSelector('#mk-1-4-10.present[data-step="4"]');
        await page.keyboard.press('ArrowRight');
        await slide.waitFor();
        assert.deepEqual(errors,[]);
        await page.close();
        console.log(mode,viewport.width,'§1.4 P11 passed');
      }
    }finally{await server.close()}
  }
}finally{await browser.close()}
